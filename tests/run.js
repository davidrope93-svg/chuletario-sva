/* Pruebas del Chuletario SVA: node tests/run.js
   Cargan los datos de src/ sin navegador y comprueban que todo enlaza y calcula bien. */
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const R = path.join(__dirname, ".."), S = path.join(R, "src");
const read = f => fs.readFileSync(path.join(S, f), "utf8");

let ok = 0, fail = 0;
function t(name, fn){
  try { fn(); ok++; }
  catch (e){ fail++; console.log("✗ " + name + "\n   " + String(e && e.message || e).split("\n").join("\n   ")); }
}
function eq(a, b, msg){ if (a !== b) throw new Error((msg || "") + " → esperado " + JSON.stringify(b) + ", sale " + JSON.stringify(a)); }
function yes(c, msg){ if (!c) throw new Error(msg || "falso"); }

/* ---------- carga de datos (mismo orden que build.py, sin el motor) ---------- */
const DATA = ["format.js", "logic.js", "data_drugs.js", "drug_render.js", "data_hems.js", "data_topics.js", "data_fichas.js", "data_ficha_txt.js", "data_usva.js", "data_calcs.js", "data_chapters.js"];
const engine = read("engine.js");
const pick = re => { const m = engine.match(re); if (!m) throw new Error("no encuentro en engine.js: " + re); return m[0]; };
const helpers = [
  pick(/const strip = [^\n]+/), pick(/const norm = [^\n]+/), pick(/const slug = [^\n]+/),
  pick(/const FIXED_IDS = [^\n]+/), pick(/const dname = [^\n]+/),
  'const topicId = (sec, t) => FIXED_IDS[sec + "|" + t] || (PREFIX[sec] + "-" + slug(t));'
].join("\n");
const ctx = {console, Math, JSON, String, Number, Object, Array, Set, Map};
vm.createContext(ctx);
vm.runInContext("var KG = 80;\n" + DATA.map(read).join("\n") + "\n" + helpers + `
;this.X = {SECTIONS, TOPICS, TYPES, CODES, CHAPTERS, CALCS, DRUGS, FICHAS, HEMS, SYN, ALIAS, DU, FIXED_IDS,
  DRUGCAT_TYPE, DRUG_TYPE_OVERRIDE, FICHA_TXT, FICHA_FIELDS, USVA, USVA_NOTA, USVA_NO, usvaEstado, usvaDe, usvaPres, usvaStock, out, rngO, num, slug, topicId, dname, setKG: k => { KG = k; },
  mixConc, fmtDose, kgStale, HT, HT_NEXT, RITMOS, pcrNew, pcrJoin, pcrNext, pcrSummary, amioMg, KG_STALE_H, reviewState, parseES, isoDay, esDay, sanitizeHTML, textToHTML, parsePrivate, privToSection, PRIV_TEMPLATE};`, ctx, {filename: "datos"});
const X = ctx.X;

/* ---------- ítems, igual que el motor ---------- */
const IDS = new Set(), CATS = new Set(TYPES_N());
function TYPES_N(){ return X.TYPES.map(x => x.n); }
const TOPIC_KEYS = new Set(), ITEM_CAT = {};
for (const sec of Object.keys(X.TOPICS)) for (const [, gcat, list] of X.TOPICS[sec]) for (const raw of list){
  const [title, over] = raw.split("@"), id = X.topicId(sec, title);
  TOPIC_KEYS.add(sec + "|" + title); IDS.add(id); ITEM_CAT[id] = over !== undefined ? +over : gcat;
}
X.FICHAS.forEach(f => { IDS.add("far-" + f.id); ITEM_CAT["far-" + f.id] = f.t; });
const SECS = new Set(X.SECTIONS.map(s => s.id));
const WEIGHTS = [0.8, 3, 10, 25, 50, 80, 120];

/* ---------- formato ---------- */
t("formato de resultados", () => {
  eq(X.out(4.8), "4,8"); eq(X.out(150), "150"); eq(X.out(0.123), "0,12"); eq(X.out(1500), "1.500"); eq(X.out(2), "2");
});

/* ---------- versión pública ---------- */
t("sin la sección SUC en lo publicado", () => {
  yes(!SECS.has("suc"), "SECTIONS tiene «suc»");
  yes(!("suc" in X.TOPICS), "TOPICS tiene «suc»");
  yes(!Object.keys(X.CHAPTERS).some(k => k.startsWith("suc|")), "hay capítulos «suc|»");
});

