/* ---------- render de líneas por peso ---------- */
function lineHTML(l){
  if (l.t === "fix") return l.s;
  if (l.t === "kg"){
    const d0 = l.d[0], d1 = l.d.length > 1 ? l.d[1] : l.d[0];
    let lo = d0*KG, hi = d1*KG, hit = false;
    if (l.cap != null){ if (hi > l.cap){ hi = l.cap; hit = true; } if (lo > l.cap){ lo = l.cap; } }
    const [a, b, u] = dispQty(lo, hi, l.u, l.mg);
    let capTxt = "";
    if (l.cap != null){
      const [c] = dispQty(l.cap, l.cap, l.u);
      const cu = (l.u === "mg" && l.cap >= 1000) ? "g" : l.u;
      capTxt = ` <span class="mx${hit ? " hit" : ""}">(${l.capTxt || "máx " + num(c) + " " + cu})</span>`;
    }
    let s = (l.pre ? "<b>" + l.pre + "</b> " : "") + rng(d0, l.d[1]) + " " + l.u + "/kg → <span class=\"v\">" + rngO(a, b) + " " + u + "</span>" + capTxt;
    if (l.conc) s += " = <span class=\"v\">" + rngO(lo/l.conc, hi/l.conc) + " mL</span>" + (l.vn ? " " + l.vn : "");
    if (l.alt) s += " (<span class=\"v\">" + rngO(lo/l.alt.conc, hi/l.alt.conc) + " mL</span> " + l.alt.n + ")";
    if (l.amp){ const na = Math.ceil(lo/l.amp - 1e-9), nb = Math.ceil(hi/l.amp - 1e-9); s += " · " + rng(na, nb) + " " + (l.aw || "amp"); }
    if (l.post) s += " " + l.post;
    return s + ".";
  }
  if (l.t === "kgh"){
    const d0 = l.d[0], d1 = l.d[1];
    return (l.pre ? "<b>" + l.pre + "</b> " : "") + rng(d0, d1) + " " + l.u + "/kg/h → <span class=\"v\">" + rngO(d0*KG/l.conc, d1*KG/l.conc) + " mL/h</span>.";
  }
  if (l.t === "kgmin"){
    return l.pts.map(p => num(p) + " µg/kg/min → <span class=\"v\">" + out(p*KG*60/l.conc) + " mL/h</span>").join(" · ") + ".";
  }
  if (l.t === "tnk"){
    const B = [[0,60,30],[60,70,35],[70,80,40],[80,90,45],[90,1e9,50]];
    const cur = B.find(b => KG >= b[0] && KG < b[1]);
    let s = num(KG) + " kg → <span class=\"v\">" + cur[2] + " mg = " + (cur[2]/5) + " mL</span>.";
    s += "<table><tr><th>Peso" + T + "</th><th>Dosis</th><th>Volumen</th></tr>" + B.map(b => {
      const lab = b[0] === 0 ? "<60 kg" : (b[1] > 1e8 ? "≥90 kg" : b[0] + "-" + (b[1]-1) + " kg");
      return "<tr" + (b === cur ? " class=\"act\"" : "") + "><td>" + lab + "</td><td>" + b[2] + " mg</td><td>" + (b[2]/5) + " mL</td></tr>";
    }).join("") + "</table>";
    return s;
  }
  return "";
}
