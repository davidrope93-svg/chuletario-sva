/* ---------- datos: Fármacos SVA adulto (hoja de David, 80 kg) ---------- */
const CATS = [
  ["pcr","PCR"],["arr","Arritmias"],["vaso","Vasoactivos"],["sca","SCA · ICA · HTA"],["sri","SRI"],
  ["sed","Sedación tras IOT"],["analg","Analgesia · antieméticos"],["resp","Respiratorio · anafilaxia"],
  ["conv","Convulsiones"],["antid","Antídotos · metabólico"],["trauma","Trauma"],["agit","Agitación · CVE"]
];
const fx = s => ({t:"fix", s});
const DRUGS = [
 {c:"pcr", n:"Adrenalina", p:"1 mg/mL", L:[fx("1 mg = 1 mL puro + 20 mL SSF, c/3-5 min."), fx("No desfibrilable: cuanto antes. Desfibrilable: tras 3.ª descarga.")]},
 {c:"pcr", n:"Amiodarona", p:"150 mg/3 mL", L:[fx("Tras 3.ª descarga: 300 mg = 6 mL (completar a 20 mL SG5%)."), fx("Tras 5.ª: 150 mg = 3 mL.")]},
 {c:"pcr", n:"Lidocaína 2 %", p:"20 mg/mL", L:[fx("Alternativa a amiodarona: 100 mg = 5 mL; luego 50 mg = 2,5 mL.")]},

 {c:"arr", n:"Adenosina", p:"6 mg/2 mL", L:[fx("6 → 12 → 18 mg (2 → 4 → 6 mL), bolo rápido + 20 mL SSF."), fx('<span class="mx">3.ª dosis: ver discrepancias.</span>')]},
 {c:"arr", n:"Atropina", p:"1 mg/mL", L:[fx("0,5 mg = 0,5 mL c/3-5 min. Máx 3 mg.")]},
 {c:"arr", n:"Amiodarona (TV / FA)", p:"150 mg/3 mL", L:[fx("300 mg en 50 mL SG5%. Inestable tras CVE: 10-20 min. Estable: 20-60 min."), fx("Luego 900 mg/24 h.")]},
 {c:"arr", n:"Procainamida", p:"1 g/10 mL", L:[{t:"kg", d:[10,15], u:"mg", mg:true, conc:100, post:"en 20 min"}]},
 {c:"arr", n:"Sulfato de magnesio", p:"1,5 g/10 mL", L:[fx("TdP: 2 g = 13 mL en 100 mL, en 10-20 min.")]},
 {c:"arr", n:"Isoprenalina", p:"0,2 mg/mL", L:[fx("1 mg (5 amp) en 250 mL = 4 µg/mL. 2-10 µg/min → 30-150 mL/h.")]},

 {c:"vaso", n:"Noradrenalina", p:"Braun 0,5 mg/mL base · amp 10 mL = 5 mg", L:[fx("1 amp en 100 mL SG5% ≈ 50 µg/mL."), {t:"kgmin", pts:[0.05,0.1,0.3], conc:50}, fx('<span class="mx">Expresada en base: ver discrepancias.</span>')]},
 {c:"vaso", n:"Adrenalina perfusión", p:"1 mg/mL", L:[fx("1 mg en 100 mL SSF = 10 µg/mL."), fx("Bradicardia 2-10 µg/min → 12-60 mL/h. Anafilaxia → 40-80 mL/h.")]},
 {c:"vaso", n:"Dobutamina", p:"250 mg/20 mL", L:[fx("1 amp en 250 mL = 1 mg/mL."), {t:"kgmin", pts:[5], conc:1000}]},

 {c:"sca", n:"AAS", p:"VO", L:[fx("300 mg masticado (o acetilsalicilato de lisina 450 mg IV).")]},
 {c:"sca", n:"P2Y12", p:"VO", L:[fx("Ticagrelor 180 mg · Clopidogrel 300-600 mg · Prasugrel 60 mg."), fx('<span class="mx hit">SUC extrahospitalario: AAS + ticagrelor.</span>')]},
 {c:"sca", n:"Nitroglicerina", p:"SL 0,4-1 mg · amp 5 mg/5 mL", L:[fx("Perfusión 100 µg/mL (5 mg en 50 mL): 10-200 µg/min → 6-120 mL/h.")]},
 {c:"sca", n:"Morfina", p:"10 mg/mL · diluir a 1 mg/mL", L:[{t:"kg", d:[0.05,0.1], u:"mg", conc:1, vn:"diluida"}, fx("En SCA: 3-5 mg, máx 15 mg.")]},
 {c:"sca", n:"Heparina sódica", p:"1 % = 1.000 UI/mL", L:[{t:"kg", d:[50,70], u:"UI", cap:5000, conc:1000}, fx('<span class="w">No en Codican Tenerife.</span>')]},
 {c:"sca", n:"Tenecteplasa", p:"reconstituida 1 mL = 5 mg", L:[{t:"tnk"}, fx("≥75 años: mitad de dosis"+S+".")]},
 {c:"sca", n:"Enoxaparina", p:"con TNK, <75 años", L:[fx("30 mg IV +"), {t:"kg", pre:"SC:", d:[1], u:"mg", cap:100, capTxt:"máx 100 mg en las 2 primeras dosis"+T}]},
 {c:"sca", n:"Furosemida", p:"20 mg/2 mL", L:[fx("40 mg = 4 mL. Si ya la toma: al menos el doble de su dosis oral.")]},
 {c:"sca", n:"Urapidilo", p:"50 mg/10 mL", L:[fx("25 mg = 5 mL; repetir a los 5 min.")]},
 {c:"sca", n:"Labetalol", p:"100 mg/20 mL", L:[fx("20 mg = 4 mL en 2 min; luego 20-80 mg c/10 min (máx 300)."), fx('<span class="mx hit">Lo lleva el SUC.</span> También en la preeclampsia grave.')]},

 {c:"sri", n:"Fentanilo", p:"50 µg/mL", L:[{t:"kg", d:[1,3], u:"µg", conc:50}, {t:"kg", pre:"Inestable:", d:[0.5,1], u:"µg", conc:50}]},
 {c:"sri", n:"Etomidato", p:"2 mg/mL · amp 20 mg/10 mL", L:[{t:"kg", d:[0.3], u:"mg", conc:2, amp:20}, {t:"kg", pre:"Inestable:", d:[0.2], u:"mg", conc:2, amp:20}]},
 {c:"sri", n:"Ketamina", p:"50 mg/mL · diluir 2 mL a 10 mL = 10 mg/mL", L:[{t:"kg", d:[1,2], u:"mg", conc:10, vn:"diluida", alt:{conc:50, n:"puro"}}]},
 {c:"sri", n:"Propofol 1 %", p:"10 mg/mL", L:[{t:"kg", d:[2], u:"mg", conc:10}, {t:"kg", pre:"Mayor o hipovolémico:", d:[1,1.5], u:"mg", conc:10}]},
 {c:"sri", n:"Midazolam", p:"5 mg/mL", L:[{t:"kg", d:[0.2], u:"mg", conc:5}]},
 {c:"sri", n:"Succinilcolina", p:"50 mg/mL", L:[{t:"kg", d:[1.5], u:"mg", conc:50}]},
 {c:"sri", n:"Rocuronio", p:"10 mg/mL", L:[{t:"kg", d:[1.2], u:"mg", conc:10}]},

 {c:"sed", n:"Midazolam", p:"100 mg en 100 mL = 1 mg/mL", L:[{t:"kgh", d:[0.05,0.2], u:"mg", conc:1}]},
 {c:"sed", n:"Fentanilo", p:"750 µg en 100 mL = 7,5 µg/mL", L:[{t:"kgh", d:[1,2], u:"µg", conc:7.5}]},
 {c:"sed", n:"Propofol 1 %", p:"puro, 10 mg/mL", L:[{t:"kgh", d:[1,3], u:"mg", conc:10}]},
 {c:"sed", n:"Rocuronio", p:"puro, 10 mg/mL", L:[{t:"kgh", d:[0.3,0.6], u:"mg", conc:10}]},

 {c:"analg", n:"Fentanilo", p:"50 µg/mL", L:[{t:"kg", d:[0.5,1], u:"µg", conc:50}]},
 {c:"analg", n:"Ketamina analgésica", p:"diluida 10 mg/mL", L:[{t:"kg", d:[0.1,0.3], u:"mg", conc:10}, fx('<span class="mx">Fuente: Ranger Medic Handbook 2025, p. 55. IV lenta en 1 min; <span class="w">no subas a 0,3-0,8 mg/kg IV</span>.</span>')]},
 {c:"analg", n:"No opioides", p:"", L:[fx("Paracetamol 1 g en 15 min · Metamizol 2 g en 100 mL (vigila TA) · Dexketoprofeno 50 mg.")]},
 {c:"analg", n:"Antieméticos", p:"", L:[fx("Ondansetrón 4 mg · Metoclopramida 10 mg.")]},

 {c:"resp", n:"Nebulización", p:"", L:[fx("Salbutamol 5 mg + ipratropio 0,5 mg en 3 mL SSF, c/20 min ×3.")]},
 {c:"resp", n:"Corticoides", p:"", L:[{t:"kg", pre:"Metilprednisolona", d:[1,2], u:"mg"}, fx("Hidrocortisona 100-200 mg.")]},
 {c:"resp", n:"MgSO4 asma grave", p:"1,5 g/10 mL", L:[fx("2 g en 20 min."), fx('<span class="mx">Fuente: TMU 2.1 (2 g en 100 mL de SG 5 %, en 20 min).</span>')]},
 {c:"resp", n:"Adrenalina IM", p:"1 mg/mL", L:[fx("0,5 mg = 0,5 mL en muslo, c/5 min.")]},
 {c:"resp", n:"Dexclorfeniramina", p:"5 mg/1 mL", L:[fx("5 mg IV lento.")]},

 {c:"conv", n:"Midazolam IM/IN", p:"5 mg/mL", L:[{t:"kg", d:[0.2], u:"mg", cap:20, conc:5}, fx("Fija clásica: 10 mg IM.")]},
 {c:"conv", n:"Diazepam IV", p:"10 mg/2 mL", L:[fx("10 mg = 2 mL, repetible 1 vez.")]},
 {c:"conv", n:"Levetiracetam", p:"500 mg/5 mL", L:[{t:"kg", d:[30,60], u:"mg", cap:4500, conc:100, post:"en 100 mL SSF, 15 min"}]},
 {c:"conv", n:"Valproico", p:"400 mg/vial", L:[{t:"kg", d:[20,30], u:"mg", amp:400, aw:"viales", post:"en 5-10 min"}]},

 {c:"antid", n:"Naloxona", p:"0,4 mg/mL", L:[fx("0,4 mg = 1 mL, repetible.")]},
 {c:"antid", n:"Flumazenilo", p:"0,1 mg/mL", L:[fx("0,25 mg = 2,5 mL, hasta 2 mg.")]},
 {c:"antid", n:"Glucosa 50 %", p:"", L:[fx("40 mL (20 g). Antes tiamina 100 mg si enólico.")]},
 {c:"antid", n:"Glucagón", p:"1 mg", L:[fx('Hipoglucemia sin vía: 1 mg IM <span class="mx">(TMU 6.5 y ficha técnica de GlucaGen)</span>.'), {t:"kg", pre:"BB/BCC, IV:", d:[0.1], u:"mg", amp:1, aw:"viales"}]},
 {c:"antid", n:"Bicarbonato 1 M", p:"1 mEq/mL", L:[{t:"kg", d:[1,2], u:"mEq", conc:1, post:"(tricíclicos)"}, fx("HiperK: 50 mEq. Por VVP solo en PCR.")]},
 {c:"antid", n:"Calcio", p:"cloruro 10 %", L:[fx("Cloruro 10 %: 10 mL, solo vía central salvo PCR."), fx('<span class="mx hit">La USVA lleva una ampolla de cloruro y otra de gluconato (ampulario). ERC 2025: 10 mL IV en la hiperpotasemia con cambios en el ECG; por VVP, vena gruesa, en 5-10 min (TMU, tabla 10.1-2; ERC, tabla 2; HUGCDN: más de 10 min si va diluido).</span>'), fx('<span class="w">Gluconato 10 % (1 ampolla en la USVA): 10-20 mL en 5 min.</span>')]},
 {c:"antid", n:"Insulina rápida", p:"100 UI/mL"+T, L:[fx("HiperK: 10 UI IV + 50 mL de glucosa 50 % (25 g)."), {t:"kg", pre:"HiperK con riesgo de hipoglucemia:", d:[0.1], u:"UI", cap:10, post:"+ 100 mL de glucosa 50 % (50 g)"}, {t:"kg", pre:"CAD o EHH, bolo (solo con K ≥ 3,5):", d:[0.15], u:"UI", post:"y después perfusión de 50 UI en 500 mL de SSF a 60 mL/h (6 UI/h)"}, fx('<span class="mx hit">Lo lleva el SUC.</span>')]},
 {c:"antid", n:"Cloruro potásico", p:"1 M (1 mEq/mL)", L:[fx("HipoK grave: 20 mEq = 20 mL en 500 mL de SSF, en 1-2 h (10-20 mEq/h). Nunca en bolo fuera de la PCR."), fx("PCR hipopotasémica (ERC): 20 mmol = 20 mL en 2-3 min; luego 10 mmol = 10 mL en 2 min."), fx('<span class="mx hit">Lo lleva la USVA (1 ampolla; 1 M, pendiente de confirmar).</span>')]},
 {c:"antid", n:"Atropina (organofosforados)", p:"1 mg/mL", L:[fx("2 mg, luego 1 mg c/5 min."), fx('<span class="w">El SUC no lleva pralidoxima.</span>')]},
 {c:"antid", n:"Hidroxocobalamina", p:"Cyanokit 5 g", L:[fx("5 g en 10-15 min (2,5 g si &lt; 35 kg). En la PCR, 10 g."), fx('<span class="mx hit">Lo lleva el SUC, igual que la N-acetilcisteína y el carbón activado.</span>')]},

 {c:"trauma", n:"Ácido tranexámico", p:"500 mg/5 mL", L:[fx("1 g (2 amp) en 100 mL en 10 min + 1 g en 8 h. Dentro de 3 h."), fx('<span class="mx hit">SUC (CPC 2024): 2 g = 4 amp = 20 mL ante sospecha de sangrado masivo. Ver discrepancias.</span>')]},

 {c:"agit", n:"Agitación", p:"", L:[fx("Haloperidol 5 mg IM ± midazolam 5 mg IM.")]},
 {c:"agit", n:"Ketamina IM (delirium agitado)", p:"50 mg/mL", L:[{t:"kg", d:[4,6], u:"mg", conc:50, vn:"puro"}]},
 {c:"agit", n:"Sedación CVE", p:"", L:[{t:"kg", pre:"Propofol", d:[0.5,1], u:"mg", conc:10}, {t:"kg", pre:"Etomidato", d:[0.1,0.2], u:"mg", conc:2}]}
];
const DISCREP = [
  "Adenosina: ERC 2025 sube a 18 mg la 3.ª dosis; libro y protocolo RCP repiten 12 mg. La USVA lleva 30 mg (5 ampollas): con 6 + 12 + 18 no llega.",
  "TNK: 80 kg cae justo en el corte. Ficha técnica y protocolo SCA: 45 mg. El libro da 40 mg para 71-80 kg.",
  "Noradrenalina: la Braun actual se expresa en base (0,5 mg/mL). Si hay otra presentación, revisa la caja antes de diluir.",
  "Ácido tranexámico: el CPC del SUC (2024; memorándum de actualización del Código Politrauma, pp. 7-8) pauta 2 g; tu hoja, IGESAN y TMU, 1 g en 10 min + 1 g en 8 h. Prevalece el SUC.",
  "Rocuronio SRI: tu hoja redondeaba 96 mg a 100 mg = 10 mL; la app muestra el cálculo exacto."
];
const DRUG_SRC = "Fuente: tu hoja «Fármacos SVA · adulto 80 kg» (3/11/2026), basada en Terapéutica médica en Urgencias (vademécum cap. 16 y SRI 17.1) · Fármacos frecuentes Urgencias HUGC Dr. Negrín (HUGCDN-IFPR-0003 v1.1) · Protocolos RCP v.2, SCA, anafilaxia y trauma grave (IGESAN) · ERC 2025 ALS · BOT Plus. "+S+" conocimiento clínico consolidado, no presente en los documentos. "+T+" añadido en la app desde ficha técnica.";
