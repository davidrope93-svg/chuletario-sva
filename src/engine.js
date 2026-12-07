/* ================= MOTOR DE LA APP ================= */
const VERSION = "0.24, 07/12/2026";
const COPY = "© 2026 David Rodríguez Pérez. Todos los derechos reservados."; // 0.20: al pie del inicio y en Ajustes → Acerca de
const $ = s => document.querySelector(s);
const store = {
  get(k, d){ try{ const v = localStorage.getItem("chs_" + k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem("chs_" + k, JSON.stringify(v)); }catch(e){} }
};
let KG = Number(store.get("kg", 80)) || 80;
let NOTES = store.get("notes", {}) || {};
let FAVS = store.get("favs", []) || [];
let RECENT = store.get("recent", []) || [];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;"}[c]));
const strip = h => String(h).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const slug = s => norm(s).replace(/²/g, "2").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
/* ---------- sección SUC privada: archivo propio que solo vive en este dispositivo ---------- */
let PRIV = null;
try{ const raw = store.get("suc", null); if (raw) PRIV = parsePrivate(JSON.stringify(raw)); }catch(e){ PRIV = null; }
if (PRIV){ const P = privToSection(PRIV); SECTIONS.push(P.section); TOPICS.suc = P.topics; PREFIX.suc = "suc"; KIND.suc = "SUC"; Object.assign(CHAPTERS, P.chapters); }
let REV = store.get("rev", {}) || {};
const SECNAME = Object.fromEntries(SECTIONS.map(s => [s.id, s.n]));
const numBox = (t, cls) => '<span class="num k' + t + (cls ? " " + cls : "") + '">' + t + "</span>";

/* ---------- ítems ---------- */
const FIXED_IDS = {"calculadoras|Perfusiones":"calc-perf", "calculadoras|Oxígeno: consumo y autonomía":"calc-o2", "calculadoras|Peso corporal ideal y Vt":"calc-pci"};
const ITEMS = [], BYID = {};
function addItem(it){
  if (BYID[it.id]){ if (!BYID[it.id].groups.includes(it.g)) BYID[it.id].groups.push(it.g); return; }
  it.groups = [it.g]; ITEMS.push(it); BYID[it.id] = it;
}
const topicId = (sec, t) => FIXED_IDS[sec + "|" + t] || (PREFIX[sec] + "-" + slug(t));
for (const sec of Object.keys(TOPICS)) for (const [grp, gcat, list] of TOPICS[sec]) for (const raw of list){
  const [t, over] = raw.split("@"), key = sec + "|" + t, id = topicId(sec, t);
  const it = {id, s:sec, g:grp, t, key, cat: over !== undefined ? +over : gcat};
  if (sec === "calculadoras"){ it.k = "calc"; it.def = CALCS[key]; it.ok = !!it.def; }
  else { it.k = "cap"; it.ch = CHAPTERS[key]; it.ok = !!it.ch; }
  addItem(it);
}
/* fármacos: una ficha por principio activo, que reúne las líneas de tu hoja */
const dname = d => strip(d.n).replace(/\s*\*$/, "");
const ENTRY2FICHA = {};
FICHAS.forEach(f => {
  /* pestaña Ficha (src/data_ficha_txt.js). Las presentaciones nuevas no cambian la de por defecto (la de tu hoja). */
  const x = typeof FICHA_TXT !== "undefined" ? FICHA_TXT[f.id] : null;
  if (x){
    f.ficha = x;
    if (x.pres && x.pres.length){
      const c0 = f.pres && f.pres[0] ? f.pres[0][1] : null, np = x.pres.slice();
      const i = c0 == null ? -1 : np.findIndex(p => p[1] === c0); if (i > 0) np.unshift(np.splice(i, 1)[0]);
      f.pres = np;
    }
  }
  f.lines = [];
  f.usos.forEach(([c, n, pre]) => {
    const d = DRUGS.find(x => x.c === c && dname(x) === n); if (!d) return;
    ENTRY2FICHA[c + "|" + n] = f.id;
    const L = pre ? d.L.filter(l => l.pre === pre) : d.L;
    f.lines.push({cat:c, label: n === f.n ? null : n, d, L});
  });
  addItem({id:"far-" + f.id, s:"farmacos", g:"Fármacos", t:f.n, k:"drug", f, ok:true, cat:f.t});
});

/* ---------- navegación ---------- */
const scrollMem = {};
let curHash = "";
function hashNow(){ return location.hash.slice(1) || "inicio"; }
function go(h){ if (hashNow() === h) render(); else location.hash = h; }
function parentOf(h){
  if (h.startsWith("i-")){ const it = BYID[h.slice(2)]; if (!it) return "inicio"; return it.s === "patologias" ? "t-" + it.cat : "s-" + it.s; }
  return "inicio";
}
window.addEventListener("hashchange", () => { scrollMem[curHash] = window.scrollY; $("#q").value = ""; $("#qx").style.display = "none"; render(); });
$("#backBtn").addEventListener("click", () => go(parentOf(hashNow())));
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) go(b.dataset.h); });
$("#setBtn").addEventListener("click", () => go("ajustes"));

function setHead(title, back){
  $("#title").textContent = title; $("#backBtn").hidden = !back;
  const h = hashNow(), it = h.startsWith("i-") ? BYID[h.slice(2)] : null;
  document.querySelectorAll("#tabs button").forEach(b => b.classList.toggle("on", b.dataset.h === h || (it && "s-" + it.s === b.dataset.h)));
}
function render(keepScroll){
  const h = hashNow(); const y = keepScroll ? window.scrollY : (scrollMem[h] || 0);
  curHash = h; stopPcrTick();
  if (KG_NEW && h !== "i-calc-peso-estimado-por-edad") KG_NEW = false;
  if (h === "inicio") viewHome();
  else if (h.startsWith("t-")) viewType(+h.slice(2));
  else if (h.startsWith("s-")) viewSection(h.slice(2));
  else if (h.startsWith("i-")) viewItem(h.slice(2));
  else if (h === "indice") viewIndex();
  else if (h === "favoritos") viewFavs();
  else if (h === "notas") viewNotes();
  else if (h === "ajustes") viewSettings();
  else if (h === "pcr") viewPcr();
  else if (h === "revisar") viewReview();
  else if (h === "usva") viewUsva();
  else viewHome();
  window.scrollTo(0, h.startsWith("i-") && !keepScroll ? 0 : y);
  headerH();
}

/* ---------- piezas de lista ---------- */
const revOf = it => (it.ok && it.s !== "suc" && (it.k === "cap" || it.k === "calc")) ? reviewState(it.ch ? it.ch.upd : "", REV[it.id]) : null;
function rowHTML(it, sub, showNum){
  const fav = FAVS.includes(it.id), note = !!NOTES[it.id], rv = revOf(it);
  return '<a class="row kx k' + it.cat + (it.ok ? "" : " pend") + '" href="#i-' + it.id + '">' + (showNum ? numBox(it.cat, "sm") : "") + "<span>" + esc(it.t) + (sub ? '<span class="sub">' + esc(sub) + "</span>" : "") + '</span><span class="st">' +
    (rv === "ok" ? '<span class="ico-r" title="Revisado por ti">✓</span>' : rv === "changed" ? '<span class="ico-c" title="Cambiado después de tu revisión">!</span>' : "") +
    (note ? '<span class="ico-n" title="Con notas">✎</span>' : "") + (fav ? '<span class="ico-f">★</span>' : "") + (it.ok ? "" : '<span class="tag">pendiente</span>') + "</span></a>";
}
function listHTML(items, subFn, showNum){ return '<div class="list">' + items.map(i => rowHTML(i, subFn ? subFn(i) : "", showNum)).join("") + "</div>"; }
function band(t, title, sub, badge){
  return '<div class="band k' + t + '"><span class="num">' + t + '</span><div style="min-width:0"><h1>' + title + "</h1>" + (sub ? '<div class="bs">' + sub + "</div>" : "") + "</div>" + (badge ? '<span class="bt">' + badge + "</span>" : "") + "</div>";
}

/* ---------- inicio ---------- */
function viewHome(){
  setHead("Chuletario SVA", false);
  let h = "";
  const lastBk = store.get("lastBackup", 0), nNotes = Object.keys(NOTES).length;
  if (nNotes && Date.now() - lastBk > 30*864e5) h += '<a class="banner" href="#ajustes" style="display:block;text-decoration:none;color:inherit"><b>Haz una copia de tus notas.</b> ' + (lastBk ? "La última fue hace " + Math.floor((Date.now() - lastBk)/864e5) + " días." : "Aún no has hecho ninguna.") + "</a>";
  h += '<div class="startrow"><button class="newpt" id="newPt"><b>Nuevo paciente</b><span class="sub">Peso y hoja en blanco</span></button>' +
    '<a class="pcrbtn" href="#pcr"><span class="num k1">1</span><span><b>Modo PCR</b><span class="sub">Cronómetro, ciclos, adrenalina y registro</span></span></a></div>';
  h += '<div class="codes">' + CODES.map(id => BYID[id]).filter(Boolean).map(it => '<a class="code" href="#i-' + it.id + '">' + numBox(it.cat) + esc(it.t.replace("Codican: SCA con elevación del ST", "Codican").replace("Sepsis y shock séptico", "Sepsis").replace("PCR en el adulto", "PCR")) + "</a>").join("") + "</div>";
  h += "<h2>Por tipo de paciente</h2><div class=\"tgrid\">" + TYPES.map(t => '<a class="ttile" href="#t-' + t.n + '">' + numBox(t.n) + "<span>" + t.name + "</span></a>").join("") + "</div>";
  const rec = RECENT.map(id => BYID[id]).filter(Boolean).slice(0, 6);
  if (rec.length) h += "<h2>Recientes</h2>" + listHTML(rec, i => SECNAME[i.s], true);
  h += '<h2>Herramientas</h2><div class="quick"><a href="#indice">Índice A-Z</a><a href="#favoritos">Favoritos</a><a href="#notas">Mis notas</a><a href="#revisar">Revisión</a><a href="#usva">Dotación 90</a></div><div class="tiles">';
  const cnt = s => { const its = ITEMS.filter(i => i.s === s); return its.filter(i => i.ok).length + "/" + its.length; };
  h += SECTIONS.filter(s => s.id !== "patologias").map(s => '<a class="tile" href="#' + (s.link || "s-" + s.id) + '"><div><b>' + s.n + "</b><span>" + s.d + "</span></div>" + (s.link ? "" : "<em>" + cnt(s.id) + "</em>") + "</a>").join("");
  h += '</div><div class="foot">Chuletario SVA v' + VERSION + "<br>" + COPY + "</div>";
  $("#main").innerHTML = h;
  $("#newPt").addEventListener("click", () => openKg(true));
}
function viewType(n){
  const t = TYPES.find(x => x.n === n); if (!t) return viewHome();
  setHead(n + " · " + t.name, true);
  const its = ITEMS.filter(i => i.cat === n);
  const by = s => its.filter(i => i.s === s);
  let h = band(n, t.name, t.sub + (t.nuevo ? " · aún no está en tus tarjetas" : " · tarjetas " + n + "A y " + n + "B"));
  const blocks = [["patologias","Patologías"],["farmacos","Fármacos"],["calculadoras","Escalas y cálculos"],["tecnicas","Técnicas"],["pruebas","Pruebas"],["equipos","Electromedicina"],["pediatria","Pediatría"],["neonatos","Neonatos"],["suc","SUC"]];
  blocks.forEach(([s, name]) => { const l = by(s); if (l.length) h += "<h2>" + name + "<small>" + l.filter(i => i.ok).length + "/" + l.length + "</small></h2>" + listHTML(l); });
  $("#main").innerHTML = h;
}
function viewSection(sid){
  if (sid === "farmacos") return viewDrugs();
  const sec = SECTIONS.find(s => s.id === sid); if (!sec) return viewHome();
  if (sec.link){ location.replace("#" + sec.link); return; }
  setHead(sec.n, true);
  const groups = TOPICS[sid] || [];
  const openMem = store.get("open_" + sid, null);
  let html = "";
  groups.forEach(([g, gcat, list], gi) => {
    const its = list.map(raw => BYID[topicId(sid, raw.split("@")[0])]);
    const ok = its.filter(i => i.ok).length;
    const open = openMem ? openMem.includes(gi) : groups.length <= 4;
    html += '<details class="grp" data-gi="' + gi + '"' + (open ? " open" : "") + "><summary>" + numBox(gcat, "sm") + esc(g) + " <small>" + ok + "/" + its.length + "</small></summary>" + its.map(i => rowHTML(i)).join("") + "</details>";
  });
  $("#main").innerHTML = html;
  $("#main").querySelectorAll("details.grp").forEach(d => d.addEventListener("toggle", () => {
    store.set("open_" + sid, [...$("#main").querySelectorAll("details.grp")].filter(x => x.open).map(x => +x.dataset.gi));
  }));
}

