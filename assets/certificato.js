// Il certificato di Ovia Academy, descritto una volta sola come elenco di pezzi (rettangoli, linee, testi).
// Da qui nascono l'immagine a schermo (SVG), il PDF e l'anteprima per LinkedIn: sono sempre identici.
// Il sigillo è un rosone disegnato a partire dal codice: ogni certificato ha il suo, e la pagina di verifica lo ridisegna.

export const BLU = "#0033ff", NOTTE = "#001a8c";
const INK = "#0b0c10", TESTO = "#3c4350", MUTO = "#5b6270", LINEA = "#d5d9e2", BIANCO = "#ffffff";

// ---- Misure del carattere (Instrument Sans): larghezze in millesimi, due cifre in base 36 per lettera, da U+0020 a U+017F ----
const TAVOLE = {
  400: "5k7laojwgwlukz6gbababcer73e273cbiiavf5fygofygnesg6gy7373erererfrnpk8hoklkwhqgql9kg72cnj8gcp6kglui8lvi8gwi0jsk8u9j4ishbbacbbaerbu9uetguetgufo9ugugn6o6oev6opmgng8guguafd5ahgdejlbfbejdsba6qbaer0000000000000000000000000000000000000000000000000000000000000000005k7letgc00h400duc9nmabdq0000nmbfaq0000009u00jr2v8d00bidq000000frk8k8k8k8k8k8q0klhqhqhqhq72727272kwkglululululuerlujsjsjsjsisi8h0eteteteteteto1etfofofofo6o6o6o6ogggng8g8g8g8g8erg8gdgdgdgdejguejk8etk8etk8etklet0000kletkletkwi3kwguhqfo0000hqfohqfohqfo0000l9gul9gul9gu0000kggn0000726o0000726o726ojpd90000j8ev00gc6ogc6ogc7x0000gc78kggnkggnkggn00kggnlug80000lug8tkqai8afi8afi8afgwd50000gwd5gwd50000i0ah00000000jsgdjsgdjsgdjsgdjsgdu9lbisejishbdshbdshbds00",
  600: "5d87chk7hplulc74c7c7byf47ndp7nccitarfhg3h3g5h3flgmh77n7nf4f4f4g4o3kdhxkrkzhigil8k572bvjsgdoyk5m2ijmeighpigjkkdu7jnjghjc7ccc7f4cy9ufih9fch9fvaah9h07878fi78q5h0glh9h9audqbagsewm8gbewe9c76ic7f40000000000000000000000000000000000000000000000000000000000000000005d87fcgo00hs00efdjmvaff70000mvbfad0000009u00if408d00bff7000000g4kdkdkdkdkdkdqvkrhihihihi72727272l9k5m2m2m2m2m2f4m2jkjkjkjkjgighjfifififififiogfcfvfvfvfv78787878gwh0glglglglglf4glgsgsgsgsewh9ewkdfikdfikdfikrfc0000krfckrfckzjhl9h9hifv0000hifvhifvhifv0000l8h9l8h9l8h90000krh000007278000072787278ixe70000jsfi00gd78gd78gd9g0000gh85k5h0k5h0k5h000k0h0m2gl0000m2glu1qcigauigauigauhpdq0000hpdqhpdq0000igba00000000jkgsjkgsjkgsjkgsjkgsu7m8jgewjghje9hje9hje900",
  700: "5a8idekci4luli7gcococ9fb7xdi7xcdiyapfng6hag9hbfzguhc7x7xfbfbfbgboakgi1kul0hegel7k072bhk2geouk0m6iomniki4iojgkgu6jwjshncocdcofbdi9ufvhgfmhgfyaihgh77i7ift7iqeh7gshghgb2e0bpgzf3mogtf3eico6ecofb0000000000000000000000000000000000000000000000000000000000000000005a8ifmgu00i400eqe6miahfy0000mibfa60000009u00hr4l8d00befy000000gbkgkgkgkgkgkgrbkuhehehehe72727272lgk0m6m6m6m6m6fbm6jgjgjgjgjsikhsfvfvfvfvfvfvonfmfyfyfyfy7i7i7i7ih4h7gsgsgsgsgsfbgsgzgzgzgzf3hgf3kgfvkgfvkgfvkufm0000kufmkufml0k6lghghefy0000hefyhefyhefy0000l7hgl7hgl7hg0000kwh70000727i0000727i727iijeo0000k2ft00ge7ige7igea80000gk8mk0h7k0h7k0h700jsh7m6gs0000m6gsuaqdikb2ikb2ikb2i4e00000i4e0i4e00000iobp00000000jggzjggzjggzjggzjggzu6mojsf3jshneihneihnei00",
};
const ALTRI = {
  400: {"Ș": 608, "ș": 473, "Ț": 648, "ț": 377, "ȷ": 240, "Ẁ": 1089, "ẁ": 767, "Ẃ": 1089, "ẃ": 767, "Ẅ": 1089, "ẅ": 767, "ẞ": 713, "Ỳ": 676, "ỳ": 523, "–": 586, "—": 886, "‘": 255, "’": 255, "‚": 248, "“": 409, "”": 409, "„": 398, "•": 306, "…": 655, "‹": 334, "›": 334, "€": 701, "→": 850, "−": 531},
  600: {"Ș": 637, "ș": 494, "Ț": 664, "ț": 406, "ȷ": 260, "Ẁ": 1087, "ẁ": 800, "Ẃ": 1087, "ẃ": 800, "Ẅ": 1087, "ẅ": 800, "ẞ": 716, "Ỳ": 700, "ỳ": 536, "–": 599, "—": 899, "‘": 275, "’": 275, "‚": 271, "“": 471, "”": 471, "„": 464, "•": 336, "…": 728, "‹": 361, "›": 361, "€": 715, "→": 863, "−": 544},
  700: {"Ș": 652, "ș": 504, "Ț": 672, "ț": 421, "ȷ": 270, "Ẁ": 1086, "ẁ": 816, "Ẃ": 1086, "ẃ": 816, "Ẅ": 1086, "ẅ": 816, "ẞ": 717, "Ỳ": 712, "ỳ": 543, "–": 606, "—": 906, "‘": 285, "’": 285, "‚": 283, "“": 502, "”": 502, "„": 497, "•": 351, "…": 765, "‹": 374, "›": 374, "€": 722, "→": 870, "−": 551},
};
const passo = (c, peso) => {
  const n = c.codePointAt(0);
  return n >= 32 && n < 384 ? parseInt(TAVOLE[peso].slice((n - 32) * 2, (n - 32) * 2 + 2), 36) : (ALTRI[peso][c] ?? 0);
};
export function larghezza(s, corpo, peso = 400, tra = 0) {
  let w = 0;
  for (const c of s) w += passo(c, peso);
  return (w * corpo) / 1000 + tra * [...s].length;
}

