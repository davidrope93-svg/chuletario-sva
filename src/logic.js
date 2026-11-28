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