/* ---------- fármacos: hoja rápida y ficha ---------- */
let CUR_CAT = store.get("cat", "all");
function viewDrugs(){
  setHead("Fármacos", true);
  const chips = [["all", "Todos"]].concat(CATS);
  let html = '<div class="chips" id="catChips">' + chips.map(([id, n]) => '<button class="chip' + (id === CUR_CAT ? " on" : "") + '" data-c="' + id + '">' + n + "</button>").join("") + "</div>";
  if (CUR_CAT === "all") html += '<div class="small" style="margin:0 2px 6px">Tu hoja por situación clínica. Toca un fármaco para abrir su ficha y su calculadora. <a href="#s-farmacos" id="azBtn">Ver de la A a la Z</a></div>';
  if (KG < 40) html += '<div class="banner"><b>Hoja de adulto.</b> Con ' + num(KG) + " kg las dosis por kilo pueden no aplicar: usa dosificación pediátrica.</div>";
  CATS.forEach(([cid, cn]) => {
    if (CUR_CAT !== "all" && CUR_CAT !== cid) return;
    html += "<h2>" + numBox(DRUGCAT_TYPE[cid], "sm") + " " + cn + "<small>a " + num(KG) + " kg</small></h2>";
    DRUGS.filter(d => d.c === cid).forEach(d => { html += sheetCard(d); });
  });
  html += "<h2>Discrepancias entre fuentes</h2><div class=\"card\"><ul style=\"margin:0;padding-left:18px\">" + DISCREP.map(x => '<li style="margin:4px 0">' + x + "</li>").join("") + '</ul></div><div class="card small">' + DRUG_SRC + "</div>";
  $("#main").innerHTML = html;
  $("#catChips").addEventListener("click", e => { const b = e.target.closest(".chip"); if (!b) return; CUR_CAT = b.dataset.c; store.set("cat", CUR_CAT); viewDrugs(); window.scrollTo(0, 0); });
  const az = $("#azBtn"); if (az) az.addEventListener("click", e => { e.preventDefault(); viewDrugsAZ(); window.scrollTo(0, 0); });
}
function viewDrugsAZ(){
  setHead("Fármacos A-Z", true);
  const its = ITEMS.filter(i => i.k === "drug").sort((a, b) => a.t.localeCompare(b.t, "es"));
  $("#main").innerHTML = '<div class="small" style="margin:0 2px 8px">' + its.length + ' fichas. <a href="#s-farmacos" id="backSheet">Volver a la hoja</a></div>' + listHTML(its, i => i.f.lines.map(l => (CATS.find(c => c[0] === l.cat) || [, ""])[1]).filter((v, k, a) => a.indexOf(v) === k).join(", "), true);
  $("#backSheet").addEventListener("click", e => { e.preventDefault(); viewDrugs(); });
}
function sheetCard(d){
  const fid = ENTRY2FICHA[d.c + "|" + dname(d)], it = fid ? BYID["far-" + fid] : null;
  const t = DRUG_TYPE_OVERRIDE[dname(d)] != null ? DRUG_TYPE_OVERRIDE[dname(d)] : DRUGCAT_TYPE[d.c];
  return '<div class="card kx k' + t + '"><a class="dn" href="' + (it ? "#i-" + it.id : "#s-farmacos") + '" style="color:inherit;text-decoration:none">' + d.n + (d.p ? ' <span class="pres">' + d.p + "</span>" : "") +
    (it && FAVS.includes(it.id) ? ' <span class="ico-f">★</span>' : "") + (it && NOTES[it.id] ? ' <span class="ico-n">✎</span>' : "") + '<span class="go">›</span></a>' +
    d.L.map(l => '<div class="ln">' + lineHTML(l) + "</div>").join("") + "</div>";
}
let DRUG_TAB = "dosis";
/* 0.21: qué lleva la USVA, según las hojas de dotación (src/data_usva.js) */
const usvaCount = x => x.c == null ? "" : " ×" + x.c;
/* 0.24: la dotación es secundaria. Va en gris al final de la pestaña Dosis, como referencia de la USVA 90 (la 93 lleva otra). */
function usvaBox(f){
  const its = usvaDe(f.id), nota = USVA_NOTA[f.id], st = usvaEstado(f.id), ver = ' <a href="#usva">Dotación de la 90</a>';
  if (st === "mochila") return '<div class="usva si"><b>En la USVA 90</b>, en la mochila' + its.map(x => '<div class="ln">' + esc(x.n) + usvaCount(x) + ' <span class="sub">· ' + esc(x.g) + " · " + esc(x.u) + "</span></div>").join("") + (nota ? '<div class="ln">' + esc(nota) + "</div>" : "") + '<div class="ln">' + ver + "</div></div>";
  if (st === "no") return '<div class="usva no"><b>USVA 90</b>: ' + esc(USVA_NO[f.id]) + ver + "</div>";
  return '<div class="usva si"><b>En la USVA 90</b>, en el ampulario general.' + (nota ? " " + esc(nota) : "") + ver + "</div>";
}
function viewUsva(){
  setHead("Dotación de la USVA 90", true);
  const ubic = USVA.map(x => x.u).filter((v, i, a) => a.indexOf(v) === i);
  const amp = FICHAS.filter(f => usvaEstado(f.id) === "ampulario"), no = FICHAS.filter(f => usvaEstado(f.id) === "no");
  let h = band(0, "Dotación de la USVA 90", USVA.length + " fármacos en la mochila", "") +
    '<div class="card small">' + esc(USVA_FUENTE) + '. Es la de la USVA 90 de Tenerife; la 93 lleva otra. Es una referencia: el chuletario da el tratamiento lo lleves o no. Lo que no va en la mochila está en el ampulario general de la unidad, salvo la ketamina (se coge del hospital) y la tenecteplasa (no se lleva).</div>';
  ubic.forEach(u => {
    const its = USVA.filter(x => x.u === u);
    h += "<h2>" + esc(u) + "<small>" + its.length + "</small></h2><div class=\"list\">" + its.map(x => {
      const inner = "<span>" + esc(x.n) + usvaCount(x) + '<span class="sub">' + esc(x.g) + "</span></span>";
      return x.f && BYID["far-" + x.f] ? '<a class="row" href="#i-far-' + x.f + '">' + inner + '<span class="st">›</span></a>' : '<div class="row">' + inner + "</div>";
    }).join("") + "</div>";
  });
  h += "<h2>En el ampulario general<small>" + amp.length + "</small></h2>" + listHTML(amp.map(f => BYID["far-" + f.id]), i => USVA_NOTA[i.f.id] || "", true);
  h += "<h2>No los lleva la USVA<small>" + no.length + "</small></h2>" + listHTML(no.map(f => BYID["far-" + f.id]), i => USVA_NO[i.f.id], true);
  $("#main").innerHTML = h;
}
/* 0.22: aviso si la dosis (o lo que lleva la mezcla de una perfusión) pasa de lo que hay en las hojas de dotación */
function usvaWarn(f, P, need, mezcla){
  const s = usvaStock(f.id, f.pres, P);
  if (!s || s.tot == null || !(need > s.tot + 1e-9)) return "";
  return '<div class="dw">' + (mezcla ? "La mezcla lleva más de lo que va en la mochila de la 90" : "Más de lo que va en la mochila de la 90") + ": " + out(s.tot) + " " + P[2] +
    " (" + s.rel.map(([x, q]) => x.c + " × " + num(q[3]) + " " + P[2]).join(" + ") + "). Lo que falte, del ampulario general.</div>";
}
function drugBody(it, body){
  const f = it.f;
  let h = "";
  if (f.pres && f.pres.length) h += '<div class="pres-l">' + f.pres.map(p => usvaPres(f.id, p[0]) ? '<span class="pchip usv" title="La lleva la USVA">' + p[0] + ' <b>· USVA</b></span>' : '<span class="pchip">' + p[0] + "</span>").join("") + "</div>";
  const hasCalc = (f.pres || []).some(p => p[1]) || f.perf || f.carga;
  const tabs = [["dosis","Dosis"]].concat(hasCalc ? [["calc","Calcular"]] : []).concat([["ficha","Ficha"]]);
  if (!tabs.some(t => t[0] === DRUG_TAB)) DRUG_TAB = "dosis";
  h += '<div class="seg tabs3" id="dTabs" style="grid-template-columns:repeat(' + tabs.length + ',1fr)">' + tabs.map(t => '<button data-t="' + t[0] + '"' + (t[0] === DRUG_TAB ? ' class="on"' : "") + ">" + t[1] + "</button>").join("") + '</div><div id="dPane"></div>';
  body.innerHTML = h;
  const pane = () => {
    const P = $("#dPane");
    if (DRUG_TAB === "dosis"){
      P.innerHTML = (KG < 40 ? '<div class="banner"><b>Hoja de adulto.</b> Con ' + num(KG) + " kg usa dosificación pediátrica.</div>" : "") +
        f.lines.map(l => '<div class="card kx k' + (DRUG_TYPE_OVERRIDE[dname(l.d)] != null ? DRUG_TYPE_OVERRIDE[dname(l.d)] : DRUGCAT_TYPE[l.cat]) + '"><div class="dn">' + (l.label ? esc(l.label) : (CATS.find(c => c[0] === l.cat) || [, ""])[1]) + (l.d.p ? ' <span class="pres">' + l.d.p + "</span>" : "") + "</div>" +
          (l.label ? '<div class="pres">' + (CATS.find(c => c[0] === l.cat) || [, ""])[1] + "</div>" : "") + l.L.map(x => '<div class="ln">' + lineHTML(x) + "</div>").join("") + "</div>").join("") +
        '<div class="src">Calculado a <b>' + num(KG) + " kg</b>. " + DRUG_SRC + "</div>" + usvaBox(f);
    } else if (DRUG_TAB === "calc") drugCalc(f, P);
    else {
      const fi = f.ficha || {};
      P.innerHTML = FICHA_FIELDS.map(([k, n], i) => '<details class="sec"' + (fi[k] && i < 3 ? " open" : "") + "><summary>" + n + '</summary><div class="bd">' + (fi[k] || '<span class="mx">' + (f.ficha ? "Ninguna de tus fuentes lo cubre." : "Pendiente de redactar desde tus fuentes.") + "</span>") + "</div></details>").join("") +
        (fi.src ? '<div class="src">' + fi.src + "</div>" : "");
    }
  };
  $("#dTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; DRUG_TAB = b.dataset.t; $("#dTabs").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); pane(); });
  pane();
}
function drugCalc(f, P){
  const pres = (f.pres || []).filter(p => p[1]);
  let h = "";
  if (pres.length){
    h += '<h2>Bolo</h2><div class="card"><label class="f">Presentación<select id="bPres">' + pres.map((p, i) => '<option value="' + i + '">' + p[0] + (usvaPres(f.id, p[0]) ? " · USVA" : "") + "</option>").join("") + '</select></label>' +
      '<div class="grid" style="margin-top:10px"><label class="f">Dosis<input id="bDose" type="number" inputmode="decimal" placeholder="—"></label><label class="f">Unidad<select id="bU"></select></label></div><div class="res" id="bRes"></div></div>';
  }
  (f.perf || []).forEach((p, i) => {
    const dl = DU[p.du][0], two = p.pts.length > 1;
    h += '<h2>Perfusión</h2><div class="card" data-perf="' + i + '"><div class="dn" style="font-size:16.5px">' + p.l + '</div>' +
      '<div class="grid" style="margin-top:8px"><label class="f">Fármaco en la mezcla (' + p.u + ')<input class="pAmt" type="number" inputmode="decimal" value="' + p.amt + '"></label><label class="f">Volumen total (mL)<input class="pVol" type="number" inputmode="decimal" value="' + p.vol + '"></label></div>' +
      '<label class="f" style="margin-top:10px">Dosis (' + dl + ')<input class="pDose" type="number" inputmode="decimal" value="' + p.pts[0] + '"></label>' +
      (two ? '<input class="pRange" type="range" min="' + p.pts[0] + '" max="' + p.pts[p.pts.length - 1] + '" step="' + (p.pts[0] < 1 ? 0.01 : p.pts[0] < 10 ? 0.5 : 5) + '" value="' + p.pts[0] + '"><div class="mx">Rango de tu hoja: ' + p.pts.map(num).join(" · ") + " " + dl + ". Puedes escribir cualquier valor.</div>" : "") +
      '<div class="res pRes"></div>' +
      '<label class="f" style="margin-top:12px">Al revés: la bomba va a (mL/h)<input class="pRate" type="number" inputmode="decimal" placeholder="p. ej. 12"></label><div class="res pRes2"></div></div>';
  });
  (f.carga || []).forEach(c => {
    h += '<h2>Carga</h2><div class="card"><div class="dn" style="font-size:16.5px">' + c.l + "</div>" + c.t.map(t => '<div class="ln">' + c.vol + " mL en " + t + ' min → <span class="v">' + out(c.vol*60/t) + " mL/h</span></div>").join("") + "</div>";
  });
  h += '<div class="src">Peso: <b>' + num(KG) + ' kg</b> (cámbialo arriba). Diluciones y rangos de tu hoja. Goteo con equipo normal de 20 gotas/mL.</div>';
  P.innerHTML = h;
  if (pres.length){
    const units = () => { const p = pres[+$("#bPres").value]; const u = p[2]; $("#bU").innerHTML = '<option value="abs">' + u + '</option><option value="kg">' + u + "/kg</option>"; };
    const runB = () => {
      const p = pres[+$("#bPres").value], d = pv($("#bDose")), perKg = $("#bU").value === "kg";
      if (!(d > 0)){ $("#bRes").innerHTML = "Escribe la dosis que quieres poner."; return; }
      const tot = perKg ? d * KG : d, ml = tot / p[1];
      let s = (perKg ? num(d) + " " + p[2] + "/kg × " + num(KG) + " kg = " : "") + '<span class="big">' + out(tot) + " " + p[2] + "</span> → <span class=\"big\">" + out(ml) + " mL</span>";
      if (p[3]){ const n = Math.ceil(tot / p[3] - 1e-9), vial = /vial/i.test(p[0]); s += "<br>Abre " + n + " " + (vial ? (n === 1 ? "vial" : "viales") : (n === 1 ? "ampolla" : "ampollas")) + " de " + num(p[3]) + " " + p[2]; }
      $("#bRes").innerHTML = s + usvaWarn(f, p, tot);
    };
    units(); $("#bPres").addEventListener("change", () => { units(); runB(); });
    ["#bDose","#bU"].forEach(s => { $(s).addEventListener("input", runB); $(s).addEventListener("change", runB); }); runB();
  }
  P.querySelectorAll("[data-perf]").forEach(box => {
    const p = f.perf[+box.dataset.perf], q = s => box.querySelector(s);
    const run = (src) => {
      if (src === "range") q(".pDose").value = q(".pRange").value;
      if (src === "dose" && q(".pRange")) q(".pRange").value = q(".pDose").value;
      const amt = pv(q(".pAmt")), vol = pv(q(".pVol")), dose = pv(q(".pDose"));
      const ui = p.u === "UI", conc = mixConc(amt, p.u, vol);
      if (!(conc > 0 && dose >= 0)){ q(".pRes").innerHTML = "Revisa mezcla y dosis."; return; }
      const ugh = DU[p.du][1](dose, KG), mlh = ugh / conc;
      const need = ui ? out(ugh) + " UI/h" : ugh >= 1000 ? out(ugh/1000) + " mg/h" : out(ugh) + " µg/h";
      q(".pRes").innerHTML = '<span class="big">' + out(mlh) + " mL/h</span><br>Concentración " + (ui ? out(conc) + " UI/mL" : conc >= 1000 ? out(conc/1000) + " mg/mL" : out(conc) + " µg/mL") + " · necesita " + need +
        "<br>Goteo sin bomba ≈ " + out(mlh/3) + " gotas/min" + (mlh > 0 ? " · la mezcla dura " + Math.floor(vol/mlh) + " h " + String(Math.round((vol/mlh % 1)*60)).padStart(2, "0") + " min" : "") +
        usvaWarn(f, [p.l, null, p.u, null], amt, true);
    };
    const runR = () => {
      const amt = pv(q(".pAmt")), vol = pv(q(".pVol")), rate = pv(q(".pRate")), conc = mixConc(amt, p.u, vol);
      if (!(rate > 0)){ q(".pRes2").innerHTML = "Escribe el ritmo y te digo qué dosis lleva con esta mezcla y " + num(KG) + " kg."; return; }
      if (!(conc > 0)){ q(".pRes2").innerHTML = "Revisa la mezcla."; return; }
      q(".pRes2").innerHTML = num(rate) + ' mL/h → <span class="big">' + fmtDose(DU[p.du][2](rate*conc, KG)) + " " + DU[p.du][0] + "</span>";
    };
    q(".pRate").addEventListener("input", runR);
    q(".pAmt").addEventListener("input", () => { run(); runR(); }); q(".pVol").addEventListener("input", () => { run(); runR(); });
    q(".pDose").addEventListener("input", () => run("dose")); if (q(".pRange")) q(".pRange").addEventListener("input", () => run("range"));
    run(); runR();
  });
}

/* ---------- ficha de cualquier ítem ---------- */
function viewItem(id){
  const it = BYID[id]; if (!it) return viewHome();
  RECENT = [id].concat(RECENT.filter(x => x !== id)).slice(0, 12); store.set("recent", RECENT);
  setHead(it.t, true);
  const fav = FAVS.includes(id);
  const sub = it.s === "farmacos" ? TYPENAME[it.cat] : SECNAME[it.s] + " · " + it.groups.map(esc).join(", ");
  let html = '<div class="ihead">' + band(it.cat, esc(it.t), sub, KIND[it.s]) + '<button class="starb' + (fav ? " on" : "") + '" id="favBtn" aria-label="Favorito">' + (fav ? "★" : "☆") + "</button></div>";
  html += '<div id="body"></div><div id="revBox"></div>';
  if (it.ch && it.ch.rel) html += "<h2>Relacionado</h2>" + listHTML(it.ch.rel.map(r => BYID[r]).filter(Boolean), i => SECNAME[i.s], true);
  html += '<h2>Mis anotaciones</h2><textarea class="notes" id="noteTA" placeholder="Escribe aquí lo tuyo: matices del servicio, dudas, casos…">' + esc(NOTES[id] || "") + '</textarea><div class="saved" id="saved"></div>';
  $("#main").innerHTML = html;
  const body = $("#body");
  if (it.k === "drug") drugBody(it, body);
  else if (it.k === "calc"){ if (it.def) renderCalc(it, body); else body.innerHTML = pendHTML(); }
  else if (it.ch && it.ch.tool){ TOOLS[it.ch.tool](body, it.ch); if (it.ch.blocks) body.insertAdjacentHTML("beforeend", chapterHTML(it.ch, it.cat)); }
  else if (it.ch) body.innerHTML = chapterHTML(it.ch, it.cat);
  else body.innerHTML = pendHTML();
  $("#favBtn").addEventListener("click", () => {
    FAVS = FAVS.includes(id) ? FAVS.filter(x => x !== id) : FAVS.concat(id); store.set("favs", FAVS);
    const on = FAVS.includes(id); $("#favBtn").classList.toggle("on", on); $("#favBtn").textContent = on ? "★" : "☆";
  });
  let tmr;
  drawRev(it);
  $("#noteTA").addEventListener("input", e => {
    clearTimeout(tmr);
    tmr = setTimeout(() => {
      const v = e.target.value; if (v.trim()) NOTES[id] = v; else delete NOTES[id];
      store.set("notes", NOTES); $("#saved").textContent = "Guardado en este dispositivo."; IDX = null;
    }, 400);
  });
}
function drawRev(it){
  const box = $("#revBox"), rv = revOf(it); if (!box || !rv) return;
  const r = REV[it.id];
  box.innerHTML = rv === "ok" ? '<div class="revbar ok"><span>✓ Revisado por ti el ' + esDay(r) + '</span><button class="lnk" id="revBtn">Quitar</button></div>'
    : rv === "changed" ? '<div class="revbar ch"><span>Actualizado el ' + esc(it.ch.upd) + ", después de tu revisión del " + esDay(r) + '.</span><button class="pbtn" id="revBtn">Revisado de nuevo</button></div>'
    : '<div class="revbar"><span>¿Lo has comprobado con tus fuentes?</span><button class="pbtn" id="revBtn">Marcar como revisado por mí</button></div>';
  $("#revBtn").addEventListener("click", () => {
    if (rv === "ok") delete REV[it.id]; else REV[it.id] = isoDay(new Date());
    store.set("rev", REV); drawRev(it);
  });
}
function viewReview(){
  setHead("Revisión del contenido", true);
  const all = ITEMS.filter(i => revOf(i)), st = i => revOf(i);
  const ok = all.filter(i => st(i) === "ok"), ch = all.filter(i => st(i) === "changed");
  const order = [1,2,3,4,5,6,7,8,9,10,11,12,13,0];
  const pend = all.filter(i => st(i) === "pend").sort((a, b) => (CODES.includes(b.id) - CODES.includes(a.id)) || (a.k === "cap" ? 0 : 1) - (b.k === "cap" ? 0 : 1) || order.indexOf(a.cat) - order.indexOf(b.cat) || a.t.localeCompare(b.t, "es"));
  const pct = all.length ? Math.round(ok.length*100/all.length) : 0;
  let h = band(0, "Revisión del contenido", ok.length + " de " + all.length + " revisados por ti", "") +
    '<div class="card small"><div class="bar"><i style="width:' + pct + '%"></i></div><p style="margin:8px 0 0">Los capítulos y calculadoras se redactaron con tus fuentes, citadas al pie de cada uno. Cuando compruebes uno, márcalo al final con «Marcar como revisado por mí». Si después se actualiza, vuelve a salir aquí. Primero los tiempo-dependientes.</p></div>';
  if (ch.length) h += "<h2>Actualizados después de tu revisión<small>" + ch.length + "</small></h2>" + listHTML(ch, i => "Actualizado el " + i.ch.upd, true);
  if (pend.length) h += "<h2>Pendientes<small>" + pend.length + "</small></h2>" + listHTML(pend, i => SECNAME[i.s] + (CODES.includes(i.id) ? " · tiempo-dependiente" : ""), true);
  if (ok.length) h += "<h2>Revisados<small>" + ok.length + "</small></h2>" + listHTML(ok, i => "El " + esDay(REV[i.id]), true);
  $("#main").innerHTML = h;
}
function pendHTML(){
  return '<div class="card pendcard"><b>Pendiente de redactar.</b><p class="small" style="margin:6px 0 0">Mientras tanto puedes ir escribiendo tus notas abajo; se quedan guardadas en el móvil y entran en la copia de seguridad.</p></div>';
}
function chapterHTML(ch, cat){
  let blocks = ch.blocks || [];
  if (ch.fromHems) blocks = HEMS.map(s => ({h:s.t, b:s.b}));
  return blocks.map((b, i) => '<details class="sec kx k' + cat + '"' + (i < 3 || ch.fromHems && i === 0 ? " open" : "") + "><summary>" + esc(b.h) + '</summary><div class="bd">' + (b.f ? b.f() : b.b) + "</div></details>").join("") +
    '<div class="src">' + (ch.upd ? "Revisado el " + ch.upd + ". " : "") + (ch.src || "") + "</div>";
}
function viewIndex(){
  setHead("Índice A-Z", true);
  const its = ITEMS.slice().sort((a, b) => a.t.localeCompare(b.t, "es"));
  let html = "", last = "";
  its.forEach(i => {
    const L = norm(i.t[0]).toUpperCase();
    if (L !== last){ if (last) html += "</div>"; html += '<div class="letter">' + L + '</div><div class="list">'; last = L; }
    html += rowHTML(i, SECNAME[i.s], true);
  });
  $("#main").innerHTML = html + (last ? "</div>" : "");
}
function viewFavs(){
  setHead("Favoritos", true);
  const its = FAVS.map(id => BYID[id]).filter(Boolean);
  $("#main").innerHTML = its.length ? listHTML(its, i => SECNAME[i.s], true) : '<div class="empty">Marca con la estrella cualquier capítulo, fármaco o calculadora para tenerlo aquí.</div>';
}
function viewNotes(){
  setHead("Mis notas", true);
  const its = Object.keys(NOTES).map(id => BYID[id]).filter(Boolean);
  $("#main").innerHTML = its.length ? listHTML(its, i => NOTES[i.id].slice(0, 80), true) : '<div class="empty">Aún no tienes notas. Cada capítulo tiene un apartado «Mis anotaciones».</div>';
}

/* ---------- ajustes, tema, letra y copia de seguridad ---------- */
const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
function applyTheme(){
  const t = store.get("theme", "auto");
  const dark = t === "dark" || (t === "auto" && mq && mq.matches);
  document.documentElement.classList.toggle("dark", dark);
  document.querySelectorAll("#themeSeg button").forEach(b => b.classList.toggle("on", b.dataset.t === t));
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = dark ? "#0d1117" : "#f2f4f7";
  const z = store.get("zoom", 1); document.documentElement.style.setProperty("--z", z);
  document.querySelectorAll("#zoomSeg button").forEach(b => b.classList.toggle("on", +b.dataset.z === z));
}
if (mq && mq.addEventListener) mq.addEventListener("change", applyTheme);
let OFF = {ok:false, txt:"Comprobando…"};
function viewSettings(){
  setHead("Ajustes", true);
  const ok = ITEMS.filter(i => i.ok).length, lastBk = store.get("lastBackup", 0);
  $("#main").innerHTML = `
<h2>Tema</h2><div class="seg" id="themeSeg"><button data-t="auto">Auto</button><button data-t="light">Día</button><button data-t="dark">Noche</button></div>
<h2>Tamaño de letra</h2><div class="seg" id="zoomSeg"><button data-z="1">Normal</button><button data-z="1.12">Grande</button><button data-z="1.25">Muy grande</button></div>
<h2>Sin conexión</h2><div class="card"><div class="badge"><span class="dot${OFF.ok ? " ok" : ""}"></span>${OFF.txt}</div>
<p class="small" style="margin:8px 0 0">Para instalarla en el iPhone: abre la dirección en Safari, pulsa Compartir y luego «Añadir a pantalla de inicio». Ábrela una vez con cobertura; después funciona sin conexión. Cuando haya versión nueva te saldrá un aviso para actualizar.</p></div>
<h2>Copia de seguridad</h2><div class="card"><p class="small" style="margin:0 0 8px">Tus notas y favoritos viven en este móvil (Safari y la app de la pantalla de inicio los guardan por separado). ${lastBk ? "Última copia: hace " + Math.floor((Date.now() - lastBk)/864e5) + " días." : "Aún no has hecho ninguna copia."}</p>
<div class="btns"><button class="pbtn" id="expBtn">Exportar copia</button><button class="gbtn" id="impBtn">Importar copia</button></div>
<input type="file" id="impFile" accept="application/json,.json" hidden>
<div id="bkArea"></div></div>
<h2>Sección SUC privada</h2><div class="card"><p class="small" style="margin:0 0 8px">Tus protocolos internos, teléfonos y notas del servicio, en un archivo tuyo que se guarda solo en este dispositivo: no se publica ni pasa por GitHub. ${PRIV ? "<b>Cargada: «" + esc(PRIV.nombre) + "», " + PRIV.temas.length + " temas.</b> Está en el inicio, en el buscador y en la copia de seguridad." : "Ahora no hay ninguna cargada."}</p>
<div class="btns"><button class="pbtn" id="privImp">${PRIV ? "Sustituir" : "Cargar archivo"}</button><button class="gbtn" id="privTpl">Plantilla</button>${PRIV ? '<button class="gbtn" id="privDel">Quitar</button>' : ""}</div>
<input type="file" id="privFile" accept="application/json,.json,.txt" hidden><div id="privArea"></div></div>
<h2>Revisión del contenido</h2><a class="row" href="#revisar"><span>Revisados por ti<span class="sub">${ITEMS.filter(i => revOf(i) === "ok").length} de ${ITEMS.filter(i => revOf(i)).length} capítulos y calculadoras</span></span><span class="st">›</span></a>
<h2>Código de colores</h2><div class="card"><div class="tgrid">${TYPES.map(t => '<div class="ttile" style="min-height:44px">' + numBox(t.n) + "<span>" + t.name + "</span></div>").join("")}</div>
<p class="small" style="margin:10px 0 0">El mismo número y color que tus tarjetas. 12 y 13 son nuevos. <span class="v">Azul</span>: lo que se administra con el peso elegido. <span class="w">Rojo</span>: lo que no se hace o no se lleva. <span style="color:var(--amb);font-weight:700">Ámbar</span>: máximo alcanzado. <sup class="s">*</sup> conocimiento consolidado ausente en los documentos de origen. <sup class="s">†</sup> añadido desde ficha técnica.</p></div>
<h2>Acerca de</h2><div class="card small">Chuletario SVA v${VERSION}. ${ok} de ${ITEMS.length} entradas redactadas. Uso personal. Cada capítulo cita sus fuentes al pie.<br>${COPY}</div>`;
  applyTheme();
  $("#themeSeg").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; store.set("theme", b.dataset.t); applyTheme(); });
  $("#zoomSeg").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; store.set("zoom", +b.dataset.z); applyTheme(); headerH(); });
  $("#expBtn").addEventListener("click", exportBackup);
  $("#impBtn").addEventListener("click", () => {
    $("#bkArea").innerHTML = '<p class="small">Elige el archivo de copia o pega su contenido aquí:</p><textarea class="json" id="impTxt"></textarea><div class="btns"><button class="gbtn" id="impPick">Elegir archivo</button><button class="pbtn" id="impGo">Restaurar</button></div><div class="saved" id="impMsg"></div>';
    $("#impPick").addEventListener("click", () => $("#impFile").click());
    $("#impGo").addEventListener("click", () => importBackup($("#impTxt").value));
  });
  const privMsg = m => { const el = $("#privMsg"); if (el) el.textContent = m; };
  const privLoad = txt => {
    try{ const P = parsePrivate(txt); store.set("suc", JSON.parse(txt)); privMsg("Cargada: " + P.temas.length + " temas. Recargando…"); setTimeout(() => location.reload(), 900); }
    catch(e){ privMsg(e.message); }
  };
  $("#privImp").addEventListener("click", () => {
    $("#privArea").innerHTML = '<p class="small">Elige el archivo o pega su contenido:</p><textarea class="json" id="privTxt"></textarea><div class="btns"><button class="gbtn" id="privPick">Elegir archivo</button><button class="pbtn" id="privGo">Cargar</button></div><div class="saved" id="privMsg"></div>';
    $("#privPick").addEventListener("click", () => $("#privFile").click());
    $("#privGo").addEventListener("click", () => privLoad($("#privTxt").value));
  });
  $("#privFile").addEventListener("change", e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { if (!$("#privMsg")) $("#privImp").click(); privLoad(String(r.result)); }; r.readAsText(f); });
  $("#privTpl").addEventListener("click", () => {
    const txt = JSON.stringify(PRIV_TEMPLATE, null, 1);
    $("#privArea").innerHTML = '<p class="small">Copia la plantilla, rellénala (en Notas, en Drive o pídeselo a Claude con tus protocolos) y cárgala. Cada tema lleva título, grupo, tipo de paciente (0-13), fecha, fuente y bloques con «texto» (líneas con «- » para listas) o «html».</p><textarea class="json" readonly>' + esc(txt) + '</textarea><button class="gbtn" id="tplCopy">Copiar plantilla</button><div class="saved" id="privMsg"></div>';
    $("#tplCopy").addEventListener("click", () => copyText(txt, $("#privMsg")));
  });
  if ($("#privDel")) $("#privDel").addEventListener("click", e => {
    const b = e.currentTarget;
    if (b.dataset.sure){ store.set("suc", null); location.reload(); return; }
    b.dataset.sure = "1"; b.textContent = "Pulsa otra vez para quitarla";
  });
  $("#impFile").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => importBackup(String(r.result)); r.readAsText(f);
  });
}
function copyText(txt, msgEl){
  const done = m => { if (msgEl) msgEl.textContent = m; };
  (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => done("Copiado.")).catch(() => {
    const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
    try{ document.execCommand("copy"); done("Copiado."); }catch(e){ done("Selecciona el texto y cópialo a mano."); } ta.remove();
  });
}
function exportBackup(){
  const data = {app:"chuletario-sva", v:2, fecha:new Date().toISOString(), notas:NOTES, favoritos:FAVS, peso:KG, revisados:REV, suc:store.get("suc", null)};
  const txt = JSON.stringify(data, null, 1);
  try{
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], {type:"application/json"}));
    a.download = "chuletario-copia-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
  }catch(e){}
  store.set("lastBackup", Date.now());
  $("#bkArea").innerHTML = '<p class="small">Si no se ha descargado, copia este texto y guárdalo en una nota o en Drive:</p><textarea class="json" id="expTxt" readonly>' + esc(txt) + '</textarea><button class="gbtn" id="copyBtn">Copiar</button><div class="saved" id="copyMsg"></div>';
  $("#copyBtn").addEventListener("click", () => copyText(txt, $("#copyMsg")));
}
function importBackup(txt){
  const msg = m => { const el = $("#impMsg"); if (el) el.textContent = m; };
  try{
    const d = JSON.parse(txt);
    if (!d || d.app !== "chuletario-sva") return msg("Ese texto no es una copia del Chuletario.");
    const n = Object.keys(d.notas || {}).length;
    NOTES = Object.assign({}, NOTES, d.notas || {}); FAVS = [...new Set(FAVS.concat(d.favoritos || []))];
    store.set("notes", NOTES); store.set("favs", FAVS); IDX = null;
    const nr = Object.keys(d.revisados || {}).length; if (nr){ REV = Object.assign({}, REV, d.revisados); store.set("rev", REV); }
    let extra = "";
    if (d.suc){ try{ parsePrivate(JSON.stringify(d.suc)); store.set("suc", d.suc); extra = " y la sección privada (recargando…)"; setTimeout(() => location.reload(), 1200); }catch(e){ extra = "; la sección privada no se pudo leer"; } }
    msg("Restauradas " + n + " notas, " + (d.favoritos || []).length + " favoritos y " + nr + " revisiones" + extra + ".");
  }catch(e){ msg("No se puede leer: comprueba que has pegado el texto completo."); }
}

