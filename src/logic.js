/* ---------- lógica sin pantalla (se prueba en tests/run.js) ---------- */

/* Unidades de dosis de las perfusiones: [etiqueta, dosis → µg/h (o UI/h), µg/h → dosis] */
const DU = {
  ugkgmin:["µg/kg/min", (d, kg) => d*kg*60,   (x, kg) => x/(kg*60)],
  ugkgh:  ["µg/kg/h",   (d, kg) => d*kg,      (x, kg) => x/kg],
  mgkgh:  ["mg/kg/h",   (d, kg) => d*kg*1000, (x, kg) => x/(kg*1000)],
  ugmin:  ["µg/min",    d => d*60,            x => x/60],
  mgh:    ["mg/h",      d => d*1000,          x => x/1000],
  uih:    ["UI/h",      d => d,               x => x]
};
/* concentración de la mezcla en µg/mL (o UI/mL) */
const mixConc = (amt, u, vol) => amt * (u === "mg" ? 1000 : 1) / vol;
/* dosis con tres cifras útiles: 0,048 · 0,35 · 4,8 · 12 */
function fmtDose(v){
  if (!isFinite(v)) return "—";
  const a = Math.abs(v), d = a >= 10 ? 0 : a >= 1 ? 1 : a >= 0.1 ? 2 : 3;
  return String(Math.round(v*Math.pow(10, d))/Math.pow(10, d)).replace(".", ",");
}

/* ---------- peso que caduca ---------- */
const KG_STALE_H = 3;
const kgStale = (ts, now) => !ts || now - ts > KG_STALE_H*3600e3;

/* ---------- revisión del contenido ---------- */
function parseES(s){ const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(s || "").trim()); return m ? new Date(Date.UTC(+m[3], +m[2] - 1, +m[1])) : null; }
const isoDay = d => d.toISOString().slice(0, 10);
const esDay = iso => { const [y, m, d] = String(iso).split("-"); return +d + "/" + +m + "/" + y; };
/* «pend»: sin revisar · «ok»: revisado · «changed»: el capítulo se actualizó después de tu revisión */
function reviewState(upd, revISO){
  if (!revISO) return "pend";
  const u = parseES(upd), r = new Date(revISO + "T00:00:00Z");
  return u && u > r ? "changed" : "ok";
}