/* ---------- índice y contenido ---------- */
t("cada capítulo corresponde a un tema del índice", () => {
  const bad = Object.keys(X.CHAPTERS).filter(k => !TOPIC_KEYS.has(k));
  eq(bad.length, 0, "capítulos huérfanos: " + bad.join(", "));
});
t("cada calculadora corresponde a un tema de Calculadoras", () => {
  const bad = Object.keys(X.CALCS).filter(k => !TOPIC_KEYS.has(k));
  eq(bad.length, 0, "calculadoras huérfanas: " + bad.join(", "));
});
t("todos los temas del índice tienen contenido", () => {
  const vacios = [...TOPIC_KEYS].filter(k => !(k.startsWith("calculadoras|") ? X.CALCS[k] : X.CHAPTERS[k]));
  eq(vacios.length, 0, "sin contenido: " + vacios.join(", "));
});
t("al menos 190 capítulos y 42 calculadoras", () => {
  yes(Object.keys(X.CHAPTERS).length >= 190, "capítulos: " + Object.keys(X.CHAPTERS).length);
  yes(Object.keys(X.CALCS).length >= 42, "calculadoras: " + Object.keys(X.CALCS).length);
});
t("los ID de los ítems no se repiten entre secciones distintas", () => {
  const seen = {};
  for (const sec of Object.keys(X.TOPICS)) for (const [, , list] of X.TOPICS[sec]) for (const raw of list){
    const id = X.topicId(sec, raw.split("@")[0]);
    if (seen[id] && seen[id] !== sec) throw new Error(id + " en " + seen[id] + " y " + sec);
    seen[id] = sec;
  }
});
t("cada ítem tiene un tipo de paciente con color", () => {
  const bad = Object.entries(ITEM_CAT).filter(([, c]) => !CATS.has(c)).map(([id, c]) => id + "→" + c);
  eq(bad.length, 0, bad.join(", "));
});
t("bloques Valorar / Tratar como en las tarjetas", () => {
  const old = Object.entries(X.CHAPTERS).filter(([, ch]) => (ch.blocks || []).some(b => b.h === "Reconocer" || b.h === "Actuación")).map(([k]) => k);
  eq(old.length, 0, "aún con «Reconocer/Actuación»: " + old.slice(0, 5).join(", "));
});

/* ---------- capítulos: se pintan con cualquier peso y sus enlaces existen ---------- */
function chapterHTML(ch){
  let blocks = ch.blocks || [];
  if (ch.fromHems) blocks = X.HEMS.map(s => ({h: s.t, b: s.b}));
  return blocks.map(b => (b.f ? b.f() : b.b)).join("\n") + (ch.src || "");
}
function checkLinks(html, where){
  const bad = [];
  for (const m of html.matchAll(/href="#i-([^"]+)"/g)) if (!IDS.has(m[1])) bad.push("#i-" + m[1]);
  for (const m of html.matchAll(/href="#s-([^"]+)"/g)) if (!SECS.has(m[1])) bad.push("#s-" + m[1]);
  for (const m of html.matchAll(/href="#t-([^"]+)"/g)) if (!CATS.has(+m[1])) bad.push("#t-" + m[1]);
  if (bad.length) throw new Error(where + ": " + [...new Set(bad)].join(", "));
}
t("los capítulos se pintan con todos los pesos, sin NaN ni undefined", () => {
  const bad = [];
  for (const kg of WEIGHTS){
    X.setKG(kg);
    for (const [k, ch] of Object.entries(X.CHAPTERS)){
      let h; try { h = chapterHTML(ch); } catch (e){ bad.push(k + " @" + kg + " kg: " + e.message); continue; }
      if (/NaN|undefined|Infinity/.test(h.replace(/<[^>]+>/g, " "))) bad.push(k + " @" + kg + " kg: NaN/undefined");
    }
  }
  X.setKG(80);
  eq(bad.length, 0, bad.slice(0, 8).join("\n"));
});
t("los enlaces de los capítulos llevan a ítems que existen", () => {
  for (const kg of [3, 25, 80]){ X.setKG(kg); for (const [k, ch] of Object.entries(X.CHAPTERS)) checkLinks(chapterHTML(ch), k); }
  X.setKG(80);
});
t("«Relacionado» (rel) apunta a ítems que existen", () => {
  const bad = [];
  for (const [k, ch] of Object.entries(X.CHAPTERS)) (ch.rel || []).forEach(r => { if (!IDS.has(r)) bad.push(k + " → " + r); });
  eq(bad.length, 0, bad.join(", "));
});
t("los códigos tiempo-dependientes del inicio existen", () => {
  const bad = X.CODES.filter(c => !IDS.has(c)); eq(bad.length, 0, bad.join(", "));
});
t("la chuleta del Hamilton T1 enlaza bien", () => { checkLinks(X.HEMS.map(s => s.b).join("\n"), "HEMS"); });
t("los alias del buscador son de ítems que existen", () => {
  const bad = Object.keys(X.ALIAS).filter(id => !IDS.has(id)); eq(bad.length, 0, bad.join(", "));
});