/* ---------- calculadoras ---------- */
const pv = el => { const v = parseFloat(String(el.value).replace(",", ".")); return isFinite(v) ? v : NaN; };
function renderCalc(it, host){
  const def = it.def, src = def.src ? '<div class="src">' + def.src + "</div>" : "";
  if (def.html){ host.innerHTML = '<div class="card">' + def.html + "</div>" + src; return; }
  if (def.special){ host.innerHTML = '<div class="card" id="cbox"></div>' + src; SPECIAL[def.special]($("#cbox")); return; }
  let f = "";
  def.f.forEach(x => {
    if (x.t === "grp") f += '<div class="fld"><div class="fl">' + x.l + '</div><div class="opts" data-id="' + x.id + '">' + x.o.map((o, i) => '<button class="opt" data-i="' + i + '">' + o[1] + "</button>").join("") + "</div></div>";
    else if (x.t === "chk") f += '<label class="ck"><input type="checkbox" data-id="' + x.id + '"><span>' + x.l + "</span><em>+" + num(x.p) + "</em></label>";
    else if (x.t === "num") f += '<label class="f" style="margin-bottom:10px">' + x.l + (x.u ? " (" + x.u + ")" : "") + '<input type="number" inputmode="decimal" data-id="' + x.id + '" placeholder="' + (x.ph || "") + '"' + (x.kg ? ' value="' + KG + '"' : "") + "></label>";
    else if (x.t === "sel") f += '<label class="f" style="margin-bottom:10px">' + x.l + '<select data-id="' + x.id + '">' + x.o.map(o => '<option value="' + o[0] + '">' + o[1] + "</option>").join("") + "</select></label>";
  });
  host.innerHTML = '<div class="card">' + f + '<div class="res" id="cres"></div></div>' + src;
  const sel = {}; let lastRes = null;
  const upd = () => {
    const v = {_sum:0};
    def.f.forEach(x => {
      if (x.t === "grp"){ v[x.id] = sel[x.id] == null ? null : x.o[sel[x.id]][0]; if (v[x.id] != null) v._sum += v[x.id]; }
      else if (x.t === "chk"){ const c = host.querySelector('[data-id="' + x.id + '"]').checked; v[x.id] = c; if (c) v._sum += x.p; }
      else if (x.t === "num") v[x.id] = pv(host.querySelector('[data-id="' + x.id + '"]'));
      else if (x.t === "sel") v[x.id] = host.querySelector('[data-id="' + x.id + '"]').value;
    });
    const h = def.run(v); if (h !== lastRes){ lastRes = h; $("#cres").innerHTML = h; }
  };
  host.addEventListener("click", e => {
    const o = e.target.closest(".opt");
    if (o){ const box = o.parentElement, id = box.dataset.id; sel[id] = +o.dataset.i; box.querySelectorAll(".opt").forEach(b => b.classList.toggle("on", b === o)); upd(); }
    const k = e.target.closest("[data-setkg]"); if (k){ setKg(parseFloat(k.dataset.setkg)); }
  });
  host.addEventListener("input", upd); host.addEventListener("change", upd);
  upd();
}
const SPECIAL = {
 pci(box){
  box.innerHTML = '<div class="grid"><label class="f">Sexo<select id="pSex"><option value="H">Hombre</option><option value="M">Mujer</option></select></label><label class="f">Talla (cm)<input id="pTal" type="number" inputmode="decimal" placeholder="175"></label></div><div class="res" id="pRes"></div>';
  const run = () => {
    const t = pv($("#pTal")); if (!(t > 100 && t < 250)){ $("#pRes").innerHTML = "Mete la talla (cm)."; return; }
    const w = ($("#pSex").value === "H" ? 50 : 45.5) + 0.91*(t - 152.4);
    $("#pRes").innerHTML = 'PCI <span class="big">' + out(w) + ' kg</span><br>Vt 6 ml/kg <span class="v">' + Math.round(6*w) + ' ml</span> · 7 ml/kg <span class="v">' + Math.round(7*w) + ' ml</span> · 8 ml/kg <span class="v">' + Math.round(8*w) + ' ml</span><br>VolMin al 100 % ASV ≈ <span class="v">' + out(0.1*w) + " l/min</span>";
  };
  box.addEventListener("input", run); box.addEventListener("change", run); run();
 },
 o2(box){
  const P = store.get("o2", {});
  box.innerHTML = `<label class="f" style="margin-bottom:8px">Fuente<select id="oMode"><option value="t1">Hamilton T1 (VM o VMNI)</option><option value="hf">Alto flujo (HiFlowO2)</option></select></label>
<div class="grid"><label class="f"><span id="oVmLab">VolMin (l/min)</span><input id="oVm" type="number" inputmode="decimal" value="7"></label>
<label class="f" id="oFugaW">VMinFuga (l/min, VMNI)<input id="oFuga" type="number" inputmode="decimal" value="0"></label>
<label class="f">FiO2 (%)<input id="oFi" type="number" inputmode="decimal" value="50"></label>
<label class="f">Botella (l de capacidad)<input id="oCap" type="number" inputmode="decimal" placeholder="p. ej. 5"></label>
<label class="f">Presión actual (bar)<input id="oP" type="number" inputmode="decimal" placeholder="200"></label>
<label class="f">Reserva (bar)<input id="oPr" type="number" inputmode="decimal" placeholder="20"></label>
<label class="f">Trayecto (min)<input id="oTr" type="number" inputmode="decimal" placeholder="30"></label></div><div class="res" id="oRes"></div>`;
  ["oCap","oPr"].forEach(id => { if (P[id]) $("#" + id).value = P[id]; });
  const run = () => {
    store.set("o2", {oCap:$("#oCap").value, oPr:$("#oPr").value});
    const hf = $("#oMode").value === "hf";
    $("#oVmLab").textContent = hf ? "Flujo (l/min)" : "VolMin (l/min)"; $("#oFugaW").style.display = hf ? "none" : "";
    const vm = pv($("#oVm")), fu = hf ? 0 : (pv($("#oFuga")) || 0), fi = pv($("#oFi"));
    if (!(vm >= 0) || !(fi >= 21 && fi <= 100)){ $("#oRes").innerHTML = "Revisa VolMin/flujo y FiO2 (21-100 %)."; return; }
    const c = (hf ? vm : (vm + fu + 3)) * (fi/100 - 0.21) / 0.79;
    let s = 'Consumo ≈ <span class="big">' + out(c) + " l/min</span>";
    const cap = pv($("#oCap")), p = pv($("#oP")), pr = pv($("#oPr")) || 0, tr = pv($("#oTr"));
    if (cap > 0 && p > 0){
      const disp = cap * Math.max(0, p - pr);
      s += '<br>Disponible: <span class="v">' + out(disp) + " l</span>";
      if (c > 0){ const m = disp / c; s += ' · autonomía <span class="v">' + Math.floor(m) + " min</span> (" + Math.floor(m/60) + " h " + String(Math.floor(m % 60)).padStart(2, "0") + ")"; }
      if (tr > 0){ const need = c * tr * 2; s += "<br>Trayecto " + num(tr) + ' min → lleva <span class="v">' + out(need) + " l</span> (el doble): " + (disp >= need ? '<span class="okc">te llega</span>' : '<span class="koc">no te llega</span>'); }
    } else if (tr > 0 && c > 0) s += "<br>Trayecto " + num(tr) + ' min → lleva <span class="v">' + out(c*tr*2) + " l</span> (el doble).";
    $("#oRes").innerHTML = s;
  };
  box.addEventListener("input", run); box.addEventListener("change", run); run();
 },
 perf(box){
  const opts = FICHAS.filter(f => f.perf).flatMap(f => f.perf.map((p, i) => [f.id + ":" + i, f.n + " · " + p.l]));
  box.innerHTML = `<label class="f" style="margin-bottom:10px">Cargar una mezcla de tu hoja<select id="fPre"><option value="">— Manual —</option>${opts.map(o => '<option value="' + o[0] + '">' + o[1] + "</option>").join("")}</select></label>
<div class="grid"><label class="f">Fármaco en la mezcla<input id="fAmt" type="number" inputmode="decimal" placeholder="5"></label>
<label class="f">Unidad<select id="fAmtU"><option value="mg">mg</option><option value="µg">µg</option></select></label>
<label class="f">Volumen total (mL)<input id="fVol" type="number" inputmode="decimal" placeholder="100"></label>
<label class="f">Peso (kg)<input id="fKg" type="number" inputmode="decimal" value="${KG}"></label>
<label class="f">Dosis<input id="fDose" type="number" inputmode="decimal" placeholder="0,1"></label>
<label class="f">Unidad de dosis<select id="fDoseU"><option value="ugkgmin">µg/kg/min</option><option value="ugkgh">µg/kg/h</option><option value="mgkgh">mg/kg/h</option><option value="ugmin">µg/min</option><option value="mgh">mg/h</option></select></label></div>
<div class="res" id="fRes"></div>
<label class="f" style="margin-top:10px">O al revés: ritmo de la bomba (mL/h)<input id="fRate" type="number" inputmode="decimal" placeholder="10"></label><div class="res" id="fRes2"></div>`;
  $("#fPre").addEventListener("change", () => {
    const v = $("#fPre").value; if (!v) return;
    const [fid, i] = v.split(":"), p = FICHAS.find(f => f.id === fid).perf[+i];
    $("#fAmt").value = p.amt; $("#fAmtU").value = p.u; $("#fVol").value = p.vol; $("#fDoseU").value = p.du; $("#fDose").value = p.pts[0]; run();
  });
  const run = () => {
    const amt = pv($("#fAmt")), vol = pv($("#fVol")), kg = pv($("#fKg")), dose = pv($("#fDose")), u = $("#fDoseU").value;
    const conc = (amt > 0 && vol > 0) ? amt * ($("#fAmtU").value === "mg" ? 1000 : 1) / vol : NaN;
    const toUgH = {ugkgmin:d => d*kg*60, ugkgh:d => d*kg, mgkgh:d => d*kg*1000, ugmin:d => d*60, mgh:d => d*1000};
    const fromUgH = {ugkgmin:x => x/(kg*60), ugkgh:x => x/kg, mgkgh:x => x/(kg*1000), ugmin:x => x/60, mgh:x => x/1000};
    const lab = $("#fDoseU").selectedOptions[0].textContent;
    if (!(conc > 0)){ $("#fRes").innerHTML = "Rellena fármaco y volumen de la mezcla, o carga una de tu hoja."; $("#fRes2").innerHTML = ""; return; }
    let s = 'Concentración <span class="v">' + (conc >= 1000 ? out(conc/1000) + " mg/mL" : out(conc) + " µg/mL") + "</span>";
    if (u.includes("kg") && !(kg > 0)){ $("#fRes").innerHTML = s + "<br>Falta el peso."; $("#fRes2").innerHTML = ""; return; }
    if (dose > 0){ const mlh = toUgH[u](dose)/conc; s += "<br>" + num(dose) + " " + lab + ' → <span class="big">' + out(mlh) + " mL/h</span><br>Goteo sin bomba ≈ " + out(mlh/3) + " gotas/min · la mezcla dura " + Math.floor(vol/mlh) + " h " + String(Math.round((vol/mlh % 1)*60)).padStart(2, "0") + " min"; }
    $("#fRes").innerHTML = s;
    const rate = pv($("#fRate"));
    $("#fRes2").innerHTML = rate > 0 ? num(rate) + ' mL/h → <span class="big">' + out(fromUgH[u](rate*conc)) + " " + lab + "</span>" : "";
  };
  box.addEventListener("input", run); box.addEventListener("change", run); run();
 },
 burns(box){
  const R = [["Cabeza y cuello",9],["Tronco anterior",18],["Tronco posterior",18],["Brazo derecho",9],["Brazo izquierdo",9],["Pierna derecha",18],["Pierna izquierda",18],["Periné",1]];
  box.innerHTML = '<div class="fl">Regla de los nueves (adulto)</div>' + R.map((r, i) => '<label class="ck"><input type="checkbox" data-r="' + i + '"><span>' + r[0] + "</span><em>" + r[1] + " %</em></label>").join("") +
   `<div class="grid" style="margin-top:10px"><label class="f">O mete el % directamente<input id="bPct" type="number" inputmode="decimal" placeholder="—"></label>
<label class="f">Peso (kg)<input id="bKg" type="number" inputmode="decimal" value="${KG}"></label></div>
<label class="f" style="margin-top:10px">Paciente<select id="bT"><option value="2">Adulto, quemadura térmica (2 mL/kg/%)</option><option value="3">Niño (3 mL/kg/%)</option><option value="4">Lesión eléctrica (4 mL/kg/%)</option></select></label><div class="res" id="bRes"></div>`;
  const run = () => {
    const sum = [...box.querySelectorAll("[data-r]")].reduce((a, c) => a + (c.checked ? R[+c.dataset.r][1] : 0), 0);
    const man = pv($("#bPct")), pct = man > 0 ? man : sum, kg = pv($("#bKg")), k = +$("#bT").value;
    if (!(pct > 0 && kg > 0)){ $("#bRes").innerHTML = "Marca zonas o mete el % y el peso."; return; }
    const tot = k * kg * pct;
    const diu = k === 3 ? "1 mL/kg/h (niño de hasta 30 kg)" : k === 4 ? "1-1,5 mL/kg/h hasta que aclare la orina" : "0,5 mL/kg/h";
    $("#bRes").innerHTML = "SCQ " + '<span class="big">' + num(pct) + " %</span><br>24 h: " + '<span class="v">' + out(tot) + " mL</span> de cristaloide<br>Primeras 8 h: " + '<span class="v">' + out(tot/2) + " mL → " + out(tot/16) + " mL/h</span><br>Siguientes 16 h: " + '<span class="v">' + out(tot/32) + " mL/h</span><br>Diuresis objetivo: " + diu +
     '<br><span class="small">Cuenta solo 2.º grado profundo y 3.º. Las 8 h corren desde la quemadura, no desde tu llegada. En niños la cabeza pesa más: la regla de los nueves es aproximada (la palma del paciente ≈ 1 %).</span>';
  };
  box.addEventListener("input", run); box.addEventListener("change", run); run();
 },
 eg(box){
  box.innerHTML = '<label class="f">Fecha de la última regla<input id="egF" type="date"></label><div class="res" id="egRes"></div>';
  const run = () => {
    const v = $("#egF").value; if (!v){ $("#egRes").innerHTML = "Mete la FUR."; return; }
    const fur = new Date(v + "T12:00:00"), now = new Date(); now.setHours(12, 0, 0, 0);
    const days = Math.round((now - fur) / 864e5); if (days < 0){ $("#egRes").innerHTML = "La FUR no puede ser futura."; return; }
    const fpp = new Date(fur.getTime() + 280*864e5);
    $("#egRes").innerHTML = 'EG <span class="big">' + Math.floor(days/7) + " + " + (days % 7) + "</span> semanas<br>FPP " + '<span class="v">' + fpp.toLocaleDateString("es-ES") + "</span>";
  };
  box.addEventListener("input", run); box.addEventListener("change", run); run();
 }
};

