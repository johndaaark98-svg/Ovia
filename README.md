# Ovia — sito ufficiale (oviaitalia.it)

## Struttura (settembre 2026)
- `index.html` — homepage (un solo file HTML + CSS + JS)
- `servizi/` — 7 pagine servizio + hub, **generate** da `data/` (non modificarle a mano)
- `blog/` — blog, **generato** da `content/blog/*.json` (non modificarlo a mano)
- `data/prodotti.mjs` — catalogo dei 7 servizi: unica fonte di verità (pagine, blog, sitemap, llms.txt)
- `data/servizi.mjs` — testi delle pagine servizio · `data/fonti.mjs` — fonti citate
- `scripts/` — build e motore del blog · `assets/` — CSS/JS di pagine servizio e blog
- `.github/workflows/` — `blog-giornaliero.yml` (1 articolo al giorno) e `build.yml` (rigenera quando modifichi i dati)

Servizi pubblicati: Second Brain, Inbox, Lead Generation, Chiamate, Documenti, Siti Web per le AI, CRM.
Per cambiarli: modifica `data/prodotti.mjs` + `data/servizi.mjs`, poi `npm run build` (o fai push: lo fa GitHub).

## Dove si cambia cosa (dicembre 2026)
Dopo ogni modifica: `npm run sito`. I file generati non si toccano a mano.

- **I tre modi (Impara, Usa, Fai costruire)**: nomi, ordine, strumenti pronti e domande di «Trova la tua strada» stanno in `data/modi.mjs`. Da lì li prendono menu, piè di pagina, home e `llms.txt`.
- **Menu, piè di pagina**: `scripts/lib/layout.mjs`. Anche le pagine scritte a mano (suite, Sonar, siti, legali) ricevono gli stessi: la voce di menu e l'invito di ciascuna sono in `scripts/lib/testate.mjs`.
- **Home**: testi in `scripts/build-home.mjs`; sezione dei tre modi in `scripts/lib/modi-blocco.mjs`.
- **Stili**: `assets/ovia-pages.css` vale per tutte le pagine; `assets/ovia-home.css` contiene solo i blocchi della home sotto l'apertura. Se un blocco della home serve anche altrove, il suo stile va spostato nel primo.
- **Pagina non trovata**: `scripts/build-404.mjs` genera `404.html`.
- **Animazione d'ingresso**: `assets/ovia-ingresso.js` (istruzioni in testa al file). Il build la mette in ogni pagina con `scripts/lib/ingresso.mjs`; per escluderne una: `data-senza-ingresso` sul `<body>`.
- **Il pallino che chiude i titoli**: lo mette il build al posto del punto finale dell'`<h1>`. Sul blu è bianco: `--pt: #fff`.
- **Ovia Sonar**: `sonar.html`. `radar.html` resta solo per i vecchi link. Il modulo invia ancora «Ovia Radar»: è il valore che `api/lead.js` riconosce.
- **Versioni inglesi delle pagine scritte a mano**: dizionario in `data/en/pagine-statiche.mjs` (se cambi una frase in italiano, aggiorna la coppia: il build avvisa se ne manca una).

## Ovia Academy (corsi)
- `data/academy.mjs` — unica fonte: indirizzo della piattaforma, prezzi, numeri, programma, domande frequenti, testi
- `scripts/build-academy.mjs` — genera `academy/index.html`, la pagina del corso e le condizioni di vendita (testo in `scripts/lib/academy-condizioni.mjs`)
- `scripts/lib/academy-blocco.mjs` — il blocco in homepage · `assets/ovia-academy.css` e `.js` — stile e interazioni · `assets/academy/` — immagini
- `academy/prova/` — il primo mondo giocabile: è un'applicazione già costruita, non passa dal build. L'indirizzo della piattaforma lì è in `dati.js`
- Per cambiare il prezzo: `PREZZI` in `data/academy.mjs`, poi `npm run sito`. Il prezzo che si paga davvero lo decide la piattaforma: vanno cambiati insieme.

## Blog automatico — attivazione (una volta sola)
1. GitHub → repo → Settings → Secrets and variables → Actions → **New repository secret**
   Nome `ANTHROPIC_API_KEY`, valore: una chiave API Anthropic **dedicata al blog** (non quella del maggiordomo).
2. (Facoltativo) Nella stessa pagina, tab *Variables*: `BLOG_MODEL` (default `claude-sonnet-4-6`), `BLOG_AUTHOR` (default `Redazione Ovia`).
3. Tab **Actions** → abilita i workflow se richiesto → *Blog giornaliero* → **Run workflow** per il primo test.
Da lì parte da solo ogni mattina (~07:17 ora italiana). Costo indicativo: pochi centesimi ad articolo.

