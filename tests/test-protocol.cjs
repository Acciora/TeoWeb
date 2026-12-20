/* Run with Node.js >= 22: node tests/test-protocol.cjs. No dependencies. */
const assert=require('node:assert/strict');
const {webcrypto,createCipheriv}=require('node:crypto');
require('../signals.js');require('../protocol.js');
const P=globalThis.TeoProtocol,S=globalThis.TeoSignals;
let n=0;function check(name,fn){fn();n++;}function equal(a,b){assert.equal(a,b);}
const cat=P.concat;
async function main(){
 check('signal catalogue',()=>assert.deepEqual(Object.keys(S).map(Number),Array.from({length:129},(_,i)=>i+1)));
 for(const [idStr,s] of Object.entries(S)){const id=Number(idStr);let payload,want;
 switch(s.kind){case 'UINT32':payload=P.uint(id,42);want='42';break;case 'INT32':payload=P.uint(id,-2);want='-2';break;case 'ZIG32':case 'ZIG64':payload=P.uint(id,31);want='-16';break;case 'BOOL':payload=P.uint(id,0);want='false';break;case 'TEXT':payload=P.bytes(id,new TextEncoder().encode('test'));want='test';break;case 'FLOAT':{const v=new Uint8Array(4);new DataView(v.buffer).setFloat32(0,12.5,true);payload=cat(P.vi(id*8+5),v);want='12.5';break;}default:throw Error(s.kind);}
 check('signal '+id,()=>{const r=P.decode(payload)[0];equal(r.id,id);equal(r.name,s.name);equal(r.known,true);equal(r.raw,want);});}
 for(let id=1;id<=10;id++)check('event '+id,()=>{const signed=[3,8].includes(id),r=P.decode(P.uint(id,signed?-2:1),true)[0];equal(r.name,P.EN[id]);equal(r.known,true);equal(r.raw,signed?'-2':[1,6].includes(id)?'true':'1');});
 const full=P.push(P.fromHex('0810ca0128d801208002a33c900294069802811da002d416a802ce02c80242d802eb0fd00324f8064d8007df01'));
 const elect=P.push(P.fromHex('0810ca0117e00199b002e8011f900401e804b218f0049206f804de3c'));
 const real=new Map([...full.samples,...elect.samples].map(x=>[x.id,x]));
 for(const [id,value] of [[35,'74.260 kWh'],[34,'78.800 kWh'],[36,'58.000 kWh'],[37,'3.340 kWh'],[32,'77.150 kW'],[43,'4.054 V'],[28,'389.370 V'],[29,'-1.600 A'],[77,'15.610 V'],[79,'388.700 V'],[66,'PARK'],[27,'16 °C'],[41,'33 °C'],[58,'18 °C']])check('recorded '+id,()=>equal(real.get(id).value,value));
 check('real clock',()=>equal(P.push(P.fromHex('0810ca0107d80780e4ad950d')).samples[0].raw,'1767225600'));
 for(const [hx,id,raw] of [['0813e201021803',3,'3'],['0813e2010b40feffffffffffffffff01',8,'-2'],['0813e201021002',2,'2'],['0813e201021001',2,'1'],['0813e201024802',9,'2']])check('recorded event '+hx,()=>{const r=P.push(P.fromHex(hx));equal(r.type,19);equal(r.samples[0].id,id);equal(r.samples[0].raw,raw);});
 check('unknown',()=>equal(P.decode(P.uint(222,99))[0].result,'SCONOSCIUTO'));
 check('wrong wire',()=>equal(P.decode(P.bytes(28,new Uint8Array([0])))[0].result,'WIRE_ERRATO'));
 check('not available enum',()=>equal(P.decode(P.uint(106,3))[0].result,'NON_DISPONIBILE'));
 check('unknown enum',()=>equal(P.decode(P.uint(106,8))[0].result,'ENUM_NON_RICONOSCIUTO'));
 for(const hx of ['80','00','0aff','0b','0880808080808080808002'])check('malformed '+hx,()=>assert.throws(()=>P.fields(P.fromHex(hx))));
 check('subscribe full',()=>equal(P.hex(P.subscribe()),'087cba08020801'));
 check('event subscription',()=>equal(P.hex(P.events()),'0898019a0a020801'));
 check('GET catalogue',()=>{equal(P.GETS.length,12);equal(new Set(P.GETS.map(q=>q[0])).size,12);});
 // Compare stateful WebCrypto AES-CTR with Node's streaming implementation over arbitrary offsets and wrap.
 const key=Buffer.from('00112233445566778899aabbccddeeff'.repeat(2),'hex');const iv=Buffer.from('0000000000000000000000000000fffe','hex');const ctr=await P.Ctr.create(key,iv,webcrypto);const ref=createCipheriv('aes-256-ctr',key,iv);
 for(const len of [1,15,2,31,17,4,0,257]){const b=Buffer.from(Array.from({length:len},(_,i)=>(i*31+len)&255));const got=await ctr.crypt(b);check('CTR '+len,()=>equal(P.hex(got),ref.update(b).toString('hex')));}
 // Entire Security1 roundtrip with independent peer and continuous TX/RX state.
 const client=new P.Security(webcrypto);const s0=await client.start();const c0=P.fields(P.required(P.fields(P.required(P.fields(s0),11)),20));const cp=P.required(c0,1);const peer=await P.keypair(webcrypto);const k=await P.derive(peer.priv,cp,webcrypto);const peerCtr=await P.Ctr.create(k,iv,webcrypto);k.fill(0);
 const r0=P.sec(1,21,cat(P.uint(1,0),P.bytes(2,peer.pub),P.bytes(3,iv),P.uint(4,1)));const s1=await client.next(r0);const proof=P.required(P.fields(P.required(P.fields(P.required(P.fields(s1),11)),22)),2);const decoded=await peerCtr.crypt(proof);check('client verification',()=>equal(P.hex(decoded),P.hex(peer.pub)));
 const reply=P.sec(3,23,cat(P.uint(1,0),P.bytes(3,await peerCtr.crypt(cp))));await client.finish(reply);check('device verification',()=>equal(client.verified,true));
 const reg=P.register('{11111111-2222-4333-8444-555555555555}');const re=await client.crypt(reg);const rd=await peerCtr.crypt(re);check('encrypted registration',()=>equal(P.hex(rd),P.hex(reg)));
 const encReply=await peerCtr.crypt(P.req(33,44,P.uint(1,0)));const decReply=await client.crypt(encReply);check('registration status',()=>equal(P.status(decReply,33,44),0));
 const se=await client.crypt(P.subscribe());const sd=await peerCtr.crypt(se);check('subsequent stream offset',()=>equal(P.hex(sd),P.hex(P.subscribe())));
 check('flag negotiated',()=>equal(client.flags,1));
 console.log('PASS '+n+' checks; 129 synthetic signals, 10 synthetic events; '+real.size+' distinct signals in two upstream recorded packets; 5 recorded event packets; independent AES-CTR and simulated Security1 handshake.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