/* ---------- herramientas dentro de capítulos ---------- */
const TOOLS = {
 isbar(body, ch){
  const F = [["i","I · Identificación","Quién eres, a quién entregas, paciente (sexo, edad), unidad"],["s","S · Situación","Motivo de la asistencia y estado actual en una frase"],["b","B · Antecedentes","Antecedentes, alergias, tratamiento, anticoagulación, situación basal"],["a","A · Evaluación","ABCDE, constantes, ECG, escalas, lo que has hecho y cómo ha respondido"],["r","R · Recomendación","Qué necesita ahora, qué queda pendiente, riesgos"]];
  const P = store.get("isbar", {});
  body.innerHTML = '<div class="card">' + F.map(([k, l, ph]) => '<label class="f" style="margin-bottom:10px"><b style="color:var(--tx)">' + l + '</b><textarea class="notes" style="min-height:70px" data-k="' + k + '" placeholder="' + ph + '">' + esc(P[k] || "") + "</textarea></label>").join("") +
    '<div class="btns"><button class="pbtn" id="isCopy">Copiar texto</button><button class="gbtn" id="isClear">Vaciar</button></div><div class="saved" id="isMsg"></div></div><div class="src">Sin datos identificativos: se guarda solo en este móvil hasta que lo vacíes. ' + ch.src + "</div>";
  const save = () => { const o = {}; body.querySelectorAll("[data-k]").forEach(t => o[t.dataset.k] = t.value); store.set("isbar", o); return o; };
  body.addEventListener("input", save);
  $("#isCopy").addEventListener("click", () => { const o = save(); copyText(F.map(([k, l]) => l + ": " + (o[k] || "").trim()).join("\n"), $("#isMsg")); });
  $("#isClear").addEventListener("click", () => { body.querySelectorAll("[data-k]").forEach(t => t.value = ""); save(); $("#isMsg").textContent = "Vaciado."; });
 }
};

