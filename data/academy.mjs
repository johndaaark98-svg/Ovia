// =====================================================================
// OVIA ACADEMY — UNICA fonte di verità per le pagine del sito.
// La usano: scripts/build-academy.mjs (hub, pagina corso, condizioni),
// scripts/lib/academy-blocco.mjs (blocco in homepage), sitemap e llms.txt.
// Qui si cambiano prezzi, numeri, programma, domande frequenti e l'indirizzo
// della piattaforma. Poi si rilancia `npm run sito`.
// =====================================================================

// Indirizzo della piattaforma (accesso, acquisto, corsi, recesso, certificati).
// È scritto SOLO qui: si cambia questa riga, si rilancia `npm run sito` e tutto il
// sito lo segue. Definitivo: https://academy.oviaitalia.it (appena il DNS è attivo).
// La prova giocabile ha la stessa variabile in academy/prova/dati.js.
export const PIATTAFORMA = 'https://ovia-academy.base44.app';

export const VENDITORE = {
  nome: 'L3 Innovation S.r.l.',
  indirizzo: 'Via Bonn 22, 07026 Olbia',
  piva: '02882330901',
  email: 'oviaitalia@gmail.com',
};

// Un posto costa uguale per tutti, IVA inclusa. Oltre `max` posti si scrive a Ovia.
// A rate: ognuna si paga prima e apre una parte del corso; `mondi` dice quanti ne sono aperti dopo ogni rata.
// Sono gli stessi numeri di src/lib/catalogo.js sulla piattaforma (scaglioni, rate): si cambiano insieme.
export const PREZZO = { euro: 200, max: 50, rate: { quante: 10, euro: 20, mondi: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12] } };
export const A_RATE = `${PREZZO.rate.quante} rate da ${PREZZO.rate.euro} €`;

export const RECESSO_GIORNI = 14;
export const GARANZIA_MESI = 24;
export const AVVISO_GIORNI = 90;
// Quante domande può fare una persona al tutor «Chiedi a Chiara»: gli stessi numeri di PER_PERSONA in tutor.server.js, sulla piattaforma.
export const TUTOR = { ora: 20, giorno: 60 };

export const CORSO = {
  slug: 'project-management-sistemi-ai',
  // il nome del corso è uno solo: sulla pagina, sul certificato e su LinkedIn (`titolo` nel catalogo della piattaforma)
  titolo: 'Project Management e Governance dei sistemi AI',
  // a che cosa serve: sta sotto il nome (`sottotitolo` nel catalogo della piattaforma)
  sottotitolo: 'Per dirigere e governare l’AI, anche con dati riservati',
  path: '/academy/project-management-sistemi-ai.html',
  // indirizzi che la pagina ha avuto prima: restano in piedi e portano a quello di oggi
  prima: ['/academy/dirigere-un-progetto-ai.html'],
  prova: '/academy/prova/',
  // numeri veri del corso: usare solo questi
  numeri: { mondi: 12, lezioni: 70, laboratori: 12, prove: 12, domandeProve: 65, progetto: 28, verifica: 59, bloccanti: 19, pm: 24, glossario: 180, ore: 8 },
};

// Il certificato: testi della sezione che lo mostra (hub e pagina del corso) e contenuti dell'esempio.
export const CERTIFICATO = {
  argomenti: 'Governo del progetto, modello dati, misura dell\'AI, sicurezza, GDPR e AI Act, fornitori',
  numeri: [['12', 'moduli'], ['70', 'lezioni'], ['12', 'laboratori'], ['12', 'prove dei guardiani'], ['8', 'ore circa']],
  verifica: '/certificato/',
  campo: 'Scrivi il tuo nome e guarda come sarà',
  nota: 'Resta sul tuo schermo: non salviamo niente.',
  punti: [
    ['Si compone da solo', 'Finisci il corso, confermi il nome e il certificato è pronto, con la data e il suo codice.'],
    ['Il sigillo è unico', 'Il disegno nasce dal codice: non ce ne sono due uguali. Nel bordo, ingrandendo, si legge il tuo nome.'],
    ['Chiunque può verificarlo', 'Basta inquadrare il QR o scrivere il codice su oviaitalia.it/certificato.'],
    ['Dice se hai superato la prova finale', 'La riga blu, con il punteggio e la data, compare solo a chi la supera. Senza, il certificato resta valido.'],
  ],
  linkedin: {
    h: 'Su LinkedIn in un clic.',
    p: 'Dal tuo certificato premi «Aggiungi al profilo»: titolo, data, codice e collegamento sono già scritti. Se lo condividi in un post, si vede il certificato con il tuo nome. E hai il PDF in A4, pronto da stampare.',
    profilo: 'Nel tuo profilo, fra licenze e certificazioni',
    post: 'In un post, in un messaggio, in una email',
  },
};

export const LINK = {
  certificato: PIATTAFORMA + '/certificato/',
  accedi: PIATTAFORMA + '/login',
  corsi: PIATTAFORMA + '/corsi',
  attiva: PIATTAFORMA + '/attiva',
  recesso: PIATTAFORMA + '/recesso',
  rate: `${PIATTAFORMA}/rate/${CORSO.slug}`,
  acquista: (posti = 1) => `${PIATTAFORMA}/acquista/${CORSO.slug}${posti > 1 ? `?posti=${posti}` : ''}`,
  aRate: `${PIATTAFORMA}/acquista/${CORSO.slug}?rate=1`,
  regalo: `${PIATTAFORMA}/acquista/${CORSO.slug}?regalo=1`,
};

