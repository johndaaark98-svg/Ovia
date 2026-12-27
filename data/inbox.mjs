// =====================================================================
// OVIA INBOX — prodotto in evidenza (dic 2026).
// Unica fonte dei testi del blocco in homepage e della sezione
// "Tutte le funzioni" della pagina servizio /servizi/inbox.html.
// Le funzioni descritte sono quelle della specifica del prodotto
// (repo ovia-inbox, docs/SPECIFICA.md): non aggiungere promesse che il
// prodotto non mantiene.
// =====================================================================

// Icone 24x24, solo tratto (stroke = currentColor).
const IC = {
  caselle: '<path d="M3 8l9 6 9-6"/><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 2.5h10"/>',
  tipi: '<path d="M4 6h10M4 12h16M4 18h7"/><circle cx="18" cy="6" r="2"/><circle cx="14" cy="18" r="2"/>',
  bozza: '<path d="M4 20h4l10.5-10.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 7.5l3 3"/>',
  compiti: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12l2.5 2.5L16 9"/>',
  scadenze: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/>',
  pec: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  truffe: '<path d="M12 3l9.5 17h-19L12 3z"/><path d="M12 10v4.5M12 17.5v.01"/>',
  oggi: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
  imprevisti: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/>',
  agenda: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3M8 17h6"/>',
  passa: '<path d="M4 12h12M12 6l6 6-6 6"/><path d="M20 4v16"/>',
  impara: '<path d="M4 19V8l8-4 8 4v11"/><path d="M9 19v-6h6v6"/><circle cx="12" cy="9" r="1"/>',
};

export const INBOX_ICONE = IC;