/* ---------- modo PCR ---------- */
let PCR = store.get("pcr", null), pcrTimer = null, wakeLock = null, audioCtx = null, metroTimer = null;
const fmtT = ms => { const s = Math.max(0, Math.floor(ms/1000)); return String(Math.floor(s/60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); };
const clock = t => new Date(t).toLocaleTimeString("es-ES", {hour:"2-digit", minute:"2-digit", second:"2-digit"});
function savePcr(){ store.set("pcr", PCR); }
function beep(f, d){ try{ if (!audioCtx) return; const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = f; o.connect(g); g.connect(audioCtx.destination); g.gain.value = 0.15; o.start(); o.stop(audioCtx.currentTime + d); }catch(e){} }
async function keepAwake(on){
  try{
    if (on && "wakeLock" in navigator && !wakeLock){ wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; }); }
    if (!on && wakeLock){ await wakeLock.release(); wakeLock = null; }
  }catch(e){}
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && PCR && PCR.on && hashNow() === "pcr") keepAwake(true); });
function stopPcrTick(){ if (pcrTimer){ clearInterval(pcrTimer); pcrTimer = null; } if (metroTimer){ clearInterval(metroTimer); metroTimer = null; } }
function pcrLog(txt){ PCR.log.push({t:Date.now(), txt}); savePcr(); drawPcr(); }
function viewPcr(){
  setHead("Modo PCR", true);
  if (!PCR || !PCR.on){
    $("#main").innerHTML = band(1, "Modo PCR", "cronómetro · ciclos de 2 min · adrenalina · registro", "") +
      '<button class="pbtn" id="pcrJoin" style="min-height:64px;font-size:19px">Llego a una PCR en curso<span class="bsub">Ya hay RCP básica o DEA</span></button>' +
      '<button class="gbtn" id="pcrStart" style="min-height:58px;font-size:18px">Empezar la RCP ahora</button>' +
      '<div id="joinBox"></div>' +
      '<div class="card small" style="margin-top:10px">La pantalla se queda encendida mientras está abierto. El registro se guarda solo en este móvil; lo puedes copiar o pasar a la ISBAR. Pautas de tu hoja: adrenalina 1 mg c/3-5 min (no desfibrilable: cuanto antes; desfibrilable: tras la 3.ª descarga); amiodarona 300 mg tras la 3.ª descarga y 150 mg tras la 5.ª.</div>' +
      (PCR && PCR.log && PCR.log.length ? '<button class="gbtn" id="pcrLast">Ver el registro anterior</button>' : "");
    const audio = () => { try{ audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); }catch(e){} };
    $("#pcrStart").addEventListener("click", () => { audio(); PCR = pcrNew(Date.now()); savePcr(); keepAwake(true); viewPcr(); });
    $("#pcrJoin").addEventListener("click", () => {
      audio();
      $("#joinBox").innerHTML = `<div class="card" id="joinCard">
<div class="fl">¿Cuánto lleva la RCP? (min)</div><div class="qk" id="jMinQ">${[5,10,15,20,30].map(m => '<button data-m="' + m + '">' + m + "</button>").join("")}</div>
<input id="jMin" type="number" inputmode="numeric" placeholder="minutos aproximados" class="pcrin">
<div class="fl" style="margin-top:12px">Descargas del DEA antes de llegar</div><div class="stp"><button data-d="-1" data-s="jDea">−</button><b id="jDea">0</b><button data-d="1" data-s="jDea">+</button></div>
<div class="fl" style="margin-top:12px">Último análisis del DEA</div><div class="seg" id="jRit"><button data-r="d">Descarga recomendada</button><button data-r="nd">No recomendada</button><button data-r="" class="on">No lo sé</button></div>
<div class="fl" style="margin-top:12px">Adrenalina ya puesta (mg)</div><div class="stp"><button data-d="-1" data-s="jAdr">−</button><b id="jAdr">0</b><button data-d="1" data-s="jAdr">+</button></div>
<div id="jAdrMinBox" hidden><input id="jAdrMin" type="number" inputmode="numeric" placeholder="la última, hace ¿cuántos min?" class="pcrin" style="margin-top:8px"></div>
<button class="pbtn" id="jGo" style="margin-top:14px;min-height:58px">Asumir la PCR</button></div>`;
      $("#joinBox").scrollIntoView({block:"start"});
      $("#jMinQ").addEventListener("click", e => { const b = e.target.closest("button"); if (b) $("#jMin").value = b.dataset.m; });
      $("#joinCard").querySelectorAll(".stp button").forEach(b => b.addEventListener("click", () => {
        const el = $("#" + b.dataset.s); el.textContent = Math.max(0, +el.textContent + (+b.dataset.d));
        $("#jAdrMinBox").hidden = +$("#jAdr").textContent === 0;
      }));
      $("#jRit").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $("#jRit").querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); });
      $("#jGo").addEventListener("click", () => {
        const r = $("#jRit .on");
        PCR = pcrJoin({min: pv($("#jMin")) || 0, dea: +$("#jDea").textContent, ritmo: r ? r.dataset.r : "", adrN: +$("#jAdr").textContent, adrMin: $("#jAdrMin").value}, Date.now());
        savePcr(); keepAwake(true); viewPcr(); window.scrollTo(0, 0);
      });
    });
    const last = $("#pcrLast"); if (last) last.addEventListener("click", () => { $("#main").insertAdjacentHTML("beforeend", '<h2>Registro anterior</h2><div class="card"><pre class="logpre">' + esc(pcrText()) + "</pre></div>"); last.remove(); });
    return;
  }
  PCR.etco2 = PCR.etco2 || []; PCR.ht = PCR.ht || {};
  keepAwake(true);
  $("#main").innerHTML = `<div class="pcrtop"><div class="clock" id="cTot"><b>00:00</b><span>${PCR.arr ? "RCP desde el inicio (SVB)" : "Desde el inicio"}</span></div><div class="clock" id="cCyc"><b>02:00</b><span>Ciclo de 2 min</span><div class="bar"><i id="cBar"></i></div></div></div>
<div class="clock wide" id="cAdr"><b>—</b><span id="cAdrS">Sin adrenalina todavía</span></div>
<div class="card now" id="pcrNow"></div>
<div class="pbtns">
 <button data-a="adr" class="k1 kfill">Adrenalina 1 mg</button>
 <button data-a="shock" class="k2 kfill">Descarga</button>
 <button data-a="amio">Amiodarona</button>
 <button data-a="cyc">Nuevo ciclo</button>
</div>
<div class="rit"><button data-a="fv">FV/TVSP</button><button data-a="aesp">AESP</button><button data-a="asis">Asistolia</button></div>
<div class="pbtns">
 <button data-a="air" id="bAir">Vía aérea avanzada</button>
 <button data-a="io" id="bIv">Acceso IV/IO</button>
 <button data-a="rce" class="k7 kfill">RCE</button>
 <button data-a="metro" id="metroBtn">Metrónomo 110</button>
</div>
<div class="grid" style="margin-top:10px;grid-template-columns:1fr auto"><input id="etIn" class="pcrin" type="number" inputmode="numeric" placeholder="ETCO2 (mmHg)"><button class="gbtn" id="etBtn" style="margin:0">Anotar ETCO2</button></div>
<div class="small" id="etLast" style="margin:4px 2px 0"></div>
<h2>H y T <small id="htSum"></small></h2><div class="htgrid" id="htGrid"></div><div id="htLinks"></div>
<div class="grid" style="margin-top:10px;grid-template-columns:1fr auto"><input id="pcrNote" class="pcrin" placeholder="Nota libre (causa, fármaco, decisión…)"><button class="gbtn" id="pcrNoteBtn" style="margin:0">Anotar</button></div>
<h2>Registro <small id="pcrSum"></small></h2><div class="list" id="pcrLog"></div>
<div class="btns" style="margin-top:10px"><button class="pbtn" id="pcrIsbar">Pasar a la ISBAR</button><button class="gbtn" id="pcrCopy">Copiar registro</button></div>
<button class="gbtn" id="pcrEnd">Terminar</button><div class="saved" id="pcrMsg"></div>`;
  $("#main").querySelectorAll(".pbtns, .rit").forEach(box => box.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return; const a = b.dataset.a;
    try{ audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === "suspended") audioCtx.resume(); }catch(er){}
    if (a === "adr"){ PCR.nAdr++; PCR.adr = Date.now(); pcrLog("Adrenalina 1 mg IV/IO (" + PCR.nAdr + ".ª)"); }
    else if (a === "shock"){ PCR.shocks++; PCR.cyc = Date.now(); pcrLog("Descarga " + PCR.shocks + (PCR.shocks === 3 ? " · toca adrenalina y amiodarona 300 mg" : PCR.shocks === 5 ? " · toca amiodarona 150 mg" : "")); }
    else if (a === "amio"){ PCR.nAmio++; pcrLog("Amiodarona " + (PCR.nAmio === 1 ? "300" : "150") + " mg IV/IO"); }
    else if (a === "cyc"){ PCR.cyc = Date.now(); pcrLog("Nuevo ciclo: análisis del ritmo"); }
    else if (RITMOS[a]){ PCR.ritmo = RITMOS[a][1]; PCR.rk = a; if (!PCR.first) PCR.first = PCR.ritmo; pcrLog("Ritmo: " + RITMOS[a][0] + (PCR.ritmo === "d" ? " (desfibrilable)" : " (no desfibrilable)")); }
    else if (a === "air"){ PCR.air = true; pcrLog("Vía aérea avanzada"); }
    else if (a === "io"){ PCR.iv = true; pcrLog("Acceso vascular IV/IO"); }
    else if (a === "rce"){ PCR.rce = Date.now(); pcrLog("RCE"); }
    else if (a === "metro"){ PCR.metro = !PCR.metro; savePcr(); startMetro(); drawPcr(); }
  }));
  $("#etBtn").addEventListener("click", () => { const v = pv($("#etIn")); if (v >= 0 && v < 200){ PCR.etco2.push({t:Date.now(), v}); pcrLog("ETCO2 " + num(v) + " mmHg"); $("#etIn").value = ""; } });
  $("#etIn").addEventListener("keydown", e => { if (e.key === "Enter") $("#etBtn").click(); });
  $("#htGrid").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return; const h = HT.find(x => x[0] === b.dataset.h);
    const nx = HT_NEXT[PCR.ht[h[0]]]; if (nx) PCR.ht[h[0]] = nx; else delete PCR.ht[h[0]];
    pcrLog("H y T · " + h[1] + ": " + (nx === "no" ? "descartada" : nx === "si" ? "sospecha" : "sin valorar"));
  });
  $("#pcrNoteBtn").addEventListener("click", () => { const v = $("#pcrNote").value.trim(); if (v){ pcrLog(v); $("#pcrNote").value = ""; } });
  $("#pcrCopy").addEventListener("click", () => copyText(pcrText(), $("#pcrMsg")));
  $("#pcrIsbar").addEventListener("click", () => {
    const S = pcrSummary(PCR, Date.now(), t => clock(t).slice(0, 5)), I = store.get("isbar", {}) || {};
    I.s = (I.s && I.s.trim() ? I.s.trim() + "\n" : "") + S.s; I.a = (I.a && I.a.trim() ? I.a.trim() + "\n" : "") + S.a;
    store.set("isbar", I); go("i-pat-transferencia-isbar");
  });
  $("#pcrEnd").addEventListener("click", () => {
    const b = $("#pcrEnd");
    if (b.dataset.sure){ pcrLog("Fin del registro"); PCR.on = false; savePcr(); keepAwake(false); stopPcrTick(); viewPcr(); }
    else { b.dataset.sure = "1"; b.textContent = "Toca otra vez para terminar"; setTimeout(() => { if (b.isConnected){ delete b.dataset.sure; b.textContent = "Terminar"; } }, 4000); }
  });
  stopPcrTick(); pcrTimer = setInterval(tickPcr, 250); startMetro(); drawPcr(); tickPcr();
}
let lastAlert = 0;
function tickPcr(){
  if (!PCR || !PCR.on || !$("#cTot")) return;
  const now = Date.now();
  $("#cTot b").textContent = fmtT(now - PCR.t0);
  const left = 120000 - (now - PCR.cyc);
  $("#cCyc b").textContent = left >= 0 ? fmtT(left) : "+" + fmtT(-left);
  $("#cBar").style.width = Math.min(100, (now - PCR.cyc)/1200) + "%";
  $("#cCyc").classList.toggle("alarm", left <= 0);
  if (left <= 0 && now - lastAlert > 5000){ lastAlert = now; beep(880, 0.25); try{ navigator.vibrate && navigator.vibrate(300); }catch(e){} }
  const nx = pcrNext(PCR, now), nh = nx.length ? "<b>Ahora toca</b><ul>" + nx.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "<b>Ahora toca</b><p>RCP de calidad y siguiente análisis al acabar el ciclo.</p>";
  if ($("#pcrNow").dataset.h !== nh){ $("#pcrNow").innerHTML = nh; $("#pcrNow").dataset.h = nh; }
  if (PCR.adr){
    const s = now - PCR.adr; $("#cAdr b").textContent = fmtT(s);
    $("#cAdrS").textContent = "Desde la última adrenalina (" + PCR.nAdr + ")" + (s >= 300000 ? " · pasan de 5 min" : s >= 180000 ? " · ya toca (3-5 min)" : "");
    $("#cAdr").classList.toggle("warn", s >= 180000 && s < 300000); $("#cAdr").classList.toggle("alarm", s >= 300000);
  }
}
function startMetro(){
  if (metroTimer){ clearInterval(metroTimer); metroTimer = null; }
  const b = $("#metroBtn"); if (b) b.classList.toggle("on", !!(PCR && PCR.metro));
  if (PCR && PCR.on && PCR.metro) metroTimer = setInterval(() => beep(1200, 0.03), 60000/110);
}
function drawPcr(){
  if (!$("#pcrLog")) return;
  $("#pcrLog").innerHTML = PCR.log.slice().reverse().map(e => '<div class="row"><span><b>' + clock(e.t) + '</b> <span class="mx">+' + fmtT(e.t - PCR.t0) + "</span><span class=\"sub\" style=\"color:var(--tx);font-size:16px\">" + esc(e.txt) + "</span></span></div>").join("");
  $("#pcrSum").textContent = "adrenalina " + PCR.nAdr + " · descargas " + PCR.shocks + " · amiodarona " + PCR.nAmio;
  if ($("#htGrid")){
    $("#htGrid").innerHTML = HT.map(h => { const s = PCR.ht[h[0]]; return '<button data-h="' + h[0] + '" class="' + (s || "") + '">' + h[1] + "<em>" + (s === "no" ? "descartada" : s === "si" ? "sospecha" : "sin valorar") + "</em></button>"; }).join("");
    const sus = HT.filter(h => PCR.ht[h[0]] === "si");
    $("#htLinks").innerHTML = sus.length ? '<div class="small" style="margin:8px 2px 4px">Para lo que sospechas:</div>' + listHTML(sus.flatMap(h => h[2]).map(id => BYID[id]).filter(Boolean), i => SECNAME[i.s], true) : "";
    const n = HT.filter(h => PCR.ht[h[0]]).length; $("#htSum").textContent = n + " de " + HT.length + " valoradas";
    const e = PCR.etco2; $("#etLast").textContent = e.length ? "ETCO2: " + e.slice(-4).map(x => num(x.v) + " (" + clock(x.t).slice(0, 5) + ")").join(" → ") + " mmHg" : "";
    $("#bAir").classList.toggle("on", !!PCR.air); $("#bIv").classList.toggle("on", !!PCR.iv);
    $("#main").querySelectorAll(".rit button").forEach(b => b.classList.toggle("on", b.dataset.a === PCR.rk));
  }
}
function pcrText(){
  if (!PCR) return "";
  PCR.etco2 = PCR.etco2 || []; PCR.ht = PCR.ht || {};
  const S = pcrSummary(PCR, Date.now(), t => clock(t).slice(0, 5));
  return PCR.log.map(e => clock(e.t).slice(0, 5) + " (+" + fmtT(e.t - PCR.t0) + ") " + e.txt).join("\n") + "\n\nResumen: " + S.s + "\n" + S.a;
}