Cosa fa ogni giorno: legge le fonti RSS del settore AI (`scripts/blog/config.mjs`), sceglie il tema più rilevante per studi/PMI
coperto da più fonti, legge i testi, scrive una sintesi originale con angolo Ovia (strategia + sicurezza) e i prodotti Ovia pertinenti
in fondo, poi la **controlla**: lunghezza, meta SEO, sovrapposizione con le fonti (anti-copia), numeri non presenti nelle fonti
(anti-invenzione), link alle fonti. Se non passa, riscrive fino a 3 volte; se ancora non passa **non pubblica** e GitHub ti avvisa via email.

Comandi locali: `npm ci` · `npm run build` · `npm run blog:fonti` (verifica fonti) · `npm run blog:prova` (genera senza pubblicare, serve la chiave).
Per togliere un articolo: cancella il suo JSON in `content/blog/` e il suo HTML in `blog/`, poi push.


## Cosa c'è in questa cartella
- `index.html` — il sito, un solo file (HTML + CSS + JS)
- `ovia-hero.mp4` — il video delle sinapsi nell'hero
- `CNAME` — dice a GitHub Pages di rispondere su oviaitalia.it

Sono gli unici tre file da caricare. Non servono build, framework, node_modules.

## Prima di andare online: il maggiordomo AI

Il pulsante "maggiordomo" oggi prova a chiamare `api.anthropic.com` direttamente
dal browser. Su un sito statico questo NON funziona in modo sicuro: una chiave
API nel codice del sito sarebbe visibile a chiunque apra "Ispeziona elemento"
e te la userebbero a tue spese in un pomeriggio.

Quello che succede finché non risolvi questo punto: la chiamata fallisce,
e il maggiordomo passa automaticamente al motore a regole (fallbackReply
in index.html) — funziona comunque, riconosce le parole chiave e propone
i pacchetti giusti, semplicemente non è "intelligente" come Claude.

Per avere il maggiordomo vero servono ~20 righe di codice su un piccolo
backend (una Cloudflare Worker o una funzione su Vercel/Netlify, gratis
per questo traffico) che tiene la chiave al sicuro e il sito chiama quello
invece di Anthropic direttamente. Fammelo sapere quando vuoi farlo: è un
lavoro di 15 minuti, ma è un pezzo separato da "mettere online il sito".

## Il calendario di prenotazione

Le disponibilità mostrate sono simulate (funzione slotsFor in index.html).
La conferma mostra un messaggio di successo ma non invia nulla a nessuno.
Per renderlo vero: o colleghi Cal.com/Calendly al posto della card, o mi
chiedi di collegare un webhook che ti arriva su email/Zapier quando qualcuno
prenota.

## Deploy su GitHub Pages — passo per passo

1. Vai su github.com, crea un repository nuovo, pubblico, nome a scelta
   (es. "ovia-sito"). Non aggiungere README/licenza in fase di creazione.

2. Carica questi tre file nella root del repository:
   trascinali nella pagina del repo da browser (Add file → Upload files),
   oppure da terminale:
   ```
   git clone https://github.com/TUO-USERNAME/ovia-sito.git
   cd ovia-sito
   cp /percorso/index.html /percorso/ovia-hero.mp4 /percorso/CNAME .
   git add .
   git commit -m "Sito Ovia"
   git push
   ```

3. Nel repository: Settings → Pages.
   - Source: "Deploy from a branch"
   - Branch: main, cartella /root
   - Salva

4. Sempre in Settings → Pages, sezione "Custom domain": scrivi
   `oviaitalia.it` e salva (il file CNAME che hai già caricato fa la
   stessa cosa automaticamente, ma confermalo qui).

5. Vai dal tuo registrar (dove hai comprato oviaitalia.it) e imposta
   questi record DNS:

   Per il dominio nudo (oviaitalia.it), quattro record A che puntano
   ai server di GitHub:
   ```
   A    @    185.199.108.153
   A    @    185.199.109.153
   A    @    185.199.110.153
   A    @    185.199.111.153
   ```

   Per www.oviaitalia.it, un record CNAME:
   ```
   CNAME    www    TUO-USERNAME.github.io
   ```

   Se il tuo registrar supporta ALIAS/ANAME invece di record A multipli
   sulla root, puoi usare quello puntando a TUO-USERNAME.github.io — è
   equivalente e più pulito.

6. La propagazione DNS richiede da pochi minuti a 24-48 ore. Quando è
   pronta, torna su Settings → Pages: se vedi il segno di spunta verde
   su "DNS check successful", spunta anche "Enforce HTTPS" — GitHub
   genera il certificato SSL da solo, gratis, in automatico.

7. Fatto: oviaitalia.it è online.

## Aggiornamenti futuri

Ogni volta che vuoi cambiare qualcosa, basta modificare index.html e
rifare git add / commit / push: GitHub Pages ripubblica da solo in
circa un minuto.