export const HUB = '/academy/';
export const CONDIZIONI = '/academy/condizioni.html';
export const CONDIZIONI_VERSIONE = '1.3';
export const CONDIZIONI_DATA = '31 dicembre 2026';

// ---------------------------------------------------------------------
// PROGRAMMA: dodici mondi, nell'ordine in cui si attraversano.
// ---------------------------------------------------------------------
export const MONDI = [
  {
    nome: 'Il Campo Base', sotto: 'Com’è fatto un software', gratis: true,
    impari: ['Riconoscere interfaccia, server e database in qualsiasi prodotto', 'Spiegare con parole tue che cosa sono API, webhook e hosting', 'Capire che cosa deleghi quando scegli una piattaforma già pronta'],
    lezioni: ['Cos’è un software, e di cosa è fatto', 'Client e server: chi chiede e chi risponde', 'Le API: come si parlano i sistemi', 'Dove vive il software, e come ci arriva', 'Codice su misura, vibe coding, no-code: tre modi di costruire'],
    lab: ['Il viaggio di un clic', 'Metti in ordine tutto ciò che succede quando qualcuno preme un pulsante.'],
    guardiano: ['Capo Bullone', 'Fermo lì. Nessuno sale senza sapere com’è fatto ciò che usa.'],
  },
  {
    nome: 'La Città dei Dati', sotto: 'Il database e il modello dati',
    impari: ['Leggere uno schema: tabelle, campi, relazioni', 'Sapere dove vanno i documenti e dove i dati che li descrivono', 'Decidere quanto a lungo vive un dato'],
    lezioni: ['Tabelle, record, campi', 'Le relazioni: come si collegano le cose', 'Dati strutturati e documenti', 'Lo schema è un contratto', 'Il ciclo di vita del dato'],
    lab: ['Ogni dato a casa sua', 'Assegna ogni informazione alla tabella giusta, una volta sola.'],
    guardiano: ['Zia Righella', 'Nella mia città ogni cosa ha il suo posto. Vediamo se sai dove abitano i dati.'],
  },
  {
    nome: 'Il Tavolo da Disegno', sotto: 'Progettare lo schema, passo per passo',
    impari: ['Disegnare uno schema in nove passi, partendo dal lavoro delle persone', 'Scrivere campi, regole e collegamenti senza doppioni', 'Dare un proprietario a ogni dato, e all’AI un posto preciso'],
    lezioni: ['Il metodo: nove passi, tutti su carta', 'Passo 1: capire il lavoro', 'Passo 2: trovare le entità', 'Passo 3: i campi e i loro tipi', 'Passo 3, seconda parte: le regole dei campi', 'Passo 4: disegnare le relazioni', 'Passo 5: togliere i doppioni', 'Passo 6: aggiungere il tempo', 'Passo 7: aggiungere i proprietari', 'Passo 8: dare un posto all’AI', 'Passo 9: collaudare su carta e consegnare'],
    lab: ['Collauda lo schema', 'Un’AI ha proposto quattordici scelte: trova quelle sbagliate.'],
    guardiano: ['Mastro Compasso', 'Prima si disegna, poi si costruisce. Siediti al tavolo e fammi vedere la mano.'],
  },
  {
    nome: 'La Fabbrica del CRM', sotto: 'Cosa deve avere un gestionale serio',
    impari: ['Elencare i blocchi minimi di un gestionale', 'Distinguere che cosa fa un sistema da quanto regge', 'Scegliere tra comprare, configurare e costruire'],
    lezioni: ['Cos’è davvero un CRM', 'Pipeline e stati: la pratica come percorso', 'Omnicanale: tutto nella stessa scheda', 'Requisiti funzionali e non funzionali', 'MVP: comprare, configurare o costruire'],
    lab: ['Il minimo indispensabile', 'Hai tempo per otto cose: scegli quelle senza cui non si parte.'],
    guardiano: ['Signora Catena', 'La linea parte adesso, e da qui non esce niente di difettoso.'],
  },
  {
    nome: 'Il Laboratorio dell’AI', sotto: 'Come lavora un modello linguistico',
    impari: ['Spiegare perché l’AI scrive bene anche quando sbaglia', 'Capire come arriva a usare i tuoi documenti, e dove si mettono i permessi', 'Misurare un’AI prima di fidarsi: casi di prova, errori gravi, soglia'],
    lezioni: ['Cos’è un LLM, senza magia', 'Token, contesto, prompt', 'Allucinazioni e controllo umano', 'RAG: dare al modello i documenti giusti al momento giusto', 'Chat, API, agenti e LLM Wiki', 'Come si misura un’AI prima di fidarsi'],
    lab: ['Il simulatore di RAG', 'Spegni i permessi e guarda che cosa l’AI racconta a chi non dovrebbe. Poi correggi dieci bozze scritte da lei.'],
    guardiano: ['Professor Forse', 'Io so tutto. Quasi tutto. Be’, lo dico molto bene. Sai riconoscere quando invento?'],
  },
  {
    nome: 'Il Fiume dei Dati', sotto: 'Dove vanno i dati quando usi l’AI',
    impari: ['Disegnare la mappa di dove passa ogni dato', 'Fare a ogni fornitore le quattro domande giuste', 'Scegliere tra AI in cloud e AI in casa'],
    lezioni: ['Ogni strumento è una tappa del fiume', 'Chat personale e API con contratto non sono la stessa cosa', 'Residenza dei dati e trasferimenti fuori dall’UE', 'AI in cloud o AI in casa: cosa cambia davvero', 'Come stare al sicuro in cloud'],
    lab: ['Mappa la catena', 'Segui un dato, dalla telefonata al documento inviato. Poi leggi otto risposte dei fornitori: buona, vaga o allarme?'],
    guardiano: ['Capitan Corrente', 'Ti porto sull’altra riva. Prima dimmi dove va a finire quest’acqua, goccia per goccia.'],
  },
  {
    nome: 'La Fortezza', sotto: 'Mettere in sicurezza un sistema',
    impari: ['Usare le parole della sicurezza con chi sviluppa', 'Riconoscere le falle più comuni nei sistemi costruiti in fretta', 'Sapere che cosa fare nei primi dieci minuti di un incidente'],
    lezioni: ['Riservatezza, integrità, disponibilità', 'Autenticazione: dimostrare chi sei', 'Autorizzazione: cosa puoi vedere', 'Cifratura, segreti e chiavi', 'Backup, registri e incidenti', 'I primi dieci minuti'],
    lab: ['Ispezione di sicurezza', 'Ti chiedono un parere su un gestionale: trova le porte aperte.'],
    guardiano: ['Sentinella Chiavistello', 'Alto là! La parola d’ordine non dirmela: è un trucco.'],
  },
  {
    nome: 'Il Tribunale', sotto: 'GDPR e leggi sull’AI',
    impari: ['Sapere chi risponde di che cosa: titolare, responsabile, interessato', 'Elencare i documenti che devono esistere', 'Distinguere obblighi, buone pratiche e leggende'],
    lezioni: ['Chi è chi: titolare, responsabile, interessato', 'Perché puoi trattare un dato: basi giuridiche e principi', 'I dati che scottano, e la valutazione d’impatto', 'I documenti che devono esistere', 'Le leggi sull’AI: la legge italiana e l’AI Act', 'Di chi è il sistema: SaaS, licenza o cessione'],
    lab: ['Obbligo, buona pratica o leggenda?', 'Quattordici frasi che si sentono spesso: mettile al loro posto.'],
    guardiano: ['Giudice Comma', 'Silenzio in aula! Tu no, tu devi rispondere.'],
  },
  {
    nome: 'L’Archivio Vivente', sotto: 'Come si costruisce la memoria di un’azienda',
    impari: ['Organizzare il sapere dell’azienda perché persone e AI lo trovino', 'Decidere che cosa ci entra e che cosa no', 'Scrivere le regole che lo tengono in ordine'],
    lezioni: ['Cos’è un company brain, e cosa non è', 'Il metodo LLM Wiki', 'Obsidian, markdown e collegamenti', 'La struttura: cartelle, note atomiche, hub e indici', 'Tenerlo vivo: inserire, interrogare, controllare'],
    lab: ['Dove lo metto?', 'Memoria comune o fascicolo protetto? Decidi per ogni elemento.'],
    guardiano: ['Edera la Bibliotecaria', 'Qui i libri crescono da soli, se qualcuno se ne prende cura. Tu sai farlo?'],
  },
  {
    nome: 'La Sala Comandi', sotto: 'Perché, chi, quando, quanto, a che punto',
    impari: ['Decidere se un progetto vale la pena, e se serve davvero l’AI', 'Costruire un calendario e un conto di tre anni', 'Guidare ogni settimana: stato, problemi, richieste nuove', 'Leggere un preventivo e trovare che cosa manca'],
    lezioni: ['Vale la pena?', 'Chi decide, chi fa, chi va avvisato', 'Il calendario: tappe, attese, margine', 'I conti: tre anni, non il preventivo', 'Tenere il timone: mezz’ora a settimana'],
    lab: ['Leggi il preventivo', 'Costa la metà dell’altro. Trova le righe che non firmeresti così come sono.'],
    guardiano: ['Comandante Clessidra', 'Qui si guarda il tempo che passa. E la sabbia sta già scendendo.'],
  },
  {
    nome: 'Il Cantiere', sotto: 'Il metodo applicato a un caso completo',
    impari: ['Seguire i dieci passi nell’ordine giusto', 'Far lavorare l’AI su una pratica mandando il minimo', 'Portare dentro i dati vecchi e dimostrare che ci sono tutti'],
    lezioni: ['Passi 1 e 2: inventario e ruoli', 'Passi 3 e 4: valutazione d’impatto e architettura', 'Passi 5 e 6: struttura del brain e modello dei fascicoli', 'Passi 7 e 8: permessi e catena dell’AI', 'Passi 9 e 10: tenuta nel tempo, pilota, collaudo', 'Il giorno del passaggio: dati vecchi, abitudini vecchie'],
    lab: ['La macchina dei segnaposto', 'Guarda che cosa vede il fornitore dell’AI, prima e dopo. Poi tocca a te preparare un fascicolo.'],
    guardiano: ['Capomastro Betta', 'Casco in testa. Qui si costruisce per davvero, un passo alla volta.'],
  },
  {
    nome: 'La Vetta', sotto: 'Il mestiere del project manager',
    impari: ['Guidare un progetto con le domande giuste', 'Decidere nelle zone grigie in modo difendibile', 'Stabilire quando un sistema è pronto per i dati veri'],
    lezioni: ['Il project manager fa le domande', 'Zone grigie e rischio accettato', '«Sicuro abbastanza»: il modello delle minacce', 'La squadra e i costi che non si vedono', 'Il rilascio e la vita dopo'],
    lab: ['Otto situazioni da decidere', 'Le ultime due sono zone grigie: si difende più di una risposta, e conta come la motivi.'],
    guardiano: ['L’Eco della Vetta', 'Quassù rispondo sempre con una domanda. E tu, che cosa chiederesti?'],
  },
];