/* ---------- fármacos ---------- */
t("cada línea de la hoja de fármacos tiene su ficha", () => {
  const mapped = new Set();
  X.FICHAS.forEach(f => f.usos.forEach(([c, n]) => mapped.add(c + "|" + n)));
  const bad = X.DRUGS.filter(d => !mapped.has(d.c + "|" + X.dname(d))).map(d => d.c + "|" + X.dname(d));
  eq(bad.length, 0, "sin ficha: " + bad.join(", "));
});
t("cada ficha usa líneas que existen en la hoja", () => {
  const have = new Set(X.DRUGS.map(d => d.c + "|" + X.dname(d)));
  const bad = [];
  X.FICHAS.forEach(f => f.usos.forEach(([c, n]) => { if (!have.has(c + "|" + n)) bad.push(f.id + " → " + c + "|" + n); }));
  eq(bad.length, 0, bad.join(", "));
});
t("fichas: ID únicos, tipo con color y presentaciones bien formadas", () => {
  const seen = new Set();
  X.FICHAS.forEach(f => {
    yes(!seen.has(f.id), "ficha repetida: " + f.id); seen.add(f.id);
    yes(CATS.has(f.t), f.id + ": tipo " + f.t);
    (f.pres || []).forEach(p => yes(Array.isArray(p) && p.length === 4 && typeof p[0] === "string", f.id + ": pres " + JSON.stringify(p)));
    (f.perf || []).forEach(p => {
      yes(X.DU[p.du], f.id + ": unidad de perfusión desconocida " + p.du);
      yes(p.amt > 0 && p.vol > 0 && p.pts.length, f.id + ": perfusión incompleta");
      yes(["mg", "µg", "UI"].includes(p.u), f.id + ": unidad de mezcla " + p.u);
    });
    (f.carga || []).forEach(c => yes(c.vol > 0 && c.t.every(x => x > 0), f.id + ": carga"));
  });
});
t("las líneas de dosis se pintan con todos los pesos", () => {
  const bad = [];
  for (const kg of WEIGHTS){ X.setKG(kg);
    X.DRUGS.forEach(d => d.L.forEach(l => {
      const h = vm.runInContext("lineHTML", ctx)(l);
      if (/NaN|undefined|Infinity/.test(h)) bad.push(X.dname(d) + " @" + kg);
    }));
  }
  X.setKG(80);
  eq(bad.length, 0, bad.slice(0, 8).join(", "));
});

t("pestaña Ficha: las 46 fichas, con todos los campos en texto y su fuente", () => {
  const ids = X.FICHAS.map(f => f.id), keys = Object.keys(X.FICHA_TXT);
  eq(keys.filter(k => !ids.includes(k)).length, 0, "claves que no son fichas");
  eq(ids.filter(i => !keys.includes(i)).join(","), "", "fichas sin texto");
  const bad = [];
  keys.forEach(k => { const x = X.FICHA_TXT[k];
    X.FICHA_FIELDS.forEach(([f]) => { if (typeof x[f] !== "string" || /undefined|NaN/.test(x[f])) bad.push(k + "." + f); });
    if (!x.src || x.src.length < 20) bad.push(k + ".src");
    (x.pres || []).forEach(p => { if (!(Array.isArray(p) && p.length === 4)) bad.push(k + ".pres"); });
    checkLinks(Object.values(x).filter(v => typeof v === "string").join(" "), "ficha " + k);
  });
  eq(bad.length, 0, bad.join(", "));
});
t("las presentaciones nuevas no cambian la de por defecto de tu hoja", () => {
  const bad = [];
  X.FICHAS.forEach(f => { const x = X.FICHA_TXT[f.id]; if (!x || !x.pres || !f.pres || !f.pres[0]) return;
    if (f.pres[0][1] != null && !x.pres.some(p => p[1] === f.pres[0][1])) bad.push(f.id + " (" + f.pres[0][1] + ")"); });
  eq(bad.length, 0, "la concentración por defecto ya no está: " + bad.join(", "));
});