/* ---------- búsqueda ---------- */
let IDX = null;
function itemText(it){
  let t = it.t + " " + it.groups.join(" ") + " " + SECNAME[it.s] + " " + (TYPENAME[it.cat] || "") + " " + (ALIAS[it.id] || "");
  if (it.k === "drug") t += " " + (it.f.alias || "") + " " + usvaDe(it.f.id).map(x => x.n + " " + x.g).join(" ") + " " + (it.f.pres || []).map(p => p[0]).join(" ") + " " + it.f.lines.map(l => (l.label || "") + " " + l.L.map(lineHTML).join(" ")).join(" ");
  if (it.def) t += " " + (it.def.src || "") + " " + (it.def.html || "") + " " + (it.def.f || []).map(x => x.l).join(" ");
  if (it.ch){ const bl = it.ch.fromHems ? HEMS.map(s => s.t + " " + s.b) : (it.ch.blocks || []).map(b => b.h + " " + (b.f ? b.f() : b.b)); t += " " + bl.join(" "); }
  return t;
}
const wordStart = (txt, w) => txt.startsWith(w) || txt.includes(" " + w);
function doSearch(){
  const raw = $("#q").value.trim(), q = norm(raw).replace(/[^a-z0-9 ]+/g, " ");
  $("#qx").style.display = raw ? "block" : "none";
  if (!raw){ render(true); return; }
  if (!IDX) IDX = ITEMS.map(it => ({it, txt:" " + norm(strip(itemText(it))).replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " "), tt:" " + norm(it.t).replace(/[^a-z0-9 ]+/g, " ")}));
  const terms = q.split(/\s+/).filter(Boolean);
  const alts = terms.map(t => [t].concat(SYN[t] ? SYN[t].split(" ") : []));
  const score = e => {
    let s = 0;
    for (const a of alts){
      const nt = " " + norm(NOTES[e.it.id] || "");
      if (a.some(w => wordStart(e.tt, w))) s += 3; else if (a.some(w => wordStart(e.txt, w) || wordStart(nt, w))) s += 1; else return -1;
    }
    return s + (e.it.ok ? 0.5 : 0) + (e.it.k === "drug" ? 0.2 : 0);
  };
  const res = IDX.map(e => [e, score(e)]).filter(x => x[1] >= 0).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  setHead("Buscar", true);
  $("#main").innerHTML = res.length ? listHTML(res.slice(0, 80).map(e => e.it), i => SECNAME[i.s] + (i.s === "farmacos" ? "" : " · " + i.groups[0]), true) : '<div class="empty">Nada para «' + esc(raw) + "». Prueba con otra palabra o un nombre comercial.</div>";
}
$("#q").addEventListener("input", doSearch);
$("#qx").addEventListener("click", () => { $("#q").value = ""; doSearch(); $("#q").focus(); });

