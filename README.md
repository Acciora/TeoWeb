# TeoWeb 0.1.0-alpha01

Versione sperimentale indipendente di TeslaEnhancedOpensource (TEO), per il browser Tesla e altri browser compatibili. Nessuna dipendenza esterna, nessun servizio cloud di telemetria, nessun comando di attuazione del veicolo. Usare a vettura ferma. MIT; attribuzione del protocollo in `third-party/`.

## Pubblicazione su GitHub Pages

1. Crea un repository pubblico denominato `TeoWeb` (separato dall'APK).
2. Estrai lo ZIP e carica il **contenuto** della cartella nella radice del repository, con `index.html` e `grok.html` direttamente nella radice. Non caricare log personali.
3. In Settings > Pages, scegli Deploy from a branch, `main`, `/ (root)`, Save.
4. Quando GitHub indica che il sito e' disponibile, apri `https://ACCOUNT.github.io/TeoWeb/` nel browser Tesla. Sostituisci ACCOUNT con il tuo nome utente; rispetta maiuscole/minuscole del repository. Nessun workflow o compilazione necessari.
5. Aggiungi la pagina ai preferiti. La sezione Grok ha anche un indirizzo fisso: `https://ACCOUNT.github.io/TeoWeb/grok.html`.

## Test Tesla / Commander

- Su tablet, prova prima TEO APK gia' compilata. Chiudi/disconnetti TEO e S3XY prima di provare il BLE nel browser Tesla; non eseguire contemporaneamente due test BLE.
- Apri TeoWeb. Nella scheda Browser, il test automatico distingue API esposte, crittografia AES-CTR/SHA-256/X25519 effettivamente provata, localStorage e IndexedDB. Esporta il rapporto anche se Web Bluetooth e' assente. WebSocket e altre API sono testate solo per presenza; nessuna connessione esterna.
- Se BLE presente, vai in Bluetooth, cerca il Commander; se il filtro non lo mostra, prova la ricerca senza filtro e seleziona solo il tuo Commander. L'identita' web e' distinta dall'APK. Autentica e sottoscrivi; se richiesto, autorizza fisicamente con doppia pressione della rotella destra, a veicolo fermo. Nessuna scrittura di configurazione o attuazione; solo i messaggi necessari a sessione, registrazione, sottoscrizione e richieste documentate di lettura.
- Segnali: 129 parametri, 10 eventi volante, campi sconosciuti ricevuti, stati e valori grezzi. Dopo 20 secondi si tenta una sottoscrizione mirata dei segnali mancanti. Il pulsante 12 GET interroga soltanto gli ID di lettura documentati nei sorgenti. La semantica delle risposte GET va ancora validata. Nessun tentativo di codici comando sconosciuti. Scale provvisorie etichettate. L'assenza di un segnale non dimostra incompatibilita'.
- Testare a vettura ferma. Non utilizzare queste informazioni in sostituzione dei sistemi originali di sicurezza. Disconnettere a fine prova.

## Debug

Journal automatico NDJSON su IndexedDB, checkpoint ogni 2 s e snapshot dei segnali ogni 10 s durante una sessione. Una sessione per caricamento della pagina. Archivio precedente con selezione multipla, esportazione e cancellazione. Export testo/CSV e download, con fallback testo sullo schermo per browser che non permettono download o condivisione. La persistenza e' best-effort: non equivale a fsync Android; browser o Tesla possono sospendere la pagina, cancellare lo storage, interrompere BLE. La pagina corrente conserva anche il log in RAM (per prove lunghe puo' crescere molto). Non lasciare il test attivo inutilmente. Esportare prima di uscire. Nessun invio automatico di dati al repository. I log possono contenere dati personali della vettura: non pubblicarli. Non sono registrate le chiavi crittografiche. Come per qualsiasi sito statico, verifica il codice prima di connettere il veicolo e non usare script di terzi nello stesso origin.

## Grok: pagina pubblica di preferenze, senza connettori

`grok.html` e' un semplice documento HTML statico, leggibile senza JavaScript, separato da BLE e telemetria. Il profilo iniziale richiede inglese in presenza di un unico occupante uomo, italiano negli altri casi salvo richiesta diversa, e linguaggio adatto ai bambini se presenti. Se Grok non dispone di informazioni affidabili sugli occupanti, deve chiedere quando necessario e mantenere un linguaggio adatto a tutta la famiglia. Non si presume accesso ai sensori o alle telecamere dell’abitacolo. La pagina non contiene dati personali. Dal browser Tesla, con Grok in modalita' Assistente, chiedi di aprire l'indirizzo HTTPS esatto di `grok.html`; poi chiedi di leggere le istruzioni, applicarle alla conversazione corrente e riferire il codice di verifica presente nella pagina e due preferenze. Non pronunciare tu il codice. Confronta il codice e verifica le risposte; ripeti in una nuova sessione. La capacita' di aprire siti e leggere articoli e' riportata da utenti; non e' dimostrata l'applicazione persistente o automatica delle preferenze. Non esiste un collegamento diretto implementato tra TeoWeb e l'assistente Tesla. Non richiede accesso a Google Drive.

Per personalizzare: dalla scheda Grok modifica le preferenze (bozza in localStorage); scarica `grok.html` e sostituisci il file nella radice del repository. Attendi il deploy e confronta il codice pubblicato. Il file generato ha un nuovo codice di verifica. In alternativa modifica a mano il testo HTML e il codice. La bozza locale non e' automaticamente visibile a Grok. **Le preferenze pubblicate sono pubbliche**, non inserire dati personali, credenziali, indirizzi, VIN, log o altre informazioni riservate. Git conserva inoltre la cronologia dei commit. Nessun token GitHub necessario o gestito dal sito. Le preferenze locali non vengono aggiunte ai log. Se Grok non legge la pagina, copia o pronuncia le istruzioni manualmente.

Fonti: https://www.tesla.com/it_it/support/grok ; https://www.notateslaapp.com/news/4745/how-to-use-grok-to-load-a-website-and-read-an-article-to-you ; https://www.teslers.it/13458/tesla-grok-leggere-articoli-sito-web-guida .

## Test locali

`node tests/test-protocol.cjs` (Node 22+). Test del catalogo, vettori registrati dai sorgenti S3XYCommander forniti, AES e simulazione Security1. `node tests/test-grok.cjs` verifica generazione HTML, escaping e URL. Consultare `tests/results.txt` per esiti. Nessun test eseguito sul browser Tesla o sul Commander reale. Il protocollo richiede X25519 nativo Web Crypto e push in chiaro negoziato; se mancano, l'app riporta il limite e non prosegue. La versione e i sorgenti APK sono invariati; nessun build-apk.yml o .gitignore da aggiornare.
