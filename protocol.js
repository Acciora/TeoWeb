/* MIT: browser port of the supplied S3XYCommander Security1.swift, Messages.swift,
   Protobuf.swift and the TEO Android port. See third-party/S3XYCommander-LICENSE.txt.
   No vehicle-control commands. Native Web Crypto only. */
(function(g){
'use strict';
const B=BigInt, zero=B(0), one=B(1), mask=B(127), max64=(one<<B(64))-one;
const U=b=>ArrayBuffer.isView(b)?new Uint8Array(b.buffer,b.byteOffset,b.byteLength):new Uint8Array(b);
const hex=b=>Array.from(U(b),x=>('0'+x.toString(16)).slice(-2)).join('');
const fromHex=s=>{if(s.length%2||/[^0-9a-f]/i.test(s))throw Error('hex non valido');return Uint8Array.from(s.match(/../g)||[],x=>parseInt(x,16));};
const concat=(...a)=>{const out=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let p=0;for(const x of a){out.set(x,p);p+=x.length;}return out;};
function vi(n){n=B(n)&max64;const a=[];while(n>mask){a.push(Number(n&mask)|128);n>>=B(7);}a.push(Number(n));return Uint8Array.from(a);}
const uint=(id,n)=>concat(vi(id*8),vi(n));
const bytes=(id,b)=>concat(vi(id*8+2),vi(b.length),b);
function fields(input){const a=U(input);let p=0;const out=[];
 function v(){let n=zero;for(let i=0;i<10;i++){if(p>=a.length)throw Error('varint troncato');const x=a[p++];if(i===9&&x>1)throw Error('varint overflow');n|=B(x&127)<<B(7*i);if(x<128)return n;}throw Error('varint overflow');}
 function fixed(n){if(p+n>a.length)throw Error('fixed troncato');let x=zero;for(let i=0;i<n;i++)x|=B(a[p++])<<B(i*8);return x;}
 while(p<a.length){const tag=v();if(tag> B(0xffffffff)||tag<B(8))throw Error('tag non valido');const id=Number(tag>>B(3)),wire=Number(tag&B(7));let f={id,wire};if(wire===0)f.n=v();else if(wire===1||wire===5)f.n=fixed(wire===1?8:4);else if(wire===2){const n=v();if(n>B(a.length-p))throw Error('bytes troncati');f.b=a.slice(p,p+Number(n));p+=Number(n);}else throw Error('wire non supportato: '+wire);out.push(f);}
 return out;
}
function find(f,id,wire){for(let i=f.length-1;i>=0;i--)if(f[i].id===id&&f[i].wire===wire)return f[i];return undefined;}
function required(f,id){const x=find(f,id,2);if(!x)throw Error('campo bytes assente '+id);return x.b;}
function number(f,id,d=0){const x=find(f,id,0);return x?Number(x.n):d;}
const req=(t,id,b)=>concat(uint(1,t),bytes(id,b));
const sec=(t,id,b)=>concat(uint(2,1),bytes(11,req(t,id,b)));
const step0=pub=>sec(0,20,concat(bytes(1,pub),uint(2,1)));
const step1=proof=>sec(2,22,concat(bytes(2,proof),uint(3,1)));
function secResponse(b,type,id){const f=fields(required(fields(b),11));if(number(f,1,-1)!==type)throw Error('tipo risposta Security1 inatteso');const r=fields(required(f,id)),s=number(r,1,0);if(s!==0)throw Error('Security1 status '+s);return r;}
const register=id=>req(32,43,bytes(1,new TextEncoder().encode(id)));
const subscribe=ids=>req(124,135,ids?bytes(13,concat(...ids.map(vi))):uint(1,1));
const events=()=>req(152,163,uint(1,1));
function status(b,type,id){const f=fields(b);if(number(f,1,-1)!==type)throw Error('tipo risposta API inatteso, atteso '+type);return number(fields(required(f,id)),1,0);}
const statuses=['Success','InvalidSecScheme','InvalidProto','TooManySessions','InvalidArgument','InternalError','CryptoError','InvalidSession','NotSupported'];
const statusName=n=>statuses[n]||'Unknown';
// Stateful byte-aligned AES-CTR. WebCrypto restarts each call at a block boundary;
// preserve the byte offset by consuming the prefix of the current block.
class Ctr{
 constructor(key,iv,crypto){this.key=key;this.iv=U(iv).slice();this.pos=0;this.crypto=crypto||g.crypto;this.busy=false;}
 static async create(key,iv,crypto){crypto=crypto||g.crypto;if(U(key).length!==32||U(iv).length!==16)throw Error('key/IV length');return new Ctr(await crypto.subtle.importKey('raw',U(key),'AES-CTR',false,['encrypt']),iv,crypto);}
 async crypt(input){if(this.busy)throw Error('CTR concorrente');const b=U(input);if(!b.length)return b.slice();this.busy=true;try{const ctr=this.iv.slice();let carry=B(Math.floor(this.pos/16));for(let i=15;i>=0;i--){const x=B(ctr[i])+(carry&B(255));ctr[i]=Number(x&B(255));carry=(carry>>B(8))+(x>>B(8));}const prefix=this.pos%16,padded=new Uint8Array(prefix+b.length);padded.set(b,prefix);const out=new Uint8Array(await this.crypto.subtle.encrypt({name:'AES-CTR',counter:ctr,length:128},this.key,padded));this.pos+=b.length;return out.slice(prefix);}finally{this.busy=false;}}
}
async function keypair(crypto=g.crypto){const p=await crypto.subtle.generateKey({name:'X25519'},false,['deriveBits']);return {priv:p.privateKey,pub:new Uint8Array(await crypto.subtle.exportKey('raw',p.publicKey))};}
async function derive(priv,pub,crypto=g.crypto){const peer=await crypto.subtle.importKey('raw',pub,{name:'X25519'},false,[]);const shared=new Uint8Array(await crypto.subtle.deriveBits({name:'X25519',public:peer},priv,256));const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('s3xy_enh')));for(let i=0;i<32;i++)digest[i]^=shared[i];shared.fill(0);return digest;}
class Security{
 constructor(crypto=g.crypto){this.crypto=crypto;this.verified=false;}
 async start(){this.pair=await keypair(this.crypto);return step0(this.pair.pub);}
 async next(response){const r=secResponse(response,1,21),pub=required(r,2),iv=required(r,3);if(pub.length!==32||iv.length!==16)throw Error('dimensione chiave/IV non valida');this.flags=number(r,4,0);const key=await derive(this.pair.priv,pub,this.crypto);try{this.ctr=await Ctr.create(key,iv,this.crypto);}finally{key.fill(0);}return step1(await this.ctr.crypt(pub));}
 async finish(response){const r=secResponse(response,3,23),v=required(r,3);if(v.length!==32)throw Error('dimensione verifica non valida');const got=await this.ctr.crypt(v);let diff=0;for(let i=0;i<32;i++)diff|=got[i]^this.pair.pub[i];if(diff)throw Error('verifica Security1 fallita');this.verified=true;this.pair=null;}
 async crypt(b){if(!this.verified)throw Error('sessione non verificata');return this.ctr.crypt(b);}
}
const EN=['','leftDoublePress','leftPressed','leftScrollTicks','leftTiltLeft','leftTiltRight','rightDoublePress','rightPressed','rightScrollTicks','rightTiltLeft','rightTiltRight'];
const zig=n=>(n>>one)^(-(n&one));
function decode(payload,isEvent=false){return fields(payload).map(f=>{let s=isEvent?(f.id>=1&&f.id<=10?{name:EN[f.id],wire:0,kind:[1,6].includes(f.id)?'BOOL':[3,8].includes(f.id)?'INT32':'UINT32',enum:[2,4,5,7,9,10].includes(f.id)?{0:'NOT_AVAILABLE',1:'OFF',2:'ON',3:'FAULT'}:undefined}:null):g.TeoSignals[f.id];
 const known=!!s&&s.wire===f.wire;let raw=f.b?hex(f.b):f.n.toString();let value=raw,label='',result='RICEVUTO',scaleStatus='';
 if(known){switch(s.kind){case 'UINT32':value=Number(BigInt.asUintN(32,f.n));break;case 'INT32':value=Number(BigInt.asIntN(32,f.n));break;case 'ZIG32':value=Number(BigInt.asIntN(32,zig(f.n)));break;case 'ZIG64':value=BigInt.asIntN(64,zig(f.n)).toString();break;case 'BOOL':value=f.n!==zero;break;case 'FLOAT':{const d=new DataView(new ArrayBuffer(4));d.setUint32(0,Number(f.n),true);value=d.getFloat32(0,true);break;}case 'TEXT':value=new TextDecoder().decode(f.b);break;}
 raw=String(value);if(s.enum){label=s.enum[value]||'';if(!label)result='ENUM_NON_RICONOSCIUTO';else if(/SNA|NOT_AVAILABLE|INVALID/i.test(label))result='NON_DISPONIBILE';else if(/FAULT|TIMEOUT/i.test(label))result='STATO_ERRORE';}if(typeof value==='number'&&!Number.isFinite(value))result='VALORE_NON_FINITO';if(s.unit&&typeof value==='number'&&Number.isFinite(value)){label=(value*s.scale).toFixed(s.scale===1?0:3)+' '+s.unit;scaleStatus=s.provisional?'SCALA DA CONFERMARE':'SCALA UPSTREAM';}else if(!s.enum&&s.kind!=='TEXT'&&s.kind!=='BOOL')scaleStatus='RAW / UNITA NON VALIDATA';}
 else result=s?'WIRE_ERRATO':'SCONOSCIUTO';
 return {id:f.id,name:known?s.name:(isEvent?'event_':'')+'unknown_'+f.id+'_wire'+f.wire,known,wire:f.wire,raw,value:label||String(value),result,scaleStatus};
 });}
function push(b){const f=fields(b),type=number(f,1,-1);if(type===16||type===19)return {type,samples:decode(required(f,type===16?25:28),type===19)};return {type,samples:[],unknown:true};}
const SERVICE='5857a678-87c6-11eb-8dcd-0242ac130003';
const GETS=[[82,93,'GetApiStatus'],[6,16,'GetButtonBasicInfoList'],[68,79,'GetButtonLabelsList'],[50,61,'GetCarConfig'],[122,133,'GetCarSettings'],[30,41,'GetCommanderExtraInfo'],[0,10,'GetCommanderInitInfo'],[130,141,'GetDashBasicInfo'],[140,151,'GetDashInitInfo'],[142,153,'GetDashSettings'],[66,77,'GetMultyCommandersInfo'],[24,34,'GetSmartActionsList']];
// Only the documented request IDs above are exposed to the UI.
g.TeoProtocol={U,hex,fromHex,concat,vi,uint,bytes,fields,find,required,number,req,sec,step0,step1,register,subscribe,events,status,statusName,Ctr,Security,keypair,derive,decode,push,EN,SERVICE,GETS};
})(typeof globalThis!=='undefined'?globalThis:window);
