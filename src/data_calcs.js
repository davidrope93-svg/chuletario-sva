/* ---------- Calculadoras y escalas ---------- */
const g = (id, l, o) => ({id, t:"grp", l, o});
const chk = (id, l, p) => ({id, t:"chk", l, p});
const nm = (id, l, u, ph, extra) => Object.assign({id, t:"num", l, u, ph}, extra || {});
const pick = (o, v) => (o.find(x => x[0] === v) || [])[1];
const big = s => '<span class="big">' + s + "</span>";
const okv = s => '<span class="v">' + s + "</span>";

const CALCS = {
 "calculadoras|Escala de coma de Glasgow": {
  f:[g("e","Apertura ocular",[[4,"Espontánea"],[3,"A la orden verbal"],[2,"Al dolor"],[1,"Ninguna"]]),
     g("v","Respuesta verbal",[[5,"Orientada"],[4,"Confusa"],[3,"Palabras inapropiadas"],[2,"Sonidos incomprensibles"],[1,"Ninguna"]]),
     g("m","Respuesta motora",[[6,"Obedece órdenes"],[5,"Localiza el dolor"],[4,"Retirada al dolor"],[3,"Flexión anormal"],[2,"Extensión"],[1,"Ninguna"]])],
  run:v => {
    if (v.e == null || v.v == null || v.m == null) return "Marca las tres respuestas.";
    const t = v.e + v.v + v.m;
    const k = t <= 8 ? '<span class="w">grave (≤ 8): valora aislar la vía aérea</span>' : (t <= 12 ? "moderado (9-12)" : "leve (13-15)");
    return "GCS " + big(t) + " (E" + v.e + " V" + v.v + " M" + v.m + ")<br>Si es un TCE: " + k + ".";
  },
  src:"Teasdale y Jennett (1974). Clasificación del TCE por GCS: ATLS 10.ª ed."
 },
 "calculadoras|Escala de Cincinnati": {
  f:[g("a","Asimetría facial (enseñar los dientes)",[[0,"Normal"],[1,"Alterada"]]),
     g("b","Caída del brazo (brazos extendidos 10 s)",[[0,"Normal"],[1,"Alterada"]]),
     g("c","Habla (repetir una frase)",[[0,"Normal"],[1,"Alterada"]])],
  run:v => {
    if (v.a == null || v.b == null || v.c == null) return "Valora los tres ítems.";
    const t = v.a + v.b + v.c;
    return t ? '<span class="w">' + t + " ítem(s) alterado(s): sospecha de ictus.</span>" : "Los tres normales.";
  },
  src:"Kothari et al. (1999). En tu servicio, la detección del ictus se hace con FAST y Cincinnati."
 },
 "calculadoras|QT corregido": {
  f:[nm("fc","Frecuencia cardiaca","lpm","75"), nm("qt","QT medido","ms","400")],
  run:v => {
    if (!(v.fc > 0 && v.qt > 0)) return "Mete FC y QT.";
    const rr = 60 / v.fc, baz = v.qt / Math.sqrt(rr), fri = v.qt / Math.cbrt(rr);
    const flag = x => x > 500 ? ' <span class="w">(&gt; 500 ms)</span>' : "";
    return "Bazett " + big(Math.round(baz) + " ms") + flag(baz) + "<br>Fridericia " + okv(Math.round(fri) + " ms") + flag(fri) +
      '<br><span class="small">Prolongado si &gt; 450 ms en hombres o &gt; 470 ms en mujeres; &gt; 500 ms, riesgo alto de torsade. Bazett sobrecorrige con FC altas: con taquicardia fíate más de Fridericia.</span>';
  },
  src:"Fórmulas de Bazett (QT/√RR) y Fridericia (QT/∛RR), RR = 60/FC."
 },
 "calculadoras|PAM e índice de shock": {
  f:[nm("pas","PAS","mmHg","120"), nm("pad","PAD","mmHg","70"), nm("fc","FC","lpm","90")],
  run:v => {
    let s = "";
    if (v.pas > 0 && v.pad > 0) s += "PAM " + big(Math.round((v.pas + 2*v.pad)/3) + " mmHg");
    if (v.pas > 0 && v.fc > 0){ const is = v.fc / v.pas; s += (s ? "<br>" : "") + "Índice de shock " + okv(out(is)) + (is >= 1 ? ' <span class="w">≥ 1</span>' : ""); }
    return s ? s + '<br><span class="small">Índice de shock (FC/PAS) normal ≈ 0,5-0,7; ≥ 1 se asocia a hipoperfusión y a necesidad de transfusión en el trauma.</span>' : "Mete PAS y PAD (y FC para el índice de shock).";
  },
  src:"PAM = (PAS + 2 × PAD)/3. Índice de shock de Allgöwer."
 },
 "calculadoras|Wells para TEP": {
  f:[chk("a","Signos clínicos de TVP",3), chk("b","El TEP es el diagnóstico más probable",3), chk("c","FC > 100 lpm",1.5),
     chk("d","Inmovilización ≥ 3 días o cirugía en las últimas 4 semanas",1.5), chk("e","TVP o TEP previos",1.5), chk("f","Hemoptisis",1), chk("h","Cáncer activo",1)],
  run:v => {
    const t = v._sum;
    const three = t < 2 ? "baja" : (t <= 6 ? "intermedia" : "alta");
    return "Puntuación " + big(num(t)) + "<br>Tres niveles: probabilidad " + okv(three) + "<br>Dicotómico: TEP " + okv(t > 4 ? "probable (> 4)" : "improbable (≤ 4)");
  },
  src:"Wells et al. (2000, 2001)."
 },
 "calculadoras|CHA2DS2-VA": {
  f:[chk("c","Insuficiencia cardiaca",1), chk("h","Hipertensión",1), g("a","Edad",[[0,"< 65"],[1,"65-74"],[2,"≥ 75"]]), chk("d","Diabetes",1),
     chk("s","Ictus, AIT o tromboembolia previos",2), chk("v","Enfermedad vascular (IAM, arteriopatía periférica, placa aórtica)",1)],
  run:v => {
    const t = v._sum;
    const r = t >= 2 ? "anticoagulación oral recomendada" : (t === 1 ? "valorar anticoagulación oral" : "sin indicación de anticoagulación por esta escala");
    return "Puntuación " + big(t) + "<br>" + okv(r);
  },
  src:"Guía ESC 2024 de fibrilación auricular (CHA2DS2-VA, sin el criterio de sexo)."
 },
 "calculadoras|HAS-BLED": {
  f:[chk("h","HTA no controlada (PAS > 160)",1), chk("r","Función renal alterada",1), chk("l","Función hepática alterada",1), chk("s","Ictus previo",1),
     chk("b","Sangrado previo o predisposición",1), chk("i","INR lábil",1), chk("e","Edad > 65",1), chk("d","Antiagregantes o AINE",1), chk("a","Alcohol",1)],
  run:v => "Puntuación " + big(v._sum) + "<br>" + (v._sum >= 3 ? '<span class="w">Riesgo hemorrágico alto: corrige los factores modificables.</span> No contraindica la anticoagulación por sí sola.' : "Riesgo hemorrágico no alto."),
  src:"Pisters et al. (2010)."
 },
 "calculadoras|Peso corporal ideal y Vt": {special:"pci", src:"PCI con la fórmula ARDSnet (peso predicho, adulto). VolMin al 100 % en ASV ≈ 0,1 l/kg PCI/min (tu chuleta T1)."},
 "calculadoras|Oxígeno: consumo y autonomía": {special:"o2", src:"Fórmulas de tu chuleta T1: O2 ≈ (VolMin + 3) × (FiO2 − 0,21)/0,79; en VMNI suma VMinFuga; en alto flujo, flujo × (FiO2 − 0,21)/0,79. Autonomía = capacidad × (P − reserva)/consumo. Para el trayecto, el doble."},
 "calculadoras|Perfusiones": {special:"perf", src:"Solo aritmética: la concentración es fármaco ÷ volumen total que pongas."},
 "calculadoras|PaFi, SpFi e índice ROX": {
  f:[nm("pao2","PaO2 (opcional)","mmHg",""), nm("spo2","SpO2","%","92"), nm("fio2","FiO2","%","40"), nm("fr","FR","rpm","24")],
  run:v => {
    if (!(v.fio2 >= 21 && v.fio2 <= 100)) return "Mete la FiO2 (21-100 %).";
    const fi = v.fio2/100; let s = [];
    if (v.pao2 > 0){ const pf = v.pao2/fi; const k = pf < 100 ? "grave (< 100)" : pf < 200 ? "moderado (100-200)" : pf <= 300 ? "leve (200-300)" : "&gt; 300"; s.push("PaFi " + big(Math.round(pf)) + " · SDRA " + k); }
    if (v.spo2 > 0){ const sf = v.spo2/fi; s.push("SpFi " + okv(Math.round(sf)) + (v.spo2 > 97 ? ' <span class="mx">(poco fiable con SpO2 &gt; 97 %)</span>' : ""));
      if (v.fr > 0){ const rox = sf / v.fr; s.push("ROX " + okv(out(rox)) + " · " + (rox >= 4.88 ? "probable éxito del alto flujo (≥ 4,88)" : rox < 3.85 ? '<span class="w">riesgo de fracaso (&lt; 3,85)</span>' : "zona intermedia: revalora")); } }
    return s.length ? s.join("<br>") : "Mete PaO2 o SpO2.";
  },
  src:"SDRA: definición de Berlín (2012), con PEEP ≥ 5. ROX: Roca et al. (2016, 2019), validado en alto flujo a las 2, 6 y 12 h."
 },
 "calculadoras|CRB-65 y CURB-65": {
  f:[chk("c","Confusión",1), chk("u","Urea > 42 mg/dL (7 mmol/L) — solo CURB-65",1), chk("r","FR ≥ 30",1), chk("b","PAS < 90 o PAD ≤ 60",1), chk("e","Edad ≥ 65",1)],
  run:v => {
    const crb = v._sum - (v.u ? 1 : 0), curb = v._sum;
    const k1 = crb === 0 ? "riesgo bajo" : crb <= 2 ? "riesgo intermedio: valora derivación hospitalaria" : '<span class="w">riesgo alto: ingreso urgente</span>';
    const k2 = curb <= 1 ? "leve" : curb === 2 ? "moderada" : '<span class="w">grave</span>';
    return "CRB-65 " + big(crb) + " · " + k1 + "<br>CURB-65 " + okv(curb) + " · neumonía " + k2;
  },
  src:"Lim et al. (2003), BTS."
 },
 "calculadoras|Anión GAP": {
  f:[nm("na","Na","mEq/L","140"), nm("cl","Cl","mEq/L","104"), nm("hco3","HCO3","mEq/L","24"), nm("alb","Albúmina (opcional)","g/dL","")],
  run:v => {
    if (!(v.na > 0 && v.cl > 0 && v.hco3 > 0)) return "Mete Na, Cl y HCO3.";
    const ag = v.na - (v.cl + v.hco3);
    let s = "Anión GAP " + big(out(ag) + " mEq/L") + (ag > 12 ? ' <span class="w">elevado</span>' : "");
    if (v.alb > 0) s += "<br>Corregido por albúmina " + okv(out(ag + 2.5*(4 - v.alb)) + " mEq/L");
    return s + '<br><span class="small">Normal 8-12 mEq/L (sin potasio).</span>';
  },
  src:"AG = Na − (Cl + HCO3). Corrección: + 2,5 × (4 − albúmina), Figge (1998)."
 },
 "calculadoras|Sodio corregido por glucemia": {
  f:[nm("na","Na medido","mEq/L","130"), nm("glu","Glucemia","mg/dL","600")],
  run:v => {
    if (!(v.na > 0 && v.glu > 0)) return "Mete Na y glucemia.";
    const d = Math.max(0, v.glu - 100) / 100;
    return "Katz (1,6) " + big(out(v.na + 1.6*d) + " mEq/L") + "<br>Hillier (2,4) " + okv(out(v.na + 2.4*d) + " mEq/L");
  },
  src:"Katz (1973); Hillier (1999). Corrección por cada 100 mg/dL de glucemia por encima de 100."
 },
 "calculadoras|Osmolaridad": {
  f:[nm("na","Na","mEq/L","140"), nm("glu","Glucemia","mg/dL","100"), nm("urea","Urea (opcional)","mg/dL","")],
  run:v => {
    if (!(v.na > 0 && v.glu > 0)) return "Mete Na y glucemia.";
    const ef = 2*v.na + v.glu/18;
    let s = "Efectiva " + big(Math.round(ef) + " mOsm/L") + (ef > 320 ? ' <span class="w">&gt; 320: compatible con estado hiperosmolar</span>' : "");
    if (v.urea > 0) s += "<br>Total " + okv(Math.round(ef + v.urea/6) + " mOsm/L");
    return s + '<br><span class="small">Normal 275-295.</span>';
  },
  src:"Efectiva = 2 × Na + glucosa/18; total suma urea/6. Umbral de 320 del estado hiperglucémico hiperosmolar: ADA."
 },
 "calculadoras|Calcio corregido por albúmina": {
  f:[nm("ca","Calcio total","mg/dL","8"), nm("alb","Albúmina","g/dL","3")],
  run:v => (v.ca > 0 && v.alb > 0) ? "Calcio corregido " + big(out(v.ca + 0.8*(4 - v.alb)) + " mg/dL") : "Mete calcio y albúmina.",
  src:"Payne (1973): Ca + 0,8 × (4 − albúmina)."
 },
 "calculadoras|Déficit de agua libre": {
  f:[nm("na","Na","mEq/L","155"), nm("kg","Peso","kg","",{kg:true}), {id:"f", t:"sel", l:"Agua corporal total", o:[["0.6","Hombre adulto (0,6)"],["0.5","Mujer adulta u hombre mayor (0,5)"],["0.45","Mujer mayor (0,45)"],["0.6","Niño (0,6)"]]}],
  run:v => {
    if (!(v.na > 140 && v.kg > 0)) return "Mete Na (&gt; 140) y peso.";
    const d = parseFloat(v.f) * v.kg * (v.na/140 - 1);
    return "Déficit de agua libre " + big(out(d) + " l");
  },
  src:"Déficit = ACT × peso × (Na/140 − 1)."
 },
 "calculadoras|qSOFA": {
  f:[chk("r","FR ≥ 22",1), chk("m","Alteración del nivel de consciencia",1), chk("p","PAS ≤ 100",1)],
  run:v => "qSOFA " + big(v._sum) + "<br>" + (v._sum >= 2 ? '<span class="w">≥ 2: riesgo alto de mala evolución; busca disfunción orgánica.</span>' : "Menos de 2 no descarta sepsis."),
  src:"Sepsis-3, Singer et al. (2016)."
 },
 "calculadoras|NEWS2": {
  f:[g("fr","FR",[[3,"≤ 8"],[1,"9-11"],[0,"12-20"],[2,"21-24"],[3,"≥ 25"]]),
     g("sat","SpO2 (escala 1)",[[3,"≤ 91"],[2,"92-93"],[1,"94-95"],[0,"≥ 96"]]),
     g("o2","Oxígeno",[[0,"Aire"],[2,"O2 suplementario"]]),
     g("pas","PAS",[[3,"≤ 90"],[2,"91-100"],[1,"101-110"],[0,"111-219"],[3,"≥ 220"]]),
     g("fc","FC",[[3,"≤ 40"],[1,"41-50"],[0,"51-90"],[1,"91-110"],[2,"111-130"],[3,"≥ 131"]]),
     g("cons","Consciencia",[[0,"Alerta"],[3,"Confusión nueva, voz, dolor o no responde"]]),
     g("t","Temperatura",[[3,"≤ 35"],[1,"35,1-36"],[0,"36,1-38"],[1,"38,1-39"],[2,"≥ 39,1"]])],
  run:v => {
    const ids = ["fr","sat","o2","pas","fc","cons","t"];
    if (ids.some(i => v[i] == null)) return "Marca los siete parámetros.";
    const t = ids.reduce((a, i) => a + v[i], 0), any3 = ids.some(i => v[i] === 3);
    const k = t >= 7 ? '<span class="w">riesgo alto</span>' : t >= 5 ? '<span class="w">riesgo medio</span>' : any3 ? "riesgo bajo-medio (un parámetro en 3)" : "riesgo bajo";
    return "NEWS2 " + big(t) + " · " + k;
  },
  src:"Royal College of Physicians (2017). SpO2 con la escala 1 (no hipercápnicos)."
 },
 "calculadoras|Quemados: superficie y fluidos": {special:"burns", src:"Regla de los nueves y fórmula de reposición del ATLS 10.ª ed.: 2 mL/kg/% en adultos, 3 en niños, 4 en lesiones eléctricas; la mitad en las primeras 8 h desde la quemadura y ajustar por diuresis."},
 "calculadoras|NEXUS": {
  f:[chk("a","Dolor a la palpación de la línea media cervical posterior",1), chk("b","Signos de intoxicación",1), chk("c","Nivel de consciencia alterado",1), chk("d","Déficit neurológico focal",1), chk("e","Lesión dolorosa que distrae",1)],
  run:v => v._sum ? '<span class="w">' + v._sum + " criterio(s) presente(s): no se puede descartar lesión cervical clínicamente.</span>" : "Ningún criterio: bajo riesgo de lesión cervical.",
  src:"Hoffman et al., NEXUS (2000)."
 },
 "calculadoras|Peso estimado por edad": {
  f:[nm("e","Edad","", "3"), {id:"u", t:"sel", l:"Unidad", o:[["a","años"],["m","meses"]]}],
  run:v => {
    if (!(v.e >= 0)) return "Mete la edad.";
    let w, how;
    if (v.u === "m"){ if (v.e > 12) return "Usa años por encima de 12 meses."; w = 0.5*v.e + 4; how = "(0,5 × meses) + 4"; }
    else if (v.e >= 1 && v.e <= 5){ w = 2*v.e + 8; how = "(2 × años) + 8"; }
    else if (v.e >= 6 && v.e <= 12){ w = 3*v.e + 7; how = "(3 × años) + 7"; }
    else return "Fórmula válida de 0 a 12 años.";
    return "Peso estimado " + big(out(w) + " kg") + '<br><span class="small">' + how + '. Si tienes cinta de longitud, manda la cinta.</span><br><button class="gbtn" data-setkg="' + rdO(w) + '">Usar ' + out(w) + " kg como peso del paciente</button>";
  },
  src:"Fórmulas APLS (5.ª ed., 2011)."
 },
 "calculadoras|Necesidades basales (Holliday-Segar)": {
  f:[nm("kg","Peso","kg","",{kg:true})],
  run:v => {
    if (!(v.kg > 0)) return "Mete el peso.";
    const k = v.kg, d = k <= 10 ? 100*k : k <= 20 ? 1000 + 50*(k - 10) : 1500 + 20*(k - 20);
    const h = k <= 10 ? 4*k : k <= 20 ? 40 + 2*(k - 10) : 60 + (k - 20);
    return big(out(h) + " mL/h") + " · " + okv(out(d) + " mL/día");
  },
  src:"Holliday y Segar (1957): 4-2-1 mL/kg/h."
 },
 "calculadoras|Apgar": {
  f:[g("fc","Frecuencia cardiaca",[[0,"Ausente"],[1,"< 100"],[2,"≥ 100"]]),
     g("r","Esfuerzo respiratorio",[[0,"Ausente"],[1,"Débil, irregular"],[2,"Llanto vigoroso"]]),
     g("t","Tono muscular",[[0,"Flácido"],[1,"Flexión de extremidades"],[2,"Movimiento activo"]]),
     g("x","Respuesta a estímulos",[[0,"Ninguna"],[1,"Mueca"],[2,"Llanto, tos o estornudo"]]),
     g("c","Color",[[0,"Cianosis o palidez"],[1,"Acrocianosis"],[2,"Rosado"]])],
  run:v => {
    const ids = ["fc","r","t","x","c"]; if (ids.some(i => v[i] == null)) return "Marca los cinco ítems.";
    const t = ids.reduce((a, i) => a + v[i], 0);
    return "Apgar " + big(t) + " · " + (t >= 7 ? "normal" : t >= 4 ? '<span class="w">depresión moderada</span>' : '<span class="w">depresión grave</span>') + '<br><span class="small">Se registra al minuto 1 y 5. No decide si reanimar: eso lo marcan FC y respiración.</span>';
  },
  src:"Apgar (1953). Interpretación: AAP y ACOG."
 },
 "calculadoras|RASS": {
  html:'<table><tr><th>Puntos</th><th>Estado</th></tr>' + [
    ["+4","Combativo, violento, peligro para el equipo"],["+3","Muy agitado: se arranca tubos o catéteres"],["+2","Agitado: movimientos sin propósito, lucha con el respirador"],["+1","Inquieto, sin movimientos agresivos"],["0","Alerta y tranquilo"],
    ["−1","Somnoliento: mantiene ojos abiertos y contacto > 10 s a la voz"],["−2","Sedación ligera: contacto visual &lt; 10 s a la voz"],["−3","Sedación moderada: se mueve o abre los ojos a la voz, sin contacto visual"],["−4","Sedación profunda: no responde a la voz; se mueve al estímulo físico"],["−5","No despertable"]
  ].map(r => "<tr><td><b>" + r[0] + "</b></td><td>" + r[1] + "</td></tr>").join("") + "</table>",
  src:"Sessler et al. (2002)."
 },
 "calculadoras|Killip-Kimball": {
  html:"<table><tr><th>Clase</th><th>Clínica</th></tr><tr><td><b>I</b></td><td>Sin signos de insuficiencia cardiaca</td></tr><tr><td><b>II</b></td><td>Crepitantes en bases, tercer ruido o ingurgitación yugular</td></tr><tr><td><b>III</b></td><td>Edema agudo de pulmón</td></tr><tr><td><b>IV</b></td><td>Shock cardiogénico</td></tr></table>",
  src:"Killip y Kimball (1967)."
 },
 "calculadoras|Edad gestacional y fecha probable de parto": {special:"eg", src:"Regla de Naegele: FPP = FUR + 280 días."}
};