/* ---------- peso ---------- */
let KG_NEW = false;
function paintKg(){
  const b = $("#kgBtn"), old = kgStale(store.get("kgts", 0), Date.now());
  b.textContent = (old ? "¿" : "") + num(KG) + " kg" + (old ? "?" : "");
  b.classList.toggle("stale", old);
  b.title = old ? "Hace más de " + KG_STALE_H + " h que no cambias el peso: compruébalo" : "Peso del paciente";
}
function newPatient(){
  store.set("isbar", {});
  if (PCR && !PCR.on) { PCR = null; savePcr(); }
}
function setKg(k){
  KG = Math.min(250, Math.max(1, Math.round(k*10)/10)); store.set("kg", KG); store.set("kgts", Date.now());
  if (KG_NEW){ newPatient(); KG_NEW = false; }
  paintKg(); IDX = null;
  if ($("#q").value.trim()) doSearch(); else render(true);
}
function openKg(isNew){
  KG_NEW = !!isNew;
  $("#kgTitle").textContent = isNew ? "Nuevo paciente" : "Peso del paciente";
  $("#kgNote").innerHTML = isNew ? "Pon su peso. Se vacían la ISBAR y el registro de la PCR anterior" + (PCR && PCR.on ? ' <span class="w">(hay una PCR en curso: no se toca)</span>' : "") + "; tus notas no." : "";
  $("#kgIn").value = KG; $("#kgModal").classList.add("on"); setTimeout(() => $("#kgIn").select(), 50);
}
$("#kgBtn").addEventListener("click", () => openKg(false));
$("#kgAge").addEventListener("click", () => { $("#kgModal").classList.remove("on"); go("i-calc-peso-estimado-por-edad"); });
$("#kgQuick").innerHTML = [50,60,70,80,90,100,110,120].map(k => '<button data-k="' + k + '">' + k + "</button>").join("");
$("#kgQuick").addEventListener("click", e => { const b = e.target.closest("button"); if (b){ setKg(+b.dataset.k); $("#kgModal").classList.remove("on"); } });
document.querySelectorAll(".step").forEach(b => b.addEventListener("click", () => { const v = parseFloat($("#kgIn").value) || KG; $("#kgIn").value = Math.max(1, v + (+b.dataset.d)); }));
$("#kgOk").addEventListener("click", () => { const v = parseFloat(String($("#kgIn").value).replace(",", ".")); if (v > 0) setKg(v); $("#kgModal").classList.remove("on"); });
$("#kgIn").addEventListener("keydown", e => { if (e.key === "Enter") $("#kgOk").click(); });
$("#kgCancel").addEventListener("click", () => { KG_NEW = false; $("#kgModal").classList.remove("on"); });
setInterval(paintKg, 60000);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") paintKg(); });
document.querySelectorAll(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) m.classList.remove("on"); }));

