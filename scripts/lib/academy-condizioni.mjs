// Condizioni di vendita dei corsi Ovia Academy: testo della pagina /academy/condizioni.html.
// I numeri (prezzi, giorni, mesi) e gli indirizzi arrivano da data/academy.mjs.
// Se si cambia la sostanza di una clausola: aggiornare CONDIZIONI_VERSIONE e CONDIZIONI_DATA
// (la versione accettata resta registrata con ogni ordine).
import {
  CORSO, LINK, PREZZO, A_RATE, VENDITORE, RECESSO_GIORNI, GARANZIA_MESI, AVVISO_GIORNI, TUTOR, CONDIZIONI_VERSIONE, CONDIZIONI_DATA,
} from '../../data/academy.mjs';

const mail = `<a href="mailto:${VENDITORE.email}">${VENDITORE.email}</a>`;
const p = (...t) => t.map(x => `<p>${x}</p>`).join('');
const ul = (...t) => `<ul>${t.map(x => `<li>${x}</li>`).join('')}</ul>`;
const ol = (...t) => `<ol>${t.map(x => `<li>${x}</li>`).join('')}</ol>`;

export function condizioni() {
  const N = CORSO.numeri, R = PREZZO.rate;
  return {
    titolo: 'Condizioni di vendita dei corsi',
    desc: 'Condizioni di vendita dei corsi online Ovia Academy: prezzo, pagamento anche a rate, accesso, posti per gruppi, recesso entro 14 giorni, certificato, garanzie e assistenza.',
    lead: 'Valgono per tutti i corsi acquistati su Ovia Academy. Le abbiamo scritte perché si leggano: se qualcosa non è chiaro, chiedi prima di comprare.',
    versione: `Versione ${CONDIZIONI_VERSIONE} del ${CONDIZIONI_DATA}`,
    breve: ul(
      `<strong>${PREZZO.euro} €, IVA inclusa</strong>: tutti insieme, oppure in ${A_RATE} al mese, senza interessi. Nessun rinnovo.`,
      `<strong>Se paghi a rate</strong>, ogni rata apre una parte del corso. Ti fermi quando vuoi: non devi altro, e ciò che hai aperto resta tuo.`,
      `<strong>Hai ${RECESSO_GIORNI} giorni per ripensarci</strong> e riavere tutto, anche se hai già cominciato: <a href="${LINK.recesso}">recedi dal contratto qui</a>.`,
      `<strong>L’accesso non scade</strong>. Lo garantiamo per almeno ${GARANZIA_MESI} mesi; se un corso chiude, avvisiamo ${AVVISO_GIORNI} giorni prima.`,
      `<strong>Il certificato attesta che hai completato il corso</strong>. Non è un titolo di studio né una certificazione professionale, e non è rilasciato da un ente accreditato.`,
    ),
    sezioni: [
      { h: 'Chi vende', html: p(
        `I corsi Ovia Academy sono venduti da <strong>${VENDITORE.nome}</strong>, ${VENDITORE.indirizzo}, partita IVA e codice fiscale ${VENDITORE.piva} (di seguito «noi»). Ovia è un marchio di ${VENDITORE.nome}`,
        `Per qualsiasi questione sui corsi scrivi a ${mail}.`) },
      { h: 'Che cosa compri', html: p(
        `Compri l’accesso personale a un corso online, con le funzioni descritte nella pagina del corso al momento dell’acquisto. Per «${CORSO.titolo}» sono: ${N.lezioni} lezioni in ${N.mondi} mondi, ${N.mondi} lezioni alla lavagna, ${N.laboratori} laboratori, ${N.prove} prove dei guardiani, le ${N.progetto} domande che compongono il Piano di progetto in PDF, la prova finale (facoltativa), i fogli di lavoro da scaricare, la verifica di sicurezza, il glossario, l’assistente «Chiedi a Chiara» e il certificato di completamento.`,
        'Il corso è in italiano e si segue da soli, senza orari: non comprende lezioni dal vivo né correzioni o risposte date da una persona. La durata indicata è una stima.',
        'I casi raccontati nel corso, compreso quello di Terraferma, sono inventati e servono da esempio.') },
      { h: 'Chiara: l’insegnante virtuale e l’assistente', html: p(
        'Chiara non è una persona: il suo volto e la sua voce sono generati con l’intelligenza artificiale, e lo trovi scritto in ogni lezione alla lavagna. I testi che pronuncia fanno parte del corso, e ne rispondiamo noi.',
        `«Chiedi a Chiara» è un assistente basato sull’intelligenza artificiale: risponde per iscritto alle tue domande sugli argomenti del corso, a ogni ora. Le risposte si compongono in quel momento e <strong>possono contenere errori</strong>: servono a capire meglio le lezioni, non a prendere decisioni su un caso reale. Se una risposta e una lezione non dicono la stessa cosa, vale la lezione. Le domande dei guardiani e della prova finale non le risolve al posto tuo.`,
        `Per tenerlo disponibile a tutti c’è un limite: ${TUTOR.ora} domande in un’ora e ${TUTOR.giorno} in un giorno per persona. C’è anche un tetto mensile per tutti insieme: se si raggiunge, l’assistente si ferma e riprende il primo del mese dopo. Il resto del corso continua a funzionare, e per un dubbio che non può aspettare ci scrivi a ${mail}.`) },
      { h: 'Che cosa ti serve per seguirlo', html: ul(
        'un computer, un tablet o un telefono con una connessione a internet;',
        'un browser aggiornato (Chrome, Edge, Firefox o Safari). Per il mondo in 3D il dispositivo deve supportare la grafica WebGL; se non la supporta, c’è la versione a mappa con le stesse lezioni;',
        'un indirizzo email a cui hai accesso, per l’account, le conferme e le comunicazioni sul contratto.') + p(
        `Prima di comprare puoi controllare che tutto funzioni con il <a href="${CORSO.prova}">primo mondo, gratis e senza registrazione</a>.`) },
      { h: 'Prezzo e pagamento', html: p(
        `I prezzi sono in euro e comprendono l’IVA. «${CORSO.titolo}» costa ${PREZZO.euro} € per ogni posto, fino a ${PREZZO.max} posti per ordine. Vale il prezzo indicato nella pagina di acquisto quando invii l’ordine. Non ci sono altri costi, salvo quelli della tua connessione.`,
        'Paghi online, sulla pagina protetta di Stripe, con i metodi che trovi indicati lì. I dati della carta li tratta Stripe: noi non li vediamo e non li conserviamo. Se paghi tutto insieme il pagamento è unico: non parte nessun addebito successivo.') },
      { h: 'Pagamento a rate', html: p(
        `Chi compra un posto per sé può pagare in <strong>${R.quante} rate mensili da ${R.euro} €</strong>, in tutto ${R.quante * R.euro} €: la stessa cifra di chi paga insieme, senza interessi e senza spese.`) + ul(
        `<strong>Ogni rata si paga prima e apre una parte del corso.</strong> La prima apre i primi ${R.mondi[0] === 3 ? 'tre' : R.mondi[0]} mondi, ognuna delle altre il mondo successivo. Con la decima è aperto tutto, compresi la prova finale e il certificato.`,
        '<strong>Gli addebiti sono automatici</strong>, sulla carta che usi per comprare. Il primo è il giorno dell’acquisto; gli altri seguono ogni mese nello stesso giorno, o nell’ultimo del mese se quel giorno non c’è. Dopo la decima rata finiscono da soli.',
        '<strong>Puoi andare più veloce.</strong> Quando vuoi paghi una rata in anticipo, o tutte quelle che mancano: i mondi si aprono subito e il piano si accorcia.',
        `<strong>Puoi fermarti quando vuoi</strong>, senza spiegare perché e senza penali, dalla pagina <a href="${LINK.rate}">Le tue rate</a> oppure scrivendo a ${mail}. Da quel momento non parte più nessun addebito e non devi niente. I mondi delle rate che hai pagato restano tuoi; se poi vuoi andare avanti, paghi una rata alla volta.`,
        `<strong>Non paghi mai più di ${R.quante * R.euro} €.</strong> Se per un errore parte un pagamento in più, o un addebito dopo che hai fermato le rate, te lo restituiamo noi, senza che tu debba chiederlo.`,
        '<strong>Se un addebito non passa</strong>, ti avvisiamo per email e nei giorni successivi il sistema riprova. Se dopo circa tre settimane la rata non è ancora passata, gli addebiti si fermano. Non ci sono more, interessi o solleciti, e ciò che hai aperto resta aperto.') + p(
        'Non è un finanziamento: paghi ogni parte prima di riceverla, e non sei mai in debito con noi.') },
      { h: 'Come si conclude il contratto', html: ol(
        'Nella pagina di acquisto scegli come pagare e quanti posti ti servono, e vedi quanto paghi oggi e quanto in tutto. Se non hai ancora un account lo crei in quel momento. Finché non paghi puoi correggere i dati o tornare indietro.',
        'Leggi e accetti queste condizioni.',
        'Invii l’ordine pagando sulla pagina di Stripe. Con il pagamento l’ordine è inviato e comporta l’obbligo di pagare.',
        'Il contratto è concluso quando il pagamento, o la prima rata, risulta riuscito. Ricevi subito un’email di conferma con il riepilogo dell’ordine e il collegamento a queste condizioni.') + p(
        'Conserva quell’email: è la tua copia del contratto. Noi registriamo l’ordine insieme alla versione delle condizioni che hai accettato e te la inviamo se la chiedi. Il contratto è in italiano. Per comprare devi avere almeno 18 anni, per creare un account almeno 14: se sei minorenne, un genitore può comprare il corso per te e darti il codice.') },
      { h: 'Accesso al corso e durata', html: p(
        'L’accesso si apre appena il pagamento è confermato, sull’account con cui hai comprato: entri e cominci. Se paghi a rate si aprono i mondi coperti dalle rate pagate. Se dopo un’ora non riesci a entrare, scrivici.',
        `L’accesso <strong>non ha scadenza</strong>. Ci impegniamo a tenere il corso disponibile per almeno <strong>${GARANZIA_MESI} mesi</strong> dall’acquisto (se paghi a rate, dalla prima). Se dopo quel periodo decidiamo di chiuderlo, ti avvisiamo per email almeno <strong>${AVVISO_GIORNI} giorni prima</strong>, così puoi finirlo e scaricare Piano e certificato. Se dovessimo chiuderlo prima dei ${GARANZIA_MESI} mesi, ti rimborsiamo la parte di prezzo che corrisponde al periodo mancante.`,
        'Possono esserci brevi interruzioni per manutenzione o per guasti: facciamo il possibile per ridurle e per non farti perdere i progressi.') },
      { h: 'Posti per gruppi e codice di attivazione', html: p(
        `Chi compra più posti, o segna l’acquisto come regalo, riceve un codice. Lo consegna alle persone che ha scelto e ognuna lo usa una volta, con il proprio account, nella pagina <a href="${LINK.attiva}">Attiva il tuo posto</a>.`) + ul(
        'Ogni posto è di una sola persona e, una volta attivato, non passa a un’altra.',
        'Progressi, risposte del progetto e certificato appartengono a chi segue il corso. Chi ha comprato i posti vede solo il nome di chi ne ha attivato uno e se ha completato il corso.',
        'Chi compra risponde del codice: chi lo ha può usarlo, finché ci sono posti.') },
      { h: 'Che cosa puoi fare con il corso, e che cosa no', html: p(
        'Testi, immagini, mondo 3D, domande e materiali del corso sono nostri o di chi ce li ha concessi. Con l’acquisto ricevi il diritto di usarli per te, per imparare e per lavorare. Il <strong>Piano di progetto</strong> che scrivi con le tue risposte è tuo: puoi usarlo, modificarlo e darlo a chi vuoi.',
        'Non puoi:') + ul(
        'condividere l’account, o rivendere e prestare l’accesso;',
        'copiare, registrare o ripubblicare le lezioni, in tutto o in parte, oltre a brevi citazioni con la fonte;',
        'usare i contenuti per creare un corso concorrente o per addestrare sistemi di intelligenza artificiale;',
        'aggirare le protezioni della piattaforma o ottenere il certificato senza aver seguito il corso.') + p(
        'Se una di queste regole viene violata in modo grave possiamo sospendere l’accesso, dopo averti scritto e averti dato modo di rispondere.') },
      { h: `Diritto di recesso: ${RECESSO_GIORNI} giorni`, html: p(
        `Puoi recedere dal contratto entro <strong>${RECESSO_GIORNI} giorni</strong> dalla sua conclusione, senza spiegare perché e senza costi. Il termine si calcola dal giorno dopo l’acquisto; se cade in un giorno festivo, vale il primo giorno lavorativo successivo. Lo riconosciamo anche a chi compra con partita IVA e anche a chi ha già cominciato il corso: non ti chiediamo di rinunciarci.`,
        `<strong>Come si fa.</strong> Il modo più semplice è la funzione online <a href="${LINK.recesso}">Recedi dal contratto qui</a>, sempre raggiungibile per tutto il periodo. Entri con il tuo account, scegli l’ordine, controlli il tuo nome e premi «Conferma recesso». Ricevi subito, all’indirizzo del tuo account, un’email con il contenuto della dichiarazione, il giorno e l’ora in cui l’hai inviata (art. 54-bis del Codice del consumo).`,
        `In alternativa scrivici a ${mail} una qualsiasi dichiarazione chiara, oppure usa questo modulo. Per rispettare il termine basta inviarla prima che scada.`) + `<div class="ac-modulo"><p><strong>Modulo di recesso tipo</strong> (da compilare e inviare solo se vuoi recedere)</p><p>Destinatario: ${VENDITORE.nome}, ${VENDITORE.indirizzo}, ${VENDITORE.email}</p><p>Con la presente comunico il recesso dal mio contratto relativo al seguente servizio: corso online [titolo del corso].</p><p>Ordinato il [data]<br>Numero dell’ordine, se disponibile: [numero]<br>Nome del consumatore: [nome e cognome]<br>Indirizzo del consumatore: [indirizzo]<br>Data: [data]<br>Firma: [solo se il modulo è inviato su carta]</p></div>` + p(
        `<strong>Che cosa succede dopo.</strong> Ti rimborsiamo tutto quello che hai pagato, senza trattenute, entro ${RECESSO_GIORNI} giorni da quando riceviamo la dichiarazione e con lo stesso metodo di pagamento. L’accesso al corso si chiude e il certificato, se era già stato rilasciato, viene revocato: la pagina di verifica lo segnala. Se avevi comprato più posti, il recesso vale per l’intero ordine e chiude tutti gli accessi collegati.`,
        `<strong>Se paghi a rate</strong> il termine è lo stesso e si conta dalla prima: ti rimborsiamo tutte le rate che hai pagato e gli addebiti si fermano. Passati i ${RECESSO_GIORNI} giorni puoi sempre fermare le rate; quelle già pagate non si rimborsano, perché la parte di corso che hanno aperto resta tua.`) },
      { h: 'Garanzia: se qualcosa non funziona', html: p(
        'Il corso deve corrispondere alla descrizione e funzionare. Se sei un consumatore, si applicano gli articoli 135-octies e seguenti del Codice del consumo sui contenuti e sui servizi digitali: per tutto il periodo in cui il corso ti è fornito rispondiamo dei difetti e hai diritto a che siano corretti senza spese e in tempi ragionevoli. Se la correzione è impossibile, non arriva o il problema è grave, puoi avere una riduzione del prezzo o sciogliere il contratto e riavere il rimborso previsto dalla legge.',
        `Per segnalare un problema scrivi a ${mail} con il dispositivo che usi e, se puoi, una schermata. Di solito si risolve in poco tempo.`) },
      { h: 'Aggiornamenti e modifiche al corso', html: p(
        'Possiamo correggere e aggiornare le lezioni: perché cambia una legge, per rimediare a un errore, per migliorare la piattaforma o la sua sicurezza. Gli aggiornamenti non hanno costi.',
        'Se una modifica dovesse peggiorare in modo non trascurabile l’uso del corso, ti avvisiamo prima per email. In quel caso puoi sciogliere il contratto gratuitamente entro 30 giorni, come prevede l’articolo 135-vicies semel del Codice del consumo.') },
      { h: 'Il certificato', html: p(
        'Il certificato si ottiene quando hai completato tutte le tappe del corso e superato tutte le prove. Riporta il nome che indichi, il titolo del corso, la data e un codice. Chi ha il codice può controllare su una pagina pubblica che il certificato è valido.',
        '<strong>È</strong> un certificato di completamento: lo rilasciamo noi e attesta che hai completato il corso. <strong>Non è</strong> un titolo di studio, una qualifica o una certificazione professionale, non è rilasciato da un ente accreditato, non abilita a nessuna professione e non sostituisce la formazione obbligatoria per legge.',
        `Chi ha completato il corso può affrontare anche la prova finale su un caso nuovo. È facoltativa e non serve per avere il certificato: se la superi, sul certificato e sulla pagina di verifica compaiono il punteggio e la data. Non è un esame di abilitazione: misura quanto hai imparato in questo corso.`,
        'Possiamo revocarlo in caso di recesso, di rimborso o se è stato ottenuto in modo scorretto.') },
      { h: 'Che cosa il corso non è', html: p(
        'Il corso è formazione. Quando parla di privacy, leggi, contratti o sicurezza dà informazioni generali, aggiornate con cura ma non riferite al tuo caso: <strong>non è consulenza legale, fiscale o tecnica</strong>. Prima di prendere decisioni su dati di persone reali, fatti seguire da un professionista.',
        'Non promettiamo risultati economici, assunzioni o il successo di un progetto: dipendono da scelte e circostanze che non controlliamo.') },
      { h: 'Responsabilità', html: p(
        'Rispondiamo dei danni causati da un nostro inadempimento secondo la legge. Nulla in queste condizioni esclude o limita i diritti dei consumatori né la nostra responsabilità per dolo, colpa grave o danni alla persona.',
        'Se compri nell’esercizio della tua attività d’impresa o professionale, e sempre salvi il dolo e la colpa grave, la nostra responsabilità complessiva per ogni ordine non supera l’importo che hai pagato per quell’ordine.',
        'Nelle risposte sul progetto, nella prova finale e nelle domande a Chiara <strong>non inserire dati di clienti o di altre persone reali</strong>: non servono per il corso, e della loro presenza risponde chi li scrive.') },
      { h: 'Fatture', html: p(
        `Se compri con partita IVA, inserisci i dati richiesti al momento del pagamento: la fattura elettronica la emette ${VENDITORE.nome}, una per ogni pagamento. Se sei un privato e vuoi la fattura, chiedila prima di pagare o insieme all’ordine. In ogni caso ricevi per email la conferma di ogni pagamento.`) },
      { h: 'Dati personali', html: p(
        'La <a href="/privacy.html#academy">Privacy Policy</a> spiega come usiamo i dati di account, acquisti, progressi, prove e certificati, che cosa succede alle domande che fai a Chiara, dove stanno i dati e per quanto tempo li teniamo.',
        `Se vuoi, puoi dare al corso un voto da 1 a 5 stelle e aggiungere un commento: li usiamo per migliorarlo, che è un nostro legittimo interesse, e li pubblichiamo solo con il tuo consenso, che puoi revocare scrivendo a ${mail}. Il testo e la firma si cancellano insieme agli altri dati del corso.`) },
      { h: 'Reclami e controversie', html: p(
        `Per un reclamo scrivi a ${mail}: di norma rispondiamo entro 10 giorni lavorativi, e quasi sempre basta questo.`,
        'Se non troviamo un accordo e sei un consumatore, puoi rivolgerti a un organismo di risoluzione alternativa delle controversie (ADR) tra quelli iscritti nell’elenco del Ministero delle Imprese e del Made in Italy, per esempio il servizio di conciliazione della Camera di commercio. Non abbiamo aderito in anticipo a un organismo specifico: valutiamo la proposta caso per caso. Resta sempre la possibilità di rivolgersi al giudice.') },
      { h: 'Legge applicabile e foro', html: p(
        'Il contratto è regolato dalla legge italiana. Se sei un consumatore e vivi in un altro Paese dell’Unione europea, conservi le tutele inderogabili della legge del tuo Paese.',
        'Per i consumatori è competente il giudice del luogo in cui il consumatore ha la residenza o il domicilio. Per chi compra nell’esercizio della propria attività è competente in via esclusiva il foro di Tempio Pausania.') },
      { h: 'Modifiche a queste condizioni', html: p(
        'Possiamo aggiornare queste condizioni per gli acquisti futuri. Al tuo ordine si applica sempre la versione che hai accettato quando hai comprato.') },
    ],
  };
}