/* ---------- Lote 1: escalas de ictus (21/11/2026) ---------- */
const BRAZO = [[0,"No claudica en 10 s"],[1,"Cae lentamente antes de 10 s"],[2,"Algún esfuerzo contra la gravedad"],[3,"No vence la gravedad, cae"],[4,"Ningún movimiento"],[0,"No valorable (amputación, artrodesis)"]];
const PIERNA = [[0,"No claudica en 5 s"],[1,"Cae antes de 5 s"],[2,"Algún esfuerzo contra la gravedad"],[3,"No vence la gravedad, cae"],[4,"Ningún movimiento"],[0,"No valorable (amputación, artrodesis)"]];
Object.assign(CALCS, {
 "calculadoras|NIHSS": {
  f:[g("a1","1a · Nivel de consciencia",[[0,"Alerta"],[1,"Somnoliento: responde a la voz"],[2,"Estuporoso: solo a estímulos dolorosos o repetidos"],[3,"Coma"]]),
     g("b1","1b · Orientación (mes y edad)",[[0,"Responde bien las dos"],[1,"Responde bien una"],[2,"Ninguna (incluye afasia)"]]),
     g("c1","1c · Órdenes (abrir y cerrar ojos, apretar la mano no parética)",[[0,"Hace las dos"],[1,"Hace una"],[2,"Ninguna"]]),
     g("mi","2 · Mirada horizontal",[[0,"Normal"],[1,"Parálisis parcial"],[2,"Desviación oculocefálica o parálisis total"]]),
     g("cv","3 · Campo visual",[[0,"Normal"],[1,"Hemianopsia parcial o cuadrantanopsia"],[2,"Hemianopsia homónima"],[3,"Bilateral o ceguera"]]),
     g("fa","4 · Facial",[[0,"Normal"],[1,"Paresia ligera"],[2,"Parálisis parcial (cara inferior)"],[3,"Parálisis completa"]]),
     g("bi","5a · Brazo izquierdo", BRAZO), g("bd","5b · Brazo derecho", BRAZO),
     g("pi","6a · Pierna izquierda", PIERNA), g("pd","6b · Pierna derecha", PIERNA),
     g("at","7 · Ataxia de miembros",[[0,"Ausente o no valorable"],[1,"En una extremidad"],[2,"En dos"]]),
     g("se","8 · Sensibilidad",[[0,"Normal"],[1,"Déficit leve"],[2,"Déficit total (o coma)"]]),
     g("le","9 · Lenguaje",[[0,"Normal (o no valorable: intubado)"],[1,"Afasia moderada"],[2,"Afasia grave"],[3,"Afasia global o mutismo (o coma)"]]),
     g("di","10 · Disartria",[[0,"Normal (o no valorable)"],[1,"Leve o moderada"],[2,"Grave o anartria"]]),
     g("ex","11 · Extinción o inatención",[[0,"Normal"],[1,"En una modalidad"],[2,"En varias o asomatognosia"]])],
  run:v => {
    const ids = ["a1","b1","c1","mi","cv","fa","bi","bd","pi","pd","at","se","le","di","ex"];
    const faltan = ids.filter(k => v[k] == null).length;
    let s = "NIHSS " + big(v._sum) + (faltan ? ' <span class="mx">(faltan ' + faltan + " ítems)</span>" : "");
    s += "<br>" + (v._sum < 10 ? "Menos de 10: se asocia a buen pronóstico." : "10 o más.");
    if (v._sum > 5) s += "<br>Más de 5: cumple el criterio de NIHSS para trombectomía (con oclusión de gran vaso).";
    if (v._sum <= 3) s += "<br>≤ 3: ictus minor.";
    if (v._sum > 25) s += '<br><span class="w">Más de 25: entre 3 y 4,5 h la fibrinólisis se individualiza.</span>';
    return s;
  },
  src:"TMU, tabla 3.1-2. Interpretación: TMU, tablas 3.1-3 y 3.1-4. Puntuación basal, a las 2 h y a las 24 h si hay fibrinólisis."
 },
 "calculadoras|Escala RACE": {
  f:[g("f","Paresia facial",[[0,"Ausente"],[1,"Leve"],[2,"Moderada o grave"]]),
     g("b","Paresia del brazo",[[0,"Normal o leve (mantiene más de 10 s)"],[1,"Moderada (cae antes de 10 s)"],[2,"Grave (no vence la gravedad)"]]),
     g("c","Paresia de la pierna",[[0,"Normal o leve (mantiene más de 5 s)"],[1,"Moderada (cae antes de 5 s)"],[2,"Grave (no vence la gravedad)"]]),
     g("o","Desviación oculocefálica",[[0,"Ausente"],[1,"Presente"]]),
     g("l","Lado de la paresia",[[0,"Derecho: puntúa la afasia"],[1,"Izquierdo: puntúa la agnosia"]]),
     g("a","Afasia (paresia derecha): «cierre los ojos», «cierre el puño»",[[0,"Obedece las dos"],[1,"Obedece una"],[2,"Ninguna"]]),
     g("n","Agnosia (paresia izquierda): asomatognosia y anosognosia",[[0,"Ninguna"],[1,"Una"],[2,"Las dos"]])],
  run:v => {
    if ([v.f, v.b, v.c, v.o, v.l].some(x => x == null)) return "Valora cara, brazo, pierna, mirada y lado.";
    const hemi = v.l === 0 ? v.a : v.n;
    if (hemi == null) return v.l === 0 ? "Puntúa la afasia." : "Puntúa la agnosia.";
    const t = v.f + v.b + v.c + v.o + hemi;
    return "RACE " + big(t) + " / 9<br>" + (t >= 5 ? '<span class="w">≥ 5: sospecha de oclusión de gran vaso; valora hospital con trombectomía.</span>' : "Menos de 5: baja probabilidad de oclusión de gran vaso.");
  },
  src:"Pérez de la Ossa et al., Stroke 2014" + S + ". No está en los documentos del proyecto: es conocimiento clínico consolidado."
 },
 "calculadoras|Escala de Rankin modificada": {
  f:[g("r","Situación funcional",[[0,"0 · Asintomático"],[1,"1 · Síntomas sin limitar sus actividades habituales"],[2,"2 · Limitado en sus actividades previas, pero independiente en las básicas"],[3,"3 · Ayuda para las instrumentales; camina sin ayuda"],[4,"4 · Ayuda para caminar y para las básicas; puede quedarse solo unas horas"],[5,"5 · Encamado, incontinente, atención constante"],[6,"6 · Éxitus"]])],
  run:v => {
    if (v.r == null) return "Elige la situación previa al ictus.";
    return "mRS " + big(v.r) + "<br>" + (v.r <= 1 ? "Basal 0-1: cumple este criterio de trombectomía." : "Basal ≥ 2: la fibrinólisis se individualiza y queda fuera del criterio basal de trombectomía (0-1).");
  },
  src:"TMU, anexo 17.15. Uso en la decisión: TMU, tablas 3.1-3 y 3.1-4."
 }
});