export const INBOX = {
  it: {
    eyebrow: 'Usa · Ovia Inbox',
    h: 'La posta di tutto lo studio, già ordinata.',
    lead: 'Ovia Inbox legge le email e le PEC di tutte le caselle dello studio, le ordina per tipo, trasforma in compiti con scadenza quelle che chiedono un’azione e prepara le bozze di risposta. Nessuna email parte senza che una persona dello studio la controlli e prema Invia.',
    quick: ['Email e PEC di tutte le caselle in un solo posto', 'Compiti assegnati a chi segue quel cliente', 'Bozze pronte, invio solo con il tuo clic'],
    btn: 'Scopri Ovia Inbox',
    btn2: 'Prenota il Process Check',
    featH: 'Tutto quello che fa Ovia Inbox',
    featP: 'Dodici funzioni, un solo principio: Ovia prepara, le persone dello studio decidono.',
    altro: 'Mostra tutte e dodici le funzioni', meno: 'Mostra solo le prime quattro',
    features: [
      ['caselle', 'Una sola posta per tutto lo studio', 'Caselle personali, caselle condivise e PEC in un unico posto, anche su più sedi. Ognuno vede solo ciò che gli spetta.'],
      ['tipi', 'Ordinata per tipo', 'Enti, Da rispondere, Da fare, Da girare, Solo da leggere, Rumore. Se non è sicura non sceglie: la mail va in «Da controllare», con il perché.'],
      ['bozza', 'Bozze di risposta pronte', 'Nel tono e con la firma dello studio, già nelle Bozze di Outlook. Correggi e invii con un clic, con 10 secondi per annullare.'],
      ['compiti', 'Compiti dalle email', 'Ogni mail che chiede un’azione diventa un compito con scadenza, assegnato a chi segue quel cliente. Bacheca con Da fare, In corso, Bloccati, Fatti.'],
      ['scadenze', 'Scadenze verificate', 'Una data proposta da Ovia vale solo se la frase da cui nasce è davvero nella mail. Nessuna scadenza inventata.'],
      ['pec', 'Nessuna PEC dimenticata', 'Ogni PEC genera sempre un compito, anche solo «leggere la PEC». Una PEC non finisce mai tra le mail da leggere senza che qualcuno l’abbia vista.'],
      ['truffe', 'Truffe segnalate', 'Cambi di IBAN, pagamenti urgenti e mittenti che fingono di essere un ente o un cliente vengono marcati come sospetti: nessuna bozza, nessun compito automatico.'],
      ['oggi', 'La giornata in una frase', 'La pagina Oggi dice subito cosa non perdere, cosa aspetta te e cosa scade, in quest’ordine.'],
      ['imprevisti', 'Imprevisti in vista', 'Compiti bloccati con il motivo, compiti scaduti e scadenze degli enti dei prossimi sette giorni, in un colpo d’occhio.'],
      ['agenda', 'Calendario e agenda', 'Tutte le scadenze dello studio e l’agenda personale di ognuno. Scrivi come parli: «venerdì alle 15 chiamare Rossi».'],
      ['passa', 'Assegna, detta, allega, inoltra', 'Passi un compito a un collega con un messaggio scritto o dettato, file e foto, oppure con la mail così com’è.'],
      ['impara', 'Impara dallo studio', 'Correzioni, regole per casella e istruzioni di stile: più lo studio la usa, più Ovia lavora come lavora lo studio.'],
    ],
    secH: 'Le regole che non cambiano',
    security: [
      'Nessun invio automatico, mai',
      'La posta resta nella tua casella',
      'Codici fiscali, partite IVA e IBAN sostituiti prima dell’AI',
      'Dati in Unione europea',
      'Nessun addestramento sui tuoi dati',
      'Accesso con l’account Microsoft dello studio',
      'Nessuna misura del lavoro delle singole persone',
      'Si spegne con un clic',
    ],
    fits: 'Funziona con Outlook e Microsoft 365, caselle personali e condivise. Le PEC arrivano con l’inoltro impostato dal tuo fornitore. Si lavora dall’app Ovia, dal telefono o direttamente in Outlook.',
    // anteprima (dati inventati)
    pv: {
      bar: 'Ovia Inbox · Oggi',
      line: 'Due cose da non perdere: una PEC dell’Agenzia delle Entrate e una richiesta sospetta di cambio IBAN.',
      rows: [
        ['pec', 'PEC', 'Agenzia delle Entrate', 'Comunicazione di irregolarità · Rossi Srl', 'A Giulia · entro il 18/12'],
        ['ans', 'Da rispondere', 'Mario Bianchi', 'Documenti per la dichiarazione', 'Bozza pronta'],
        ['sus', 'Sospetta', 'Fornitore Servizi', 'Nuovo IBAN per un pagamento urgente', 'Segnalata · nessuna bozza'],
        ['fwd', 'Da girare', 'Verdi & C. Snc', 'Rinnovo del contratto di locazione', 'Passa a Marco'],
      ],
      draft: 'Bozza a Mario Bianchi',
      send: 'Invia',
      undo: '10 s per annullare',
      note: 'Esempio dimostrativo con nomi e dati inventati.',
    },
  },
  en: {
    eyebrow: 'Use · Ovia Inbox',
    h: 'Your whole firm’s email, already sorted.',
    lead: 'Ovia Inbox reads the emails and certified emails (PEC) of every mailbox in the firm, sorts them by type, turns the ones that need action into tasks with a deadline and prepares reply drafts. No email goes out until a person at the firm has checked it and pressed Send.',
    quick: ['Email and PEC from every mailbox in one place', 'Tasks assigned to whoever looks after that client', 'Drafts ready, sent only when you click'],
    btn: 'Discover Ovia Inbox',
    btn2: 'Book the Process Check',
    featH: 'Everything Ovia Inbox does',
    featP: 'Twelve features, one principle: Ovia prepares, the people at the firm decide.',
    altro: 'Show all twelve features', meno: 'Show only the first four',
    features: [
      ['caselle', 'One inbox for the whole firm', 'Personal mailboxes, shared mailboxes and PEC in one place, across several offices too. Everyone sees only what is theirs.'],
      ['tipi', 'Sorted by type', 'Authorities, To reply, To do, To pass on, Read only, Noise. When it isn’t sure it doesn’t choose: the email goes to “To check”, with the reason.'],
      ['bozza', 'Reply drafts ready', 'In the firm’s tone and signature, already in your Outlook Drafts. Edit and send with one click, with 10 seconds to undo.'],
      ['compiti', 'Tasks from emails', 'Every email that asks for action becomes a task with a deadline, assigned to whoever looks after that client. Board with To do, In progress, Blocked, Done.'],
      ['scadenze', 'Verified deadlines', 'A date suggested by Ovia only counts if the sentence it comes from is really in the email. No invented deadlines.'],
      ['pec', 'No PEC forgotten', 'Every certified email always creates a task, even just “read the PEC”. A PEC never ends up among the read-only emails without someone seeing it.'],
      ['truffe', 'Fraud flagged', 'IBAN changes, urgent payments and senders pretending to be an authority or a client are marked as suspicious: no draft, no automatic task.'],
      ['oggi', 'Your day in one sentence', 'The Today page tells you straight away what not to miss, what is waiting for you and what is due, in that order.'],
      ['imprevisti', 'Problems in sight', 'Blocked tasks with the reason, overdue tasks and authority deadlines for the next seven days, at a glance.'],
      ['agenda', 'Calendar and agenda', 'All the firm’s deadlines and each person’s own agenda. Write the way you speak: “Friday at 3pm call Rossi”.'],
      ['passa', 'Assign, dictate, attach, forward', 'Hand a task to a colleague with a written or dictated message, files and photos, or with the email as it is.'],
      ['impara', 'Learns from the firm', 'Corrections, per-mailbox rules and style instructions: the more the firm uses it, the more Ovia works the way the firm works.'],
    ],
    secH: 'The rules that never change',
    security: [
      'No automatic sending, ever',
      'Email stays in your mailbox',
      'Tax codes, VAT numbers and IBANs replaced before the AI',
      'Data in the European Union',
      'No training on your data',
      'Sign-in with the firm’s Microsoft account',
      'No measuring of individual people’s work',
      'Switched off with one click',
    ],
    fits: 'Works with Outlook and Microsoft 365, personal and shared mailboxes. PEC arrives through the forwarding set up with your provider. Work from the Ovia app, from your phone or directly in Outlook.',
    pv: {
      bar: 'Ovia Inbox · Today',
      line: 'Two things not to miss: a PEC from the Revenue Agency and a suspicious IBAN change request.',
      rows: [
        ['pec', 'PEC', 'Revenue Agency', 'Notice of irregularity · Rossi Srl', 'To Giulia · by 18/12'],
        ['ans', 'To reply', 'Mario Bianchi', 'Documents for the tax return', 'Draft ready'],
        ['sus', 'Suspicious', 'Fornitore Servizi', 'New IBAN for an urgent payment', 'Flagged · no draft'],
        ['fwd', 'To pass on', 'Verdi & C. Snc', 'Lease renewal', 'Pass to Marco'],
      ],
      draft: 'Draft to Mario Bianchi',
      send: 'Send',
      undo: '10 s to undo',
      note: 'Demonstration example with invented names and data.',
    },
  },
};
