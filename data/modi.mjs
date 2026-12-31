// =====================================================================
// OVIA — I tre modi di lavorare con Ovia: Impara, Usa, Fai costruire.
// UNICA fonte: la usano il menu e il piè di pagina (scripts/lib/layout.mjs), la sezione
// «Tre modi» e «Trova la tua strada» in home (scripts/lib/modi-blocco.mjs) e llms.txt.
// I nomi e l'ordine non si cambiano pagina per pagina: si cambiano qui.
// =====================================================================

import { A_RATE, PREZZO } from './academy.mjs';

// Dove porta «Impara»: le pagine dell'Academy.
export const ACADEMY = '/academy/';
export const SONAR = '/sonar.html';

// Strumenti pronti («Usa»), nell'ordine in cui compaiono. La suite apre i suoi quattro strumenti.
export const STRUMENTI = {
  it: [
    { id: 'inbox', nome: 'Ovia Inbox', frase: 'Email e PEC in ordine, risposte già scritte. Tu le approvi.', href: '/servizi/inbox.html' },
    { id: 'sonar', nome: 'Ovia Sonar', frase: 'Le imprese appena nate nella tua zona, i post per il tuo LinkedIn. Lista d’attesa aperta.', href: SONAR },
    { id: 'suite', nome: 'Suite sovraindebitamento', frase: 'Quattro strumenti per OCC, gestori della crisi e consulenti.', href: '/sovraindebitamento.html' },
  ],
  en: [
    { id: 'inbox', nome: 'Ovia Inbox', frase: 'Email in order, replies already written. You approve them.', href: '/en/services/inbox.html' },
    { id: 'sonar', nome: 'Ovia Sonar', frase: 'The companies just set up in your area, the posts for your LinkedIn. Waiting list open.', href: SONAR, it: true },
    { id: 'suite', nome: 'Debt-relief suite', frase: 'Four tools for Italian debt-restructuring bodies and consultants.', href: '/sovraindebitamento.html', it: true },
  ],
};
export const SUITE = [
  ['Ovia Pratiche', '/pacchetti.html'], ['Ovia Circolarizzazione', '/circolarizzazione.html'], ['Ovia Piano', '/piano.html'], ['Ovia Esecuzione', '/esecuzione.html'],
];