/* ---------- LOTE 8 · Escalas pediátricas (21/11/2026) ---------- */
Object.assign(CALCS, {
 "calculadoras|Westley (crup)": {
  f:[g("es","Estridor",[[0,"No"],[1,"Con agitación"],[2,"En reposo"]]),
     g("ti","Tiraje",[[0,"No"],[1,"Leve"],[2,"Moderado"],[3,"Grave"]]),
     g("ea","Entrada de aire",[[0,"Normal"],[1,"Disminuida"],[2,"Muy disminuida"]]),
     g("ci","Cianosis",[[0,"No"],[4,"Con agitación"],[5,"En reposo"]]),
     g("co","Conciencia",[[0,"Normal"],[5,"Alterada"]])],
  run:v => {
    const ids = ["es","ti","ea","ci","co"]; if (ids.some(i => v[i] == null)) return "Marca los cinco ítems.";
    const t = ids.reduce((a, i) => a + v[i], 0);
    const c = t <= 2 ? "leve" : t <= 7 ? '<span class="w">moderada</span>' : t <= 11 ? '<span class="w">grave</span>' : '<span class="w">fallo respiratorio inminente</span>';
    return "Westley " + big(t) + " · " + c + '<br><span class="small">Bandas: ≤ 2 leve · 3-7 moderada · 8-11 grave · ≥ 12 fallo inminente. Los algoritmos SEUP usan su propio score con otros cortes. Manejo: ' + '<a href="#i-ped-laringitis-aguda">Laringitis aguda</a>.</span>';
  },
  src:"Westley CR et al. (1978). Bandas de gravedad: guía de crup de Alberta (TOP), práctica clínica consolidada (*)."
 },
 "calculadoras|Wood-Downes-Ferrés": {
  f:[g("si","Sibilancias",[[0,"No"],[1,"Final de la espiración"],[2,"Toda la espiración"],[3,"Inspiración y espiración"]]),
     g("ti","Tiraje",[[0,"No"],[1,"Subcostal o intercostal inferior"],[2,"Lo anterior + supraclavicular + aleteo nasal"],[3,"Lo anterior + intercostal superior + supraesternal"]]),
     g("fr","Frecuencia respiratoria",[[0,"< 30"],[1,"31-45"],[2,"46-60"],[3,"> 60"]]),
     g("fc","Frecuencia cardiaca",[[0,"< 120"],[1,"> 120"]]),
     g("ve","Ventilación (entrada de aire)",[[0,"Buena, simétrica"],[1,"Regular, simétrica"],[2,"Muy disminuida"],[3,"Tórax silente"]]),
     g("ci","Cianosis",[[0,"No"],[1,"Sí"]])],
  run:v => {
    const ids = ["si","ti","fr","fc","ve","ci"]; if (ids.some(i => v[i] == null)) return "Marca los seis ítems.";
    const t = ids.reduce((a, i) => a + v[i], 0);
    const c = t <= 3 ? "leve" : t <= 7 ? '<span class="w">moderada</span>' : '<span class="w">grave</span>';
    return "Wood-Downes-Ferrés " + big(t) + " · " + c + '<br><span class="small">1-3 leve · 4-7 moderada · 8-14 grave. Manejo: <a href="#i-ped-bronquiolitis">Bronquiolitis</a>, <a href="#i-ped-asma-en-pediatria">Asma</a>.</span>';
  },
  src:"Escala de Wood-Downes modificada por Ferrés. Práctica clínica consolidada (*)."
 },
 "calculadoras|FLACC": {
  f:[g("f","Cara",[[0,"Sin expresión particular o sonrisa"],[1,"Muecas o ceño fruncido ocasional, retraído"],[2,"Temblor de mentón frecuente o constante, mandíbula apretada"]]),
     g("l","Piernas",[[0,"Posición normal o relajadas"],[1,"Inquietas, tensas"],[2,"Patadas o piernas recogidas"]]),
     g("a","Actividad",[[0,"Tranquilo, se mueve con normalidad"],[1,"Se retuerce, se balancea, tenso"],[2,"Arqueado, rígido o con sacudidas"]]),
     g("c","Llanto",[[0,"Sin llanto"],[1,"Gemidos o lloriqueo, quejas ocasionales"],[2,"Llanto continuo, gritos o sollozos, quejas frecuentes"]]),
     g("k","Consolabilidad",[[0,"Contento, relajado"],[1,"Se tranquiliza al tocarlo, abrazarlo o hablarle"],[2,"Difícil de consolar"]])],
  run:v => {
    const ids = ["f","l","a","c","k"]; if (ids.some(i => v[i] == null)) return "Marca los cinco ítems.";
    const t = ids.reduce((a, i) => a + v[i], 0);
    const c = t === 0 ? "relajado, sin dolor" : t <= 3 ? "dolor leve" : t <= 6 ? '<span class="w">dolor moderado</span>' : '<span class="w">dolor intenso</span>';
    return "FLACC " + big(t) + " · " + c + '<br><span class="small">Para niños que no saben expresar el dolor (2 meses-7 años). Analgesia por peso: <a href="#i-pp-tabla-por-peso-o-edad">Tabla por peso</a>.</span>';
  },
  src:"Merkel SI et al. (1997), escala FLACC. Práctica clínica consolidada (*)."
 }
});