/* ---------- sección SUC privada (archivo propio, solo en el dispositivo) ---------- */
const PRIV_APP = "chuletario-sva-privado";
const PRIV_MAX = 1500000;
function sanitizeHTML(h){
  return String(h)
    .replace(/<\s*(script|style|iframe|object|embed|form|template|noscript|svg|math)\b[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*\/?\s*(script|style|iframe|object|embed|form|template|noscript|svg|math|link|meta|base|input|button|textarea|select)\b[^>]*>/gi, "")
    .replace(/\s(on[a-z]+|srcdoc|formaction)\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(\s(?:href|src|xlink:href|action)\s*=\s*["']?)\s*(?:javascript|vbscript|data)\s*:/gi, "$1#bloqueado:");
}
const escT = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;"}[c]));
/* texto plano → HTML: líneas «- » en lista, línea en blanco = párrafo nuevo, teléfonos tocables */
function textToHTML(t){
  const tel = s => s.replace(/(\+?\d[\d ]{7,}\d)/g, m => '<a href="tel:' + m.replace(/ /g, "") + '">' + m + "</a>");
  return String(t).replace(/\r/g, "").split(/\n\s*\n/).map(par => {
    const L = par.split("\n").filter(x => x.trim());
    if (!L.length) return "";
    if (L.every(x => /^\s*[-•]\s+/.test(x))) return "<ul>" + L.map(x => "<li>" + tel(escT(x.replace(/^\s*[-•]\s+/, ""))) + "</li>").join("") + "</ul>";
    return "<p>" + L.map(x => tel(escT(x.trim()))).join("<br>") + "</p>";
  }).join("");
}
/* Valida el archivo y lo deja listo para la app. Lanza un Error con el motivo en castellano. */
function parsePrivate(txt){
  if (String(txt).length > PRIV_MAX) throw new Error("El archivo es demasiado grande (máximo 1,5 MB).");
  let d; try{ d = JSON.parse(txt); }catch(e){ throw new Error("No es un JSON válido: revisa comas y comillas."); }
  if (!d || typeof d !== "object" || d.app !== PRIV_APP) throw new Error('Falta "app": "' + PRIV_APP + '" al principio del archivo.');
  if (!Array.isArray(d.temas) || !d.temas.length) throw new Error('El archivo no tiene "temas".');
  const seen = {}, temas = d.temas.map((x, i) => {
    const n = "Tema " + (i + 1);
    if (!x || typeof x.titulo !== "string" || !x.titulo.trim()) throw new Error(n + ": falta el título.");
    let t = x.titulo.replace(/@/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);
    if (seen[t]){ seen[t]++; t += " (" + seen[t] + ")"; } else seen[t] = 1;
    if (!Array.isArray(x.bloques) || !x.bloques.length) throw new Error("«" + t + "»: no tiene bloques.");
    const tipo = x.tipo === undefined ? 0 : x.tipo;
    if (!Number.isInteger(tipo) || tipo < 0 || tipo > 13) throw new Error("«" + t + "»: el tipo de paciente va de 0 a 13.");
    const bloques = x.bloques.map((b, j) => {
      if (!b || (typeof b.html !== "string" && typeof b.texto !== "string")) throw new Error("«" + t + "», bloque " + (j + 1) + ': necesita "texto" o "html".');
      return {h: String(b.titulo || "Notas").slice(0, 80), b: typeof b.html === "string" ? sanitizeHTML(b.html) : textToHTML(b.texto)};
    });
    return {t, grupo: String(x.grupo || "Servicio").slice(0, 60), tipo, upd: String(x.fecha || ""), src: escT(String(x.fuente || "Archivo privado")), bloques};
  });
  return {nombre: String(d.nombre || "SUC").slice(0, 30), temas};
}
/* Plantilla para empezar (sin contenido clínico: lo pones tú) */
const PRIV_TEMPLATE = {
  app: PRIV_APP,
  nombre: "SUC",
  temas: [
    {titulo:"Teléfonos", grupo:"Servicio", tipo:0, fecha:"28/11/2026", fuente:"Mis notas",
     bloques:[{titulo:"Teléfonos", texto:"- Instituto Nacional de Toxicología: 91 562 04 20\n- Sala de coordinación: (escribe el número)"}]},
    {titulo:"Ejemplo de protocolo interno", grupo:"Protocolos internos", tipo:2, fecha:"28/11/2026", fuente:"Protocolo interno (nombre, versión y fecha)",
     bloques:[
       {titulo:"Valorar", texto:"Escribe aquí qué mirar.\n\n- Un punto por línea\n- Otro punto"},
       {titulo:"Tratar", html:"<ol><li>Puedes usar HTML sencillo: <b>negrita</b>, listas…</li><li><span class=\"w\">En rojo lo que no se hace o no se lleva.</span></li></ol>"}
     ]}
  ]
};
/* Lo convierte en temas y capítulos de la app (sección «suc») */
function privToSection(P){
  const groups = [];
  P.temas.forEach(x => {
    let g = groups.find(g => g[0] === x.grupo);
    if (!g){ g = [x.grupo, x.tipo, []]; groups.push(g); }
    g[2].push(x.t + "@" + x.tipo);
  });
  const chapters = {};
  P.temas.forEach(x => { chapters["suc|" + x.t] = {upd: x.upd, src: x.src, priv: true, blocks: x.bloques}; });
  return {section: {id:"suc", n:P.nombre, d:"Privado: solo en este dispositivo"}, topics: groups, chapters};
}

/* ---------- modo PCR: llegar a una PCR en curso, qué toca ahora, H y T y resumen ---------- */
/* Pautas de la hoja de David: adrenalina 1 mg c/3-5 min (no desfibrilable: cuanto antes;
   desfibrilable: tras la 3.ª descarga); amiodarona 300 mg tras la 3.ª descarga y 150 mg tras la 5.ª. */
const HT = [
  ["hipoxia", "Hipoxia", ["tec-intubacion-orotraqueal"]],
  ["hipovol", "Hipovolemia", ["pat-pcr-traumatica", "pat-hemorragia-exanguinante"]],
  ["metab", "Hipo/hiperpotasemia y metabólicas", ["pat-hiperpotasemia", "pat-hipopotasemia", "pat-hipoglucemia"]],
  ["termia", "Hipotermia o hipertermia", ["pat-pcr-en-hipotermia", "pat-golpe-de-calor"]],
  ["trombo", "Trombosis coronaria o pulmonar", ["pat-codican-sca-con-elevacion-del-st", "pat-tromboembolismo-pulmonar"]],
  ["neumo", "Neumotórax a tensión", ["tec-descompresion-con-aguja", "tec-toracostomia-digital"]],
  ["tapon", "Taponamiento cardiaco", ["pat-pericarditis-y-taponamiento", "tec-pericardiocentesis"]],
  ["toxicos", "Tóxicos", ["pat-intoxicado-abordaje-general", "pat-antidotos"]]
];
const HT_NEXT = {undefined: "no", no: "si", si: undefined};   // sin valorar → descartada → sospecha → sin valorar
const RITMOS = {fv:["FV/TVSP", "d"], aesp:["AESP", "nd"], asis:["Asistolia", "nd"]};
function pcrNew(now){ return {on:true, t0:now, cyc:now, arr:null, adr:null, nAdr:0, shocks:0, dea:0, nAmio:0, metro:false, ritmo:null, first:null, etco2:[], ht:{}, air:false, iv:false, rce:null, log:[{t:now, txt:"Inicio de RCP"}]}; }
/* Llegada a una PCR que ya está trabajando una unidad de SVB */
function pcrJoin(f, now){
  const min = Math.max(0, +f.min || 0), dea = Math.max(0, Math.floor(+f.dea || 0)), adrN = Math.max(0, Math.floor(+f.adrN || 0));
  const P = pcrNew(now - min*60000);
  P.arr = now; P.cyc = now; P.shocks = dea; P.dea = dea;
  P.ritmo = f.ritmo === "d" || f.ritmo === "nd" ? f.ritmo : null; P.first = P.ritmo;
  P.log = [{t:P.t0, txt: min ? "Inicio de RCP básica (hora aproximada, según el SVB)" : "Inicio de RCP básica (hora no conocida)"}];
  if (dea) P.log.push({t:now, txt:"DEA: " + dea + (dea === 1 ? " descarga" : " descargas") + " antes de la llegada"});
  if (P.ritmo) P.log.push({t:now, txt:"DEA, último análisis: " + (P.ritmo === "d" ? "descarga recomendada" : "descarga no recomendada")});
  if (adrN){ P.nAdr = adrN; P.adr = now - Math.max(0, +f.adrMin || 0)*60000; P.log.push({t:now, txt:"Adrenalina antes de la llegada: " + adrN + " mg" + (f.adrMin !== undefined && f.adrMin !== "" ? " (la última hace " + (+f.adrMin) + " min)" : "")}); }
  P.log.push({t:now, txt:"Llegada del SVA: se asume la PCR"});
  return P;
}
/* Lo que toca ahora, según el estado */
function pcrNext(P, now){
  if (!P || !P.on) return [];
  if (P.rce) return ["RCE: cuidados tras la recuperación de la circulación"];
  const out = [];
  if (!P.ritmo) out.push("Analiza el ritmo");
  if (!P.nAdr){
    if (P.ritmo === "nd") out.push("Adrenalina 1 mg cuanto antes (no desfibrilable)");
    else if (P.shocks >= 3) out.push("Adrenalina 1 mg (van " + P.shocks + " descargas)");
  } else if (P.adr && now - P.adr >= 180000) out.push("Adrenalina: toca otra dosis (3-5 min)");
  if (P.shocks >= 3 && P.nAmio === 0) out.push("Amiodarona 300 mg");
  else if (P.shocks >= 5 && P.nAmio === 1) out.push("Amiodarona 150 mg");
  if (!P.air) out.push("Vía aérea avanzada y capnografía cuando se pueda");
  if (!P.iv) out.push("Acceso IV/IO");
  const sinValorar = HT.filter(h => !P.ht[h[0]]).length;
  if (sinValorar) out.push("H y T: " + sinValorar + " sin valorar");
  return out;
}
const amioMg = n => n ? 300 + 150*(n - 1) : 0;
/* Resumen para la ISBAR. hm: formateador de hora (hh:mm) */
function pcrSummary(P, now, hm){
  const end = P.on ? now : (P.log.length ? P.log[P.log.length - 1].t : now);
  const tot = Math.round((end - P.t0)/60000);
  const rit = {d:"desfibrilable", nd:"no desfibrilable"};
  const s = ["PCR. RCP desde las " + hm(P.t0) + (P.arr ? " (SVB; llegada del SVA a las " + hm(P.arr) + ")" : "") + ", " + tot + " min" + (P.rce ? ", RCE a las " + hm(P.rce) : ", sin RCE hasta ahora") + "."];
  if (P.first) s.push("Primer ritmo conocido: " + rit[P.first] + ".");
  s.push("Descargas: " + P.shocks + (P.dea ? " (" + P.dea + " del DEA antes de llegar)" : "") + ". Adrenalina: " + P.nAdr + " mg. Amiodarona: " + (P.nAmio ? amioMg(P.nAmio) + " mg" : "no") + ".");
  const a = [];
  a.push("Vía aérea avanzada: " + (P.air ? "sí" : "no") + ". Acceso IV/IO: " + (P.iv ? "sí" : "no") + ".");
  if (P.etco2 && P.etco2.length) a.push("ETCO2: " + P.etco2.slice(-3).map(e => e.v + " mmHg (" + hm(e.t) + ")").join(", ") + ".");
  const sus = HT.filter(h => P.ht[h[0]] === "si").map(h => h[1]), des = HT.filter(h => P.ht[h[0]] === "no").map(h => h[1]);
  if (sus.length) a.push("Causa sospechada: " + sus.join(", ") + ".");
  if (des.length) a.push("Descartadas: " + des.join(", ") + ".");
  return {s: s.join(" "), a: a.join(" ")};
}

/* ---------- dotación de la USVA (src/data_dotacion.js) ---------- */
/* Filas de la dotación que corresponden a una ficha, con su contenedor y su sitio. */
function dotItems(dot, fid){
  const r = [];
  (dot || []).forEach(b => b.it.forEach(e => { if (e.f && e.f === fid) r.push(Object.assign({box:b.box, sitio:b.sitio}, e)); }));
  return r;
}
/* ¿Esa fila es esta presentación de la ficha? Con cantidad, tiene que coincidir la ampolla; sin ella, basta el texto m. */
function dotMatch(e, p){
  if (!p || (e.m && !new RegExp(e.m, "i").test(p[0]))) return false;
  if (e.q != null) return p[3] != null && e.du === p[2] && Math.abs(p[3] - e.q) < 1e-9;
  return !!e.m;
}
/* Cuánto lleva la USVA del fármaco de esa presentación (label: su nombre, o el de la perfusión), en la unidad du.
   null: no está en la lista; {tot:null}: está, pero la lista no dice cuánto. */
function dotStock(dot, fid, label, du){
  const es = dotItems(dot, fid).filter(e => !e.nc && e.du === du && (!e.m || new RegExp(e.m, "i").test(label || "")));
  if (!es.length) return null;
  if (es.some(e => e.q == null || e.u == null)) return {es, tot:null, du};
  return {es, tot:es.reduce((s, e) => s + e.u * e.q, 0), du};
}
/* Texto de una fila: «Valium 10 mg (diazepam) × 1». */
function dotName(e){
  return escT(e.n) + (e.gen ? " (" + escT(e.gen) + ")" : "") + (e.u != null ? " × " + e.u : "") + (e.x ? ' <span class="mx">' + escT(e.x) + "</span>" : "");
}