export const MODI = {
  it: {
    menu: ['Impara', 'Usa', 'Fai costruire'],
    h: 'Tre modi di lavorare con Ovia.',
    p: 'Il principio non cambia mai: il sistema prepara il lavoro, poi si ferma e aspetta te. Scegli tu da dove partire.',
    lista: [
      { id: 'impara', nome: 'Impara', h: 'Impari a dirigere e governare l’AI.',
        p: 'Ovia Academy è un corso pratico, anche per chi non sa programmare: le domande da fare, i dati da proteggere, i punti in cui deve decidere una persona.',
        punti: ['Circa 8 ore, a tappe da 3–5 minuti', 'Alla fine hai in mano il Piano del tuo progetto', 'La prima parte è gratis, senza registrazione'],
        nota: `${PREZZO.euro} €, anche in ${A_RATE}`, cta: 'Vai a Ovia Academy', href: ACADEMY },
      { id: 'usa', nome: 'Usa', h: 'Accendi uno strumento già pronto.',
        p: 'Già costruiti: li configuriamo sul tuo studio e cominci a usarli.',
        nota: 'Ognuno funziona da solo', cta: 'Guarda gli strumenti', href: '#usa' },
      { id: 'costruire', nome: 'Fai costruire', h: 'Costruiamo il sistema sul tuo lavoro.',
        p: 'Quando il tuo modo di lavorare non sta dentro un programma già fatto.',
        passi: ['Process Check: 30 minuti, senza impegno', 'Analisi e progetto, con costi e tempi scritti', 'Costruzione, sugli strumenti che usi già', 'Formazione delle persone che lo useranno'],
        nota: 'Si parte da una conversazione', cta: 'Prenota il Process Check', cal: true },
    ],
    filo: 'Le tre strade si parlano: chi impara sa cosa chiedere, chi usa vede il controllo umano in ogni passaggio, chi fa costruire arriva con le idee chiare. Il Piano di progetto del corso è il miglior punto di partenza per un Process Check.',
    strada: {
      h: 'Non sai quale? Trova la tua strada.', p: 'Tre domande, venti secondi. Ti diciamo da dove partire, e perché.',
      n: 'Domanda {n} di 3', tua: 'La tua strada', perche: 'Perché', detto: 'Hai risposto', rifai: 'Rispondi di nuovo', altre: 'Le altre due restano aperte', cambia: 'Cambia questa risposta',
      q: [
        { id: 'chi', h: 'Per chi cerchi una soluzione?', a: [['studio', 'Il mio studio', 'Commercialisti, avvocati, consulenti'], ['impresa', 'La mia impresa', 'Aziende, negozi, attività'], ['me', 'Per me', 'Voglio capire, o imparare un mestiere']] },
        { id: 'peso', h: 'Che cosa ti porta via più tempo?', a: [['posta', 'Email e messaggi'], ['clienti', 'Trovare nuovi clienti'], ['pratiche', 'Documenti e pratiche'], ['boh', 'Non lo so ancora']] },
        { id: 'come', h: 'Come vuoi partire?', a: [['impara', 'Imparo a farlo', 'Con calma, al mio ritmo'], ['usa', 'Uso qualcosa di pronto', 'Il prima possibile'], ['costruire', 'Lo costruite voi', 'Sul mio modo di lavorare']] },
      ],
      // Le risposte. Si cerca la chiave più precisa: come+peso+chi, poi come+peso, poi come.
      r: {
        impara: { modo: 'impara', h: 'Parti dal corso.', p: 'Vuoi saperlo fare: Ovia Academy ti insegna a dirigere e governare un progetto AI senza scrivere una riga di codice. Usa il tuo lavoro come esempio, e alla fine avrai un Piano pronto da far costruire a chiunque.' },
        'impara+posta': { modo: 'impara', h: 'Parti dal corso, con la tua posta come esempio.', p: 'Vuoi saperlo fare: il corso ti guida con 28 domande sul tuo lavoro. Rispondi pensando alle email, e alla fine avrai il Piano per metterle in ordine.' },
        'impara+boh': { modo: 'impara', h: 'Parti dal corso.', p: 'Non sai ancora dove usarla, ed è la domanda giusta: il corso comincia da lì, dallo scegliere il lavoro da cui partire. La prima parte è gratis.' },
        usa: { modo: 'costruire', h: 'Qui uno strumento pronto non basta.', p: 'Per questo lavoro non abbiamo uno strumento già fatto, e non te ne vendiamo uno che non c’entra. In trenta minuti di Process Check capiamo se conviene costruirlo.' },
        'usa+posta': { modo: 'usa', h: 'Parti da Ovia Inbox.', p: 'È già costruita per questo: legge email e PEC, le mette in ordine e scrive le risposte. Poi si ferma: niente parte senza il tuo clic.', cta: 'Scopri Ovia Inbox', href: '/servizi/inbox.html' },
        'usa+clienti+studio': { modo: 'usa', h: 'Parti da Ovia Sonar.', p: 'Ogni mattina ti mostra le imprese appena nate nella tua zona, con un motivo per presentarti, e prepara i post per il tuo LinkedIn. Non è ancora aperto a tutti: entri in lista d’attesa e ti avvisiamo noi.', cta: 'Guarda Ovia Sonar', href: SONAR },
        'usa+pratiche+studio': { modo: 'usa', h: 'Dipende dalle pratiche che segui.', p: 'Se segui il sovraindebitamento c’è una suite già pronta, uno strumento per ogni fase. Per le altre pratiche il sistema si costruisce sul tuo studio: si parte dal Process Check.', cta: 'Guarda la suite', href: '/sovraindebitamento.html' },
        'usa+boh': { modo: 'costruire', h: 'Prima capiamo dove va il tempo.', p: 'Scegliere uno strumento senza saperlo è il modo più facile per sprecare soldi. Il Process Check serve a questo: trenta minuti sul tuo lavoro vero.' },
        'usa+boh+me': { modo: 'impara', h: 'Parti dal corso.', p: 'Cerchi per te e non sai ancora dove usarla: uno strumento oggi sarebbe un acquisto alla cieca. Prova la prima parte del corso, è gratis e senza registrazione.' },
        costruire: { modo: 'costruire', h: 'Parti dal Process Check.', p: 'Ogni lavoro ha i suoi passaggi: li mettiamo in fila insieme, togliamo quelli ripetitivi e lasciamo a te le decisioni. Trenta minuti, senza impegno.' },
        'costruire+posta': { modo: 'costruire', h: 'Parti dal Process Check, dalla tua posta.', p: 'Le email toccano tutto il resto: si parte da quelle e si collegano agli strumenti che usi già. Se hai fretta, Ovia Inbox è già pronta.' },
        'costruire+clienti': { modo: 'costruire', h: 'Parti dal Process Check.', p: 'Costruiamo la strada dal primo contatto all’appuntamento: risposte in pochi minuti, e i messaggi importanti li approvi tu.' },
        'costruire+boh': { modo: 'costruire', h: 'Parti dal Process Check.', p: 'Non serve saperlo prima: guardiamo insieme il tuo lavoro vero e ti diciamo da dove conviene partire. Trenta minuti, senza impegno.' },
        'costruire+boh+me': { modo: 'impara', h: 'Prima il corso, poi il sistema.', p: `Per farci costruire qualcosa serve un’idea chiara. Il corso costa ${PREZZO.euro} €, anche a rate, e ti fa arrivare con un Piano scritto: da lì il Process Check diventa molto più utile.` },
      },
      altro: { impara: 'Vuoi capire prima di spendere: il corso.', usa: 'Vuoi partire subito: gli strumenti pronti.', costruire: 'Il tuo lavoro è particolare: lo costruiamo noi.' },
    },
  },
  en: {
    menu: ['Learn', 'Use', 'Have it built'],
    h: 'Three ways to work with Ovia.',
    p: 'The principle never changes: the system prepares the work, then stops and waits for you. You choose where to start.',
    lista: [
      { id: 'impara', nome: 'Learn', h: 'Learn to lead an AI\u00a0project.',
        p: 'Ovia Academy is a practical course, even for people who can’t code: the questions to ask, the data to protect, the points where a person must decide. In Italian for now.',
        punti: ['About 6 hours, in 3–5 minute steps', 'You finish with the Plan for your own project', 'The first part is free, no sign-up'],
        nota: `€${PREZZO.euro}, or ${PREZZO.rate.quante} monthly payments of €${PREZZO.rate.euro}`, cta: 'Go to Ovia Academy', href: ACADEMY, it: true },
      { id: 'usa', nome: 'Use', h: 'Switch on a ready-made tool.',
        p: 'Already built: we set them up for your firm and you start using them.',
        nota: 'Each one works on its own', cta: 'See the tools', href: '#usa' },
      { id: 'costruire', nome: 'Have it built', h: 'We build the system around your work.',
        p: 'For when the way you work doesn’t fit inside an off-the-shelf program.',
        passi: ['Process Check: 30 minutes, no obligation', 'Analysis and plan, with costs and timing in writing', 'Build, on the tools you already use', 'Training for the people who will use it'],
        nota: 'It starts with a conversation', cta: 'Book the Process Check', cal: true },
    ],
    filo: 'The three ways feed each other: people who learn know what to ask, people who use see human control at every step, people who have it built arrive with clear ideas. The course’s Project Plan is the best starting point for a Process Check.',
    strada: {
      h: 'Not sure which? Find your way in.', p: 'Three questions, twenty seconds. We tell you where to start, and why.',
      n: 'Question {n} of 3', tua: 'Your way in', perche: 'Why', detto: 'You answered', rifai: 'Answer again', altre: 'The other two stay open', cambia: 'Change this answer',
      q: [
        { id: 'chi', h: 'Who is it for?', a: [['studio', 'My firm', 'Accountants, lawyers, consultants'], ['impresa', 'My business', 'Companies, shops, services'], ['me', 'For me', 'I want to understand, or learn a trade']] },
        { id: 'peso', h: 'What takes up most of your time?', a: [['posta', 'Emails and messages'], ['clienti', 'Finding new clients'], ['pratiche', 'Documents and cases'], ['boh', 'I don’t know yet']] },
        { id: 'come', h: 'How do you want to start?', a: [['impara', 'I learn to do it', 'Calmly, at my own pace'], ['usa', 'I use something ready', 'As soon as possible'], ['costruire', 'You build it', 'Around the way I work']] },
      ],
      r: {
        impara: { modo: 'impara', h: 'Start with the course.', p: 'You want to know how: Ovia Academy teaches you to lead an AI project without writing a line of code. Use your own work as the example, and you’ll finish with a Plan anyone can build. The course is in Italian for now.' },
        'impara+boh': { modo: 'impara', h: 'Start with the course.', p: 'You don’t know yet where to use it, and that is the right question: the course starts there, by choosing the first job to work on. The first part is free. In Italian for now.' },
        usa: { modo: 'costruire', h: 'A ready-made tool isn’t enough here.', p: 'We don’t have an off-the-shelf tool for this, and we won’t sell you one that doesn’t fit. In a thirty-minute Process Check we work out whether it’s worth building.' },
        'usa+posta': { modo: 'usa', h: 'Start with Ovia Inbox.', p: 'It’s already built for this: it reads your email, puts it in order and writes the replies. Then it stops: nothing goes out without your click.', cta: 'Discover Ovia Inbox', href: '/en/services/inbox.html' },
        'usa+clienti+studio': { modo: 'usa', h: 'Start with Ovia Sonar.', p: 'Every morning it shows you the companies just set up in your area, with a reason to introduce yourself, and prepares the posts for your LinkedIn. It isn’t open to everyone yet: join the waiting list and we’ll let you know. Italian market only.', cta: 'See Ovia Sonar', href: SONAR },
        'usa+pratiche+studio': { modo: 'costruire', h: 'Start with the Process Check.', p: 'Every firm’s cases follow their own steps, so the system is built around yours. If you handle Italian debt-relief cases, there is also a ready-made suite.' },
        'usa+boh': { modo: 'costruire', h: 'First, let’s see where the time goes.', p: 'Choosing a tool without knowing is the easiest way to waste money. That is what the Process Check is for: thirty minutes on your real work.' },
        'usa+boh+me': { modo: 'impara', h: 'Start with the course.', p: 'You’re looking for yourself and don’t know yet where to use it: a tool today would be a blind purchase. Try the first part of the course, it’s free and needs no sign-up. In Italian for now.' },
        costruire: { modo: 'costruire', h: 'Start with the Process Check.', p: 'Every job has its own steps: we lay them out together, remove the repetitive ones and leave the decisions to you. Thirty minutes, no obligation.' },
        'costruire+posta': { modo: 'costruire', h: 'Start with the Process Check, from your inbox.', p: 'Email touches everything else: we start there and connect it to the tools you already use. If you’re in a hurry, Ovia Inbox is ready now.' },
        'costruire+clienti': { modo: 'costruire', h: 'Start with the Process Check.', p: 'We build the road from first contact to appointment: replies within minutes, and you approve the messages that matter.' },
        'costruire+boh': { modo: 'costruire', h: 'Start with the Process Check.', p: 'You don’t need to know beforehand: we look at your real work together and tell you where it makes sense to begin. Thirty minutes, no obligation.' },
      },
      altro: { impara: 'You want to understand before spending: the course.', usa: 'You want to start now: the ready-made tools.', costruire: 'Your work is particular: we build it.' },
    },
  },
};