// ---------------------------------------------------------------------
// TESTI della pagina del corso
// ---------------------------------------------------------------------
export const T = {
  seo: {
    title: `${CORSO.titolo}: corso online da zero | Ovia`,
    desc: `Il corso per dirigere e governare l’AI anche se non sai programmare: 12 mondi in 3D, un’insegnante virtuale alla lavagna, il piano del tuo progetto e il certificato. ${PREZZO.euro} €, anche a rate.`,
  },
  hero: {
    et: 'Corso online da zero · circa 8 ore, quando vuoi',
    h1: 'Per dirigere e\u00a0governare l’AI.', // seconda riga del titolo: la prima è il nome del corso
    lead: 'Anche se non sai programmare. Dodici mondi in 3D, un’insegnante alla lavagna in ognuno, 70 lezioni da pochi minuti. E un risultato da portare via: il piano del tuo progetto, pronto da dare a chi lo costruirà.',
    nota: `IVA inclusa, anche in ${A_RATE} senza interessi. Hai ${RECESSO_GIORNI} giorni per ripensarci.`,
    gioca: 'Gioca gratis il primo mondo',
    qui: 'Gioca qui',
    quiNota: 'il primo mondo è gratis, senza registrazione',
  },
  fatti: [
    ['12', 'mondi in 3D da attraversare'],
    ['70', 'lezioni da 3\u2060–\u20605 minuti'],
    ['12', 'laboratori in cui provi tu'],
    ['28', 'domande che diventano il tuo Piano'],
    ['8 ore', 'circa, quando e dove vuoi'],
  ],
  perChi: {
    h: 'Per chi deve decidere, non per chi deve programmare.',
    p: 'L’AI prepara il lavoro. Che cosa farle fare, con quali dati e chi controlla lo decide una persona. Questo corso è per quella persona.',
    si: [
      ['Titolari di studio, associazione o impresa', 'Hai dati riservati e ogni settimana qualcuno ti propone un sistema con l’AI. Vuoi capire quale serve e che cosa chiedere prima di firmare.'],
      ['Chi si è ritrovato il progetto AI in azienda', 'Non sei un tecnico, ma tocca a te parlare con i fornitori, scegliere e rispondere del risultato.'],
      ['Chi costruisce con l’AI o con strumenti pronti', 'Metti insieme un’app in un pomeriggio. Vuoi imparare a consegnarne una che regga dati veri.'],
      ['Studenti e chi sta cambiando lavoro', 'Vuoi imparare la parte del lavoro che resta alle persone: decidere che cosa far fare all’AI, e controllarla.'],
    ],
    noH: 'Non fa per te se',
    no: [
      'vuoi imparare a scrivere codice: qui impari a guidare chi lo scrive;',
      'cerchi trucchi per fare domande migliori a una chat: qui si parla di sistemi interi;',
      'ti serve un titolo riconosciuto o un parere legale sul tuo caso: qui trovi un metodo e un certificato di completamento.',
    ],
  },
  saprai: {
    h: 'Che cosa saprai fare, già dal giorno dopo.',
    p: 'Dirigere vuol dire portare un sistema AI dall’idea all’uso: scopo, persone, tempi, costi. Governare vuol dire tenerlo sotto controllo: quali dati usa, che cosa può fare da solo, chi ne risponde.',
    voci: [
      ['Leggere un preventivo', 'e vedere che cosa manca: accessi, copie, registri, tempi, costi dopo il lancio.'],
      ['Disegnare i dati su carta', 'in nove passi, e consegnare a chi costruisce uno schema che si può usare.'],
      ['Seguire ogni dato', 'dalla prima telefonata al documento inviato: dove sta, chi lo vede, con quale contratto.'],
      ['Tenere il timone', 'un calendario con il margine, il conto dei tre anni, i rischi scritti, mezz’ora ogni lunedì per sapere a che punto sei.'],
      ['Dividere i compiti', 'tra l’AI, che prepara, e le persone, che decidono. E misurare quanto sbaglia, prima di fidarti.'],
      ['Fermare un sistema non pronto', 'con 59 domande di sicurezza. Diciannove sono bloccanti: se manca una di quelle, non si parte.'],
    ],
  },
  come: {
    h: 'Come funziona',
    p: 'Quattro cose, sempre nello stesso ordine. Le tappe sono corte: si fanno anche in pausa.',
    passi: [
      ['Ti siedi in classe', 'In ogni mondo Pallino si siede al banco e Chiara spiega alla lavagna. Poi lo esplori, con la tastiera o con il dito: ogni tappa è una lezione breve, con un disegno e un esempio.'],
      ['Fai il tuo progetto', 'Lungo la strada trovi 28 domande sul tuo lavoro. Rispondi con parole tue: le risposte restano salvate.'],
      ['Superi i guardiani', 'Alla fine di ogni mondo un guardiano ti fa le sue domande. Ogni risposta giusta rompe uno scudo. Se sbagli ricevi un indizio, e riprovi.'],
      ['Porti a casa due cose', 'Il Piano del tuo progetto in PDF e un certificato con il tuo nome e un codice che chiunque può controllare.'],
    ],
  },
  scene: {
    invito: ['Siediti in classe', 'Chiara spiega il mondo alla lavagna, 5 minuti'],
    domanda: { n: 6, q: 'Quali ruoli esistono, e che cosa può vedere e fare ognuno?', r: 'Gli operatori vedono le pratiche della loro sede. Marta vede tutto e assegna' },
    guardiano: { n: 3, chi: 'Capo Bullone', q: 'Scegli la regione «Europa» per l’hosting. Che cosa hai deciso?' },
  },
  chiara: {
    h: 'C’è chi impara leggendo. C’è chi impara guardando.',
    p: 'In ogni mondo c’è una classe. Ti siedi al banco, suona la campanella e Chiara comincia: disegna mentre parla, fa un esempio diverso da quello scritto, poi si ferma e ti chiede se hai capito.',
    invito: 'Siediti: comincia la lezione', durata: '5 minuti, gratis',
    voci: [
      ['Alla lavagna', 'Una lezione per ogni mondo, da cinque a otto minuti, divisa in capitoli. Con i sottotitoli e alla velocità che vuoi tu.'],
      ['Alzi la mano', 'Un passaggio non ti è chiaro? Alzi la mano e glielo scrivi: te lo rispiega in un altro modo, con un altro esempio. A ogni ora, anche di notte.'],
      ['Ti dice che cos’è', 'Chiara non è una persona: volto, voce e risposte sono generati con l’intelligenza artificiale. Dei contenuti risponde L3 Innovation S.r.l.'],
    ],
    alt: 'La lezione vista dal banco: Chiara, l’insegnante virtuale del corso, in piedi accanto a una lavagna blu con il disegno di un’app; davanti a te il quaderno, la matita e Pallino che ascolta',
    eti: 'Insegnante virtuale · volto e voce generati con l’AI',
  },
  guardiani: { h: 'Dodici guardiani. Nessuno passa senza rispondere.' },
  programma: {
    h: 'Il programma: dodici mondi, in fila.',
    p: 'Si parte da com’è fatto un software e si arriva a dire «è pronto», oppure «non ancora», con le ragioni scritte. Apri un mondo per vedere che cosa c’è dentro.',
  },
  piano: {
    h: 'Esci con il piano del tuo progetto.',
    p: [
      'Un corso finisce. Un piano si usa il giorno dopo.',
      'Le 28 risposte che dai lungo la strada diventano un documento ordinato: perché farlo, su quali dati, chi lo usa, dove si ferma l’AI, quanto costa in tre anni, quando ci si ferma a decidere.',
      'Lo scarichi in PDF e lo dai a chi lo costruirà: il tuo sviluppatore, un’agenzia, un fornitore. Anche a noi, se vuoi: è il miglior punto di partenza per un Process Check.',
    ],
    nota: 'Nell’esempio vedi Terraferma, un’associazione inventata per il corso: aiuta famiglie e piccole imprese sommerse dai debiti. Ti accompagna in ogni domanda, così non parti mai dal foglio bianco.',
    doc: {
      et: 'Piano di progetto', nome: 'Terraferma', sotto: 'Associazione inventata · sedi di Parma e Bari · 12 persone', tag: 'Esempio',
      righe: [
        ['L’idea in una frase', 'Per sapere a che punto è una pratica bisogna chiedere a tre colleghi. Vogliamo che chi la segue lo sappia in trenta secondi.'],
        ['Chi vede che cosa', 'Gli operatori vedono le pratiche della loro sede. Marta, la coordinatrice, vede tutto e assegna. La segreteria vede le scadenze, non i dati sulla salute.'],
        ['Che cosa fa l’AI', 'Riassume le telefonate, ricava i dati dai documenti e scrive le bozze delle lettere.'],
        ['Dove si ferma', 'Non invia, non cancella e non firma nulla. Ogni bozza la corregge e la approva una persona.', 'me'],
        ['Chi tocca i dati', 'Cinque fornitori, ognuno con il suo accordo scritto. Finché ne manca uno, non si parte.'],
        ['La prima prova', 'Solo la sede di Parma, otto pratiche, quattro settimane. Quattro misure, ognuna con il suo numero. Se una non passa, Bari aspetta.'],
      ],
    },
  },
  compreso: {
    h: 'Che cosa è compreso',
    voci: [
      ['70 lezioni in 12 mondi', 'Brevi, illustrate, con un esempio concreto ciascuna. Si possono anche ascoltare.'],
      ['12 lezioni in classe', 'Ti siedi e Chiara spiega ogni mondo alla lavagna. Più di un’ora in tutto, con i sottotitoli.'],
      ['Chiedi a Chiara', 'La tutor virtuale, dentro ogni lezione, a ogni ora del giorno e della notte.'],
      ['12 laboratori', 'Ordini, scegli, ispezioni, smisti. Si impara provando.'],
      ['12 prove dei guardiani', '65 domande in tutto. A ogni errore un indizio, a ogni risposta giusta il perché.'],
      ['La prova finale', 'Un caso che non hai mai visto, sei fogli da leggere e una decisione da scrivere.'],
      ['Il tuo progetto', '28 domande che diventano il Piano di progetto in PDF.'],
      ['I fogli di lavoro', 'Un foglio di calcolo già pronto con calendario, conti, rischi e registri. E la scheda dei primi dieci minuti.'],
      ['Verifica di sicurezza', '59 domande per capire se un sistema regge, 19 bloccanti.'],
      ['Le 24 domande del project manager', 'Da tenere davanti a ogni riunione.'],
      ['Glossario', '180 termini spiegati con parole normali, a un clic da ogni lezione.'],
      ['Certificato di completamento', 'Con il tuo nome, un codice che chiunque può verificare e tutto pronto per LinkedIn.'],
      ['Accesso senza scadenza', 'Computer, tablet e telefono. Riprendi sempre da dove eri.'],
    ],
  },
  docente: {
    h: 'Chi c’è dietro',
    nome: 'Luca Lorenzo', ruolo: 'Fondatore e CEO di Ovia',
    p: [
      'Luca ha fondato L3 Innovation, a Olbia, e ha seguito da vicino lo sviluppo dei software per il sovraindebitamento, che hanno gestito oltre 15.000 pratiche. Pratiche lunghe, dati delicatissimi e, dall’altra parte, persone in un momento difficile: lì un errore costa caro.',
      'Oggi guida Ovia con un’idea semplice: partire dal lavoro reale delle persone, mettere la sicurezza dei dati al primo posto e usare l’AI solo dove produce un risultato. È lo stesso ordine in cui è costruito il corso.',
      'Alla lavagna trovi Chiara, un’insegnante virtuale creata con l’AI. Dei contenuti risponde L3 Innovation S.r.l., la società di Luca.',
    ],
    cit: 'Non vendiamo intelligenza artificiale. Togliamo dal lavoro delle persone tutto ciò che non richiede una persona.',
    link: 'La storia di Ovia',
  },
  prezzo: {
    h: 'Quanto costa',
    p: `${PREZZO.euro} € a persona, IVA inclusa. Li paghi insieme o in dieci mesi, senza interessi: la cifra non cambia.`,
    uno: {
      h: 'Tutto insieme', cifra: PREZZO.euro, sotto: 'IVA inclusa, una volta sola',
      voci: ['Il corso si apre per intero, subito', 'Vai al passo che vuoi, anche tutto in un fine settimana', 'Puoi comprarlo per te, per un’altra persona o per un gruppo', `Rimborso completo entro ${RECESSO_GIORNI} giorni`],
      cta: `Iscriviti · ${PREZZO.euro} €`, piu: ['È per un’altra persona?', 'Compralo come regalo'],
    },
    rate: {
      h: `In ${PREZZO.rate.quante} rate`, cifra: PREZZO.rate.euro, accanto: 'al mese', sotto: `IVA inclusa, senza interessi. In tutto ${PREZZO.rate.quante * PREZZO.rate.euro} €`,
      voci: ['La prima rata apre i primi tre mondi', 'Ogni mese si apre il mondo dopo. Con la decima è tutto aperto', 'Hai fretta? Paghi una rata in anticipo, quando vuoi', 'Ti fermi quando vuoi, e ciò che hai aperto resta tuo'],
      cta: `Comincia con ${PREZZO.rate.euro} €`, piu: `Con la carta, per un posto solo. Rimborso completo entro ${RECESSO_GIORNI} giorni.`,
    },
    scala: {
      h: 'Che cosa hai aperto, mese per mese', etichetta: 'Rate pagate',
      p: 'Sposta il cursore: vedi i mondi aperti e quanto hai pagato.',
    },
    team: {
      h: 'Per lo studio, l’azienda, la classe',
      p: `${PREZZO.euro} € a persona. Compri i posti una volta e ricevi un codice: ognuno crea il suo account, attiva il suo posto e ha progressi, Piano e certificato suoi.`,
      cta: 'Acquista più posti', oltre: `Più di ${PREZZO.max} persone? Scrivici.`,
    },
  },
  recesso: {
    h: 'Quattordici giorni per cambiare idea.',
    p: 'Se il corso non fa per te, entro 14 giorni dall’acquisto riavrai tutto quello che hai pagato. Non chiediamo spiegazioni e vale anche se hai già cominciato. Si fa da soli, in un minuto, senza scrivere a nessuno.',
    btn: 'Recedi dal contratto qui',
  },
  certificato: {
    h: 'Alla fine, un certificato con il tuo nome.',
    p: 'Lo ricevi quando hai completato tutte le tappe e superato i dodici guardiani: nessuno lo ottiene solo per aver pagato. Se superi anche la prova finale, sul certificato c’è scritto.',
    siH: 'Che cosa dice', noH: 'Che cosa non è',
    si: ['Dice che hai completato il corso, con nome, data e codice', 'Chi lo riceve controlla il codice su una pagina pubblica', 'Puoi metterlo nel curriculum o su LinkedIn'],
    no: ['Non è un titolo di studio', 'Non è una certificazione professionale né un’abilitazione', 'Non è rilasciato da un ente accreditato: lo rilascia Ovia'],
  },
  fine: {
    h: 'Il primo mondo è gratis. Comincia da lì.',
    p: `Chiara alla lavagna, cinque lezioni, un laboratorio, un guardiano. Se ti piace come si impara qui dentro, gli altri undici mondi costano ${PREZZO.euro} €, anche in ${A_RATE}. Se non ti piace, non hai speso niente.`,
  },
};