/* ---------- sin conexión y aviso de versión nueva ---------- */
(function registerSW(){
  const set = (ok, txt) => { OFF = {ok, txt}; if (hashNow() === "ajustes" && !$("#q").value) render(true); };
  try{
    if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)){ set(false, "Sin modo offline aquí (vista previa)."); return; }
    let reloading = false; const hadCtrl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadCtrl && !reloading){ reloading = true; location.reload(); } });
    navigator.serviceWorker.register("sw.js").then(reg => {
      const offer = w => {
        if (!w || !navigator.serviceWorker.controller || document.querySelector(".updbar")) return;
        const el = document.createElement("div"); el.className = "updbar";
        el.innerHTML = '<span>Hay una versión nueva del Chuletario.</span><button>Actualizar</button>';
        el.querySelector("button").addEventListener("click", () => w.postMessage("skip"));
        document.body.appendChild(el);
      };
      if (reg.waiting) offer(reg.waiting);
      reg.addEventListener("updatefound", () => { const w = reg.installing; w && w.addEventListener("statechange", () => { if (w.state === "installed") offer(w); }); });
      const check = () => reg.update().catch(() => {});
      setInterval(check, 30*60000);
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
      return navigator.serviceWorker.ready;
    }).then(() => set(true, "Lista para usar sin conexión.")).catch(() => set(false, "Sin modo offline aquí (vista previa)."));
  }catch(e){ set(false, "Sin modo offline aquí (vista previa)."); }
})();

/* ---------- arranque ---------- */
function headerH(){ document.documentElement.style.setProperty("--hh", $("#hdr").offsetHeight + "px"); }
applyTheme();
paintKg();
render(); window.addEventListener("resize", headerH);