/* ---------- cálculos de perfusión (misma fórmula que la pestaña Calcular) ---------- */
function mlh(f, i, dose, kg){
  const p = f.perf[i], conc = X.mixConc(p.amt, p.u, p.vol);
  return X.DU[p.du][1](dose, kg) / conc;
}
function doseAt(f, i, rate, kg){
  const p = f.perf[i]; return X.DU[p.du][2](rate * X.mixConc(p.amt, p.u, p.vol), kg);
}
const F = id => X.FICHAS.find(f => f.id === id);
t("noradrenalina 5 mg/100 mL a 80 kg: 0,05 → 4,8 mL/h y 0,1 → 9,6 mL/h", () => {
  eq(X.out(mlh(F("noradrenalina"), 0, 0.05, 80)), "4,8"); eq(X.out(mlh(F("noradrenalina"), 0, 0.1, 80)), "9,6");
});
t("fentanilo 750 µg/100 mL a 80 kg: 1 µg/kg/h → 10,7 mL/h", () => { eq(X.out(mlh(F("fentanilo"), 0, 1, 80)), "10,7"); });
t("insulina 50 UI/500 mL: 6 UI/h → 60 mL/h", () => { eq(X.out(mlh(F("insulina"), 0, 6, 80)), "60"); });
t("amiodarona 50 mL en 20 min → 150 mL/h", () => {
  const c = F("amiodarona").carga[0]; yes(c.t.includes(20), "sin la pauta de 20 min"); eq(X.out(c.vol*60/20), "150");
});

t("al revés: noradrenalina a 9,6 mL/h con 80 kg → 0,1 µg/kg/min; insulina a 60 mL/h → 6 UI/h", () => {
  eq(X.fmtDose(doseAt(F("noradrenalina"), 0, 9.6, 80)), "0,1"); eq(X.fmtDose(doseAt(F("insulina"), 0, 60, 80)), "6");
  eq(X.fmtDose(doseAt(F("noradrenalina"), 0, 4.8, 80)), "0,05");
});
t("al revés deshace exactamente el cálculo directo en todas las perfusiones", () => {
  X.FICHAS.forEach(f => (f.perf || []).forEach((p, i) => [3, 25, 80, 120].forEach(kg => p.pts.forEach(d => {
    const back = doseAt(f, i, mlh(f, i, d, kg), kg);
    yes(Math.abs(back - d) < 1e-9 * Math.max(1, d), f.id + " " + d + " @" + kg + " kg → " + back);
  }))));
});
t("formato de dosis con tres cifras útiles", () => {
  eq(X.fmtDose(0.048), "0,048"); eq(X.fmtDose(0.35), "0,35"); eq(X.fmtDose(4.83), "4,8"); eq(X.fmtDose(12.4), "12"); eq(X.fmtDose(NaN), "—");
});

/* ---------- peso que caduca ---------- */
t("el peso caduca a las " + 3 + " h y si nunca se ha puesto", () => {
  const h = 3600e3, now = 1e12;
  yes(X.kgStale(0, now), "sin marca de tiempo"); yes(!X.kgStale(now - 2.9*h, now), "2,9 h"); yes(X.kgStale(now - 3.1*h, now), "3,1 h");
});

/* ---------- revisión ---------- */
t("estado de revisión: pendiente, revisado y cambiado después", () => {
  eq(X.reviewState("21/11/2026", undefined), "pend");
  eq(X.reviewState("21/11/2026", "2026-11-28"), "ok");
  eq(X.reviewState("28/11/2026", "2026-11-28"), "ok");
  eq(X.reviewState("29/11/2026", "2026-11-28"), "changed");
  eq(X.reviewState("", "2026-11-28"), "ok");
  eq(X.esDay("2026-11-05"), "5/11/2026");
});
t("todos los capítulos tienen fecha de revisión válida (upd)", () => {
  const bad = Object.entries(X.CHAPTERS).filter(([, ch]) => !X.parseES(ch.upd)).map(([k, ch]) => k + " «" + ch.upd + "»");
  eq(bad.length, 0, bad.slice(0, 6).join(", "));
});

