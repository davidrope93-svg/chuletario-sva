/* ---------- formato numérico (coma decimal, sin ceros finales) ---------- */
function rd(n){ const a = Math.abs(n); const d = a >= 100 ? 0 : (a >= 10 ? 1 : 2); const f = Math.pow(10, d); return Math.round(n*f)/f; }
function num(n){
  n = rd(n);
  if (Number.isInteger(n) && Math.abs(n) >= 1000) return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return String(n).replace(".", ",");
}
function rdO(n){ const a = Math.abs(n); const d = a >= 100 ? 0 : (a >= 1 ? 1 : 2); const f = Math.pow(10, d); return Math.round(n*f)/f; }
function out(n){ n = rdO(n); if (Number.isInteger(n) && Math.abs(n) >= 1000) return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); return String(n).replace(".", ","); }
function rngO(a, b){ if (b === undefined || b === null || rdO(a) === rdO(b)) return out(a); return out(a) + "-" + out(b); }
function rng(a, b){ if (b === undefined || b === null || rd(a) === rd(b)) return num(a); return num(a) + "-" + num(b); }
function dispQty(lo, hi, u, keepMg){ // mg ≥ 1000 → g
  if (u === "mg" && !keepMg && Math.max(lo, hi) >= 1000) return [lo/1000, hi/1000, "g"];
  return [lo, hi, u];
}
const S = '<sup class="s">*</sup>', T = '<sup class="s">†</sup>';