// Il carattere copre le lingue europee scritte in lettere latine. Una lettera con un segno che non conosce perde il segno,
// il resto (emoji, altri alfabeti) si toglie invece di uscire storto.
export const pulisciNome = (t) =>
  [...String(t ?? "").normalize("NFC").replace(/['\u2018\u2032`\u00b4]/g, "\u2019").replace(/\u0162/g, "\u021a").replace(/\u0163/g, "\u021b").replace(/\s+/g, " ")]
    .map((c) => (passo(c, 700) ? c : [...c.normalize("NFD")].filter((x) => !/\p{M}/u.test(x) && passo(x, 700)).join("")))
    .join("").replace(/ {2,}/g, " ").trim();

function aCapo(s, corpo, peso, largo) {
  const righe = [""];
  for (const parola of s.replace(/ (su|di|dei|del|e|a|da|in|con|per) /g, " $1\u00a0").split(" ")) {
    const prova = righe.at(-1) ? `${righe.at(-1)} ${parola}` : parola;
    if (larghezza(prova, corpo, peso) <= largo || !righe.at(-1)) righe[righe.length - 1] = prova;
    else righe.push(parola);
  }
  return righe;
}
// Il nome del corso su una riga sola, nel corpo più grande che ci sta; se non ci sta nemmeno nel più piccolo va a capo.
function componiTitolo(titolo, largo, corpi) {
  const tra = (c) => -Math.round(c * 0.2) / 10, una = corpi.find((c) => larghezza(titolo, c, 600, tra(c)) <= largo), corpo = una ?? corpi.at(-1);
  return { corpo, tra: tra(corpo), righe: una ? [titolo] : aCapo(titolo, corpo, 600, largo) };
}
// Il nome più grande possibile: su una riga, oppure su due righe equilibrate se così resta molto più grande.
function componiNome(nome, largo, corpi, massimoDue) {
  const una = corpi.find((c) => larghezza(nome, c, 700) <= largo);
  const parole = nome.split(" ");
  let due = null;
  for (const c of corpi) {
    if (c > massimoDue) continue;
    for (let i = 1; i < parole.length; i++) {
      const righe = [parole.slice(0, i).join(" "), parole.slice(i).join(" ")], w = Math.max(...righe.map((r) => larghezza(r, c, 700)));
      if (w <= largo && (!due || w < due.w)) due = { w, corpo: c, righe };
    }
    if (due) break;
  }
  if (una && (!due || una * 1.22 >= due.corpo)) return { corpo: una, righe: [nome] };
  if (due) return due;
  const ultimo = corpi.at(-1);
  let t = nome;
  while (larghezza(`${t}…`, ultimo, 700) > largo && t.length > 4) t = t.slice(0, -1);
  return { corpo: ultimo, righe: [`${t}…`] };
}

// ---- Il sigillo ----
function seme(codice) {
  let h = 2166136261;
  for (const c of codice) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822519);
    h = Math.imul(h ^ (h >>> 13), 3266489917);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}
const a1 = (n) => Math.round(n * 10) / 10;

export function rosone(codice, cx, cy, R) {
  const caso = seme(codice), scelta = (v) => v[Math.floor(caso() * v.length)], giro = 2 * Math.PI;
  const petali = scelta([8, 9, 10, 12]), verso = -Math.PI / 2;
  const fasce = [
    { r: 0.8, a: 0.2, n: petali * scelta([1, 2]), m: 14, e: 0.2 + caso() * 0.16 },
    { r: 0.575, a: 0.15, n: petali * scelta([2, 3]), m: 8, e: 0.18 + caso() * 0.24 },
    { r: 0.385, a: 0.105, n: petali * scelta([1, 2]), m: 8, e: 0.1 + caso() * 0.25 },
  ];
  const linee = [];
  for (const { r, a, n, m, e } of fasce)
    for (let k = 0; k < m; k++) {
      const punti = [], passi = Math.max(300, n * 20);
      for (let i = 0; i < passi; i++) {
        const t = (giro * i) / passi, d = R * (r + a * Math.sin(n * t + (giro * k) / m) * (1 - e + e * Math.cos(petali * t)));
        punti.push(a1(cx + d * Math.cos(t + verso)), a1(cy + d * Math.sin(t + verso)));
      }
      linee.push(punti);
    }
  return linee;
}

// Una spezzata chiusa divisa in due dal confine x: ogni metà prende il suo colore.
function dividi(punti, x) {
  const parti = { sinistra: [], destra: [] }, n = punti.length / 2;
  let pezzo = null, lato = null;
  const apri = (l, ...p) => { lato = l; pezzo = [...p]; parti[l].push(pezzo); };
  for (let i = 0; i <= n; i++) {
    const px = punti[(i % n) * 2], py = punti[(i % n) * 2 + 1], qui = px < x ? "sinistra" : "destra";
    if (!pezzo) { apri(qui, px, py); continue; }
    if (qui !== lato) {
      const [ax, ay] = pezzo.slice(-2), k = (x - ax) / (px - ax || 1), my = a1(ay + (py - ay) * k);
      pezzo.push(x, my);
      apri(qui, x, my);
    }
    pezzo.push(px, py);
  }
  return parti;
}
const cerchioPunti = (cx, cy, r, passi = 240) => Array.from({ length: passi }, (_, i) => [a1(cx + r * Math.cos((2 * Math.PI * i) / passi)), a1(cy + r * Math.sin((2 * Math.PI * i) / passi))]).flat();

// Parole lungo un arco (angoli in gradi, in senso orario dall'alto), con lo stesso spazio fra le lettere.
function parolaAdArco(s, cx, cy, r, corpo, colore, da, a) {
  const lettere = [...s], somma = lettere.reduce((w, c) => w + larghezza(c, corpo, 600), 0), lungo = ((a - da) * Math.PI * r) / 180, aria = (lungo - somma) / (lettere.length - 1);
  let arco = 0;
  return lettere.map((c) => {
    const w = larghezza(c, corpo, 600), g = da + ((arco + w / 2) / r) * (180 / Math.PI), t = ((g - 90) * Math.PI) / 180;
    arco += w + aria;
    return { t: "testo", x: a1(cx + r * Math.cos(t)), y: a1(cy + r * Math.sin(t)), s: c, corpo, peso: 600, colore, allinea: "c", gira: a1(g) };
  }).filter((p) => p.s !== " ");
}

// Il timbro «a cavallo»: mezzo sulla carta e mezzo sul blu, come si faceva per unire due fogli e provarne l'autenticità.
// Vuol dire anche il metodo di Ovia: metà la prepara l'AI, metà la decide una persona.
export function sigillo(codice, cx, cy, R, { sp = 0.6, parole = true, seme: s = codice } = {}) {
  const pezzi = [], colori = { sinistra: BLU, destra: BIANCO };
  const traccia = (punti, spessore) => {
    const p = dividi(punti, cx);
    for (const lato of ["sinistra", "destra"]) for (const punti of p[lato]) if (punti.length > 2) pezzi.push({ t: "linea", punti, linea: colori[lato], sp: spessore });
  };
  if (parole) {
    traccia(cerchioPunti(cx, cy, R), sp * 2.4);
    traccia(cerchioPunti(cx, cy, R * 0.862), sp * 1.2);
    pezzi.push(...parolaAdArco(`OVIA ACADEMY  •  ${codice.replace("OVIA-", "")}`, cx, cy, R * 0.9, R * 0.082, BIANCO, 9, 171));
    pezzi.push(...parolaAdArco("CERTIFICATO DI COMPLETAMENTO", cx, cy, R * 0.9, R * 0.082, BLU, 189, 351));
  }
  for (const punti of rosone(s, cx, cy, parole ? R * 0.835 : R)) traccia(punti, sp);
  const r = R * 0.19, c = r * 0.5523, meta = (v) => `M${cx} ${a1(cy - r)}C${a1(cx + v * c)} ${a1(cy - r)} ${a1(cx + v * r)} ${a1(cy - c)} ${a1(cx + v * r)} ${cy}C${a1(cx + v * r)} ${a1(cy + c)} ${a1(cx + v * c)} ${a1(cy + r)} ${cx} ${a1(cy + r)}Z`;
  pezzi.push({ t: "forma", d: meta(-1), pieno: BLU }, { t: "forma", d: meta(1), pieno: BIANCO });
  return pezzi;
}

// ---- Il marchio ----
const OVIA = [
  "M299 10Q218 10 156 -24Q94 -58 60 -118Q25 -179 25 -257Q25 -335 60 -394Q94 -453 156 -487Q218 -520 299 -520Q382 -520 444 -487Q505 -453 539 -394Q573 -335 573 -257Q573 -179 539 -118Q504 -58 443 -24Q381 10 299 10ZM299 -95Q339 -95 370 -115Q401 -135 419 -171Q437 -208 437 -258Q437 -332 398 -374Q359 -415 299 -415Q240 -415 201 -373Q162 -331 162 -258Q162 -208 180 -171Q198 -135 229 -115Q260 -95 299 -95Z",
  "M781 0 577 -510H718L880 -39H810L971 -510H1108L905 0Z", "M1159 0V-510H1291V0Z",
  "M1694 0V-344Q1694 -382 1672 -402Q1650 -423 1605 -423Q1561 -423 1536 -407Q1510 -391 1504 -361H1378Q1387 -432 1447 -476Q1507 -520 1609 -520Q1715 -520 1770 -472Q1825 -424 1825 -333V0Z",
  "M1531 10Q1454 10 1409 -28Q1363 -67 1363 -132Q1363 -202 1415 -244Q1466 -285 1560 -299L1717 -322V-241L1582 -220Q1538 -213 1516 -196Q1494 -178 1494 -147Q1494 -119 1514 -104Q1535 -89 1571 -89Q1623 -89 1658 -116Q1694 -142 1694 -180L1708 -103Q1687 -47 1642 -19Q1597 10 1531 10Z",
];
// x, y: angolo basso a sinistra della scritta; h: altezza delle lettere basse
export function marchio(x, y, h, colore = INK, punto = BLU) {
  const k = h / 510, sposta = (d) => {
    let i = 0, tipo = "";
    return d.replace(/([A-Z])|(-?[\d.]+)/g, (tutto, lettera) => {
      if (lettera) { tipo = lettera; i = 0; return lettera; }
      const orizzontale = tipo === "H" || (tipo !== "V" && i % 2 === 0);
      i += 1;
      return String(Math.round((Number(tutto) * k + (orizzontale ? x - 25 * k : y)) * 100) / 100);
    });
  };
  return [...OVIA.map((d) => ({ t: "forma", d: sposta(d), pieno: colore })), { t: "cerchio", x: x + 2070 * k, y: y - 255 * k, r: 140 * k, pieno: punto }];
}

const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
export function dataEstesa(iso) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return `${Number(p.day)}${Number(p.day) === 1 ? "°" : ""} ${MESI[Number(p.month) - 1]} ${p.year}`;
}

// ---- Il certificato intero (A4 orizzontale: 4 unità = 1 mm) ----
const testo = (x, y, s, corpo, peso, colore, altro) => ({ t: "testo", x, y, s, corpo, peso, colore, ...altro });
export const VERIFICA = "oviaitalia.it/certificato";
export const indirizzoVerifica = (codice) => `https://${VERIFICA}/?c=${codice}`;

// Il bordo: un filo pieno e, subito dentro, una riga di parole minuscole (marchio, nome, codice) che si leggono solo ingrandendo.
function cornice(w, h, m, confine, frase) {
  const corpo = 4.2, d = m + 8, pezzi = [];
  const filo = (x, y, lx, ly, colore) => pezzi.push({ t: "rett", x, y, w: lx, h: ly, pieno: colore });
  filo(m, m, confine - m, 1.2, BLU); filo(m, h - m - 1.2, confine - m, 1.2, BLU); filo(m, m, 1.2, h - 2 * m, BLU);
  filo(confine, m, w - m - confine, 1.2, BIANCO); filo(confine, h - m - 1.2, w - m - confine, 1.2, BIANCO); filo(w - m - 1.2, m, 1.2, h - 2 * m, BIANCO);
  const lato = (x, y, lungo, gira, colore) => {
    const riga = frase.repeat(Math.ceil(lungo / larghezza(frase, corpo, 600)) + 1);
    let t = "", l = 0;
    for (const c of riga) { const p = larghezza(c, corpo, 600); if (l + p > lungo) break; t += c; l += p; }
    // mai zero: senza una spaziatura scritta il browser stringe le lettere così piccole e la riga non arriva in fondo
    pezzi.push(testo(x, y, t, corpo, 600, colore, { gira, fisso: true, tra: Math.max(0.001, Math.round(((lungo - l) / [...t].length) * 1000) / 1000) }));
  };
  lato(d, d + 1.5, confine - d - 2, 0, BLU);
  lato(confine + 2, d + 1.5, w - d - confine - 2, 0, BIANCO);
  lato(w - d - 1.5, d + 5, h - 2 * d - 10, 90, BIANCO);
  lato(w - d, h - d - 1.5, w - d - confine - 2, 180, BIANCO);
  lato(confine - 2, h - d - 1.5, confine - d - 2, 180, BLU);
  lato(d + 1.5, h - d - 5, h - 2 * d - 10, 270, BLU);
  return pezzi;
}

// La riga in più di chi ha superato la prova finale, con il pallino davanti. `prova`: { punti, su, il }, dal server.
const PUNTO = "\u00a0 · \u00a0"; // con lo spazio fisso il punto respira anche nell'SVG, che gli spazi doppi li toglie
const provaFinale = (x, y, corpo, { punti, su, il }, conData = true) => [
  { t: "cerchio", x: x + corpo * 0.33, y: y - corpo * 0.35, r: corpo * 0.33, pieno: BLU },
  testo(x + corpo * 1.1, y, `Prova finale superata su un caso nuovo${PUNTO}${punti} su ${su}${conData ? `${PUNTO}${dataEstesa(il)}` : ""}`, corpo, 600, BLU, { tra: -0.1 }),
];

const curvo = (s) => s.replace(/'/g, "\u2019"); // l'apostrofo da stampa
export function certificato({ nome, titolo, sottotitolo = "", argomenti = "", codice, semeSigillo = codice, emesso_il, numeri = [], quadratino = null, prova = null }) {
  const W = 1188, H = 840, X = 868, S = 92, largo = 540, chi = pulisciNome(nome) || "Il tuo nome", p = [];
  p.push({ t: "rett", x: X, y: 0, w: W - X, h: H, pieno: BLU });
  p.push(...cornice(W, H, 26, X, `OVIA ACADEMY · CERTIFICATO DI COMPLETAMENTO · ${chi.toUpperCase()} · ${codice} · `));
  p.push(...sigillo(codice, X, 318, 200, { seme: semeSigillo }));
  p.push(...marchio(S, 118, 23), { t: "rett", x: S + 112, y: 94, w: 1, h: 27, pieno: LINEA }, testo(S + 127, 115, "Academy", 17, 400, MUTO));

  // con la prova finale e un nome su due righe lo spazio è poco: il testo sale e i numeri scendono di qualche punto
  const n = componiNome(chi, largo, [72, 66, 60, 54, 49, 43, 39, 35, 31], 49), t = componiTitolo(titolo, largo, [35, 34, 33, 32, 31, 30, 29]);
  const stretto = prova && n.righe.length > 1, sali = stretto ? (t.righe.length > 1 ? 24 : 16) : 0, giu = stretto ? 7 : 0;
  p.push(testo(S, 224 - sali, "Certificato di completamento", 38, 600, BLU, { tra: -0.8 }));
  let y = 278 - sali;
  p.push(testo(S, y, "Rilasciato a", 17, 400, MUTO));
  y += 15 + n.corpo * 0.84;
  for (const r of n.righe) { p.push(testo(S, Math.round(y), r, n.corpo, 700, INK, { tra: -Math.round(n.corpo * 0.18) / 10 })); y += n.corpo * 1.04; }
  y += 42 - n.corpo * 1.04;
  p.push(testo(S, Math.round(y), "per aver completato tutte le tappe e le prove dei guardiani del corso", 17, 400, TESTO));
  // il nome del corso, a che cosa serve, gli argomenti
  y += 45;
  for (const r of t.righe) { p.push(testo(S, Math.round(y), r, t.corpo, 600, INK, { tra: t.tra })); y += t.corpo * 1.17; }
  y += (t.righe.length > 1 ? 32 : 30) - t.corpo * 1.17;
  if (sottotitolo) { p.push(testo(S, Math.round(y), curvo(sottotitolo), 18, 400, TESTO)); y += 25; }
  if (argomenti) { p.push(testo(S, Math.round(y), curvo(argomenti), 14.5, 400, MUTO)); y += 25; }
  if (prova) p.push(...provaFinale(S, Math.round(y + (stretto ? 6 : 11)), 15.5, prova));

  // che cosa c'è dietro: i numeri del percorso, a distanza uguale; l'ultimo sta sopra il codice, come le altre colonne
  const COLONNE = [0, 228, 456], yn = 616 + giu, larghi = numeri.map(([v, t]) => Math.max(larghezza(String(v), 28, 600, -0.6), larghezza(t, 14)));
  const aria = Math.max(18, (COLONNE[2] - larghi.slice(0, -1).reduce((s, l) => s + l, 0)) / Math.max(1, numeri.length - 1));
  let x = S;
  numeri.forEach(([v, t], i) => { p.push(testo(a1(x), yn, String(v), 28, 600, INK, { tra: -0.6 }), testo(a1(x), yn + 22, t, 14, 400, MUTO)); x += larghi[i] + aria; });
  p.push({ t: "rett", x: S, y: 664 + giu, w: X - 2 * S + 40, h: 1, pieno: LINEA });
  [["Luca Lorenzo", "Founder & CEO, Ovia"], [dataEstesa(emesso_il), "Data di rilascio"], [codice, "Codice del certificato"]].forEach(([a, b], i) => p.push(testo(S + COLONNE[i], 702 + giu, a, 18, 600, INK, { tra: -0.2 }), testo(S + COLONNE[i], 724 + giu, b, 14, 400, MUTO)));
  p.push(testo(S, 768 + giu / 2, `Attesta il completamento del corso${prova ? " e la prova finale" : ""}. Non è una certificazione professionale né un titolo di studio.`, 11.5, 400, MUTO), testo(S, 785 + giu / 2, "Rilasciato da L3 Innovation S.r.l., P.IVA 02882330901, con il marchio Ovia Academy.", 11.5, 400, MUTO));

  // la verifica
  const L = 118, qx = W - 72 - L, qy = H - 72 - L;
  p.push({ t: "rett", x: qx, y: qy, w: L, h: L, r: 6, pieno: BIANCO });
  if (quadratino) {
    const m = L / (quadratino.length + 4);
    quadratino.forEach((riga, r) => { for (let c = 0; c < riga.length; c++) { if (!riga[c]) continue; let f = c; while (riga[f + 1]) f++; p.push({ t: "rett", x: Math.round((qx + (c + 2) * m) * 100) / 100, y: Math.round((qy + (r + 2) * m) * 100) / 100, w: Math.round(((f - c + 1) * m + 0.05) * 100) / 100, h: Math.round((m + 0.05) * 100) / 100, pieno: NOTTE }); c = f; } });
  }
  p.push(testo(qx + L, qy - 34, "Inquadra o vai su", 14, 400, BIANCO, { allinea: "d" }), testo(qx + L, qy - 15, VERIFICA, 14, 600, BIANCO, { allinea: "d" }));
  return { w: W, h: H, sfondo: BIANCO, pezzi: p };
}

// ---- L'anteprima che si vede quando il certificato viene condiviso (1200 × 627, il formato di LinkedIn) ----
export function anteprima({ nome, titolo, sottotitolo = "", codice, semeSigillo = codice, emesso_il, prova = null }) {
  const W = 1200, H = 627, X = 846, S = 64, largo = 560, p = [], chi = pulisciNome(nome) || "Ovia Academy";
  p.push({ t: "rett", x: X, y: 0, w: W - X, h: H, pieno: BLU }, ...sigillo(codice, X, 286, 208, { sp: 0.8, seme: semeSigillo }));
  p.push(...marchio(S, 100, 27), { t: "rett", x: S + 131, y: 72, w: 1, h: 31, pieno: LINEA }, testo(S + 149, 97, "Academy", 20, 400, MUTO));
  p.push(testo(S, 206, "Certificato di completamento", 34, 600, BLU, { tra: -0.7 }));
  const n = componiNome(chi, largo, [80, 72, 64, 57, 51, 46, 41, 36], 57);
  let y = 206 + 30 + n.corpo * 0.9;
  for (const r of n.righe) { p.push(testo(S, Math.round(y), r, n.corpo, 700, INK, { tra: -Math.round(n.corpo * 0.18) / 10 })); y += n.corpo * 1.03; }
  y += 54 - n.corpo * 1.03;
  const t = componiTitolo(titolo, largo - 36, [36, 35, 34, 33, 32, 31, 30]);
  for (const r of t.righe) { p.push(testo(S, Math.round(y), r, t.corpo, 600, INK, { tra: t.tra })); y += t.corpo * 1.17; }
  if (sottotitolo) p.push(testo(S, Math.round(y + 37 - t.corpo * 1.17), curvo(sottotitolo), 21, 400, TESTO));
  if (prova) p.push(...provaFinale(S, 526, 21, prova, false));
  p.push(testo(S, 562, `${dataEstesa(emesso_il)}  ·  ${codice}`, 21, 400, TESTO));
  p.push(testo(W - 48, 562, VERIFICA, 21, 600, BIANCO, { allinea: "d" }));
  return { w: W, h: H, sfondo: BIANCO, pezzi: p };
}

// ---- Da elenco di pezzi a SVG ----
const e = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const CARATTERE = "'Instrument Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";
export function inSvg({ w, h, sfondo, pezzi }, { titolo = "", classe = "" } = {}) {
  const op = (p) => (p.op != null && p.op !== 1 ? ` opacity="${p.op}"` : "");
  const colori = (p) => ` fill="${p.pieno ?? "none"}"${p.linea ? ` stroke="${p.linea}" stroke-width="${p.sp ?? 1}"` : ""}${op(p)}`;
  const corpo = pezzi.map((p) => {
    if (p.t === "rett") return `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}"${p.r ? ` rx="${p.r}"` : ""}${colori(p)}/>`;
    if (p.t === "cerchio") return `<circle cx="${p.x}" cy="${p.y}" r="${a1(p.r * 10) / 10}"${colori(p)}/>`;
    if (p.t === "linea") return `<path pathLength="1" d="M${p.punti.join(" ")}${p.chiusa ? "Z" : ""}"${colori(p)}/>`;
    if (p.t === "forma") return `<path d="${p.d}"${colori(p)}/>`;
    return `<text x="${p.x}" y="${p.y}" font-size="${a1(p.corpo * 10) / 10}" font-weight="${p.peso}" fill="${p.colore}"${p.allinea === "c" ? ' text-anchor="middle"' : p.allinea === "d" ? ' text-anchor="end"' : ""}${p.tra ? ` letter-spacing="${p.tra}"` : ""}${p.fisso ? ' style="font-kerning:none"' : ""}${p.gira ? ` transform="rotate(${p.gira} ${p.x} ${p.y})"` : ""}${op(p)}>${e(p.s)}</text>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"${classe ? ` class="${classe}"` : ""} role="img" aria-label="${e(titolo)}" font-family="${CARATTERE}" text-rendering="geometricPrecision"><rect width="${w}" height="${h}" fill="${sfondo}"/>${corpo}</svg>`;
}