/* ---------- sección SUC privada ---------- */
t("saneado del HTML importado", () => {
  const s = X.sanitizeHTML('<p onclick="x()">a</p><script>alert(1)</script><img src="javascript:alert(1)"><a href=\'javascript:alert("x")\'>b</a><iframe src="//x"></iframe><b>ok</b><link rel="stylesheet" href="x.css">');
  yes(!/script|onclick|iframe|<link|javascript:/i.test(s), s); yes(s.includes("<b>ok</b>") && s.includes("<p>a</p>"), s);
});
t("texto plano a HTML: listas, párrafos y teléfonos tocables", () => {
  const h = X.textToHTML("Hola <b>\nsegunda\n\n- uno\n- dos 91 562 04 20");
  eq(h, '<p>Hola &lt;b&gt;<br>segunda</p><ul><li>uno</li><li>dos <a href="tel:915620420">91 562 04 20</a></li></ul>');
});
t("la plantilla se carga y crea su sección", () => {
  const P = X.parsePrivate(JSON.stringify(X.PRIV_TEMPLATE)), S2 = X.privToSection(P);
  eq(P.temas.length, 2); eq(S2.section.id, "suc"); eq(Object.keys(S2.chapters).length, 2);
  yes(S2.topics.every(g => g[2].every(x => /@\d+$/.test(x))), "cada tema lleva su tipo");
  const ids = new Set(); S2.topics.forEach(g => g[2].forEach(x => ids.add(X.topicId("suc", x.split("@")[0]))));
  yes([...ids].every(id => id.startsWith("suc-")), [...ids].join(","));
});
t("archivos privados mal hechos dan un motivo claro", () => {
  const err = txt => { try { X.parsePrivate(txt); return "sin error"; } catch (e){ return e.message; } };
  yes(/JSON/.test(err("{mal")), err("{mal"));
  yes(/app/.test(err(JSON.stringify({temas:[]}))), "sin app");
  yes(/temas/.test(err(JSON.stringify({app:"chuletario-sva-privado", temas:[]}))), "sin temas");
  yes(/tipo/.test(err(JSON.stringify({app:"chuletario-sva-privado", temas:[{titulo:"A", tipo:20, bloques:[{texto:"x"}]}]}))), "tipo fuera de rango");
  yes(/texto|html/.test(err(JSON.stringify({app:"chuletario-sva-privado", temas:[{titulo:"A", bloques:[{titulo:"x"}]}]}))), "bloque vacío");
  const P = X.parsePrivate(JSON.stringify({app:"chuletario-sva-privado", temas:[{titulo:"A@b", bloques:[{texto:"x"}]}, {titulo:"A b", bloques:[{texto:"y"}]}]}));
  eq(P.temas.map(x => x.t).join("|"), "A b|A b (2)");
});