/* ---------- LOTE 10 · Calculadoras pendientes (21/11/2026) ---------- */
Object.assign(CALCS, {
 "calculadoras|Escala FOUR": {
  f:[g("e","Respuesta ocular",[[4,"Ojos abiertos o los abre; sigue con la mirada o parpadea a la orden"],[3,"Ojos abiertos, pero no sigue con la mirada"],[2,"Cerrados; los abre a la voz fuerte"],[1,"Cerrados; los abre al dolor"],[0,"Siguen cerrados con el dolor"]]),
     g("m","Respuesta motora",[[4,"Pulgar arriba, puño o signo de la paz a la orden"],[3,"Localiza el dolor"],[2,"Flexión al dolor"],[1,"Extensión al dolor"],[0,"Sin respuesta al dolor o estatus mioclónico generalizado"]]),
     g("b","Reflejos de tronco",[[4,"Pupilares y corneales presentes"],[3,"Una pupila midriática y arreactiva"],[2,"Pupilares o corneales ausentes"],[1,"Pupilares y corneales ausentes"],[0,"Pupilares, corneales y tusígeno ausentes"]]),
     g("r","Respiración",[[4,"No intubado, patrón regular"],[3,"No intubado, Cheyne-Stokes"],[2,"No intubado, patrón irregular"],[1,"Intubado, respira por encima de la FR del respirador"],[0,"Respira a la FR del respirador o apnea"]])],
  run:v => {
    const ids = ["e","m","b","r"]; if (ids.some(i => v[i] == null)) return "Marca los cuatro componentes.";
    const t = ids.reduce((a, i) => a + v[i], 0);
    return "FOUR " + big(t + "/16") + " (E" + v.e + " M" + v.m + " B" + v.b + " R" + v.r + ")" +
      '<br><span class="small">A menor puntuación, peor nivel de consciencia; 0 en todo obliga a valorar muerte encefálica. A diferencia del GCS, se puntúa entero en el intubado y explora el tronco. Ver <a href="#i-calc-escala-de-coma-de-glasgow">GCS</a>.</span>';
  },
  src:"Wijdicks EF et al., Ann Neurol 2005 (escala FOUR). El TMU la cita como la escala más informativa en el paciente neurocrítico (cap. 3.4, coma)."
 },

 "calculadoras|GRACE": {
  f:[nm("ed","Edad","años","70"), nm("fc","FC","lpm","90"), nm("pas","PAS","mmHg","130"), nm("cr","Creatinina (si la tienes)","mg/dL",""),
     g("k","Killip",[[0,"I · sin insuficiencia cardiaca"],[20,"II · crepitantes o ingurgitación yugular"],[39,"III · edema agudo de pulmón"],[59,"IV · shock cardiogénico"]]),
     chk("pcr","Parada cardiaca al ingreso",39), chk("st","Desviación del ST",28),
     {id:"mk", t:"sel", l:"Marcadores cardiacos elevados", o:[["u","No se sabe (prehospitalario)"],["n","No"],["s","Sí"]]}],
  run:v => {
    if (!(v.ed > 0 && v.fc > 0 && v.pas > 0) || v.k == null) return "Mete edad, FC, PAS y Killip.";
    const band = (x, B, last) => { for (const [lim, p] of B) if (x < lim) return p; return last; };
    const pa = band(v.ed, [[30,0],[40,8],[50,25],[60,41],[70,58],[80,75],[90,91]], 100);
    const pf = band(v.fc, [[50,0],[70,3],[90,9],[110,15],[150,24],[200,38]], 46);
    const pp = band(v.pas, [[80,58],[100,53],[120,43],[140,34],[160,24],[200,10]], 0);
    const base = pa + pf + pp + v.k + (v.pcr ? 39 : 0) + (v.st ? 28 : 0) + (v.mk === "s" ? 14 : 0);
    let lo = base, hi = base, notes = [];
    if (v.cr > 0){ const pc = band(v.cr, [[0.4,1],[0.8,4],[1.2,7],[1.6,10],[2,13],[4,21]], 28); lo += pc; hi += pc; }
    else { lo += 1; hi += 28; notes.push("sin creatinina (1-28 puntos)"); }
    if (v.mk === "u"){ hi += 14; notes.push("marcadores desconocidos (0-14 puntos)"); }
    const M = [[60,"≤ 0,2"],[70,"0,3"],[80,"0,4"],[90,"0,6"],[100,"0,8"],[110,"1,1"],[120,"1,6"],[130,"2,1"],[140,"2,9"],[150,"3,9"],[160,"5,4"],[170,"7,3"],[180,"9,8"],[190,"13"],[200,"18"],[210,"23"],[220,"29"],[230,"36"],[240,"44"],[250,"≥ 52"]];
    const mort = s => { let r = M[0][1]; for (const [t, p] of M) if (s >= t) r = p; return r + " %"; };
    const cat = s => s > 140 ? '<span class="w">alto (&gt; 140)</span>' : s >= 110 ? "intermedio (110-140)" : "bajo";
    const head = lo === hi ? "GRACE " + big(lo) : "GRACE " + big(lo + "-" + hi);
    const risk = lo === hi ? "riesgo " + cat(lo) + " · muerte hospitalaria ≈ " + mort(lo) : (cat(lo) === cat(hi) ? "riesgo " + cat(lo) : "riesgo entre " + cat(lo) + " y " + cat(hi)) + " · muerte hospitalaria ≈ " + mort(lo) + " a " + mort(hi);
    return head + "<br>" + risk + (notes.length ? '<br><span class="small">Sale un rango: ' + notes.join(" y ") + ".</span>" : "") +
      '<br><span class="small">En el SCASEST, GRACE &gt; 140 es criterio de alto riesgo (ICP en &lt; 24 h) y 110-139, intermedio (TMU). Los criterios de muy alto riesgo (inestabilidad, arritmias graves, dolor refractario, descenso difuso del ST con ascenso en aVR) no dependen del GRACE: <a href="#i-pat-sca-sin-elevacion-del-st">SCASEST</a>.</span>';
  },
  src:"Granger CB et al., Arch Intern Med 2003 (GRACE de mortalidad hospitalaria): puntos y probabilidad de muerte según el nomograma reproducido en la guía AHA/ACC de SCASEST (†). Cortes de riesgo: TMU, cap. 1.9 (tabla de estratificación del SCASEST)."
 },

 "calculadoras|TIMI": {
  f:[chk("a","Edad ≥ 65 años",1), chk("b","≥ 3 factores de riesgo coronario (HTA, DLP, DM, tabaco, antecedentes familiares)",1), chk("c","Enfermedad coronaria conocida (estenosis ≥ 50 %)",1),
     chk("d","AAS en los últimos 7 días",1), chk("e","≥ 2 episodios de angina en 24 h",1), chk("f","Desviación del ST ≥ 0,5 mm",1), chk("g","Marcadores cardiacos elevados",1)],
  run:v => {
    const t = v._sum, R = ["4,7","4,7","8,3","13,2","19,9","26,2","40,9","40,9"];
    return "TIMI " + big(t + "/7") + " · muerte, IAM o revascularización urgente a 14 días ≈ " + (t >= 5 ? '<span class="w">' + R[t] + " %</span>" : R[t] + " %") +
      '<br><span class="small">Para el SCASEST. Sin troponina en la calle, el ítem de marcadores queda en blanco: el valor real puede ser un punto más. Estratificación de la guía: <a href="#i-calc-grace">GRACE</a>.</span>';
  },
  src:"Antman EM et al., JAMA 2000 (TIMI para AI/IAMSEST) (†). El TMU (cap. 1.9) remite a GRACE o TIMI para estratificar el pronóstico."
 },

 "calculadoras|FiO2 con gafas y Venturi": {
  f:[nm("l","Gafas nasales: flujo","L/min","2")],
  run:v => {
    let s = "";
    if (v.l > 0){
      const f = 21 + 4 * Math.min(v.l, 6);
      s = "FiO2 aproximada con gafas " + big("≈ " + Math.round(f) + " %") + (v.l > 6 ? ' <span class="w">(por encima de 6 L/min no sube más y seca la mucosa)</span>' : "") +
        '<br><span class="small">Unos 4 puntos por cada L/min sobre el 21 %. Es orientativa: cambia con la FR y el volumen corriente y con la boca abierta. Para el SpO2/FiO2: <a href="#i-calc-pafi-spfi-e-indice-rox">PaFi, SpFi e índice ROX</a>.</span><br>';
    } else s = "Mete el flujo de las gafas para estimar la FiO2.<br>";
    return s + '<span class="small"><b>Venturi</b>: FiO2 fija del 24 al 50 % según la válvula; pon el flujo que trae impreso esa válvula (cambia según el fabricante) y súbelo si respira muy rápido: el flujo extra no cambia la FiO2. El TMU usa 24-28 % en el EPOC, 28-35 % en el asma y hasta el 50 % a 10 L/min.<br><b>Reservorio</b>: a 15 L/min, la FiO2 más alta sin ventilador (≈ 60-80 %*). Por encima de eso: <a href="#i-tec-oxigenoterapia-de-alto-flujo">alto flujo</a>, <a href="#i-tec-cpap">CPAP</a> o <a href="#i-pat-ventilacion-no-invasiva">VMNI</a>.</span>';
  },
  src:"Práctica clínica consolidada (*): regla de +4 % por L/min en gafas nasales (hasta 6 L/min). TMU, caps. 2.1, 2.2 y 2.5 (Venturi al 28-35 % en el asma, al 24-28 % en el EPOC y al 50 % a 10 L/min) y cap. 10.2 (reservorio a 15 L/min). Los flujos de cada válvula Venturi dependen del fabricante."
 },

 "calculadoras|Canadian C-Spine": {
  f:[{id:"el", t:"sel", l:"¿Alerta (GCS 15) y estable, traumatismo de menos de 48 h?", o:[["s","Sí"],["n","No"]]},
     chk("h1","Alto riesgo · edad ≥ 65 años",1), chk("h2","Alto riesgo · mecanismo peligroso (caída ≥ 1 m o 5 escalones, carga axial, tráfico a alta velocidad, vuelco o eyección, bicicleta, vehículo recreativo motorizado)",1), chk("h3","Alto riesgo · parestesias en las extremidades",1),
     chk("l1","Bajo riesgo · alcance trasero simple",1), chk("l2","Bajo riesgo · sentado al valorarlo",1), chk("l3","Bajo riesgo · ha caminado en algún momento",1), chk("l4","Bajo riesgo · dolor cervical de aparición diferida",1), chk("l5","Bajo riesgo · sin dolor en la línea media cervical",1),
     {id:"rot", t:"sel", l:"¿Rota activamente el cuello 45° a ambos lados?", o:[["x","No valorado"],["s","Sí"],["n","No"]]}],
  run:v => {
    if (v.el === "n") return '<span class="w">No aplicable</span>: la regla solo vale en el paciente alerta y estable. Restricción de movimiento según la clínica: <a href="#i-pat-trauma-raquimedular">Trauma raquimedular</a>.';
    if (v.h1 || v.h2 || v.h3) return '<span class="w">Factor de alto riesgo</span>: no se puede descartar lesión cervical. Restricción de movimiento e imagen en el hospital.';
    if (!(v.l1 || v.l2 || v.l3 || v.l4 || v.l5)) return '<span class="w">Ningún factor de bajo riesgo</span>: no explores la movilidad. Restricción de movimiento e imagen.';
    if (v.rot === "s") return okv("Lesión cervical descartada clínicamente") + ": sin alto riesgo, con un factor de bajo riesgo y rota 45° a ambos lados. No precisa inmovilización ni imagen.";
    if (v.rot === "n") return '<span class="w">No rota 45°</span>: restricción de movimiento e imagen.';
    return "Sin alto riesgo y con factor de bajo riesgo: pídele que rote activamente el cuello 45° a cada lado.";
  },
  src:"Stiell IG et al., JAMA 2001 (regla canadiense de columna cervical); validada para su uso por técnicos de emergencias (*). Alternativa: NEXUS."
 },

 "calculadoras|Trauma Score revisado": {
  f:[nm("gcs","GCS","3-15","15"), nm("pas","PAS","mmHg","120"), nm("fr","FR","rpm","16")],
  run:v => {
    if (!(v.gcs >= 3 && v.gcs <= 15) || !(v.pas >= 0) || !(v.fr >= 0)) return "Mete GCS (3-15), PAS y FR.";
    const cg = v.gcs >= 13 ? 4 : v.gcs >= 9 ? 3 : v.gcs >= 6 ? 2 : v.gcs >= 4 ? 1 : 0;
    const cp = v.pas > 89 ? 4 : v.pas >= 76 ? 3 : v.pas >= 50 ? 2 : v.pas >= 1 ? 1 : 0;
    const cf = (v.fr >= 10 && v.fr <= 29) ? 4 : v.fr > 29 ? 3 : v.fr >= 6 ? 2 : v.fr >= 1 ? 1 : 0;
    const t = cg + cp + cf, w = 0.9368*cg + 0.7326*cp + 0.2908*cf;
    return "T-RTS " + big(t + "/12") + " (GCS " + cg + " · PAS " + cp + " · FR " + cf + ")" + (t < 12 ? ' <span class="w">· trauma potencialmente grave</span>' : "") +
      "<br>RTS ponderado " + okv(out(Math.round(w*100)/100)) +
      '<br><span class="small">El T-RTS (triaje) suma los códigos; por debajo de 12, el criterio clásico es llevarlo a un centro de trauma*. El RTS ponderado (0-7,84) se usa con fines pronósticos.</span>';
  },
  src:"IGESAN, Guía de práctica clínica para el manejo del trauma grave, anexo 8.13 (tabla del RTS, fuente SEMICYUC) y recomendación de valorar la hemorragia en prehospitalaria con el T-RTS. Pesos del RTS ponderado (Champion 1989) y corte de triaje: práctica consolidada (*)."
 },

 "calculadoras|Escala ABC (transfusión masiva)": {
  f:[chk("p","Mecanismo penetrante",1), chk("s","PAS ≤ 90 mmHg",1), chk("f","FC ≥ 120 lpm",1), chk("e","eFAST positivo (líquido libre)",1)],
  run:v => v._sum >= 2 ?
    "ABC " + big(v._sum + "/4") + ' · <span class="w">probable transfusión masiva</span>: preaviso de hemorragia masiva, ácido tranexámico y control del sangrado (<a href="#i-pat-hemorragia-exanguinante">Hemorragia exanguinante</a>, <a href="#i-pat-shock-abordaje-inicial">Shock</a>).' :
    "ABC " + big(v._sum + "/4") + ' · por debajo del umbral (≥ 2). Repítela si cambian las constantes.<br><span class="small">No dice si necesita sangre, sino si necesitará protocolo de transfusión masiva. La USVA no lleva ecógrafo: sin eFAST, cuentan los otros tres criterios.</span>',
  src:"Nunez TC et al., J Trauma 2009 (Assessment of Blood Consumption) (*). Umbral ≥ 2 de 4."
 },

 "calculadoras|Ramsay": {
  f:[g("r","Nivel",[[1,"1 · Ansioso, agitado o inquieto"],[2,"2 · Colaborador, orientado y tranquilo"],[3,"3 · Somnoliento, responde a la voz normal"],[4,"4 · Dormido, respuesta rápida a la voz fuerte o a un toque leve en el entrecejo"],[5,"5 · Dormido, respuesta lenta a la voz fuerte o al toque en el entrecejo"],[6,"6 · Sin respuesta"]])],
  run:v => v.r == null ? "Elige el nivel." :
    "Ramsay " + big(v.r) + (v.r === 1 ? ' · <span class="w">infrasedado</span>' : v.r >= 5 ? " · sedación profunda" : "") +
    '<br><span class="small">2-3 suele bastar para sedación consciente; 4-5 en el paciente ventilado*. Escala más fina para titular: <a href="#i-calc-rass">RASS</a>.</span>',
  src:"TMU, cap. 17.16 (escala de sedación de Ramsay). Objetivos por nivel: práctica consolidada (*)."
 },

 "calculadoras|Nomograma de Rumack-Matthew": {
  f:[nm("h","Horas desde la ingesta","h","4"), nm("c","Paracetamol en sangre","µg/mL",""),],
  run:v => {
    const P = [[4,150],[6,100],[8,80],[10,50],[12,30],[14,20],[16,10],[18,7],[20,6],[22,5],[24,4]];
    if (!(v.h > 0)) return "Mete las horas desde la ingesta.";
    if (v.h < 4) return '<span class="w">Antes de 4 h el nivel no es interpretable.</span> Si la dosis es tóxica (≥ 7,5 g o ≥ 150 mg/kg) y no vas a tener nivel a tiempo, inicia NAC.';
    if (v.h > 24) return '<span class="w">Fuera del nomograma (&gt; 24 h)</span>: NAC si hay citólisis o paracetamol detectable*, o si hay dudas.';
    let i = 0; while (i < P.length - 1 && P[i+1][0] < v.h) i++;
    const [h0, c0] = P[i], [h1, c1] = P[Math.min(i+1, P.length-1)];
    const line = h1 === h0 ? c0 : Math.exp(Math.log(c0) + (Math.log(c1) - Math.log(c0)) * (v.h - h0) / (h1 - h0));
    let s = "Línea de tratamiento a las " + out(v.h) + " h: " + big("≈ " + out(Math.round(line)) + " µg/mL");
    if (v.c >= 0 && v.c !== "" && v.c != null && !isNaN(v.c)) s += v.c >= line ? '<br><span class="w">Nivel por encima de la línea: N-acetilcisteína</span>' : "<br>Nivel por debajo de la línea.";
    return s + '<br><span class="small">µg/mL = mg/L. Trata también si hay citólisis, si no se conoce la hora o no hay nivel, y en ingestas repetidas con nivel ≥ 10 µg/mL. Ante la duda, NAC. Pauta: <a href="#i-pat-paracetamol">Paracetamol</a>.</span>';
  },
  src:"TMU, cap. 10.2 (intoxicación por paracetamol: dosis tóxica, indicaciones de NAC y tabla 10.2-1, nomograma de 150 µg/mL). Interpolación logarítmica entre los puntos de la tabla."
 }
});