// Domande frequenti: **grassetto** e [testo](/percorso) come nel resto del sito.
export const FAQ_CORSO = [
  ['Serve saper programmare?', 'No. Nel corso non si scrive una riga di codice. Impari come è fatto un sistema, che cosa chiedere a chi lo costruisce e come controllare il risultato. Ogni parola tecnica è spiegata la prima volta che compare e resta nel glossario.'],
  ['È un corso per usare l’AI nella gestione dei progetti?', 'No, è il contrario. Qui l’AI non è lo strumento con cui gestisci un progetto: è ciò che il progetto costruisce. Impari a portare un sistema AI dall’idea all’uso, cioè a dirigerlo, e a tenerlo sotto controllo, cioè a governarlo.'],
  ['Quanto dura?', 'Circa 8 ore in tutto, a tappe da 3–5 minuti, compreso il tempo per scrivere il tuo Piano. Non ci sono orari né scadenze: puoi farne una al giorno o finirlo in un fine settimana. I progressi si salvano da soli.'],
  ['Funziona dal telefono?', 'Sì: telefono, tablet e computer. Sul telefono muovi Pallino con il dito, al computer con la tastiera. Inizi su un dispositivo e riprendi su un altro. Se il tuo non regge il 3D, c’è la versione a mappa con le stesse lezioni.'],
  ['Posso provarlo prima di pagare?', 'Sì. Il primo mondo, «Il Campo Base», è gratis e senza registrazione: Chiara alla lavagna, 5 lezioni, un laboratorio e il primo guardiano. [Giocalo adesso](/academy/prova/).'],
  ['Chi è Chiara?', 'È l’insegnante virtuale del corso: il volto e la voce sono generati con l’intelligenza artificiale, e lo trovi scritto in ogni video. Spiega alla lavagna ciò che c’è nelle lezioni scritte, con altri esempi. Dei contenuti risponde L3 Innovation S.r.l.'],
  ['Posso fare domande durante il corso?', `Sì. Dentro ogni mondo c’è «Chiedi a Chiara»: scrivi che cosa non ti è chiaro e te lo rispiega in un altro modo, o con un esempio del tuo mestiere. Risponde a ogni ora, anche di notte. È un assistente AI, non una persona: può sbagliare, e se non è d’accordo con una lezione vale la lezione. Il massimo è ${TUTOR.ora} domande in un’ora e ${TUTOR.giorno} in un giorno. Le domande dei guardiani non le risolve al posto tuo: ti aiuta a ragionare.`],
  ['Come faccio a sapere se ho imparato davvero?', 'Alla fine c’è una prova su un caso che nel corso non hai mai visto: sei fogli da leggere, dodici domande e una decisione da scrivere. Tre domande sono decisive, perché lì un errore farebbe male a qualcuno: vanno prese tutte. Se vuoi, fai anche una prova d’ingresso prima di cominciare: alla fine vedi i due risultati uno accanto all’altro.'],
  ['Il corso basta per dirigere un progetto?', 'Ti insegna un metodo e te lo fa usare: scopo, tappe, conti, rischi, fornitori, sicurezza, collaudo. Non sostituisce l’esperienza, e su un sistema con dati veri servono anche uno sviluppatore esperto e chi segue la privacy. Il corso ti insegna quando chiamarli e che cosa chiedere.'],
  ['Devo avere già un progetto in mente?', 'No. Se ce l’hai, esci con il suo Piano. Se non ce l’hai, segui il caso guida: Terraferma, un’associazione inventata con problemi molto reali. Potrai tornare e rispondere quando il progetto arriva.'],
  ['E se non mi piace?', 'Hai 14 giorni dall’acquisto per recedere e riavere tutto quello che hai pagato, anche se hai già cominciato e anche se paghi a rate. Non devi spiegare perché. Con il recesso si chiude l’accesso e l’eventuale certificato viene revocato.'],
  ['Quando scade l’accesso?', 'Non scade. Lo garantiamo per almeno 24 mesi dall’acquisto. Se un giorno dovessimo chiudere il corso, ti avvisiamo 90 giorni prima, così hai il tempo di finirlo e di scaricare Piano e certificato.'],
  ['Posso comprarlo per i miei collaboratori, o regalarlo?', `Sì. Quando acquisti più posti ricevi un codice da girare a chi vuoi: ognuno crea il proprio account e attiva il suo posto. Il prezzo è lo stesso per ogni persona, ${PREZZO.euro} €. Per regalarne uno solo, quando acquisti spunta «È un regalo»: ricevi un codice da consegnare a chi vuoi tu. I regali e i posti per i gruppi si pagano tutti insieme.`],
  ['Ricevo la fattura?', 'Se acquisti con partita IVA inserisci i dati al momento del pagamento e la ricevi da L3 Innovation S.r.l., la società che gestisce Ovia: una sola se paghi tutto insieme, una per ogni rata se paghi a rate. In ogni caso ti arriva per email la conferma dell’ordine.'],
  ['Come si paga?', `Online, su una pagina protetta di Stripe. I dati della tua carta non passano da noi. Puoi pagare ${PREZZO.euro} € una volta sola, con i metodi che vedi lì, oppure ${A_RATE} al mese con la carta. Dopo la decima rata gli addebiti finiscono da soli: nessun rinnovo.`],
  ['Come funzionano le rate?', `Paghi ${PREZZO.rate.euro} € al mese per ${PREZZO.rate.quante} mesi, senza interessi: in tutto ${PREZZO.euro} €, come chi paga insieme. Ogni rata apre una parte del corso: la prima i primi tre mondi, ognuna delle altre il mondo dopo. Se vuoi correre, ne paghi una in anticipo o paghi tutto il resto: il mondo si apre subito e il piano si accorcia.`],
  ['Perché con le rate il corso non si apre tutto subito?', 'Perché così non fai un debito. Paghi ogni parte prima di riceverla, quindi non c’è un finanziamento, non ci sono interessi e non c’è niente da restituire se cambi idea.'],
  ['Posso fermare le rate?', 'Quando vuoi, da solo, dalla pagina «Le tue rate»: non devi spiegare perché e non ci sono penali. Se per errore un addebito parte lo stesso, te lo restituiamo noi. I mondi delle rate che hai pagato restano tuoi, con i progressi e le risposte. Se più avanti vuoi continuare, riparti da dove eri e paghi una rata alla volta. Il certificato arriva quando li hai completati tutti e dodici.'],
  ['Il certificato vale come titolo?', 'No, ed è giusto dirlo prima. È un certificato di completamento: dice che hai fatto tutto il percorso e superato le prove, e chiunque può controllarlo con il codice. Non è un titolo di studio né una certificazione professionale, non è rilasciato da un ente accreditato e non abilita a nessuna professione.'],
  ['È una consulenza legale?', 'No. Il corso spiega in parole semplici le regole su dati e AI e ti insegna quali domande portare a chi se ne occupa. Per decidere sul tuo caso serve un avvocato o chi segue la privacy per te.'],
  ['Che fine fanno i miei dati e le risposte sul mio progetto?', 'Servono a farti usare il corso: account, progressi, Piano, certificato. Non li vendiamo. Le risposte sul progetto le vedi tu; se vuoi mandarcele per un preventivo, sei tu a deciderlo. Le domande che fai a Chiara noi non le conserviamo: per avere la risposta passano da un fornitore di AI negli Stati Uniti. Ti chiediamo solo di non scrivere da nessuna parte dati di clienti veri. I dettagli, compreso dove stanno i dati, sono nella [Privacy Policy](/privacy.html).'],
  ['Se cambia una legge, il corso si aggiorna?', 'Quando correggiamo una lezione la trovi aggiornata nel tuo corso, senza pagare altro. Le fonti ufficiali sono elencate nel corso, con il link: puoi controllare da te.'],
];