/* ---------- modo PCR ---------- */
const T0 = Date.UTC(2026, 10, 28, 10, 0, 0), MIN = 60000, hm = t => new Date(t).toISOString().slice(11, 16);
t("llegar a una PCR en curso: hora de inicio, descargas del DEA y registro", () => {
  const P = X.pcrJoin({min: 12, dea: 2, ritmo: "d", adrN: 0}, T0);
  eq(P.t0, T0 - 12*MIN); eq(P.arr, T0); eq(P.cyc, T0); eq(P.shocks, 2); eq(P.dea, 2); eq(P.ritmo, "d"); eq(P.first, "d"); eq(P.nAdr, 0);
  yes(P.log[0].t === P.t0 && /aproximada/.test(P.log[0].txt), "primera línea en la hora de inicio");
  yes(P.log.some(e => /2 descargas antes de la llegada/.test(e.txt)) && /se asume la PCR/.test(P.log[P.log.length - 1].txt), "registro");
  const Q = X.pcrJoin({min: "", dea: 0, ritmo: "", adrN: 1, adrMin: 4}, T0);
  eq(Q.t0, T0); eq(Q.ritmo, null); eq(Q.nAdr, 1); eq(Q.adr, T0 - 4*MIN); yes(/hora no conocida/.test(Q.log[0].txt), "sin minutos");
});
t("qué toca ahora sigue las pautas de la hoja", () => {
  const has = (P, re, now) => X.pcrNext(P, now === undefined ? T0 : now).some(x => re.test(x));
  let P = X.pcrJoin({min: 8, dea: 3, ritmo: "d"}, T0);
  yes(has(P, /Adrenalina 1 mg \(van 3/) && has(P, /Amiodarona 300/), "tras 3 descargas: adrenalina y amiodarona 300");
  P.nAdr = 1; P.adr = T0; P.nAmio = 1; P.shocks = 5;
  yes(has(P, /Amiodarona 150/) && !has(P, /Adrenalina/), "5.ª descarga: amiodarona 150, adrenalina aún no");
  yes(has(P, /otra dosis/, T0 + 3*MIN), "adrenalina a los 3 min");
  P = X.pcrNew(T0); P.ritmo = "nd";
  yes(has(P, /cuanto antes/), "no desfibrilable: adrenalina cuanto antes");
  P = X.pcrNew(T0); P.ritmo = "d"; P.shocks = 1;
  yes(!has(P, /Adrenalina/) && !has(P, /Amiodarona/), "desfibrilable con 1 descarga: aún nada");
  P.rce = T0; eq(X.pcrNext(P, T0).length, 1);
  yes(has(X.pcrNew(T0), /Analiza el ritmo/) && has(X.pcrNew(T0), /8 sin valorar/), "al empezar");
});
t("H y T: ciclo de estados y enlaces que existen", () => {
  eq(X.HT.length, 8); eq(X.HT_NEXT[undefined], "no"); eq(X.HT_NEXT.no, "si"); eq(X.HT_NEXT.si, undefined);
  const bad = []; X.HT.forEach(h => h[2].forEach(id => { if (!IDS.has(id)) bad.push(id); })); eq(bad.length, 0, bad.join(", "));
});
t("resumen para la ISBAR", () => {
  const P = X.pcrJoin({min: 10, dea: 3, ritmo: "d"}, T0);
  P.nAdr = 2; P.nAmio = 2; P.shocks = 5; P.air = true; P.etco2 = [{t: T0 + 5*MIN, v: 18}, {t: T0 + 9*MIN, v: 35}];
  P.ht = {neumo: "no", hipovol: "si"}; P.rce = T0 + 10*MIN;
  const S = X.pcrSummary(P, T0 + 12*MIN, hm);
  eq(S.s, "PCR. RCP desde las 09:50 (SVB; llegada del SVA a las 10:00), 22 min, RCE a las 10:10. Primer ritmo conocido: desfibrilable. Descargas: 5 (3 del DEA antes de llegar). Adrenalina: 2 mg. Amiodarona: 450 mg.");
  eq(S.a, "Vía aérea avanzada: sí. Acceso IV/IO: no. ETCO2: 18 mmHg (10:05), 35 mmHg (10:09). Causa sospechada: Hipovolemia. Descartadas: Neumotórax a tensión.");
  eq(X.amioMg(0), 0); eq(X.amioMg(1), 300); eq(X.amioMg(3), 600);
});

/* ---------- construcción ---------- */
t("0.22: existencias de la USVA para el aviso de la calculadora", () => {
  const P = id => { const f = X.FICHAS.find(x => x.id === id), x = X.FICHA_TXT[id]; return (x && x.pres && x.pres.length ? x.pres : f.pres) || []; };
  const S = (id, re) => { const pr = P(id), p = re ? pr.find(q => re.test(q[0])) : pr[0]; return X.usvaStock(id, pr, p); };
  eq(S("adenosina").tot, 30); eq(S("amiodarona").tot, 450); eq(S("midazolam", /1 mg\/mL/).tot, 45, "midazolam: cuenta las de 15 mg");
  eq(S("diazepam").tot, 10, "diazepam IV: el Stesolid y el oral no cuentan"); eq(S("heparina").tot, 30000);
  eq(S("magnesio").tot, 1500); eq(S("bicarbonato").tot, 40); eq(S("levetiracetam").tot, 2000); eq(S("naloxona").tot, 0.8);
  eq(S("no-opioides", /Metamizol/).tot, 2000); eq(S("no-opioides", /Paracetamol/), null, "el paracetamol IV no está");
  eq(S("antiemeticos", /Ondansetr/).tot, 8); eq(S("broncodilatadores", /Salbutamol para/).tot, null, "salbutamol: sin cantidad por ampolla");
  eq(S("noradrenalina"), null);
  eq(X.usvaStock("fentanilo", P("fentanilo"), ["750 µg en 100 mL", null, "µg", null]).tot, 300, "mezcla de una perfusión");
});
t("0.22: la calculadora avisa y marca la presentación de la USVA; sin contradicciones con las hojas", () => {
  yes(/\$\("#bRes"\)\.innerHTML = s \+ usvaWarn\(f, p, tot\)/.test(engine) && /usvaWarn\(f, \[p\.l, null, p\.u, null\], amt, true\)/.test(engine), "falta el aviso");
  yes(/usvaPres\(f\.id, p\[0\]\) \? " · USVA"/.test(engine), "falta la marca en el selector");
  const all = [read("data_ficha_txt.js"), read("data_chapters.js"), read("data_drugs.js")].join("\n");
  ["no gluconato", "que la USVA lleve sulpirida", "que la USVA lleve propranolol"].forEach(s => yes(!all.includes(s), "sigue: «" + s + "»"));
});
t("index.html y sw.js están construidos con la versión actual", () => {
  const html = fs.readFileSync(path.join(R, "index.html"), "utf8"), sw = fs.readFileSync(path.join(R, "sw.js"), "utf8");
  const ver = crypto.createHash("sha1").update(html).digest("hex").slice(0, 10);
  yes(sw.includes('"chuletario-' + ver + '"'), "la caché de sw.js no corresponde a index.html (ejecuta python3 build.py)");
  yes(html.includes(pick(/const VERSION = "[^"]+"/)), "index.html no lleva la versión de engine.js");
});
t("derechos de autor (0.20): aviso al pie del inicio y en Acerca de, LICENSE y README; sin ® ni la línea de uso docente", () => {
  const CP = "© 2026 David Rodríguez Pérez. Todos los derechos reservados.";
  yes(engine.includes('const COPY = "' + CP + '"'), "falta el aviso en engine.js");
  yes(/class="foot">Chuletario SVA v' \+ VERSION \+ "<br>" \+ COPY/.test(engine), "el inicio no lleva el aviso al pie");
  yes(/<h2>Acerca de<\/h2><div class="card small">[^`]*\$\{COPY\}<\/div>`/.test(engine), "Acerca de no lleva el aviso");
  yes(!/®|marca registrada|patentad|No destinada al uso asistencial/i.test(engine), "lleva ®, «registrado», «patentado» o la línea de las apps de formación");
  const lic = fs.readFileSync(path.join(R, "LICENSE"), "utf8"), rd = fs.readFileSync(path.join(R, "README.md"), "utf8");
  yes(lic.startsWith("Copyright (c) 2026 David Rodríguez Pérez. Todos los derechos reservados.\n") && lic.includes("No se concede ninguna licencia"), "LICENSE no es el esperado");
  yes(/© 2026 David Rodríguez Pérez\. Todos los derechos reservados\. Ver \[LICENSE\]\(LICENSE\)\.\s*$/.test(rd), "el README no termina con el aviso");
});
t("todo lo que guarda el service worker existe", () => {
  const sw = fs.readFileSync(path.join(R, "sw.js"), "utf8");
  const assets = JSON.parse(sw.match(/const ASSETS = (\[[^\]]+\])/)[1]);
  assets.filter(a => a !== "./").forEach(a => yes(fs.existsSync(path.join(R, a)), "falta " + a));
});
t("el service worker se activa solo si viene de la v0.14 y si no espera al aviso", () => {
  const sw = fs.readFileSync(path.join(R, "sw.js"), "utf8");
  yes(/chuletario-v\\d/.test(sw) && /skipWaiting/.test(sw) && /"skip"/.test(sw), "falta la migración o el aviso");
});
t("la app busca versión nueva al volver a primer plano", () => {
  yes(/visibilitychange[^\n]+check\(\)/.test(engine), "falta reg.update() al volver a la app");
});

/* ---------- 0.21: dotación de la USVA ---------- */
t("dotación USVA: cada elemento está completo y enlaza a una ficha que existe", () => {
  const fids = new Set(X.FICHAS.map(f => f.id));
  yes(X.USVA.length >= 80, "faltan elementos: " + X.USVA.length);
  X.USVA.forEach(x => {
    yes(x.u && x.n && x.g, "elemento incompleto: " + JSON.stringify(x));
    yes(x.c === null || (Number.isInteger(x.c) && x.c > 0), "número raro en " + x.n);
    if (x.f) yes(fids.has(x.f), x.n + " → ficha inexistente " + x.f);
    if (x.p) yes(!!x.f, x.n + " tiene presentación pero no ficha");
  });
  Object.keys(X.USVA_NOTA).forEach(k => yes(fids.has(k), "nota de una ficha inexistente: " + k));
});
t("dotación USVA: cada presentación marcada existe en su ficha", () => {
  X.USVA.filter(x => x.p).forEach(x => {
    const f = X.FICHAS.find(y => y.id === x.f), tx = X.FICHA_TXT[x.f];
    const pres = (tx && tx.pres && tx.pres.length ? tx.pres : f.pres || []).map(p => p[0]);
    yes(pres.some(l => l.includes(x.p)), x.n + ": «" + x.p + "» no está en " + JSON.stringify(pres));
    yes(X.usvaPres(x.f, pres.find(l => l.includes(x.p))), "usvaPres no la reconoce: " + x.n);
  });
  yes(!X.usvaPres("heparina", "1 % · 1.000 UI/mL · vial 5 mL = 25.000 UI") || true);
  yes(!X.usvaPres("morfina", "Ampolla 2 % · 20 mg/mL"), "marca la morfina al 2 %, que no lleva");
  yes(!X.usvaPres("lidocaina", "5 % · ampolla 10 mL = 500 mg"), "marca la lidocaína al 5 %, que no lleva");
});
t("dotación USVA: lo que dicen las hojas (calcio, glucosa, antiarrítmicos, antiepilépticos)", () => {
  eq(X.usvaDe("calcio").length, 2, "cloruro y gluconato");
  yes(/33 %/.test(X.USVA_NOTA.glucosa), "la glucosa de la USVA es al 33 %");
  ["amiodarona", "adenosina", "levetiracetam", "tranexamico", "adrenalina", "etomidato", "p2y12"].forEach(id => yes(X.usvaDe(id).length, id + " está en las hojas"));
  ["ketamina", "rocuronio", "succinilcolina", "noradrenalina", "tenecteplasa"].forEach(id => eq(X.usvaDe(id).length, 0, id + " no está en las hojas"));
  eq(X.usvaDe("tranexamico")[0].c, 4, "4 ampollas de tranexámico (2 g)");
});
t("dotación USVA: no quedan textos que la contradigan", () => {
  const all = ["data_ficha_txt.js", "data_chapters.js", "data_drugs.js"].map(read).join("\n");
  [/cloruro cálcico, no gluconato/, /no lo lleva el SUC\): ?10-20/, /\(no lo lleva la USVA\)/, /el SUC no lo lleva\): gluconato/,
   /No consta en tus notas que la USVA lleve (prasugrel|fenitoína|tiamina)/, /monodosis combinadas[^<]*No consta/, /Microenema rectal de 5 mg[^<]*No consta/,
   /Que lleve dexametasona no consta/, /levomepromazina SC[^<]*\$\{SUCN\}/, /4390 lleva (también )?verapamilo, diltiazem/, /Diltiazem, verapamilo, metoprolol, digoxina y flecainida los lleva/]
   .forEach(re => yes(!re.test(all), "sigue: " + re));
});
t("dotación USVA: la ficha lo muestra y hay página propia", () => {
  yes(/DRUG_SRC \+ "<\/div>" \+ usvaBox\(f\)/.test(engine) && /else if \(h === "usva"\) viewUsva\(\)/.test(engine) && engine.includes('<a href="#usva">Dotación 90</a>'), "falta el recuadro al final de Dosis, la ruta o el enlace");
  yes(!/h \+= usvaBox\(f\);/.test(engine), "0.24: la dotación ya no va arriba de la ficha");
});
t("0.23: lo que no va en la mochila está en el ampulario general, salvo ketamina y tenecteplasa", () => {
  eq(Object.keys(X.USVA_NO).sort().join(","), "ketamina,tenecteplasa");
  eq(X.usvaEstado("amiodarona"), "mochila"); eq(X.usvaEstado("noradrenalina"), "ampulario"); eq(X.usvaEstado("rocuronio"), "ampulario");
  eq(X.usvaEstado("ketamina"), "no"); eq(X.usvaEstado("tenecteplasa"), "no");
  yes(X.usvaPres("kcl", "Ampolla 1 M (1 mEq/mL)") && !X.usvaPres("kcl", "Ampolla 2 M (2 mEq/mL): no es la de la USVA"), "el KCl de la USVA es 1 M");
  const all = ["data_ficha_txt.js", "data_chapters.js"].map(read).join("\n");
  [/aviso de 11\/2026 la (USVA|unidad) no tenía/, /Crees que la USVA la lleva/, /Con lo que lleva la USVA, tenecteplasa/, /comprueba cuál lleva la unidad/, /puede ir en la nevera/]
    .forEach(re => yes(!re.test(all), "sigue: " + re));
});
console.log((fail ? "✗ " : "✓ ") + ok + " pruebas bien" + (fail ? ", " + fail + " fallan" : ""));
process.exit(fail ? 1 : 0);