// ---------------------------------------------------------------------
// TESTI dell'hub /academy/
// ---------------------------------------------------------------------
export const T_HUB = {
  seo: {
    title: 'Ovia Academy: i corsi per chi dirige l’AI | Ovia',
    desc: 'Ovia Academy: corsi online per chi deve decidere che cosa far fare all’AI, e risponderne. Si giocano e si fanno sul proprio progetto. Il primo mondo è gratis.',
  },
  hero: {
    et: 'Ovia Academy',
    h1: ['L’AI è lo strumento.', 'Qui impari a dirigerla.'],
    lead: 'La scuola di Ovia per chi deve decidere che cosa far fare all’AI, e risponderne. Si gioca, si lavora sul proprio progetto, si finisce con qualcosa in mano. Senza scrivere codice.',
  },
  corso: {
    et: 'Il primo corso',
    p: 'Per dirigere e governare l’AI, anche se non sai programmare. Dodici mondi in 3D, un’insegnante alla lavagna e un guardiano in ognuno, il piano del tuo progetto in PDF e un certificato con il tuo nome.',
    cta: 'Scopri il corso',
  },
  come: {
    h: 'Come sono fatti i corsi di Ovia',
    voci: [
      ['Si giocano', 'Ogni argomento è un mondo da attraversare. Una tappa dura dai 3 ai 5 minuti: si fa anche in pausa.'],
      ['Si fanno sul tuo lavoro', 'Mentre impari rispondi a domande sul tuo progetto. Alla fine hai un documento da usare, non solo appunti.'],
      ['Si controllano', 'Prove alla fine di ogni mondo e un certificato con un codice che chiunque può verificare.'],
      ['Restano tuoi', 'Quello che paghi resta aperto: l’accesso non scade e riprendi da dove eri, da qualsiasi dispositivo.'],
    ],
  },
  certificato: {
    h: 'Alla fine, un certificato con il tuo nome.',
    p: 'Lo ricevi quando hai completato tutte le tappe e superato tutte le prove. È fatto per essere mostrato: a un cliente, a un’azienda, sul tuo profilo.',
  },
  team: {
    h: 'Per lo studio, l’azienda, la classe.',
    p: 'Un progetto AI funziona se chi lo usa sa che cosa sta usando. Compri i posti una volta, ricevi un codice e lo giri a chi vuoi: ognuno ha i suoi progressi, il suo Piano e il suo certificato.',
    cta: 'Compra più posti',
  },
  prossimi: {
    h: 'Altri corsi sono in preparazione.',
    p: 'Li decidiamo ascoltando chi ha fatto il primo. C’è un argomento che ti servirebbe? Scrivici due righe: leggiamo tutto.',
    cta: 'Dicci che corso vorresti',
  },
  dopo: {
    h: 'E dopo il corso?',
    p: 'Chi impara sa che cosa chiedere. Da lì hai due strade, e puoi anche fermarti qui.',
    voci: [
      ['Usi uno strumento pronto', 'I sistemi Ovia già costruiti, da configurare sul tuo studio.', '/servizi/', 'Vedi gli strumenti'],
      ['Te lo fai costruire', 'Porti il Piano di progetto al Process Check e si parte da lì.', '/#prossimo-passo', 'Prenota il Process Check'],
    ],
  },
};

// Blocco in homepage (solo italiano)
export const T_HOME = {
  et: 'Ovia Academy',
  h: 'Prima di farti costruire un sistema, impara a dirigerlo.',
  p: `«${CORSO.titolo}» è il corso per chi deve dirigere e governare l’AI senza saper programmare. Si gioca: dodici mondi in 3D, un’insegnante alla lavagna in ognuno, e alla fine hai in mano il piano del tuo progetto.`,
  cta: 'Scopri il corso',
  prova: 'Gioca gratis',
};
