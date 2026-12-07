/* ---------- Capítulos redactados ----------
   Clave: "seccion|Título exacto del índice".
   Cada bloque: {h:"Título del bloque", b:"HTML"} o {h, f: () => "HTML que usa KG (peso actual)"}.
   src: fuentes; upd: fecha de la última revisión. */
const CHAPTERS = {
 "patologias|Anafilaxia": {
  upd:"20/11/2026",
  rel:["far-adrenalina", "far-noradrenalina", "far-glucagon", "far-dexclorfeniramina", "far-corticoides", "far-broncodilatadores", "calc-perf"],
  src:"Protocolo para el manejo de la anafilaxia, IGESAN (Ministerio de Defensa, 2022), basado en la guía GALAXIA 2016 · Tu hoja «Fármacos SVA · adulto 80 kg» (3/11/2026).",
  blocks:[
   {h:"Valorar", b:`<p>Cuadro de inicio brusco y progresión rápida. Basta uno de estos criterios:</p>
<ol><li><b>Piel o mucosas</b> (urticaria, prurito, eritema, edema de labios, lengua o úvula) <b>y</b> compromiso respiratorio o hipotensión/hipoperfusión.</li>
<li>Tras exposición a un alérgeno probable, <b>dos o más</b> de: piel o mucosas, compromiso respiratorio, hipotensión o hipoperfusión, síntomas digestivos persistentes (dolor cólico, vómitos).</li>
<li><b>Hipotensión</b> tras exposición a un alérgeno conocido: PAS &lt; 90 mmHg o caída &gt; 30 % de la basal.</li></ol>
<p class="small">Hipoperfusión: hipotonía, síncope, incontinencia.</p>`},
   {h:"Tratar (adulto)", f:() => {
     const im = Math.min(0.5, 0.01*KG);
     return `<ol><li>Retira el alérgeno si se puede. Decúbito supino; semiincorporado si predomina la dificultad respiratoria.</li>
<li><b>Adrenalina IM</b> en la cara anterolateral del muslo, sin retrasarla: 0,01 mg/kg, máx 0,5 mg → <span class="v">${out(im)} mg = ${out(im)} mL</span> de 1 mg/mL. Repite cada 5-15 min si no responde.</li>
<li>O2 a alto flujo con mascarilla con reservorio (10-15 l/min), objetivo SpO2 &gt; 95 %.</li>
<li>Vía venosa y <b>fluidos rápidos</b>: 1-2 l/h de cristaloide.</li>
<li>Broncoespasmo: salbutamol 5 mg + ipratropio 0,5 mg nebulizados.</li>
<li><b>Refractaria</b> a varias dosis IM y fluidos: perfusión de adrenalina 1 mg en 100 mL SSF (10 µg/mL). Tu hoja: 40-80 mL/h. El protocolo arranca con 0,5-1 mL/kg/h → <span class="v">${rngO(0.5*KG, 1*KG)} mL/h</span>, máx 6 mL/kg/h; retírala poco a poco vigilando recurrencias.</li>
<li>Con <b>betabloqueantes</b> y mala respuesta a la adrenalina: glucagón 1-2 mg IV/IM en 5 min.</li>
<li>Hipotensión que persiste: noradrenalina (ver la ficha más abajo, en Relacionado). Bradicardia: atropina 0,5-1 mg, hasta 3 mg.</li>
<li><b>Segunda línea</b>, nunca en lugar de la adrenalina: dexclorfeniramina 5 mg IV lento (5-10 mg en reacción grave) y metilprednisolona 1-2 mg/kg IV → <span class="v">${rngO(KG, 2*KG)} mg</span>, o hidrocortisona 100-200 mg.</li></ol>`;}},
   {h:"Monitorizar", b:`<p>ECG continuo, TA, FC, FR y SpO2. Revalora el ABCDE tras cada dosis.</p>
<p>Necesita observación al menos 6-8 h desde la resolución y 12-24 h si fue grave o refractaria: se traslada siempre.</p>`},
   {h:"Notas", b:`<p class="w">Adrenalina IV en bolo solo en PCR o en hipotensión que no responde a fluidos ni a varias dosis IM: riesgo de taquiarritmias e isquemia.</p>
<p>Antihistamínicos y corticoides son segunda línea; no hay evidencia sólida sobre la dosis óptima de corticoide.</p>
<p>En el SUC no hay válvula a demanda: el máximo es la mascarilla con reservorio.</p>`}
  ]
 },


 "equipos|Hamilton T1 (HEMS)": {upd:"2/11/2026", fromHems:true, src:"Tu «Chuleta Hamilton T1 — HEMS» (2/11/2026). Fuentes por apartado dentro de cada bloque."}
};

/* ================= LOTE 1 · Tiempo-dependientes y SVA (21/11/2026) ================= */
const LK = (id, t) => '<a href="#i-' + id + '">' + t + "</a>";
const NAmLh = d => d*KG*60/50;            // noradrenalina de tu hoja: 1 amp Braun (5 mg) en 100 mL ≈ 50 µg/mL
const TNK = kg => kg < 60 ? 30 : kg < 70 ? 35 : kg < 80 ? 40 : kg < 90 ? 45 : 50;

Object.assign(CHAPTERS, {

 "patologias|Codican: SCA con elevación del ST": {
  upd:"21/11/2026",
  src:"Protocolo para el manejo inicial del síndrome coronario, IGESAN (Defensa, 2023), apdos. 6.1, 6.3, 6.4 y anexo 11.9 · Terapéutica médica en Urgencias (TMU), cap. 1.9 (tablas 1.9-1, 1.9-2 y 1.9-4, fig. 1.9-1) · Tus notas del SUC (Tenerife y Gran Canaria) · Tu hoja de fármacos.",
  blocks:[
   {h:"Valorar", b:`<p>Dolor torácico opresivo, de pesadez o quemazón, de más de 20 min, irradiado a brazo izquierdo, cuello, mandíbula o espalda. Cortejo vegetativo. Equivalentes: disnea, epigastralgia, náuseas, síncope.</p>
<ol><li><b>ECG de 12 derivaciones en menos de 10 min</b> desde el primer contacto. Repite con cada episodio de dolor.</li>
<li><b>SCACEST:</b> elevación persistente del ST (≥ 20 min) en ≥ 2 derivaciones contiguas, ≥ 1 mm en el punto J. En V2-V3: ≥ 2 mm en hombres ≥ 40 años, ≥ 2,5 mm en hombres &lt; 40 y ≥ 1,5 mm en mujeres.</li>
<li>Sospecha de infarto posterior: V7-V9. Inferior: V3R-V4R para ver el VD.</li>
<li><b>BRIHH</b> (previo o nuevo) o ritmo de marcapasos con isquemia en curso: trátalo como SCACEST. Ayudan los criterios de Sgarbossa modificados. Ver ${LK("pru-equivalentes-de-scacest","Equivalentes de SCACEST")}.</li></ol>
<p>Gravedad: ${LK("calc-killip-kimball","Killip-Kimball")}.</p>`},
   {h:"Tratar", f:() => {
     const t = TNK(KG), hLo = Math.min(5000, 50*KG), hHi = Math.min(5000, 70*KG);
     return `<ol><li>Monitor-desfibrilador conectado. Reposo semiincorporado. VVP, mejor en el brazo izquierdo.</li>
<li>O2 solo si SpO2 &lt; 90 %, objetivo &gt; 95 %.</li>
<li><b>AAS</b> 300 mg VO masticado. Sin vía oral: acetilsalicilato de lisina <span class="v">450 mg IV = ½ vial de 900 mg</span>.</li>
<li><b>Segundo antiagregante (SUC)</b>: ticagrelor <span class="v">180 mg VO</span>.</li>
<li><b>Anticoagulación según la isla:</b><ul>
<li><b>Tenerife</b>: <span class="w">sin heparina</span> antes de hemodinámica. Atorvastatina <span class="v">80 mg VO</span>.</li>
<li><b>Gran Canaria</b>: heparina sódica 50-70 UI/kg, máx 5.000 UI → <span class="v">${rngO(hLo, hHi)} UI = ${rngO(hLo/1000, hHi/1000)} mL</span> de heparina 1 % (1.000 UI/mL) IV.</li></ul></li>
<li><b>Dolor</b>: nitroglicerina SL 0,4 mg (1 pulsación) c/5-10 min, máx 3 dosis, si PAS &gt; 90 mmHg. <span class="w">No la des en el IAM inferior con afectación del VD, ni si ha tomado inhibidores de la PDE-5 en las últimas 24 h (tadalafilo, 36 h).</span> Si persiste, hay ICA o HTA: perfusión de 5 mg en 50 mL (100 µg/mL), 10-200 µg/min → <span class="v">6-120 mL/h</span>. Si sigue el dolor: morfina diluida a 1 mg/mL, 3-5 mg → <span class="v">3-5 mL</span> c/10-15 min, máx 15 mg.</li>
<li>Ansiedad que no cede con la morfina: lorazepam <span class="v">1 mg SL</span> o alprazolam <span class="v">0,5 mg SL</span>.</li>
<li><b>Reperfusión</b>. Si la ICPp se puede hacer en ≤ 120 min desde el diagnóstico, es la de elección. Sobre todo en IAM anterior extenso, Killip III-IV, contraindicación de fibrinólisis, más de 6 h de evolución o PCR recuperada con ST elevado.</li>
<li>Si la ICPp tardaría más de 120 min, el dolor dura menos de 12 h y no hay contraindicaciones: <b>fibrinólisis</b> en los 10 min siguientes al diagnóstico.<ul>
<li><b>Tenecteplasa</b> (1 mL = 5 mg = 1.000 UI) en bolo único de 5-10 s: a ${out(KG)} kg → <span class="v">${t} mg = ${out(t/5)} mL</span>. A partir de 75 años, la mitad: <span class="v">${out(t/2)} mg = ${out(t/10)} mL</span>.</li>
<li>Con la tenecteplasa, si tiene menos de 75 años: enoxaparina <span class="v">30 mg IV</span> y, a los 15 min, 1 mg/kg SC → <span class="v">${out(Math.min(100, KG))} mg SC</span> (máx 100 mg). Si tiene 75 o más: sin bolo, 0,75 mg/kg SC → <span class="v">${out(0.75*KG)} mg SC</span>.</li>
<li>Después, traslado a un centro con ICP.</li></ul></li>
<li>Comunica a la Sala el ECG y la hora de inicio del dolor para activar el Codican.</li></ol>`;}},
   {h:"Contraindicaciones de la fibrinólisis", b:`<p><b>Absolutas:</b> sangrado activo o diátesis hemorrágica; hemorragia intracerebral previa; ictus isquémico en los 3 meses previos (salvo en las primeras 4,5 h); TCE o traumatismo facial en 3 meses; cirugía intracraneal o medular en 2 meses; malformación vascular cerebral; neoplasia intracraneal maligna; disección aórtica (o su sospecha); HTA grave no controlada.</p>
<p><b>Relativas:</b> TA &gt; 180/110; ictus de hace más de 3 meses; cirugía mayor en 3 semanas; RCP traumática o de más de 10 min; sangrado interno en 2-4 semanas; endocarditis o pericarditis; punciones no compresibles; úlcera activa; anticoagulantes (sobre todo ACOD); embarazo; demencia.</p>`},
   {h:"Monitorizar", b:`<p>ECG continuo con el desfibrilador listo: la FV precoz es la principal causa de muerte en la primera hora. TA, FC, SpO2 y dolor. ECG seriados con cada dolor.</p>
<p>Tras la fibrinólisis, signos de reperfusión: el ST baja más del 50 % a los 60-90 min, cede el dolor y aparecen arritmias de reperfusión. Si no es eficaz o se reocluye: ICP de rescate inmediata.</p>
<p>Vigila signos de insuficiencia cardiaca y shock: ${LK("calc-killip-kimball","Killip")}.</p>`},
   {h:"Notas", b:`<p><b>Tenerife</b> (incluido el Hospital del Norte): sin heparina y con atorvastatina. <b>Gran Canaria</b>: con heparina. En extrahospitalaria se usan AAS y ticagrelor. Datos tuyos, pendientes del protocolo Codican del SUC.</p>
<p>Otras opciones de las fuentes: prasugrel 60 mg (no si ictus o AIT previo). Clopidogrel si va a fibrinólisis, toma anticoagulante oral o tiene alto riesgo hemorrágico: 600 mg si va a ICPp; con fibrinólisis, 300 mg (&lt; 75 años) o 75 mg (&gt; 75) (TMU, tabla 1.9-2).</p>
<p><b>Discrepancias:</b> acetilsalicilato de lisina IV, 450 mg (IGESAN) frente a 150 mg (TMU). Heparina, 50-70 UI/kg con máx 5.000 (IGESAN, SCACEST) frente a 70-100 UI/kg en la ICPp (TMU). IGESAN pauta además una perfusión de 12-15 UI/kg/h (máx 1.000 UI/h), pero no da dilución. Tenecteplasa: TMU no reduce la dosis en mayores de 75 y sus tramos de peso se solapan; se sigue IGESAN. O2: IGESAN también lo indica en la insuficiencia cardiaca.</p>
<p><b>Pendiente del protocolo Codican del SUC:</b> criterios de activación, hospitales de destino por isla y en qué casos fibrinoliza la USVA. IGESAN se basa en las guías ESC 2017 y 2020; la ESC 2023 no está en el proyecto.</p>`}
  ]
 },

 "patologias|Código ictus": {
  upd:"21/11/2026",
  src:"TMU, cap. 3.1 (tablas 3.1-1 a 3.1-5) y anexo 17.15 · ERC 2025, resumen ejecutivo (primeros auxilios: escalas de ictus) · Tus notas del SUC (activación por la Sala, FAST y Cincinnati) · Tu hoja de fármacos. FAST y RACE no están en los documentos (*).",
  blocks:[
   {h:"Valorar", b:`<p>Déficit neurológico focal brusco: asimetría facial, debilidad de un brazo o una pierna, trastorno del habla o del lenguaje, alteración visual o ataxia.</p>
<ol><li><b>Detección</b>: FAST${S} (cara, brazo, habla, hora) y ${LK("calc-escala-de-cincinnati","Cincinnati")}.</li>
<li><b>Gran vaso</b>: ${LK("calc-escala-race","RACE")}${S}. Una puntuación ≥ 5 sugiere oclusión de gran vaso.</li>
<li><b>Gravedad</b>: ${LK("calc-nihss","NIHSS")} y ${LK("calc-escala-de-coma-de-glasgow","GCS")}.</li>
<li><b>Situación basal</b>: ${LK("calc-escala-de-rankin-modificada","Rankin modificada")}.</li>
<li><b>Hora de inicio</b> o última vez que se le vio bien. En el ictus del despertar cuenta la última vez que alguien confirmó que estaba en su situación basal.</li>
<li><b>Glucemia capilar siempre.</b> La hipoglucemia imita un ictus.</li></ol>
<p class="small">Activación en el SUC: la hace la Sala ante una alta sospecha. Acude el recurso más cercano, salvo que el paciente necesite soporte vital avanzado.</p>`},
   {h:"Tratar", b:`<ol><li>ABC. Cabecera a 30°, retira la prótesis dental.</li>
<li><b>Glucemia</b>. Si hay hipoglucemia, corrígela: glucosa 50 % <span class="v">40 mL = 20 g IV</span> (ver ${LK("pat-hipoglucemia","Hipoglucemia")}).</li>
<li>O2 solo si SpO2 &lt; 95 %, con gafas a 2-4 L/min. Si GCS ≤ 8 o pierde los reflejos protectores: IOT, con fármacos que no suban la PIC (propofol, midazolam o etomidato; ver ${LK("pat-secuencia-rapida-de-intubacion","SRI")}).</li>
<li>VVP en el brazo no parético. SSF si hace falta. <span class="w">Nada de sueros glucosados</span> ni punciones arteriales.</li>
<li><b>TA</b>. Si no es candidato a trombólisis, no la bajes salvo PAS &gt; 220 o PAD &gt; 120. Si es candidato, bájala si supera 185/110. Labetalol (100 mg/20 mL): <span class="v">20 mg = 4 mL en 2 min</span>; luego 20-80 mg c/10 min, máx 300 mg.</li>
<li>Fiebre &gt; 38 °C: paracetamol <span class="v">1 g IV</span>.</li>
<li><b>Anota para el hospital</b>: hora de inicio, Rankin previo, NIHSS o RACE, anticoagulante (cuál y a qué hora fue la última toma), cirugías, traumatismos y sangrados recientes. Deja un teléfono de un testigo o familiar${S}.</li>
<li><b>Traslado sin demora</b> al hospital que indique la Sala. Si RACE ≥ 5${S}, hospital con trombectomía.</li></ol>`},
   {h:"Ventanas y criterios hospitalarios", b:`<ul><li><b>Trombólisis IV</b>: ictus isquémico con déficit discapacitante y &lt; 4,5 h de evolución. Entre 3 y 4,5 h se individualiza si tiene &gt; 80 años, NIHSS &gt; 25, toma ACO o tiene diabetes e ictus previo. Ictus del despertar: solo con prueba de penumbra.</li>
<li><b>Contraindican</b>: hemorragia intracraneal; AVK con INR &gt; 1,7; ACOD bien tomados (salvo que se demuestre que no está anticoagulado o más de 48 h sin tomarlos); HBPM a dosis terapéutica en 24 h; TCE grave en 3 meses; plaquetas &lt; 100.000; PAS ≥ 185 o PAD ≥ 110 que no se controla; endocarditis o disección aórtica; sangrado activo.</li>
<li><b>Trombectomía</b>: oclusión de ACI, M1 o basilar; hasta 6 h (24 h en casos seleccionados; hasta 48 h en territorio posterior); Rankin basal 0-1; NIHSS &gt; 5; ASPECTS &gt; 5.</li>
<li>Los antiagregantes no excluyen la fibrinólisis.</li></ul>`},
   {h:"Monitorizar", b:`<p>TA, glucemia, SpO2, temperatura y ECG (busca FA). Reevalúa GCS y NIHSS o RACE en el traslado: el deterioro neurológico, la cefalea brusca o los vómitos hacen pensar en hemorragia o en hipertensión intracraneal.</p>`},
   {h:"Notas", b:`<p><b>De momento no hay protocolo de código ictus del SUC.</b> Cuando aparezca, se coteja. Pendientes: criterios de activación, edad y Rankin límite, ventana y hospital de trombectomía de cada isla.</p>
<p>El punto de corte de RACE (≥ 5) y la regla FAST no están en los documentos${S}. La NIHSS y la escala de Rankin salen de TMU.</p>
<p><b>Discrepancia</b> en la tenecteplasa para el ictus (no la da la USVA): TMU 0,4 mg/kg; la tabla de fármacos del HUGCDN, 0,25 mg/kg con máx 25 mg.</p>`}
  ]
 },

 "patologias|Sepsis y shock séptico": {
  upd:"21/11/2026",
  src:"TMU, cap. 9.7 (tablas 9.7-1 y 9.7-2) y cap. 1.6 · Tu hoja de fármacos (noradrenalina, dobutamina, corticoides) · Tus notas del SUC (antibióticos de la USVA).",
  blocks:[
   {h:"Valorar", b:`<p><b>Sepsis</b>: disfunción orgánica por una respuesta desproporcionada a una infección (SOFA ≥ 2 puntos sobre la basal).</p>
<ol><li>Cribado: ${LK("calc-qsofa","qSOFA")} (FR ≥ 22, PAS ≤ 100 y alteración de la consciencia). Con 2 o más, riesgo de mala evolución. También ${LK("calc-news2","NEWS2")}.</li>
<li><b>Shock séptico</b>: necesita vasopresores para una PAM ≥ 65 mmHg y tiene lactato ≥ 2 mmol/L sin hipovolemia. En la calle: hipotensión que no responde a fluidos.</li>
<li>Busca el foco y los que necesitan drenaje o retirada: obstrucción urinaria o biliar, absceso, empiema, tejido necrótico, catéter o sonda.</li></ol>`},
   {h:"Tratar", f:() => `<ol><li>O2 para SpO2 &gt; 92 %.</li>
<li>Dos vías venosas de calibre grueso.</li>
<li><b>Fluidos</b>: cristaloide 20-30 mL/kg en 30 min → <span class="v">${rngO(20*KG, 30*KG)} mL</span>. TMU 9.7 lo concreta en SSF 1.000 mL en 30 min y luego 1.000 mL/h hasta una PAM ≥ 65. Tras mucho SSF, pasa a solución balanceada (Ringer lactato). Reevalúa tras cada carga: crepitantes, SpO2, FR y TA (líneas B y VCI si hay ecografía).</li>
<li><b>Noradrenalina</b> si la PAM sigue por debajo de 65 tras los fluidos (antes si la hipotensión es grave). Empieza a 0,1-0,15 µg/kg/min y sube hasta 0,5-0,75. Con 1 amp Braun (5 mg) en 100 mL SG5% ≈ 50 µg/mL: inicio <span class="v">${rngO(NAmLh(0.1), NAmLh(0.15))} mL/h</span>; techo <span class="v">${rngO(NAmLh(0.5), NAmLh(0.75))} mL/h</span>.</li>
<li><b>Refractario</b>: valora la función cardiaca (clínica, ECG; ecografía en el hospital). Si hay disfunción del VI: dobutamina 5 µg/kg/min (1 mg/mL) → <span class="v">${out(5*KG*60/1000)} mL/h</span>. Si es vasodilatación: adrenalina o hidrocortisona <span class="v">200 mg IV</span>.</li>
<li><b>Ventilación</b>: VMNI si la hipoxemia es leve o moderada, el paciente está estable y protege la vía aérea. IOT si SpO2 &lt; 90 % con FiO2 al 100 %, FR &gt; 30, tiraje o encefalopatía.</li>
<li><b>Antibiótico en la primera hora</b>, sin retrasarlo por los hemocultivos. Avisa al hospital para que lo tenga preparado.</li></ol>`},
   {h:"Monitorizar", b:`<p>Objetivos: PAM ≥ 65 mmHg, diuresis ≥ 0,5 mL/kg/h, SpO2 ≥ 92 % y lactato &lt; 2 mmol/L. Vigila FC, FR, consciencia, relleno capilar, temperatura y glucemia.</p>`},
   {h:"Notas", b:`<p><b>Antibióticos en la USVA</b> (tus notas): cefazolina, gentamicina y clindamicina, pensados para las fracturas abiertas. Ninguno es la pauta empírica de foco desconocido de TMU, que es piperacilina-tazobactam 4,5 g/8 h o meropenem 2 g/8 h. Por eso la prioridad es el traslado precoz con preaviso.</p>
<p><b>Discrepancia</b> dentro de TMU: la carga es de 1.000 mL en 30 min en el cap. 9.7 y de 20-30 mL/kg en el 1.6.</p>
<p>TMU cita la Surviving Sepsis Campaign 2012 y Sepsis-3 (2016). La SSC 2021 y el protocolo de sepsis del SCS o del SUC no están en el proyecto.</p>`}
  ]
 },

 "patologias|Trauma grave": {
  upd:"21/11/2026",
  src:"Memorándum del Código Politrauma Canarias (CPC), SUC-HUC, 8/9/2026, con el documento 01 y el resumen de acciones extrahospitalarias 2024 · Guía de práctica clínica para el manejo del trauma grave, IGESAN, apdos. 7.1.4-7.1.6 · ERC 2025, Circunstancias especiales · 2025 Ranger Medic Handbook (TXA) · TMU, cap. 8.2 · Tu hoja de fármacos.",
  blocks:[
   {h:"Valorar", b:`<p>Clasifica con el <b>CPC</b> y comunica un solo código, el más grave. Detalle completo en SUC › Protocolo de trauma grave.</p>
<ul><li><b>Código 0, fisiológico</b>. C: PCR; TAS &lt; 70 o sin pulsos periféricos; TAS 70-90, índice de shock &gt; 1, FC &gt; 130 o &lt; 50; en mayores de 65, TAS 90-110 o FC 90-130. D: midriasis; GCS ≤ 8; GCS 9-13. B: vía aérea no resuelta; FR &lt; 10 o &gt; 29; necesidad de soporte ventilatorio o SatO2 &lt; 90.</li>
<li><b>Código 1, anatómico</b>: pelvis, 2 o más fracturas de huesos largos, amputación proximal, extremidad catastrófica, déficit neurológico, heridas penetrantes, tórax inestable, sospecha de lesión cardiotorácica, fractura de cráneo abierta o hundida, quemaduras graves.</li>
<li><b>Códigos 2, 3 y 4</b>: mecanismo, paciente especial (&gt; 55 años, &lt; 15 años, embarazo &gt; 20 semanas, anticoagulación, betabloqueantes, diálisis) y decisión clínica.</li></ul>
<p>Calculadora: ${LK("calc-pam-e-indice-de-shock","PAM e índice de shock")}.</p>`},
   {h:"Tratar", f:() => `<ol><li>Seguridad de la escena. <b>Hemorragia exanguinante primero.</b> Compresión directa. Si no basta, <b>torniquete</b> sobre la piel, 5-7 cm por encima de la herida. Anota la hora y no lo aflojes hasta el tratamiento definitivo. Si sigue sangrando, pon un segundo torniquete por encima. En zonas no torniquetables: hemostático con 3 min de presión y empaquetado.</li>
<li><b>Faja pélvica</b> ante la mínima sospecha de fractura de pelvis, a la altura de los trocánteres mayores, y ata los tobillos en rotación interna (las rodillas si los tobillos están lesionados). Pelvis abierta: empaqueta y pon la faja encima.</li>
<li><b>A y B</b>: vía aérea con control cervical. SatO2 94-96 %. Si hay neumotórax a tensión: ${LK("tec-descompresion-con-aguja","descompresión")} o ${LK("tec-toracostomia-digital","toracostomía digital")}.</li>
<li><b>C</b>: dos VVP de calibre grueso; si no se consiguen, IO.</li>
<li><b>Ácido tranexámico</b> ante la sospecha de sangrado masivo (código 0 C), dentro de las 3 h. <b>SUC: 2 g IV</b> = <span class="v">4 amp de 500 mg/5 mL = 20 mL</span>.</li>
<li><b>Hipotensión permisiva</b>: TAS 80-90 mmHg o PAM 65 mmHg. Con TCE: TAS &gt; 100 y PAM 80. Ringer lactato <span class="v">300 mL en 20 min</span> (con TCE, SSF) y reevalúa. Si hace falta, 20-25 mL/kg en 15-20 min → <span class="v">${rngO(20*KG, 25*KG)} mL</span>. <span class="w">Nunca hidroxietilalmidón.</span></li>
<li>Si no responde a fluidos y el traslado es largo: <b>noradrenalina</b> 0,1-0,5 µg/kg/min → <span class="v">${rngO(NAmLh(0.1), NAmLh(0.5))} mL/h</span> (1 amp Braun en 100 mL ≈ 50 µg/mL).</li>
<li><b>Analgesia</b>: fentanilo 0,5-1 µg/kg → <span class="v">${rngO(0.5*KG, KG)} µg = ${rngO(0.5*KG/50, KG/50)} mL</span> de 50 µg/mL, o ketamina (ver ${LK("pat-sedoanalgesia","Sedoanalgesia")}).</li>
<li><b>Hipotermia</b>: evítala (&lt; 35 °C) con mantas y fluidos calientes.</li>
<li><b>Fracturas abiertas</b>: antibiótico en ruta. Cefazolina <span class="v">2 g</span> + gentamicina <span class="v">240 mg</span>. Si es alérgico a la penicilina: clindamicina <span class="v">600 mg</span> + gentamicina <span class="v">240 mg</span>.</li>
<li><b>Activa el CPC a través de la Sala</b> con código y subcódigos, criterios relevantes, MIST, medio de traslado y hora estimada de llegada (HH:MM). El recurso no llama al hospital.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, SpO2, EtCO2, GCS y pupilas, temperatura, respuesta a los fluidos, hora y eficacia de los torniquetes. Reevalúa el ABCDE tras cada intervención.</p>`},
   {h:"Traslado", b:`<p>«10 minutos de platino» en escena y llegada al hospital en menos de 45-60 min.</p>
<p>Códigos 0 y 1: centro de trauma de nivel 1 (HUC, en el circuito del memorándum). Códigos 2, 3, 4 y 9: nivel 1 o 2.</p>
<p>Comunica cualquier empeoramiento que suba el código. <b>La mejoría no rebaja ni anula el código.</b></p>`},
   {h:"Notas", b:`<p><b>Ácido tranexámico</b>. El CPC da 2 g (en su diagrama pone «1-2 g» y no dice cómo administrarlo). El Ranger Medic Handbook también da 2 g, en bolo IV/IO. IGESAN, TMU y tu hoja dan 1 g en 100 mL en 10 min más 1 g en 8 h. Prevalece el SUC: he añadido el aviso en <a href="#s-farmacos">Fármacos</a>; conviene actualizar tu hoja.</p>
<p>El memorándum solo regula el destino HUC; faltan los circuitos del HUNSC y de Gran Canaria. IGESAN admite coloides en las clases III-IV y TMU los desaconseja; ambos excluyen el hidroxietilalmidón. Criterio C4 del CPC: la tabla dice «FC 90-130» y el resumen de acciones, «FC &gt; 90».</p>`}
  ]
 },

 "patologias|PCR en el adulto": {
  upd:"21/11/2026",
  src:"ERC 2025, Soporte vital avanzado (recomendaciones concisas) · ERC 2025, resumen ejecutivo en español · Protocolo RCP v.2, IGESAN 2022 (basado en ERC 2021), apdos. 12.2-12.3 · Tu hoja de fármacos.",
  blocks:[
   {h:"Valorar", b:`<p>No responde y no respira con normalidad: es una PCR. La respiración agónica también lo es. Busca el pulso a la vez que los signos de vida, en menos de 10 s.</p>
<p>Ritmos <b>desfibrilables</b>: FV y TVSP. <b>No desfibrilables</b>: AESP y asistolia.</p>`},
   {h:"Tratar", b:`<ol><li><b>RCP 30:2 de calidad</b>: 100-120 compresiones por minuto, 5-6 cm de profundidad, reexpansión completa y las mínimas interrupciones.</li>
<li>Parches en posición anterolateral; el lateral, bajo la axila en la línea axilar media. Carga durante las compresiones y haz pausas de menos de 5 s. Retira el O2 a más de 1 m del tórax.</li>
<li><b>Desfibrilable</b>: 1 descarga bifásica de al menos 150 J (el ZOLL X Series de la USVA: bifásica rectilínea, hasta 200 J†) y 2 min de RCP sin comprobar el pulso. Sube la energía si falla. Solo das 3 descargas seguidas si la PCR es presenciada, monitorizada y con el desfibrilador a mano; cuentan como la primera.</li>
<li><b>Adrenalina</b> 1 mg IV/IO = <span class="v">1 mL de 1 mg/mL + 20 mL SSF</span>. En los no desfibrilables, cuanto antes; en los desfibrilables, tras la 3.ª descarga. Repite c/3-5 min.</li>
<li><b>Amiodarona</b> tras la 3.ª descarga: <span class="v">300 mg = 6 mL</span> (150 mg/3 mL, completar a 20 mL con SG5%). Tras la 5.ª: <span class="v">150 mg = 3 mL</span>, tanto si la FV es refractaria como si es recurrente. Alternativa: lidocaína al 2 % <span class="v">100 mg = 5 mL</span> y luego <span class="v">50 mg = 2,5 mL</span>.</li>
<li><b>FV refractaria</b> (persiste tras 3 descargas): comprueba la posición de los parches, cambia el vector a anteroposterior (anterior a la izquierda del esternón, posterior junto a la escápula izquierda) y pon parches nuevos. <span class="w">No se recomienda la doble desfibrilación secuencial.</span></li>
<li><b>Acceso vascular</b>: primero IV. Si fallan 2 intentos, IO.</li>
<li><b>Vía aérea escalonada.</b> Preferible el i-gel al tubo laríngeo. IOT solo si tienes más del 95 % de éxito en 2 intentos, con pausa de menos de 5 s, videolaringoscopio si lo hay y <b>capnografía obligatoria</b>. Con vía aérea avanzada, 10 ventilaciones por minuto sin parar las compresiones.</li>
<li><b>Ventilador durante la RCP</b>: modo volumen, Vt 6-8 mL/kg de ${LK("calc-pci","peso ideal")}, FiO2 máxima, FR 10, Ti 1-2 s, PEEP 0-5 cmH2O, alarma de presión pico en 60-70 cmH2O, trigger apagado.</li>
<li><b>Causas reversibles</b> (4H y 4T): hipoxia, hipovolemia, hipo o hiperpotasemia, hipotermia; neumotórax a tensión, taponamiento, trombosis, tóxicos. Ecografía solo en manos expertas y sin alargar las pausas.</li>
<li>Fluidos solo si la causa es la hipovolemia. <span class="w">No des calcio, bicarbonato ni corticoides de rutina.</span> Si sospechas un TEP: trombolítico y RCP 60-90 min.</li>
<li><b>Compresor mecánico (AutoPulse)</b> solo si la RCP manual de calidad no es posible o pone en riesgo al equipo, por ejemplo en el traslado. Se puede desfibrilar sin pararlo.</li>
<li><b>ECPR</b>: rescate en pacientes seleccionados cuando la RCP convencional fracasa, donde se pueda hacer: HUC y HUNSC en Tenerife; HUGCDN y CHUIMI en Gran Canaria.</li>
<li>Si recupera la consciencia durante la RCP: dosis pequeñas de fentanilo, ketamina o midazolam. <span class="w">Nunca un relajante solo.</span></li></ol>`},
   {h:"Monitorizar", b:`<p><b>Capnografía</b> para confirmar el tubo y vigilar la calidad de la RCP. Una subida brusca de EtCO2 sugiere RCE, pero no pares por ella sola: junta signos clínicos y fisiológicos. Un EtCO2 bajo nunca es, por sí solo, motivo para parar.</p>
<p>Ritmo cada 2 min. Si hay RCE, pasa a ${LK("pat-cuidados-tras-la-recuperacion-de-la-circulacion","Cuidados tras la RCE")}. Para parar: ${LK("pat-decision-de-no-iniciar-o-finalizar-la-rcp","Decisión de no iniciar o finalizar la RCP")}.</p>`},
   {h:"Notas", b:`<p>Diferencias del ERC 2025 con IGESAN-RCP v2 (basado en ERC 2021): ahora la IV va antes que la IO, se prefiere el i-gel, en la FV refractaria se cambia de vector y la segunda amiodarona se da tanto si la FV es refractaria como si es recurrente.</p>
<p>Desfibrilador de la USVA: ZOLL X Series, bifásica rectilínea de 1 a 200 J (guía del operador del X Series, †). Teclas: ${LK("eq-monitor-desfibrilador-zoll","Monitor-desfibrilador ZOLL")}.</p>`}
  ]
 },

 "patologias|Cuidados tras la recuperación de la circulación": {
  upd:"21/11/2026",
  src:"ERC-ESICM 2025, Cuidados posresucitación (recomendaciones concisas y fig. 3) · ERC 2025, resumen ejecutivo · Protocolo RCP v.2, IGESAN, apdo. 12.5 · Tu hoja de fármacos.",
  blocks:[
   {h:"Valorar", b:`<p>RCE: ritmo organizado con pulso central, junto con signos clínicos (despierta, se mueve, respira) o fisiológicos (subida brusca de EtCO2, curva arterial, TA).</p>`},
   {h:"Tratar", f:() => `<ol><li><b>A</b>. Si sigue en coma: IOT, si no se hizo, por alguien con experiencia y con capnografía (ver ${LK("pat-secuencia-rapida-de-intubacion","SRI")}). Sin intubador experto: dispositivo supraglótico o técnicas básicas.</li>
<li><b>B</b>. FiO2 al 100 % hasta medir bien la SpO2; después, <b>SpO2 94-98 %</b>. Evita la hipoxemia y también la hiperoxemia. <b>Normocapnia</b>: PaCO2 35-45 mmHg (el EtCO2 no equivale a la PaCO2). Vt 6-8 mL/kg de ${LK("calc-pci","peso ideal")}.</li>
<li><b>C</b>. ECG de 12 derivaciones. Si hay elevación del ST: coronariografía urgente (${LK("pat-codican-sca-con-elevacion-del-st","Codican")}). Sin elevación, se difiere salvo alta sospecha de oclusión coronaria.</li>
<li><b>PAM &gt; 60-65 mmHg</b> con fluidos, noradrenalina o dobutamina según haga falta volumen, vasoconstricción o inotropismo. Noradrenalina de tu hoja (≈ 50 µg/mL): 0,05 · 0,1 · 0,3 µg/kg/min → <span class="v">${out(NAmLh(0.05))} · ${out(NAmLh(0.1))} · ${out(NAmLh(0.3))} mL/h</span>.</li>
<li>Evita la hipo y la hiperpotasemia. <span class="w">No des antiarrítmicos profilácticos</span> si no hay arritmia. Si la hay, sigue el algoritmo periparada y busca la causa.</li>
<li><b>D</b>. Convulsiones: levetiracetam o valproico, además de la sedación. <span class="w">No hagas profilaxis.</span> Sedantes de acción corta. Glucemia con los protocolos habituales.</li>
<li><b>E</b>. Temperatura: evita la fiebre (≤ 37,5 °C) en el comatoso durante 36-72 h. Si ya está a 32-36 °C, no lo recalientes activamente. <span class="w">Nada de grandes volúmenes de suero frío en la calle.</span></li>
<li><span class="w">No des corticoides de rutina.</span></li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo, TA (arterial en cuanto se pueda), SpO2, EtCO2, glucemia y temperatura. Haz una ecocardiografía en cuanto puedas.</p>`},
   {h:"Traslado", b:`<p>Al centro útil. Si hay elevación del ST, directo a hemodinámica por el circuito Codican.</p>`},
   {h:"Notas", b:`<p>IGESAN-RCP v2 (ERC 2021) pide TAS &gt; 100 mmHg y temperatura constante de 32-36 °C. El ERC-ESICM 2025 cambia a PAM &gt; 60-65 y a prevenir la fiebre. Prevalece la de 2025.</p>`}
  ]
 },

 "patologias|PCR traumática": {
  upd:"21/11/2026",
  src:"ERC 2025, Circunstancias especiales (PCR traumática y fig. 8) · ERC 2025, resumen ejecutivo · Protocolo RCP v.2, IGESAN, apdo. 12.4.2 y algoritmo 13.5 · CPC del SUC (0.C1, TXA).",
  blocks:[
   {h:"Valorar", b:`<p>PCR en un traumatizado. Suele presentarse como AESP (66 %) o asistolia (30 %); la FV es rara (4 %).</p>
<p>Si la PCR es de causa médica (por ejemplo, un síncope que causa el accidente), o se debe a un TCE aislado, una contusión cardiaca, una asfixia o una electrocución, aplica el ${LK("pat-pcr-en-el-adulto","SVA universal")}.</p>`},
   {h:"Tratar", b:`<ol><li><b>Trata las causas reversibles a la vez y con prioridad sobre las compresiones</b>: hipovolemia, hipoxia, neumotórax a tensión y taponamiento. Las compresiones no deben retrasarlo: «no comprimas un corazón vacío».</li>
<li><b>Hemorragia exanguinante</b>: compresión, torniquete, empaquetado y faja pélvica.</li>
<li><b>Vía aérea y oxigenación máxima.</b></li>
<li><b>Descompresión torácica bilateral</b>: toracostomía en el 4.º espacio intercostal, línea axilar media (${LK("tec-toracostomia-digital","toracostomía digital")}). Si no eres competente o no tienes material: ${LK("tec-descompresion-con-aguja","aguja")}.</li>
<li><b>Taponamiento</b>: toracotomía de resucitación si hay competencia, material y entorno, y han pasado ≤ 15 min sin signos de vida.</li>
<li><b>Volumen</b>: hemoderivados en cuanto se pueda; en la USVA, cristaloides. Ácido tranexámico <span class="v">2 g IV = 20 mL</span> (CPC).</li>
<li>Ecografía para buscar la causa y guiar las maniobras si otro recurso la aporta (la USVA no lleva ecógrafo).</li>
<li>Traslado inmediato al centro útil: CPC <b>0.C1</b>.</li></ol>`},
   {h:"No iniciar o parar", b:`<p><b>Considera no iniciar</b> si hay lesiones incompatibles con la vida o no ha habido signos de vida en los 15 min previos.</p>
<p><b>Considera parar</b> si hay trauma masivo incompatible con la supervivencia, no hay RCE a los 20 min de tratar las causas reversibles, o la ecografía no muestra actividad cardiaca en una AESP a los 20 min.</p>`},
   {h:"Notas", b:`<p>El ERC 2025 resta peso al REBOA, que sí aparecía en el algoritmo de IGESAN (ERC 2021).</p>`}
  ]
 },

 "patologias|PCR en la embarazada": {
  upd:"21/11/2026",
  src:"ERC 2025, Circunstancias especiales (embarazo, tabla 12 y fig. 19) · ERC 2025, resumen ejecutivo · Tu hoja de fármacos (presentaciones).",
  blocks:[
   {h:"Valorar", b:`<p>Piensa en un embarazo en cualquier mujer en edad fértil que colapsa. La PCR materna incluye el puerperio, hasta 6 semanas.</p>
<p>La compresión aortocava aparece hacia la semana 20: baja el retorno venoso y resta eficacia a la RCP.</p>`},
   {h:"Tratar", b:`<ol><li>Avisa pronto: equipo materno, obstetra y neonatólogo.</li>
<li><b>Desplazamiento uterino manual a la izquierda</b> durante toda la RCP, en cuanto haya dos reanimadores: uno empuja el útero hacia arriba y a la izquierda mientras el otro comprime.</li>
<li>Compresiones, ventilación y desfibrilación <b>como en la adulta no embarazada</b>. Energía estándar, con los parches por debajo del tejido mamario, no encima. Retira los monitores fetales antes de descargar.</li>
<li><b>Vía aérea</b>: más riesgo de aspiración y de intubación difícil. Hazlo de forma escalonada, que intube el más experto, con videolaringoscopio y un tubo más pequeño con guía.</li>
<li><b>Acceso IV o IO por encima del diafragma.</b> Adrenalina, amiodarona y lidocaína a las dosis habituales.</li>
<li><b>Fármacos específicos</b>:<ul>
<li>Sobredosis de magnesio, hipocalcemia o hiperpotasemia: cloruro cálcico 10 % <span class="v">10 mL IV</span>.</li>
<li>TV polimorfa: sulfato de magnesio <span class="v">2 g = 13,3 mL</span> (1,5 g/10 mL).</li>
<li>Eclampsia: sulfato de magnesio <span class="v">4 g = 26,7 mL</span>.</li>
<li>Hemorragia: ácido tranexámico <span class="v">1 g = 10 mL</span>.</li></ul></li>
<li><b>Causas</b>: 4H y 4T, más las 4P: preeclampsia y eclampsia, sepsis puerperal, causas placentarias o uterinas y miocardiopatía periparto.</li>
<li><b>Histerotomía de resucitación</b> si la gestación pasa de 20 semanas o el fondo uterino está por encima del ombligo. Prepárala desde el principio y hazla cuanto antes en el lugar de la parada, por un equipo entrenado. En la calle, si no hay quien la haga, <b>prioriza el traslado urgente</b>. No se considera fútil pasados 5 min, pero su beneficio cae con cada minuto.</li></ol>`},
   {h:"Preeclampsia grave (periparada)", b:`<p>Trata la TA desde 160/110. Sulfato de magnesio <span class="v">4 g IV en 5-15 min (26,7 mL)</span> y luego 1 g/h durante 24 h. Vigila el edema pulmonar y la toxicidad por magnesio.</p>`},
   {h:"Notas", b:`<p>El ERC 2025 ya no fija los 4-5 min para la histerotomía: pide prepararla pronto y hacerla lo antes posible. Prefiere el desplazamiento manual a la inclinación lateral. La ECMO precoz se puede valorar ante un colapso inminente.</p>`}
  ]
 },

 "patologias|PCR en hipotermia": {
  upd:"21/11/2026",
  src:"ERC 2025, Circunstancias especiales (hipotermia accidental, tabla 5, figs. 5, 12 y 13) · ERC 2025, resumen ejecutivo · Protocolo RCP v.2, IGESAN, apdo. 12.4.2 · Tus notas del SUC (centros con ECMO).",
  blocks:[
   {h:"Valorar", b:`<p>Busca signos de vida hasta durante 1 min (clínica, ECG y ETCO2; ecografía si la hubiera). Mide la temperatura central con un termómetro de lectura baja.</p>
<p>Si no se puede medir, usa el <b>estadiaje suizo</b>: I, consciente (35-32 °C); II, consciencia alterada (&lt; 32-28 °C); III, inconsciente con signos vitales (&lt; 28 °C); IV, muerte aparente sin signos vitales. El riesgo de PCR sube por debajo de 30 °C.</p>`},
   {h:"Tratar", b:`<ol><li>RCP con la frecuencia y la ventilación estándar, buscando la normoxia.</li>
<li><b>Desfibrilación</b>: si la FV persiste tras 3 descargas, no des más hasta que la temperatura central supere 30 °C.</li>
<li><b>Adrenalina</b>: por debajo de 30 °C, <span class="v">1 mg IV una sola vez</span>, salvo que vaya a iniciarse ECPR enseguida. Entre 30 y 35 °C, c/6-10 min. Desde 35 °C, pauta estándar. La amiodarona pierde eficacia en la hipotermia grave.</li>
<li><b>RCP diferida o intermitente</b> si la RCP continua no es posible (rescate difícil o traslado):<ul>
<li>&gt; 28 °C y paciente caliente: plantéate el helicóptero o esperar al compresor mecánico.</li>
<li>&lt; 28 °C o desconocida, con hipotermia inequívoca: alterna 5 min de RCP con ≤ 5 min sin ella.</li>
<li>&lt; 20 °C confirmada: alterna 5 min de RCP con ≤ 10 min sin ella.</li></ul></li>
<li><b>Compresor mecánico (AutoPulse)</b> si el traslado es largo o el terreno es difícil.</li>
<li><b>Traslado directo a un centro con ECLS (VA-ECMO)</b>: HUC o HUNSC en Tenerife; HUGCDN o CHUIMI en Gran Canaria. Van tanto los que están en PCR como los que tienen riesgo de PCR inminente. Una asistolia no presenciada como primer ritmo no contraindica la ECLS. Si no puedes llegar en un tiempo razonable (unas 6 h), recalentamiento sin ECLS.</li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura central continua, ritmo y EtCO2. En el hospital, la escala HOPE estima la probabilidad de supervivencia con el recalentamiento.</p>`},
   {h:"Notas", b:`<p>IGESAN-RCP v2 (ERC 2021) dice no dar adrenalina por debajo de 30 °C. El ERC 2025 permite una dosis única de 1 mg.</p>
<p>No apliques a la hipotermia los criterios de ECLS de la PCR normotérmica. Ver también ${LK("pat-hipotermia-accidental","Hipotermia accidental")}.</p>
`}
  ]
 },

 "patologias|Decisión de no iniciar o finalizar la RCP": {
  upd:"21/11/2026",
  src:"ERC 2025, resumen ejecutivo: Ética en resucitación · Protocolo RCP v.2, IGESAN, apdo. 12.6.1 · ERC 2025, Circunstancias especiales (PCR traumática, hipotermia).",
  blocks:[
   {h:"No iniciar", b:`<ul><li>No se puede garantizar la seguridad del equipo.</li>
<li>Lesiones mortales evidentes o signos de muerte irreversible.</li>
<li>Instrucciones previas válidas y aplicables que rechazan la RCP.</li>
<li>Trauma: ningún signo de vida en los 15 min previos.</li></ul>`},
   {h:"Considerar finalizar", b:`<ol><li><b>Asistolia persistente tras 20 min de SVA</b> sin causa reversible, si no hay otros factores que lo desaconsejen.</li>
<li>PCR no presenciada con ritmo no desfibrilable, cuando el daño de seguir probablemente supere el beneficio (sin RCE, comorbilidad grave, muy mala calidad de vida previa).</li>
<li>Evidencia sólida de que seguir no responde a los valores y preferencias del paciente.</li>
<li>Trauma: sin RCE a los 20 min de tratar las causas reversibles, o sin actividad cardiaca en la ecografía de una AESP a los 20 min.</li></ol>`},
   {h:"Cómo decidir", b:`<ol><li>Decisión <b>de equipo</b> y planificada: todos dan su opinión antes de parar. Ten en cuenta la duración de la RCP, la ausencia de causas reversibles, la falta de respuesta al SVA y los valores del paciente.</li>
<li>Un <b>EtCO2 persistentemente bajo</b> es un marcador pronóstico fuerte, pero nunca debe ser el único motivo.</li>
<li><span class="w">La ecografía, la gasometría y la reactividad pupilar no son criterios válidos para finalizar.</span></li>
<li>Las reglas de finalización (TOR) solo sirven en adultos con PCR extrahospitalaria y tras validarlas localmente. <span class="w">Nunca en niños.</span></li>
<li>Ofrece a la familia estar presente. Documenta los motivos y haz un debriefing al terminar.</li>
<li>Tras parar, valora mantener el soporte circulatorio y trasladar si existe un programa de donación en asistolia no controlada.</li></ol>`},
   {h:"Notas", b:`<p>No apliques estos criterios de tiempo a la hipotermia (ver ${LK("pat-pcr-en-hipotermia","PCR en hipotermia")}).</p>
<p>La guía ERC 2025 de ética completa no está en el proyecto, solo su resumen. Tampoco consta si en Canarias hay programa de donación en asistolia no controlada.</p>`}
  ]
 },

 "patologias|Shock: abordaje inicial": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.6 (tablas 1.6-1 a 1.6-5) · Guía de trauma grave, IGESAN, apdo. 7.1.6 · Tu hoja de fármacos (noradrenalina, dobutamina).",
  blocks:[
   {h:"Valorar", b:`<ol><li><b>Hipotensión</b>: PAS &lt; 90 o PAM &lt; 65 mmHg, o una caída de más de 40 mmHg en un hipertenso. Que no haya hipotensión no descarta el shock.</li>
<li><b>Hipoperfusión</b>: oliguria &lt; 0,5 mL/kg/h, consciencia alterada, piel fría o moteada, relleno capilar &gt; 3 s.</li>
<li><b>Disfunción orgánica</b>: taquipnea, taquicardia, hipoxemia.</li></ol>
<p>Calculadora: ${LK("calc-pam-e-indice-de-shock","PAM e índice de shock")}.</p>
<p><b>Tipos</b>: hipovolémico o hemorrágico; cardiogénico; distributivo (sepsis, anafilaxia, neurogénico); obstructivo (neumotórax a tensión, taponamiento, TEP masivo).</p>
<p><b>Ecografía (RUSH)</b>, en el hospital o si otro recurso la aporta (la USVA no lleva ecógrafo). Bomba: hiperdinámica con cavidades pequeñas (hipovolemia); hipocontráctil y dilatada (cardiogénico); derrame con colapso de cavidades derechas (taponamiento); VD dilatado (TEP). Tanque: VCI colapsada o pletórica, líneas B, líquido libre, ausencia de deslizamiento pleural. Tuberías: aorta (AAA, síndrome aórtico agudo) y TVP.</p>`},
   {h:"Tratar", f:() => `<ol><li>O2 con mascarilla con reservorio a 15 L/min, para SpO2 &gt; 90 %.</li>
<li>Dos vías venosas de calibre grueso.</li>
<li><b>Busca primero lo rápidamente reversible</b>: neumotórax a tensión (${LK("tec-descompresion-con-aguja","descompresión")}), taponamiento (${LK("pat-pericarditis-y-taponamiento","pericardiocentesis")}), arritmias (${LK("pat-taquiarritmias","taquiarritmias")}, ${LK("pat-bradiarritmias","bradiarritmias")}).</li>
<li><b>Fluidos</b> en el hipovolémico, el séptico, el hemorrágico y el anafiláctico: cristaloide 20-30 mL/kg en 30 min → <span class="v">${rngO(20*KG, 30*KG)} mL</span>. Eleva las piernas. Si tras 40 mL/kg (<span class="v">${out(40*KG)} mL</span>) sigue en shock, necesita sangre. Con hemorragia no compresible, sé prudente: hipotensión permisiva con TAS 80-90 (con TCE, TAS &gt; 100). Ver ${LK("pat-trauma-grave","Trauma grave")}.</li>
<li><b>Noradrenalina</b> si la hipotensión persiste con un llenado adecuado (VCI mayor, líneas B). Elección en el séptico: 0,1-0,15 µg/kg/min, hasta 0,5-0,75 → <span class="v">${rngO(NAmLh(0.1), NAmLh(0.15))} mL/h</span> de inicio (≈ 50 µg/mL).</li>
<li><b>Dobutamina</b> si el problema es la bomba (cardiogénico o séptico tardío): 5 µg/kg/min (1 mg/mL) → <span class="v">${out(5*KG*60/1000)} mL/h</span>.</li>
<li>Anafiláctico: ${LK("pat-anafilaxia","Anafilaxia")}. Séptico: ${LK("pat-sepsis-y-shock-septico","Sepsis")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Objetivos en las primeras horas: PAS ≥ 90, PAM ≥ 65, diuresis &gt; 0,5 mL/kg/h, lactato &lt; 3 mmol/L y mejoría clínica (consciencia, respiración, relleno &lt; 4 s, pulsos llenos).</p>
<p>Reevalúa tras cada carga: crepitantes, SpO2, FR y TA (líneas B y VCI si hay ecografía).</p>`},
   {h:"Notas", b:`<p>La hipotensión permisiva es del trauma; está contraindicada en el TCE.</p>
<p>La dopamina es una alternativa a la noradrenalina, pero se asocia a más arritmias y mortalidad, y no está en tu hoja.</p>`}
  ]
 },


});

/* Notas del servicio: se amplían con lo confirmado el 21/11/2026 */


/* ---------- LOTE 2 · Vía aérea, ventilación y electromedicina (21/11/2026) ---------- */
// dosis al peso elegido en la app: bolo y perfusión
const DK = (lo, hi, u, conc, pres) => rngO(lo, hi) + " " + u + "/kg → <span class=\"v\">" + rngO(lo*KG, hi === undefined ? undefined : hi*KG) + " " + u + " = " + rngO(lo*KG/conc, hi === undefined ? undefined : hi*KG/conc) + " mL</span> de " + pres;
const PK = (lo, hi, u, conc) => rngO(lo, hi) + " " + u + "/kg/h → <span class=\"v\">" + rngO(lo*KG/conc, hi*KG/conc) + " mL/h</span>";
const PEDW = () => KG < 40 ? '<p class="w">Peso pediátrico: usa ' + LK("ped-secuencia-rapida-de-intubacion-pediatrica", "SRI pediátrica") + " y la Pediatría por peso.</p>" : "";

Object.assign(CHAPTERS, {

 "patologias|Secuencia rápida de intubación": {
  upd:"21/11/2026",
  src:"TMU, anexo 17.1 (protocolo de SRI) y cap. 16 (vademécum: etomidato, fentanilo, midazolam, propofol, rocuronio, succinilcolina) · IGESAN, Guía de práctica clínica para el manejo del trauma grave, apdo. 7.2.5.7 (vía aérea avanzada) · ERC 2025, ALS (vía aérea) y Post-RCE (ventilación) · ATLS 10.ª ed., cap. 2 y apéndice G · Manuales del Medumat Standard² (modo RSI) y del Monnal T60 (oxigenación previa) · Tu hoja de fármacos y tu chuleta T1 (neumotaponamiento).",
  blocks:[
   {h:"Valorar", b:`<p><b>Indicaciones de vía aérea definitiva</b>:</p>
<ul><li>GCS ≤ 8: intubación precoz.</li>
<li>No protege la vía aérea o tiene riesgo alto de aspiración${S}.</li>
<li>Obstrucción inminente: quemadura de vía aérea, hematoma cervical que crece, estridor progresivo, trauma maxilofacial grave${S}.</li>
<li>Fallo de oxigenación o de ventilación pese a O2 y VMNI, o agotamiento${S}.</li>
<li>Agitación que impide tratar o trasladar con seguridad${S}.</li></ul>
<p>Antes de inducir, valora si va a ser difícil (${LK("pat-via-aerea-dificil","LEMON")}) y localiza la membrana cricotiroidea.</p>`},
   {h:"Tratar", f:() => PEDW() + `<ol>
<li><b>Preparación (−10 min)</b>. Aspirador encendido, cánula de Guedel, tubos de dos tamaños, guía tipo Frova o bougie, laringoscopio comprobado (videolaringoscopio si lo hay), i-gel a mano, kit de cricotiroidotomía localizado, capnografía conectada y ventilador montado (${LK("eq-medumat-standard2","Medumat")} o ${LK("eq-monnal-t60","Monnal")}). Fármacos cargados y rotulados. Reparte papeles y di en voz alta el plan A-B-C-D${S}.</li>
<li><b>Preoxigenación (−5 min)</b>. Cabecero elevado si se puede. Mascarilla con reservorio a 15 L/min; objetivo SpO2 &gt; 90 %. Si respira mal, bolsa autoinflable con O2 a 15 L/min. Si no remonta, preoxigena con presión positiva: Monnal, tecla <i>Oxigenación previa / NIV</i>; Medumat, modo <i>RSI</i> (función Demand) si tu equipo lo tiene activado. Gafas nasales a 15 L/min durante la laringoscopia${S}.</li>
<li><b>Premedicación (−2 min), opcional</b>.
 <ul><li>Fentanilo: ${DK(1, 3, "µg", 50, "50 µg/mL")}. Inestable: ${DK(0.5, 1, "µg", 50, "50 µg/mL")}.</li>
 <li>Lidocaína: ${DK(1.5, undefined, "mg", 20, "lidocaína 2 % (20 mg/mL)")}.</li></ul></li>
<li><b>Inducción y parálisis a la vez (tiempo 0)</b>. Un hipnótico:
 <ul><li><b>Etomidato</b>: ${DK(0.3, undefined, "mg", 2, "2 mg/mL")} (${Math.ceil(0.3*KG/20)} amp de 20 mg). Inestable: ${DK(0.2, undefined, "mg", 2, "2 mg/mL")}.</li>
 <li><b>Ketamina</b>: ${DK(1, 2, "mg", 10, "la dilución a 10 mg/mL (2 mL del vial de 50 mg/mL hasta 10 mL)")}. Cada jeringa diluida lleva 100 mg${2*KG > 100 ? ": prepara " + Math.ceil(2*KG/100) + "" : ""}${2*KG > 100 ? " para la dosis alta" : ""}.</li>
 <li><b>Propofol 1 %</b>: ${DK(2, 2.5, "mg", 10, "10 mg/mL")}. Mayor o hipovolémico: ${DK(1, 1.5, "mg", 10, "10 mg/mL")}. <span class="w">No en inestabilidad hemodinámica.</span></li>
 <li><b>Midazolam</b>: ${DK(0.15, 0.3, "mg", 5, "5 mg/mL")}.</li></ul>
 Y un bloqueante:
 <ul><li><b>Rocuronio</b>: ${DK(1.2, undefined, "mg", 10, "10 mg/mL")} (vial de 50 mg/5 mL: ${Math.ceil(1.2*KG/50)} viales). Condiciones de IOT a los 60 s. Si el IMC es &gt; 40, calcula con el peso ideal.</li>
 <li><b>Succinilcolina</b>: ${DK(1.5, undefined, "mg", 50, "50 mg/mL (amp 100 mg/2 mL)")}. Empuja con 20-30 mL de SSF. <span class="w">No si hay antecedente de hipertermia maligna, hiperpotasemia o riesgo alto de ella, miopatía con CPK alta, gran quemado de más de 24 h o aplastamiento de más de 3 días.</span></li></ul></li>
<li><b>Posición y laringoscopia (+30-45 s)</b>. Olfateo: cabeza elevada unos 10 cm. En el trauma, restricción cervical manual. Para la ventilación con bolsa. Cada intento, 20-30 s como máximo; si la SpO2 baja de 90 %, para y oxigena con bolsa. Si no ves bien la glotis, presiona el tiroides hacia atrás, arriba y a la derecha (BURP) y usa el bougie.</li>
<li><b>Comprueba el tubo (+45 s)</b>. <b>Onda de capnografía mantenida: obligatoria.</b> Ausculta ambos campos y el epigastrio y mira la SpO2. Infla el balón a 20-30 cmH2O y fija el tubo. Anota la marca en la comisura${S}.</li>
<li><b>Tras la intubación</b>. Ventilador con Vt de 6-8 mL/kg de ${LK("calc-pci","peso ideal")} (ver ${LK("pat-ventilacion-mecanica-en-el-traslado","Ventilación mecánica en el traslado")}). Inicia la ${LK("pat-sedoanalgesia","sedoanalgesia")} en perfusión antes de que pase el efecto del hipnótico: el etomidato dura unos 10 min. Considera la SNG. Si hay hipotensión, fluidos y, si no basta, noradrenalina${S}.</li></ol>
<p><b>Elige según el paciente</b>:</p>
<ul><li><b>Shock o inestable</b>: ketamina o etomidato a dosis reducida; fentanilo a 0,5-1 µg/kg o nada. Sin propofol.</li>
<li><b>Shock séptico</b>: mejor ketamina; el etomidato se desaconseja.</li>
<li><b>Broncoespasmo</b>: ketamina.</li>
<li><b>TCE o sospecha de HTIC</b>: etomidato (baja la PIC) o midazolam. Evita la hipotensión.</li>
<li><b>Quemado</b>: ketamina; a partir de las 24 h, rocuronio y no succinilcolina.</li>
<li><b>Hiperpotasemia, rabdomiólisis, enfermedad neuromuscular</b>: rocuronio.</li></ul>`},
   {h:"Monitorizar", b:`<p>Capnografía de onda continua hasta la transferencia. SpO2, ECG y TA cada 2-3 min durante los primeros 10 min${S}: la hipotensión tras la inducción es frecuente. Presión del balón. Revisa la posición del tubo tras cada movilización del paciente. Presión pico y volumen espirado en el ventilador.</p>`},
   {h:"Traslado", b:`<p>Tubo fijado, capnografía puesta y alarmas del ventilador ajustadas a este paciente. En el helicóptero, el aire del balón se expande al ganar altura: mide la presión del neumotaponamiento tras el ascenso y antes del aterrizaje (ver ${LK("eq-hamilton-t1-hems","Hamilton T1")}).</p>`},
   {h:"Notas", f:() => `<ul><li><b>Rocuronio</b>: 1,2 mg/kg en el TMU (anexo 17.1) y en tu hoja; IGESAN-trauma pone 0,6-0,9 mg/kg. El vademécum del TMU da un rango de 0,6-1,2 mg/kg.</li>
<li><b>Succinilcolina</b>: 1,5 mg/kg en el TMU y en tu hoja; IGESAN-trauma, dosis fija de 75-100 mg.</li>
<li><b>Fentanilo</b>: 1-3 µg/kg en el TMU y en tu hoja; IGESAN-trauma, 2-4 µg/kg si está estable y 0,5-1 µg/kg si no.</li>
<li><b>Midazolam</b>: 0,15-0,3 mg/kg en el vademécum del TMU (0,2-0,3 en el anexo 17.1), 0,2 en tu hoja y 0,1-0,15 en IGESAN-trauma. En el asma, el TMU propone 0,1 mg/kg o ketamina 1,5 mg/kg con succinilcolina.</li>
<li><b>Intentos</b>: IGESAN, hasta 3 por plan; el ERC, en la PCR, exige más del 95 % de éxito en 2 intentos y prefiere el videolaringoscopio si está disponible.</li>
<li><b>Presión cricoidea</b>: el TMU la incluye en la definición de SRI. Suéltala si dificulta la laringoscopia o la ventilación${S}.</li>
<li><b>Reversión del rocuronio</b>: sugammadex 16 mg/kg → ${out(16*KG)} mg = ${out(16*KG/100)} mL de 100 mg/mL (TMU). No está en el ampulario ni en la mochila circulatoria.</li>
<li>No hay protocolo de SRI del SUC entre los documentos.</li></ul>`}
  ]
 },

 "patologias|Vía aérea difícil": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., cap. 2 (cuadro 2-1, LEMON, y factores de dificultad) y apéndice G (cricotiroidotomía) · IGESAN, Guía de trauma grave, apdo. 7.2.5.7 (planes A, B y C) · ERC 2025, ALS (i-gel, técnica a dos manos, cricotiroidotomía con bisturí y bougie) · ERC 2025, PLS (vía aérea quirúrgica en niños) · TMU, anexo 17.1.",
  blocks:[
   {h:"Valorar", b:`<p><b>LEMON</b>, antes de inducir:</p>
<ul><li><b>L, mira por fuera</b>: boca o mandíbula pequeñas, retrognatia, sobremordida grande, trauma facial, cuello corto y musculoso.</li>
<li><b>E, regla 3-3-2</b>: 3 dedos entre los incisivos, 3 dedos entre el hioides y el mentón, 2 dedos entre el tiroides y el suelo de la boca. Menos, más difícil.</li>
<li><b>M, Mallampati</b>: boca abierta y lengua fuera. Clase III (solo la base de la úvula) y IV (solo el paladar duro) predicen dificultad.</li>
<li><b>O, obstrucción</b>: sangre, vómito, cuerpo extraño, edema, hematoma, epiglotitis.</li>
<li><b>N, cuello</b>: poca movilidad. El paciente con restricción cervical cuenta como difícil.</li></ul>
<p>También: artritis cervical grave, trauma mandibular, apertura bucal limitada, obesidad, niños.</p>
<p><b>Ventilación con mascarilla difícil</b>${S}: barba, sin dientes, obesidad, roncador, edad avanzada, rigidez pulmonar.</p>
<p><b>Fisiológicamente difícil</b>${S}: hipoxemia que no remonta, hipotensión, acidosis grave, HTIC. Corrígelo antes o durante la inducción.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Pide ayuda</b> a quien tenga más experiencia si está disponible.</li>
<li><b>Localiza y marca la membrana cricotiroidea</b> antes de inducir. En la USVA, por palpación (no hay ecógrafo).</li>
<li><b>Optimiza</b>: posición (olfateo; rampa en el obeso${S}), preoxigenación máxima (ver ${LK("pat-secuencia-rapida-de-intubacion","SRI")}) y plan dicho en voz alta.</li>
<li><b>Plan A: intubación</b>. Videolaringoscopio si lo hay; bougie y BURP. Hasta 3 intentos, cambiando algo cada vez (posición, pala, dispositivo u operador)${S}. Oxigena con bolsa y mascarilla entre intentos. Kit de cricotiroidotomía a mano.</li>
<li><b>Plan B: supraglótico de 2.ª generación</b>, preferible el i-gel. Hasta 3 intentos, cambiando de talla o de dispositivo. Si oxigena, para y decide: mantenerlo y trasladar, o intubar a través de él${S}.</li>
<li><b>Plan C: mascarilla facial</b> con técnica a dos manos, Guedel y, si hace falta, cánula nasofaríngea. Si oxigena, ganas tiempo.</li>
<li><b>Plan D: no intubo, no oxigeno</b>. Dilo en voz alta${S}. Relajación completa si no la tiene. <b>Cricotiroidotomía con bisturí y bougie</b>:
 <ul><li>Cuello extendido. Fija la laringe con la mano no dominante.</li>
 <li>Membrana palpable: incisión transversa a través de piel y membrana; gira la hoja 90°${S}.</li>
 <li>No palpable: incisión vertical en la piel (ATLS: 2-3 cm), separa los bordes, vuelve a localizar la membrana y haz la incisión transversa en su base.</li>
 <li>Bougie hacia la tráquea, por el lado de la hoja${S}. Desliza encima un tubo con balón del 6 (ATLS: 5 o 6) hasta que deje de verse el balón. Infla, ventila y confirma con capnografía.</li>
 <li><span class="w">No cortes ni retires el cartílago tiroides ni el cricoides.</span></li></ul>
 Paso a paso: ${LK("tec-cricotiroidotomia","Técnicas › Cricotiroidotomía")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2 y capnografía de onda en todo momento. Cronometra cada intento y cuéntalos en voz alta${S}. Tras una vía aérea quirúrgica, revisa la fijación y la capnografía tras cada movilización.</p>`},
   {h:"Pediatría", b:`<p>La vía aérea quirúrgica es muy difícil en lactantes. En menores de 8 años se prefiere la traqueostomía con bisturí y bougie; en mayores, la cricotiroidotomía quirúrgica. La punción con aguja falla mucho en niños pequeños. Tubo con balón: diámetro interno = edad/4 + 3,5 mm (hasta los 8 años). Ver ${LK("ped-secuencia-rapida-de-intubacion-pediatrica","SRI pediátrica")}.</p>`},
   {h:"Notas", b:`<ul><li>IGESAN-trauma organiza el rescate en tres planes (A intubación, B supraglótico, C punción cricotiroidea). Aquí se añade la mascarilla facial como plan C y la vía quirúrgica como plan D, al estilo DAS${S}; la guía de la DAS no está en el proyecto.</li>
<li>El ERC 2025 prefiere la cricotiroidotomía con bisturí a la punción con aguja: éxito del 88 % frente al 55 % en la PCR. El ATLS describe la punción con catéter de 12-14 G y O2 a 50 psi solo como medida temporal.</li></ul>`}
  ]
 },

 "patologias|Sedoanalgesia": {
  upd:"21/11/2026",
  src:"TMU, cap. 16 (vademécum: fentanilo, midazolam, propofol, etomidato, rocuronio, naloxona), cap. 10.1 (antídotos: flumazenilo, naloxona) y cap. 11.1 (agitación psicomotriz: ketamina IM) · IGESAN, Guía de trauma grave, apdo. 7.2.5.7 (mantenimiento) y control del dolor · Tu hoja de fármacos (bolos, CVE y perfusiones).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Dolor</b>: escala numérica de 0 a 10; trata por encima de 3-4${S}.</li>
<li><b>Agitación o sedación</b>: ${LK("calc-rass","RASS")}.</li>
<li><b>Procedimiento</b>: CVE, reducción, movilización dolorosa, extricación.</li>
<li><b>Intubado</b>: necesita analgesia y sedación continuas. Si está relajado, la clínica no te dice si está despierto${S}.</li></ul>
<p>En el trauma, elige fármacos de buen perfil hemodinámico: fentanilo, ketamina, midazolam.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Analgesia</b>.
 <ul><li>Fentanilo: ${DK(0.5, 1, "µg", 50, "50 µg/mL")}. Puede repetirse.</li>
 <li>Morfina: ${DK(0.05, 0.1, "mg", 1, "la dilución a 1 mg/mL")}.</li>
 <li>Ketamina analgésica${S}: ${DK(0.1, 0.3, "mg", 10, "la dilución a 10 mg/mL")}.</li>
 <li>No opioides: paracetamol <span class="v">1 g</span> en 15 min; metamizol <span class="v">2 g</span> en 100 mL (vigila la TA); dexketoprofeno <span class="v">50 mg</span>.</li>
 <li>Antiemético: ondansetrón <span class="v">4 mg</span> o metoclopramida <span class="v">10 mg</span>.</li></ul></li>
<li><b>Sedación para procedimientos</b> (CVE, reducciones):
 <ul><li>Propofol 1 %: ${DK(0.5, 1, "mg", 10, "10 mg/mL")} en 30 s; bolos de 10-20 mg cada 3-5 min si hace falta.</li>
 <li>Etomidato: ${DK(0.1, 0.2, "mg", 2, "2 mg/mL")}; 0,05 mg/kg cada 3-5 min si hace falta.</li>
 <li>Midazolam, sedación consciente: ${DK(0.02, 0.08, "mg", 5, "5 mg/mL")} en 2 min.</li></ul></li>
<li><b>Agitación</b> (ver ${LK("pat-paciente-agitado","Paciente agitado")}):
 <ul><li>Haloperidol <span class="v">5 mg IM</span> ± midazolam <span class="v">5 mg IM</span>.</li>
 <li>Delirium agitado o violencia extrema: ketamina IM 4-6 mg/kg → <span class="v">${rngO(Math.min(4*KG, 400), Math.min(6*KG, 400))} mg = ${rngO(Math.min(4*KG, 400)/50, Math.min(6*KG, 400)/50)} mL</span> de 50 mg/mL, sin diluir. Se puede repetir a los 5-10 min; máximo 400 mg en total${6*KG > 400 ? " (ya aplicado)" : ""}.</li></ul></li>
<li><b>Paciente intubado: perfusiones</b> (diluciones de tu hoja):
 <ul><li>Fentanilo, 750 µg en 100 mL (7,5 µg/mL): ${PK(1, 2, "µg", 7.5)}.</li>
 <li>Midazolam, 100 mg en 100 mL (1 mg/mL): ${PK(0.05, 0.2, "mg", 1)}.</li>
 <li>Propofol 1 %, puro (10 mg/mL): ${PK(1, 3, "mg", 10)}.</li>
 <li>Si hace falta relajar, rocuronio puro (10 mg/mL): ${PK(0.3, 0.6, "mg", 10)}. Nunca sin sedación.</li></ul>
 Otras diluciones: ${LK("calc-perf","calculadora de perfusiones")}.</li>
<li><b>Reversión</b> (ver ${LK("pat-antidotos","Antídotos")}):
 <ul><li>Naloxona, amp 0,4 mg/1 mL: <span class="v">0,4-0,8 mg = 1-2 mL</span> cada 1-2 min hasta respuesta. Dura menos que la mayoría de los opioides: vigila la resedación.</li>
 <li>Flumazenilo, amp 0,5 mg/5 mL: <span class="v">0,25 mg = 2,5 mL</span> en 60 s, cada minuto hasta un máximo de 2 mg. <span class="w">Cuidado si toma benzodiacepinas a diario o tiene riesgo de convulsiones${S}.</span></li></ul></li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2 y capnografía durante cualquier sedación${S}. TA tras propofol, etomidato o metamizol. Dolor y RASS tras cada bolo. En el intubado, adaptación al ventilador, TA y FC (taquicardia o HTA pueden ser dolor o despertar${S}).</p>`},
   {h:"Notas", b:`<ul><li><b>Perfusiones</b>: TMU, fentanilo 1-4 µg/kg/h, midazolam 0,04-0,4 mg/kg/h y propofol 0,25-3 mg/kg/h para sedación. IGESAN-trauma: fentanilo 1-4 µg/kg/h, midazolam 0,2-0,4 mg/kg/h o propofol 4-10 mg/kg/h. Las de tu hoja son más bajas: empieza por ahí y titula.</li>
<li>El TMU no da una dosis de ketamina para sedación ni analgesia IV en adultos fuera de la inducción y el delirium agitado; la ketamina analgésica sale de tu hoja (marcada con asterisco).</li></ul>`}
  ]
 },

 "patologias|Ventilación mecánica en el traslado": {
  upd:"21/11/2026",
  src:"ERC 2025, Post-RCE (Vt 6-8 mL/kg de peso ideal, normocapnia 35-45 mmHg, SpO2 94-98 %) y ALS (ventilador durante la RCP) · TMU, cap. 3.9 (HTIC con riesgo vital: pCO2 25-30) y cap. 2.2 (SpO2 88-92 % con riesgo de hipercapnia) · ATLS 10.ª ed., cap. 2 · Manuales del Medumat Standard² y del Monnal T60 (valores de fábrica, consumo de O2) · Tu chuleta T1 (alarmas, neumotaponamiento, O2).",
  blocks:[
   {h:"Valorar", b:`<p>Todo paciente intubado o con supraglótico que trasladas. En la USVA: ${LK("eq-medumat-standard2","Medumat Standard²")} o ${LK("eq-monnal-t60","Monnal T60")}. En el helicóptero: ${LK("eq-hamilton-t1-hems","Hamilton T1")}.</p>
<p>Lo primero es el <b>peso ideal</b>, que sale del sexo y la talla, no del peso real: ${LK("calc-pci","calculadora de peso ideal y Vt")}.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Modo</b>: volumen controlado (Medumat IPPV, Monnal VCV)${S}.</li>
<li><b>Vt</b>: 6-8 mL/kg de peso ideal.</li>
<li><b>FR</b>: 12-15 para empezar (fábrica: Medumat 12, Monnal 15). Ajústala por EtCO2 hasta la normocapnia: PaCO2 35-45 mmHg. La EtCO2 suele quedar por debajo de la PaCO2${S}.</li>
<li><b>PEEP</b>: 5 cmH2O para empezar${S}. Súbela si la oxigenación no mejora con la FiO2.</li>
<li><b>FiO2</b>: 1 al empezar; después, baja hasta SpO2 94-98 %. Con riesgo de hipercapnia (EPOC), 88-92 %.</li>
<li><b>Presión</b>: límite de presión o alarma de presión alta por encima de la presión pico habitual. Fábrica del Medumat adulto: Pmax 30 mbar. Súbela a conciencia en el asma, la obesidad o la RCP. Si se alcanza, el Vt no entra.</li>
<li><b>Situaciones especiales</b>:
 <ul><li><b>Asma y EPOC</b>: FR baja y espiración larga; vigila la auto-PEEP${S}.</li>
 <li><b>TCE</b>: normocapnia. Con signos de herniación (GCS &lt; 9 que cae, midriasis arreactiva, descerebración), el TMU indica hiperventilar a pCO2 25-30 mmHg, como puente${S}.</li>
 <li><b>RCP</b>: ver ${LK("pat-pcr-en-el-adulto","PCR en el adulto")} (volumen, Vt 6-8 mL/kg, FR 10, PEEP 0-5, alarma 60-70 cmH2O, trigger apagado).</li>
 <li><b>Tras la RCE</b>: ver ${LK("pat-cuidados-tras-la-recuperacion-de-la-circulacion","Cuidados tras la RCE")}.</li></ul></li>
<li><b>Sedoanalgesia</b> continua: ${LK("pat-sedoanalgesia","Sedoanalgesia")}.</li>
<li><b>Si se descompensa</b> (desatura, sube la presión o cae el volumen)${S}: desconecta del ventilador y ventila con bolsa y O2 al 100 %. Repasa:
 <ul><li><b>D</b>esplazamiento del tubo: capnografía y laringoscopia.</li>
 <li><b>O</b>bstrucción: aspira, comprueba que no esté acodado o mordido.</li>
 <li><b>N</b>eumotórax: ausculta, eco; descomprime si está a tensión.</li>
 <li><b>E</b>quipo: O2, conexiones, batería, ventilador.</li>
 <li><b>A</b>trapamiento (auto-PEEP): desconecta y deja espirar; baja la FR.</li></ul></li></ol>`},
   {h:"Monitorizar", b:`<p>Capnografía de onda continua, SpO2, presión pico, volumen espirado y volumen minuto, TA. Presión del balón de 20-30 cmH2O. Ajusta las alarmas a este paciente, no las de fábrica.</p>`},
   {h:"Traslado", b:`<ul><li><b>Oxígeno</b>: ${LK("calc-o2","calculadora de oxígeno")}. Lleva el doble de lo calculado para el trayecto.
 <ul><li>Monnal: gasta la ventilación del paciente más 4 L/min propios. El manual pone un ejemplo: una bala de 5 L a 200 bar (1.000 L) dura alrededor de 1 h 15 min con FiO2 100 %.</li>
 <li>Medumat con O2 100 %: tiempo (min) = O2 disponible (L) / (Vt en L × FR + 0,3). En Air Mix dura el doble.</li></ul></li>
<li><b>Altitud</b>: el balón del tubo se expande; mide el neumotaponamiento tras el ascenso y antes del aterrizaje.</li>
<li><b>Ventilador de reserva</b>: bolsa autoinflable con reservorio siempre a mano.</li></ul>`},
   {h:"Notas", b:`<ul><li>Fuera de la RCP y de la RCE, ninguna fuente del proyecto da una pauta de ventilación inicial del adulto en el traslado. La FR, la PEEP y el modo de partida llevan asterisco o salen de los valores de fábrica de los equipos.</li>
<li>La hiperventilación a pCO2 25-30 mmHg es del TMU para la HTIC con riesgo vital; fuera de ese caso, normocapnia.</li></ul>`}
  ]
 },

 "patologias|Ventilación no invasiva": {
  upd:"21/11/2026",
  src:"Guía «VMNI. Aplicación en pacientes agudos», v3.0 (Fumero y Rodríguez) · «VMNI: aplicación en el paciente agudo», documentación de apoyo, 2.ª ed. 2020 (mismos autores; ERS/ATS 2017, BTS 2016) · TMU, cap. 2.7 (VMNI en IRA y alto flujo) · Manuales del Monnal T60 (PS/NIV, CPAP) y del Medumat Standard² (CPAP).",
  blocks:[
   {h:"Valorar", b:`<p><b>Indicación</b>:</p>
<ul><li>Clínica: disnea moderada o grave, FR &gt; 24 (&gt; 30 en restrictivos), musculatura accesoria, respiración paradójica.</li>
<li>Gasometría: pCO2 &gt; 45 mmHg con pH &lt; 7,35, o PaO2/FiO2 &lt; 200. Sin gasometría: SpO2/FiO2 &lt; 270 (${LK("calc-pafi-spfi-e-indice-rox","SpFi")}).</li></ul>
<p><b>Dónde funciona</b>:</p>
<ul><li><b>EPOC agudizada</b> con acidosis respiratoria (pH 7,25-7,35): primera opción. Con pH &lt; 7,20 se puede intentar si no hay criterio de IOT inmediata.</li>
<li><b>EAP cardiogénico</b>: CPAP o binivel, igual de eficaces. Con acidosis respiratoria, binivel.</li>
<li><b>Síndrome de hipoventilación-obesidad</b> y <b>neuromusculares</b>: binivel.</li>
<li>Inmunodeprimido con IRA hipoxémica, paciente no candidato a IOT, paliativo con disnea.</li>
<li><b>Asma</b>: no de rutina.</li></ul>
<p><b>Contraindicaciones</b>: parada respiratoria, indicación de IOT, coma (GCS ≤ 8) o no protege la vía aérea, inestabilidad hemodinámica, SCA o arritmia ventricular maligna, trauma o cirugía facial, de vía aérea alta o esofágica, vómitos o HDA, neumotórax no tratado, obstrucción fija de la vía aérea alta, negativa del paciente. Relativas: agitación, secreciones abundantes.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>Explica la técnica. Paciente a 45°. Monitorización completa.</li>
<li>Mascarilla <b>oronasal</b> de la talla correcta.</li>
<li>Inicia la ventilación y acerca la mascarilla a la cara sin fijar el arnés. Cuando se adapte, fija el arnés con la mínima tensión: tienen que caber uno o dos dedos.</li>
<li><b>IRA hipoxémica (EAP)</b>: CPAP 5-6 cmH2O; sube de 2 en 2 hasta 10. FiO2 0,4 para empezar.</li>
<li><b>IRA hipercápnica (EPOC, SHO)</b>: binivel en modo S/T.
 <ul><li>IPAP 8-10, EPAP 4-5, FR de seguridad 12-15, FiO2 0,4.</li>
 <li>Sube la IPAP de 2 en 2 hasta un Vt de 6-8 mL/kg (de peso ideal${S}: ${LK("calc-pci","calculadora")}), menos FR y menos musculatura accesoria. La mayoría de los EPOC mejoran con IPAP de 15-20.</li>
 <li>Sube la EPAP de 2 en 2 si hay esfuerzos que no disparan (auto-PEEP). Cada vez que subas la EPAP, sube lo mismo la IPAP.</li>
 <li>EPOC: Ti 0,3-1 s; relación I:E 1:2 a 1:4. Restrictivos: Ti 0,5-1,5 s; I:E 1:1 a 1:2. Rampa corta en el paciente agudo.</li>
 <li>SHO: suele necesitar IPAP 20-30 (empezando por 16) y EPAP 8-10 (empezando por 6); Ti 1,2-1,5 s.</li></ul></li>
<li><b>SpO2 objetivo</b>: 88-92 % en el hipercápnico; 94-98 % en el hipoxémico.</li>
<li>Si la ansiedad impide adaptarlo: midazolam en bolo pequeño, ${DK(0.02, 0.08, "mg", 5, "5 mg/mL")} (dosis de sedación consciente del TMU). Ver ${LK("pat-sedoanalgesia","Sedoanalgesia")}.</li>
<li><b>Asincronías</b>:
 <ul><li>Contrae el esternocleidomastoideo: sube la IPAP.</li>
 <li>Contrae el abdomen al espirar: baja la IPAP.</li>
 <li>Esfuerzos que no disparan: sube la EPAP o sensibiliza el trigger.</li>
 <li>Doble disparo: alarga el Ti o endurece el trigger.</li>
 <li>Autodisparo: busca fugas y endurece el trigger.</li>
 <li>Vt bajo: corrige las fugas. Si la IPAP pasa de 30 cmH2O, reconsidera la VMNI.</li></ul></li>
<li><b>En los equipos</b>:
 <ul><li><b>Monnal T60</b>: modo PS/NIV o CPAP. <span class="w">La PS se suma a la PEEP</span>: para una IPAP de 15 y una EPAP de 5, programa PS 10 y PEEP 5. Topes en NIV: PS 25 y PEEP 15.</li>
 <li><b>Medumat Standard²</b>: modo CPAP (PEEP hasta 20 mbar).</li>
 <li><b>Hamilton T1</b>: NIV y NIV-ST son opcionales; comprueba si tu equipo los tiene.</li></ul></li></ol>`},
   {h:"Monitorizar", b:`<p>FR, SpO2, nivel de conciencia, disnea, trabajo respiratorio, Vt y fugas. TA cada 5 min al principio. La mejoría se ve en la primera hora; hasta un 25 % de los fracasos ocurren en las 2 primeras horas.</p>
<p><b>Fracaso, piensa en IOT</b>: el pH vuelve a bajar pese a una VMNI óptima, la FR sigue &gt; 25, empeora la conciencia o aumenta el trabajo respiratorio.</p>
<p><b>Complicaciones</b>: úlceras por presión, distensión gástrica (con IPAP &gt; 25), aspiración, neumotórax, hipotensión, hiperinsuflación dinámica en el obstructivo.</p>`},
   {h:"Notas", b:`<ul><li><b>Parámetros iniciales</b>: la guía v3.0 empieza con IPAP 8, EPAP 4 y CPAP 6; el TMU, con IPAP 8-10, EPAP 3-5 y CPAP 10; la documentación de apoyo, con CPAP 5-6 y binivel 15/5 en el EAP con acidosis.</li>
<li><b>Topes</b>: el TMU pone IPAP máxima 20 y EPAP máxima 8; la guía v3.0, EPAP máxima 12 y consultar si la IPAP pasa de 30; la documentación de apoyo cita ventilación de alta intensidad a 25-30 en el EPOC.</li>
<li><b>Vt objetivo</b>: 6-8 mL/kg en la guía v3.0; más de 7-10 mL/kg en el TMU; 8-10 mL/kg en el SHO.</li>
<li>Ninguna fuente aclara si el Vt objetivo de la VMNI es por peso real o ideal; aquí se usa el ideal${S}.</li></ul>`}
  ]
 },

 "equipos|Monnal T60": {
  upd:"21/11/2026",
  src:"Monnal T60, manual de instrucciones (Air Liquide, YL069000 rev. 6, 2017, software V2.4.x): apdos. IV.5-IV.11, IV.16, V.7, IX.2.3, IX.4.2.3, IX.4.2.6, IX.4.3 y IX.4.4 · ERC 2025, ALS (ventilación durante la RCP).",
  blocks:[
   {h:"Valorar", b:`<p>Ventilador de turbina de la USVA: usa aire ambiente y mezcla O2, así que la FiO2 va de 21 a 100 %. Sirve para ventilación invasiva y no invasiva y tiene función de alto flujo (sin gafas de alto flujo en la USVA, no se usa).</p>
<p><b>Modos</b>: VCV, PCV, PS, SIMV (y sus versiones NIV), CPAP. Opcionales: Duo-Levels, PSIMV, PRVC y PS-Pro. La CPV para la RCP la tenéis activada.</p>
<p><b>Categorías</b>: adulto (Vt 100-2.000 mL, tubuladura de 22 mm), niño (50-500 mL) y bebé de 3 kg o más (20-75 mL, tubuladura de 10-12 mm). La categoría tiene que coincidir con el circuito.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Pruebas automáticas</b> con el circuito puesto y la categoría correcta. Si sale «Resistencia del circuito no evaluada», revisa la categoría, el circuito y los filtros.</li>
<li><b>Nuevo paciente</b>: categoría, sexo y talla. El peso que muestra es el ideal.</li>
<li><b>Arranque de emergencia</b>: tecla <i>VCV Ventil. de emergencia</i>. Da 8 mL/kg de peso ideal (configurable entre 6 y 8) con FiO2 100 % en el adulto. Revisa la FR y la PEEP después.</li>
<li><b>Preoxigenación</b>: tecla <i>Oxigenación previa / NIV</i>, que arranca PS/NIV con O2 100 %.</li>
<li><b>Modos</b>: tecla <i>Modos de ventilación</i>, elige el modo, pulsa <i>Validar</i>, ajusta y arranca.
 <ul><li><b>VCV</b>: Vt, FR, PEEP, I:E, trigger. Sin ventilación de apnea.</li>
 <li><b>PCV</b>: <span class="w">la PI es la presión total e incluye la PEEP.</span> Para 15 cmH2O por encima de una PEEP de 5, programa PI 20.</li>
 <li><b>PS y PS/NIV</b>: <span class="w">la PS se suma a la PEEP.</span> Ajusta también la FR mínima, el Ti máximo y el Trig.E. En NIV, tope de PS 25 y de PEEP 15, Trig.E al 50 %, alarmas de VTi apagadas. La diferencia entre VTi y VTe es la fuga.</li>
 <li><b>CPAP</b>: activa la ventilación de apnea (T apnea).</li></ul></li>
<li><b>Tecla 100 % O2</b>: FiO2 al 100 % durante 2 min; después vuelve sola al valor anterior.</li>
<li><b>CPV en la PCR</b> (vuestro Monnal la tiene; solo adulto). Fase de compresiones: alterna dos presiones sincronizadas (por defecto f 10, presión baja 5, alta 20 cmH2O, T alto 1 s). <span class="w">La FiO2 por defecto de esta fase es 50 %: súbela al 100 %.</span> Tecla RCE: pasa a ventilación asistida por presión (por defecto f 15, PEEP 5, PI 15). Si vuelves a comprimir, regresa a la fase de compresiones. Tiene pausa para el análisis del desfibrilador.</li>
<li><b>Alto flujo</b>: necesita O2 de alta presión, humidificador y gafas nasales específicas, con circuito de una sola rama en la salida inspiratoria. <span class="w">En la USVA no se puede usar: no hay gafas de alto flujo.</span></li></ol>`},
   {h:"Monitorizar", b:`<ul><li><b>¡¡¡Presión alta!!!</b>: salta tras 3 ciclos seguidos por encima del límite. Al llegar al umbral, el ventilador corta la inspiración: el Vt no entra. Revisa el tubo, las secreciones, el broncoespasmo y la adaptación.</li>
<li><b>¡¡¡Paciente desconectado!!!</b>: desconexión o fuga excesiva; salta en menos de 17 s. Revisa también que la categoría sea la correcta.</li>
<li><b>¡¡¡Rama espiratoria potencialmente obstruida!!!</b>: circuito obstruido o membrana de la válvula espiratoria pegada.</li>
<li><b>¡¡¡Unidad fuera de servicio!!!</b>: ventila con bolsa y cambia de equipo.</li>
<li>Ajusta los umbrales de alarma a cada paciente.</li></ul>`},
   {h:"Traslado", b:`<ul><li><b>O2</b>: alta presión a 2,8-6 bar (bala) o baja presión a 0-1,5 bar (concentrador; con baja presión no hay alto flujo y puede no llegar a FiO2 100 %). Gasta la ventilación del paciente más 4 L/min propios. Ejemplo del manual: una bala de 5 L a 200 bar (1.000 L) da unos 75 min con FiO2 100 %. ${LK("calc-o2","Calculadora de oxígeno")}.</li>
<li><b>Batería</b>: interna más una auxiliar que se cambia sin parar el ventilador. Unas 2,5 h cada una con ajustes estándar de adulto (5 h en total, a 25 °C). Si se conecta a 12-24 V del vehículo, carga.</li></ul>`},
   {h:"Pediatría", b:`<p>Categoría niño: Vt de 50-500 mL, tubuladura de 22 mm si el Vt es de más de 100 mL y de 15 mm si es de menos. Categoría bebé: de 3 kg en adelante, Vt de 20-75 mL, tubuladura de 10-12 mm. La CPV no está disponible en niño ni en bebé.</p>`},
   {h:"Notas", b:`<ul><li>La CPV es una solución del fabricante con dos niveles de presión. El ERC 2025 recomienda, durante las compresiones, modo volumen con Vt 6-8 mL/kg, FR 10, PEEP 0-5, alarma de presión pico en 60-70 cmH2O y trigger apagado (ver ${LK("pat-pcr-en-el-adulto","PCR en el adulto")}).</li>
<li>Manual en castellano del software V2.4.x. Si tu equipo tiene otra versión, los nombres de las teclas pueden cambiar.</li></ul>`}
  ]
 },

 "equipos|Medumat Standard²": {
  upd:"21/11/2026",
  src:"MEDUMAT Standard², instrucciones de uso (Weinmann, WM 68011a, 11/2013): apdos. 1.1, 2.1, 4.7, 4.11.3, 5.3.7, 6, 9, 12.1 y 12.2.",
  blocks:[
   {h:"Valorar", b:`<p>Ventilador neumático de emergencia de la USVA: funciona con O2 medicinal a 2,7-6 bar. Ventilación invasiva y no invasiva para lactantes, niños y adultos. <span class="w">No sirve para neonatos.</span> Vt mínimo de 50 mL.</p>
<p><b>Modos</b>: IPPV (volumen controlado), CPAP, RCP y RSI. Opcionales: S-IPPV, SIMV, inhalación, Demand y MEDUtrigger. Comprueba cuáles tiene activados tu equipo.</p>
<p><b>Rangos</b>: Vt 50-2.000 mL, FR 5-50, Pmax 10-65 mbar, PEEP 0-20 mbar. En los modos mandatorios, la I:E es fija en 1:1,7. Válvula de seguridad mecánica a 100 mbar.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Al encender</b> hace un autotest y una cuenta atrás de 20 s. <span class="w">Si no eliges nada, empieza a ventilar con los ajustes del paciente anterior.</span> Gira cualquier mando para pararla.</li>
<li><b>Modos de emergencia</b> (arrancan en IPPV, O2 100 %, PEEP 0):
 <ul><li>Adulto: Vt 600 mL, FR 12, Pmax 30 mbar.</li>
 <li>Niño: Vt 200 mL, FR 20, Pmax 25 mbar.</li>
 <li>Lactante: Vt 100 mL, FR 30, Pmax 20 mbar.</li></ul>
 Después ajusta Vt, FR, PEEP y Pmax.</li>
<li><b>Nuevo paciente</b>: talla (50-250 cm, de 5 en 5) y sexo. Calcula el peso ideal y el Vt según los mL/kg configurados en el menú del operador (4-10 mL/kg).</li>
<li><b>Mandos</b>: el izquierdo, Vt; el central, FR; el derecho, PEEP, Pmax y modo de emergencia.</li>
<li><b>RSI</b>: al entrar da O2 100 % a demanda para preoxigenar en respiración espontánea. Pasa a <i>Manual</i> para dar ventilaciones con el MEDUtrigger (Vt y presión fijos) mientras intubas o compruebas el tubo. Tras asegurar la vía aérea, <i>Contin.</i> pasa a IPPV.</li>
<li><b>RCP</b>: botón RCP. Metrónomo 30:2, 15:2 o continuo (intubado). La PEEP pasa a 0. En 30:2 y 15:2 das las ventilaciones con el MEDUtrigger. En continuo, la opción <i>Pausa</i> detiene la ventilación 50 s para el análisis del desfibrilador. Si el desfibrilador también tiene metrónomo, apaga el del Medumat.</li>
<li><b>CPAP</b>: PEEP y Pmax; solo con respiración espontánea suficiente.</li>
<li><b>Trigger</b>: el paciente dispara con −1,3 mbar si hay PEEP y con −0,8 mbar sin PEEP. Si no consigue disparar, pon una PEEP de más de 2 mbar o sube la FR mandatoria.</li>
<li><b>Air Mix</b>: mezcla aire ambiente y ahorra O2, pero la FiO2 no es fija (depende del volumen minuto y de la presión). <span class="w">En ambiente tóxico, con humo o contaminado, usa O2 100 %.</span> Si ventilas en Air Mix a un paciente infeccioso, cambia el filtro de entrada después.</li>
<li><b>Inhalación</b> (opcional): O2 a 1-10 L/min. <span class="w">No admite nebulizador.</span></li></ol>`},
   {h:"Monitorizar", b:`<ul><li>Manómetro en pantalla: la línea roja es la Pmax y la verde, la presión pico real. Si baja la compliancia, la presión sube hasta la Pmax y el volumen entregado cae.</li>
<li><b>Alarmas rojas</b>:
 <ul><li><b>Presión de vía aérea alta</b>: obstrucción, tubo mal colocado, Pmax baja, tubuladura acodada.</li>
 <li><b>Presión de vía aérea baja</b>: fuga, desconexión, mascarilla mal sellada.</li>
 <li><b>PEEP alta</b>: obstrucción o espiración demasiado corta (auto-PEEP).</li>
 <li><b>Apnea</b>: sin inspiración en 30 s (59 s en modo RCP).</li>
 <li><b>Presión de suministro &lt; 2,7 bar</b>: bala cerrada o casi vacía.</li></ul>
 Las de presión y PEEP saltan tras dos ciclos seguidos.</li>
<li><b>Vt no alcanzable</b> (amarilla): parámetros incoherentes o suministro de O2 insuficiente.</li></ul>`},
   {h:"Traslado", b:`<ul><li><b>Autonomía de O2</b>: O2 disponible (L) = volumen de la bala × presión. Con O2 100 %: tiempo (min) = O2 disponible / (Vt en L × FR + 0,3). En Air Mix, el doble. Ejemplo del manual: bala de 10 L a 200 bar, Vt 500 mL y FR 12 → 317 min con O2 100 %. ${LK("calc-o2","Calculadora de oxígeno")}.</li>
<li><b>Batería</b>: unas 6 h. Cuando aparece «batería vacía», quedan 15 min exactos.</li>
<li>Funciona de −18 a 50 °C y hasta 5.000 m de altitud.</li>
<li>No lo pongas en una bolsa cerrada: tapa las alarmas. Mantén libre la válvula del paciente.</li>
<li>Al desfibrilar, que el gas espirado salga lejos del tórax.</li></ul>`},
   {h:"Pediatría", b:`<p>Para tallas de hasta 154 cm, el peso ideal se calcula como 2,05 × e^(0,02 × talla). El Vt mínimo es 50 mL. El espacio muerto de la válvula del paciente (12-28 mL según la tubuladura y el codo) pesa mucho con Vt pequeños: tenlo en cuenta en el lactante. No usar en neonatos.</p>`},
   {h:"Notas", b:`<ul><li>Manual en inglés de 2013. Los textos en pantalla de tu equipo pueden estar en castellano y con otras etiquetas.</li>
<li>Las funciones RSI con Demand, S-IPPV, SIMV e inhalación son opcionales y no sabemos si vuestro equipo las tiene: si no aparecen en el menú, no están activadas. Si el RSI con Demand está activo, hace de válvula a demanda con O2 100 %.</li>
<li>Fórmula de peso ideal del adulto (más de 154 cm): hombre, 50 + 2,3 × (talla/2,54 − 60); mujer, 45 + 2,3 × (talla/2,54 − 60).</li></ul>`}
  ]
 }

});

/* ---------- LOTE 3a · Arritmias, síncope, dispositivos y terapia eléctrica (21/11/2026) ---------- */
const DOSE = (mgkg, conc, cap) => { const mg = cap ? Math.min(mgkg*KG, cap) : mgkg*KG; return out(mg) + " mg = " + out(mg/conc) + " mL"; };

Object.assign(CHAPTERS, {

 "patologias|Bradiarritmias": {
  upd:"21/11/2026",
  src:"ERC 2025, ALS (arritmias periparada: signos de gravedad, bradicardia) · TMU, cap. 1.1 (tabla 1.1-1, marcapasos transcutáneo, aminofilina, dopamina) · Tu hoja de fármacos (atropina, isoprenalina, adrenalina, glucagón).",
  blocks:[
   {h:"Valorar", b:`<p><b>Signos de gravedad</b>: shock (TAS &lt; 90 con mala perfusión), síncope, insuficiencia cardiaca (EAP o ingurgitación yugular) o isquemia (dolor o ECG).</p>
<p><b>ECG</b>:</p>
<ul><li><b>Sinusal</b>: P sinusal, FC &lt; 60, PR normal. Paro sinusal: pausas de más de 3 s sin P.</li>
<li><b>BAV de 1.er grado</b>: PR &gt; 0,2 s; todas las P conducen.</li>
<li><b>BAV de 2.º grado Mobitz I</b>: el PR se alarga hasta que una P no conduce. QRS estrecho, nodal.</li>
<li><b>BAV de 2.º grado Mobitz II</b>: P bloqueadas con PR constante. Suele tener QRS ancho, infrahisiano.</li>
<li><b>BAV 2:1 o de alto grado</b> (3:1 o más): no se puede clasificar como tipo I o II.</li>
<li><b>BAV completo</b>: disociación AV. Escape estrecho y FC &gt; 40 si es nodal (mejor tolerado); ancho y FC &lt; 40 si es infranodal (peor).</li>
<li><b>Bradicardia-taquicardia</b>: bradicardia alternando con FA o flúter rápidos.</li></ul>
<p>Si parece una asistolia, busca ondas P: responde al marcapasos.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>ABCDE, O2 si SpO2 &lt; 94 %${S}, vía venosa, ECG de 12 derivaciones. Busca la causa: isquemia (cara inferior), fármacos (betabloqueantes, verapamilo, diltiazem, digoxina, amiodarona), hiperpotasemia, hipotermia.</li>
<li><b>Sin signos de gravedad</b>: observa y traslada monitorizado. Riesgo de asistolia si hay Mobitz II, BAV completo con QRS ancho o pausas de más de 3 s${S}: lleva los parches puestos.</li>
<li><b>Con signos de gravedad</b>: <b>atropina</b> 1 mg/mL: <span class="v">0,5 mg = 0,5 mL</span> IV o IO, cada 3-5 min hasta un total de 3 mg.
 <ul><li><span class="w">No atropina en el trasplantado cardiaco</span>: puede provocar BAV de alto grado o paro sinusal. Usa aminofilina.</li>
 <li><span class="w">No atropina en el BAV de alto grado con QRS ancho</span>: no funciona y puede empeorarlo.</li></ul></li>
<li><b>Si la atropina no basta</b>:
 <ul><li><b>Isoprenalina</b>: 1 mg (5 amp de 0,2 mg) en 250 mL = 4 µg/mL. Empieza por 5 µg/min (2-10 µg/min) → <span class="v">75 mL/h (30-150 mL/h)</span>.</li>
 <li><b>Adrenalina</b>: 1 mg en 100 mL de SSF = 10 µg/mL. 2-10 µg/min → <span class="v">12-60 mL/h</span>.</li></ul></li>
<li><b>Marcapasos transcutáneo</b> si persiste la inestabilidad pese a los fármacos, o de entrada si no hay respuesta (ver ${LK("eq-desfibrilacion-cardioversion-y-marcapasos","Desfibrilación, cardioversión y marcapasos")}). Mientras lo preparas, si la atropina no funciona, puedes intentar golpes con el puño cerrado en el precordio.</li>
<li><b>Causas especiales</b>:
 <ul><li>Trasplante cardiaco o lesión medular: aminofilina <span class="v">100-200 mg</span> IV lenta.</li>
 <li>Betabloqueantes o calcioantagonistas: glucagón 0,1 mg/kg → <span class="v">${out(0.1*KG)} mg</span> IV (viales de 1 mg). Ver ${LK("pat-betabloqueantes-y-calcioantagonistas","Betabloqueantes y calcioantagonistas")}.</li>
 <li>Hiperpotasemia: ${LK("pat-hiperpotasemia","Hiperpotasemia")}. Digoxina: ver ${LK("pat-antidotos","Antídotos")}.</li></ul></li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo con los parches de desfibrilación puestos, TA, nivel de conciencia y perfusión. Tras cada fármaco, FC y TA. Con marcapasos: captura eléctrica y pulso femoral.</p>`},
   {h:"Traslado", b:`<p>Monitorizado, con parches puestos y marcapasos preparado. Hospital con posibilidad de marcapasos transvenoso${S}. Si la causa es un SCA, ver ${LK("pat-codican-sca-con-elevacion-del-st","Codican")}.</p>`},
   {h:"Notas", b:`<ul><li>Isoprenalina: el ERC empieza por 5 µg/min; el TMU y tu hoja dan 2-10 µg/min.</li>
<li>Aminofilina: el ERC da 100-200 mg IV lentos en trasplante y lesión medular; el TMU, 200 mg en 30 min (1 amp en 50 mL de SG 5 %) y la añade en el IAM inferior.</li>
<li>El TMU incluye la dopamina a 5-15 µg/kg/min si hay hipotensión que no responde a volumen. No está en tu hoja.</li>
<li>El ERC prefiere el marcapasos transvenoso precoz y deja el transcutáneo como puente; en la calle, el transcutáneo es el disponible.</li></ul>`}
  ]
 },

 "patologias|Taquiarritmias": {
  upd:"21/11/2026",
  src:"ERC 2025, ALS (arritmias periparada: cardioversión, energías, amiodarona, procainamida, TV polimorfa) · TMU, cap. 1.10 (tabla 1.10-1, TPSV, QRS ancho, criterios de TV, torsade de pointes, FA preexcitada) · Tu hoja de fármacos (adenosina, amiodarona, procainamida, sulfato de magnesio, isoprenalina, sedación para la CVE).",
  blocks:[
   {h:"Valorar", b:`<p><b>¿Estable?</b> Signos de gravedad: shock (TAS &lt; 90 con mala perfusión), síncope, insuficiencia cardiaca, isquemia, alteración de la conciencia.</p>
<p><b>QRS estrecho (&lt; 0,12 s)</b>:</p>
<ul><li><b>Regular</b>: sinusal (P positiva en II, III y aVF; 100-160), TPSV (sin P visibles o detrás del QRS; 150-220), flúter 2:1 (ondas F en dientes de sierra; FC en torno a 150).</li>
<li><b>Irregular</b>: FA (ver ${LK("pat-fibrilacion-auricular","Fibrilación auricular")}) o flúter con conducción variable.</li></ul>
<p><b>QRS ancho (&gt; 0,12 s)</b>: el 80 % son TV. Que esté estable no descarta una TV. Sugieren TV: cardiopatía estructural o IAM previo, disociación AV (latidos de captura o fusión), QRS &gt; 140 ms con morfología de BRD o &gt; 160 ms con BRI, eje extremo, concordancia de V1 a V6.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>ABCDE, O2, vía venosa, ECG de 12 derivaciones (y grábalo durante cualquier maniobra), parches puestos.</li>
<li><b>Inestable: CVE sincronizada</b> con sedación (propofol ${DK(0.5, 1, "mg", 10, "10 mg/mL")} o etomidato ${DK(0.1, 0.2, "mg", 2, "2 mg/mL")}). Vigila la hipotensión al sedar. Energías iniciales:
 <ul><li>FA: máxima del equipo.</li>
 <li>Flúter y TPSV: 70-120 J y escalar.</li>
 <li>TV con pulso: 120-150 J y escalar.</li></ul>
 Si la CVE falla y sigue inestable: <b>amiodarona</b> 300 mg en 10-20 min (<span class="v">6 mL de 150 mg/3 mL, en 50 mL de SG 5 %</span>) o procainamida 10-15 mg/kg en 20 min (<span class="v">${rngO(10*KG, Math.min(15*KG, 1000))} mg = ${rngO(KG/10, Math.min(15*KG, 1000)/100)} mL de 100 mg/mL</span>), y repite la CVE. Después, amiodarona 900 mg en 24 h.</li>
<li><b>QRS estrecho regular, estable</b>:
 <ul><li>Maniobras vagales: Valsalva modificada${S} o masaje del seno carotídeo derecho 5-10 s (nunca los dos a la vez; no si hay soplo carotídeo o ictus previo). Ten atropina a mano.</li>
 <li><b>Adenosina</b> 6 mg/2 mL en bolo rápido por vena gruesa seguido de 20 mL de SSF: <span class="v">6 mg = 2 mL → 12 mg = 4 mL → 18 mg = 6 mL</span>. Avisa del malestar fugaz. Precaución en el asma y el EPOC.</li>
 <li>Si persiste y está estable: verapamilo 5-10 mg IV, diltiazem 20 mg IV en 2 min, o metoprolol 2,5-15 mg en bolos de 2,5 mg.</li>
 <li>Si no cede: CVE.</li>
 <li>Taquicardia sinusal: <span class="w">no la frenes</span>. Trata la causa (hipovolemia, fiebre, dolor, sepsis, shock).</li></ul></li>
<li><b>QRS ancho regular, estable</b>: trátala como TV.
 <ul><li>TV monomorfa con cardiopatía estructural o sustrato dudoso: el ERC recomienda <b>CVE sincronizada</b> aunque esté estable.</li>
 <li>Si el riesgo de la sedación es alto: procainamida 10 mg/kg en 20 min (<span class="v">${DOSE(10, 100)}</span>, máximo 17 mg/kg) o amiodarona 300 mg en 10-20 min. La procainamida es más eficaz, pero puede bajar la TA y alargar el QT.</li>
 <li>Corrige el potasio y el magnesio.</li></ul></li>
<li><b>TV polimorfa o torsade de pointes</b>:
 <ul><li>Sin pulso o inestable: desfibrilación, no sincronizada${S}. Ver ${LK("pat-pcr-en-el-adulto","PCR")}.</li>
 <li><b>Sulfato de magnesio</b> 2 g (<span class="v">13,3 mL de 1,5 g/10 mL</span>) en 100 mL en 10-20 min.</li>
 <li>Retira los fármacos que alargan el QT; corrige el K y el Ca.</li>
 <li>Sube la FC a 100: isoprenalina (4 µg/mL, <span class="v">30 mL/h</span> para empezar) o marcapasos.</li></ul></li>
<li><b>FA preexcitada</b> (WPW: irregular, muy rápida, QRS ancho y cambiante): ver ${LK("pat-fibrilacion-auricular","Fibrilación auricular")}. <span class="w">Nada de adenosina, verapamilo, diltiazem, betabloqueantes, digoxina ni amiodarona.</span></li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo y grabado, TA cada 3-5 min, SpO2, conciencia. Tras la CVE, bradicardia: ten atropina, isoprenalina y marcapasos preparados.</p>`},
   {h:"Notas", b:`<ul><li><b>Energías</b>: el TMU da, para cualquier inestable, 150-200-200 J bifásicos; para la TPSV, 50-100-150 J; para la TV o el QRS ancho, 100-150-200 J; y dice que el 90 % de los flúter revierten con 50 J o menos. Aquí se siguen las del ERC 2025.</li>
<li><b>Adenosina</b>: el ERC 2025 y el TMU suben a 18 mg; el protocolo IGESAN de RCP repite 12 mg.</li>
<li><b>Amiodarona</b>: el TMU da 5 mg/kg (unos 300 mg) en 10-20 min; si no hay CVE disponible, 300 mg en 5-10 min.</li>
<li>Verapamilo, diltiazem y metoprolol los lleva la 4390; no están en tu hoja. El esmolol, no consta.</li></ul>`}
  ]
 },

 "patologias|Fibrilación auricular": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.10 (FA de diagnóstico reciente: control de frecuencia y de ritmo, FA preexcitada, anticoagulación) · ERC 2025, ALS (FA inestable, control de frecuencia con FEVI baja, causas desencadenantes) · Tu hoja de fármacos.",
  blocks:[
   {h:"Valorar", b:`<p>RR irregular, sin ondas P, ondas f. FC ventricular habitual de 120-200.</p>
<ul><li><b>Duración</b>: ¿cuándo empezó? Si es de menos de 48 h o desconocida, cambia lo que se puede hacer en el hospital.</li>
<li><b>Desencadenantes</b>: sepsis, sobrecarga de volumen, shock, TEP, EPOC agudizada, hipertiroidismo, alcohol y tóxicos, pericarditis.</li>
<li><b>FA preexcitada</b>: muy rápida (hasta 300), irregular, QRS ancho y de amplitud cambiante. Puede degenerar en FV.</li>
<li><b>Signos de gravedad</b>: shock, síncope, EAP, isquemia.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>Monitor, vía, ECG de 12 derivaciones. Trata primero el desencadenante (fluidos en la sepsis, diurético en la sobrecarga).</li>
<li><b>Inestable por la FA: CVE sincronizada</b> con la energía máxima del equipo, parches anteroposteriores (más eficaces en la FA), con sedación (ver ${LK("pat-taquiarritmias","Taquiarritmias")}).</li>
<li><b>Control de frecuencia</b> si la FC es ≥ 120. Objetivo: 80-110 en reposo.
 <ul><li><b>FEVI conservada, sin insuficiencia cardiaca</b>: diltiazem 0,25 mg/kg en 2 min (<span class="v">${out(0.25*KG)} mg</span>, viales de 25 mg); a los 15 min, 0,35 mg/kg (<span class="v">${out(0.35*KG)} mg</span>) si hace falta. Alternativas: verapamilo 2,5-10 mg, metoprolol 2,5-5 mg en 2 min (hasta 15 mg) o atenolol 5 mg en 5 min.</li>
 <li><b>Insuficiencia cardiaca o FEVI &lt; 40 %</b>: amiodarona 5 mg/kg (<span class="v">${DOSE(5, 50)}</span> de 150 mg/3 mL) en 50 mL de SG 5 % en 30 min. Si está estable, otra opción es la dosis más baja de betabloqueante que deje la FC por debajo de 110.</li>
 <li>Digoxina 0,5 mg IV en 20-30 min si no se controla. No funciona si hay mucho tono simpático (fiebre, sangrado, hipoxia). <span class="w">No en la miocardiopatía hipertrófica obstructiva ni en el WPW.</span></li></ul></li>
<li><b>Control del ritmo</b> en la calle: solo con CVE si está inestable. <span class="w">Si está estable y la FA lleva más de 48 h o no sabes cuánto, nada de cardioversión: solo control de frecuencia.</span> La cardioversión farmacológica (flecainida, vernakalant, amiodarona) se decide en el hospital.</li>
<li><b>FA preexcitada</b>:
 <ul><li>Inestable: CVE sincronizada.</li>
 <li>Estable: procainamida 100 mg en 1 min cada 5 min hasta que cese, aparezca hipotensión, el QRS se ensanche más del 50 % o llegues a 17 mg/kg (máximo 1 g; a este peso, <span class="v">${out(Math.min(17*KG, 1000))} mg</span>). Alternativa: flecainida 2 mg/kg (<span class="v">${out(2*KG)} mg</span>) en 10 min.</li>
 <li><span class="w">Contraindicados: verapamilo, diltiazem, betabloqueantes, digoxina, adenosina y amiodarona.</span></li></ul></li></ol>`},
   {h:"Monitorizar", b:`<p>FC, TA (los calcioantagonistas y la amiodarona la bajan), signos de insuficiencia cardiaca, ECG continuo. Pregunta y anota la hora de inicio de los síntomas y si toma anticoagulantes.</p>`},
   {h:"Notas", b:`<ul><li>Anticoagulación (hospital): el TMU usa CHA2DS2-VASc; la app tiene la versión ${LK("calc-cha2ds2-va","CHA2DS2-VA")} y ${LK("calc-has-bled","HAS-BLED")}.</li>
<li>Diltiazem, verapamilo, metoprolol, digoxina y flecainida los lleva la 4390, aunque no están en tu hoja. El atenolol, no consta.</li>
<li>Amiodarona: el TMU, 5 mg/kg en 30 min y perfusión de 1.200 mg en 24 h; el ERC, para la inestabilidad con FEVI baja, sin dosis propia (en la periparada, 300 mg y 900 mg en 24 h).</li></ul>`}
  ]
 },

 "patologias|Síncope": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.7 (síncope cardiogénico, ortostático y situacional; anomalías del ECG; EGSYS; tabla 1.7-1, ortostatismo y masaje del seno carotídeo).",
  blocks:[
   {h:"Valorar", b:`<p>Pérdida de conciencia breve, de inicio rápido y recuperación completa y espontánea por hipoperfusión cerebral${S}. Descarta convulsión, hipoglucemia, intoxicación y TCE.</p>
<p><b>Sugiere origen cardiaco</b>:</p>
<ul><li>Palpitaciones antes, síncope durante el esfuerzo o tumbado, dolor torácico.</li>
<li>Cardiopatía estructural, arritmias ventriculares previas, signos de estenosis aórtica, portador de marcapasos o DAI.</li>
<li>Muerte súbita familiar antes de los 50 años.</li></ul>
<p><b>ECG de riesgo</b>: bloqueo bifascicular o QRS ≥ 0,12 s; BAV de 2.º grado; bradicardia sinusal persistente &lt; 50-60 o bloqueo sinoauricular; preexcitación; QTc &gt; 450 ms; BRD con ST elevado más de 2 mm en V1-V3 (Brugada); T negativas en precordiales derechas con onda épsilon (displasia arritmogénica); ondas Q de necrosis.</p>
<p><b>EGSYS</b>: palpitaciones previas +4; cardiopatía o ECG anormal +3; durante el esfuerzo +3; en decúbito +2; desencadenante −1; pródromos vegetativos −1. Más de 2: probable cardiogénico.</p>
<p><b>Síncope con otra clínica</b>: síndrome aórtico agudo, TEP, taponamiento, hemorragia digestiva, AIT vertebrobasilar.</p>`},
   {h:"Tratar", b:`<ol>
<li>ABCDE, glucemia, ECG de 12 derivaciones en todos${S}. Busca lesiones por la caída.</li>
<li>TA y FC tumbado y de pie (primeros 3 min). Ortostatismo positivo: la PAS cae 20 mmHg o más, la PAD 10 o más, o la PAS baja de 90, con síntomas.</li>
<li>Trata lo que encuentres: ${LK("pat-bradiarritmias","bradiarritmia")}, ${LK("pat-taquiarritmias","taquiarritmia")}, SCA, ${LK("pat-sindrome-aortico-agudo","síndrome aórtico")}, ${LK("pat-tromboembolismo-pulmonar","TEP")}, ${LK("pat-pericarditis-y-taponamiento","taponamiento")}, ${LK("pat-hemorragia-digestiva","hemorragia")}.</li>
<li>Ortostático por hipovolemia: fluidos y busca el sangrado o la deshidratación. Revisa diuréticos, vasodilatadores y betabloqueantes.</li>
<li><b>Masaje del seno carotídeo</b> como diagnóstico: solo con ECG y TA monitorizados y atropina a mano. Lado derecho 10 s, nunca los dos a la vez. No si ha tenido un ictus en los 3 meses previos o tiene enfermedad carotídea. Positivo: asistolia de 3 s o más o caída de la PAS de 50 mmHg o más.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo durante todo el traslado si hay sospecha cardiogénica: la arritmia puede repetirse. TA, conciencia, glucemia.</p>`},
   {h:"Traslado", b:`<p>Traslada al hospital si se sospecha un origen cardiaco, hay un ECG de riesgo, un portador de dispositivo, lesiones o se sospecha otra causa grave${S}. El vasovagal típico con ECG normal y recuperación completa puede valorarse para no trasladar, según el criterio del médico${S}.</p>`},
   {h:"Notas", b:`<p>El TMU no da criterios de alta extrahospitalaria. Lo marcado con asterisco es práctica clínica habitual.</p>`}
  ]
 },

 "patologias|Paciente con DAI o marcapasos": {
  upd:"21/11/2026",
  src:"ERC 2025, ALS (desfibrilación y RCP con DAI, imán, choques inapropiados, espigas de marcapasos unipolar, arritmias ventriculares recurrentes) · TMU, cap. 1.7 (síncope en portadores) y cap. 1.1 (marcapasos transcutáneo).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Dónde está</b>: bajo la clavícula izquierda, bajo el pectoral; DAI y marcapasos no se distinguen a simple vista. El DAI subcutáneo va en la pared torácica lateral izquierda, con el cable paralelo al esternón.</li>
<li><b>Descarga del DAI</b>: unos 40 J (80 J el subcutáneo). Hace como máximo 8 descargas por episodio, pero se reinicia si detecta otro.</li>
<li><b>Descargas apropiadas</b>: el ECG muestra TV o FV. Varias en poco tiempo: tormenta arrítmica${S}.</li>
<li><b>Descargas inapropiadas</b>: paciente consciente con FC relativamente normal, FA rápida o ruido de un cable roto.</li>
<li><b>Fallo del marcapasos</b>: bradicardia, síncope, espigas sin captura o ausencia de espigas.</li>
<li>Las espigas de un marcapasos unipolar pueden confundir al DEA y ocultar una FV.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>Monitor, parches de desfibrilación puestos a más de 8 cm del generador (o en posición anteroposterior) y ECG de 12 derivaciones.</li>
<li><b>Descargas apropiadas por TV o FV recurrente</b>: trata la arritmia (${LK("pat-taquiarritmias","Taquiarritmias")}): amiodarona, corrección de K y Mg. Reduce el tono simpático: sedación y analgesia${S}. Es tributario de reprogramación del DAI.</li>
<li><b>Descargas inapropiadas</b>: un <b>imán sobre el DAI</b> detiene las descargas mientras está colocado; no desactiva la estimulación del marcapasos. Fíjalo con esparadrapo${S}. Desde ese momento no está protegido: parches puestos y desfibrilador listo.</li>
<li><b>PCR</b>: RCP y desfibrilación externa como siempre, con los parches a más de 8 cm del generador. Si el DAI descarga mientras comprimes, puedes notarlo, sobre todo con los subcutáneos: reduce el contacto en ese momento.</li>
<li><b>Fallo del marcapasos con bradicardia sintomática</b>: ${LK("pat-bradiarritmias","Bradiarritmias")} (atropina, isoprenalina, marcapasos transcutáneo).</li>
<li>Pide su tarjeta del dispositivo y la medicación${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo, número y hora de las descargas, ritmo previo a cada una. Tras cualquier desfibrilación externa, el dispositivo debe revisarse en el hospital.</p>`},
   {h:"Traslado", b:`<p>Al hospital con unidad de arritmias o con capacidad para interrogar el dispositivo${S}. Imán colocado si hay descargas inapropiadas.</p>`},
   {h:"Notas", b:`<p>El efecto del imán sobre un marcapasos (estimulación asíncrona) no aparece en las fuentes del proyecto${S}.</p>`}
  ]
 },

 "equipos|Desfibrilación, cardioversión y marcapasos": {
  upd:"21/11/2026",
  src:"ERC 2025, ALS (posición de los parches, energías de desfibrilación y cardioversión, dispositivos implantados) · TMU, cap. 1.1 (marcapasos transcutáneo) y cap. 1.10 (cardioversión, bradicardia tras la CVE) · Manual del Medumat Standard² (O2 y desfibrilación). Manual del ZOLL X Series de la USVA, consultado en la web: Guía del operador del ZOLL X Series (9650-001355-01 Rev. M) (†) (cardioversión sincronizada y marcapasos).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Desfibrilación</b> (no sincronizada): FV, TV sin pulso. TV polimorfa inestable${S}.</li>
<li><b>Cardioversión sincronizada</b>: taquiarritmia con pulso e inestable; TV monomorfa con cardiopatía aunque esté estable.</li>
<li><b>Marcapasos transcutáneo</b>: bradicardia con signos de gravedad que no responde a fármacos; asistolia con ondas P.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Parches</b>: anterolateral de entrada (infraclavicular derecho y apical en la línea axilar media${S}). Anteroposterior para cambiar de vector en la FV refractaria y de elección en la CVE de la FA. A más de 8 cm de un DAI o marcapasos. Piel seca; rasura si hace falta${S}.</li>
<li><b>Desfibrilación</b>: energía y secuencia en ${LK("pat-pcr-en-el-adulto","PCR en el adulto")}. Durante la carga, sigue comprimiendo; pausa de menos de 5 s.</li>
<li><b>Cardioversión</b>:
 <ul><li>Sedación: propofol ${DK(0.5, 1, "mg", 10, "10 mg/mL")} o etomidato ${DK(0.1, 0.2, "mg", 2, "2 mg/mL")}. Con O2 y aspirador a mano.</li>
 <li>Activa <b>SINC</b> y comprueba que la marca cae sobre cada R; si no, cambia de derivación o la ganancia${S}.</li>
 <li>Energías iniciales: FA, la máxima; flúter y TPSV, 70-120 J; TV con pulso, 120-150 J. Escala si falla.</li>
 <li>Mantén el botón pulsado hasta que descargue (espera a la R)${S}. El ZOLL X Series <b>sale de SINC tras cada descarga</b> salvo que esté configurado de otra forma: reactívalo antes de repetir†. Si no aparece la marca «S» sobre las R, cambia de derivación: sin marca no descarga†. Para la CVE recomienda el cable de ECG estándar; los parches también sirven como fuente de ECG†.</li></ul></li>
<li><b>Marcapasos transcutáneo</b>:
 <ul><li>Analgesia y sedación ligera: fentanilo ${DK(0.5, 1, "µg", 50, "50 µg/mL")} ± midazolam a dosis bajas.</li>
 <li>Parches anterior (sobre el ápex) y posterior (zona medial de la escápula). En el ZOLL X Series, para el modo a demanda conecta también el cable de ECG y elige I, II o III con el QRS más alto (con el marcapasos encendido solo deja esas tres)†. No uses los cables OneStep para estimular†.</li>
 <li>Modo a demanda, FC 80. Empieza por 10-20 mA y sube hasta la <b>captura eléctrica</b>: cada espiga va seguida de un QRS ancho y su T${S}.</li>
 <li>Comprueba la <b>captura mecánica</b> con el pulso femoral (la contracción muscular engaña en el carotídeo${S}). Deja el umbral más un margen de unos 10 mA${S}. En el X Series la intensidad sube de 10 en 10 mA y baja de 5 en 5†. Hasta 200 mA en el inconsciente.</li></ul></li>
<li><b>Seguridad</b>: nadie toca al paciente ni a la camilla al descargar. El O2 lejos del tórax: si está con ventilador, que el gas espirado salga lejos de los parches.</li></ol>`},
   {h:"Monitorizar", b:`<p>Tras la CVE: ritmo, TA, SpO2 y vía aérea hasta que despierte. Bradicardia tras la CVE: atropina, isoprenalina y marcapasos preparados. Con marcapasos: captura continua (eléctrica y mecánica), dolor y sedación, piel bajo los parches.</p>`},
   {h:"Notas", b:`<ul><li>Equipo de la USVA: ZOLL X Series (bifásica de 1 a 200 J)†. Teclas y menús: ${LK("eq-monitor-desfibrilador-zoll","Monitor-desfibrilador ZOLL")}.</li>
<li>Energías del TMU (cap. 1.10): inestable genérico 150-200-200 J bifásicos; TPSV 50-100-150 J; QRS ancho 100-150-200 J; FA, inicial de 100 J; flúter, el 90 % revierte con 50 J o menos. Aquí se siguen las del ERC 2025.</li></ul>`}
  ]
 }

});

/* ---------- LOTE 3b · SCASEST, aorta, pericardio, HTA, ICA, TEP, isquemia arterial (21/11/2026) ---------- */
const DOBmLh = d => d*KG*60/1000;   // dobutamina de tu hoja: 1 amp (250 mg) en 250 mL = 1 mg/mL

Object.assign(CHAPTERS, {

 "patologias|SCA sin elevación del ST": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.9 (clasificación por ECG, medidas prioritarias, tabla 1.9-2 de antiagregantes, tabla 1.9-6 de estratificación del SCASEST, anticoagulantes) · IGESAN, Protocolo para el manejo inicial del síndrome coronario (2023), apdos. 2 y 6.4.1 · Tu hoja de fármacos (AAS, nitroglicerina, morfina).",
  blocks:[
   {h:"Valorar", b:`<p>Dolor, presión, pesadez o quemazón torácica irradiada a brazo izquierdo, cuello, espalda o mandíbula, intermitente o persistente. También disnea, epigastralgia, náuseas o síncope. Más atípico en diabéticos, mujeres y ancianos.</p>
<p><b>ECG en menos de 10 min</b>. Sin elevación persistente del ST: puede ser normal o mostrar descenso del ST, T negativas o elevación transitoria del ST. Repite el ECG si cambia el dolor.</p>
<p><b>Trátalo como un SCACEST</b> (${LK("pat-codican-sca-con-elevacion-del-st","Codican")}) si hay BRI o ritmo de marcapasos con isquemia prolongada, o un equivalente: ${LK("pru-equivalentes-de-scacest","Equivalentes de SCACEST")}. Haz V7-V9 si sospechas IAM posterior y V3R-V4R si es inferior.</p>
<p><b>Muy alto riesgo</b> (coronariografía en menos de 2 h):</p>
<ul><li>Arritmias graves o parada.</li>
<li>Inestabilidad hemodinámica o shock cardiogénico.</li>
<li>Angina persistente o recurrente refractaria al tratamiento.</li>
<li>Ascenso intermitente del ST.</li>
<li>Descenso del ST de más de 1 mm en 6 o más derivaciones con ascenso en aVR (tronco o multivaso).</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>Monitor con parches de desfibrilación, vía venosa, ECG de 12 derivaciones repetido.</li>
<li>O2 solo si la SpO2 es &lt; 90 %.</li>
<li><b>AAS</b> <span class="v">300 mg</span> VO masticado, sin cubierta entérica. Si no puede tragar: acetilsalicilato de lisina <span class="v">450 mg</span> IV (media ampolla).</li>
<li><b>Segundo antiagregante</b>:
 <ul><li><b>Muy alto riesgo</b> (SUC): ticagrelor <span class="v">180 mg</span> VO, aunque no se active como Codican.</li>
 <li>Resto: <span class="w">no de rutina</span> si no se conoce la anatomía coronaria y se prevé una coronariografía precoz (TMU).</li></ul></li>
<li><b>Heparina sódica</b> en el muy alto riesgo (SUC): 60-70 UI/kg, máximo 5.000 UI → <span class="v">${rngO(Math.min(60*KG, 5000), Math.min(70*KG, 5000))} UI = ${rngO(Math.min(60*KG, 5000)/1000, Math.min(70*KG, 5000)/1000)} mL</span> de heparina al 1 %. <b>En Tenerife es opcional</b>: según indique la Sala.</li>
<li><b>Nitroglicerina</b> si hay dolor: <span class="v">0,4 mg SL</span> cada 5-10 min, hasta 3 dosis. Si persiste el dolor o hay insuficiencia cardiaca: perfusión de 5 mg en 50 mL (100 µg/mL), 10-200 µg/min → <span class="v">6-120 mL/h</span>, subiendo cada 5-10 min. <span class="w">No si la PAS es &lt; 100, hay IAM de VD o ha tomado sildenafilo o vardenafilo en 24 h (tadalafilo en 36 h).</span></li>
<li><b>Morfina</b> si el dolor no cede con nitroglicerina o hay EAP: <span class="v">2-4 mg</span> (2-4 mL de la dilución a 1 mg/mL) IV lenta, cada 10-15 min. Máximo 15 mg.</li>
<li><b>Muy alto riesgo</b>: lo traslada la USVA. Comunícalo a la Sala para un hospital con hemodinámica.</li>
<li>Complicaciones: ${LK("pat-taquiarritmias","taquiarritmias")}, ${LK("pat-bradiarritmias","bradiarritmias")}, ${LK("pat-insuficiencia-cardiaca-aguda-y-eap","EAP")}, ${LK("pat-shock-abordaje-inicial","shock")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo y ECG de 12 derivaciones seriados (con cada cambio del dolor). TA antes y después de la nitroglicerina. Dolor (0-10). Signos de insuficiencia cardiaca.</p>`},
   {h:"Traslado", b:`<p>Muy alto riesgo: hospital con hemodinámica disponible. Resto: hospital útil, monitorizado y con parches puestos. Lleva el ECG inicial y los seriados.</p>`},
   {h:"Notas", b:`<ul><li><b>AAS-lisina IV</b>: el TMU da 150 mg; IGESAN, 450 mg (media ampolla) o 900 mg en 100 mL en 15-30 min; tu hoja, 450 mg.</li>
<li><b>Anticoagulación</b>: el TMU indica enoxaparina 1 mg/kg/12 h SC (de elección) o HNF 60-70 UI/kg (máximo 5.000 UI) en el SCASEST, en el contexto hospitalario. En el SUC, el muy alto riesgo recibe heparina sódica; en Tenerife, opcional según la Sala.</li>
<li><b>Ticagrelor en el SCASEST</b>: el SUC lo da en el muy alto riesgo; el TMU desaconseja el pretratamiento rutinario si se prevé coronariografía precoz y la anatomía es desconocida.</li>
<li><b>Morfina</b>: el TMU, máximo 15-20 mg; tu hoja, 3-5 mg con máximo 15 mg.</li>
<li><b>Nitroglicerina IV</b>: el TMU diluye 50 mg en 500 mL y empieza a 10 mL/h; tu hoja usa 5 mg en 50 mL.</li></ul>`}
  ]
 },

 "patologias|Síndrome aórtico agudo": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.8 (Stanford, factores de riesgo, objetivos de PA y FC, analgesia, betabloqueo y vasodilatadores, hipotensión) · TMU, cap. 1.2 (tabla 1.2-2) · Tu hoja de fármacos (labetalol, urapidilo, morfina).",
  blocks:[
   {h:"Valorar", b:`<p>Dolor torácico o interescapular brusco, muy intenso desde el inicio, desgarrador o que migra${S}. Puede acompañarse de síncope, déficit neurológico, isquemia de un miembro o abdominal, o paraplejia.</p>
<ul><li><b>Exploración</b>: toma la TA en <b>los dos brazos</b>; diferencia de pulsos o de TA${S}, soplo de insuficiencia aórtica.</li>
<li><b>Factores</b>: HTA (75 %), edad, aterosclerosis, cirugía aórtica previa, Marfan y otras conectivopatías, válvula bicúspide, coartación, cocaína, embarazo, antecedentes familiares, fluoroquinolonas.</li>
<li><b>Stanford A</b>: afecta a la aorta ascendente; cirugía urgente. <b>Stanford B</b>: no afecta a la ascendente; en general, tratamiento médico.</li>
<li><b>Eco</b>: aorta dilatada o flap, insuficiencia aórtica, derrame pericárdico.</li>
<li>Puede simular un SCA (sobre todo inferior) o un ictus.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>Dos vías gruesas, monitor, ECG. <span class="w">Si la sospecha es alta, no des AAS, ticagrelor ni heparina hasta descartarla${S}.</span></li>
<li><b>Analgesia</b>: morfina diluida a 1 mg/mL, <span class="v">2,5 mg = 2,5 mL</span> IV, repetible cada 10-15 min. Alternativa: fentanilo ${DK(0.5, 1, "µg", 50, "50 µg/mL")}${S}.</li>
<li><b>Objetivo en menos de 20 min</b>: PAS 100-120 mmHg y FC &lt; 60.</li>
<li><b>Primero el betabloqueante</b>: labetalol 100 mg/20 mL, <span class="v">20 mg = 4 mL</span> en 2 min; después 20-80 mg cada 10 min (máximo 300 mg). <span class="w">No en la insuficiencia aórtica grave.</span></li>
<li><b>Si la PA no baja</b> con la FC controlada, añade un vasodilatador; nunca solo, sin betabloqueo previo. El TMU propone nitroprusiato, nicardipino o clevidipino; con lo de tu hoja, urapidilo <span class="v">25 mg = 5 mL</span>, repetible a los 5 min${S}.</li>
<li><b>Hipotensión o shock</b>: piensa en taponamiento, rotura aórtica, disección coronaria o insuficiencia aórtica masiva. Comprueba la TA en el otro brazo (seudohipotensión). Fluidos rápidos, IOT y ventilación si hace falta, y cirugía inmediata.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA en ambos brazos, FC, dolor, pulsos distales, neurología (déficits nuevos, paraplejia), ECG. Diuresis${S}.</p>`},
   {h:"Traslado", b:`<p>Prealerta a través de la Sala y traslado sin demoras en escena. <b>Tenerife</b>: norte de la isla y La Palma → HUC; sur de la isla, La Gomera y El Hierro → HUNSC. <b>Gran Canaria</b>: HUGCDN o CHUIMI, según la zona.</p>`},
   {h:"Notas", b:`<ul><li>Esmolol, nitroprusiato, nicardipino y clevidipino, que propone el TMU, no están en tu hoja. El urapidilo no aparece en el TMU para el SAA; aquí se ofrece como alternativa disponible (asterisco).</li>
<li>El TMU recomienda la monitorización invasiva de la PA en la radial derecha (en el hospital).</li></ul>`}
  ]
 },

 "patologias|Pericarditis y taponamiento": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.5 (criterios de riesgo, ecografía, taponamiento compensado y establecido, AINE y colchicina) · TMU, cap. 1.3 (protocolo ecográfico).",
  blocks:[
   {h:"Valorar", b:`<p><b>Pericarditis</b>${S}: dolor pleurítico que mejora sentado e inclinado hacia delante, roce pericárdico, ascenso difuso del ST cóncavo con descenso del PR, derrame.</p>
<p><b>Datos de riesgo</b>: fiebre &gt; 38 °C, evolución de 2 semanas o más, compromiso hemodinámico, inmunodepresión, anticoagulación, afectación miocárdica, derrame &gt; 20 mm o falta de respuesta a los AINE.</p>
<p><b>Taponamiento</b>: taquicardia, hipotensión, hipoperfusión, ingurgitación yugular, pulso paradójico (la PAS cae 10 mmHg o más al inspirar). Causas: procedimientos cardiacos, neoplasia, infección, rotura cardiaca tras un IAM, síndrome aórtico, trauma${S}.</p>
<p><b>Eco</b>: derrame leve &lt; 10 mm, moderado 10-20 mm, grave ≥ 20 mm. Signos de compromiso: colapso del VD (el más específico), corazón bamboleante, VCI dilatada.</p>`},
   {h:"Tratar", b:`<ol>
<li>Monitor, vía, ECG, eco si la hay.</li>
<li><b>Taponamiento compensado</b> (sin bajo gasto): fluidos moderados (SSF 500 mL en 6-8 h). Evita la depleción de volumen.</li>
<li><b>Taponamiento con bajo gasto</b>:
 <ul><li>SSF rápido, a 1.000 mL/h.</li>
 <li>Como puente, isoprenalina 2-10 µg/min (1 mg en 250 mL = 4 µg/mL → <span class="v">30-150 mL/h</span>).</li>
 <li><span class="w">Nada de diuréticos, nitratos ni fármacos que bajen la precarga.</span></li>
 <li>La IOT y la ventilación con presión positiva pueden hundirlo: si hay que intubar, inductor de perfil estable y ventilación con presiones bajas${S}.</li>
 <li><b>Pericardiocentesis urgente</b>, mejor ecoguiada. En la calle, solo en la parada o la periparada${S}: ${LK("tec-pericardiocentesis","Técnicas › Pericardiocentesis")}. En el trauma, ver ${LK("pat-pcr-traumatica","PCR traumática")}.</li></ul></li>
<li><b>Pericarditis sin datos de riesgo</b>: analgesia (dexketoprofeno <span class="v">50 mg</span> IV de tu hoja${S}). El tratamiento de base (AAS 750-1.000 mg/8 h o ibuprofeno 600 mg/8 h, más colchicina) lo pauta quien la diagnostica.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, ingurgitación yugular, pulso paradójico, conciencia. Eco seriada si la hay.</p>`},
   {h:"Traslado", b:`<p>Taponamiento: hospital con cardiología y posibilidad de pericardiocentesis o cirugía cardiaca${S}. Pericarditis con datos de riesgo: ingreso hospitalario.</p>`},
   {h:"Notas", b:`<p>Los criterios diagnósticos de la pericarditis no aparecen en el TMU; están marcados con asterisco. El TMU recomienda evitar los anticoagulantes en la pericarditis aguda.</p>`}
  ]
 },

 "patologias|Crisis hipertensiva": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.2 (definiciones, tabla 1.2-1 de emergencias, tabla 1.2-2 de fármacos IV, objetivos por situación, figura 1.2-1 de la urgencia hipertensiva, tabla 1.2-3 de fármacos orales) · Tu hoja de fármacos (labetalol, urapidilo, nitroglicerina, furosemida).",
  blocks:[
   {h:"Valorar", b:`<p>Mide bien: tras reposo, manguito adecuado, varias lecturas. Descarta la seudocrisis: dolor, ansiedad, retención urinaria.</p>
<ul><li><b>Urgencia hipertensiva</b>: PAS &gt; 180 y/o PAD &gt; 120, sin daño orgánico agudo.</li>
<li><b>Emergencia hipertensiva</b>: HTA (habitualmente PAD &gt; 120) con daño orgánico agudo o riesgo inminente: insuficiencia cardiaca aguda, SCA, síndrome aórtico, hemorragia cerebral, encefalopatía hipertensiva, fallo renal agudo, eclampsia o HELLP, anemia hemolítica microangiopática. También con TCE, aneurisma, crisis adrenérgica (cocaína, anfetaminas, feocromocitoma), hemorragia grave o cirugía vascular reciente.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li><b>Urgencia hipertensiva</b>: reposo 30-45 min (puede ayudar un ansiolítico) y vuelve a medir. Si sigue alta, un fármaco oral (captopril 12,5-25 mg, amlodipino 5-10 mg u otro de su grupo) o ajuste de su tratamiento. Sin prisa: no hace falta bajarla en minutos.</li>
<li><b>Emergencia hipertensiva</b>: fármaco IV con la TA monitorizada. Objetivo: PAD ≤ 110 (la PAM un 25 % menos) en la primera hora. Más rápido en el EAP, el SAA y el SCA; más lento si hay daño cerebrovascular.
 <ul><li><b>Labetalol</b> (de elección en la mayoría), 100 mg/20 mL: <span class="v">20 mg = 4 mL</span> en 2 min; después 20-80 mg cada 10 min (máximo 300 mg). <span class="w">No en insuficiencia cardiaca no controlada, BAV, asma o EPOC.</span></li>
 <li><b>Urapidilo</b>, 50 mg/10 mL: <span class="v">25 mg = 5 mL</span>, repetible a los 5 min. No en estenosis aórtica grave.</li>
 <li><b>Nitroglicerina</b> en el EAP y el SCA (ver ${LK("pat-insuficiencia-cardiaca-aguda-y-eap","ICA y EAP")}).</li></ul></li>
<li><b>Según la situación</b>:
 <ul><li>SCA: nitroglicerina y betabloqueante.</li>
 <li>EAP: nitroglicerina y furosemida.</li>
 <li>Síndrome aórtico: betabloqueante primero (${LK("pat-sindrome-aortico-agudo","Síndrome aórtico agudo")}).</li>
 <li>Cocaína, anfetaminas o crisis adrenérgica: nitroglicerina o urapidilo, más benzodiacepinas.</li>
 <li>Hemorragia cerebral: labetalol, bajando la PAM un 20-25 % en la primera hora. Ictus isquémico: ver ${LK("pat-codigo-ictus","Código ictus")}.</li>
 <li>Preeclampsia: PA &lt; 160/110; sulfato de magnesio para las convulsiones (ver ${LK("pat-preeclampsia-y-eclampsia","Preeclampsia y eclampsia")}).</li></ul></li></ol>`},
   {h:"Monitorizar", b:`<p>TA cada 5 min durante el tratamiento IV, FC, neurología y dolor. Evita las caídas bruscas: más del 25 % en la primera hora puede provocar isquemia.</p>`},
   {h:"Notas", b:`<p>El TMU incluye también nicardipino, clevidipino, nitroprusiato y, en el feocromocitoma, fentolamina, que no están en tu hoja.</p>`}
  ]
 },

 "patologias|Insuficiencia cardiaca aguda y EAP": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.4 (figura 1.4-1 de fenotipos, medidas prioritarias, VMNI, nitroglicerina, furosemida, morfina, midazolam, dobutamina, noradrenalina, criterios de IOT) · Tu hoja de fármacos (nitroglicerina, furosemida, morfina, dobutamina, noradrenalina).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Congestión</b> («húmedo»): ortopnea, crepitantes, edemas, ingurgitación yugular, hepatomegalia, derrame pleural. En la eco: líneas B, VCI dilatada.</li>
<li><b>Hipoperfusión</b> («frío»): hipotensión, oliguria, frialdad con livideces, relleno capilar lento, presión de pulso estrecha, alteración de la conciencia.</li>
<li><b>Fenotipos</b>: caliente y húmedo (el más frecuente; vasodilatador y diurético); frío y húmedo (inotrópico ± vasopresor); frío y seco (prueba de volumen y después inotrópico).</li>
<li>Busca el desencadenante: SCA, arritmia, HTA, infección, incumplimiento terapéutico${S}.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>Sentado a 45°. Monitor, vía, ECG (descarta SCA).</li>
<li><b>O2</b> con mascarilla con reservorio, SpO2 ≥ 95 % (&gt; 90 % en el EPOC). <b>VMNI precoz</b> si FR &gt; 25, musculatura accesoria o SpO2 &lt; 90 %: CPAP 7-15 cmH2O (10 de media) o binivel IPAP 10 / EPAP 5, FiO2 ≥ 0,4. Precaución si la PAS es &lt; 85 o baja la conciencia. Ver ${LK("pat-ventilacion-no-invasiva","Ventilación no invasiva")}.</li>
<li><b>PAS ≥ 100 y congestivo</b>:
 <ul><li><b>Nitroglicerina</b> <span class="v">0,4-1 mg SL</span>; después perfusión de 5 mg en 50 mL (100 µg/mL), 10-200 µg/min → <span class="v">6-120 mL/h</span>, subiendo mientras la PAS sea ≥ 100. <span class="w">Cuidado en la estenosis aórtica grave, la miocardiopatía hipertrófica obstructiva, el IAM de VD y tras inhibidores de la PDE-5.</span></li>
 <li><b>Furosemida</b> 20 mg/2 mL: <span class="v">40 mg = 4 mL</span> IV si no la tomaba; si ya la toma, al menos el doble de su dosis oral.</li>
 <li><b>Morfina</b> solo en el EAP franco con disnea intensa: <span class="v">2-4 mg</span> IV (diluida a 1 mg/mL). Precaución con hipercapnia, hipotensión o BAV. Si predomina la ansiedad: midazolam <span class="v">2,5-5 mg</span> IV en su lugar.</li></ul></li>
<li><b>PAS &lt; 100 o hipoperfusión</b>:
 <ul><li>Si parece frío y seco: SSF <span class="v">100-200 mL</span> en 15 min y reevalúa.</li>
 <li><b>Dobutamina</b> si la PAS está entre 85 y 100: 2-20 µg/kg/min. Con tu dilución (1 mg/mL): <span class="v">${rngO(DOBmLh(2), DOBmLh(20))} mL/h</span>; 5 µg/kg/min = <span class="v">${out(DOBmLh(5))} mL/h</span>.</li>
 <li><b>Noradrenalina</b> si la PAS es &lt; 85 y no responde: 0,05-1 µg/kg/min → <span class="v">${rngO(NAmLh(0.05), NAmLh(1))} mL/h</span> (1 amp Braun en 100 mL ≈ 50 µg/mL).</li></ul></li>
<li><b>IOT</b> si empeora pese a la presión positiva, la pO2 sigue &lt; 60 o hay acidosis respiratoria importante (pH &lt; 7,2). Inducción con perfil estable: ${LK("pat-secuencia-rapida-de-intubacion","SRI")}.</li>
<li>Trata el desencadenante: ${LK("pat-codican-sca-con-elevacion-del-st","SCACEST")}, ${LK("pat-fibrilacion-auricular","FA")} u otra ${LK("pat-taquiarritmias","taquiarritmia")}, ${LK("pat-crisis-hipertensiva","crisis hipertensiva")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2, FR, trabajo respiratorio, TA cada 5 min con nitroglicerina o VMNI, nivel de conciencia, ECG. Respuesta clínica en los primeros 30-60 min${S}.</p>`},
   {h:"Notas", b:`<ul><li><b>Nitroglicerina</b>: el TMU diluye 50 mg en 500 mL y empieza a 15-20 mL/h, subiendo de 10 en 10 hasta 120 mL/h; con PAS &gt; 210 o PAD &gt; 120 propone bolos de 3 mg cada 5 min.</li>
<li><b>CPAP</b>: 7-15 cmH2O en el TMU (cap. 1.4) y 10 en el cap. 2.7; la documentación de VMNI empieza por 5-6 y sube hasta 10.</li>
<li><b>Prueba de volumen</b>: 100-200 mL en el texto del TMU y 250-500 mL en su figura de fenotipos.</li>
<li>El levosimendán y la dopamina del TMU no están en tu hoja.</li></ul>`}
  ]
 },

 "patologias|Tromboembolismo pulmonar": {
  upd:"21/11/2026",
  src:"TMU, cap. 2.6 (Wells, alto riesgo, alteplasa en la tabla 2.6-3, heparina sódica, HBPM, PESI simplificado) · ERC 2025, Circunstancias especiales (TEP: heparina, EtCO2, fibrinólisis en la PCR, RCP de 60-90 min, ECPR) · Tu hoja de fármacos (heparina 1 %, noradrenalina, tenecteplasa).",
  blocks:[
   {h:"Valorar", b:`<p>Disnea súbita, dolor pleurítico, síncope, taquicardia, hipoxemia, signos de TVP${S}. Factores: cirugía o inmovilización reciente, cáncer activo, TVP o TEP previo, embarazo, estrógenos.</p>
<ul><li><b>Probabilidad</b>: ${LK("calc-wells-para-tep","Wells para TEP")}.</li>
<li><b>Alto riesgo</b>: shock, PAS &lt; 90 o caída de 40 mmHg o más durante más de 15 min.</li>
<li><b>Eco</b>: VD dilatado (cociente VD/VI aumentado), signo de McConnell; eco de compresión de las piernas buscando TVP.</li>
<li><b>En la PCR</b>: una EtCO2 &lt; 13 mmHg con compresiones de calidad apoya el TEP, aunque no es específica.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>O2 para SpO2 ≥ 94 %${S}, monitor, vía venosa, ECG (taquicardia sinusal, BRD, S1Q3T3, T negativas en V1-V4${S}).</li>
<li><b>Heparina sódica</b> si la sospecha es alta y no hay sangrado ni contraindicación: 80 UI/kg → <span class="v">${out(Math.round(80*KG/100)*100)} UI = ${out(80*KG/1000)} mL</span> de heparina al 1 % (1.000 UI/mL), en bolo IV.</li>
<li><b>Alto riesgo, con shock</b>:
 <ul><li>Fluidos con prudencia: el VD dilatado tolera mal la sobrecarga${S}.</li>
 <li><b>Noradrenalina</b> 0,05-0,5 µg/kg/min${S} → <span class="v">${rngO(NAmLh(0.05), NAmLh(0.5))} mL/h</span>.</li>
 <li>Evita intubar si puedes: la inducción y la presión positiva pueden provocar la parada${S}.</li>
 <li><b>Fibrinólisis</b>: en el hospital, alteplasa 100 mg en 2 h; si el colapso es inminente, 0,6 mg/kg en 15 min (máximo 50 mg).</li></ul></li>
<li><b>PCR por sospecha de TEP</b>: fibrinólisis durante la RCP y continúa la RCP <b>60-90 min</b>. El ERC no fija fármaco ni dosis; cita alteplasa 50 mg en bolo (± 50 mg a los 30 min) o 0,6-1 mg/kg (máximo 100 mg). Con lo que lleva la USVA, tenecteplasa a dosis de Codican${S}: <span class="v">${TNK(KG)} mg = ${out(TNK(KG)/5)} mL</span>. Valora la ECPR (ver ${LK("pat-pcr-en-el-adulto","PCR en el adulto")}).</li>
<li><b>Estable</b>: anticoagulación en el hospital (enoxaparina 1 mg/kg cada 12 h u otra pauta).</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, SpO2, signos de fallo del VD (ingurgitación yugular, hipotensión), ECG. EtCO2 si está intubado.</p>`},
   {h:"Traslado", b:`<p>Alto riesgo: hospital con UCI y posibilidad de fibrinólisis, embolectomía o ECMO${S}, prealertado a través de la Sala.</p>`},
   {h:"Notas", b:`<ul><li>La tenecteplasa en el TEP no aparece en las fuentes del proyecto (asterisco). Ni el TMU ni el ERC dan una dosis. En el SUC no se usa en la práctica; figura aquí como referencia.</li>
<li>Heparina: el TMU da 80 UI/kg o 5.000 UI en bolo y después 18 UI/kg/h.</li>
<li>No consta que la USVA lleve alteplasa.</li></ul>`}
  ]
 },

 "patologias|Isquemia arterial aguda": {
  upd:"21/11/2026",
  src:"TMU, cap. 13.1 (tablas 13.1-1 de Rutherford y 13.1-2 de embolia frente a trombosis, fluidos, analgesia, heparina, síndrome de reperfusión).",
  blocks:[
   {h:"Valorar", b:`<p>Dolor, palidez, ausencia de pulso, parestesias, parálisis y frialdad${S}.</p>
<p><b>Rutherford</b>:</p>
<ul><li><b>I, viable</b>: sin pérdida sensitiva ni motora; Doppler arterial audible.</li>
<li><b>IIA, compromiso marginal</b>: pérdida sensitiva mínima, limitada al pie; sin déficit motor. Salvable con tratamiento precoz.</li>
<li><b>IIB, compromiso inmediato</b>: pérdida sensitiva por encima del pie, dolor en reposo, déficit motor leve o moderado. Necesita revascularización inmediata.</li>
<li><b>III, irreversible</b>: anestesia, parálisis, rigidez. Si la embolia es muy reciente, aún podría recuperarse: anota la hora de inicio.</li></ul>
<p><b>Embolia</b>: inicio súbito, FA, sin claudicación previa, pulso contralateral normal. <b>Trombosis</b>: instauración progresiva, factores de riesgo, claudicación previa, isquemia crónica en ambas piernas.</p>`},
   {h:"Tratar", b:`<ol>
<li>Vía venosa, SSF a 100 mL/h. Trata lo que empeore la perfusión: hipotensión, arritmias, insuficiencia cardiaca, hipoxemia.</li>
<li><b>Analgesia</b>: morfina diluida a 1 mg/mL, <span class="v">2,5 mg = 2,5 mL</span> IV, cada 10-15 min hasta que ceda.</li>
<li><b>Heparina sódica</b>: <span class="v">5.000 UI = 5 mL</span> de heparina al 1 % IV.</li>
<li>Miembro en declive, protegido, sin calor local ni vendajes compresivos${S}.</li>
<li>Comunica el grado y la hora de inicio: los grados IIA y IIB son tributarios de revascularización urgente.</li></ol>`},
   {h:"Monitorizar", b:`<p>Pulsos, color, temperatura, sensibilidad y motilidad del miembro, dolor. Tras revascularizar puede aparecer el síndrome de reperfusión: hiperpotasemia, acidosis, rabdomiólisis, fracaso renal.</p>`},
   {h:"Traslado", b:`<p><b>Tenerife</b>: norte de la isla y La Palma → HUC; sur de la isla, La Gomera y El Hierro → HUNSC. <b>Gran Canaria</b>: HUGCDN o CHUIMI, según la zona.</p>`},
   {h:"Notas", b:`<p>El TMU da un bolo fijo de heparina (5.000 UI) en la isquemia arterial, a diferencia de la pauta por peso del TEP.</p>`}
  ]
 }

});

/* ---------- LOTE 4a · Disnea (21/11/2026) ---------- */
Object.assign(CHAPTERS, {

 "patologias|Asma grave": {
  upd:"21/11/2026",
  src:"TMU, cap. 2.1 (tabla 2.1-1 de gravedad, oxigenoterapia, broncodilatadores, corticoides, sulfato de magnesio, VMNI e IOT) · ERC 2025, Circunstancias especiales (asma y EPOC en la PCR) · Tu hoja de fármacos (nebulización, metilprednisolona, hidrocortisona, MgSO4).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Grave</b>: disnea de reposo, no completa frases, agitado, musculatura accesoria, FR &gt; 30, FC &gt; 120, sibilancias inspiratorias y espiratorias, pulso paradójico &gt; 25 mmHg, PEF &lt; 40 % (o &lt; 150 L/min), SpO2 ≤ 90 %.</li>
<li><b>Riesgo vital</b>: no completa palabras, cianosis, confusión o somnolencia, respiración paradójica, <b>silencio auscultatorio</b>, bradicardia, arritmia o hipotensión, ausencia de pulso paradójico por agotamiento, pCO2 ≥ 45 mmHg.</li>
<li>Descarta neumotórax (eco), anafilaxia (${LK("pat-anafilaxia","Anafilaxia")}) y cuerpo extraño.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>Sentado, monitor, vía venosa en la crisis grave. <b>O2</b> para SpO2 ≥ 92 % (&gt; 95 % si está embarazada o es cardiópata).</li>
<li><b>Nebulización</b> con O2 a 6-8 L/min: salbutamol <span class="v">5 mg</span> + bromuro de ipratropio <span class="v">0,5 mg</span> en 3 mL de SSF, cada 20 min hasta 3 dosis. En la crisis grave, salbutamol 10-15 mg en nebulización continua durante 1 h.</li>
<li><b>Corticoide</b> en la primera hora: metilprednisolona 1-2 mg/kg IV → <span class="v">${rngO(KG, 2*KG)} mg</span> (TMU: 80-125 mg), o hidrocortisona <span class="v">100-200 mg</span> IV. Budesonida nebulizada 0,5-1 mg con los broncodilatadores si no mejora.</li>
<li><b>Sulfato de magnesio</b> si es grave y no responde tras 1 h, o de riesgo vital: <span class="v">2 g = 13,3 mL</span> de 1,5 g/10 mL en 100 mL de SG 5 % en 20 min.</li>
<li><span class="w">Nada de sedantes ni mucolíticos.</span></li>
<li>Si empeora: VMNI binivel como puente (la USVA no tiene alto flujo nasal), en un paciente colaborador y con vigilancia estrecha (ver ${LK("pat-ventilacion-no-invasiva","VMNI")}; no es de rutina en el asma).</li>
<li><b>IOT</b> si hay agotamiento, deterioro de conciencia o parada inminente. Inducción con ketamina ${DK(1.5, undefined, "mg", 10, "la dilución a 10 mg/mL")} o midazolam ${DK(0.1, undefined, "mg", 5, "5 mg/mL")}, y succinilcolina ${DK(1.5, undefined, "mg", 50, "50 mg/mL")}. Ver ${LK("pat-secuencia-rapida-de-intubacion","SRI")}.</li>
<li><b>Ventilado</b>: FR baja, espiración larga, acepta hipercapnia${S}. Si desatura o cae la TA: <b>desconecta</b> y comprime el tórax para vaciar el aire atrapado; descarta el neumotórax a tensión.</li>
<li><b>PCR</b>: O2 al 100 %, busca neumotórax a tensión, IOT precoz (presiones de insuflación altas), desconexión y descompresión manual del tórax; valora la ECPR.</li></ol>`},
   {h:"Monitorizar", b:`<p>FR, SpO2, FC, trabajo respiratorio, auscultación (el silencio es mal signo), conciencia, PEF si colabora. Respuesta a los 60-90 min. Capnografía si está ventilado.</p>`},
   {h:"Notas", b:`<ul><li>Salbutamol IV solo con ventilación mecánica o si no responde a la vía inhalada (en la UCI): 200 µg en 20 min y después 0,1-0,2 µg/kg/min.</li>
<li>El TMU no recoge la adrenalina IM ni el salbutamol SC en el asma grave sin anafilaxia.</li>
<li>No hay guía GINA en el proyecto.</li></ul>`}
  ]
 },

 "patologias|EPOC agudizada": {
  upd:"21/11/2026",
  src:"TMU, cap. 2.2 (oxigenoterapia, broncodilatadores, corticoides, antibióticos, haloperidol) · «VMNI: aplicación en el paciente agudo», documentación de apoyo 2020 (EPOC) · TMU, cap. 2.7 · ERC 2025, Circunstancias especiales · Tu hoja de fármacos.",
  blocks:[
   {h:"Valorar", b:`<p>Empeoramiento agudo de la disnea, más tos o más esputo, o esputo purulento, que obliga a cambiar el tratamiento habitual.</p>
<ul><li><b>Gravedad</b>: musculatura accesoria, respiración paradójica, FR alta, confusión o somnolencia (narcosis), inestabilidad hemodinámica${S}.</li>
<li>Descarta neumonía, EAP, TEP, neumotórax, arritmia, SCA${S}.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>O2 controlado</b>: gafas a 1-2 L/min${S} o Venturi al 24-28 %, para <b>SpO2 88-92 %</b>. El exceso de O2 provoca hipercapnia y acidosis.</li>
<li><b>Broncodilatadores</b>: si colabora, cartucho con cámara (4-6 inhalaciones de salbutamol y 4-6 de ipratropio). Si no, nebulización: salbutamol <span class="v">5 mg</span> + ipratropio <span class="v">0,5 mg</span> en 3 mL de SSF, cada 30-60 min hasta 3 dosis. Con acidosis o hipercapnia, el TMU recomienda nebulizar con aire comprimido; si solo hay O2, nebulizaciones cortas y vigila la conciencia${S}.</li>
<li><b>Corticoide</b>: 0,5 mg/kg (máximo 40 mg) de prednisona o equivalente → <span class="v">${out(Math.min(0.5*KG, 40))} mg</span>. Metilprednisolona IV a la misma dosis si no puede tragar o está grave${S}.</li>
<li><b>VMNI</b> si hay acidosis respiratoria (pH &lt; 7,35 con pCO2 &gt; 45) o trabajo respiratorio que no cede. Binivel con IPAP 8-10 y EPAP 4-5, subiendo la IPAP. Ver ${LK("pat-ventilacion-no-invasiva","Ventilación no invasiva")}.</li>
<li>Agitación: haloperidol <span class="v">2,5-5 mg</span> IM o IV, repetible a los 30-45 min. <span class="w">Evita los sedantes y los opioides.</span></li>
<li><b>IOT</b> si fracasa la VMNI o tiene contraindicación (ver ${LK("pat-secuencia-rapida-de-intubacion","SRI")}). Ventilado: FR baja y espiración larga; vigila el atrapamiento.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2 (no más del 92 %), FR, nivel de conciencia (la somnolencia indica hipercapnia), trabajo respiratorio, TA. Capnografía si está ventilado.</p>`},
   {h:"Notas", b:`<ul><li>Antibiótico (hospitalario) si el esputo es purulento, o si la agudización es grave o necesita soporte ventilatorio.</li>
<li>Corticoide IV en la agudización grave con acidosis (TMU): 0,5 mg/kg cada 6 h los 3 primeros días.</li>
<li>No hay guía GOLD en el proyecto.</li></ul>`}
  ]
 },

 "patologias|Insuficiencia respiratoria aguda": {
  upd:"21/11/2026",
  src:"TMU, cap. 2.3 (disnea aguda: compromiso mecánico, obstrucción de la vía aérea alta, ecografía pulmonar, presión positiva) · TMU, cap. 2.7 (VMNI y alto flujo) · Documentación de VMNI 2020 (objetivos de SpO2) · ERC 2025, Post-RCE (SpO2).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Hipoxémica</b>${S}: SpO2 baja con CO2 normal o bajo (neumonía, EAP, SDRA, TEP, atelectasia).</li>
<li><b>Hipercápnica</b>${S}: hipoventilación (EPOC, asma agotada, neuromusculares, obesidad, depresión del centro respiratorio por tóxicos).</li>
<li><b>Signos de gravedad</b>: FR &gt; 30, musculatura accesoria, respiración paradójica, no completa frases, confusión, cianosis.</li>
<li>Gravedad sin gasometría: ${LK("calc-pafi-spfi-e-indice-rox","SpFi e índice ROX")}.</li></ul>
<p><b>Eco pulmonar</b> (hospital; la USVA no lleva ecógrafo):</p>
<ul><li>Sin deslizamiento: neumotórax.</li>
<li>Líneas B bilaterales: EAP o SDRA.</li>
<li>Líneas B o consolidación unilateral: neumonía, contusión, atelectasia, infarto pulmonar.</li>
<li>Patrón normal (líneas A) con disnea: TEP, broncoespasmo, acidosis, equivalente anginoso${S}.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li><b>Descarta primero lo mecánico</b>:
 <ul><li><b>Neumotórax a tensión</b>: murmullo abolido, desviación traqueal, ingurgitación yugular, hipotensión. ${LK("tec-descompresion-con-aguja","Descompresión")}.</li>
 <li><b>Obstrucción de la vía aérea alta</b> (estridor, tiraje, cambio de voz). Cuerpo extraño: tos y, si falla, compresiones abdominales; si pierde la conciencia, RCP y busca el cuerpo extraño con laringoscopio y pinzas de Magill. Angioedema: ver ${LK("pat-anafilaxia","Anafilaxia")}. Epiglotitis o supraglotitis: CPAP; si es crítico, IOT con tubo del 5 o 6. Si no se puede intubar, ${LK("pat-via-aerea-dificil","vía quirúrgica")}. Dexametasona <span class="v">4-8 mg</span> IV reduce el edema.</li></ul></li>
<li><b>O2</b> con el objetivo según el caso: 94-98 % en general; 88-92 % si hay riesgo de hipercapnia.</li>
<li><b>Alto flujo</b> (no disponible en la USVA; útil si el paciente ya viene con él): FiO2 1 y el flujo máximo tolerado (60 L/min); baja la FiO2 primero y después el flujo. ROX ≥ 4,88 a las 2-12 h predice éxito.</li>
<li><b>Presión positiva</b> si la hipoxia es extrema o hay fatiga (respiración paradójica): binivel o CPAP (${LK("pat-ventilacion-no-invasiva","VMNI")}). En el EAP o el SDRA ventilado con bolsa, pon una válvula de PEEP.</li>
<li><b>IOT</b> si fracasa o está contraindicada: ${LK("pat-secuencia-rapida-de-intubacion","SRI")}. Preoxigena y ventila con bolsa a 15 L/min.</li>
<li>Trata la causa: ${LK("pat-asma-grave","asma")}, ${LK("pat-epoc-agudizada","EPOC")}, ${LK("pat-insuficiencia-cardiaca-aguda-y-eap","EAP")}, ${LK("pat-neumonia-grave","neumonía")}, ${LK("pat-tromboembolismo-pulmonar","TEP")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2, FR, trabajo respiratorio, conciencia, TA. EtCO2 si está ventilado (en el no intubado, con gafas de capnografía si las hay${S}).</p>`},
   {h:"Notas", b:`<p>La clasificación en hipoxémica e hipercápnica no aparece como tal en el TMU (asterisco).</p>`}
  ]
 },

 "patologias|Neumonía grave": {
  upd:"21/11/2026",
  src:"TMU, cap. 9.2 (oxigenoterapia, criterios de gravedad e ingreso, CURB-65) · TMU, cap. 9.7 y capítulo de Sepsis de esta app · ERC 2025, Post-RCE (SpO2).",
  blocks:[
   {h:"Valorar", b:`<p>Fiebre, tos, expectoración, dolor pleurítico, disnea; en el anciano, confusión o caídas. Eco: consolidación o líneas B focales, derrame.</p>
<ul><li><b>Gravedad</b>: afectación de más de un lóbulo, insuficiencia respiratoria (SpO2 &lt; 92 % o PaO2/FiO2 &lt; 250), inestabilidad hemodinámica, derrame pleural.</li>
<li>${LK("calc-crb-65-y-curb-65","CRB-65")}: en la calle, sin urea.</li>
<li>Busca la <b>sepsis</b>: ${LK("calc-qsofa","qSOFA")} y ${LK("pat-sepsis-y-shock-septico","Sepsis y shock séptico")}.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li><b>O2</b> con Venturi para SpO2 ≥ 95 % (TMU); 88-92 % si es EPOC con riesgo de hipercapnia.</li>
<li>Broncodilatadores si hay broncoespasmo (pauta de ${LK("pat-epoc-agudizada","EPOC agudizada")}).</li>
<li>Fluidos y, si hay shock séptico, la pauta de ${LK("pat-sepsis-y-shock-septico","Sepsis")} (20-30 mL/kg, noradrenalina).</li>
<li>Si la insuficiencia respiratoria progresa: CPAP o VMNI en casos seleccionados, o IOT (la USVA no tiene alto flujo nasal) (${LK("pat-insuficiencia-respiratoria-aguda","IRA")}).</li>
<li>Antitérmico: paracetamol <span class="v">1 g</span> IV.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2, FR, TA, perfusión, conciencia, temperatura.</p>`},
   {h:"Traslado", b:`<p>Hospital útil. Prealerta si hay shock o fallo respiratorio.</p>`},
   {h:"Notas", b:`<p>El tratamiento antibiótico empírico es hospitalario. Los antibióticos de la USVA (cefazolina, gentamicina, clindamicina) no son la pauta de la neumonía.</p>`}
  ]
 },

 "patologias|Hemoptisis masiva": {
  upd:"21/11/2026",
  src:"TMU, cap. 2.4 (oxigenoterapia, posición, morfina, ácido tranexámico, IOT con tubo ≥ 8,5, transfusión y coagulopatía) · Tu hoja de fármacos (ácido tranexámico 500 mg/5 mL, morfina).",
  blocks:[
   {h:"Valorar", b:`<p>Sangre expectorada, roja y espumosa, con tos. Masiva por su repercusión: compromiso respiratorio o hemodinámico${S}. Lo que mata es la asfixia, no la anemia${S}.</p>
<ul><li>Diferencia con la hematemesis (sangre oscura, restos, vómito) y el sangrado nasofaríngeo${S}.</li>
<li>Pregunta por anticoagulantes, antiagregantes, cáncer, tuberculosis o bronquiectasias${S}.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Posición</b>: decúbito lateral sobre el lado que sangra (si se sabe), para proteger el pulmón sano, y Trendelenburg.</li>
<li><b>O2</b> para SpO2 &gt; 90 %. Aspirador de calibre grueso.</li>
<li>Dos vías gruesas; fluidos si hay shock.</li>
<li><b>Sedación superficial</b> con morfina (diluida a 1 mg/mL): <span class="v">1-2 mg = 1-2 mL</span> IV cada 10-15 min.</li>
<li><b>Ácido tranexámico</b> <span class="v">500 mg = 5 mL</span> IV (eficacia no demostrada; pauta del TMU, cada 8 h).</li>
<li><b>IOT</b> si hay insuficiencia respiratoria refractaria o shock: tubo de <b>8,5 o mayor</b> para aspirar. Si sabes el lado, puedes intubar selectivamente el bronquio del pulmón sano${S} (ver ${LK("pat-secuencia-rapida-de-intubacion","SRI")}).</li>
<li>Anticoagulado: la reversión y la transfusión son hospitalarias.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2, FR, cantidad de sangrado, TA, FC, conciencia. Capnografía si está intubado.</p>`},
   {h:"Traslado", b:`<p>Hospital con broncoscopia y radiología intervencionista (embolización de la arteria bronquial)${S}, prealertado.</p>`},
   {h:"Notas", b:`<p>El TMU no da un volumen para definir la hemoptisis masiva; aquí se define por su repercusión (asterisco).</p>`}
  ]
 }

});

/* ---------- LOTE 4b · Neurológico (21/11/2026) ---------- */
const CAP = (mgkg, cap) => Math.min(mgkg*KG, cap);

Object.assign(CHAPTERS, {

 "patologias|Coma de origen desconocido": {
  upd:"21/11/2026",
  src:"TMU, cap. 3.4 (medidas generales, tratamiento empírico, HIC, prevención del daño secundario) · TMU, cap. 3.9 (osmoterapia, hiperventilación) · Tu hoja de fármacos (glucosa 50 %, naloxona).",
  blocks:[
   {h:"Valorar", b:`<p>${LK("calc-escala-de-coma-de-glasgow","GCS")} y pupilas. Glucemia capilar siempre.</p>
<ul><li><b>Metabólico o tóxico</b>: pupilas reactivas y simétricas, reflejos del tronco conservados, mioclonías o asterixis, respiración de Kussmaul o Cheyne-Stokes. Puede haber focalidad (hipoglucemia, encefalopatía hepática).</li>
<li><b>Estructural</b>: signos asimétricos y deterioro rostrocaudal.</li>
<li><b>Herniación</b>: midriasis unilateral arreactiva, postura de descerebración o decorticación, GCS &lt; 9 que cae.</li>
<li>Busca: trauma, fiebre y rigidez de nuca, petequias, venopunciones, envases de fármacos, olor (alcohol, cetonas), CO en el ambiente${S}, estado poscrítico.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Vía aérea</b>: retira cuerpos extraños, Guedel, cabecero a 30-45°. O2 para SpO2 &gt; 90 %. IOT si GCS ≤ 8 (según causa y evolución previsible): ${LK("pat-secuencia-rapida-de-intubacion","SRI")}.</li>
<li><b>Glucosa</b>: si la glucemia está baja o no puedes medirla, glucosa al 50 % <span class="v">40 mL (20 g)</span> IV. Antes, tiamina <span class="v">100 mg</span> IV o IM si es enólico o está desnutrido.</li>
<li><b>Opiáceos</b> (miosis, bradipnea, venopunciones): naloxona <span class="v">0,4-0,8 mg = 1-2 mL</span> IV, IM o intranasal. <span class="w">Flumazenilo no de forma empírica</span>: puede provocar convulsiones (benzodiacepinas crónicas, TCE, epilepsia, tricíclicos).</li>
<li><b>Fluidos</b>: SSF a 75-100 mL/h o lo necesario para PAM &gt; 70. <span class="w">No trates la HTA inicial</span>: puede estar manteniendo la perfusión cerebral. Evita los sueros hipotónicos.</li>
<li><b>Herniación</b>: IOT, hiperventilación a pCO2 25-30 como puente y <b>salino hipertónico al 3 %</b> <span class="v">150-200 mL</span> en bolo (o manitol 20 % 0,25-1 g/kg → ${rngO(0.25*KG*5, KG*5)} mL). Si la PAS es &lt; 100 o la PAM &lt; 70 antes de la osmoterapia: SSF 1 L rápido.</li>
<li>Fiebre o rigidez de nuca: ${LK("pat-sindrome-meningeo","Síndrome meníngeo")} (antibiótico sin demora).</li>
<li>Movimientos sutiles o desviación ocular: piensa en estatus no convulsivo (${LK("pat-convulsiones-y-estatus-epileptico","Convulsiones")}).</li>
<li><b>Daño secundario</b>: paracetamol <span class="v">1 g</span> si la T &gt; 37,5 °C; evita la hipoxemia, la hipotensión y la hiperglucemia (&gt; 170 mg/dL).</li></ol>`},
   {h:"Monitorizar", b:`<p>GCS y pupilas seriados, SpO2, EtCO2 si está intubado, TA, glucemia, temperatura, ECG (tóxicos).</p>`},
   {h:"Traslado", b:`<p>Hospital con TC y UCI; con neurocirugía si se sospecha causa estructural${S}.</p>`},
   {h:"Notas", b:`<p>El SUC lleva salino hipertónico al 3 %. No consta que lleve manitol.</p>`}
  ]
 },

 "patologias|Convulsiones y estatus epiléptico": {
  upd:"21/11/2026",
  src:"TMU, cap. 3.5 (figura 3.5-1 del algoritmo del estado epiléptico, benzodiacepinas, FAE IV, EE refractario, cuidados poscríticos) · Tu hoja de fármacos (midazolam IM/IN, diazepam, levetiracetam, valproico).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Estado epiléptico</b>: crisis que dura más de 5 min o crisis repetidas sin recuperar la conciencia entre ellas.</li>
<li>Fases: 0-5 min (crisis), 5-20 min (estado precoz), 20-30 min, más de 30 min (refractario).</li>
<li><b>Causas</b>: hipoglucemia, alcohol y abstinencia, tóxicos, abandono de la medicación, TCE, ictus, infección del SNC, hiponatremia, eclampsia (embarazo o puerperio).</li>
<li>Estatus no convulsivo: coma o confusión con movimientos sutiles, nistagmo o desviación ocular.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>Protege de lesiones, decúbito lateral, aspira, O2 con reservorio a 15 L/min. Glucemia. Si está baja o no puedes medirla: tiamina <span class="v">100 mg</span> y glucosa al 50 % <span class="v">40 mL</span>.</li>
<li><b>Benzodiacepina a los 5 min de crisis</b>:
 <ul><li><b>Sin vía</b>: midazolam IM o intranasal 0,2 mg/kg (máximo 20 mg) → <span class="v">${out(CAP(0.2, 20))} mg = ${out(CAP(0.2, 20)/5)} mL</span> de 5 mg/mL. Pauta fija clásica: 10 mg IM.</li>
 <li><b>Con vía</b>: diazepam IV 0,15-0,2 mg/kg (máximo 10 mg por dosis) → <span class="v">${rngO(CAP(0.15, 10), CAP(0.2, 10))} mg = ${rngO(CAP(0.15, 10)/5, CAP(0.2, 10)/5)} mL</span> de 10 mg/2 mL. Repite a los 10 min si hace falta (máximo 20 mg).</li></ul></li>
<li><b>Si persiste (5-20 min), un FAE IV</b>:
 <ul><li><b>Levetiracetam</b> 30-60 mg/kg (máximo 4.500 mg) → <span class="v">${rngO(CAP(30, 4500), CAP(60, 4500))} mg = ${rngO(CAP(30, 4500)/100, CAP(60, 4500)/100)} mL</span> de 500 mg/5 mL, en 100 mL de SSF en 5-15 min.</li>
 <li><b>Valproico</b> 30 mg/kg → <span class="v">${out(30*KG)} mg</span> (${Math.ceil(30*KG/400)} viales de 400 mg) en 50 mL de SSF en 10-15 min. <span class="w">Evítalo en el embarazo y la hepatopatía${S}.</span></li>
 <li>Fenitoína 20 mg/kg → <span class="v">${out(20*KG)} mg</span> en 100 mL de SSF a no más de 50 mg/min (25 en el anciano o cardiópata), con ECG y TA.</li>
 <li>Si sigue: lacosamida 5-6 mg/kg → <span class="v">${rngO(5*KG, 6*KG)} mg</span> en 10-15 min.</li></ul></li>
<li><b>Refractario (más de 30 min)</b>: IOT (${LK("pat-secuencia-rapida-de-intubacion","SRI")}) y perfusión:
 <ul><li>Midazolam 0,2 mg/kg en bolo (<span class="v">${out(0.2*KG)} mg</span>) y 0,2-0,6 mg/kg/h; con tu dilución de 1 mg/mL → ${PK(0.2, 0.6, "mg", 1)}.</li>
 <li>O propofol 1-2 mg/kg en bolos cada 5 min (máximo 10 mg/kg) y 5-12 mg/kg/h puro → ${PK(5, 12, "mg", 10)}.</li>
 <li>Ketamina en perfusión como adyuvante (0,9 mg/kg/h).</li></ul></li>
<li><b>Eclampsia</b>: sulfato de magnesio (ver ${LK("pat-preeclampsia-y-eclampsia","Preeclampsia y eclampsia")}). Hiponatremia grave: ${LK("pat-hiponatremia","Hiponatremia")}.</li>
<li><b>Tras la crisis</b>: cabecero a 30-45°, GCS seriado, Guedel y benzodiacepina a mano.</li></ol>`},
   {h:"Monitorizar", b:`<p>Duración de la crisis (hora de inicio), SpO2, EtCO2, glucemia, temperatura, TA y ECG (fenitoína, valproico), GCS tras la crisis.</p>`},
   {h:"Traslado", b:`<p>Todo estado epiléptico y toda primera crisis en el adulto van al hospital (TC urgente si hay estatus, focalidad, fiebre, TCE, alcohol, anticoagulación, cáncer o primera crisis)${S}.</p>`},
   {h:"Notas", b:`<ul><li><b>Valproico</b>: el TMU, 30 mg/kg; tu hoja, 20-30 mg/kg.</li>
<li><b>Levetiracetam</b>: el TMU lo pasa en 5-10 min; tu hoja, en 15 min.</li>
<li>La USVA lleva fenitoína (1 en el ampulario); la lacosamida no está en el ampulario.</li></ul>`}
  ]
 },

 "patologias|Cefalea con signos de alarma": {
  upd:"21/11/2026",
  src:"TMU, cap. 3.3 (estado migrañoso, cefalea en racimos, triptanes) · TMU, cap. 3.1 (HSA) · Tu hoja de fármacos (analgesia y antieméticos). Signos de alarma: práctica clínica consolidada (asterisco).",
  blocks:[
   {h:"Valorar", b:`<p><b>Signos de alarma</b>${S}:</p>
<ul><li>Inicio brusco, la peor de su vida, máxima en menos de 1 min (en trueno).</li>
<li>Fiebre, rigidez de nuca, petequias.</li>
<li>Focalidad, crisis, alteración de la conciencia o del comportamiento, papiledema.</li>
<li>Comienzo después de los 50 años o cambio claro de su patrón habitual.</li>
<li>Desencadenada por esfuerzo, tos o Valsalva; empeora al tumbarse.</li>
<li>Inmunodepresión, cáncer, anticoagulación, embarazo o puerperio, TCE reciente.</li>
<li>Varios convivientes con cefalea (CO).</li></ul>
<p><b>Piensa en</b>: HSA, meningitis o encefalitis, hemorragia o masa intracraneal, ictus, disección arterial, trombosis venosa, arteritis de células gigantes, crisis hipertensiva, intoxicación por CO.</p>`},
   {h:"Tratar", b:`<ol>
<li>Constantes, TA, temperatura, glucemia, exploración neurológica (${LK("calc-escala-de-coma-de-glasgow","GCS")}, Cincinnati), rigidez de nuca, piel.</li>
<li>Con signos de alarma: traslado al hospital para TC. Según la sospecha: ${LK("pat-hemorragia-subaracnoidea","HSA")}, ${LK("pat-sindrome-meningeo","Síndrome meníngeo")}, ${LK("pat-codigo-ictus","Código ictus")}, ${LK("pat-crisis-hipertensiva","Crisis hipertensiva")}, ${LK("pat-monoxido-de-carbono","CO")}.</li>
<li><b>Analgesia</b>: paracetamol <span class="v">1 g</span> IV, metamizol <span class="v">2 g</span> en 100 mL (vigila la TA) o dexketoprofeno <span class="v">50 mg</span>. Antiemético: metoclopramida <span class="v">10 mg</span> u ondansetrón <span class="v">4 mg</span>. En la HSA, sin AINE.</li>
<li><b>Estado migrañoso</b> (más de 72 h): sumatriptán 6 mg SC, dexketoprofeno 50 mg IV y metilprednisolona 40 mg IV. Puede añadirse sulfato de magnesio 1-2 g IV.</li>
<li><b>Cefalea en racimos</b>: O2 con reservorio a 12-15 L/min durante al menos 20 min, sentado. Sumatriptán 6 mg SC.</li></ol>`},
   {h:"Monitorizar", b:`<p>Conciencia, focalidad, pupilas, TA, dolor.</p>`},
   {h:"Notas", b:`<p>Los triptanes están contraindicados en la cardiopatía o la enfermedad cerebrovascular, la HTA no controlada y en mayores de 65 años; evítalos con IMAO o antidepresivos serotoninérgicos (síndrome serotoninérgico). No consta que la USVA lleve sumatriptán.</p>`}
  ]
 },

 "patologias|Hemorragia subaracnoidea": {
  upd:"21/11/2026",
  src:"TMU, cap. 3.1 (ictus hemorrágico: control de la PA, reversión de la anticoagulación, nimodipino, medidas generales, valoración neuroquirúrgica, tabla 3.1-6 de escalas de gravedad) · TMU, cap. 3.9 (HIC).",
  blocks:[
   {h:"Valorar", b:`<p>Cefalea brusca e intensísima${S}, vómitos, rigidez de nuca, fotofobia, síncope o crisis, alteración de la conciencia, focalidad (III par).</p>
<p><b>Hunt-Hess</b>:</p>
<ul><li>I: cefalea leve.</li>
<li>II: cefalea moderada-grave, rigidez de nuca, con o sin pares craneales.</li>
<li>III: confusión, letargia, déficit focal moderado.</li>
<li>IV: estupor o hemiparesia.</li>
<li>V: coma, descerebración.</li></ul>
<p><b>WFNS</b>: I, GCS 15 sin déficit motor; II, GCS 13-14 sin déficit; III, GCS 13-14 con déficit; IV, GCS 7-12; V, GCS 3-6.</p>`},
   {h:"Tratar", b:`<ol>
<li>ABC, cabecero a 30°${S}, O2 si SpO2 &lt; 94 %${S}. IOT si GCS ≤ 8 o no protege la vía aérea (${LK("pat-secuencia-rapida-de-intubacion","SRI")}, evitando picos de TA en la laringoscopia${S}).</li>
<li>Reposo, sin maniobras de Valsalva. Antiemético: ondansetrón <span class="v">4 mg</span>.</li>
<li><b>Analgesia sin efecto antiagregante</b>: paracetamol <span class="v">1 g</span>; fentanilo o morfina si hace falta. <span class="w">Nada de AINE ni metamizol a dosis antiagregantes${S}.</span></li>
<li><b>TA</b>: en el ictus hemorrágico, el TMU busca una PAS de 140 en 1 h. Labetalol <span class="v">20 mg = 4 mL</span> en 2 min, repetible. Evita la hipotensión.</li>
<li>Crisis: ${LK("pat-convulsiones-y-estatus-epileptico","Convulsiones")}. Herniación: ${LK("pat-coma-de-origen-desconocido","Coma")} (hipertónico al 3 %).</li>
<li>Anticoagulado: anota el fármaco y la hora de la última dosis; la reversión es hospitalaria.</li></ol>`},
   {h:"Monitorizar", b:`<p>GCS y pupilas seriados, TA continua, SpO2, EtCO2 si está intubado, ECG (alteraciones de la repolarización y arritmias).</p>`},
   {h:"Traslado", b:`<p><b>Tenerife</b>: norte de la isla y La Palma → HUC; sur de la isla, La Gomera y El Hierro → HUNSC. <b>Gran Canaria</b>: HUGCDN o CHUIMI, según la zona. Hora de inicio y grado de Hunt-Hess o WFNS en la transferencia.</p>`},
   {h:"Notas", b:`<p>El nimodipino (60 mg cada 4 h VO) se inicia en el hospital. El objetivo de PAS 140 del TMU es para el ictus hemorrágico en general.</p>`}
  ]
 },

 "patologias|Ataque isquémico transitorio": {
  upd:"21/11/2026",
  src:"TMU, cap. 3.1 (AIT: ABCD2, antiagregación doble, anticoagulación, ingreso) · Capítulo Código ictus de esta app. ABCD2: puntuación habitual (asterisco).",
  blocks:[
   {h:"Valorar", b:`<p>Déficit focal (hemiparesia, afasia, hemianopsia, disartria, ataxia) que se ha resuelto por completo. Si persiste algún déficit, es un ictus: ${LK("pat-codigo-ictus","Código ictus")}.</p>
<p><b>ABCD2</b>${S}:</p>
<ul><li>Edad ≥ 60: 1.</li>
<li>TA ≥ 140/90 al valorar: 1.</li>
<li>Clínica: debilidad unilateral, 2; trastorno del habla sin debilidad, 1.</li>
<li>Duración: 60 min o más, 2; 10-59 min, 1.</li>
<li>Diabetes: 1.</li></ul>
<p>Más de 3: ingreso por alto riesgo de ictus (TMU). 4 o más: AIT de alto riesgo.</p>
<p><b>También alto riesgo</b>: AIT de repetición (2 o más en una semana), FA o cardiopatía embolígena, disección arterial.</p>`},
   {h:"Tratar", b:`<ol>
<li>Glucemia, TA, ECG (FA), exploración neurológica completa (Cincinnati, ${LK("calc-escala-race","RACE")}, ${LK("calc-nihss","NIHSS")}).</li>
<li>Hora de inicio y de resolución, anticoagulantes y antiagregantes.</li>
<li>Si reaparece el déficit durante el traslado: Código ictus con la hora del nuevo inicio${S}.</li>
<li><span class="w">No des antiagregantes antes de la TC${S}.</span> La doble antiagregación (clopidogrel 300 mg + AAS 100 mg en las primeras 24 h si el ABCD2 es ≥ 4) se decide en el hospital.</li></ol>`},
   {h:"Monitorizar", b:`<p>Exploración neurológica repetida, TA, glucemia, ECG.</p>`},
   {h:"Traslado", b:`<p>Hospital con capacidad de estudio urgente del ictus${S}.</p>`},
   {h:"Notas", b:`<p>La tabla ABCD2 del TMU (3.1-5) no se ha podido extraer del documento; la puntuación se ha transcrito con la escala estándar (asterisco).</p>`}
  ]
 },

 "patologias|Síndrome vertiginoso": {
  upd:"21/11/2026",
  src:"TMU, cap. 14.3 (HINTS en la tabla 14.3-1, tratamiento sintomático, VPPB, neuronitis vestibular).",
  blocks:[
   {h:"Valorar", b:`<p><b>¿Central o periférico?</b> HINTS, solo en vértigo continuo con nistagmo y paciente colaborador:</p>
<ul><li><b>Impulso cefálico</b>: giros rápidos de 10-15° mirando a tu nariz. Una sacada de corrección (positivo) sugiere lesión vestibular periférica. <b>Un impulso normal en un vértigo agudo continuo es sospechoso de causa central</b>${S}.</li>
<li><b>Nistagmo de dirección cambiante</b>, vertical o multidireccional: central.</li>
<li><b>Skew</b> (desviación vertical al tapar y destapar un ojo): central; puede ser un signo precoz de oclusión basilar.</li></ul>
<p>También sugieren causa central: cefalea, ataxia que impide la marcha, disartria, diplopía, focalidad, factores de riesgo vascular${S}.</p>
<p><b>VPPB</b>: crisis de segundos o minutos con los cambios de postura (Dix-Hallpike positivo).</p>`},
   {h:"Tratar", b:`<ol>
<li>Glucemia, TA, ECG (las arritmias pueden dar mareo). Exploración neurológica completa.</li>
<li><b>Sospecha central</b>: ${LK("pat-codigo-ictus","Código ictus")} (territorio posterior).</li>
<li><b>Periférico</b>: reposo en ambiente tranquilo, sin mover la cabeza.
 <ul><li>Sulpirida <span class="v">50-100 mg</span> IM o dimenhidrinato <span class="v">50-100 mg</span> VO.</li>
 <li>Crisis grave: diazepam <span class="v">1-2 mg</span> IV cada 5 min hasta un máximo de 10 mg, con SpO2.</li>
 <li>Refractario: droperidol <span class="v">2,5 mg</span> IM.</li>
 <li><span class="w">No combines neurolépticos con metoclopramida</span>: más extrapiramidalismo sin más efecto.</li></ul></li>
<li>VPPB: maniobra de Epley (no en cervicoartrosis, estenosis carotídea o cardiopatía avanzada).</li></ol>`},
   {h:"Monitorizar", b:`<p>Exploración neurológica repetida, TA, vómitos, SpO2 si recibe benzodiacepinas.</p>`},
   {h:"Notas", b:`<p>La USVA lleva sulpirida (Dogmatil 100 mg, hoja 4 del ampulario); el dimenhidrinato y el droperidol no están en el ampulario.</p>`}
  ]
 },

 "patologias|Síndrome meníngeo": {
  upd:"21/11/2026",
  src:"TMU, cap. 9.1 (ceftriaxona extrahospitalaria si hay púrpura, dexametasona, tratamiento empírico, profilaxis de convulsiones) · Capítulos de Sepsis y Coma de esta app.",
  blocks:[
   {h:"Valorar", b:`<p>Fiebre, cefalea, rigidez de nuca, vómitos, alteración de la conciencia, crisis. <b>Petequias o púrpura</b>: meningococo hasta que se demuestre lo contrario.</p>
<p>Puede presentarse como sepsis o shock (${LK("pat-sepsis-y-shock-septico","Sepsis")}) o como coma (${LK("pat-coma-de-origen-desconocido","Coma")}).</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Protección</b>: mascarilla quirúrgica al paciente y FFP2 al equipo${S}.</li>
<li>ABC, O2, vía venosa, glucemia. Shock: fluidos y noradrenalina (pauta de Sepsis).</li>
<li><b>Con púrpura, atendido en domicilio o en la calle</b>: ceftriaxona <span class="v">1 g</span> IV o IM antes o durante el traslado (TMU). <span class="w">El SUC no la lleva</span>: preaviso para que el hospital la tenga lista.</li>
<li>Si se sospecha neumococo: dexametasona <span class="v">8-10 mg</span> IV justo antes del antibiótico o a la vez.</li>
<li>Crisis: ${LK("pat-convulsiones-y-estatus-epileptico","Convulsiones")}. HIC: ${LK("pat-coma-de-origen-desconocido","Coma")}.</li>
<li>Antitérmico: paracetamol <span class="v">1 g</span> IV.</li></ol>`},
   {h:"Monitorizar", b:`<p>GCS, pupilas, TA, perfusión, extensión de la púrpura, SpO2, temperatura.</p>`},
   {h:"Traslado", b:`<p>Hospital útil con UCI; prealerta si hay sepsis o coma. Avisa del riesgo de meningococo (quimioprofilaxis de contactos y del equipo)${S}.</p>`},
   {h:"Notas", b:`<p><span class="w">El SUC no lleva ceftriaxona</span>: sus únicos antibióticos son los del Código Politrauma (cefazolina, gentamicina y clindamicina). Que lleve dexametasona no consta. La pauta empírica completa (ceftriaxona 2 g/12 h + vancomicina ± ampicilina) es hospitalaria.</p>`}
  ]
 },

 "patologias|Distonía aguda": {
  upd:"21/11/2026",
  src:"TMU, cap. 3.7 (distonía aguda yatrogénica: biperideno, benzatropina, vía IV si hay laringoespasmo, clonazepam).",
  blocks:[
   {h:"Valorar", b:`<p>Contracciones musculares sostenidas tras neurolépticos o antieméticos (haloperidol, metoclopramida, otros): tortícolis, trismo, protrusión lingual, crisis oculógiras, opistótonos. <b>Laringoespasmo</b> con estridor: amenaza vital. Conciencia conservada.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Biperideno</b> <span class="v">5 mg</span> IM, repetible a los 30 min. Si hay estridor, IV lento.</li>
<li>Responde en los primeros 20 min; a veces necesita una segunda o tercera dosis cada 30 min.</li>
<li>Crisis oculógiras que no ceden: clonazepam 0,5-2 mg VO. Alternativa${S}: diazepam IV a dosis bajas.</li>
<li>Retira el fármaco causante. Tras la crisis, biperideno 2 mg cada 12 h VO durante 4-7 días.</li></ol>`},
   {h:"Monitorizar", b:`<p>Vía aérea (estridor), SpO2, respuesta al biperideno.</p>`},
   {h:"Notas", b:`<p>Diferénciala del síndrome neuroléptico maligno (fiebre, rigidez generalizada, alteración de la conciencia): ver ${LK("pat-sindrome-neuroleptico-maligno-y-serotoninergico","SNM y serotoninérgico")}.</p>`}
  ]
 },

 "patologias|Síndrome neuroléptico maligno y serotoninérgico": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (síndrome neuroléptico maligno y síndrome serotoninérgico: clínica, diagnóstico diferencial, tratamiento).",
  blocks:[
   {h:"Valorar", b:`<p><b>Síndrome neuroléptico maligno</b>: tras antipsicóticos (haloperidol, flufenazina), litio, metoclopramida o la retirada brusca de antiparkinsonianos. Días o semanas, inicio insidioso. Hipertermia, alteración de la conciencia, disfunción autonómica (sudoración, sialorrea, taquicardia, TA lábil) y <b>rigidez intensa con bradicinesia</b> y rabdomiólisis.</p>
<p><b>Síndrome serotoninérgico</b>: 6-24 h tras empezar o subir un serotoninérgico (ISRS, IRSN, tricíclicos, IMAO, tramadol y otros opioides, triptanes, linezolid, litio, cocaína, anfetaminas, ondansetrón, metoclopramida). Inicio rápido. <b>Clono</b> (inducible, espontáneo u ocular), mioclonías, hiperreflexia, temblor; agitación, confusión; diarrea, sudoración, midriasis, taquicardia, hipertermia.</p>
<p><b>Diferencia con</b>: anticolinérgico (piel seca, íleo, tono y reflejos normales), hipertermia maligna (tras anestésicos inhalados), golpe de calor, encefalitis, estimulantes, abstinencias, crisis tirotóxica.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Suspende el fármaco</b>. ABC, O2, monitor, vía gruesa.</li>
<li><b>Fluidos</b>: SSF para una diuresis de unos 100 mL/h (rabdomiólisis).</li>
<li><b>Enfriamiento</b> si hay hipertermia: ${LK("pat-golpe-de-calor","Golpe de calor")} (en la calle, hielo y evaporación).</li>
<li><b>Benzodiacepinas</b> para la agitación y la rigidez: midazolam o diazepam${S}; el TMU usa clorazepato 20-50 mg IV cada 6-8 h en el SNM.</li>
<li><b>Hipertermia &gt; 41 °C</b>: sedación, relajación y ventilación mecánica. <span class="w">Sin succinilcolina</span> (hiperpotasemia por rabdomiólisis): usa rocuronio (${LK("pat-secuencia-rapida-de-intubacion","SRI")}).</li>
<li>Serotoninérgico con HTA y taquicardia: fármacos de vida media corta. Hipotensión (IMAO): aminas a dosis bajas.</li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura continua, TA, FC, SpO2, conciencia, rigidez, diuresis, ECG.</p>`},
   {h:"Notas", b:`<p>Tratamiento hospitalario: en el SNM, bromocriptina y dantroleno 1-2,5 mg/kg; en el serotoninérgico, ciproheptadina 12 mg VO o por SNG, o clorpromazina.</p>`}
  ]
 }

});

/* ---------- LOTE 5 · Intoxicaciones (21/11/2026) ---------- */
const SUCY = '<span class="v">lo lleva el SUC</span>', SUCN = '<span class="w">el SUC no lo lleva</span>', SUCQ = '<span class="mx">no consta</span>';

Object.assign(CHAPTERS, {

 "patologias|Intoxicado: abordaje general": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.1 (medidas para disminuir la absorción, carbón activado, lavado gástrico, irrigación intestinal, descontaminación cutánea y ocular, tabla 10.1-2 de antídotos) · ERC 2025, Circunstancias especiales (agentes tóxicos en la PCR).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Seguridad primero</b>: equipo de protección; evita el contacto directo y el boca a boca. Varios afectados a la vez: piensa en tóxico ambiental (CO, humo, gases).</li>
<li><b>Qué, cuánto, cuándo, por qué vía y por qué</b>: envases, blísteres, recetas, testigos. Intencionalidad.</li>
<li>${LK("pat-toxindromes","Toxíndrome")}, pupilas, temperatura, glucemia, ECG (QRS, QTc, bloqueos), olor, piel.</li>
<li>Toda PCR, coma o arritmia inexplicada puede ser tóxica.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>ABCDE</b>. Coma: glucosa, tiamina y naloxona según el ${LK("pat-coma-de-origen-desconocido","Coma de origen desconocido")}. Convulsiones: benzodiacepinas.</li>
<li><b>Antídoto</b> específico lo antes posible si está indicado: ${LK("pat-antidotos","Antídotos")}.</li>
<li><b>Carbón activado</b>: <span class="v">50 g</span> en el adulto (1 g/kg en el niño → ${out(Math.min(KG, 50))} g) disuelto en 200 mL de agua, VO o por SNG. Más útil en la primera hora; dudoso pasadas 2 h.
 <ul><li><span class="w">No sirve</span> para alcoholes, litio, hierro, metales pesados, hidrocarburos, organofosforados y carbamatos, ni corrosivos.</li>
 <li><span class="w">Contraindicado</span> si hay riesgo de aspiración (baja conciencia, convulsiones) salvo con la vía aérea protegida, en cáusticos e hidrocarburos. Precaución con íleo o vómitos.</li></ul></li>
<li><b>Lavado gástrico</b>: no de rutina. Solo en ingestas masivas, en la primera hora (hasta 6 h con anticolinérgicos o formas retard), paciente consciente o intubado. <span class="w">Nunca en cáusticos ni hidrocarburos.</span></li>
<li><span class="w">No provoques el vómito.</span></li>
<li><b>Descontaminación externa</b>: retira la ropa, lava la piel con agua y jabón 15 min; ojos, irrigación con SSF o agua 15 min. El equipo, con guantes y bata.</li>
<li><b>PCR</b>: SVA estándar, antídoto en cuanto se pueda y <b>reanimación prolongada</b> (el tóxico se va eliminando). Valora la ECPR.</li>
<li>Consulta toxicológica: Servicio de Información Toxicológica, <b>91 562 04 20</b>${S}.</li>
<li>Intencionalidad: ${LK("pat-riesgo-suicida","Riesgo suicida")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Conciencia, SpO2, EtCO2 si está intubado, TA, ECG continuo (QRS y QT), temperatura, glucemia.</p>`},
   {h:"Traslado", b:`<p>Lleva los envases o restos. Anota la hora de la ingesta y las dosis de antídoto.</p>`},
   {h:"Notas", b:`<p>El TMU no recoge el teléfono del Servicio de Información Toxicológica; el número es el habitual del Instituto Nacional de Toxicología (asterisco).</p>`}
  ]
 },

 "patologias|Toxíndromes": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.1 (tabla 10.1-1, síndromes tóxicos y agentes causales) y cap. 10.2 (síndrome serotoninérgico, diagnóstico diferencial).",
  blocks:[
   {h:"Valorar", b:`<ul>
<li><b>Anticolinérgico</b>: midriasis, taquicardia, hipertermia, delirium, piel y mucosas secas, íleo, retención urinaria, convulsiones, coma. Tricíclicos, antihistamínicos, antipsicóticos, biperideno, escopolamina (estramonio, beleño, mandrágora), atropina (belladona), <i>Amanita muscaria</i>.</li>
<li><b>Colinérgico</b>. Muscarínico: miosis, bradicardia, hipotensión, sudoración, sialorrea, broncorrea, vómitos, diarrea. Nicotínico: taquicardia, HTA, fasciculaciones, debilidad. Central: coma, ataxia, delirium, convulsiones. Organofosforados, carbamatos, setas (<i>Clitocybe</i>, <i>Inocybe</i>).</li>
<li><b>Simpaticomimético</b>: midriasis, taquicardia, HTA, hipertermia, sudoración, hiperreflexia, agitación, convulsiones. Cocaína, anfetaminas, efedrina, teofilina, levotiroxina, venlafaxina, duloxetina.</li>
<li><b>Sedante-opiáceo</b>: miosis, bradicardia, hipotensión, bradipnea, baja conciencia, edema pulmonar. Benzodiacepinas, etanol, antiepilépticos, barbitúricos, opiáceos.</li>
<li><b>Alucinógeno</b>: midriasis, taquicardia, HTA, sudoración, desorientación, alucinaciones. LSD, anfetaminas, cannabinoides, <i>Psilocybe</i>.</li>
<li><b>Serotoninérgico</b>: midriasis, taquicardia, hipertermia, TA lábil, diarrea, acatisia, temblor, hiperreflexia y clono, hipertonía, confusión, convulsiones. Ver ${LK("pat-sindrome-neuroleptico-maligno-y-serotoninergico","SNM y serotoninérgico")}.</li></ul>
<p><b>Claves</b>: piel seca e íleo (anticolinérgico) frente a sudoración (simpaticomimético o serotoninérgico); clono (serotoninérgico); miosis con bradipnea (opiáceo); broncorrea con miosis (colinérgico).</p>`},
   {h:"Tratar", b:`<p>Trata el síndrome: ${LK("pat-opiaceos","Opiáceos")}, ${LK("pat-benzodiacepinas","Benzodiacepinas")}, ${LK("pat-organofosforados","Organofosforados")}, ${LK("pat-estimulantes-y-drogas-de-abuso","Estimulantes")}, ${LK("pat-antidepresivos-triciclicos","Tricíclicos")}. Abordaje común: ${LK("pat-intoxicado-abordaje-general","Intoxicado: abordaje general")}.</p>`},
   {h:"Monitorizar", b:`<p>Pupilas, temperatura, piel, FC, TA, FR, conciencia, ECG.</p>`},
   {h:"Notas", b:`<p>La fisostigmina (antídoto del anticolinérgico, 1-2 mg IV en 5 min con ECG) está contraindicada en la bradicardia y los trastornos de conducción. Evítala también si sospechas tricíclicos${S}.</p>`}
  ]
 },

 "patologias|Antídotos": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.1 (tabla 10.1-2, guía de dosificación de antídotos en el adulto) y cap. 10.2 · Tu hoja de fármacos (antídotos) · Notas del SUC (pralidoxima).",
  blocks:[
   {h:"Valorar", b:`<p>Dosis del adulto (TMU, tabla 10.1-2), con lo que consta que lleva el SUC. En la PCR, el antídoto, cuanto antes.</p>`},
   {h:"Tratar", f:() => `<ul>
<li><b>Naloxona</b> (amp 0,4 mg/1 mL), opiáceos: 0,4-0,8 mg IV, IM, IN o endotraqueal cada 2-3 min (hasta 10 mg). Perfusión: 2 mg en 500 mL de SG 5 % a 100 mL/h. ${SUCY}.</li>
<li><b>Flumazenilo</b> (amp 0,5 mg/5 mL), benzodiacepinas: 0,25 mg = 2,5 mL en 60 s, cada minuto hasta 2 mg. <span class="w">No si hay convulsiones o agitación; cuidado con tricíclicos.</span> ${SUCY}.</li>
<li><b>Glucosa 50 %</b>, hipoglucemia: 40 mL (20 g); antes, tiamina 100 mg si es enólico. ${SUCY}.</li>
<li><b>Atropina</b> (amp 1 mg), organofosforados y carbamatos: 2 mg en bolo y después 1 mg cada 5-15 min hasta la atropinización. ${SUCY}.</li>
<li><b>Pralidoxima</b>, organofosforados con clínica central: 30 mg/kg (${out(30*KG)} mg) en 250 mL de SSF en 20-30 min; perfusión de 8 mg/kg/h. ${SUCN}.</li>
<li><b>Glucagón</b> (vial 1 mg), betabloqueantes: 0,1 mg/kg en 2-3 min (máximo 10 mg) → <span class="v">${out(Math.min(0.1*KG, 10))} mg</span>; perfusión de 0,07 mg/kg/h. ${SUCY}.</li>
<li><b>Gluconato cálcico 10 %</b>, calcioantagonistas: 10 mL en 5 min, repetible a los 15 min (máximo 40 mL en 1 h). <b>Cloruro cálcico 10 %</b>: 10 mL en 5 min, tres veces más calcio. No si el calcio iónico es &gt; 1,5 mmol/L. ${SUCY}.</li>
<li><b>Bicarbonato 1 M</b>, tricíclicos (QRS ancho, arritmias, hipotensión, acidosis): 50-100 mEq IV en 30-60 min, o 1-2 mEq/kg → <span class="v">${rngO(KG, 2*KG)} mEq = ${rngO(KG, 2*KG)} mL</span>. ${SUCY}.</li>
<li><b>Sulfato de magnesio</b> (1,5 g/10 mL): QT largo, torsade: 1,5-2 g IV. ${SUCY}.</li>
<li><b>Hidroxocobalamina</b>, cianuro y humo: 5 g IV en 10 min (2,5 g si pesa &lt; 35 kg); en la PCR, 10 g. Repetible a la hora. ${SUCY}.</li>
<li><b>Tiosulfato sódico 20 %</b>, cianuro (complemento de la hidroxocobalamina): 50 mL en 250 mL de SSF en 10 min. ${SUCN}.</li>
<li><b>N-acetilcisteína</b> (vial 5 g/25 mL), paracetamol: 200 mg/kg en 500 mL de SG 5 % en 4 h → <span class="v">${out(200*KG)} mg = ${out(KG)} mL</span>; después 100 mg/kg en 500 mL en 16 h. ${SUCY}.</li>
<li><b>Emulsión lipídica 20 %</b>, anestésicos locales (y betabloqueantes, verapamilo, tricíclicos refractarios): 1,5 mL/kg en bolo (<span class="v">${out(1.5*KG)} mL</span>) y 0,25 mL/kg/min durante 30-60 min. El TMU da, para 70 kg, 100 mL en 1 min y 400 mL en 15 min. ${SUCN}.</li>
<li><b>Azul de metileno</b> (vial 100 mg/10 mL), metahemoglobinemia: 1 mg/kg = <span class="v">${out(KG)} mg = ${out(KG/10)} mL</span> en 100 mL de SG 5 % en 15 min (2 mg/kg si es grave; máximo 7 mg/kg). No en el déficit de G6PD. ${SUCN}.</li>
<li><b>Fisostigmina</b> (amp 2 mg/5 mL), anticolinérgicos: 1-2 mg IV en 5 min, con ECG. No en bradicardia o trastornos de conducción. ${SUCQ}.</li>
<li><b>Anticuerpos antidigoxina</b> (vial 40 mg): 40 mg neutralizan 0,5 mg de digoxina; en la PCR, en bolo. ${SUCQ}.</li>
<li><b>Fomepizol o etanol</b>, metanol y etilenglicol: hospitalarios. ${SUCQ}.</li>
<li><b>Fitomenadiona</b> (vitamina K, 10 mg) y <b>protamina</b> (1 mg por cada 100 UI de heparina reciente; máximo 50 mg): hospitalarios. La USVA lleva fitomenadiona (Konakion 10 mg, 1 ampolla); la protamina no está en el ampulario.</li>
<li><b>Carbón activado</b>: 50 g (adulto) o 1 g/kg (niño). ${SUCY}.</li></ul>`},
   {h:"Notas", b:`<ul><li><b>Atropina en los organofosforados</b>: la tabla del TMU y tu hoja repiten 1 mg cada 5 min; el apartado de organofosforados del TMU, 1 mg cada 15 min.</li>
<li><b>Glucagón en los betabloqueantes</b>: la tabla da 0,1 mg/kg (máximo 10 mg); el apartado específico, 5-10 mg en bolo y 1-10 mg/h.</li>
<li>De los antídotos que no están en tu hoja, el SUC lleva hidroxocobalamina, N-acetilcisteína y carbón activado. No lleva emulsión lipídica, azul de metileno, tiosulfato ni pralidoxima.</li></ul>`}
  ]
 },

 "patologias|Opiáceos": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (opiáceos: naloxona, perfusión, body packers) · TMU, cap. 3.4 · ERC 2025, Circunstancias especiales (naloxona en la PCR).",
  blocks:[
   {h:"Valorar", b:`<p>Miosis puntiforme, bradipnea o apnea, baja conciencia; hipotensión, bradicardia, edema pulmonar. Venopunciones, parches de fentanilo, metadona, morfina retard. <i>Body packer</i>: viajero con paquetes ingeridos.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Ventila primero</b> con bolsa y O2 si hay bradipnea o apnea${S}.</li>
<li><b>Naloxona</b> 0,4-0,8 mg (1-2 amp de 0,4 mg/mL) IV; también IM, intranasal o endotraqueal. Si no responde en 1-2 min, 0,8 mg por minuto hasta 10 mg. Ajusta para recuperar la respiración, no para despertar del todo${S}.</li>
<li>Puede precipitar abstinencia con agitación o convulsiones: benzodiacepinas.</li>
<li><b>Resedación</b>: la naloxona dura 45-90 min; metadona y opioides retard duran mucho más. Bolos repetidos o perfusión de 5-15 µg/kg/h: 2 mg en 500 mL de SG 5 % (4 µg/mL) → <span class="v">${rngO(5*KG/4, 15*KG/4)} mL/h</span>.</li>
<li><b>PCR</b>: SVA estándar. El ERC 2025 no tiene evidencia suficiente para recomendar la naloxona en la parada por opiáceos.</li>
<li><i>Body packer</i> con clínica: el paquete se ha roto; cirugía urgente si hay obstrucción o perforación. Sin extracción endoscópica.</li></ol>`},
   {h:"Monitorizar", b:`<p>FR, SpO2, EtCO2, conciencia y pupilas durante al menos el tiempo de acción del opioide${S}. Edema pulmonar tras la reversión.</p>`},
   {h:"Traslado", b:`<p>Traslada aunque haya revertido: riesgo de resedación${S}. Si rechaza el traslado, valora la ${LK("pat-capacidad-para-rechazar-el-traslado","capacidad")}.</p>`},
   {h:"Notas", b:`<p>Los derivados potentes del fentanilo pueden necesitar dosis más altas de naloxona${S}.</p>`}
  ]
 },

 "patologias|Benzodiacepinas": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (benzodiacepinas: flumazenilo, perfusión, observación) · Tu hoja de fármacos (flumazenilo 0,1 mg/mL).",
  blocks:[
   {h:"Valorar", b:`<p>Somnolencia o coma con constantes relativamente conservadas, hipotonía, disartria, ataxia. La depresión respiratoria grave es rara en la intoxicación pura; si la hay, busca otros tóxicos (alcohol, opiáceos).</p>`},
   {h:"Tratar", b:`<ol>
<li>O2, vía venosa, glucemia. Posición lateral de seguridad.</li>
<li><b>Flumazenilo</b> si la intoxicación es moderada o grave (GCS &lt; 12): <span class="v">0,25 mg = 2,5 mL</span> (0,1 mg/mL) en 60 s, cada minuto hasta un máximo de 2 mg.
 <ul><li><span class="w">No si hay convulsiones.</span></li>
 <li>Puede provocar convulsiones si toma benzodiacepinas a diario o ha tomado tricíclicos, carbamazepina o teofilina.</li></ul></li>
<li><b>Resedación</b> frecuente con dosis altas o benzodiacepinas de vida media larga (diazepam, clorazepato, clonazepam): bolos repetidos o perfusión de 0,2-0,4 mg/h (2 mg en 500 mL de SSF, a 50-100 mL/h).</li>
<li>La IOT es excepcional en la intoxicación pura.</li></ol>`},
   {h:"Monitorizar", b:`<p>Conciencia, FR, SpO2, EtCO2 si está disponible. Observación hospitalaria de 4-6 h tras el flumazenilo.</p>`},
   {h:"Notas", b:`<p>Si hay coma sin causa clara, el TMU desaconseja el flumazenilo empírico (ver ${LK("pat-coma-de-origen-desconocido","Coma")}).</p>`}
  ]
 },

 "patologias|Alcohol": {
  upd:"21/11/2026",
  src:"TMU, cap. 11.4 (síndrome de abstinencia alcohólica y delirium tremens: tiamina, benzodiacepinas, fluidos) · TMU, cap. 10.2 (metanol y etilenglicol) · TMU, cap. 3.4. Intoxicación etílica aguda: práctica clínica (asterisco).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Intoxicación aguda</b>${S}: desinhibición, ataxia, disartria, vómitos, coma. <span class="w">No atribuyas el coma al alcohol sin descartar</span> hipoglucemia, TCE, hipotermia, otros tóxicos, crisis o infección.</li>
<li><b>Abstinencia</b> (6-48 h tras dejar de beber): temblor, sudoración, taquicardia, HTA, ansiedad, convulsiones. <b>Delirium tremens</b>: hiperactividad autonómica intensa, agitación, alucinaciones, delirium.</li>
<li><b>Wernicke</b>${S}: confusión, ataxia, oftalmoplejía.</li>
<li><b>Metanol o etilenglicol</b> (alcohol de quemar, anticongelante): acidosis metabólica grave, visión borrosa o ceguera (metanol), fracaso renal (etilenglicol); clínica retrasada si también bebió etanol.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li><b>Coma etílico</b>${S}: posición lateral, vía aérea, O2, glucemia. <b>Tiamina <span class="v">100 mg</span> IV o IM antes de la glucosa.</b> Glucosa al 50 % 40 mL si hay hipoglucemia. Abriga (hipotermia).</li>
<li><b>Abstinencia</b>: tiamina 100 mg (delirium tremens, 500 mg IV; sospecha de Wernicke, 500 mg cada 8 h). Sueroterapia glucosalina con potasio y magnesio.</li>
<li><b>Benzodiacepinas</b>: leve o moderada, diazepam 5-10 mg VO. Grave: diazepam IV en escalada cada 10 min: <span class="v">10, 10, 20, 20, 40, 40, 40 mg</span> hasta controlar. Si no se controla (200 mg en 3 h), UCI: IOT, propofol, fenobarbital.</li>
<li>Convulsiones: benzodiacepinas. HTA y taquicardia suelen ceder con benzodiacepinas.</li>
<li>Metanol o etilenglicol: traslado para fomepizol o etanol y hemodiálisis.</li></ol>`},
   {h:"Monitorizar", b:`<p>Conciencia (GCS seriado), vía aérea, glucemia, temperatura, TA, FC, SpO2. Lesiones ocultas (TCE).</p>`},
   {h:"Notas", b:`<p>El TMU no tiene un apartado de intoxicación etílica aguda; lo marcado con asterisco es práctica clínica habitual.</p>`}
  ]
 },

 "patologias|Paracetamol": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (paracetamol: dosis tóxica, factores de riesgo, nomograma, N-acetilcisteína) · TMU, cap. 10.1 (carbón activado).",
  blocks:[
   {h:"Valorar", f:() => `<ul><li><b>Dosis tóxica</b>: ingesta aguda (en menos de 8 h) de <b>7,5 g</b> en el adulto o <b>150 mg/kg</b> en el niño (a este peso, ${out(150*KG/1000)} g).</li>
<li>Más riesgo con alcoholismo crónico, desnutrición o isoniacida.</li>
<li>Al principio, asintomático o con náuseas y vómitos; el fallo hepático aparece a las 24-72 h${S}.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Carbón activado</b> <span class="v">50 g</span> si la ingesta es de menos de 1-2 h y la vía aérea está segura.</li>
<li><b>N-acetilcisteína</b> (vial 5 g/25 mL = 200 mg/mL): la indicación la da el nomograma (paracetamolemia entre 4 y 24 h). Se pone sin esperar si la hora es desconocida, hay citólisis o no se puede medir. En caso de duda, se da.
 <ul><li>200 mg/kg en 500 mL de SG 5 % en 4 h → <span class="v">${out(200*KG)} mg = ${out(KG)} mL</span>.</li>
 <li>100 mg/kg en 500 mL de SG 5 % en 16 h → <span class="v">${out(100*KG)} mg = ${out(KG/2)} mL</span>.</li></ul></li>
<li>Anota la hora de la ingesta y la dosis: decide el tratamiento en el hospital.</li></ol>`},
   {h:"Monitorizar", b:`<p>Conciencia, glucemia, vómitos. Reacciones a la NAC (rash, broncoespasmo)${S}.</p>`},
   {h:"Notas", b:`<p>El nomograma y la paracetamolemia son hospitalarios. La USVA lleva N-acetilcisteína y carbón activado: si la ingesta es claramente tóxica y el traslado es largo, puedes iniciar la NAC${S}.</p>`}
  ]
 },

 "patologias|Antidepresivos tricíclicos": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (antidepresivos tricíclicos y antipsicóticos típicos: clínica, bicarbonato, lidocaína, magnesio, noradrenalina, observación) · TMU, cap. 10.1 · Tu hoja de fármacos (bicarbonato 1 M).",
  blocks:[
   {h:"Valorar", b:`<p>Amitriptilina, clomipramina, imipramina, nortriptilina, doxepina; también antipsicóticos típicos.</p>
<ul><li><b>Anticolinérgico</b>: midriasis, delirium, sequedad, taquicardia, íleo, retención.</li>
<li><b>Cardiovascular</b>: QRS, QTc o PR alargados, arritmias ventriculares, hipotensión.</li>
<li><b>Convulsiones</b> y coma.</li>
<li><b>ECG</b>: el QRS ancho marca el riesgo. Más de 100 ms, riesgo de convulsiones; más de 160 ms, de arritmias. R en aVR &gt; 3 mm${S}.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>O2, monitor, vía. Hipotensión: SSF en bolo de 10-15 mL/kg → <span class="v">${rngO(10*KG, 15*KG)} mL</span>.</li>
<li><b>Bicarbonato 1 M</b> si el QRS es ancho, hay arritmias, hipotensión o acidosis: <span class="v">50-100 mEq = 50-100 mL</span> en 30 min (o 1-2 mEq/kg → ${rngO(KG, 2*KG)} mL). Repite hasta normalizar el ECG o pH 7,5-7,55. Vigila el potasio.</li>
<li>Arritmia ventricular que no cede con bicarbonato: <b>lidocaína</b> (1,5 mg/kg → ${out(1.5*KG)} mg = ${out(1.5*KG/20)} mL al 2 %${S}); si falla, sulfato de magnesio.</li>
<li>Hipotensión refractaria: noradrenalina → <span class="v">${rngO(NAmLh(0.1), NAmLh(0.5))} mL/h</span> (0,1-0,5 µg/kg/min${S}).</li>
<li>Convulsiones: diazepam o midazolam.</li>
<li><span class="w">No eméticos. No flumazenilo.</span> Carbón activado si la vía aérea está segura.</li>
<li>BAV de alto grado: puede necesitar marcapasos.</li>
<li>La taquicardia sinusal no se trata.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo (QRS), TA, conciencia, temperatura, pH si se puede. Observación mínima de 6-8 h aunque esté asintomático (24 h si ingirió más de 1.000 mg).</p>`},
   {h:"Notas", b:`<p>Los umbrales de QRS y aVR no aparecen en el TMU (asterisco). La dosis de lidocaína se toma de su uso habitual como antiarrítmico.</p>`}
  ]
 },

 "patologias|Betabloqueantes y calcioantagonistas": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (betabloqueantes y antagonistas del calcio: terapia secuencial aditiva, glucagón, calcio, insulina en dosis altas, bicarbonato, emulsión lipídica) · TMU, cap. 10.1 (tabla 10.1-2) · ERC 2025, ALS (bradicardia).",
  blocks:[
   {h:"Valorar", b:`<p>Bradicardia, bloqueos, hipotensión, shock. Verapamilo y diltiazem, más bradicardia y BAV; dihidropiridinas, vasodilatación con taquicardia refleja. Betabloqueantes: hipoglucemia, broncoespasmo, convulsiones (propranolol), QRS ancho; sotalol, QT largo. Los calcioantagonistas dan hiperglucemia${S}. Formas retard: clínica tardía.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>Monitor, parches, vía. Hipotensión: SSF 10-20 mL/kg → <span class="v">${rngO(10*KG, 20*KG)} mL</span>.</li>
<li><b>Terapia secuencial aditiva</b>:
 <ul><li><b>Atropina</b> <span class="v">1 mg</span> cada 2 min, hasta 3 dosis.</li>
 <li><b>Calcio</b>: gluconato 10 % <span class="v">30 mL (3 g)</span> en 50 mL de SSF en 15 min, repetible cada 15-20 min hasta 3 veces. O cloruro cálcico 10 % <span class="v">10 mL</span> en 5 min.</li>
 <li><b>Glucagón</b>: 5-10 mg en bolo en 1 min (tabla del TMU: 0,1 mg/kg → <span class="v">${out(Math.min(0.1*KG, 10))} mg</span>); perfusión de 1-10 mg/h. Da vómitos.</li>
 <li><b>Insulina en dosis altas</b>: insulina regular 1 UI/kg (<span class="v">${out(KG)} UI</span>) y 0,5 UI/kg/h (hasta 2), con glucosa 25 g y 0,5 g/kg/h para glucemia 100-250 mg/dL. Potasio si &lt; 2,5. Tarda 15-60 min.</li>
 <li><b>Catecolaminas</b>: adrenalina o noradrenalina en perfusión.</li></ul></li>
<li>QRS &gt; 100 ms: bicarbonato <span class="v">50-100 mEq</span> (no en el sotalol).</li>
<li>Refractario: emulsión lipídica 20 % 1,5 mL/kg (<span class="v">${out(1.5*KG)} mL</span>) y 0,25 mL/kg/min. Marcapasos transcutáneo (${LK("pat-bradiarritmias","Bradiarritmias")}). Valora ECMO${S}.</li>
<li><span class="w">No eméticos.</span></li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo, TA, glucemia y potasio (insulina), conciencia. Observación mínima de 6-8 h aunque esté asintomático; más si es retard${S}.</p>`},
   {h:"Notas", b:`<p>La pauta de glucagón difiere: 0,1 mg/kg (máximo 10 mg) en la tabla del TMU y en tu hoja; 5-10 mg en bolo en el apartado específico. Cada vial es de 1 mg; no está en el ampulario ni en la mochila circulatoria (se conserva en nevera). La USVA lleva una sola ampolla de gluconato cálcico y otra de cloruro: no llegan para los 30 mL de gluconato.</p>`}
  ]
 },

 "patologias|Monóxido de carbono": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (intoxicación por inhalación de humo: CO y HCN, tabla 10.2-5 de COHb, oxigenoterapia, oxígeno hiperbárico, ingreso, observación).",
  blocks:[
   {h:"Valorar", b:`<p>Braseros, estufas, calentadores de gas, generadores, incendios, garajes. Varios afectados a la vez, mascotas incluidas${S}.</p>
<ul><li><b>Leve</b> (COHb 10-20 %): cefalea, náuseas, vómitos, mareo, disnea, debilidad, somnolencia.</li>
<li><b>Grave</b> (COHb &gt; 20 %): baja conciencia, coma, convulsiones, alteraciones visuales, SCA, hipotensión, arritmias, acidosis láctica, rabdomiólisis, edema pulmonar. Más del 50 %, potencialmente mortal.</li>
<li><span class="w">La SpO2 puede ser normal.</span> La clínica se correlaciona mal con la COHb. Mide la SpCO si tu pulsioxímetro lo permite (${LK("pru-pulsioximetria-co-y-metahemoglobina","Pulsioximetría, CO y metahemoglobina")}).</li></ul>`},
   {h:"Tratar", b:`<ol>
<li><b>Seguridad</b>: no entres sin protección; ventila y saca a los afectados${S}.</li>
<li><b>O2 al 100 %</b>: mascarilla con reservorio a 15 L/min, o IOT con FiO2 1 si hay coma. Mantenlo hasta COHb &lt; 5 % (3-4 h si era &lt; 15 %; 6-8 h si era 15-20 %).</li>
<li>ECG (isquemia, arritmias). Trata las complicaciones (SCA, convulsiones, hipotensión).</li>
<li>Sospecha cianuro si hay humo de incendio: ${LK("pat-humo-y-cianuro","Humo y cianuro")}.</li>
<li><b>Oxígeno hiperbárico</b> en las formas graves (coma, focalidad, SCA, COHb alta, embarazo${S}).</li></ol>`},
   {h:"Monitorizar", b:`<p>Conciencia, ECG, TA, SpCO si se puede. Las secuelas neuropsiquiátricas pueden aparecer días después${S}.</p>`},
   {h:"Traslado", b:`<p>COHb &gt; 20 % o GCS ≤ 12: UCI. Asintomático con COHb &lt; 15 %: observación de al menos 12 h. <b>Cámara hiperbárica: HUC.</b></p>`},
   {h:"Notas", b:`<p>Los criterios concretos de oxígeno hiperbárico no se detallan en el TMU (asterisco).</p>`}
  ]
 },

 "patologias|Humo y cianuro": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (inhalación de humo: HCN, hidroxocobalamina, tiosulfato) · TMU, cap. 10.1 (tabla 10.1-2) · Tu hoja de fármacos (hidroxocobalamina, vial de 5 g).",
  blocks:[
   {h:"Valorar", b:`<p>Incendio en espacio cerrado (plásticos, espumas, lana, seda). CO y cianuro juntos.</p>
<ul><li><b>Cianuro</b>: bradipnea, bradicardia, midriasis, convulsiones, coma, shock, parada. Instauración rápida. Lactato &gt; 10 mmol/L (&gt; 90 mg/dL).</li>
<li><b>Vía aérea</b>${S}: quemaduras faciales, vibrisas chamuscadas, hollín en boca o esputo, ronquera, estridor.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>O2 con reservorio a 15 L/min.</li>
<li><b>Vía aérea amenazada</b> (estridor, ronquera, quemadura extensa de cara y cuello): IOT precoz antes de que se edematice${S}, con tubo grueso. Ver ${LK("pat-quemados","Quemados")}.</li>
<li><b>Hidroxocobalamina</b> si hay coma, agitación, shock, parada respiratoria o lactato &gt; 10: <span class="v">5 g IV en 10 min</span> (70 mg/kg; 2,5 g si pesa &lt; 35 kg${KG < 35 ? ': <b>a este peso, 2,5 g</b>' : ''}). En la PCR, <span class="v">10 g</span>. Si no responde, repite a la hora.</li>
<li>Si sigue sin respuesta: tiosulfato sódico 20 % <span class="v">50 mL</span> en 250 mL de SSF en 10 min (hospitalario: el SUC no lo lleva).</li>
<li>CO: ${LK("pat-monoxido-de-carbono","Monóxido de carbono")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Vía aérea, SpO2 (engaña con el CO), conciencia, TA, ECG, EtCO2. La hidroxocobalamina tiñe la piel y la orina de rojo-anaranjado durante 24-48 h e interfiere con algunas analíticas${S}.</p>`},
   {h:"Notas", b:`<p>El TMU describe la hidroxocobalamina en viales de 2,5 g/100 mL; la presentación actual de tu hoja es el vial de 5 g. La USVA la lleva. El tiosulfato, no.</p>`}
  ]
 },

 "patologias|Organofosforados": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (insecticidas organofosforados y carbamatos: descontaminación, atropina, pralidoxima, benzodiacepinas) · TMU, cap. 16 (succinilcolina) · Tu hoja de fármacos (atropina; el SUC no lleva pralidoxima).",
  blocks:[
   {h:"Valorar", b:`<p>Insecticidas agrícolas o domésticos; ingesta, inhalación o contacto cutáneo.</p>
<ul><li><b>Muscarínico</b>: miosis, bradicardia, broncorrea y broncoespasmo, sialorrea, lagrimeo, sudoración, vómitos, diarrea, incontinencia.</li>
<li><b>Nicotínico</b>: fasciculaciones, debilidad y parálisis (incluida la respiratoria), taquicardia, HTA.</li>
<li><b>Central</b>: agitación, convulsiones, coma.</li>
<li>Olor a ajo o disolvente${S}.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li><b>Protégete</b>: guantes y bata; desnuda al paciente y lava con agua y jabón; ojos, 15 min con SSF o agua.</li>
<li>O2, aspira secreciones, vía venosa.</li>
<li><b>Atropina</b> (1 mg/mL): <span class="v">2 mg</span> en bolo y después <span class="v">1 mg</span> cada 5-15 min hasta la <b>atropinización</b> (secreciones bronquiales secas, desaparece el broncoespasmo)${S}. Pueden hacer falta 20-40 mg al día. Suspende si aparece delirium o alucinaciones.</li>
<li><b>Pralidoxima</b>: indicada en los organofosforados con clínica central o nicotínica (no en los carbamatos). <span class="w">El SUC no la lleva.</span> Dosis hospitalaria: 15-30 mg/kg en 30 min y perfusión de 8 mg/kg/h.</li>
<li><b>Benzodiacepinas</b> como prevención y tratamiento de las convulsiones.</li>
<li><b>IOT</b> si hay insuficiencia respiratoria o coma. <span class="w">Evita la succinilcolina</span> (bloqueo muy prolongado): rocuronio (${LK("pat-secuencia-rapida-de-intubacion","SRI")}).</li>
<li>No carbón activado (no adsorbe los organofosforados).</li></ol>`},
   {h:"Monitorizar", b:`<p>Secreciones y auscultación (guían la atropina), FC, SpO2, fuerza muscular y respiratoria, conciencia. Observación mínima de 12 h aunque esté asintomático.</p>`},
   {h:"Traslado", b:`<p>UCI si hay insuficiencia respiratoria, arritmias, baja conciencia o convulsiones. Avisa al hospital para que se proteja y tenga pralidoxima.</p>`},
   {h:"Notas", b:`<p>Atropina: 1 mg cada 15 min en el apartado de organofosforados del TMU; cada 5 min en su tabla de antídotos y en tu hoja. Pralidoxima: 15-25 mg/kg en el apartado específico; 30 mg/kg en la tabla.</p>`}
  ]
 },

 "patologias|Estimulantes y drogas de abuso": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (cocaína; éxtasis y derivados anfetamínicos: benzodiacepinas, HTA, arritmias, SCA, hipertermia, dantroleno, body packers) · TMU, cap. 1.2 (crisis adrenérgica).",
  blocks:[
   {h:"Valorar", b:`<p><b>Síndrome simpaticomimético</b>: agitación, midriasis, taquicardia, HTA, hipertermia, sudoración, convulsiones.</p>
<ul><li><b>Complicaciones de la cocaína</b>: SCA (vasoespasmo y trombosis), arritmias (también QRS ancho), HTA, síndrome aórtico, ictus, neumotórax, rabdomiólisis, hipertermia.</li>
<li><b>Éxtasis y anfetaminas</b>: además, hiponatremia (con convulsiones), síndrome serotoninérgico, hipertermia con rigidez, fallo hepático, coagulopatía.</li>
<li><i>Body packer</i> o <i>stuffer</i>: clínica grave e inesperada en un viajero o detenido.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Benzodiacepinas de primera línea</b> para la agitación, la taquicardia y la HTA: midazolam ${DK(0.05, 0.1, "mg", 5, "5 mg/mL")}${S} IV o 5-10 mg IM; o diazepam. Si es refractario, propofol. Ver ${LK("pat-paciente-agitado","Paciente agitado")}.</li>
<li><span class="w">Evita los neurolépticos típicos</span> en la cocaína y si hay hipertermia.</li>
<li><b>HTA</b> que no cede con sedación: nitroglicerina, nicardipino, nitroprusiato o fentolamina. <span class="w">Evita los betabloqueantes puros</span>; el labetalol se puede usar.</li>
<li><b>SCA por cocaína</b>: nitroglicerina y benzodiacepinas, sin betabloqueantes. Si es un IAM, angioplastia primaria antes que fibrinólisis (${LK("pat-codican-sca-con-elevacion-del-st","Codican")}).</li>
<li><b>Taquiarritmias supraventriculares</b>: verapamilo, diltiazem o amiodarona (en el éxtasis, también adenosina). <b>QRS ancho</b>: bicarbonato <span class="v">50-100 mEq</span> y lidocaína 1,5 mg/kg (<span class="v">${out(1.5*KG)} mg = ${out(1.5*KG/20)} mL</span> al 2 %), después 2 mg/min.</li>
<li><b>Hipertermia</b>: enfriamiento agresivo (${LK("pat-golpe-de-calor","Golpe de calor")}). Grave y refractaria: dantroleno 2-2,5 mg/kg (hospitalario).</li>
<li>Convulsiones: benzodiacepinas. Éxtasis con convulsiones: piensa en hiponatremia (${LK("pat-hiponatremia","Hiponatremia")}).</li>
<li><span class="w">No eméticos.</span> Ingesta reciente: carbón activado. <i>Body packer</i>: polietilenglicol en el hospital.</li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura, TA, FC, ECG (isquemia, QRS), conciencia, glucemia, SpO2. Dolor torácico: ECG seriado.</p>`},
   {h:"Notas", b:`<p>La dosis IV de midazolam para la agitación no aparece en el apartado del TMU (asterisco). Nicardipino, nitroprusiato, fentolamina y dantroleno no constan en la USVA.</p>`}
  ]
 }

});

/* ---------- LOTE 6a · Trauma (21/11/2026) ---------- */

Object.assign(CHAPTERS, {

 "patologias|Traumatismo craneoencefálico": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., cap. 6 (tratamiento médico: fluidos, anticoagulación, hiperventilación, manitol, salino hipertónico) · Protocolo SVATP 03 (SJD, TCE) · TMU, cap. 3.9 (HIC) · CPC del SUC (objetivos de TA con TCE) · Capítulo Trauma grave de esta app.",
  blocks:[
   {h:"Valorar", b:`<ul><li>${LK("calc-escala-de-coma-de-glasgow","GCS")} (mejor respuesta motora), pupilas, focalidad, mecanismo. TCE grave: GCS ≤ 8.</li>
<li><b>Fractura de base</b>: ojos de mapache, Battle, otorragia o rinorrea de LCR, hemotímpano. <b>Fractura hundida o abierta</b>.</li>
<li><b>Herniación</b>: midriasis unilateral arreactiva, hemiparesia, deterioro brusco, postura de descerebración o decorticación; tríada de Cushing (HTA, bradicardia, respiración irregular)${S}.</li>
<li>Anticoagulantes o antiagregantes, alcohol y tóxicos (no le atribuyas el coma sin descartar el TCE).</li>
<li>Asume lesión cervical asociada.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Evita la hipoxia y la hipotensión</b>: dos golpes que duplican el daño${S}. SpO2 &gt; 94 %; TAS &gt; 100 y PAM 80 (CPC); evita la TAS &lt; 90.</li>
<li><b>IOT</b> si GCS ≤ 8, no protege la vía aérea o hay hipoxia: ${LK("pat-secuencia-rapida-de-intubacion","SRI")} con etomidato o ketamina y control cervical manual.</li>
<li><b>Ventilación</b>: normocapnia (PaCO2 35-45; EtCO2 en torno a 35-40${S}). <span class="w">Nada de hiperventilación profiláctica.</span> Solo con signos de herniación, breve y moderada; nunca por debajo de 30 si se puede evitar (el TMU acepta 25-30 como puente).</li>
<li><b>Fluidos</b>: SSF o Ringer, normovolemia. <span class="w">Sin sueros glucosados ni hipotónicos.</span></li>
<li><b>Herniación o deterioro agudo</b> en normovolemia: <b>salino hipertónico al 3 %</b> <span class="v">150-200 mL</span> (de elección si hay hipotensión) o manitol 20 % 1 g/kg en 5 min → <span class="v">${out(KG*5)} mL</span>. <span class="w">El manitol no se da si hay hipotensión.</span></li>
<li>Cabecero a 30° si no hay shock${S}, cuello neutro, collarín sin comprimir las yugulares${S}.</li>
<li>Analgesia y sedación adecuadas; trata la fiebre y la hipo- o hiperglucemia; crisis: ${LK("pat-convulsiones-y-estatus-epileptico","Convulsiones")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>GCS y pupilas cada 5-10 min y tras cada intervención, TA, SpO2, EtCO2, glucemia, temperatura.</p>`},
   {h:"Traslado", b:`<p>Hospital con neurocirugía. ${'<b>Tenerife</b>: norte y La Palma → HUC; sur, La Gomera y El Hierro → HUNSC. <b>Gran Canaria</b>: HUGCDN o CHUIMI según la zona.'} Si cumple criterios, Código Politrauma.</p>`},
   {h:"Notas", b:`<ul><li>Manitol: el ATLS da 0,25-1 g/kg; 1 g/kg en bolo ante el deterioro agudo en normovolemia. No consta que la USVA lleve manitol; el hipertónico al 3 % sí.</li>
<li>Pediatría: en el niño, el hipertónico es de primera elección (protocolo SJD).</li></ul>`}
  ]
 },

 "patologias|Trauma torácico": {
  upd:"21/11/2026",
  src:"IGESAN, Guía de trauma grave, apdos. 7.2.2 (neumotórax) y 7.2.5 (algoritmo de neumotórax a tensión y descompresión) · ERC 2025, Circunstancias especiales (PCR traumática: descompresión bilateral, toracotomía) · CPC del SUC (criterios anatómicos) · Protocolo SVATP 05 (SJD).",
  blocks:[
   {h:"Valorar", b:`<p><b>Neumotórax a tensión</b>: mecanismo compatible y uno o más de:</p>
<ul><li>Distrés respiratorio grave o progresivo, taquipnea.</li>
<li>Murmullo ausente o muy disminuido en un lado.</li>
<li>SpO2 &lt; 90 % pese al O2.</li>
<li>Shock. Ingurgitación yugular y desviación traqueal${S}.</li></ul>
<p><b>Otras lesiones letales</b>${S}: hemotórax masivo (matidez, shock), neumotórax abierto (herida soplante), volet costal (movimiento paradójico, contusión pulmonar), taponamiento (shock con ingurgitación yugular, eco), lesión de grandes vasos. En el hospital, eco: deslizamiento pleural, derrame, pericardio. En la calle, diagnóstico clínico.</p>`},
   {h:"Tratar", b:`<ol>
<li>O2 de alto flujo, SpO2 &gt; 94 %${S}. Monitor, EtCO2.</li>
<li><b>Neumotórax a tensión</b>: descompresión con aguja de 14 G y 8 cm en el <b>5.º espacio intercostal, línea axilar anterior</b>, o en el 2.º espacio, línea medioclavicular. Conéctala a una válvula de Heimlich o a una llave de tres pasos y fíjala. Si no funciona, repite en el otro punto del mismo lado y valora el otro hemitórax. Paciente ventilado: ${LK("tec-toracostomia-digital","toracostomía digital")}${S}. Técnica: ${LK("tec-descompresion-con-aguja","Descompresión con aguja")}.</li>
<li><b>PCR traumática</b> con mecanismo torácico: descompresión de ambos hemitórax (${LK("pat-pcr-traumatica","PCR traumática")}).</li>
<li><b>Herida soplante</b>: apósito oclusivo con válvula o ventilado; si empeora, levántalo${S}.</li>
<li><b>Volet costal</b>: analgesia potente (fentanilo o ketamina), O2; VMNI o IOT si hay insuficiencia respiratoria${S}.</li>
<li><b>Hemotórax masivo</b>: dos vías, hipotensión permisiva (${LK("pat-hemorragia-exanguinante","Hemorragia exanguinante")}), traslado sin demora.</li>
<li><b>Taponamiento</b>: fluidos y traslado; en la parada, toracotomía si hay equipo entrenado (${LK("pat-pericarditis-y-taponamiento","Taponamiento")}).</li>
<li><b>Objetos clavados</b>: no los retires; fíjalos${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>FR, SpO2, auscultación, EtCO2, TA, presiones del ventilador. Tras descomprimir: mejoría del distrés, del pulso y de la conciencia; vigila la recidiva (el catéter se acoda o se sale).</p>`},
   {h:"Traslado", b:`<p>Con criterios del CPC: Código Politrauma. Avisa de las descompresiones realizadas.</p>`},
   {h:"Notas", b:`<p>IGESAN admite los dos puntos de punción. El 5.º espacio en la línea axilar anterior suele tener menos grosor de pared${S}.</p>`}
  ]
 },

 "patologias|Trauma abdominal": {
  upd:"21/11/2026",
  src:"CPC del SUC (criterios, hipotensión permisiva, ácido tranexámico) · IGESAN, Guía de trauma grave, apdo. 7.1.6 · Protocolo SVATP 04 (SJD) · Capítulo Trauma grave de esta app. Exploración y conducta: práctica clínica (asterisco).",
  blocks:[
   {h:"Valorar", b:`<p>Mecanismo (cinturón, manillar, caída, apuñalamiento), dolor, distensión, defensa, signo del cinturón, hematomas en flanco. La exploración inicial puede ser normal${S}.</p>
<p>Shock sin foco externo: sangrado abdominal, torácico, pélvico o en huesos largos. <b>Eco (FAST)</b>: líquido libre en Morrison, esplenorrenal y Douglas${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Control de la hemorragia externa, dos vías gruesas, hipotensión permisiva (TAS 80-90; con TCE, &gt; 100).</li>
<li><b>Ácido tranexámico</b> si se sospecha sangrado masivo: SUC, <span class="v">2 g = 20 mL</span>.</li>
<li><b>Evisceración</b>: no la reintroduzcas; cubre con compresas húmedas estériles y plástico${S}.</li>
<li><b>Objeto clavado</b>: no lo retires; fíjalo${S}.</li>
<li>Analgesia: fentanilo o ketamina (${LK("pat-sedoanalgesia","Sedoanalgesia")}).</li>
<li>Faja pélvica si hay sospecha de pelvis asociada.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, perfusión, dolor, perímetro y defensa abdominal, respuesta a fluidos.</p>`},
   {h:"Traslado", b:`<p>Sin demora en escena: el tratamiento es quirúrgico o radiológico. Código Politrauma si cumple criterios.</p>`},
   {h:"Notas", b:`<p>No hay un capítulo de trauma abdominal del adulto en las fuentes del proyecto (el SVATP es pediátrico). Lo marcado con asterisco es práctica clínica.</p>`}
  ]
 },

 "patologias|Trauma pélvico": {
  upd:"21/11/2026",
  src:"IGESAN, Guía de trauma grave, apdo. 7.1.6.2 (férula pélvica: indicaciones) · CPC del SUC · Protocolo SVATP 06 (SJD, pelvis) · Capítulo Trauma grave de esta app.",
  blocks:[
   {h:"Valorar", b:`<p>Trauma de alta energía (atropello, moto, precipitado). Pon la faja si hay mecanismo contuso grave y alguno de:</p>
<ul><li>Dolor pélvico.</li>
<li>Amputación o casi amputación de un miembro inferior.</li>
<li>Exploración que sugiera fractura de pelvis.</li>
<li>Inconsciencia.</li>
<li>Shock.</li></ul>
<p>Otros signos: asimetría o acortamiento de miembros, rotación externa, hematoma escrotal o perineal, sangre en el meato (lesión uretral). <span class="w">No hagas maniobras de compresión-separación de la pelvis</span>${S}: movilizan el coágulo.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Faja pélvica</b> a la altura de los <b>trocánteres mayores</b>; ata los tobillos o las rodillas en rotación interna. Pelvis abierta: empaqueta y pon la faja encima. Técnica: ${LK("tec-cinturon-pelvico","Cinturón pélvico")}.</li>
<li>Movilización en bloque con camilla de cuchara; evita el volteo${S}.</li>
<li>Dos vías gruesas, hipotensión permisiva, ácido tranexámico (SUC, 2 g).</li>
<li>Analgesia (${LK("pat-sedoanalgesia","Sedoanalgesia")}).</li>
<li><span class="w">No sondes si hay sangre en el meato</span>${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, perfusión, posición de la faja, pulsos y neurología de los miembros inferiores.</p>`},
   {h:"Traslado", b:`<p>Código Politrauma. Hospital con radiología intervencionista (embolización) y cirugía${S}.</p>`},
   {h:"Notas", b:`<p>La faja se quita solo en el hospital, tras descartar la fractura${S}.</p>`}
  ]
 },

 "patologias|Trauma raquimedular": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., cap. 7 (shock neurogénico frente a shock medular, efectos respiratorios, restricción del movimiento espinal) · Protocolo SVATP 06 (SJD) · Calculadora NEXUS de esta app.",
  blocks:[
   {h:"Valorar", b:`<ul><li>Dolor cervical o dorsal, déficit motor o sensitivo, parestesias, priapismo, pérdida del tono del esfínter.</li>
<li><b>Shock neurogénico</b> (lesión cervical o dorsal alta, T6 o por encima): hipotensión con <b>bradicardia</b> o sin taquicardia, piel caliente y seca${S}. Descarta siempre el hemorrágico, que es más frecuente y puede coexistir.</li>
<li><b>Shock medular</b>: flacidez y arreflexia inmediatas tras la lesión (no es un shock circulatorio).</li>
<li><b>Respiratorio</b>: lesión C3-C5, parálisis diafragmática; cervical baja o dorsal alta, respiración abdominal.</li>
<li>Restricción espinal: ${LK("calc-nexus","NEXUS")}.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Restricción del movimiento espinal</b>: control manual, collarín, camilla de cuchara o colchón de vacío; movilización en bloque. Ver ${LK("tec-collarin-cervical","Collarín")} y ${LK("tec-colchon-de-vacio","Colchón de vacío")}.</li>
<li><b>Vía aérea</b>: IOT con estabilización manual en línea si hace falta (${LK("pat-secuencia-rapida-de-intubacion","SRI")}). La succinilcolina es segura en las primeras 24 h${S}.</li>
<li><b>Shock neurogénico</b>: fluidos moderados (la sobrecarga provoca edema pulmonar) y después vasopresor: noradrenalina → <span class="v">${rngO(NAmLh(0.05), NAmLh(0.3))} mL/h</span> (0,05-0,3 µg/kg/min${S}).</li>
<li><b>Bradicardia</b> significativa: atropina <span class="v">0,5 mg</span>; si no responde, aminofilina 100-200 mg (lesión medular, ERC 2025).</li>
<li>Exploración neurológica documentada (nivel motor y sensitivo) antes de sedar${S}.</li>
<li>Evita la hipotermia (pérdida del control vasomotor)${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, SpO2, EtCO2, trabajo respiratorio, nivel neurológico seriado, temperatura.</p>`},
   {h:"Traslado", b:`<p>Hospital con neurocirugía o unidad de raquis${S}; Código Politrauma si hay déficit neurológico.</p>`},
   {h:"Notas", b:`<p>El ATLS no fija una dosis de vasopresor en el shock neurogénico: pide un uso juicioso tras un aporte moderado de líquidos.</p>`}
  ]
 },

 "patologias|Hemorragia exanguinante": {
  upd:"21/11/2026",
  src:"IGESAN, Guía de trauma grave, apdo. 7.1.6.2 (torniquetes, hemostáticos, torniquete de unión, férula pélvica, reevaluación y retirada) · CPC del SUC (ácido tranexámico 2 g, hipotensión permisiva) · Capítulo Trauma grave de esta app.",
  blocks:[
   {h:"Valorar", b:`<p>Sangrado externo masivo que amenaza la vida, amputación traumática, sangrado de unión (axila, ingle, cuello). Es lo primero, antes que la vía aérea: <b>C-ABCDE</b>.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Compresión directa</b> inmediata.</li>
<li><b>Torniquete</b> en la extremidad, directamente sobre la piel, 5-7 cm por encima de la herida. Bajo amenaza (zona insegura): alto en el miembro y sobre la ropa; extrae a zona segura.</li>
<li>Si sigue sangrando o hay pulso distal: aprieta más o pon un <b>segundo torniquete</b> justo por encima del primero.</li>
<li><b>Anota la hora</b> de colocación, en el paciente y en el registro.</li>
<li><b>Zonas no torniquetables</b>: agente hemostático (gasa con caolín o quitosano) empaquetado con al menos 3 min de presión directa; si falla, retíralo y pon otro. Torniquete de unión si está disponible. Ver ${LK("tec-empaquetamiento-de-heridas","Empaquetamiento")}.</li>
<li><b>Faja pélvica</b> si hay sospecha de fractura de pelvis.</li>
<li><b>Ácido tranexámico</b>: SUC, <span class="v">2 g = 20 mL</span> IV, dentro de las 3 h.</li>
<li><b>Hipotensión permisiva</b>: TAS 80-90 (con TCE, &gt; 100). Ringer lactato 300 mL y reevalúa. Evita la hipotermia.</li>
<li><b>Reevalúa los torniquetes</b>: cámbialos por hemostático o vendaje compresivo si no hay shock, puedes vigilar la herida y no es una amputación. Intenta retirarlos antes de 2 h si el sangrado se controla de otro modo. No retires uno de más de 6 h sin vigilancia y laboratorio.</li></ol>`},
   {h:"Monitorizar", b:`<p>Sangrado, torniquetes (hora, eficacia, pulso distal), TA, FC, perfusión, temperatura.</p>`},
   {h:"Traslado", b:`<p>Código Politrauma, código 0 C. Amputado: lleva el miembro lavado con suero, en gasa húmeda dentro de una bolsa y sobre frío, sin contacto directo con el hielo${S}.</p>`},
   {h:"Notas", b:`<p>Ácido tranexámico: el CPC del SUC pauta 2 g; IGESAN, el TMU y tu hoja, 1 g en 10 min + 1 g en 8 h. Prevalece el SUC.</p>`}
  ]
 },

 "patologias|Síndrome de aplastamiento": {
  upd:"21/11/2026",
  src:"Práctica clínica consolidada (asterisco); no hay capítulo específico en las fuentes del proyecto · Tu hoja de fármacos (bicarbonato, calcio, salbutamol) · Capítulos de Hiperpotasemia y Rabdomiólisis de esta app.",
  blocks:[
   {h:"Valorar", b:`<p>Compresión prolongada de masa muscular (derrumbes, atrapamientos, inmovilización prolongada en el suelo)${S}. Al liberar: hiperpotasemia, acidosis, hipovolemia, mioglobinuria y arritmias o parada${S}.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Antes de liberar</b>${S}: vía venosa y SSF <span class="v">1-1,5 L/h</span> (sin potasio). Monitor con ECG.</li>
<li>Si el atrapamiento es largo y la extremidad está en riesgo, valora un torniquete antes de liberar si no hay fluidos disponibles${S}.</li>
<li><b>Hiperpotasemia</b> (T picudas, QRS ancho, arritmias): cloruro cálcico 10 % <span class="v">10 mL</span> o gluconato 10-20 mL; bicarbonato 1 M <span class="v">50 mEq</span>; salbutamol nebulizado. Ver ${LK("pat-hiperpotasemia","Hiperpotasemia")}.</li>
<li>Analgesia (ketamina o fentanilo).</li>
<li>Diuresis objetivo: más de 200-300 mL/h en el hospital${S}. Ver ${LK("pat-rabdomiolisis","Rabdomiólisis")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo (sobre todo al liberar), TA, diuresis, extremidad.</p>`},
   {h:"Notas", b:`<p>No hay guía de aplastamiento en el proyecto: todo el capítulo es práctica clínica (asterisco). La succinilcolina está contraindicada en el aplastamiento de más de 3 días (TMU).</p>`}
  ]
 },

 "patologias|Síndrome compartimental": {
  upd:"21/11/2026",
  src:"Práctica clínica consolidada (asterisco); no hay capítulo específico en las fuentes del proyecto.",
  blocks:[
   {h:"Valorar", b:`<p>Fracturas (tibia, antebrazo), aplastamiento, quemaduras circunferenciales, vendajes o férulas compresivos, reperfusión${S}. <b>Dolor desproporcionado</b> que aumenta al estirar pasivamente los músculos, compartimento a tensión, parestesias. La ausencia de pulso es tardía${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Afloja vendajes, férulas y yesos${S}.</li>
<li>Extremidad a la altura del corazón, no elevada${S}.</li>
<li>Analgesia; mantén la TA (la hipotensión empeora la perfusión)${S}.</li>
<li>Quemadura circunferencial: escarotomía en el hospital (${LK("pat-quemados","Quemados")}).</li>
<li>Traslado para fasciotomía urgente.</li></ol>`},
   {h:"Monitorizar", b:`<p>Dolor, sensibilidad, motilidad, tensión del compartimento, pulsos, de forma repetida.</p>`},
   {h:"Notas", b:`<p>Todo el capítulo es práctica clínica (asterisco).</p>`}
  ]
 }

});

/* ---------- LOTE 6b · Agentes físicos (21/11/2026) ---------- */
Object.assign(CHAPTERS, {

 "patologias|Quemados": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., cap. 9 (lesiones por quemadura: regla de los nueves, reanimación con 2 mL/kg/% de Ringer lactato tibio, diuresis objetivo, sonda vesical, catéter largo, evitar bolos) · IGESAN, Guía de trauma grave, apdo. 7.2.5.3 (vía aérea e inhalación de humo) · TMU, cap. 10.2 (humo, CO y cianuro) · Calculadora de quemados de esta app · CPC del SUC (quemaduras graves). Criterios de gran quemado, enfriamiento, ritmo inicial y analgesia: práctica clínica (asterisco).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Extensión</b>: solo cuentan el 2.º grado y el 3.er grado. Regla de los nueves o palma del paciente con dedos ≈ 1 %${S}. ${LK("calc-quemados-superficie-y-fluidos","Calculadora de quemados")}.</li>
<li><b>Profundidad</b>${S}: 1.er grado (eritema, no cuenta); 2.º superficial (flictena, rosado, muy doloroso); 2.º profundo (blanquecino, menos dolor); 3.er grado (acartonado, blanco o negro, indoloro).</li>
<li><b>Gran quemado</b>${S}: más del 20 % de 2.º-3.er grado en el adulto (más del 10 % en niños y mayores); 3.er grado extenso; cara, manos, pies, genitales, periné o grandes articulaciones; inhalación; eléctricas de alto voltaje; químicas; circunferenciales; trauma asociado o comorbilidad importante.</li>
<li><b>Inhalación y vía aérea</b>: espacio cerrado, quemadura facial, vibrisas chamuscadas, hollín en boca o esputo, ronquera, estridor, disnea.</li>
<li>Busca siempre CO y cianuro (${LK("pat-humo-y-cianuro","Humo y cianuro")}) y lesiones asociadas (explosión, caída, precipitación).</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Seguridad y detener el proceso</b>: apaga, retira la ropa no adherida, anillos, relojes y cinturones (el edema los convierte en torniquete). Químicas: retira el producto en polvo y lava con agua abundante.</li>
<li><b>Enfriamiento</b>${S}: agua a 15-25 °C unos 20 min, solo si la superficie es pequeña o en las primeras horas. <span class="w">Sin hielo y sin enfriar al gran quemado</span>: la hipotermia empeora el pronóstico.</li>
<li><b>Vía aérea</b>: O2 al 100 % con reservorio. <b>IOT precoz</b> si hay estridor, ronquera progresiva, quemadura extensa de cara y cuello, GCS bajo o traslado largo con signos de inhalación${S}: el edema la cierra en horas. Tubo grueso, bien fijado (no con esparadrapo sobre la quemadura). ${LK("pat-secuencia-rapida-de-intubacion","SRI")}: ketamina; succinilcolina solo en las primeras 24 h.</li>
<li><b>Dos vías gruesas</b>, mejor en piel sana; si no, a través de la quemadura o IO. Catéteres largos: el edema los saca.</li>
<li><b>Fluidos</b> (2.º-3.er grado &gt; 20 % en el adulto): <b>Ringer lactato tibio</b>, 2 mL/kg/% de SCQ en 24 h, la mitad en las primeras 8 h desde la quemadura (no desde tu llegada).
 <ul><li>A este peso, por cada 10 % de SCQ: <span class="v">${out(2*KG*10)} mL en 24 h</span>, <span class="v">${out(2*KG*10/2/8)} mL/h</span> en las primeras 8 h. Ejemplo con 40 %: ${out(2*KG*40)} mL en 24 h → <span class="v">${out(2*KG*40/16)} mL/h</span>.</li>
 <li>Eléctricas de alto voltaje: 4 mL/kg/%.</li>
 <li>Mientras calculas, ritmo inicial de unos 500 mL/h en el adulto${S}.</li>
 <li><span class="w">Nada de bolos salvo hipotensión</span>; evita la sobrecarga (edema, síndrome compartimental abdominal).</li></ul></li>
<li><b>Analgesia</b> potente y precoz: fentanilo ${DK(1, 1.5, "µg", 50, "50 µg/mL")}${S} o ketamina ${DK(0.3, 0.5, "mg", 10, "la dilución a 10 mg/mL")}${S}, titulando. En las curas o movilizaciones, ketamina a dosis disociativa${S}.</li>
<li><b>Cobertura</b>: apósitos o film limpios y secos, sin pomadas; manta térmica y ambiente caliente${S}.</li>
<li><b>Circunferenciales</b> en tórax (restringe la ventilación) o miembros (compromiso distal): vigila; la escarotomía se hace en el hospital.</li>
<li><b>Eléctricas</b>: ${LK("pat-electrocucion","Electrocución")}.</li>
<li>Sonda vesical si el traslado es largo${S}: diuresis objetivo <span class="v">${KG < 30 ? out(KG) + " mL/h (1 mL/kg/h)" : out(0.5*KG) + " mL/h (0,5 mL/kg/h; 30-50 mL/h en el adulto)"}</span>.</li></ol>`},
   {h:"Monitorizar", b:`<p>Vía aérea y voz (la ronquera empeora en minutos u horas), SpO2 (engaña con el CO), EtCO2, FC, temperatura y diuresis. La TA puede ser difícil de medir y poco fiable en los miembros quemados. Dolor.</p>`},
   {h:"Traslado", b:`<p>Al <b>hospital de referencia de la zona</b>: en Tenerife, el norte y La Palma al HUC y el sur, La Gomera y El Hierro al HUNSC; en Gran Canaria, HUGCDN o CHUIMI según la zona. Si cumple criterios, Código Politrauma. El traslado posterior a una unidad de quemados de la Península lo decide el hospital.</p>
<p>En la transferencia: hora de la quemadura, mecanismo, SCQ y profundidad, inhalación, fluidos administrados desde la hora cero, diuresis y analgesia.</p>`},
   {h:"Pediatría", f:() => `<ul><li>En el lactante, la cabeza pesa más en la regla de los nueves (en torno al 18 %) y las piernas menos${S}. La palma del niño, con dedos, ≈ 1 %.</li>
<li>Fluidos con más del 10 % de SCQ: Ringer lactato 3 mL/kg/% en 24 h (la mitad en 8 h), más mantenimiento con glucosa en los pequeños${S} (${LK("calc-necesidades-basales-holliday-segar","Holliday-Segar")}).</li>
<li>Ritmo inicial orientativo${S}: 125 mL/h hasta los 5 años; 250 mL/h de 6 a 13 años.</li>
<li>Diuresis objetivo: 1 mL/kg/h si pesa menos de 30 kg.</li>
<li>Vigila la hipoglucemia y la hipotermia; sospecha maltrato si el patrón no cuadra (escaldaduras en guante o calcetín)${S}.</li></ul>`},
   {h:"Notas", b:`<ul><li>La fórmula de 2 mL/kg/% es la del ATLS 10.ª ed. (actualización de la ABA); la clásica de Parkland usaba 4 mL/kg/%.</li>
<li>El ATLS insiste en ajustar por la diuresis y no bajar bruscamente el ritmo a las 8 h.</li></ul>`}
  ]
 },

 "patologias|Electrocución": {
  upd:"21/11/2026",
  src:"TMU, cap. 12.7 (tabla 12.7-1 de lesiones por rayo, alto y bajo voltaje; medidas en la escena; fluidos) · ERC 2025, Circunstancias especiales.",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Rayo</b>: corriente continua instantánea, asistolia y daño cerebral; quemaduras superficiales; lesiones por explosión. Mortalidad muy alta.</li>
<li><b>Alto voltaje</b> (&gt; 1.000 V): FV, contracción tetánica de los músculos respiratorios, quemaduras profundas, rabdomiólisis habitual, traumatismo por caída.</li>
<li><b>Bajo voltaje</b> (&lt; 1.000 V; doméstico 220-380 V): FV, contracción tetánica que prolonga el contacto, quemaduras superficiales.</li>
<li>Las quemaduras de entrada y salida subestiman el daño interno${S}.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Seguridad</b>: corta la corriente antes de tocar a nadie; separa con material no conductor (madera, plástico, ropa seca).</li>
<li><b>PCR</b>: SVA estándar sin demora. En varias víctimas de un rayo, atiende primero a las que parecen muertas${S}. La apnea por parálisis respiratoria puede durar horas tras recuperar la circulación: ventila.</li>
<li><b>Vía aérea</b>: IOT precoz si hay quemaduras de cara o cuello (edema).</li>
<li><b>Restricción espinal</b> hasta descartar lesión medular.</li>
<li>O2 para SpO2 ≥ 92 %.</li>
<li><b>Fluidos</b>: SSF o Ringer a 200-500 mL/h. Con rabdomiólisis o quemaduras extensas, más${S}: diuresis alta (${LK("pat-rabdomiolisis","Rabdomiólisis")}).</li>
<li>ECG de 12 derivaciones en todos.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo, TA, SpO2, diuresis y color de la orina, perfusión de los miembros (síndrome compartimental).</p>`},
   {h:"Traslado", b:`<p>Alto voltaje, rayo, quemaduras, pérdida de conciencia, alteraciones del ECG o embarazo: al hospital${S}. Bajo voltaje asintomático con ECG normal: valoración individual${S}.</p>`},
   {h:"Notas", b:`<p>Los criterios de traslado y de observación no aparecen en el TMU (asterisco).</p>`}
  ]
 },

 "patologias|Ahogamiento": {
  upd:"21/11/2026",
  src:"TMU, cap. 12.1 (ahogamiento: PCR, columna cervical, oxigenoterapia, VMNI, criterios de ventilación mecánica, fluidos) · ERC 2025, Circunstancias especiales · Protocolo SVATP 07 (SJD, ahogamiento).",
  blocks:[
   {h:"Valorar", b:`<p>La hipoxia es lo que mata. Puede presentarse asintomático, con dificultad respiratoria o baja conciencia, o en PCR. Agua a menos de 10 °C: hipotermia frecuente. Considera tóxicos, alcohol, trauma (zambullida) o un evento médico previo${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>PCR</b>: empieza con <b>5 ventilaciones de rescate</b> y sigue 30:2. Oxigenación y vía aérea precoces. Si además hay hipotermia, ver ${LK("pat-pcr-en-hipotermia","PCR en hipotermia")}.</li>
<li><span class="w">No inmovilices la columna de rutina</span>, solo si hay sospecha clara de lesión medular (zambullida, trauma).</li>
<li><b>O2</b> si SpO2 &lt; 92 %: Venturi al 40 % o lo necesario para SpO2 ≥ 92 %. Si colabora, VMNI (CPAP o binivel).</li>
<li><b>IOT y ventilación</b> con PEEP de 5-10 cmH2O si necesita FiO2 &gt; 0,5, pH &lt; 7,30, pCO2 &gt; 55, cianosis, FR &gt; 35 con musculatura accesoria o respiración paradójica.</li>
<li>Fluidos: SSF para PAS &gt; 90. No hay diferencia entre agua dulce y salada.</li>
<li>Reanimado y en coma con hipotermia: no lo recalientes por encima de 34 °C.</li>
<li>Retira la ropa mojada y abriga.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2, FR, auscultación (el edema pulmonar puede aparecer horas después), temperatura, conciencia, glucemia.</p>`},
   {h:"Traslado", b:`<p>Todo el que ha necesitado reanimación o tiene síntomas respiratorios, al hospital${S}. ECMO en la PCR con hipotermia: ${'HUC o HUNSC en Tenerife; HUGCDN o CHUIMI en Gran Canaria.'}</p>`},
   {h:"Notas", b:`<p>El TMU propone mantener la RCP hasta recalentar y que la asistolia persista más de 20 min.</p>`}
  ]
 },

 "patologias|Hipotermia accidental": {
  upd:"21/11/2026",
  src:"TMU, cap. 12.4 (tabla 12.4-2 de estadios y manejo; oxigenoterapia; fluidos calientes; recalentamiento) · ERC 2025, Circunstancias especiales (estadios suizos, desfibrilación, adrenalina, ECLS) · Capítulo PCR en hipotermia de esta app.",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Grado I</b> (35-32 °C): consciente y tiritando.</li>
<li><b>Grado II</b> (32-28 °C): somnoliento, sin tiritona.</li>
<li><b>Grado III</b> (28-24 °C): inconsciente, con signos vitales.</li>
<li><b>Grado IV</b> (&lt; 24 °C): sin signos vitales, muerte aparente.</li></ul>
<p>Mide la temperatura central (epitimpánica o esofágica)${S}. En el inconsciente puede ser difícil saber si hay pulso: busca 1 min, usa ECG, capnografía o eco.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Grado I</b>: abrigo, aislar del viento y del agua; bebidas calientes azucaradas; que tirite y se mueva.</li>
<li><b>Grado II-III</b>: <b>mínimos movimientos y siempre en horizontal</b> (riesgo de FV). Retira la ropa mojada (córtala). Recalentamiento externo activo (mantas térmicas, sobre el tronco) e interno no invasivo: SSF a 38-42 °C (1 L, 2 min en microondas a máxima potencia), sin soluciones con lactato. O2 humidificado y caliente. Grado III: valora aislar la vía aérea.</li>
<li><b>Inestabilidad cardiaca</b> (arritmia ventricular, TAS &lt; 90) en grado III-IV: ECMO.</li>
<li><b>PCR</b>: ${LK("pat-pcr-en-hipotermia","PCR en hipotermia")} (RCP continua o intermitente, 3 descargas, pauta de adrenalina según la temperatura, ECLS).</li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura central continua, ECG (ondas J de Osborn, bradicardia, FA, FV), TA, glucemia, conciencia.</p>`},
   {h:"Traslado", b:`<p>Grado III-IV o inestabilidad: centro con ECMO. Tenerife: HUC o HUNSC; Gran Canaria: HUGCDN o CHUIMI.</p>`},
   {h:"Notas", b:`<p>Adrenalina en la PCR hipotérmica: el TMU la reserva hasta los 30 °C y duplica los intervalos hasta los 35 °C; el ERC 2025 cambia la pauta (ver el capítulo de PCR en hipotermia).</p>`}
  ]
 },

 "patologias|Golpe de calor": {
  upd:"21/11/2026",
  src:"TMU, cap. 12.3 (golpe de calor: fluidos, medidas de enfriamiento, inmersión, midazolam para los escalofríos, evitar antipiréticos) · Notas del SUC (enfriamiento en la calle sin inmersión) · ERC 2025, Circunstancias especiales.",
  blocks:[
   {h:"Valorar", b:`<p>Hipertermia (temperatura central &gt; 40 °C${S}) con alteración neurológica (confusión, convulsiones, coma), tras ejercicio o exposición a calor. La piel puede estar sudorosa (por esfuerzo) o seca (clásico). Descarta tóxicos (${LK("pat-estimulantes-y-drogas-de-abuso","estimulantes")}, ${LK("pat-sindrome-neuroleptico-maligno-y-serotoninergico","SNM y serotoninérgico")}), infección del SNC y crisis tirotóxica.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Enfría ya</b>, antes de trasladar si es posible${S}. <span class="w">En la calle, el SUC no hace inmersión en agua fría</span>:
 <ul><li>Desnuda al paciente.</li>
 <li>Bolsas de hielo en el cuello, las axilas y las ingles.</li>
 <li>Pulveriza agua a temperatura ambiente (20-25 °C) sobre la piel y ventila (evaporación). Masajea la piel.</li></ul></li>
<li>Para el enfriamiento cuando la temperatura central baje de 39 °C.</li>
<li><b>Fluidos</b>: SSF <span class="v">1.500 mL</span> en las primeras 4 h (más si hay hipotensión${S}); vigila la sobrecarga.</li>
<li>O2. Convulsiones: benzodiacepinas.</li>
<li>Escalofríos intensos: midazolam <span class="v">2,5 mg</span> IV, repetible cada 10-15 min.</li>
<li><span class="w">Nada de antipiréticos</span> (paracetamol, AAS): no funcionan y empeoran la coagulopatía y el fallo hepático.</li>
<li>IOT si hay coma o convulsiones refractarias; sin succinilcolina si hay rabdomiólisis (${LK("pat-secuencia-rapida-de-intubacion","SRI")}).</li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura central continua, conciencia, TA, ECG, glucemia, diuresis (rabdomiólisis, fracaso renal).</p>`},
   {h:"Notas", b:`<p>El TMU considera la inmersión en agua fría o helada el método más eficaz en el golpe de calor por ejercicio. En la calle, el SUC usa hielo y evaporación.</p>`}
  ]
 },

 "patologias|Accidente de buceo": {
  upd:"21/11/2026",
  src:"Práctica clínica consolidada (asterisco): no hay capítulo de disbarismo en las fuentes del proyecto · Notas del SUC (cámara hiperbárica: HUC) · Capítulo Fisiología de vuelo y altitud de esta app.",
  blocks:[
   {h:"Valorar", b:`<p>Síntomas durante o tras una inmersión con escafandra${S}:</p>
<ul><li><b>Enfermedad descompresiva</b>: dolor articular, prurito o rash, parestesias, debilidad, paraplejia, vértigo, disnea, alteración de la conciencia. Minutos a horas tras salir.</li>
<li><b>Embolia gaseosa arterial</b>: ascenso rápido o en apnea; inicio brusco en minutos, con focalidad, convulsiones, pérdida de conciencia o PCR.</li>
<li><b>Barotrauma pulmonar</b>: neumotórax, neumomediastino, enfisema subcutáneo.</li>
<li>Recoge el perfil de la inmersión: profundidad, tiempo, paradas, ascenso, gas, ordenador de buceo.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li><b>O2 al 100 %</b> lo antes posible y mantenido (mascarilla con reservorio a 15 L/min; o IOT con FiO2 1)${S}.</li>
<li>Decúbito supino; no en Trendelenburg${S}.</li>
<li>Fluidos isotónicos (SSF); evita los glucosados${S}.</li>
<li>Busca y trata el neumotórax (${LK("pat-trauma-toracico","Trauma torácico")}). Si está a tensión, descomprime antes de cualquier recompresión.</li>
<li>PCR: SVA estándar.</li></ol>`},
   {h:"Traslado", b:`<p><b>Cámara hiperbárica del HUC</b>, a través de la Sala. Por aire: el helicóptero, a la menor altitud posible${S} (ver ${LK("pat-fisiologia-de-vuelo-y-altitud","Fisiología de vuelo y altitud")}). Lleva el ordenador de buceo y al compañero si tiene síntomas${S}.</p>`},
   {h:"Notas", b:`<p>Todo el capítulo es práctica clínica (asterisco), salvo el centro de referencia.</p>`}
  ]
 }

});

/* ---------- LOTE 7 · Metabólico y electrolitos (21/11/2026) ---------- */
const PEDM = (id, txt) => KG < 40 ? '<p class="w">Peso pediátrico: estas pautas son de adulto. Mira ' + (id ? LK(id, txt) : '<a href="#s-pedpeso">Pediatría por peso</a>') + ".</p>" : "";
Object.assign(CHAPTERS, {

 "patologias|Hipoglucemia": {
  upd:"21/11/2026",
  src:"TMU, cap. 6.5 (hipoglucemia: glucosa al 50 %, SG 10 %, glucagón, hidrocortisona, octreótido, vigilancia de recurrencias) · Tu hoja de fármacos (glucosa 50 %, tiamina, glucagón).",
  blocks:[
   {h:"Valorar", b:`<p>Glucemia capilar baja (habitualmente &lt; 70 mg/dL${S}) con clínica adrenérgica (sudoración, temblor, taquicardia, hambre) o neuroglucopénica (confusión, conducta extraña, focalidad, convulsiones, coma). <b>Glucemia capilar en todo paciente con alteración neurológica.</b></p>
<p>Causa: insulina, sulfonilureas, alcohol, ayuno, sepsis, insuficiencia suprarrenal o hepática.</p>`},
   {h:"Tratar", f:() => `${PEDM("ped-hipoglucemia-pediatrica","Hipoglucemia pediátrica")}<ol>
<li><b>Consciente y puede tragar</b>: hidratos de carbono de absorción rápida (zumo, azúcar, pastillas de glucosa)${S}. Glucemia a los 15 min; repite si hace falta. Después, hidratos de absorción lenta (galletas, leche).</li>
<li><b>Inconsciente o no puede tragar</b>: glucosa al 50 % <span class="v">40 mL (20 g)</span> IV. Si es enólico o está desnutrido, tiamina <span class="v">100 mg</span> IV, sin retrasar la glucosa${S}. Glucemia a los 5 y 30 min. Después, SG 10 % a 100-150 mL/h hasta glucemia &gt; 100.</li>
<li><b>Sin vía</b>: glucagón <span class="v">1 mg</span> IM, SC o intranasal, repetible a los 10 min. No funciona en la hepatopatía avanzada ni en la desnutrición grave (sin glucógeno).</li>
<li>Refractaria: hidrocortisona <span class="v">100 mg</span> IV. Por sulfonilureas: octreótido 50-100 µg SC (hospitalario).</li></ol>`},
   {h:"Monitorizar", b:`<p>Glucemia capilar seriada (cada 30 min las 2 primeras horas con antidiabéticos orales), conciencia, ingesta.</p>`},
   {h:"Traslado", b:`<p><b>Traslada siempre</b> si la causa son las sulfonilureas o una insulina de acción larga, no hay causa clara, no recupera del todo, no puede comer, recurre, está solo o hay otra patología${S}. Una hipoglucemia por insulina rápida con causa clara, recuperación completa, ingesta oral y acompañante puede quedarse en domicilio con indicaciones${S}.</p>`},
   {h:"Notas", b:`<p>Las sulfonilureas pueden dar recurrencias en las primeras 8 h, y las insulinas basales actúan hasta 24-42 h. Los criterios de no traslado no aparecen en el TMU (asterisco).</p>`}
  ]
 },

 "patologias|Cetoacidosis diabética": {
  upd:"21/11/2026",
  src:"TMU, cap. 6.1 (cetoacidosis diabética: fluidoterapia, potasio, insulina, cambio a glucosado).",
  blocks:[
   {h:"Valorar", b:`<p>Hiperglucemia (habitualmente &gt; 250 mg/dL${S}), cetosis y acidosis metabólica: poliuria, polidipsia, vómitos, dolor abdominal, respiración de Kussmaul, aliento cetósico, deshidratación, alteración de la conciencia. Desencadenantes: infección, abandono de la insulina, debut, SCA, pancreatitis, iSGLT2 (cetoacidosis con glucemia casi normal${S}).</p>`},
   {h:"Tratar", f:() => `${PEDM("ped-cetoacidosis-pediatrica","Cetoacidosis pediátrica")}<ol>
<li>Vía gruesa, glucemia, ECG (potasio: T picudas o aplanadas, U).</li>
<li><b>Fluidos</b>: SSF 15-20 mL/kg en la primera hora → <span class="v">${rngO(15*KG, 20*KG)} mL</span> (1.000-1.500 mL); después 500 mL/h.</li>
<li><b>Potasio</b>: añade ClK 20-30 mEq/h al suero (20-30 mL/h de ClK 1 M) si el K es &lt; 5,3. Sin conocer el K, no${S}.</li>
<li><b>Insulina</b> (la USVA la lleva, pero solo con potasio conocido: traslado interhospitalario o analítica): bolo de 0,15 UI/kg (<span class="v">${out(0.15*KG)} UI</span>) y perfusión de 50 UI en 500 mL de SSF a 60 mL/h (6 UI/h; 0,1 UI/kg/h si pesa menos de 60 kg). <span class="w">No si el K es &lt; 3,5.</span></li>
<li>Busca y trata el desencadenante (infección, SCA).</li></ol>`},
   {h:"Monitorizar", b:`<p>Glucemia, conciencia, TA, FC, diuresis, ECG continuo (potasio).</p>`},
   {h:"Notas", b:`<p>El bicarbonato no está indicado de rutina${S}.</p>`}
  ]
 },

 "patologias|Estado hiperglucémico hiperosmolar": {
  upd:"21/11/2026",
  src:"TMU, cap. 6.4 (estado hiperglucémico hiperosmolar: fluidoterapia, potasio, glucosado, salino hipotónico, insulina) · Calculadoras de osmolaridad y sodio corregido de esta app.",
  blocks:[
   {h:"Valorar", b:`<p>Anciano, diabético tipo 2, días de poliuria y deshidratación grave, glucemia muy alta (a menudo &gt; 600 mg/dL${S}), sin cetosis importante, con alteración de la conciencia o focalidad. ${LK("calc-osmolaridad","Osmolaridad")} y ${LK("calc-sodio-corregido-por-glucemia","sodio corregido")}.</p>`},
   {h:"Tratar", f:() => `${PEDM()}<ol>
<li><b>Fluidos</b>: SSF 10-15 mL/kg en la primera hora → <span class="v">${rngO(10*KG, 15*KG)} mL</span> (500-1.000 mL); después 500 mL/h. Prudencia en cardiópatas y ancianos.</li>
<li>La sola hidratación baja la glucemia hasta un 25 %.</li>
<li>Potasio, insulina, glucosado y salino hipotónico, en el hospital según analítica.</li>
<li>Prevención de la trombosis y búsqueda del desencadenante (infección, ictus, SCA).</li></ol>`},
   {h:"Monitorizar", b:`<p>Conciencia, TA, diuresis, glucemia, signos de sobrecarga.</p>`},
   {h:"Notas", b:`<p>El TMU recoge un balance negativo de agua de 100-200 mL/kg, que se repone en 24-48 h.</p>`}
  ]
 },

 "patologias|Hiperpotasemia": {
  upd:"21/11/2026",
  src:"TMU, cap. 5.2 (hiperpotasemia grave: gluconato cálcico, glucosa e insulina, salbutamol, bicarbonato, furosemida) · ERC 2025 Special Circumstances, mensajes clave e hiperpotasemia (cloruro cálcico, glucosa al 10 % tras la insulina, PCR hiperpotasémica, ECPR).",
  blocks:[
   {h:"Valorar", b:`<p>Grave: K &gt; 6,5 mEq/L o alteraciones del ECG. <b>ECG</b>: T picudas, QRS ancho con P pequeña o ausente, fusión del QRS con la T (onda sinusoidal), BAV, bradicardia, arritmias ventriculares, asistolia.</p>
<p>Sospéchala sin analítica en: insuficiencia renal o diálisis, IECA, ARA-II, ahorradores de potasio, rabdomiólisis, aplastamiento, quemados, acidosis, crisis suprarrenal, digoxina.</p>`},
   {h:"Tratar", f:() => `${PEDM()}<ol>
<li><b>Calcio</b> si hay alteraciones del ECG (estabiliza la membrana en 1-3 min, dura 30-60 min): <b>cloruro cálcico 10 %</b> <span class="v">10 mL</span> IV (ERC; la USVA lleva 1 ampolla), en 5-10 min por vena gruesa y bien permeable${S}. Repetible si persisten los cambios. Alternativa (TMU): gluconato cálcico 10 % <span class="w">10-20 mL</span> en 50 mL de SG 5 % en 5 min; la USVA lleva 1 ampolla.</li>
<li><b>Glucosa e insulina</b> (la USVA lleva insulina rápida): insulina regular <span class="v">10 UI</span> IV + glucosa al 50 % <span class="v">50 mL (25 g)</span>. Si hay riesgo de hipoglucemia (glucemia &lt; 80-100, insuficiencia renal, bajo peso): 0,1 UI/kg (<span class="v">${out(Math.min(0.1*KG, 10))} UI</span>) y 50 g de glucosa. Sin glucosa si la glucemia es &gt; 250. ERC: si la glucemia previa es &lt; 126 mg/dL (7 mmol/L), sigue con SG 10 % a 50 mL/h durante 5 h.</li>
<li><b>Salbutamol</b> nebulizado <span class="v">10-20 mg</span> en 4 mL de SSF (no en cardiopatía isquémica ni taquiarritmias).</li>
<li><b>Bicarbonato 1 M</b> si el pH es &lt; 7,20 (dato del hospital emisor: la USVA no lleva gasómetro): <span class="v">75 mL</span> en 30 min.</li>
<li>Furosemida <span class="v">40 mg</span> IV si diuresis conservada.</li>
<li>Retira los fármacos causantes. Diálisis si no responde o hay fracaso renal.</li>
<li><b>PCR hiperpotasémica</b> (ERC): cloruro cálcico 10 % <span class="v">10 mL</span> y bicarbonato 1 M <span class="v">50 mL (50 mmol)</span> IV en bolo, por vías distintas o lavando entre ambos. Insulina con glucosa. Si la RCP inicial no funciona, valora la ECPR según el protocolo local.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo, glucemia horaria tras la insulina (3-4 h), potasio a las 2 h.</p>`},
   {h:"Notas", b:`<p>Duración de los efectos según el TMU: calcio 30-60 min; insulina 4-6 h; salbutamol 2 h; bicarbonato 2-6 h. El TMU propone gluconato cálcico 10-20 mL y el ERC, cloruro cálcico 10 mL; el cloruro aporta unas tres veces más calcio por mL${S}. Tu hoja reserva el cloruro para la vía central salvo en la PCR; el ERC lo da IV en la hiperpotasemia con cambios en el ECG. El cloruro irrita y necrosa si se extravasa${S}: vena gruesa, comprobando el reflujo.</p>`}
  ]
 },

 "patologias|Hipopotasemia": {
  upd:"21/11/2026",
  src:"TMU, cap. 5.2 (hipopotasemia: grave o sintomática, perfusión de cloruro potásico, suplementos orales, magnesio) · ERC 2025 Special Circumstances, hipopotasemia (PCR hipopotasémica).",
  blocks:[
   {h:"Valorar", b:`<p>K &lt; 3,6 mEq/L; grave &lt; 2,5. Debilidad, calambres, íleo, parálisis, arritmias (sobre todo con digoxina o cardiopatía). <b>ECG</b>${S}: T aplanadas, U, ST descendido, QT(U) largo, extrasístoles, TdP.</p>
<p>Causas: diuréticos, vómitos, diarrea, insulina, salbutamol, teofilina, alcalosis.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Grave o sintomática</b> (la USVA lleva cloruro potásico 1 M): ClK <span class="v">20 mEq = 20 mL</span> en 500 mL de SSF, en 1-2 h (10-20 mEq/h) por vía periférica. Con compromiso vital (arritmia maligna, parálisis), hasta 40-60 mEq/h por vía central. Máximo 250-300 mEq al día.</li>
<li><span class="w">Fuera de la PCR, nunca ClK en bolo ni sin diluir.</span></li>
<li><b>PCR hipopotasémica</b> (ERC): ClK 1 M <span class="v">20 mmol = 20 mL</span> IV en 2-3 min, después <span class="v">10 mmol = 10 mL</span> en 2 min, y ajusta según el potasio.</li>
<li>Corrige el magnesio (${LK("pat-hipomagnesemia","Hipomagnesemia")}).</li>
<li>Leve o moderada (2,5-3,5): potasio oral 50-100 mEq/día.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo durante la reposición IV, fuerza muscular, potasio cada 2-4 h.</p>`},
   {h:"Notas", b:`<p>Por cada 0,3 mEq/L que baja el potasio se pierden unos 100 mEq de reservas. Sin potasio conocido (analítica o informe del emisor), no repongas a ciegas fuera de la PCR${S}.</p>`}
  ]
 },

 "patologias|Hiponatremia": {
  upd:"21/11/2026",
  src:"TMU, cap. 5.3 (hiponatremia: seudohiponatremia, déficit de sodio, salino hipertónico al 3 %, velocidad de corrección, figura 5.3-1) · Notas del SUC (lleva salino hipertónico al 3 %).",
  blocks:[
   {h:"Valorar", b:`<p>Na &lt; 136 mEq/L; moderada-grave &lt; 130. La clínica depende de la velocidad de instauración: náuseas, cefalea, confusión, convulsiones, coma (edema cerebral). Causas: diuréticos, ISRS, potomanía, SIADH, vómitos, insuficiencia cardiaca, cirrosis, éxtasis, maratón${S}.</p>
<p>Descarta la seudohiponatremia y la hiperglucemia (${LK("calc-sodio-corregido-por-glucemia","sodio corregido")}, ${LK("calc-osmolaridad","osmolaridad")}).</p>`},
   {h:"Tratar", f:() => `${PEDM()}<ol>
<li><b>Sintomática grave</b> (convulsiones, coma, vómitos con confusión): <b>salino hipertónico al 3 %</b> (lo lleva el SUC; 0,5 mEq/mL).
 <ul><li>Bolo de <span class="v">150 mL</span> en 20 min, repetible hasta 2 veces controlando la clínica${S}.</li>
 <li>El TMU lo da en perfusión, subiendo el Na 1 mEq/L/h hasta que ceden los síntomas o el Na llega a 120.</li></ul></li>
<li><span class="w">No subas más de 8-10 mEq/L en 24 h ni 18 en 48 h</span>, sobre todo si es crónica (desmielinización osmótica). Si sube más de 4-6 mEq/L/h, para el hipertónico.</li>
<li>Asintomática o leve: no hay que corregir en la calle${S}. Restricción hídrica o SSF según la volemia, en el hospital.</li>
<li>Déficit de Na (mEq) = (Na deseado − Na medido) × 0,6 × peso. A este peso, por cada 1 mEq/L: <span class="v">${out(0.6*KG)} mEq</span> (${out(0.6*KG/0.5)} mL de hipertónico al 3 %).</li></ol>`},
   {h:"Monitorizar", b:`<p>Conciencia, convulsiones, diuresis (una poliuria brusca anuncia la sobrecorrección${S}).</p>`},
   {h:"Notas", b:`<p>La pauta en bolo de 150 mL no está en el TMU, que usa la perfusión (asterisco). Agua corporal: 0,6 × peso (0,5 en mujeres).</p>`}
  ]
 },

 "patologias|Hipernatremia": {
  upd:"21/11/2026",
  src:"TMU, cap. 5.3 (hipernatremia: déficit de agua, salino hiposódico, velocidad de corrección) · Calculadora de déficit de agua libre de esta app.",
  blocks:[
   {h:"Valorar", b:`<p>Na &gt; 145 mEq/L; moderada-grave &gt; 150. Ancianos dependientes, deshidratación, diabetes insípida. Irritabilidad, confusión, convulsiones, coma.</p>`},
   {h:"Tratar", b:`<ol>
<li>Si hay hipovolemia o shock, primero SSF para restaurar la volemia${S}.</li>
<li>Después, agua libre: salino hiposódico al 0,45 %, en el hospital. ${LK("calc-deficit-de-agua-libre","Déficit de agua libre")} = 0,6 × peso × (1 − 140/Na).</li>
<li><b>Velocidad</b>: aguda (&lt; 48 h), 1 mEq/L/h; crónica o desconocida, no más de 0,5 mEq/L/h ni 10 mEq/L/día. La mitad del déficit en 24 h y el resto en 48 h.</li></ol>`},
   {h:"Monitorizar", b:`<p>Conciencia, diuresis, signos de sobrecarga.</p>`},
   {h:"Notas", b:`<p>Corregir deprisa una hipernatremia crónica produce edema cerebral.</p>`}
  ]
 },

 "patologias|Hipercalcemia": {
  upd:"21/11/2026",
  src:"TMU, cap. 5.1 (hipercalcemia: fluidoterapia, furosemida, bisfosfonatos, calcitonina, corticoides, hemodiálisis).",
  blocks:[
   {h:"Valorar", b:`<p>Ca &gt; 10,6 mg/dL; grave &gt; 13,5 (${LK("calc-calcio-corregido-por-albumina","calcio corregido")}). Neoplasias o hiperparatiroidismo en más del 90 %. Cansancio, poliuria, deshidratación, estreñimiento, dolor abdominal, confusión, coma. ECG${S}: QT corto, bradicardia, bloqueos.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>SSF</b> 1.000-2.000 mL a 500 mL/h; después 150-300 mL/h para una diuresis de 100-150 mL/h. Prudencia en ancianos, cardiópatas o renales.</li>
<li><span class="w">Furosemida solo si hay sobrecarga.</span></li>
<li>Hospital: zoledronato 4 mg o pamidronato 90 mg, calcitonina, corticoides (mieloma, linfoma, sarcoidosis, vitamina D), hemodiálisis.</li></ol>`},
   {h:"Monitorizar", b:`<p>Conciencia, diuresis, sobrecarga, ECG.</p>`},
   {h:"Notas", b:`<p>Los bisfosfonatos tardan 24-48 h en actuar.</p>`}
  ]
 },

 "patologias|Hipocalcemia": {
  upd:"21/11/2026",
  src:"TMU, cap. 5.1 (hipocalcemia: gluconato cálcico en bolo y perfusión, magnesio) · ERC 2025 Special Circumstances, tabla de fármacos en la PCR (cloruro cálcico 10 mL en hipocalcemia) · Tu hoja de fármacos (calcio).",
  blocks:[
   {h:"Valorar", b:`<p>Ca &lt; 8,5 mg/dL; grave &lt; 7,5 (${LK("calc-calcio-corregido-por-albumina","calcio corregido")}). Parestesias peribucales y distales, tetania, espasmo carpopedal (Trousseau, Chvostek)${S}, laringoespasmo, convulsiones, QT largo, arritmias, hipotensión. Causas: tiroidectomía o paratiroidectomía, hipomagnesemia, pancreatitis, rabdomiólisis, transfusión masiva, alcalosis (hiperventilación).</p>`},
   {h:"Tratar", f:() => `${PEDM()}<ol>
<li><b>Cloruro cálcico 10 %</b> (1 ampolla en la USVA): <span class="v">5-10 mL</span> IV en 10 min por vena gruesa${S}; repetible. En la PCR, 10 mL en bolo (ERC).</li>
<li><b>Gluconato cálcico 10 %</b> (TMU; 1 ampolla en la USVA, 90 mg de calcio elemento) <span class="v">10-20 mL</span> en 50 mL de SSF en 5 min; repetible.</li>
<li>Perfusión de mantenimiento (TMU, hospitalaria): 5 amp de gluconato en 450 mL de SSF (1 mg de calcio/mL), 1-2 mg/kg/h → <span class="mx">${rngO(KG, 2*KG)} mL/h</span> durante 4-6 h.</li>
<li><b>Magnesio</b> si coexiste hipomagnesemia (${LK("pat-hipomagnesemia","Hipomagnesemia")}).</li>
<li><span class="w">Precaución con la digoxina</span> (el calcio aumenta su toxicidad). En la rabdomiólisis, solo si hay tetania o hiperpotasemia grave.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo (QT), clínica de tetania, vía (el calcio irrita).</p>`},
   {h:"Notas", b:`<p>Si hay hiperventilación, la tetania es por alcalosis: trata la causa${S}. Equivalencia aproximada: 10 mL de cloruro cálcico 10 % ≈ 30 mL de gluconato cálcico 10 %${S}.</p>`}
  ]
 },

 "patologias|Hipomagnesemia": {
  upd:"21/11/2026",
  src:"TMU, cap. 5.1 (aporte de magnesio en la hipomagnesemia grave: bolo y perfusión) · TMU, cap. 1.10 (torsade de pointes: sulfato de magnesio 2-3 g en 30 min) · Tu hoja de fármacos (sulfato de magnesio 1,5 g/10 mL).",
  blocks:[
   {h:"Valorar", b:`<p>Grave: Mg &lt; 1,2 mg/dL; muy grave &lt; 0,9. Suele acompañar a la hipocalcemia y la hipopotasemia (que no se corrigen sin magnesio). Alcoholismo, diuréticos, IBP, diarrea, malnutrición. Temblor, tetania, convulsiones, arritmias, torsade de pointes.</p>`},
   {h:"Tratar", f:() => `${PEDM()}<ol>
<li><b>Sulfato de magnesio 15 %</b> (1,5 g/10 mL = 12 mEq): <span class="v">10 mL</span> en 50 mL de SSF en 10-15 min.</li>
<li>Perfusión: 1 mEq/kg en 12-24 h (<span class="v">${out(KG)} mEq</span>): 60 mL de MgSO4 al 15 % en 450 mL de SSF a 21-42 mL/h.</li>
<li>Torsade de pointes: 2-3 g IV según el TMU: 2 amp (3 g, 20 mL) en 50 mL de SG 5 % en 30 min (${LK("pat-taquiarritmias","Taquiarritmias")}).</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG, reflejos osteotendinosos y FR (toxicidad por magnesio: hiporreflexia, depresión respiratoria)${S}, TA.</p>`},
   {h:"Notas", b:`<p>Después, el TMU baja la perfusión a 0,5 mEq/kg/día durante 48-72 h. Torsade de pointes: tu hoja pauta 2 g (13 mL) en 100 mL en 10-20 min; el TMU, 2-3 g en 30 min.</p>`}
  ]
 },

 "patologias|Crisis suprarrenal": {
  upd:"21/11/2026",
  src:"TMU, cap. 6.6 (insuficiencia suprarrenal aguda: desencadenantes, fluidoterapia, hidrocortisona, complicaciones; tabla 6.6-1 de dosis de estrés) · Tu hoja de fármacos (hidrocortisona).",
  blocks:[
   {h:"Valorar", b:`<p>Shock que no responde a fluidos ni a vasopresores, vómitos, dolor abdominal, debilidad, confusión. Hiponatremia, hiperpotasemia, hipoglucemia.</p>
<ul><li><b>Sospéchala</b> en: corticoides crónicos o suspendidos, Addison conocido, situación de estrés (gastroenteritis, sepsis, cirugía, trauma) sin subir la dosis, hemorragia suprarrenal (sepsis, anticoagulación, trauma), Sheehan, apoplejía hipofisaria, inmunoterapia oncológica, inicio de tiroxina.</li>
<li>Busca su tarjeta o informe de insuficiencia suprarrenal${S}.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li><b>Hidrocortisona</b> <span class="v">100 mg</span> IV (o IM) <b>en cuanto la sospeches</b>, sin esperar a la analítica${S}. Después, 50 mg cada 6 h. Alternativas: dexametasona 4 mg o metilprednisolona 40 mg IV.</li>
<li><b>Fluidos</b>: SSF 1.000 mL en la primera hora y 500 mL en la segunda (total de 2-3 L). Añade SG 5 % para prevenir la hipoglucemia.</li>
<li>Glucemia: si está baja, glucosa al 50 % (${LK("pat-hipoglucemia","Hipoglucemia")}).</li>
<li>Hipotensión refractaria: noradrenalina.</li>
<li>La hiperpotasemia se trata solo si es &gt; 6 mEq/L o hay cambios en el ECG.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, glucemia, conciencia, ECG (potasio).</p>`},
   {h:"Notas", b:`<p>Dosis de estrés en el insuficiente suprarrenal crónico: sepsis o shock, 50-100 mg de hidrocortisona cada 6-8 h (TMU, tabla 6.6-1).</p>`}
  ]
 },

 "patologias|Crisis tirotóxica": {
  upd:"21/11/2026",
  src:"TMU, cap. 6.3 (crisis tirotóxica: betabloqueo, inhibición de la conversión periférica, complicaciones: hipertermia, insuficiencia cardiaca, arritmias).",
  blocks:[
   {h:"Valorar", b:`<p>Hipertiroidismo conocido o bocio, con fiebre, taquicardia desproporcionada o FA rápida, insuficiencia cardiaca, agitación, delirium o coma, vómitos y diarrea, ictericia. Desencadenantes: infección, cirugía, contraste yodado, amiodarona, abandono del tratamiento, parto${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>O2, monitor, vía. SSF para la deshidratación.</li>
<li><b>Betabloqueo</b>: propranolol 40-80 mg cada 4 h VO o 2 mg IV cada 4 h; casos graves, esmolol en perfusión (50-100 µg/kg/min). Con lo que lleva la 4390, metoprolol 2,5-5 mg IV, titulando${S}. Cuidado en la insuficiencia cardiaca descompensada.</li>
<li><b>Hidrocortisona</b> <span class="v">100 mg</span> IV (cada 8 h): bloquea la conversión periférica de T4 a T3.</li>
<li><b>Fiebre</b>: medios físicos y paracetamol <span class="v">1 g</span>. <span class="w">Sin salicilatos</span> (desplazan las hormonas de su proteína transportadora${S}).</li>
<li>Ansiolítico: diazepam.</li>
<li>FA o insuficiencia cardiaca: ${LK("pat-fibrilacion-auricular","FA")}, ${LK("pat-insuficiencia-cardiaca-aguda-y-eap","ICA")}.</li>
<li>Tionamidas, yodo, litio, colestiramina: en el hospital.</li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura, FC y ritmo, TA, conciencia, signos de insuficiencia cardiaca.</p>`},
   {h:"Notas", b:`<p>El TMU no recoge el metoprolol para la crisis tirotóxica (asterisco). La USVA lleva propranolol oral (pastillero de la mochila circulatoria); el esmolol no está en el ampulario.</p>`}
  ]
 },

 "patologias|Coma mixedematoso": {
  upd:"21/11/2026",
  src:"TMU, cap. 6.2 (coma mixedematoso: precipitantes, oxigenoterapia, VMNI, levotiroxina IV).",
  blocks:[
   {h:"Valorar", b:`<p>Hipotiroidismo grave (conocido o no; litio, amiodarona) desencadenado por frío, fármacos sedantes, infección, cirugía, trauma o abandono del tratamiento. Hipotermia, bradicardia, hipotensión, hipoventilación con hipercapnia, hiponatremia, hipoglucemia, edema facial, derrame pericárdico, coma.</p>`},
   {h:"Tratar", b:`<ol>
<li>Cabecero a 30°, O2 para SpO2 &gt; 90 %. VMNI si hay fallo respiratorio hipercápnico; IOT si no basta.</li>
<li>Glucemia; corrige la hipoglucemia.</li>
<li>Recalentamiento pasivo y lento (mantas)${S}; el recalentamiento activo puede provocar vasodilatación e hipotensión${S}.</li>
<li>Fluidos con prudencia; hipotensión refractaria: vasopresor.</li>
<li><b>Hidrocortisona</b> <span class="v">100 mg</span> IV antes de la tiroxina${S} (puede coexistir una insuficiencia suprarrenal).</li>
<li>Levotiroxina 200-400 µg IV (hospitalaria; no esperar a la analítica).</li>
<li><span class="w">Evita los sedantes y los opiáceos.</span></li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura (termómetro de baja lectura), conciencia, FR, EtCO2, TA, FC, glucemia, natremia.</p>`},
   {h:"Notas", b:`<p>La pauta de hidrocortisona previa y el recalentamiento pasivo son práctica clínica (asterisco).</p>`}
  ]
 },

 "patologias|Rabdomiólisis": {
  upd:"21/11/2026",
  src:"TMU, cap. 5.7 (rabdomiólisis: fluidoterapia, objetivo de diuresis, no bicarbonato ni manitol, calcio solo en hiperpotasemia grave o tetania, fracaso renal).",
  blocks:[
   {h:"Valorar", b:`<p>Mialgias, debilidad, orina oscura (color coca-cola). Causas: aplastamiento, inmovilización prolongada en el suelo, ejercicio extenuante, golpe de calor, convulsiones, tóxicos (cocaína, anfetaminas, alcohol), estatinas, electrocución, síndromes neuroléptico maligno y serotoninérgico. Riesgo de hiperpotasemia y fracaso renal.</p>`},
   {h:"Tratar", f:() => `${PEDM()}<ol>
<li><b>SSF a 500 mL/h</b> si la hemodinámica lo permite; objetivo de diuresis de 200-300 mL/h (unos 3 mL/kg/h → <span class="v">${out(3*KG)} mL/h</span>). Pueden hacer falta hasta 10 L en 24 h.</li>
<li><span class="w">Sin bicarbonato, manitol ni diuréticos de rutina.</span></li>
<li>ECG: busca hiperpotasemia (${LK("pat-hiperpotasemia","Hiperpotasemia")}).</li>
<li><span class="w">No des calcio por la hipocalcemia</span> salvo hiperpotasemia grave o tetania: aumenta el daño muscular.</li>
<li>Evita los nefrotóxicos (AINE, contrastes).</li>
<li>Trata la causa: ${LK("pat-sindrome-de-aplastamiento","aplastamiento")}, ${LK("pat-golpe-de-calor","golpe de calor")}, ${LK("pat-sindrome-compartimental","síndrome compartimental")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo, diuresis y color de la orina, signos de sobrecarga.</p>`},
   {h:"Notas", b:`<p>El TMU mantiene los fluidos hasta CPK &lt; 5.000 UI/L o que cese la mioglobinuria. Diuresis &lt; 20 mL/h a las 4-6 h: fracaso renal.</p>`}
  ]
 },

 "patologias|Equilibrio ácido-base": {
  upd:"21/11/2026",
  src:"TMU, cap. 5.3 (osmolalidad) y caps. 5.2 y 6.1 (bicarbonato en hiperpotasemia y cetoacidosis) · Calculadoras de anión GAP y osmolaridad de esta app. Sistemática de interpretación: práctica clínica (asterisco).",
  blocks:[
   {h:"Valorar", b:`<p><b>Sistemática</b>${S}:</p>
<ol><li><b>pH</b>: &lt; 7,35, acidemia; &gt; 7,45, alcalemia.</li>
<li><b>Primario</b>: pCO2 (respiratorio) o HCO3 (metabólico) en el mismo sentido que el pH.</li>
<li><b>Compensación</b>. Acidosis metabólica (Winter): pCO2 esperada = 1,5 × HCO3 + 8 (± 2). Si la pCO2 es mayor, hay además acidosis respiratoria (agotamiento).</li>
<li><b>Anión GAP</b> = Na − (Cl + HCO3); normal en torno a 12: ${LK("calc-anion-gap","Anión GAP")}.
 <ul><li>GAP alto: cetoacidosis, láctica (shock, sepsis, convulsiones, metformina, cianuro, CO), insuficiencia renal, tóxicos (metanol, etilenglicol, salicilatos).</li>
 <li>GAP normal: diarrea, suero salino en exceso, acidosis tubular.</li></ul></li>
<li><b>Hiato osmolar</b> (${LK("calc-osmolaridad","osmolaridad")} medida menos la calculada &gt; 10): sospecha alcoholes tóxicos.</li></ol>
<p><b>Gasometría venosa</b> en la calle${S}: el pH y el HCO3 se parecen a los arteriales; la pCO2 venosa normal descarta la hipercapnia.</p>`},
   {h:"Tratar", b:`<ol>
<li>Trata la causa: perfusión (${LK("pat-shock-abordaje-inicial","Shock")}), ventilación (${LK("pat-insuficiencia-respiratoria-aguda","IRA")}), ${LK("pat-cetoacidosis-diabetica","cetoacidosis")}, tóxicos (${LK("pat-intoxicado-abordaje-general","Intoxicado")}).</li>
<li><b>Bicarbonato</b> solo en situaciones concretas: hiperpotasemia con pH &lt; 7,20, tricíclicos con QRS ancho, algunos tóxicos. No de rutina en la acidosis láctica ni en la cetoacidosis${S}.</li>
<li>Paciente ventilado con acidosis metabólica grave: no le quites la compensación respiratoria; mantén una FR alta${S}.</li></ol>`},
   {h:"Notas", b:`<p>La sistemática de interpretación no aparece como tal en el TMU (asterisco). La gasometría es hospitalaria en la mayoría de los recursos.</p>`}
  ]
 }

});

/* ---------- LOTE 8a · Urgencias pediátricas y Pediatría por peso (21/11/2026) ---------- */
// Dosis pediátrica por kilo con tope: "lo-hi u/kg → X u (máx) = Y mL de pres"
const PD = (lo, hi, u, cap, conc, pres) => {
  let a = lo*KG, b = (hi == null ? undefined : hi*KG), hit = false;
  if (cap != null){ if (a > cap){ a = cap; hit = true; } if (b !== undefined && b > cap){ b = cap; hit = true; } }
  let s = rngO(lo, hi == null ? undefined : hi) + " " + u + "/kg → <span class=\"v\">" + rngO(a, b) + " " + u + "</span>";
  if (cap != null) s += ' <span class="mx' + (hit ? " hit" : "") + '">(máx ' + out(cap) + " " + u + ")</span>";
  if (conc) s += " = <span class=\"v\">" + rngO(a/conc, b === undefined ? undefined : b/conc) + " mL</span>" + (pres ? " de " + pres : "");
  return s;
};
const ADU = () => KG >= 40 ? '<p class="mx">Con 40 kg o más, o en la pubertad: peso real y dosis de adulto con sus máximos (cinta).</p>' : "";
const CINTA = "Cinta pediátrica (tu cinta: ERC 2025 y SEUP 4.ª ed.)";
// Bandas de la cinta según el peso seleccionado
const PB = () => {
  const B = [[4,"RN a término","3","3,5",null],[7,"1-6 meses","3-3,5","3,5-4",null],[11,"6-12 meses","3,5","4",null],[14,"2 años","4","4,5",13],[17,"3-4 años","4,5","5",14],[22,"5-6 años","5","5,5",15],[27,"8 años","5,5","6",16],[34,"10 años","6","6,5",17],[45,"12 años","6,5","7",18],[1e9,"14 años o más","7","7,5",19]];
  return B.find(b => KG <= b[0]);
};
const PCV = () => { // constantes PLS (tabla 2) por la columna de edad más próxima al peso
  const C = [[5,"1 mes","25-60","110-180",50,55,75],[11,"1 año","20-50","100-170",70,75,95],[15,"2 años","18-40","90-160",73,77,98],[22,"5 años","17-30","70-140",75,80,100],[40,"10 años","14-25","60-120",80,85,110],[1e9,"18 años","12-20","60-100",90,105,120]];
  return C.find(c => KG <= c[0]);
};
const MLsz = () => KG < 5 ? "1" : KG < 10 ? "1,5" : KG < 20 ? "2" : KG < 30 ? "2,5" : KG <= 50 ? "3" : "4";

Object.assign(CHAPTERS, {

 "pediatria|Triángulo de evaluación pediátrica": {
  upd:"21/11/2026",
  src:CINTA + ", bloque «Triángulo de evaluación pediátrica» · ERC 2025 PLS, «Prevention of cardiac arrest» (herramienta BBB y triángulo de evaluación pediátrica).",
  blocks:[
   {h:"Valorar", b:`<p>Impresión general en 30-60 s, desde la puerta y sin tocar al niño${S}.</p>
<table><tr><th>Lado</th><th>Qué miras</th></tr>
<tr><td><b>A</b> · Apariencia</td><td>Tono, interacción, consolabilidad, mirada, llanto o lenguaje</td></tr>
<tr><td><b>R</b> · Respiración</td><td>Ruidos, postura, tiraje, aleteo, cabeceo</td></tr>
<tr><td><b>C</b> · Circulación</td><td>Palidez, piel moteada, cianosis</td></tr></table>`},
   {h:"Tratar", b:`<table><tr><th>Alterado</th><th>Situación</th></tr>
<tr><td>A</td><td>Disfunción del SNC</td></tr>
<tr><td>R</td><td>Dificultad respiratoria</td></tr>
<tr><td>A + R</td><td>Fallo respiratorio</td></tr>
<tr><td>C</td><td>Shock compensado</td></tr>
<tr><td>A + C</td><td>Shock descompensado</td></tr>
<tr><td>A + R + C</td><td>Fallo cardiorrespiratorio</td></tr></table>
<ol><li>Cualquier lado alterado: inestable. Pasa al ${LK("ped-abcde-pediatrico","ABCDE")} y actúa en cuanto encuentres el problema.</li>
<li>Los tres alterados: prepara RCP (${LK("ped-rcp-pediatrica","RCP pediátrica")}).</li></ol>`},
   {h:"Monitorizar", b:`<p>Repite el triángulo tras cada intervención y ante cualquier duda.</p>`},
   {h:"Notas", b:`<p>El triángulo no diagnostica: decide la prioridad. El ERC propone también la herramienta BBB (comportamiento, respiración y color de la piel) para cuidadores y primeros intervinientes.</p>`}
  ]
 },

 "pediatria|ABCDE pediátrico": {
  upd:"21/11/2026",
  src:"ERC 2025 PLS, «Recognition of the critically ill or injured child» y «Principles of the management», tablas 2 y 3 · " + CINTA + ".",
  blocks:[
   {h:"Valorar", f:() => { const c = PCV(); return `<p>Constantes de referencia para ${c[1]} (columna más próxima a ${out(KG)} kg; ERC, tabla 2): FR ${c[2]} · FC ${c[3]} · PAS p5 ${c[4]}, p10 ${c[5]}, p50 ${c[6]} mmHg.</p>
<table><tr><th></th><th>Compensado</th><th>Descompensado (riesgo de PCR)</th></tr>
<tr><td><b>Respiratorio</b></td><td>Taquipnea, más trabajo respiratorio, sibilancias, SpO2 90-93 %, agitación</td><td>Bradipnea o respiración irregular, menos esfuerzo, quejido, tórax silente, SpO2 &lt; 90 %, hipercapnia, bajo nivel de conciencia</td></tr>
<tr><td><b>Circulatorio</b></td><td>Taquicardia, mala perfusión periférica, pulsos periféricos débiles, TA normal, agitación</td><td>Bradicardia, pulsos centrales débiles, hipotensión, bajo nivel de conciencia</td></tr></table>
<p>Ningún signo aislado basta: usa varios y su tendencia.</p>`; }},
   {h:"Tratar", f:() => `<ol>
<li><b>A</b>: comprueba la permeabilidad. Deja al niño consciente en la postura que elija. Maniobra frente-mentón o tracción mandibular, aspiración suave, cánula oro o nasofaríngea si está obnubilado. Dispositivo supraglótico (nº ${MLsz()} a este peso) o IOT solo si eres competente (${LK("ped-secuencia-rapida-de-intubacion-pediatrica","SRI pediátrica")}).</li>
<li><b>B</b>: O2 al 100 % en todo fallo respiratorio, circulatorio o neurológico; en cuanto haya SpO2, titula a <b>94-98 %</b>. VNI si no basta (la USVA no tiene alto flujo nasal). Ventilación con bolsa y mascarilla a dos manos, con la FR mínima para la edad: 25 (lactante), 20 (&gt; 1 año), 15 (&gt; 8 años), 10 (&gt; 12 años). Capnografía con toda vía aérea avanzada.</li>
<li><b>C</b>: monitor, PANI. Vía IV: máximo 5 min o 2 intentos; si no, IO (con ketamina IN si está consciente). Bolos de cristaloide balanceado de 10 mL/kg → <span class="v">${out(10*KG)} mL</span>, reevaluando tras cada uno (${LK("ped-shock-pediatrico","Shock pediátrico")}).</li>
<li><b>D</b>: AVPU o Glasgow pediátrico, pupilas, postura, focalidad. <b>Glucemia siempre</b> (${LK("ped-hipoglucemia-pediatrica","Hipoglucemia pediátrica")}). Convulsión: ${LK("ped-convulsiones-pediatricas","Convulsiones")}.</li>
<li><b>E</b>: temperatura; desnuda y busca exantema, petequias, lesiones y signos de maltrato. Evita la hipotermia.</li>
<li>Historia AMPLE. Peso: el de la familia, la cinta o la fórmula 2 × (edad + 4) (${LK("pp-tabla-por-peso-o-edad","Tabla por peso")}).</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>SpO2 continua, ECG, PANI, EtCO2 con vía aérea avanzada, glucemia, temperatura. Reevalúa tras cada intervención.</p>`},
   {h:"Notas", b:`<p>Paciente ventilado que empeora de golpe: DOPES (desplazamiento, obstrucción, neumotórax, equipo, estómago o sedación). La SpO2 es menos fiable con piel oscura o mala perfusión.</p>`}
  ]
 },

 "pediatria|RCP pediátrica": {
  upd:"21/11/2026",
  src:"ERC 2025 PLS, «Paediatric advanced life support», «Defibrillation during PALS», tabla 4 (causas reversibles) y «Special circumstances» (hiperpotasemia, hipopotasemia, hipotermia) · " + CINTA + ", bloques «Soporte vital avanzado» y «Reanimación · dosis por peso».",
  blocks:[
   {h:"Valorar", b:`<p>No responde y no respira con normalidad. Empieza también compresiones si la FC es &lt; 60 lpm con mala perfusión pese a oxigenar y ventilar bien, aunque tenga pulso.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>5 insuflaciones</b> → RCP <b>15:2</b>. Compresiones 100-120/min, un tercio del diámetro AP (lactante ≈ 4 cm, niño ≈ 5 cm, nunca más de 6). Lactante: dos pulgares abrazando el tórax.</li>
<li>Parches: anteroposteriores si pesa &lt; 25 kg; anterolaterales o anteroposteriores si pesa más.</li>
<li><b>No desfibrilable</b> (asistolia, AESP, bradicardia con mala perfusión): adrenalina 0,01 mg/kg (máx 1 mg) lo antes posible y cada 4 min → ${PD(0.01, null, "mg", 1, 0.1, "adrenalina 1:10.000 (1 mg + 9 mL de SSF)")}.</li>
<li><b>Desfibrilable</b> (FV, TVSP): descarga de 4 J/kg → <span class="v">${out(Math.min(4*KG, 200))} J</span> (sin superar la dosis de adulto, 120-200 J) y 2 min de RCP.
 <ul><li>Tras la 3.ª: adrenalina 0,01 mg/kg + amiodarona ${PD(5, null, "mg", 300, 50, "amiodarona 50 mg/mL")}. Alternativa: lidocaína 1 mg/kg → ${out(KG)} mg.</li>
 <li>Tras la 5.ª: amiodarona ${PD(5, null, "mg", 150, 50, "amiodarona 50 mg/mL")}.</li>
 <li>Refractaria (más de 5 descargas): sube de forma escalonada hasta 8 J/kg → <span class="v">${out(Math.min(8*KG, 360))} J</span> (máx 360 J).</li>
 <li>Presenciada y monitorizada: hasta 3 descargas seguidas (cinta).</li></ul></li>
<li><b>Vía aérea</b>: bolsa y mascarilla con O2 al 100 %. Con TET o supraglótico: compresiones continuas y ventilación a la FR mínima para la edad (25 lactante, 20 &gt; 1 año, 15 &gt; 8 años, 10 &gt; 12 años). Si la ventilación no es eficaz, vuelve a 15:2.</li>
<li><b>4H y 4T</b>: hipoxia, hipovolemia (bolos de 10 mL/kg → ${out(10*KG)} mL), hipo o hiperpotasemia, hipotermia; neumotórax a tensión, taponamiento, tóxicos, trombosis.
 <ul><li>Hiperpotasemia: insulina rápida 0,1 UI/kg (máx 10) → <span class="v">${out(Math.min(0.1*KG, 10))} UI</span> con SG 10 % 5 mL/kg (máx 250) → <span class="v">${out(Math.min(5*KG, 250))} mL</span> en bolo. <span class="w">En la PCR pediátrica, sin calcio ni bicarbonato.</span></li>
 <li>Hipopotasemia grave: potasio 1 mmol/kg (máx 30) → <span class="v">${out(Math.min(KG, 30))} mmol</span> a 2 mmol/min durante 10 min y el resto en 5-10 min.</li>
 <li>Hipotermia &lt; 30 °C: una sola dosis de adrenalina y máximo 3 descargas.</li></ul></li>
<li>FV refractaria o causa reversible: valora la ECPR.</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>Calidad de las compresiones, EtCO2 con vía aérea avanzada, ritmo cada 2 min (pausa &lt; 5 s). Con arteria: diastólica ≥ 25 mmHg en lactantes y ≥ 30 mmHg en niños. Tras la RCE: SpO2 94-98 %.</p>`},
   {h:"Notas", b:`<p><b>Discrepancia</b>: en el adulto, el ERC (circunstancias especiales) da calcio y bicarbonato en la PCR por hiperpotasemia; en el niño, el PLS 2025 lo desaconseja. Fuera de la PCR, la cinta reserva el calcio para hipocalcemia, hiperpotasemia con cambios en el ECG o antagonistas del calcio. Adrenalina 1:10.000: 1 mg + 9 mL de SSF.</p>`}
  ]
 },

 "pediatria|RCP neonatal": {
  upd:"21/11/2026",
  src:"ERC 2025 NLS: tabla 2 (respiración y FC), tabla 3 (insuflaciones, PIP, PEEP y O2), tabla 4 (SpO2 objetivo), tabla 7 (TET), «Circulation», «Medication» y «Low resource or remote settings».",
  blocks:[
   {h:"Valorar", f:() => `${KG > 6 ? '<p class="mx">Con este peso no parece un recién nacido: usa la ' + LK("ped-rcp-pediatrica","RCP pediátrica") + ".</p>" : ""}
<table><tr><th></th><th>Satisfactoria</th><th>Inadecuada</th><th>Emergencia</th></tr>
<tr><td><b>Respiración</b></td><td>Regular</td><td>Lenta, en boqueadas o con quejido</td><td>Ausente</td></tr>
<tr><td><b>FC</b></td><td>&gt; 100</td><td>60-100</td><td>&lt; 60 o ausente</td></tr></table>
<p>Tono: un RN muy hipotónico suele necesitar ventilación. No uses el color para valorar la oxigenación.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Calor</b>: seca, quita las toallas mojadas, gorro y toallas secas. Menor de 32 semanas: bolsa de plástico sin secar el cuerpo, gorro y fuente de calor (${LK("neo-termorregulacion","Termorregulación")}).</li>
<li><b>Cordón</b>: si no necesita ayuda, pinza tras al menos 60 s. Si necesita reanimación, pinza antes de 30 s.</li>
<li>Estimula (secar, frotar plantas o espalda) y valora respiración, FC (fonendo y luego pulsioxímetro en la mano derecha ± ECG) y tono.</li>
<li><b>Vía aérea</b>: cabeza neutra, tracción mandibular, mejor a dos manos. <span class="w">No aspires de rutina, tampoco el meconio</span>; solo bajo visión directa si hay obstrucción.</li>
<li><b>Si no respira o la FC es &lt; 100</b>: 5 insuflaciones de hasta 2-3 s.
 <ul><li>≥ 32 semanas: 30 cmH2O, PEEP 6, O2 21 %.</li><li>&lt; 32 semanas: 25 cmH2O, PEEP 6, O2 30 %.</li></ul></li>
<li>Comprueba la FC. Si sube: ventila a 30/min (inspiración ≈ 1 s) hasta que respire bien y la FC pase de 100. Si no sube y el tórax no se mueve: pide ayuda, revisa el equipo, reabre la vía aérea, sube la presión y repite. Supraglótico si la mascarilla no funciona.</li>
<li><b>FC &lt; 60 tras 30 s de ventilación eficaz</b>: compresiones 3:1 (90 compresiones y 30 ventilaciones por minuto), dos pulgares abrazando el tórax, un tercio del diámetro AP. O2 al 100 %. Asegura la vía aérea (TET o supraglótico). Reevalúa cada 30 s. Si la FC sube pero sigue &lt; 60, puedes dar 30 s más de ventilación.</li>
<li><b>Fármacos</b> (FC &lt; 60 pese a 30 s de compresiones y ventilación eficaz), por vena umbilical o IO:
 <ul><li>Adrenalina 10-30 µg/kg → <span class="v">${rngO(0.01*KG, 0.03*KG)} mg = ${rngO(0.1*KG, 0.3*KG)} mL</span> de 1:10.000, cada 4 min. Intratraqueal, si aún no hay vía: 100 µg/kg = <span class="v">${out(KG)} mL</span> de 1:10.000; en cuanto haya vía, dosis IV.</li>
 <li>Glucosa si está baja: 2 mL/kg de SG 10 % → <span class="v">${out(2*KG)} mL</span>.</li>
 <li>Volumen si sospechas pérdida de sangre o no responde: 10 mL/kg de SSF o sangre O Rh negativo → <span class="v">${out(10*KG)} mL</span>.</li></ul></li></ol>`},
   {h:"Monitorizar", b:`<p>FC cada 30 s, SpO2 preductal (mano derecha) y temperatura (36,5-37,5 °C). SpO2 objetivo:</p>
<table><tr><th>Minuto</th><th>SpO2</th></tr><tr><td>3</td><td>70-75 %</td></tr><tr><td>5</td><td>80-85 %</td></tr><tr><td>10</td><td>85-95 %</td></tr></table>
<p>Revisa el O2 cada 30 s y bájalo si pasa de 95 %.</p>`},
   {h:"Traslado", b:`<p>Parto fuera del hospital: el riesgo principal es la hipotermia. Mide la temperatura a menudo y, si está comprometido, es prematuro o pequeño, trasládalo en incubadora precalentada (${LK("neo-incubadora-de-transporte","Incubadora de transporte")}).</p>`},
   {h:"Notas", b:`<p>Novedades del ERC 2025: <span class="w">bicarbonato y naloxona retirados</span> de la reanimación neonatal; adrenalina cada 4 min. TET orientativo: 3 kg → 3-3,5 a 9,5 cm por boca (tabla 7 del NLS). Si la FC sigue ausente más de 20 min tras todas las medidas y descartadas las causas reversibles, valora parar.</p>`}
  ]
 },

 "pediatria|Shock pediátrico": {
  upd:"21/11/2026",
  src:"ERC 2025 PLS, «Circulation», shock cardiogénico, hemorrágico y séptico · " + CINTA + ", bloques «Shock» y «Vasoactivos · regla del 0,3».",
  blocks:[
   {h:"Valorar", b:`<p>Taquicardia, relleno capilar lento, piel fría o moteada, pulsos periféricos débiles, oliguria, alteración de la conciencia. <b>La hipotensión es tardía</b>: indica shock descompensado. Tipos: hipovolémico, distributivo (sepsis, anafilaxia), cardiogénico, obstructivo. La ecografía ayuda a distinguirlos.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>O2 al 100 %, monitor. Vía IV en 5 min o 2 intentos; si no, IO.</li>
<li><b>Bolo de 10 mL/kg</b> de cristaloide balanceado (Plasmalyte o Ringer; SSF si no hay) en 5-10 min → <span class="v">${out(10*KG)} mL</span>. Reevalúa tras cada bolo; pueden hacer falta 40-60 mL/kg en la primera hora (<span class="v">${rngO(40*KG, 60*KG)} mL</span>).</li>
<li><span class="w">Para</span> si aparecen hepatomegalia, crepitantes, ingurgitación o más trabajo respiratorio.</li>
<li>Cardiogénico: bolos más prudentes, de 5 mL/kg → ${out(5*KG)} mL. Inotrópico y ventilación precoces; para intubar, ketamina y no propofol.</li>
<li><b>Vasoactivos</b> tras 30-40 mL/kg sin respuesta, por vía periférica al principio. Noradrenalina como vasopresor y adrenalina como inotrópico de primera línea; milrinona como inodilatador.
 <ul><li>Regla del 0,3: adrenalina o noradrenalina, peso × 0,3 = <span class="v">${out(0.3*KG)} mg</span> diluidos hasta 50 mL (SG 5 % o SSF) → 1 mL/h = 0,1 µg/kg/min. Empieza en 0,05 µg/kg/min (0,5 mL/h); rango habitual de adrenalina 0,05-0,3 (0,5-3 mL/h).</li>
 <li>Dobutamina: peso × 3 = <span class="v">${out(3*KG)} mg</span> hasta 50 mL → 1 mL/h = 1 µg/kg/min; rango 2-20.</li></ul></li>
<li><b>Hemorrágico</b>: controla el sangrado; cristaloide máximo 20 mL/kg (${out(20*KG)} mL) y hemoderivados precoces (hematíes 10-20 mL/kg). Ácido tranexámico en las primeras 3 h: ${PD(15, 20, "mg", 1000, 100, "ácido tranexámico 500 mg/5 mL")} en 10 min y luego 2 mg/kg/h (${out(2*KG)} mg/h) al menos 8 h.</li>
<li><b>Séptico</b>: ${LK("ped-sepsis-pediatrica","Sepsis pediátrica")}. Refractario a fluidos y vasoactivos: hidrocortisona 1-2 mg/kg → ${rngO(KG, 2*KG)} mg.</li>
<li>Anafiláctico: ${LK("ped-anafilaxia-en-pediatria","Anafilaxia")}. Arritmia: ${LK("ped-taquiarritmias-pediatricas","Taquiarritmias")}.</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>FC, relleno capilar, pulsos, conciencia, diuresis, TA (objetivo mínimo: p5 para la edad), lactato si lo hay, signos de sobrecarga tras cada bolo.</p>`},
   {h:"Notas", b:`<p>Diluciones de la regla del 0,3 y rangos de vasoactivos: cinta. Elección de vasoactivos y volúmenes: ERC 2025 PLS.</p>`}
  ]
 },

 "pediatria|Sepsis pediátrica": {
  upd:"21/11/2026",
  src:"ERC 2025 PLS, «In children with septic shock» y «Circulation» · SEUP, Protocolos 4.ª ed. (2024), «Sepsis» y algoritmo de sepsis (seup.org) · SEUP, «Lactante febril» (antibioterapia por edad).",
  blocks:[
   {h:"Valorar", b:`<p>Fiebre o hipotermia con taquicardia o taquipnea desproporcionadas, mala perfusión (relleno lento, piel moteada, extremidades frías o shock caliente con pulsos saltones), alteración de la conciencia, oliguria. <b>Petequias o púrpura con fiebre: sepsis meningocócica hasta que se demuestre lo contrario</b>${S}.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>ABCDE, O2 al 100 %, monitor, protección individual.</li>
<li>Acceso IV o IO en los primeros 5 min.</li>
<li><b>Fluidos</b> en los primeros 15 min: bolos de 10-20 mL/kg de cristaloide → <span class="v">${rngO(10*KG, 20*KG)} mL</span>, reevaluando. Hasta 40-60 mL/kg en la primera hora (${rngO(40*KG, 60*KG)} mL) si hay UCIP accesible; si no la hay y no hay hipotensión, más prudencia (SEUP).</li>
<li>Hemocultivo si no retrasa nada. <b>Antibiótico en la primera hora</b> (SEUP, niño previamente sano):
 <ul><li>&lt; 1 mes: ampicilina 75 mg/kg (${out(75*KG)} mg) + cefotaxima 50 mg/kg (${out(50*KG)} mg); valora aciclovir 20 mg/kg (${out(20*KG)} mg).</li>
 <li>&gt; 1 mes: cefotaxima ${PD(75, null, "mg", 3000)}.</li>
 <li><span class="w">El SUC no lleva antibióticos para la sepsis</span>: solo los del Código Politrauma (cefazolina, gentamicina y clindamicina), que no cubren la sepsis pediátrica. Preaviso para que el hospital lo tenga listo a la llegada.</li></ul></li>
<li><b>Vasoactivos</b> si persiste tras 40-60 mL/kg (o antes con sobrecarga), por vía periférica: shock frío, adrenalina 0,05-0,3 µg/kg/min; shock caliente, noradrenalina (SEUP). Diluciones: ${LK("ped-shock-pediatrico","regla del 0,3")}.</li>
<li>Refractario: hidrocortisona 1-2 mg/kg → ${rngO(KG, 2*KG)} mg.</li>
<li>Glucemia, calcio. IOT con ketamina como inductor de elección (${LK("ped-secuencia-rapida-de-intubacion-pediatrica","SRI")}).</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>Perfusión, FC, TA, conciencia, diuresis, SpO2, temperatura, glucemia; signos de sobrecarga tras cada bolo.</p>`},
   {h:"Notas", b:`<p><b>Discrepancia</b>: el ERC 2025 propone bolos de 10 mL/kg repetidos; la SEUP, de 10-20 mL/kg. Ambas fijan el antibiótico en la primera hora.</p>`}
  ]
 },

 "pediatria|Anafilaxia en pediatría": {
  upd:"21/11/2026",
  src:"ERC 2025 PLS, «Anaphylaxis» · " + CINTA + ", bloque «Anafilaxia» · Osakidetza, GIDEP «Anafilaxia» v4 (2026) (dexclorfeniramina).",
  blocks:[
   {h:"Valorar", b:`<p>Inicio agudo (minutos a horas) de síntomas cutáneos, respiratorios (estridor, sibilancias, disnea), circulatorios o digestivos graves tras un posible alérgeno. <b>En el 10-20 % no hay piel</b>.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>Retira el alérgeno si puedes.</li>
<li><b>Adrenalina IM</b> (1 mg/mL) en la cara anterolateral del muslo: ${PD(0.01, null, "mg", 0.5, 1, "adrenalina 1 mg/mL")}. Pautas fijas: 1-5 años 0,15 mg; 6-12 años 0,3 mg; &gt; 12 años 0,5 mg. Autoinyector: 0,15 mg (7,5-25 kg) o 0,3 mg (&gt; 25-30 kg). <b>Repite cada 5 min</b> si no mejora.</li>
<li>Posición: tumbado con piernas elevadas si hay shock; sentado si hay disnea.</li>
<li>O2 al 100 % si hay dificultad respiratoria o más de una dosis de adrenalina. Prepara una vía aérea difícil precoz si hay edema.</li>
<li>Hipotensión: cristaloide 10 mL/kg → <span class="v">${out(10*KG)} mL</span> (la cinta admite 10-20 mL/kg).</li>
<li>Broncoespasmo: salbutamol inhalado o nebulizado (${LK("ped-asma-en-pediatria","Asma")}). Estridor: adrenalina nebulizada 0,5 mg/kg (máx 5 mg).</li>
<li><b>Refractaria a 2 dosis IM</b>: adrenalina en perfusión 0,1-1 µg/kg/min con la regla del 0,3 (${out(0.3*KG)} mg hasta 50 mL → 1-10 mL/h).</li>
<li>Segunda línea, solo cuando lo anterior esté controlado: antihistamínico para la piel, dexclorfeniramina ${PD(0.15, null, "mg", 5, 5, "dexclorfeniramina 5 mg/mL")} IV; corticoide solo si hay asma asociada o es refractaria.</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>ABCDE frecuente, SpO2, TA, ECG. Observación de al menos 6-12 h tras el tratamiento.</p>`},
   {h:"Traslado", b:`<p>Toda anafilaxia se traslada. Más de dos dosis de adrenalina con síntomas: hospital con UCIP (consulta precoz).</p>`},
   {h:"Notas", b:`<p>Antihistamínicos y corticoides no son tratamiento de primera línea ni sustituyen a la adrenalina.</p>`}
  ]
 },

 "pediatria|Secuencia rápida de intubación pediátrica": {
  upd:"21/11/2026",
  src:CINTA + ", bloques «Vía aérea» y «Secuencia de intubación rápida» · ERC 2025 PLS, «Airway» (intubación, tubos con balón, atropina, intentos) y ventilación mecánica.",
  blocks:[
   {h:"Valorar", b:`<p>Indicaciones: fallo respiratorio que no responde, vía aérea no sostenible, Glasgow ≤ 8, shock refractario, estatus refractario, traslado largo con riesgo. Solo si eres competente y tienes todo preparado; si no, bolsa y mascarilla o supraglótico.</p>`},
   {h:"Tratar", f:() => { const b = PB(); return `<p><b>Material a ${out(KG)} kg</b> (≈ ${b[1]}, orientativo): TET con balón <span class="v">${b[2]}</span> (sin balón ${b[3]})${b[4] ? " · profundidad oral ≈ " + b[4] + " cm" : ""} · mascarilla laríngea nº <span class="v">${MLsz()}</span>. Fórmulas (&gt; 1 año): con balón 3,5 + edad/4; sin balón 4 + edad/4; profundidad 12 + edad/2 cm. Neumotaponamiento &lt; 20-25 cmH2O; no uses balón en tubos &lt; 3.</p>
<ol><li>Preoxigena con O2 al 100 % sin distender el estómago; oxigenación apneica (gafas) durante la laringoscopia.</li>
<li>Máximo 2 intentos de 30-60 s; para si baja la SpO2 o la FC y vuelve a la bolsa o al supraglótico.</li>
<li>Fármacos IV/IO a ${out(KG)} kg:</li></ol>
<table><tr><th>Fármaco</th><th>Dosis</th><th>Notas</th></tr>
<tr><td>Atropina 1 mg/mL</td><td>${PD(0.02, null, "mg", 0.5, 1)}${KG*0.02 < 0.1 ? ' <span class="mx">(SEUP: mínimo 0,1 mg = 0,1 mL)</span>' : ""}</td><td>No rutinaria: bradicardia, &lt; 1 año o con succinilcolina</td></tr>
<tr><td>Fentanilo 50 µg/mL</td><td>${PD(1, 3, "µg", null, 50)}</td><td>Inestable: 2-5 µg/kg como inductor</td></tr>
<tr><td><b>Ketamina 50 mg/mL</b></td><td>${PD(1, 2, "mg", null, 50)}</td><td>De elección en shock, broncoespasmo y TCE</td></tr>
<tr><td>Etomidato 2 mg/mL</td><td>${PD(0.3, null, "mg", null, 2)}</td><td><span class="w">No en shock séptico</span></td></tr>
<tr><td>Propofol 10 mg/mL</td><td>${PD(1, 4, "mg", null, 10)}</td><td>Hipotensión: evitar en shock</td></tr>
<tr><td>Midazolam 5 mg/mL</td><td>${PD(0.2, 0.3, "mg", null, 5)}</td><td>Inicio lento; evitar en shock</td></tr>
<tr><td>Tiopental (vial 500 mg)</td><td>${PD(3, 5, "mg")}</td><td>Estatus; hipotensión</td></tr>
<tr><td><b>Rocuronio 10 mg/mL</b></td><td>${PD(1, 1.2, "mg", null, 10)}</td><td>Reversión: sugammadex 16 mg/kg (${out(16*KG)} mg)</td></tr>
<tr><td>Succinilcolina 50 mg/mL</td><td>${KG < 10 ? PD(2, null, "mg", null, 50) + " (lactante)" : PD(1, 2, "mg", null, 50)}</td><td><span class="w">No en miopatías, hiperpotasemia, quemados o aplastados &gt; 48 h</span></td></tr></table>
<ol start="4"><li>Confirma con capnografía y clínica. Analgosedación tras la IOT (${LK("pp-tabla-por-peso-o-edad","Tabla por peso")}).</li>
<li>Ventilador: Vt 6-8 mL/kg de peso ideal (a ${out(KG)} kg: ${rngO(6*KG, 8*KG)} mL), PEEP 5, FR baja-normal para la edad; normocapnia.</li></ol>${ADU()}`; }},
   {h:"Monitorizar", b:`<p>SpO2, FC y TA durante todo el procedimiento; EtCO2 continua tras la IOT; presión del neumotaponamiento.</p>`},
   {h:"Notas", b:`<p>Tubos con balón en todos los niños (ERC 2025). Atropina: la SEUP mantiene un mínimo de 0,1 mg; el ERC 2025 no fija mínimo. TET y material por banda de peso: orientativos; ten a mano el número superior y el inferior${S}.</p>`}
  ]
 },

 "pediatria|Asma en pediatría": {
  upd:"21/11/2026",
  src:CINTA + ", bloques «Crisis asmática · gravedad (Pulmonary Score)» y «Crisis asmática · tratamiento» (SEUP 2024) · ERC 2025 PLS, «severe acute asthma».",
  blocks:[
   {h:"Valorar", b:`<p><b>Pulmonary Score</b>:</p>
<table><tr><th>Pts</th><th>FR &lt; 6 años</th><th>FR ≥ 6 años</th><th>Sibilancias</th><th>Uso de ECM</th></tr>
<tr><td>0</td><td>&lt; 30</td><td>&lt; 20</td><td>No</td><td>No</td></tr>
<tr><td>1</td><td>31-45</td><td>21-35</td><td>Final de la espiración (fonendo)</td><td>Leve</td></tr>
<tr><td>2</td><td>46-60</td><td>36-50</td><td>Toda la espiración (fonendo)</td><td>Moderado</td></tr>
<tr><td>3</td><td>&gt; 60</td><td>&gt; 50</td><td>Inspiración y espiración sin fonendo*</td><td>Máximo</td></tr></table>
<p>*Sin sibilancias pero con ECM aumentado: puntúa sibilancias con 3.</p>
<table><tr><th>Gravedad</th><th>Score</th><th>SpO2</th></tr><tr><td>Leve</td><td>0-3</td><td>&gt; 94 %</td></tr><tr><td>Moderada</td><td>4-6</td><td>91-94 %</td></tr><tr><td>Grave</td><td>7-9</td><td>&lt; 91 %</td></tr></table>
<p>Si score y SpO2 no concuerdan, clasifica por el más grave. Riesgo vital: tórax silente, agotamiento, bradipnea, confusión.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>O2 para SpO2 ≥ 92 % (cinta); el ERC propone O2 al 100 % de entrada y titular a 94-98 %.</li>
<li><b>Salbutamol</b>: inhalador de 100 µg con cámara, ${KG < 10 ? "4" : KG <= 20 ? "6" : "8"} pulsaciones a este peso (4 de 5-10 kg, 6 de 10-20 kg, 8 si &gt; 20 kg; máx 10), cada 20 min × 3 en la primera hora. Nebulizado: 0,15 mg/kg (mín 2,5, máx 5) → <span class="v">${out(Math.max(2.5, Math.min(0.15*KG, 5)))} mg</span> (en la práctica 2,5 mg si &lt; 20 kg y 5 mg si &gt; 20 kg); continuo si es grave.</li>
<li><b>Ipratropio</b> en moderada-grave, 2-3 dosis con el salbutamol: inhalador de 20 µg, ${KG < 20 ? "4" : "8"} pulsaciones; nebulizado <span class="v">${KG < 20 ? "250" : "500"} µg</span>.</li>
<li><b>Corticoide</b> en la primera hora: dexametasona VO ${PD(0.6, null, "mg", 12)} o prednisolona 1-2 mg/kg VO (máx 40-60 mg). IV: metilprednisolona 1-2 mg/kg (${rngO(KG, 2*KG)} mg) o hidrocortisona ${PD(4, null, "mg", 100)}.</li>
<li><b>Sulfato de magnesio</b> si no responde: ${PD(40, null, "mg", 2000, 150, "MgSO4 1,5 g/10 mL")} IV en 20 min.</li>
<li>VNI si mantiene impulso respiratorio (${LK("pat-ventilacion-no-invasiva","VNI")}); el alto flujo de la SEUP (${LK("tec-oxigenoterapia-de-alto-flujo","OAF")}) no está disponible en la USVA.</li>
<li>Obstrucción grave o riesgo de agotamiento: salbutamol IV, carga de ${PD(15, null, "µg", 300)} en 10 min y después 1-2 µg/kg/min. Adrenalina IM 0,01 mg/kg (máx 0,5) solo si hay anafilaxia o en refractarias seleccionadas.</li>
<li>IOT con ketamina; ventilación con FR baja y espiración larga${S}.</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>Pulmonary Score y SpO2 tras cada tanda, FC (taquicardia por salbutamol), conciencia, signos de agotamiento. Con salbutamol IV: potasio, lactato, glucemia y ECG.</p>`},
   {h:"Notas", b:`<p><b>Discrepancias</b>: dexametasona 0,6 mg/kg (máx 12) en la cinta frente a 0,3-0,6 mg/kg (máx 16) en el ERC; carga de salbutamol IV 15 µg/kg (máx 300 µg) en la cinta frente a 5-15 µg/kg en el ERC.</p>`}
  ]
 },

 "pediatria|Bronquiolitis": {
  upd:"21/11/2026",
  src:"SEUP, Protocolos 4.ª ed. (2024), «Diagnóstico y tratamiento de la bronquiolitis aguda en Urgencias» y algoritmo de bronquiolitis (seup.org) · Osakidetza, GIDEP «Bronquiolitis» (OAF).",
  blocks:[
   {h:"Valorar", b:`<p>Menor de 2 años con su primer episodio de dificultad respiratoria con sibilancias o crepitantes, precedido de catarro (VRS sobre todo). Gravedad: apneas, FR &gt; 70, cianosis, quejido, alteración de la conciencia, SpO2 &lt; 92 %. Más riesgo: lactante pequeño, prematuro, cardiopatía o enfermedad pulmonar${S}.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>ABCDE con SpO2; cabecero elevado; lavado y aspirado nasal.</li>
<li>O2 si SpO2 &lt; 92 %.</li>
<li>Grave (FR &gt; 70, cianosis, alteración de la conciencia o quejido):
 <ul><li>Oxigenoterapia de alto flujo (SEUP; <span class="w">no disponible en la USVA</span>: allí, O2 convencional y traslado precoz con preaviso): empieza con 2 L/kg/min (hasta 10 kg, máx 20 L/min${KG <= 10 ? ' → <span class="v">' + out(2*KG) + " L/min</span>" : ""}) y FiO2 50-60 %, ajustando a la SpO2 (${LK("tec-oxigenoterapia-de-alto-flujo","OAF")}).</li>
 <li>Adrenalina nebulizada de rescate: ${PD(0.5, null, "mg", 3, 1, "adrenalina 1 mg/mL")}, con SSF, a 6-8 L/min de O2.</li></ul></li>
<li>Apneas o agotamiento: ventilación con bolsa, VNI o IOT (${LK("ped-secuencia-rapida-de-intubacion-pediatrica","SRI")}).</li>
<li><span class="w">Sin broncodilatadores de rutina, corticoides ni antibióticos</span>: no cambian el curso.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2, FR, trabajo respiratorio, apneas, ingesta.</p>`},
   {h:"Traslado", b:`<p>Traslada si necesita O2, hay apneas, gravedad, mala ingesta o factores de riesgo${S}.</p>`},
   {h:"Notas", b:`<p>La adrenalina nebulizada en la bronquiolitis es de rescate (SEUP); su tope es de 3 mg, distinto del de la laringitis (5 mg). El Monnal T60 tiene función de alto flujo, pero la USVA no lleva las gafas que necesita.</p>`}
  ]
 },

 "pediatria|Laringitis aguda": {
  upd:"21/11/2026",
  src:"SEUP, Protocolos (algoritmo «Laringitis aguda», ene 2025, seup.org) · AEPap, algoritmo «Laringitis» (dexametasona, máx 16 mg) · Osakidetza, GIDEP «Laringitis» · " + CINTA + ".",
  blocks:[
   {h:"Valorar", b:`<p>Niño de 6 meses a 6 años con tos perruna, afonía y estridor inspiratorio, de inicio nocturno, a menudo tras un catarro. Gravedad con escala (${LK("calc-westley-crup","Westley")}): el estridor en reposo, el tiraje y la alteración de la conciencia marcan la gravedad. Descarta epiglotitis y cuerpo extraño.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>Calma al niño: en brazos de los padres y en la postura que elija. <span class="w">No lo agobies ni le explores la garganta</span>.</li>
<li>O2 humidificado si SpO2 &lt; 92 % o tiraje moderado-grave.</li>
<li><b>Leve</b>: dexametasona VO ${PD(0.15, 0.6, "mg", 16)} en dosis única (0,15 mg/kg suele bastar en la leve).</li>
<li><b>Moderada-grave o estridor en reposo</b>: adrenalina nebulizada ${PD(0.5, null, "mg", 5, 1, "adrenalina 1 mg/mL")} con SSF hasta 5 mL, + dexametasona 0,6 mg/kg (<span class="v">${out(Math.min(0.6*KG, 16))} mg</span>). Repetible hasta 3 dosis cada 15-30 min.</li>
<li>Sin tolerancia oral: dexametasona IM o IV a la misma dosis, o budesonida nebulizada 2 mg.</li>
<li>Fallo respiratorio: O2, ventilación; IOT con tubo medio o un número menor del que toca${S} (${LK("ped-secuencia-rapida-de-intubacion-pediatrica","SRI")}).</li></ol>`},
   {h:"Monitorizar", b:`<p>Escala de gravedad, SpO2, conciencia. Tras la adrenalina nebulizada, observa 3-4 h antes de dejarlo en casa (efecto rebote).</p>`},
   {h:"Traslado", b:`<p>Traslada si ha necesitado adrenalina, no mejora o es grave.</p>`},
   {h:"Notas", b:`<p><b>Discrepancia</b>: dosis máxima de dexametasona de 10 mg (SEUP) o 16 mg (AEPap, GIDEP). Intervalo de repetición de la adrenalina: 30 min (SEUP) o 15-20 min (GIDEP).</p>`}
  ]
 },

 "pediatria|Epiglotitis": {
  upd:"21/11/2026",
  src:"Manual MSD (ed. profesional, web), «Epiglotitis» · Práctica clínica consolidada (asterisco): no hay documento del proyecto específico.",
  blocks:[
   {h:"Valorar", b:`<p>Inicio brusco de fiebre alta, aspecto tóxico, odinofagia, disfagia, babeo, voz apagada y estridor. El niño se sienta erguido, inclinado hacia delante, con el cuello extendido y la boca abierta (trípode). Más probable si no está vacunado frente a Hib. Diferencial: laringitis, traqueítis bacteriana, absceso retrofaríngeo, cuerpo extraño.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><span class="w">No le explores la orofaringe, no lo tumbes ni lo separes de los padres</span>: puede obstruirse por completo.</li>
<li>O2 sin agobiarlo (los padres le acercan la mascarilla). Evita pinchazos que no sean imprescindibles${S}.</li>
<li>Preaviso al hospital para que esperen anestesia y ORL: lo ideal es asegurar la vía aérea en quirófano.</li>
<li>Si se obstruye o para: bolsa y mascarilla a dos manos (a menudo ventila). Si hay que intubar, TET medio o un número menor (a este peso, el de la tabla: ${PB()[2]}) y fiador${S}. Prepara la vía aérea quirúrgica de rescate (${LK("tec-cricotiroidotomia","Cricotiroidotomía")}).</li>
<li>Antibiótico y corticoide: hospitalarios${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2 a distancia, trabajo respiratorio, conciencia. Traslado sentado y con un acompañante.</p>`},
   {h:"Notas", b:`<p>Contenido sin documento del proyecto: confírmalo con tu protocolo. Radiografía solo si la sospecha es baja y el niño está estable.</p>`}
  ]
 },

 "pediatria|Convulsiones pediátricas": {
  upd:"21/11/2026",
  src:CINTA + ", bloque «Convulsiones · estatus» (SEUP, ene 2025) · ERC 2025 PLS, «generalized seizures» y figura 4.",
  blocks:[
   {h:"Valorar", b:`<p>Toda crisis de 5 min o más es un estatus y se trata. Busca la causa: fiebre, hipoglucemia, hipoxia, tóxicos, infección del SNC, TCE, trastorno metabólico, hipertensión intracraneal.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>Vía aérea, O2, ventilación; <b>glucemia capilar</b>; <b>cronometra</b>.</li>
<li><b>1.ª línea a los 5 min</b> (repetible una vez a los 5-10 min):
 <ul><li>Midazolam bucal o IN ${PD(0.3, null, "mg", 10, 5, "midazolam 5 mg/mL")}.</li>
 <li>Midazolam IM: <span class="v">${KG < 13 ? out(0.2*KG) + " mg (0,2 mg/kg)" : KG <= 40 ? "5 mg" : "10 mg"}</span> = ${KG < 13 ? out(0.2*KG/5) : KG <= 40 ? "1" : "2"} mL de 5 mg/mL (13-40 kg: 5 mg; &gt; 40 kg: 10 mg).</li>
 <li>Midazolam IV/IO 0,1-0,2 mg/kg en 2 min → ${PD(0.1, 0.2, "mg", 10, 5)} (máx 5 mg si &lt; 6 años; 10 mg si ≥ 6 años).</li>
 <li>O diazepam IV 0,1-0,2 mg/kg → ${PD(0.1, 0.2, "mg", 10, 5, "diazepam 10 mg/2 mL")} (máx 5 mg si &lt; 5 años; 10 mg si &gt; 5 años) o rectal ${PD(0.5, null, "mg", 10)}.</li></ul></li>
<li><b>2.ª línea a los 15-20 min</b>:
 <ul><li><b>Levetiracetam</b> ${PD(40, 60, "mg", 4500, 100, "levetiracetam 500 mg/5 mL")} IV en 5 min.</li>
 <li>Ácido valproico ${PD(40, null, "mg", 3000)} IV en 5 min. <span class="w">No si &lt; 2 años, hepatopatía, metabolopatía o coagulopatía</span>.</li>
 <li>Fenitoína ${PD(20, null, "mg", 1500)} a 1 mg/kg/min, solo en SSF y con ECG.</li>
 <li>Fenobarbital ${PD(20, null, "mg", 1000)} en 10-15 min: 3.ª línea; de elección en neonatos.</li></ul></li>
<li><b>Refractario</b> (antes de 40 min desde el inicio): IOT y midazolam 0,2 mg/kg (${out(0.2*KG)} mg), luego 0,05-0,4 mg/kg/h. Menor de 3 años: piridoxina 100 mg IV.</li>
<li><b>Hipoglucemia</b>: SG 10 % 2-3 mL/kg → <span class="v">${rngO(2*KG, 3*KG)} mL</span>; sin vía, glucagón IM/SC <span class="v">${KG < 25 ? "0,5" : "1"} mg</span> (0,5 mg &lt; 25 kg; 1 mg &gt; 25 kg) o nasal 3 mg (≥ 4 años).</li>
<li>Fiebre: antitérmico (${LK("ped-fiebre-en-el-nino","Fiebre")}).</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>Tiempo desde el inicio, SpO2, EtCO2 si está sedado, FR (depresión por benzodiacepinas), TA, glucemia, temperatura.</p>`},
   {h:"Traslado", b:`<p>Traslada todo estatus, primera crisis afebril, crisis con focalidad o que no recupera, menor de 6 meses o sospecha de infección del SNC${S}.</p>`},
   {h:"Notas", b:`<p><b>Discrepancia</b>: ácido valproico 40 mg/kg en la cinta (SEUP) frente a 20 mg/kg en 4 min en el ERC 2025, que además lo desaconseja si hay posibilidad de embarazo.</p>`}
  ]
 },

 "pediatria|TCE pediátrico": {
  upd:"21/11/2026",
  src:CINTA + ", bloques «TCE · tratamiento in situ» y «Escala de Glasgow niño · lactante» · ERC 2025 PLS, shock hemorrágico con TCE (PAM &gt; p50).",
  blocks:[
   {h:"Valorar", b:`<table><tr><th>Pts</th><th>Niño</th><th>Lactante</th></tr>
<tr><td colspan="3"><b>Apertura de ojos</b></td></tr><tr><td>4</td><td>Espontánea</td><td>Espontánea</td></tr><tr><td>3</td><td>Al hablarle</td><td>Al hablarle</td></tr><tr><td>2</td><td>Al dolor</td><td>Al dolor</td></tr><tr><td>1</td><td>Ausente</td><td>Ausente</td></tr>
<tr><td colspan="3"><b>Respuesta verbal</b></td></tr><tr><td>5</td><td>Orientado</td><td>Balbuceo</td></tr><tr><td>4</td><td>Confuso</td><td>Llanto irritable</td></tr><tr><td>3</td><td>Palabras inadecuadas</td><td>Llanto al dolor</td></tr><tr><td>2</td><td>Sonidos inespecíficos</td><td>Quejido al dolor</td></tr><tr><td>1</td><td>Ausente</td><td>Ausente</td></tr>
<tr><td colspan="3"><b>Respuesta motora</b></td></tr><tr><td>6</td><td>Obedece órdenes</td><td>Movimientos espontáneos</td></tr><tr><td>5</td><td>Localiza el dolor</td><td>Retirada al tocar</td></tr><tr><td>4</td><td>Retirada al dolor</td><td>Retirada al dolor</td></tr><tr><td>3</td><td>Flexión anormal</td><td>Flexión anormal</td></tr><tr><td>2</td><td>Extensión anormal</td><td>Extensión anormal</td></tr><tr><td>1</td><td>Ausente</td><td>Ausente</td></tr></table>
<p>Escala del adulto a partir de los 2 años.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>ABC con control cervical; RCP si precisa.</li>
<li><b>IOT</b> con estabilización cervical si Glasgow ≤ 8, obstrucción de la vía aérea, respiración ineficaz, pérdida de reflejos protectores, convulsión prolongada o inestabilidad (${LK("ped-secuencia-rapida-de-intubacion-pediatrica","SRI")}; ketamina de elección).</li>
<li>O2 a todos; evita SpO2 &lt; 90 %. EtCO2 35-40 mmHg. Cabecero a 30°, cuello neutro.</li>
<li><b>PAS mínima</b>: RN &gt; 70 · 1-12 meses &gt; 84 · 1-5 años &gt; 90 · ≥ 6 años &gt; 100 mmHg (PAM &gt; p50 según el ERC). Fluidos isotónicos; noradrenalina si precisa.</li>
<li>Glasgow y pupilas seriados; trata las convulsiones (${LK("ped-convulsiones-pediatricas","Convulsiones")}).</li>
<li><b>Solo con signos de enclavamiento</b>: salino hipertónico 3 % ${PD(5, null, "mL", 250)} en 10-20 min, o manitol 20 % 2,5-5 mL/kg (${rngO(2.5*KG, 5*KG)} mL), con hiperventilación breve (EtCO2 30-35).</li>
<li>Ácido tranexámico: valorar si Glasgow 9-13, pupilas normales y menos de 3 h: ${PD(15, 20, "mg", 1000, 100, "ácido tranexámico 500 mg/5 mL")}. No rutinario en prehospitalaria.</li>
<li>Sedoanalgesia (midazolam o ketamina + fentanilo); estabiliza las lesiones asociadas (${LK("ped-politrauma-pediatrico","Politrauma")}).</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>Glasgow, pupilas, SpO2, EtCO2, TA, glucemia, temperatura. Tríada de Cushing (bradicardia, HTA, respiración irregular): enclavamiento.</p>`},
   {h:"Notas", b:`<p>El salino hipertónico al 3 % lo lleva el SUC. Lesiones no accidentales: busca signos de maltrato.</p>`}
  ]
 },

 "pediatria|Hipoglucemia pediátrica": {
  upd:"21/11/2026",
  src:"ERC 2025 PLS, «Disability» e «Other metabolic derangements» (hipoglucemia, glucagón) · " + CINTA + ".",
  blocks:[
   {h:"Valorar", b:`<p>Glucemia &lt; 70 mg/dL (3,9 mmol/L) con síntomas, o &lt; 54 mg/dL (3 mmol/L) sin ellos. En el lactante: irritabilidad, hipotonía, letargia, rechazo del alimento, apneas, convulsiones. Glucemia en todo niño grave o con alteración de la conciencia.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>Consciente y traga: glucosa oral 0,3 g/kg → <span class="v">${out(0.3*KG)} g</span>.</li>
<li>IV o IO: 0,2 g/kg = 2 mL/kg de SG 10 % → <span class="v">${out(2*KG)} mL</span>. Repite la glucemia a los 5-10 min y repite el bolo si hace falta.</li>
<li>Sin SG 10 %: dilúyelo desde la glucosa al 50 %: 1 parte + 4 de SSF${S} → <span class="v">${out(0.4*KG)} mL de G50 + ${out(1.6*KG)} mL de SSF</span>.</li>
<li>Sin vía: glucagón IM o SC 0,03 mg/kg o pauta fija → <span class="v">${KG < 25 ? "0,5" : "1"} mg</span> (0,5 mg &lt; 25 kg; 1 mg &gt; 25 kg); IN 3 mg de 4 a 16 años.</li>
<li>Después, aporte de glucosa en perfusión o por boca, y busca la causa (ayuno, sepsis, tóxicos, metabolopatía, insulina).</li></ol>`},
   {h:"Monitorizar", b:`<p>Glucemia cada 15-30 min hasta estabilizar${S}, conciencia, ingesta.</p>`},
   {h:"Notas", b:`<p>En el neonato: ${LK("neo-glucemia-y-liquidos","Glucemia y líquidos")}. No uses glucosa al 50 % sin diluir en niños pequeños${S}.</p>`}
  ]
 },

 "pediatria|Cetoacidosis pediátrica": {
  upd:"21/11/2026",
  src:"ISPAD, Guías de Práctica Clínica 2022, «Cetoacidosis diabética y estado hiperglucémico hiperosmolar» (versión en español, ispad.org) · BSPED, DKA guideline v3 (bsped.org.uk) · ERC 2025 PLS (SSF preferido en la CAD).",
  blocks:[
   {h:"Valorar", b:`<p>Hiperglucemia, acidosis (bicarbonato &lt; 18 mmol/L según la ISPAD) y cetosis: poliuria, polidipsia, vómitos, dolor abdominal, respiración de Kussmaul, deshidratación, alteración de la conciencia. Debut diabético frecuente.</p>
<p><b>Edema cerebral</b>: cefalea, vómitos, bradicardia, HTA, deterioro de la conciencia, irritabilidad. Es la complicación grave típica del niño.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>ABCDE, glucemia, ECG (potasio), monitor.</li>
<li><b>Shock</b>: bolos de 10 mL/kg de SSF → <span class="v">${out(10*KG)} mL</span>, reevaluando.</li>
<li><b>Sin shock</b>: 10 mL/kg (${out(10*KG)} mL) en 20-30 min o más; no más deprisa${S}.</li>
<li><span class="w">Sin bolo de insulina</span>. Insulina en perfusión 0,05-0,1 UI/kg/h (${rngO(0.05*KG, 0.1*KG)} UI/h), al menos 1 h después de empezar los líquidos; hospitalaria o en traslado largo con potasio conocido.</li>
<li>Potasio en los sueros según analítica. Sin bicarbonato de rutina${S}.</li>
<li><b>Edema cerebral</b>: cabecero elevado, reduce los fluidos y da manitol 20 % 2,5-5 mL/kg (${rngO(2.5*KG, 5*KG)} mL) o salino hipertónico 3 % 2,5-5 mL/kg (${rngO(2.5*KG, 5*KG)} mL) (BSPED); IOT si hace falta, sin hiperventilar de más.</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>Glasgow y signos de edema cerebral cada hora, FC, TA, glucemia, ECG, balance de líquidos.</p>`},
   {h:"Notas", b:`<p>Las pautas del adulto (bolo de insulina, litros de SSF) no valen en el niño. Volumen y ritmos exactos: protocolo del hospital receptor.</p>`}
  ]
 },

 "pediatria|Deshidratación": {
  upd:"21/11/2026",
  src:"SEUP, Protocolos 4.ª ed. (2024), «Deshidratación en contexto de gastroenteritis aguda» y su algoritmo (seup.org) · Documento SEUP de recomendaciones sobre rehidratación IV rápida (An Pediatr 2022).",
  blocks:[
   {h:"Valorar", b:`<p>Gravedad por la clínica: mucosas secas, ojos hundidos, llanto sin lágrimas, relleno capilar lento, taquicardia, oliguria, letargia. El triángulo de evaluación marca si está estable, en shock compensado o descompensado.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Shock descompensado</b>: vía (o IO), monitor, O2. SSF o solución balanceada 20 mL/kg en bolo → <span class="v">${out(20*KG)} mL</span>, repetible. Valora vasoactivos y trata la hipoglucemia (${LK("ped-hipoglucemia-pediatrica","Hipoglucemia")}).</li>
<li><b>Leve-moderada</b>: rehidratación oral con SRO si no hay contraindicación.</li>
<li>Si la oral fracasa o está contraindicada: rehidratación IV rápida con SSF (± glucosa al 2,5 % si hay cetosis) a 20 mL/kg/h durante 1-4 h → <span class="v">${out(20*KG)} mL/h</span>.</li>
<li><b>Hiponatremia sintomática</b> (Na ≈ &lt; 125): salino hipertónico 3 % ${PD(2, 5, "mL", 100)}.</li>
<li><b>Hipernatremia</b>: corrección lenta (48-72 h), sin bajar más de 0,5 mEq/L/h. Sin rehidratación rápida.</li>
<li>Necesidades basales: ${LK("calc-necesidades-basales-holliday-segar","Holliday-Segar")}.</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>FC, perfusión, conciencia, diuresis, glucemia, tolerancia oral.</p>`},
   {h:"Notas", b:`<p><b>Discrepancia</b>: la SEUP da bolos de 20 mL/kg en el shock por deshidratación; el ERC 2025, de 10 mL/kg repetidos y reevaluando.</p>`}
  ]
 },

 "pediatria|Politrauma pediátrico": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., cap. 10 «Trauma pediátrico» (tabla 10-5, volemia, acceso IO, fórmula del peso) · ERC 2025 PLS, «In children with haemorrhagic shock» · 2025 Ranger Medic Handbook, TCCC pediátrico (sin hipotensión permisiva) · " + CINTA + ", «Índice de trauma pediátrico».",
  blocks:[
   {h:"Valorar", b:`<p><b>La hipotensión es tardía</b>: indica una pérdida de más del 45 % de la volemia (ATLS). Antes: taquicardia y relleno capilar ≥ 3 s.</p>
<p><b>Índice de trauma pediátrico</b> (−6 a +12; ≤ 8 grave → centro de trauma):</p>
<table><tr><th></th><th>+2</th><th>+1</th><th>−1</th></tr>
<tr><td>Peso</td><td>&gt; 20 kg</td><td>10-20 kg</td><td>&lt; 10 kg</td></tr>
<tr><td>Vía aérea</td><td>Normal</td><td>Sostenible</td><td>Insostenible</td></tr>
<tr><td>PAS</td><td>&gt; 90 o pulso radial</td><td>50-90 o pulso femoral</td><td>&lt; 50 o sin pulsos</td></tr>
<tr><td>SNC</td><td>Consciente</td><td>Obnubilado o pérdida transitoria</td><td>Coma, descerebración</td></tr>
<tr><td>Heridas</td><td>No</td><td>Menores</td><td>Mayores o penetrantes</td></tr>
<tr><td>Fracturas</td><td>No</td><td>Cerradas</td><td>Abiertas o múltiples</td></tr></table>`},
   {h:"Tratar", f:() => `<ol>
<li><b>x</b>: hemorragia exanguinante: presión directa, hemostático, torniquete (${LK("pat-hemorragia-exanguinante","Hemorragia exanguinante")}).</li>
<li><b>A</b> con control cervical; IOT si está indicada (${LK("ped-secuencia-rapida-de-intubacion-pediatrica","SRI")}).</li>
<li><b>B</b>: O2; descarta neumotórax a tensión.</li>
<li><b>C</b>: dos vías periféricas; IO si fallan dos intentos. Volemia estimada: ${KG < 10 ? "80" : KG <= 14 ? "75" : "70"} mL/kg → <span class="v">${out((KG < 10 ? 80 : KG <= 14 ? 75 : 70)*KG)} mL</span>. Cristaloide máximo 20 mL/kg (${out(20*KG)} mL) y <b>hemoderivados precoces</b>, 10-20 mL/kg (${rngO(10*KG, 20*KG)} mL). <span class="w">Sin hipotensión permisiva en el niño</span>.</li>
<li><b>Ácido tranexámico</b> en las primeras 3 h si precisa transfusión o hay hemorragia grave: ${PD(15, 20, "mg", 1000, 100, "ácido tranexámico 500 mg/5 mL")} en 10 min y luego 2 mg/kg/h (${out(2*KG)} mg/h) al menos 8 h.</li>
<li><b>D</b>: Glasgow pediátrico, pupilas, glucemia (${LK("ped-tce-pediatrico","TCE pediátrico")}).</li>
<li><b>E</b>: evita la hipotermia (mantas, fluidos calientes). Busca signos de maltrato.</li>
<li>Analgesia: fentanilo IN 1,5-2 µg/kg (${rngO(1.5*KG, 2*KG)} µg, máx 100) o ketamina (${LK("pp-tabla-por-peso-o-edad","Tabla por peso")}).</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>FC, relleno capilar, conciencia, TA (tabla de la edad), diuresis (objetivo ≈ 1 mL/kg/h), temperatura.</p>`},
   {h:"Traslado", b:`<p>Índice de trauma pediátrico ≤ 8: centro de trauma. Activa el Código Politrauma según tu protocolo.</p>`},
   {h:"Notas", b:`<p>Fórmula del peso: 2 × edad + 10 en el ATLS frente a 2 × (edad + 4) en la cinta. Calcio en la transfusión masiva: el TCCC prefiere gluconato por el riesgo de extravasación del cloruro en venas pequeñas; la USVA lleva una ampolla de cloruro y otra de gluconato.</p>`}
  ]
 },

 "pediatria|Taquiarritmias pediátricas": {
  upd:"21/11/2026",
  src:"ERC 2025 PLS, «circulatory failure due to tachydysrhythmia» y «due to bradycardia» · " + CINTA + ", bloque «Arritmias con pulso».",
  blocks:[
   {h:"Valorar", b:`<p><b>TSV</b>: QRS estrecho, FC fija muy alta (lactante a menudo &gt; 220, niño &gt; 180)${S}, sin variabilidad, P ausentes o anómalas. <b>Taquicardia sinusal</b>: FC variable con la fiebre, el llanto o el dolor. Mala tolerancia: mala perfusión, alteración de la conciencia, hipotensión, insuficiencia cardiaca.</p>`},
   {h:"Tratar", f:() => `<p><b>TSV estable</b>:</p><ol>
<li>Maniobras vagales: hielo en la cara del lactante; Valsalva modificada en el niño mayor.</li>
<li><b>Adenosina</b> en bolo rápido por vena gruesa, con lavado y ECG de 12 derivaciones en marcha: ${PD(0.1, 0.2, "mg", 6, 3, "adenosina 6 mg/2 mL")}. Tras ≥ 1 min: ${PD(0.3, null, "mg", 12, 3)}. Si persiste, el ERC sube 0,05-0,1 mg/kg por dosis hasta 0,5 mg/kg.</li>
<li>Refractaria (consulta con cardiología): amiodarona 5 mg/kg en 10-20 min (${out(5*KG)} mg, hasta 15 mg/kg) o procainamida 7-15 mg/kg en 30-60 min (${rngO(7*KG, 15*KG)} mg; no con amiodarona). <span class="w">Verapamilo nunca en menores de 1 año</span>.</li></ol>
<p><b>Inestable</b> (TSV o QRS ancho): cardioversión sincronizada con sedoanalgesia, 1 → 2 → 4 J/kg → <span class="v">${out(KG)} → ${out(2*KG)} → ${out(Math.min(4*KG, 200))} J</span>.</p>
<p><b>QRS ancho estable</b>: amiodarona 5 mg/kg en 10-20 min (${out(5*KG)} mg). Torsade de pointes: sulfato de magnesio ${PD(50, null, "mg", 2000, 150, "MgSO4 1,5 g/10 mL")}.</p>
<p><b>Bradicardia con mala perfusión</b>: oxigena y ventila primero. FC &lt; 60 pese a ello: RCP + adrenalina 0,01 mg/kg (${out(Math.min(0.01*KG, 1))} mg) (${LK("ped-rcp-pediatrica","RCP pediátrica")}). Sin RCP: adrenalina 1-2 µg/kg en bolo (${rngO(KG, 2*KG)} µg) o en perfusión. Atropina solo si es vagal o hay bloqueo: ${PD(0.02, null, "mg", 0.5, 1)}${KG*0.02 < 0.1 ? " (mín 0,1 mg según la SEUP)" : ""}. Marcapasos transcutáneo en bloqueo completo o enfermedad del seno.</p>${ADU()}`},
   {h:"Monitorizar", b:`<p>ECG continuo y de 12 derivaciones durante la adenosina y la cardioversión, TA, perfusión, conciencia.</p>`},
   {h:"Notas", b:`<p>Segunda dosis de adenosina: máximo 12 mg en la cinta; 12-18 mg en el ERC. Desfibrilación y cardioversión con parches anteroposteriores en el niño de menos de 25 kg.</p>`}
  ]
 },

 "pediatria|Fiebre en el niño": {
  upd:"21/11/2026",
  src:"SEUP, Protocolos 4.ª ed. (2024), «Lactante febril» y algoritmo «Fiebre sin focalidad en lactante de 0-24 meses» (seup.org) · " + CINTA + ", bloque «Analgesia» (paracetamol, metamizol).",
  blocks:[
   {h:"Valorar", b:`<p>Fiebre: T ≥ 38 °C (mejor rectal en el lactante). Lo que decide es el estado general (triángulo), la edad y la presencia de foco.</p>
<ul><li><b>Inestable o triángulo alterado</b>: sepsis hasta que se demuestre lo contrario.</li>
<li><b>Menor de 3 meses</b>: alto riesgo de infección bacteriana grave aunque tenga buen aspecto; en menores de 21 días, siempre estudio y antibiótico en el hospital.</li>
<li>Signos de alarma: petequias o púrpura, rigidez de nuca, fontanela abombada, letargia, mala perfusión, dificultad respiratoria${S}.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li>Inestable: ABCDE, O2 al 100 %, vía, volumen, antibiótico precoz (${LK("ped-sepsis-pediatrica","Sepsis pediátrica")}).</li>
<li>Antitérmico si hay malestar:
 <ul><li>Paracetamol IV ${KG < 10 ? PD(7.5, null, "mg", 1000, 10, "paracetamol 10 mg/mL") + " (&lt; 10 kg: 7,5 mg/kg)" : PD(15, null, "mg", 1000, 10, "paracetamol 10 mg/mL")}.</li>
 <li>Metamizol IV lento ${PD(20, null, "mg", 2000, 400, "metamizol 400 mg/mL")}.</li></ul></li>
<li>Convulsión febril: ${LK("ped-convulsiones-pediatricas","Convulsiones pediátricas")}.</li>
<li>Medidas físicas: desabrigar; sin friegas de alcohol${S}.</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>Triángulo y perfusión, temperatura, FC (reevaluar tras bajar la fiebre), aparición de petequias.</p>`},
   {h:"Traslado", b:`<p>Traslada a todo menor de 3 meses con fiebre, al niño con mal aspecto o signos de alarma y al que no mejora tras el antitérmico${S}.</p>`},
   {h:"Notas", b:`<p>Antibiótico empírico por edad: SEUP (${LK("ped-sepsis-pediatrica","Sepsis pediátrica")}).</p>`}
  ]
 },

 "pediatria|Urticaria y angioedema": {
  upd:"21/11/2026",
  src:"SAMUR-Protección Civil, Procedimientos SVA «Urticaria, angioedema y anafilaxia en pediatría» (web) · Osakidetza, GIDEP «Anafilaxia» v4 (dexclorfeniramina, máx 5 mg) · ERC 2025 PLS, «Anaphylaxis».",
  blocks:[
   {h:"Valorar", b:`<p>Urticaria: habones pruriginosos y evanescentes que blanquean a la presión. Angioedema: edema profundo de cara, labios, párpados, genitales, manos o pies, con quemazón. <b>Busca criterios de anafilaxia</b>: afectación respiratoria, circulatoria o digestiva grave → ${LK("ped-anafilaxia-en-pediatria","Anafilaxia")}.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>Evita el desencadenante si se conoce. Valora vía aérea, úvula, estridor y sibilancias.</li>
<li>Antihistamínico: dexclorfeniramina IV ${PD(0.15, null, "mg", 5, 5, "dexclorfeniramina 5 mg/mL")} (o cetirizina VO).</li>
<li>Cuadro extenso, muy sintomático o con angioedema: prednisolona VO ${PD(1, 2, "mg", 60)}.</li>
<li>Cualquier criterio de anafilaxia: <b>adrenalina IM</b> ${PD(0.01, null, "mg", 0.5, 1, "adrenalina 1 mg/mL")}.</li>
<li>Angioedema sin habones, recurrente o con antecedentes familiares: piensa en el hereditario (no responde a antihistamínicos ni corticoides; tratamiento específico hospitalario)${S}.</li></ol>${ADU()}`},
   {h:"Monitorizar", b:`<p>Vía aérea (voz, estridor, babeo), SpO2, TA; evolución de las lesiones.</p>`},
   {h:"Notas", b:`<p>Urticaria aislada sin compromiso: puede quedarse en domicilio con antihistamínico oral${S}.</p>`}
  ]
 },

 "pedpeso|Tabla por peso o edad": {
  upd:"21/11/2026",
  src:CINTA + ", bloques «Constantes según la edad», «Vía aérea», «Reanimación · dosis por peso», «Secuencia de intubación rápida», «Analgesia · sedación · antídotos» y «Vasoactivos · regla del 0,3» · ERC 2025 PLS, tabla 2 · Holliday y Segar (necesidades basales).",
  blocks:[
   {h:"Peso y edad", f:() => { const b = PB(), c = PCV(); return `<p>Peso seleccionado: <span class="v">${out(KG)} kg</span> · edad orientativa: <b>${b[1]}</b>. Cambia el peso arriba.</p>
<p>Peso: 1.º el que diga la familia; 2.º la cinta de longitud (niño tumbado, 0 en el vértice, lee en el talón); 3.º 2 × (edad + 4) kg de 1 a 10 años (${LK("calc-peso-estimado-por-edad","calculadora")}). Fármacos hidrosolubles: peso ideal.</p>
<p><b>Constantes</b> (${c[1]}): FR ${c[2]} · FC ${c[3]} · PAS p5 ${c[4]} (hipotensión), p10 ${c[5]}, p50 ${c[6]} mmHg. PAS mínima (SEUP, &gt; 1 año): 70 + 2 × edad.</p>
<p>Objetivos: PAS ≥ p5 en RCP, &gt; p10 tras la RCE, PAM &gt; p50 en el TCE; SpO2 94-98 %; EtCO2 35-45 mmHg.</p>${ADU()}`; }},
   {h:"Vía aérea", f:() => { const b = PB(); return `<p>TET con balón <span class="v">${b[2]}</span> · sin balón ${b[3]}${b[4] ? " · profundidad oral ≈ " + b[4] + " cm" : ""} · mascarilla laríngea nº <span class="v">${MLsz()}</span>.</p>
<p>Ventilación: Vt 6-8 mL/kg de peso ideal (${rngO(6*KG, 8*KG)} mL a este peso), PEEP 5, FR según la edad. Pretérmino: TET sin balón = semanas de EG / 10.</p>`; }},
   {h:"Reanimación", f:() => `<table><tr><th>Fármaco</th><th>A ${out(KG)} kg</th></tr>
<tr><td>Adrenalina PCR (0,01 mg/kg c/4 min, máx 1)</td><td><span class="v">${out(Math.min(0.01*KG, 1))} mg = ${out(Math.min(0.1*KG, 10))} mL</span> de 1:10.000</td></tr>
<tr><td>Amiodarona 50 mg/mL (5 mg/kg)</td><td>Tras la 3.ª: <span class="v">${out(Math.min(5*KG, 300))} mg = ${out(Math.min(5*KG, 300)/50)} mL</span> · tras la 5.ª: ${out(Math.min(5*KG, 150))} mg</td></tr>
<tr><td>Desfibrilación (4 J/kg)</td><td><span class="v">${out(Math.min(4*KG, 200))} J</span></td></tr>
<tr><td>Cardioversión (1 → 2 → 4 J/kg)</td><td><span class="v">${out(Math.min(KG, 200))} / ${out(Math.min(2*KG, 200))} / ${out(Math.min(4*KG, 200))} J</span></td></tr>
<tr><td>Adenosina (0,1 → 0,3 mg/kg; máx 6 → 12)</td><td><span class="v">${out(Math.min(0.1*KG, 6))} → ${out(Math.min(0.3*KG, 12))} mg</span></td></tr>
<tr><td>Atropina (0,02 mg/kg; mín 0,1, máx 0,5)</td><td><span class="v">${out(Math.max(0.1, Math.min(0.02*KG, 0.5)))} mg</span></td></tr>
<tr><td>Glucosa 10 % (2 mL/kg)</td><td><span class="v">${out(2*KG)} mL</span></td></tr>
<tr><td>Bolo de fluidos (10 mL/kg)</td><td><span class="v">${out(10*KG)} mL</span></td></tr>
<tr><td>Bicarbonato 1 M* (1 mL/kg, máx 50, diluido 1:1)</td><td><span class="v">${out(Math.min(KG, 50))} mL</span></td></tr>
<tr><td>Calcio*: cloruro cálcico 10 % (0,2 mL/kg, máx 10)${S}</td><td><span class="v">${out(Math.min(0.2*KG, 10))} mL</span> (1 ampolla en la USVA)</td></tr>
<tr><td>Gluconato cálcico 10 % (0,5 mL/kg, máx 20)</td><td>${out(Math.min(0.5*KG, 20))} mL (cinta; 1 ampolla en la USVA)</td></tr></table>
<p>*No rutinarios: bicarbonato en hiperpotasemia o tricíclicos; calcio en hipocalcemia, hiperpotasemia con cambios en el ECG o antagonistas del calcio (no en la PCR pediátrica). Adrenalina 1:10.000 = 1 mg + 9 mL de SSF.</p>`},
   {h:"Intubación", f:() => `<p>Ketamina ${PD(1, 2, "mg", null, 50)} · fentanilo ${PD(1, 3, "µg", null, 50)} · etomidato ${PD(0.3, null, "mg", null, 2)} · midazolam ${PD(0.2, 0.3, "mg", null, 5)} · propofol ${PD(1, 4, "mg", null, 10)} · rocuronio ${PD(1, 1.2, "mg", null, 10)} · succinilcolina ${PD(KG < 10 ? 2 : 1, KG < 10 ? null : 2, "mg", null, 50)}. Detalle: ${LK("ped-secuencia-rapida-de-intubacion-pediatrica","SRI pediátrica")}.</p>`},
   {h:"Analgesia, sedación y antídotos", f:() => `<table><tr><th>Fármaco</th><th>Dosis a ${out(KG)} kg</th></tr>
<tr><td>Paracetamol IV 10 mg/mL</td><td>${KG < 10 ? PD(7.5, null, "mg", 1000, 10) : PD(15, null, "mg", 1000, 10)}</td></tr>
<tr><td>Metamizol IV lento 400 mg/mL</td><td>${PD(20, null, "mg", 2000, 400)}</td></tr>
<tr><td>Cloruro mórfico IV 10 mg/mL</td><td>${PD(0.05, 0.1, "mg", 15, 10)}, cada 10-20 min</td></tr>
<tr><td>Fentanilo IV 50 µg/mL (en 2-3 min)</td><td>${KG < 6 ? PD(0.5, 1, "µg", 50, 50) + " (&lt; 6 meses)" : PD(1, 2, "µg", KG < 40 ? 50 : 100, 50)}</td></tr>
<tr><td>Fentanilo IN</td><td>${PD(1.5, 2, "µg", 100, 50)}</td></tr>
<tr><td>Ketamina 50 mg/mL</td><td>IV ${PD(0.5, 2, "mg", 50, 50)} · IM ${PD(3, 5, "mg", 100, 50)} · IN 0,5-4 mg/kg</td></tr>
<tr><td>Midazolam 5 mg/mL</td><td>IV titulado ${PD(0.02, 0.1, "mg", KG < 40 ? 6 : 10, 5)} · IN ${PD(0.3, 0.5, "mg", 10, 5)}</td></tr>
<tr><td>Propofol 10 mg/mL (bolo lento)</td><td>${KG < 12 ? PD(1, 2, "mg", null, 10) + " (6 meses-2 años)" : PD(0.5, 1, "mg", null, 10) + " (&gt; 2 años)"}</td></tr>
<tr><td>Naloxona 0,4 mg/mL</td><td>Reversión completa ${KG >= 20 ? '<span class="v">2 mg = 5 mL</span> (≥ 20 kg)' : PD(0.1, null, "mg", 2, 0.4)} · depresión por opioide terapéutico ${PD(0.01, 0.02, "mg", null, 0.4)} cada 2-3 min</td></tr>
<tr><td>Flumazenilo 0,1 mg/mL</td><td>${PD(0.01, null, "mg", 0.2, 0.1)} en 15-30 s, repetible (total máx 1 mg). Solo benzodiacepina pura con compromiso</td></tr></table>${ADU()}`},
   {h:"Fluidos y vasoactivos", f:() => { const hs = KG <= 10 ? 4*KG : KG <= 20 ? 40 + 2*(KG-10) : 60 + (KG-20); return `<p>Basales (Holliday-Segar 4-2-1): <span class="v">${out(hs)} mL/h</span> (${out(hs*24)} mL/día).</p>
<p>Regla del 0,3 (adrenalina o noradrenalina): <span class="v">${out(0.3*KG)} mg</span> hasta 50 mL → 1 mL/h = 0,1 µg/kg/min (desde 0,05: 0,5 mL/h). Dobutamina: ${out(3*KG)} mg hasta 50 mL → 1 mL/h = 1 µg/kg/min (2-20). Milrinona: ${out(1.2*KG)} mg hasta 50 mL → 1 mL/h = 0,4 µg/kg/min (0,25-0,75).</p>`; }}
  ]
 }

});

/* ---------- LOTE 8b · Transporte de neonatos (21/11/2026) ---------- */
const NEOW = () => KG > 6 ? '<p class="mx">Con este peso no parece un neonato: revisa el peso seleccionado o usa las pautas pediátricas.</p>' : "";
const NLS = "ERC 2025 NLS (Newborn Life Support)";
const TET_NEO = () => { // ERC 2025 NLS, tabla 7
  const R = [[500,"2,5","6"],[750,"2,5","6,5"],[1000,"2,5","7"],[1250,"2,5","7,5"],[1500,"2,5-3","7,5"],[1750,"2,5-3","8"],[2000,"3","8,5"],[2500,"3","9"],[3000,"3-3,5","9,5"],[3500,"3,5","10"],[4000,"3,5","10,5"]];
  const g = KG*1000; let best = R[0]; for (const r of R) if (Math.abs(r[0]-g) < Math.abs(best[0]-g)) best = r;
  return best;
};

Object.assign(CHAPTERS, {

 "neonatos|Evaluación y monitorización": {
  upd:"21/11/2026",
  src:NLS + ": evaluación inicial, tabla 2, pulsioximetría preductal y posductal, cuidados tras la reanimación · " + CINTA + ", «Test de Silverman» y «Test de Apgar» · SEN, Recomendaciones sobre estándares del traslado neonatal en España (An Pediatr 2021).",
  blocks:[
   {h:"Valorar", b:`<p><b>Test de Silverman</b> (dificultad respiratoria del RN):</p>
<table><tr><th>Signo</th><th>0</th><th>1</th><th>2</th></tr>
<tr><td>Quejido espiratorio</td><td>No</td><td>Con fonendo</td><td>Audible</td></tr>
<tr><td>Aleteo nasal</td><td>No</td><td>Mínimo</td><td>Marcado</td></tr>
<tr><td>Tiraje intercostal</td><td>No</td><td>Débil</td><td>Marcado</td></tr>
<tr><td>Retracción xifoidea</td><td>No</td><td>Leve</td><td>Marcada</td></tr>
<tr><td>Disociación toracoabdominal</td><td>Sincronía</td><td>Retraso inspiratorio</td><td>Bamboleo</td></tr></table>
<p>0 sin dificultad · 1-3 leve · 4-6 moderada · ≥ 7 grave (bandas orientativas). ${LK("calc-apgar","Apgar")} al minuto 1 y 5: se registra, pero no decide la reanimación.</p>`},
   {h:"Tratar", f:() => `${NEOW()}<ol>
<li>Recoge: hora de nacimiento, EG, peso, Apgar, reanimación recibida; fiebre materna, rotura prolongada de bolsa, estreptococo B, diabetes, opiáceos o fármacos en el parto${S}.</li>
<li>Temperatura, glucemia, vía (periférica o umbilical) y monitor antes de salir (${LK("neo-termorregulacion","Termorregulación")}, ${LK("neo-glucemia-y-liquidos","Glucemia y líquidos")}).</li>
<li>Pulsioxímetro preductal (mano o muñeca derecha) y posductal (pie): una diferencia orienta a hipertensión pulmonar o cardiopatía (${LK("neo-cardiopatia-ductus-dependiente","Ductus-dependiente")}).</li>
<li>Vía aérea: estabilízala antes del traslado si va a hacer falta (${LK("neo-indicaciones-de-intubacion","Intubación")}); asegura el tubo y comprueba con capnografía.</li>
<li>Comunica el caso con el centro receptor antes de salir y durante el traslado.</li></ol>`},
   {h:"Monitorizar", b:`<p>FC y ECG, SpO2 pre y posductal, FR y Silverman, temperatura continua o frecuente (objetivo 36,5-37,5 °C), TA, glucemia, EtCO2 si está intubado; registro horario.</p>`},
   {h:"Notas", b:`<p>En el SUC, el traslado interhospitalario neonatal lo hace la USVA o el equipo del helicóptero; la incubadora va solo en el helicóptero. <b>UCI neonatal</b>: en Tenerife, HUNSC (La Candelaria) o HUC; en Gran Canaria, el Hospital Materno-Infantil.</p>`}
  ]
 },

 "neonatos|Termorregulación": {
  upd:"21/11/2026",
  src:NLS + ": «Thermal control», «Low resource or remote settings», «Thermal care» y «Therapeutic hypothermia».",
  blocks:[
   {h:"Valorar", b:`<p>Objetivo: <b>36,5-37,5 °C</b>. La hipotermia empeora la función respiratoria, sube las resistencias pulmonares y favorece acidosis, hipoglucemia y bradicardia. El riesgo es mayor en partos fuera del hospital, prematuros y recién nacidos de bajo peso. Evita también la hipertermia (≥ 38 °C).</p>`},
   {h:"Tratar", b:`<ol>
<li>Cierra ventanas y corrientes; ambiente a 23-25 °C si es &gt; 28 semanas, &gt; 25 °C si es ≤ 28 semanas. En la ambulancia, calefacción al máximo${S}.</li>
<li><b>≥ 32 semanas</b>: seca enseguida, quita las toallas mojadas, gorro y toallas secas. Si no necesita ayuda: piel con piel con la madre, tapados los dos.</li>
<li><b>&lt; 32 semanas</b>: seca solo la cabeza, gorro, y mete el cuerpo en una bolsa de polietileno <span class="w">sin secarlo</span>; fuente de calor.</li>
<li>Fuera del hospital, si está comprometido, es prematuro (&lt; 37 semanas) o pequeño: incubadora precalentada para el control térmico y el traslado (${LK("neo-incubadora-de-transporte","Incubadora")}). Sin incubadora: piel con piel, colchón térmico, mantas, bolsa de plástico en el prematuro.</li>
<li>Hipotermia tras el nacimiento: recalienta. Cuidado con la hipertermia al sumar varias medidas.</li>
<li><span class="w">Excepción</span>: encefalopatía hipóxico-isquémica candidata a hipotermia terapéutica (${LK("neo-encefalopatia-hipoxico-isquemica","EHI")}).</li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura frecuente o continua desde la reanimación hasta la estabilización; anótala al llegar (es indicador pronóstico y de calidad).</p>`},
   {h:"Notas", b:`<p>No hay evidencia para preferir un ritmo de recalentamiento rápido o lento.</p>`}
  ]
 },

 "neonatos|Incubadora de transporte": {
  upd:"21/11/2026",
  src:"Dräger Globe-Trotter GT5400, especificaciones técnicas (doc. 90 68 470, 15.06-2) · " + NLS + ", «Temperature control out of hospital» · Notas del SUC (la incubadora va solo en el helicóptero).",
  blocks:[
   {h:"Valorar", b:`<p><b>Dräger Globe-Trotter GT5400</b>: <span class="mx hit">en el SUC la lleva solo el helicóptero</span>. Sistema de transporte neonatal con incubadora, ventilador con monitor de O2, mezclador de gases, aspiración, humidificador, bolsa de reanimación y caudalímetro auxiliar de O2 (0-15 L/min).</p>
<ul><li>Peso del bebé: <b>hasta 10 kg</b>.</li>
<li>Temperatura de consigna: 21,5-38 °C, en pasos de 0,1 °C. Debe estar al menos 3 °C por encima de la ambiental (funciona con ambiente de 10 a 30 °C).</li>
<li>Calentamiento: unos 30 min.</li>
<li>Batería de plomo de 12 V: unos 90 min por batería con el calentador funcionando (consigna de 36 °C). La configuración aérea lleva una sola batería; la terrestre admite una segunda (≈ 3 h).</li>
<li>Recarga completa: unas 20 h, más si el controlador está encendido.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li><b>Precalienta</b> la incubadora antes de llegar al centro emisor (≈ 30 min).</li>
<li>Conéctala a la red (o a los 12 V del vehículo) siempre que puedas: la batería solo da ≈ 90 min.</li>
<li>Comprueba las botellas de O2 y aire, el mezclador, la aspiración y el ventilador antes de cargar al neonato.</li>
<li>Ajusta la consigna para mantener al neonato a 36,5-37,5 °C con la temperatura medida en el paciente${S}.</li>
<li>Sujeta al neonato con el arnés y fija tubos, vías y sensores antes de mover la incubadora${S}.</li>
<li>Sin incubadora (USVA terrestre): piel con piel, colchón térmico, mantas, bolsa de plástico si es prematuro, cabina caliente (${LK("neo-termorregulacion","Termorregulación")}).</li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura del paciente y de la incubadora (la pantalla se desvía ≤ 1 °C de la real), carga de batería, presión de las botellas, alarmas del ventilador.</p>`},
   {h:"Notas", b:`<p>El documento del proyecto es una ficha técnica; para el manejo detallado (menús, alarmas, ventilador integrado), consulta el manual de usuario del equipo.</p>`}
  ]
 },

 "neonatos|Glucemia y líquidos": {
  upd:"21/11/2026",
  src:NLS + ", «Glucose» y «Glucose management» · Manual MSD (profesional, web), «Hipoglucemia neonatal» · Osakidetza, GIDEP «Hipoglucemia» (fórmula del aporte y preparación de SG 10 %) · SAP, «Encefalopatía neonatal: estabilización previa al traslado» (2021).",
  blocks:[
   {h:"Valorar", b:`<p>Riesgo de hipoglucemia: prematuro, bajo peso, hijo de madre diabética, asfixia o reanimación, sepsis, hipotermia. Puede ser asintomática o dar temblor, hipotonía, letargia, apneas, mala succión o convulsiones. Tras la reanimación es frecuente tanto la hipo como la hiperglucemia.</p>`},
   {h:"Tratar", f:() => `${NEOW()}<ol>
<li>Glucemia precoz y repetida hasta que se estabilice. Tras la reanimación, mantén la glucemia en <b>≥ 47 mg/dL (2,6 mmol/L)</b> (NLS).</li>
<li>Glucemia baja: bolo de 2 mL/kg de SG 10 % (200 mg/kg) → <span class="v">${out(2*KG)} mL</span> en unos 10 min.</li>
<li>Después, perfusión de SG 10 % para aportar 4-8 mg/kg/min → <span class="v">${rngO(2.4*KG, 4.8*KG)} mL/h</span> (≈ 2,5-5 mL/kg/h).</li>
<li>Aporte (mg/kg/min) = % de glucosa × 10 × ritmo (mL/h) / (60 × peso).</li>
<li>Sin SG 10 %: 10 mL de glucosa al 50 % hasta 100 mL con SG 5 % (≈ 10 %), o 1 parte de G50 + 4 de SSF${S}.</li>
<li>EHI o asfixia: líquidos 40-60 mL/kg/día como máximo (${rngO(40*KG/24, 60*KG/24)} mL/h) con al menos 4 mg/kg/min de glucosa (SAP).</li></ol>`},
   {h:"Monitorizar", b:`<p>Glucemia a los 30 min de cada cambio y luego seriada; evita oscilaciones bruscas. Ritmo y vía (la extravasación de glucosa necrosa).</p>`},
   {h:"Notas", b:`<p>Hipoglucemia que no responde a aportes altos (10-12 mg/kg/min): hospitalaria (hidrocortisona, vía central). La hiperglucemia por estrés no se corrige durante la reanimación.</p>`}
  ]
 },

 "neonatos|Soporte respiratorio": {
  upd:"21/11/2026",
  src:NLS + ": tabla 3, «CPAP and PEEP», «Assisted ventilation devices», «Oxygen», tabla 4 y cuidados posreanimación · Hamilton T1, especificaciones técnicas SW 3.0.x (intervalos neonatales) · " + CINTA + ", «Test de Silverman».",
  blocks:[
   {h:"Valorar", b:`<p>Dificultad respiratoria: taquipnea, quejido, aleteo, tiraje, cianosis (${LK("neo-evaluacion-y-monitorizacion","Silverman")}). Causas: taquipnea transitoria, enfermedad de membrana hialina (prematuro), aspiración de meconio, neumonía o sepsis, neumotórax (${LK("neo-neumotorax-neonatal","Neumotórax")}), hernia diafragmática (${LK("neo-patologia-quirurgica-urgente","Quirúrgica")}), cardiopatía.</p>`},
   {h:"Tratar", f:() => `${NEOW()}<ol>
<li><b>O2 inicial</b>: 21 % si es ≥ 32 semanas; 30 % si es &lt; 32 semanas. Titula cada 30 s a la SpO2 objetivo (70-75 % a los 3 min, 80-85 % a los 5 min, 85-95 % a los 10 min) y luego evita hipoxia e hiperoxia.</li>
<li><b>CPAP 6 cmH2O</b> con mascarilla o interfaz nasal: en el &lt; 32 semanas con dificultad respiratoria y en el ≥ 32 semanas con dificultad que necesita O2.</li>
<li>Ventilación con presión positiva: PEEP 6, PIP de 25 (&lt; 32 semanas) o 30 cmH2O (≥ 32 semanas), ajustando a la excursión torácica y la FC; 30-40 por minuto.</li>
<li>Mejor T-pieza que bolsa autoinflable: la autoinflable no da CPAP aunque lleve válvula de PEEP.</li>
<li>Ventilación mecánica: Vt 4-8 mL/kg → <span class="v">${rngO(4*KG, 8*KG)} mL</span>. <span class="w">Evita la hipocapnia.</span> Hamilton T1 (helicóptero) en modo neonatal: peso 0,2-30 kg, Vt 2-300 mL, PEEP 3-25; nCPAP y alto flujo son opcionales.</li>
<li>No mejora o apneas: ${LK("neo-indicaciones-de-intubacion","Intubación")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2 pre y posductal, FC, Silverman, EtCO2 si está intubado, excursión torácica, distensión abdominal (SNG si hay ventilación con mascarilla prolongada)${S}.</p>`},
   {h:"Notas", b:`<p>Las insuflaciones sostenidas de más de 5 s no se recomiendan en el prematuro.</p>`}
  ]
 },

 "neonatos|Indicaciones de intubación": {
  upd:"21/11/2026",
  src:NLS + ": «Airway devices», «Tracheal tube», tabla 7 (TET por peso y EG), «Exhaled CO2» y «Video laryngoscopy».",
  blocks:[
   {h:"Valorar", b:`<p>Considera el TET (si hay material y destreza): ventilación con mascarilla o supraglótico ineficaz, ventilación prolongada, aspiración traqueal por obstrucción bajo las cuerdas, compresiones torácicas, y para el traslado con apneas o fallo respiratorio${S}. El <b>supraglótico</b> es alternativa válida si la intubación falla o no se domina.</p>`},
   {h:"Tratar", f:() => { const t = TET_NEO(); return `${NEOW()}<p>A ${out(KG)} kg (fila más próxima: ${t[0]} g): TET <span class="v">${t[1]}</span> · <span class="v">${t[2]} cm</span> por boca (nasal: 1 cm más).</p>
<table><tr><th>Peso (g)</th><th>EG (sem)</th><th>TET (mm)</th><th>Oral (cm)</th></tr>
<tr><td>500</td><td>23-24</td><td>2,5</td><td>6</td></tr><tr><td>1.000</td><td>27-29</td><td>2,5</td><td>7</td></tr><tr><td>1.500</td><td>30-32</td><td>2,5-3</td><td>7,5</td></tr><tr><td>2.000</td><td>35-36</td><td>3</td><td>8,5</td></tr><tr><td>2.500</td><td>36-37</td><td>3</td><td>9</td></tr><tr><td>3.000</td><td>37-39</td><td>3-3,5</td><td>9,5</td></tr><tr><td>3.500</td><td>39-41</td><td>3,5</td><td>10</td></tr><tr><td>4.000</td><td>41-43</td><td>3,5</td><td>10,5</td></tr></table>
<ol><li>Videolaringoscopio si lo hay; laringoscopio directo como reserva. Ten a mano tubos de un número más y uno menos.</li>
<li>Confirma con CO2 espirado y clínica. <span class="w">Puede no detectar CO2 con gasto cardiaco bajo o nulo</span>: antes de retirarlo, revisa la posición con laringoscopia.</li>
<li>Con compresiones: sigue con 3:1 también tras intubar.</li>
<li>Fija el tubo y anota los centímetros; radiografía en el hospital.</li></ol>`; }},
   {h:"Monitorizar", b:`<p>EtCO2, SpO2, FC, excursión torácica; volumen espirado de 4-8 mL/kg si hay monitor de función respiratoria.</p>`},
   {h:"Notas", b:`<p>Las reglas por peso o EG son menos exactas en los más pequeños. Premedicación para la intubación no urgente: protocolo neonatal del centro${S}.</p>`}
  ]
 },

 "neonatos|Neumotórax neonatal": {
  upd:"21/11/2026",
  src:"Manual MSD (profesional, web), «Síndromes de fuga de aire pulmonar» · Osakidetza, GIDEP «Neumotórax» (punción en 2.º EIC LMC; drenaje 8-10 Fr en el RN) · " + NLS + " (neumotórax como causa de mala respuesta).",
  blocks:[
   {h:"Valorar", b:`<p>Más frecuente con pulmones rígidos o ventilación con presión positiva: prematuro con SDR, aspiración de meconio, reanimación con presiones altas. Empeoran la taquipnea, el quejido y la cianosis; el murmullo disminuye y el hemitórax afectado aumenta de tamaño. <b>A tensión</b>: colapso circulatorio (bradicardia, hipotensión, desaturación brusca). Transiluminación o ecografía si están disponibles${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Neumotórax a tensión o con compromiso: <b>punción con aguja</b> sin esperar a la radiografía.
 <ul><li>2.º espacio intercostal, línea medioclavicular, por encima de la costilla inferior (GIDEP). Alternativa: 4.º-5.º espacio, línea axilar anterior${S}.</li>
 <li>Angiocatéter de 22-24 G con llave de tres pasos y jeringa: aspira hasta que deje de salir aire${S}.</li></ul></li>
<li>Después, drenaje pleural (8-10 Fr en el RN) en el hospital o por el equipo que lo domine.</li>
<li>Sin compromiso: O2 y vigilancia; evita presiones altas.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2, FC, TA, simetría del murmullo; recidiva tras la punción, sobre todo con ventilación mecánica.</p>`},
   {h:"Notas", b:`<p>Tamaño del angiocatéter y vía alternativa: práctica clínica (asterisco). La aspiración con aguja y el tubo de tórax se comparan en una revisión Cochrane sin una superioridad clara.</p>`}
  ]
 },

 "neonatos|Surfactante": {
  upd:"21/11/2026",
  src:NLS + ": «Supraglottic airway devices» (surfactante por supraglótico, Cochrane 2024) y «CPAP for infants &lt;32 weeks» · Notas del SUC (no lleva surfactante).",
  blocks:[
   {h:"Valorar", b:`<p>Prematuro con síndrome de dificultad respiratoria (membrana hialina): quejido, tiraje y necesidad creciente de O2 con CPAP. Es el candidato al surfactante${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li><span class="w">El SUC no lleva surfactante</span>: lo administra el equipo neonatal (por TET o con técnicas mínimamente invasivas)${S}.</li>
<li>Mientras: CPAP 6 cmH2O desde el inicio y O2 titulado a la SpO2 objetivo (${LK("neo-soporte-respiratorio","Soporte respiratorio")}); mejor CPAP precoz que intubar de entrada en el prematuro que respira.</li>
<li>Traslado precoz a una unidad neonatal de nivel adecuado; avisa del aumento de las necesidades de O2.</li></ol>`},
   {h:"Monitorizar", b:`<p>FiO2 necesaria, Silverman, SpO2, EtCO2 si está intubado; riesgo de neumotórax.</p>`},
   {h:"Notas", b:`<p>Dar el surfactante por supraglótico parece tan eficaz como por TET (revisión Cochrane 2024 citada por el NLS).</p>`}
  ]
 },

 "neonatos|Shock neonatal": {
  upd:"21/11/2026",
  src:NLS + ", «Intravascular volume replacement» · SAP, «Encefalopatía neonatal: estabilización previa al traslado» (inestabilidad, expansión, inotrópicos) · Maternidad Escuela UFRJ, protocolo «Choque» neonatal (expansión en el prematuro) · AEP, Pediamécum «Dopamina» · " + CINTA + " (regla del 0,3).",
  blocks:[
   {h:"Valorar", b:`<p>FC &gt; 180, relleno capilar &gt; 3 s, pulsos débiles, hipotensión (SAP). Causas: hipovolemia (pérdida de sangre, a veces oculta), sepsis, asfixia, neumotórax, cardiopatía (${LK("neo-cardiopatia-ductus-dependiente","Ductus-dependiente")}: si no responde a volumen o hay diferencia pre y posductal).</p>`},
   {h:"Tratar", f:() => `${NEOW()}<ol>
<li>Ventilación y oxigenación adecuadas; temperatura; glucemia y calcio.</li>
<li><b>Expansión</b>: SSF 10 mL/kg → <span class="v">${out(10*KG)} mL</span> en 10-20 min, reevaluando; sangre O Rh negativo si hay pérdida. En el prematuro, más lenta (10 mL/kg en 30 min) y con menos volumen total: los bolos grandes y rápidos se asocian a hemorragia intraventricular y pulmonar.</li>
<li><b>Inotrópicos</b> si no responde:
 <ul><li>Dobutamina 5-10 µg/kg/min: peso × 3 = ${out(3*KG)} mg hasta 50 mL → 1 mL/h = 1 µg/kg/min → <span class="v">5-10 mL/h</span>.</li>
 <li>Adrenalina 0,03-0,05 µg/kg/min (SAP): peso × 0,3 = ${out(0.3*KG)} mg hasta 50 mL → 1 mL/h = 0,1 µg/kg/min → <span class="v">0,3-0,5 mL/h</span>.</li>
 <li>Dopamina 5-20 µg/kg/min (Pediamécum).</li></ul></li>
<li>Sospecha de sepsis: antibiótico en el hospital (ampicilina 75 mg/kg + cefotaxima 50 mg/kg en &lt; 1 mes, SEUP); <span class="w">el SUC no lo lleva</span>. Preaviso.</li></ol>`},
   {h:"Monitorizar", b:`<p>FC (objetivo 110-160), relleno capilar, TA media (40-60 mmHg según EG; SAP), diuresis, lactato si lo hay, glucemia, temperatura.</p>`},
   {h:"Notas", b:`<p>Dosis de adrenalina para el neonato inestable: SAP (contexto de encefalopatía). La regla del 0,3 es la de la cinta.</p>`}
  ]
 },

 "neonatos|Alteraciones de la frecuencia cardiaca": {
  upd:"21/11/2026",
  src:NLS + ": tabla 2, «Circulation» y «Newborn life support or paediatric life support?» · ERC 2025 PLS, taquiarritmias (adenosina, cardioversión) · " + CINTA + " (hielo en la cara del lactante).",
  blocks:[
   {h:"Valorar", b:`<p><b>Bradicardia</b>: en el RN casi siempre es hipoxia; FC &lt; 100 indica ventilación inadecuada. <b>Taquicardia</b>: sinusal (fiebre, dolor, hipovolemia, anemia) o TSV (FC fija muy alta, a menudo &gt; 220, sin variabilidad)${S}. <b>Bloqueo AV congénito</b>: bradicardia fija; sospecha si hay lupus materno${S}.</p>`},
   {h:"Tratar", f:() => `${NEOW()}<ol>
<li><b>Bradicardia</b>: abre la vía aérea y ventila bien antes que nada (${LK("ped-rcp-neonatal","RCP neonatal")}). FC &lt; 60 tras 30 s de ventilación eficaz: compresiones 3:1 y adrenalina 10-30 µg/kg (${rngO(0.01*KG, 0.03*KG)} mg).</li>
<li><b>TSV estable</b>: hielo en la cara; adenosina en bolo rápido con lavado ${PD(0.1, 0.2, "mg", 6, 3, "adenosina 6 mg/2 mL")} → tras ≥ 1 min ${PD(0.3, null, "mg", 12, 3)}, con ECG en marcha. Para medir volúmenes tan pequeños, diluye${S}.</li>
<li><b>TSV inestable</b>: cardioversión sincronizada 1 → 2 → 4 J/kg (${out(KG)} → ${out(2*KG)} → ${out(4*KG)} J), con sedoanalgesia.</li>
<li>Bloqueo AV completo con mala perfusión: soporte, adrenalina; marcapasos transcutáneo en casos seleccionados (PLS).</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo (más fiable que el pulsioxímetro para la FC en los primeros minutos), SpO2, perfusión, TA.</p>`},
   {h:"Notas", b:`<p>Tras el alta hospitalaria y en las arritmias conocidas, el ERC considera razonable usar el algoritmo pediátrico (PLS).</p>`}
  ]
 },

 "neonatos|Cardiopatía ductus-dependiente": {
  upd:"21/11/2026",
  src:"AEP, Pediamécum «Alprostadil» (indicaciones, dosis de inicio y mantenimiento) · UNC, guía de perfusión de alprostadil 2021 (apnea) · " + NLS + " (SpO2 posductal) · Notas del SUC (no lleva prostaglandina E1).",
  blocks:[
   {h:"Valorar", b:`<p>Neonato, a menudo de días o semanas, que empeora al cerrarse el ductus:</p>
<ul><li><b>Flujo pulmonar ductus-dependiente</b>: cianosis importante sin respuesta al O2 (test de hiperoxia).</li>
<li><b>Flujo sistémico ductus-dependiente</b>: bajo gasto, pulsos débiles (sobre todo femorales), acidosis, shock; ± soplo.</li>
<li>Diferencia de SpO2 pre y posductal${S}.</li></ul>`},
   {h:"Tratar", f:() => `${NEOW()}<ol>
<li>O2 con prudencia: <span class="w">evita la hiperoxia y la hiperventilación</span>, que cierran el ductus o desequilibran los flujos; objetivo de SpO2 en torno a 75-85 %${S}.</li>
<li><b>Prostaglandina E1 (alprostadil)</b> ante la sospecha, sin esperar a la ecocardiografía: inicio 0,05-0,1 µg/kg/min (máx 0,4); mantenimiento 0,01-0,05 µg/kg/min (Pediamécum). <span class="w">El SUC no la lleva</span>: si va a trasladar, que la inicie el centro emisor.</li>
<li>Con PGE1: <b>apnea</b> (dosis-dependiente, en la primera hora, más en &lt; 2 kg), fiebre, hipotensión. Prepara ventilación; valora intubar antes de un traslado largo${S}.</li>
<li>Shock: volumen prudente e inotrópico (${LK("neo-shock-neonatal","Shock neonatal")}); glucemia, calcio.</li>
<li>Traslado a un centro con cardiología pediátrica y UCI neonatal (Tenerife: HUNSC o HUC; Gran Canaria: Materno-Infantil); avisa antes.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2 pre y posductal, pulsos femorales, TA en las cuatro extremidades${S}, FR y apneas, temperatura, glucemia.</p>`},
   {h:"Notas", b:`<p>La respuesta a la PGE1 suele verse en 30 min-2 h. El drenaje venoso pulmonar anómalo total obstructivo no responde.</p>`}
  ]
 },

 "neonatos|Convulsiones neonatales": {
  upd:"21/11/2026",
  src:"AEP, Protocolos «Crisis neonatales» (2022) · Osakidetza, GIDEP «Convulsión» (fenobarbital IV en el neonato y su dilución) · Cochrane CD014967 (fenobarbital frente a levetiracetam) · " + CINTA + " (fenobarbital de elección en neonatos; piridoxina).",
  blocks:[
   {h:"Valorar", b:`<p>Son a menudo sutiles (chupeteo, pedaleo, desviación ocular, apneas) o focales clónicas y tónicas, y muchas son solo eléctricas. Causa más frecuente: encefalopatía hipóxico-isquémica (40-45 %); también ictus, hemorragia, infección del SNC, hipoglucemia, hipocalcemia, hiponatremia, metabolopatías y abstinencia${S}.</p>`},
   {h:"Tratar", f:() => `${NEOW()}<ol>
<li>ABC, O2, ventilación si hay apneas. <b>Glucemia</b>: si está baja, SG 10 % 2 mL/kg (${out(2*KG)} mL). Calcio y natremia en el hospital.</li>
<li><b>Fenobarbital</b> (primera línea en el neonato): ${PD(20, null, "mg", 300, 20, "dilución a 20 mg/mL (vial de 200 mg/1 mL + 9 mL de agua destilada)")} en 10-20 min; es decir, 1 mL/kg de la dilución. Si sigue, otra carga de 10-20 mg/kg. Estado en el SUC: ${SUCY} <span class="mx">(por confirmar)</span>.</li>
<li>Segunda línea: levetiracetam ${PD(40, 60, "mg", null, 100, "levetiracetam 500 mg/5 mL")} IV en 15 min.</li>
<li>Refractaria: midazolam 0,1 mg/kg (${out(0.1*KG)} mg) y perfusión${S}; piridoxina 50-100 mg IV (prueba diagnóstica y terapéutica).</li>
<li>EHI asociada: ${LK("neo-encefalopatia-hipoxico-isquemica","EHI")}; no la calientes.</li></ol>`},
   {h:"Monitorizar", b:`<p>Apneas y depresión respiratoria (fenobarbital), TA, glucemia, temperatura; describe y cronometra las crisis.</p>`},
   {h:"Notas", b:`<p>El fenobarbital controla las crisis neonatales mejor que el levetiracetam (Cochrane, confianza moderada). Fuera del periodo neonatal: ${LK("ped-convulsiones-pediatricas","Convulsiones pediátricas")}.</p>`}
  ]
 },

 "neonatos|Encefalopatía hipóxico-isquémica": {
  upd:"21/11/2026",
  src:NLS + ": «Therapeutic hypothermia», «Thermal care», «Glucose management» y «Oxygenation & ventilation» · SAP, «Encefalopatía neonatal: estabilización previa al traslado» (2021) · Bol Soc Pediatr Aragón (2019), protocolo de sospecha de EHI y transporte (enfriamiento pasivo).",
  blocks:[
   {h:"Valorar", b:`<p>Antecedente de asfixia (reanimación prolongada, Apgar bajo, acidosis) y encefalopatía moderada-grave: letargia o coma, hipotonía, reflejos débiles o ausentes, convulsiones. <b>Emergencia neurológica: la ventana de la hipotermia terapéutica son las primeras 6 h de vida.</b></p>`},
   {h:"Tratar", f:() => `${NEOW()}<ol>
<li>Contacta pronto con la UCI neonatal receptora (Tenerife: HUNSC o HUC; Gran Canaria: Materno-Infantil) para la hipotermia; anota la hora de nacimiento.</li>
<li><b>Temperatura</b>: <span class="w">no calientes</span>. Hipotermia pasiva (apaga las fuentes de calor) con temperatura rectal continua para llegar a 33-34 °C; si el equipo lo permite, enfriamiento activo servocontrolado. <span class="w">Evita la hipertermia</span>: cada grado de más empeora mucho el pronóstico.</li>
<li>Oxigenación y ventilación: titula el O2 (evita hipoxia e hiperoxia) y busca normocapnia; <span class="w">evita la hipocapnia</span>. Vigila la hipertensión pulmonar con la SpO2 posductal.</li>
<li>Hemodinámica (SAP): hipovolemia, SSF 10 mL/kg en 20 min (${out(10*KG)} mL); inotrópicos: dobutamina 5-10 o adrenalina 0,03-0,05 µg/kg/min (${LK("neo-shock-neonatal","Shock neonatal")}).</li>
<li>Glucemia ≥ 47 mg/dL sin oscilaciones; líquidos 40-60 mL/kg/día (${rngO(40*KG/24, 60*KG/24)} mL/h) con ≥ 4 mg/kg/min de glucosa.</li>
<li>Convulsiones: ${LK("neo-convulsiones-neonatales","Convulsiones neonatales")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura rectal continua (objetivo 33-34 °C si es candidato), SpO2 pre y posductal, EtCO2, TA media (40-60 mmHg según EG), FC (110-160, puede bajar con el frío), glucemia, crisis.</p>`},
   {h:"Notas", b:`<p>La hipotermia terapéutica se aplica a RN de ≥ 36 semanas${S} con EHI moderada-grave, empieza antes de las 6 h, dura 72 h a 33-34 °C y se hace con protocolo en una UCI neonatal; aplicada mal puede dañar. No está indicada de rutina en la EHI leve.</p>`}
  ]
 },

 "neonatos|Prematuro": {
  upd:"21/11/2026",
  src:NLS + ": temperatura y bolsa de polietileno (&lt; 32 semanas), cordón (pinzamiento diferido; no ordeñar en &lt; 28 semanas), tabla 3 (PIP, PEEP, O2), insuflaciones sostenidas, volumen y límites de viabilidad.",
  blocks:[
   {h:"Valorar", b:`<p>&lt; 37 semanas; las recomendaciones del NLS usan &lt; 32 semanas como corte práctico. Riesgos: hipotermia, SDR, apneas, hipoglucemia, hemorragia intraventricular, sepsis. La hipotonía es habitual y la respiración puede ser muy sutil.</p>`},
   {h:"Tratar", f:() => `${NEOW()}<ol>
<li><b>Calor</b>: ambiente &gt; 25 °C si es ≤ 28 semanas; bolsa de polietileno sin secar y gorro; fuente de calor; incubadora precalentada para el traslado (${LK("neo-termorregulacion","Termorregulación")}).</li>
<li><b>Cordón</b>: pinzamiento diferido si se puede (más largo, mejor); <span class="w">no ordeñes el cordón en &lt; 28 semanas</span>. Si necesita reanimación, pinza antes de 30 s.</li>
<li><b>Respiración</b>: CPAP 6 cmH2O si respira con dificultad; si hay que ventilar, PIP 25 cmH2O, PEEP 6, O2 30 %, y sube la presión si el tórax no se mueve. <span class="w">Sin insuflaciones sostenidas de más de 5 s.</span> Evita SpO2 &lt; 80 % y bradicardia a los 5 min.</li>
<li>Estimulación suave; nada de maniobras vigorosas.</li>
<li><b>Volumen</b>: rara vez hace falta; si se da, despacio (10 mL/kg en 30 min → ${out(10*KG)} mL)${S}: los bolos grandes y rápidos se asocian a hemorragias intraventriculares y pulmonares.</li>
<li>Glucemia precoz (${LK("neo-glucemia-y-liquidos","Glucemia y líquidos")}).</li></ol>`},
   {h:"Monitorizar", b:`<p>Temperatura, SpO2 (titula el O2 cada 30 s), FC, apneas, glucemia, excursión torácica.</p>`},
   {h:"Notas", b:`<p>Las recomendaciones se basan sobre todo en niños de más de 25 semanas. Abstenerse de reanimar puede ser razonable con mortalidad prevista muy alta (p. ej., &lt; 22 semanas o &lt; 350 g); ante la duda y sin hablarlo antes con los padres, se empieza la reanimación.</p>`}
  ]
 },

 "neonatos|Patología quirúrgica urgente": {
  upd:"21/11/2026",
  src:"Manual MSD (profesional, web), «Generalidades sobre las anomalías digestivas congénitas» y «Hernia diafragmática» · Canberra Health Services, guía «Neonatal Surgery» (sonda de Replogle) · Práctica clínica consolidada (asterisco) para las medidas de transporte.",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Hernia diafragmática</b>: dificultad respiratoria grave al nacer, abdomen excavado, ruidos cardiacos desplazados (85 % izquierda); hipoplasia pulmonar e hipertensión pulmonar.</li>
<li><b>Defectos de pared</b>: gastrosquisis (intestino sin membrana) y onfalocele (con membrana).</li>
<li><b>Atresia de esófago</b>: salivación espumosa, atragantamiento con la toma, sonda que no pasa.</li>
<li><b>Obstrucción intestinal</b>: dificultad para comer, distensión, vómitos (biliosos = urgencia), no expulsa meconio.</li>
<li><b>Mielomeningocele</b>: defecto dorsal con o sin membrana.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li><b>Hernia diafragmática</b>: <span class="w">no ventiles con mascarilla</span> (distiende el intestino del tórax): IOT precoz${S}; sonda orogástrica de aspiración; ventilación suave con presiones bajas${S}; SpO2 preductal.</li>
<li><b>Gastrosquisis u onfalocele</b>: cubre el intestino con bolsa o film estéril sin comprimir, en decúbito lateral para no acodar los vasos${S}; sonda gástrica; fluidos y calor (pierde mucho agua y temperatura)${S}. Si el intestino se ve oscuro, aviso inmediato a cirugía.</li>
<li><b>Atresia de esófago</b>: sonda de doble luz (Replogle) en el fondo de saco con aspiración continua, cabecero elevado; evita ventilar con mascarilla si puedes${S}.</li>
<li><b>Obstrucción</b>: dieta absoluta, sonda gástrica abierta, fluidos IV${S}.</li>
<li><b>Mielomeningocele</b>: decúbito prono, apósito estéril húmedo con SSF templado, material sin látex${S}.</li>
<li>Derivación precoz a un centro con cirugía neonatal; glucemia y temperatura siempre (${LK("neo-glucemia-y-liquidos","Glucemia")}, ${LK("neo-termorregulacion","Termorregulación")}).</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2 pre y posductal, temperatura, glucemia, perfusión de las vísceras expuestas, débito de la sonda.</p>`},
   {h:"Notas", b:`<p>Las medidas de transporte de este capítulo son práctica clínica sin documento del proyecto: confírmalas con el centro receptor.</p>`}
  ]
 },

 "neonatos|Fármacos en neonatología": {
  upd:"21/11/2026",
  src:NLS + " (adrenalina, glucosa, volumen; bicarbonato y naloxona retirados) · SEUP, «Lactante febril» (antibióticos &lt; 1 mes) · AEP, Pediamécum «Alprostadil» y «Dopamina» · Osakidetza, GIDEP «Convulsión» (fenobarbital) · ERC 2025 PLS (adenosina) · " + CINTA + " (fentanilo &lt; 6 meses, regla del 0,3) · Notas del SUC.",
  blocks:[
   {h:"Dosis al peso seleccionado", f:() => `${NEOW()}<table><tr><th>Fármaco</th><th>Dosis a ${out(KG)} kg</th><th>SUC</th></tr>
<tr><td>Adrenalina IV/IO (RCP)</td><td>10-30 µg/kg → <span class="v">${rngO(0.01*KG, 0.03*KG)} mg = ${rngO(0.1*KG, 0.3*KG)} mL</span> de 1:10.000, cada 4 min</td><td>${SUCY}</td></tr>
<tr><td>Adrenalina intratraqueal</td><td>100 µg/kg → <span class="v">${out(KG)} mL</span> de 1:10.000</td><td>${SUCY}</td></tr>
<tr><td>SG 10 % (hipoglucemia)</td><td>2 mL/kg → <span class="v">${out(2*KG)} mL</span>; perfusión 4-8 mg/kg/min ≈ ${rngO(2.4*KG, 4.8*KG)} mL/h</td><td>Preparar desde G50${S}</td></tr>
<tr><td>Volumen (SSF o sangre O Rh−)</td><td>10 mL/kg → <span class="v">${out(10*KG)} mL</span></td><td>${SUCY}</td></tr>
<tr><td>Fenobarbital</td><td>20 mg/kg → <span class="v">${out(20*KG)} mg</span> (1 mL/kg de la dilución a 20 mg/mL)</td><td>${SUCY} <span class="mx">(por confirmar)</span></td></tr>
<tr><td>Levetiracetam</td><td>40-60 mg/kg → ${rngO(40*KG, 60*KG)} mg</td><td>${SUCY}</td></tr>
<tr><td>Adenosina</td><td>0,1-0,2 → 0,3 mg/kg → ${rngO(0.1*KG, 0.2*KG)} → ${out(0.3*KG)} mg</td><td>${SUCY}</td></tr>
<tr><td>Fentanilo IV (&lt; 6 meses)</td><td>0,5-1 µg/kg → ${rngO(0.5*KG, KG)} µg</td><td>${SUCY}</td></tr>
<tr><td>Dobutamina</td><td>5-10 µg/kg/min: ${out(3*KG)} mg hasta 50 mL → 5-10 mL/h</td><td>${SUCY} <span class="mx">(por confirmar)</span></td></tr>
<tr><td>Adrenalina en perfusión</td><td>${out(0.3*KG)} mg hasta 50 mL → 1 mL/h = 0,1 µg/kg/min</td><td>${SUCY}</td></tr>
<tr><td>Dopamina</td><td>5-20 µg/kg/min</td><td>${SUCY} <span class="mx">(por confirmar)</span></td></tr>
<tr><td>Alprostadil (PGE1)</td><td>Inicio 0,05-0,1 µg/kg/min; mantenimiento 0,01-0,05</td><td>${SUCN}</td></tr>
<tr><td>Ampicilina + cefotaxima (&lt; 1 mes)</td><td>75 mg/kg (${out(75*KG)} mg) + 50 mg/kg (${out(50*KG)} mg)</td><td>${SUCN}</td></tr>
<tr><td>Aciclovir (sospecha de VHS)</td><td>20 mg/kg → ${out(20*KG)} mg</td><td>${SUCN}</td></tr>
<tr><td>Surfactante</td><td>Equipo neonatal</td><td>${SUCN}</td></tr></table>`},
   {h:"Notas", b:`<p><span class="w">Bicarbonato y naloxona ya no se recomiendan en la reanimación neonatal</span> (ERC 2025). Volúmenes muy pequeños: diluye y usa jeringas de 1 mL${S}. Presentaciones de levetiracetam y adenosina: tu hoja de fármacos; las que constan como «no consta» están por confirmar en la unidad.</p>`}
  ]
 }

});

/* ---------- LOTE 9a · Abdomen e infecciones (21/11/2026) ---------- */
const SUCAB = '<span class="w">El SUC no lleva antibióticos para esto</span> (solo los del Código Politrauma): antibiótico en el hospital; preaviso si hay sepsis.';

Object.assign(CHAPTERS, {

 "patologias|Dolor abdominal agudo": {
  upd:"21/11/2026",
  src:"TMU, cap. 4.2 (dolor abdominal agudo: causas graves, signos de alarma, fluidoterapia, analgesia, antieméticos, antibioterapia, observación) · Tu hoja de fármacos (analgesia y antieméticos).",
  blocks:[
   {h:"Valorar", b:`<p><b>Causas graves</b>: peritonitis (inflamación, perforación o isquemia de una víscera), obstrucción intestinal, biliar o ureteral, pancreatitis, isquemia mesentérica, disección o rotura de aneurisma de aorta abdominal, hernia incarcerada, ginecológica (ectópico roto, torsión ovárica), trauma.</p>
<p><b>Origen extraabdominal</b>: SCA (sobre todo inferior), pericarditis, neumonía, compresión radicular; <b>metabólico</b>: cetoacidosis, crisis addisoniana, porfiria, hipercalcemia.</p>
<p><b>Alarma</b>: inicio súbito, intenso o &gt; 6 h, hipotensión o shock, irritación peritoneal, dolor desproporcionado a la exploración, edad avanzada, inmunodepresión.</p>`},
   {h:"Tratar", b:`<ol>
<li>ABC, monitor, vía gruesa, ECG de 12 derivaciones (descarta SCA), glucemia. Mujer en edad fértil: piensa en embarazo ectópico${S}.</li>
<li><b>Fluidos</b>: PAS &lt; 100 mmHg → SSF <span class="v">1.000 mL</span> en 15-30 min; reevalúa.</li>
<li><b>Analgesia sin demora</b>: no está justificado retrasarla por miedo a enmascarar el cuadro. Metamizol <span class="v">2 g</span> IV, paracetamol <span class="v">1 g</span>, dexketoprofeno <span class="v">50 mg</span>; si no basta, opioide (fentanilo, ${LK("pat-sedoanalgesia","Sedoanalgesia")}; el TMU cita morfina 2 mg IV o meperidina 50-100 mg).</li>
<li><b>Vómitos</b>: metoclopramida <span class="v">10 mg</span> IV; <span class="w">no si sospechas obstrucción</span>: entonces ondansetrón <span class="v">4 mg</span> (4-8 mg).</li>
<li>Dieta absoluta; SNG si hay vómitos importantes o íleo.</li>
<li>Fiebre, sepsis o peritonitis: ${LK("pat-sepsis-y-shock-septico","Sepsis")}. ${SUCAB}</li>
<li>Sospecha de aorta: ${LK("pat-sindrome-aortico-agudo","Síndrome aórtico")}; de isquemia: ${LK("pat-isquemia-mesenterica","Isquemia mesentérica")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, perfusión, dolor (EVA), signos peritoneales, diuresis.</p>`},
   {h:"Traslado", b:`<p>Hospital con cirugía general. Inestabilidad que no responde a fluidos o irritación peritoneal: valoración quirúrgica urgente (preaviso).</p>`},
   {h:"Notas", b:`<p>Si la valoración inicial no es concluyente y el paciente está estable, el TMU recomienda observación hospitalaria cuando el dolor persiste o es desproporcionado, en ancianos, con factores de riesgo de isquemia mesentérica o inmunodepresión.</p>`}
  ]
 },

 "patologias|Hemorragia digestiva": {
  upd:"21/11/2026",
  src:"TMU, cap. 4.4 (hemorragia digestiva aguda: oxigenoterapia, fluidoterapia, transfusión, vía aérea, terlipresina, somatostatina, IBP, eritromicina, tablas 4.4-1 y 4.4-2).",
  blocks:[
   {h:"Valorar", b:`<p>Hematemesis, posos de café, melenas o rectorragia con repercusión. Gravedad por la clínica (tabla 4.4-1 del TMU):</p>
<table><tr><th>Clase</th><th>Pérdida</th><th>FC</th><th>PA</th><th>Mental</th></tr>
<tr><td>I</td><td>&lt; 750 mL (&lt; 15 %)</td><td>&lt; 100</td><td>Normal</td><td>Ligera ansiedad</td></tr>
<tr><td>II</td><td>750-1.500 (15-30 %)</td><td>&gt; 100</td><td>Normal</td><td>Ansioso</td></tr>
<tr><td>III</td><td>1.500-2.000 (30-40 %)</td><td>&gt; 120</td><td>Baja</td><td>Confusión</td></tr>
<tr><td>IV</td><td>&gt; 2.000 (&gt; 40 %)</td><td>&gt; 140</td><td>Baja</td><td>Bajo nivel de conciencia</td></tr></table>
<p>Sospecha de <b>origen varicoso</b>: cirrosis o hepatopatía conocida, estigmas de hepatopatía.</p>`},
   {h:"Tratar", b:`<ol>
<li>O2 (gafas 2-3 L/min si hay hipovolemia grave), monitor, <b>dos vías gruesas</b>.</li>
<li><b>Vía aérea</b>: IOT si hay hemorragia masiva, broncoaspiración o Glasgow ≤ 8 (${LK("pat-secuencia-rapida-de-intubacion","SRI")}).</li>
<li><b>Fluidos</b> en hipovolemia grave: cristaloide <span class="v">500 mL cada 20-30 min</span> hasta PAS de 100 mmHg (<b>90 mmHg si sospechas varices</b>). Hemorragia activa con shock: sangre 0 negativo en cuanto se pueda y valoración quirúrgica.</li>
<li><b>Varicosa</b> (cirrótico o sospecha): terlipresina <span class="v">2 mg</span> IV cada 4 h; segunda línea, somatostatina <span class="v">250 µg</span> IV en bolo y luego 3 mg en 500 mL de SSF a 41 mL/h. La USVA lleva somatostatina (1 vial con disolvente); la terlipresina no está en el ampulario.</li>
<li><b>No varicosa</b> de riesgo: omeprazol o pantoprazol <span class="v">80 mg</span> IV en bolo y luego 8 mg/h (5 amp de 40 mg en 200 mL de SSF a 8 mL/h). La USVA lleva 2 viales de pantoprazol de 40 mg: justo el bolo.</li>
<li>Anticoagulados: anota el fármaco y la hora de la última dosis; reversión en el hospital${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>FC, TA, índice de shock, perfusión, conciencia, diuresis, débito (vómitos y heces), SpO2.</p>`},
   {h:"Traslado", b:`<p>Hospital con endoscopia urgente: en las primeras 24 h, en 12 h si es varicosa, o urgente en la HDA grave una vez estabilizado. Preaviso si hay shock (sangre y endoscopista).</p>`},
   {h:"Notas", b:`<p>Transfusión hospitalaria con objetivo de Hb 7-8 g/dL (en la varicosa, en torno a 7 para no subir la presión portal). Eritromicina 250 mg 30-45 min antes de la endoscopia en el sangrado activo. Glasgow-Blatchford 0-1: bajo riesgo.</p>`}
  ]
 },

 "patologias|Pancreatitis aguda": {
  upd:"21/11/2026",
  src:"TMU, cap. 4.9 (pancreatitis aguda: fluidoterapia con Ringer lactato, diuresis, oxigenoterapia, gravedad de Atlanta 2013, score de Marshall).",
  blocks:[
   {h:"Valorar", b:`<p>Dolor epigástrico intenso, a menudo en cinturón hacia la espalda, con náuseas y vómitos; antecedente de litiasis biliar o alcohol${S}. Gravedad (Atlanta 2013): leve sin fallo orgánico; moderada con fallo transitorio (&lt; 48 h) o complicaciones locales; grave con fallo orgánico persistente (&gt; 48 h). En la calle: busca shock, hipoxemia y oliguria.</p>`},
   {h:"Tratar", f:() => `<ol>
<li>ABC, O2 si hay hipoxemia, monitor, vía gruesa, ECG (descarta SCA), glucemia.</li>
<li><b>Fluidos</b>: Ringer lactato, bolo inicial de 5-10 mL/kg/h → <span class="v">${rngO(5*KG, 10*KG)} mL/h</span>; después 3.000-3.500 mL/día (hasta 4 L). Ajusta en cardiópatas, renales o hipertensos.</li>
<li>Analgesia escalonada: paracetamol o metamizol y, si no basta, opioide (fentanilo)${S}.</li>
<li>Antiemético: ondansetrón o metoclopramida; SNG si hay íleo o vómitos persistentes${S}.</li>
<li>Shock: ${LK("pat-shock-abordaje-inicial","Shock")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, SpO2, diuresis (objetivo &gt; 0,5 mL/kg/h), dolor, glucemia.</p>`},
   {h:"Notas", b:`<p>Score de Marshall (respiratorio, renal, cardiovascular) para el fallo orgánico: hospitalario. El TMU no detalla aquí la analgesia: la pauta escalonada es práctica clínica (asterisco).</p>`}
  ]
 },

 "patologias|Cólico biliar y colecistitis": {
  upd:"21/11/2026",
  src:"TMU, cap. 4.11 (patología biliar aguda: analgesia, antieméticos, antibioterapia por gravedad) · Tu hoja de fármacos.",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Cólico biliar</b>: dolor en hipocondrio derecho o epigastrio tras comidas, que cede en horas, sin fiebre.</li>
<li><b>Colecistitis</b>: dolor persistente, Murphy positivo, fiebre.</li>
<li><b>Colangitis</b>: fiebre, ictericia y dolor (tríada de Charcot)${S}; con hipotensión y confusión, sepsis biliar grave.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li>Vía, fluidos, monitor; ECG si hay dudas con un SCA inferior${S}.</li>
<li><b>Analgesia</b>: dexketoprofeno <span class="v">50 mg</span> IV o IM (repetible cada 8 h). Si no cede: opioide (el TMU cita meperidina 50-100 mg; tu hoja, fentanilo).</li>
<li><b>Antiemético</b>: metoclopramida <span class="v">10 mg</span> IV (cada 8 h).</li>
<li>Colecistitis o colangitis con sepsis: ${LK("pat-sepsis-y-shock-septico","Sepsis")}. ${SUCAB}</li></ol>`},
   {h:"Monitorizar", b:`<p>Dolor, temperatura, TA, FC, conciencia (colangitis), diuresis.</p>`},
   {h:"Traslado", b:`<p>Colecistitis y colangitis: hospital con cirugía y endoscopia (CPRE). Cólico biliar que cede, sin fiebre ni ictericia: valoración hospitalaria no urgente${S}.</p>`},
   {h:"Notas", b:`<p>Pauta antibiótica hospitalaria del TMU sin sepsis y comunitaria: cefotaxima 1-2 g/8 h, ceftriaxona 1-2 g/día o piperacilina-tazobactam; con sepsis, carbapenem asociado.</p>`}
  ]
 },

 "patologias|Cólico renal": {
  upd:"21/11/2026",
  src:"TMU, cap. 5.4 (cólico nefrítico: analgesia AINE, opiáceos, lidocaína en refractarios, antieméticos) · Tu hoja de fármacos.",
  blocks:[
   {h:"Valorar", b:`<p>Dolor lumbar brusco, cólico, que irradia a ingle o genitales, con inquietud, náuseas, vómitos y hematuria.</p>
<p><b>Alarma</b>${S}: fiebre (obstrucción infectada: urgencia urológica), anuria, monorreno o trasplantado, dolor que no cede, y en mayores de 50 años un aneurisma de aorta que simula un cólico.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>AINE</b>: dexketoprofeno <span class="v">50 mg</span> IM o IV, diclofenaco 75 mg IM, ketorolaco 30 mg o metamizol <span class="v">2 g</span> IV o IM.</li>
<li>A los 15-20 min, si persiste: <b>opioide</b> (el TMU cita morfina 2,5-5 mg SC o IV o meperidina 50-100 mg; tu hoja, fentanilo). AINE + opioide es mejor que cada uno por separado.</li>
<li>Refractario: lidocaína 1,5 mg/kg IV → <span class="v">${out(1.5*KG)} mg</span> (TMU).</li>
<li>Vómitos: metoclopramida <span class="v">10 mg</span> IM o IV.</li>
<li>Fiebre o sepsis: ${LK("pat-infeccion-urinaria-grave","ITU grave")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Dolor (EVA), temperatura, TA, diuresis.</p>`},
   {h:"Traslado", b:`<p>Traslada si hay fiebre, anuria, monorreno, dolor refractario, edad avanzada con dudas diagnósticas o embarazo${S}. Cólico simple que cede: puede quedarse con analgesia oral y control${S}.</p>`},
   {h:"Notas", b:`<p>El TMU repite la analgesia cada 4-6 h si hace falta.</p>`}
  ]
 },

 "patologias|Obstrucción intestinal": {
  upd:"21/11/2026",
  src:"TMU, cap. 4.6 (íleo: fluidoterapia, analgesia, antieméticos, contraindicación de la metoclopramida, SNG, antibioterapia) y cap. 4.2 (causas graves).",
  blocks:[
   {h:"Valorar", b:`<p>Dolor cólico, distensión, vómitos (fecaloideos en la baja), ausencia de gases y heces. Antecedente de cirugía abdominal (bridas), hernias o neoplasia. <b>Estrangulación</b>: dolor continuo, fiebre, taquicardia, irritación peritoneal, hernia dolorosa no reductible${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Vía, fluidos (deshidratación y tercer espacio), monitor; potasio en el hospital.</li>
<li>Dieta absoluta y <b>SNG</b> abierta si hay distensión o vómitos (${LK("tec-sondaje-gastrico","Sondaje gástrico")}).</li>
<li>Analgesia: metamizol <span class="v">2 g</span> IV; opioide si no basta${S}.</li>
<li>Antiemético: ondansetrón <span class="v">4 mg</span>. <span class="w">Metoclopramida contraindicada en la obstrucción completa.</span></li>
<li>Fiebre, sepsis o peritonitis: ${LK("pat-sepsis-y-shock-septico","Sepsis")}. ${SUCAB}</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, diuresis, débito de la SNG, signos peritoneales.</p>`},
   {h:"Traslado", b:`<p>Hospital con cirugía general; preaviso si hay sospecha de estrangulación o shock.</p>`},
   {h:"Notas", b:`<p>Fluidos de mantenimiento del TMU en el íleo: glucosalino 2.500 mL/día con potasio.</p>`}
  ]
 },

 "patologias|Isquemia mesentérica": {
  upd:"21/11/2026",
  src:"TMU, cap. 4.2 (isquemia mesentérica entre las causas graves; factores de riesgo de oclusión vascular mesentérica; dolor desproporcionado) · Práctica clínica consolidada (asterisco) para el manejo.",
  blocks:[
   {h:"Valorar", b:`<p><b>Dolor abdominal intenso y desproporcionado a una exploración casi normal</b>. Factores de riesgo: FA, SCA reciente, valvulopatía, insuficiencia cardiaca, aterosclerosis, hipotensión prolongada, estados de hipercoagulabilidad. Tardíos: distensión, rectorragia, irritación peritoneal, shock, acidosis láctica${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>ABC, O2, monitor, ECG (busca FA), vía gruesa.</li>
<li>Fluidos para corregir la hipovolemia${S}.</li>
<li>Analgesia con opioide sin demora${S} (${LK("pat-sedoanalgesia","Sedoanalgesia")}).</li>
<li>Shock: si necesitas vasopresor, el que menos comprometa la perfusión esplácnica, a la menor dosis${S}.</li>
<li>Anticoagulación, angio-TC y revascularización: hospitalarias${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Dolor, TA, FC, perfusión, ritmo cardiaco.</p>`},
   {h:"Traslado", b:`<p>Hospital con cirugía, radiología intervencionista y cirugía vascular; preaviso. Es tiempo-dependiente${S}.</p>`},
   {h:"Notas", b:`<p>Manejo sin documento específico del proyecto: el TMU solo la cita entre las causas graves de dolor abdominal.</p>`}
  ]
 },

 "patologias|Náuseas y vómitos": {
  upd:"21/11/2026",
  src:"TMU, caps. 4.2 y 4.6 (metoclopramida, ondansetrón, contraindicación en la obstrucción) y cap. 9.5 (gastroenteritis: fluidoterapia) · Tu hoja de fármacos (antieméticos).",
  blocks:[
   {h:"Valorar", b:`<p>Busca la causa antes que el síntoma: SCA inferior, HTIC o ictus de fosa posterior, cetoacidosis, embarazo, obstrucción intestinal, intoxicaciones (digoxina, paracetamol), vértigo, uremia, hipercalcemia${S}. Repercusión: deshidratación, alteraciones iónicas, broncoaspiración.</p>`},
   {h:"Tratar", b:`<ol>
<li>Glucemia, ECG si hay factores de riesgo o dolor torácico o epigástrico${S}.</li>
<li><b>Ondansetrón</b> <span class="v">4 mg</span> IV (TMU: 4-8 mg); cuidado con el QT largo${S}.</li>
<li><b>Metoclopramida</b> <span class="v">10 mg</span> IV lenta. <span class="w">No en la obstrucción intestinal</span>. Puede dar distonía aguda (${LK("pat-distonia-aguda","Distonía aguda")}).</li>
<li>Deshidratación: SSF o cristaloide balanceado${S}; en la gastroenteritis, el TMU pauta glucosalino 3.000-3.500 mL/día con potasio.</li>
<li>Bajo nivel de conciencia con vómitos: protege la vía aérea (lateral, aspiración, IOT si hace falta).</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, diuresis, conciencia, glucemia.</p>`},
   {h:"Notas", b:`<p>En la embarazada y en el paciente con HTIC, el antiemético no sustituye al tratamiento de la causa${S}.</p>`}
  ]
 },

 "patologias|Fiebre: abordaje inicial": {
  upd:"21/11/2026",
  src:"TMU, cap. 9.7 (sepsis y shock séptico) y cap. 9.8 (riesgo de microorganismos resistentes) · Calculadoras qSOFA y NEWS2 de esta app · Notas del SUC (antibióticos).",
  blocks:[
   {h:"Valorar", b:`<p>Lo primero: <b>¿hay sepsis?</b> Hipotensión, taquipnea, alteración de la conciencia, mala perfusión, oliguria (${LK("calc-qsofa","qSOFA")}, ${LK("calc-news2","NEWS2")}). Después, el foco: respiratorio, urinario, abdominal, piel y partes blandas, SNC (rigidez, petequias), catéteres o prótesis.</p>
<p><b>Alto riesgo</b>${S}: neutropenia o quimioterapia reciente, esplenectomía, inmunodepresión, anciano frágil, petequias o púrpura, viaje reciente a zona de paludismo.</p>`},
   {h:"Tratar", b:`<ol>
<li>ABCDE, constantes completas, glucemia, temperatura.</li>
<li>Sepsis o shock: ${LK("pat-sepsis-y-shock-septico","Sepsis y shock séptico")}. ${SUCAB}</li>
<li>Petequias o rigidez de nuca: ${LK("pat-sindrome-meningeo","Síndrome meníngeo")}.</li>
<li>Antitérmico si hay malestar: paracetamol <span class="v">1 g</span> IV o metamizol <span class="v">2 g</span> (vigila la TA).</li>
<li>Pide a la familia el informe de la quimioterapia, la última analítica y el tratamiento antibiótico previo${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, FR, SpO2, conciencia, perfusión, diuresis; reevalúa tras bajar la fiebre.</p>`},
   {h:"Traslado", b:`<p>Traslada con sepsis, alto riesgo o foco grave; preaviso si hay shock o neutropenia febril${S}.</p>`},
   {h:"Notas", b:`<p>Niño: ${LK("ped-fiebre-en-el-nino","Fiebre en el niño")}.</p>`}
  ]
 },

 "patologias|Meningitis": {
  upd:"21/11/2026",
  src:"TMU, cap. 9.1 (meningitis aguda: microorganismos por grupo de riesgo, punción lumbar, tabla 9.1-1 de tratamiento específico) · Capítulo «Síndrome meníngeo» de esta app · Notas del SUC (sin ceftriaxona).",
  blocks:[
   {h:"Valorar", b:`<p>Fiebre, cefalea, rigidez de nuca, alteración de la conciencia; petequias o púrpura (meningococo). LCR purulento: neumococo y meningococo sobre todo. Mayores de 50 años, inmunodeprimidos o con comorbilidad: añade <i>Listeria</i>.</p>`},
   {h:"Tratar", b:`<ol>
<li>Manejo inicial, protección del equipo, convulsiones e HIC: ${LK("pat-sindrome-meningeo","Síndrome meníngeo")}.</li>
<li>El antibiótico no se retrasa por la TC ni por la punción: en cuanto se sospeche, en el hospital${S}. ${SUCAB}</li>
<li>Shock: ${LK("pat-sepsis-y-shock-septico","Sepsis")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>GCS, pupilas, convulsiones, TA, perfusión, extensión de la púrpura.</p>`},
   {h:"Traslado", b:`<p>Hospital útil con UCI; preaviso. Avisa del riesgo de meningococo para la quimioprofilaxis de los contactos y del equipo${S}.</p>`},
   {h:"Notas", b:`<p>Tratamiento específico del TMU: neumococo, cefotaxima 2 g/4-6 h o ceftriaxona 2 g/12 h; meningococo, ceftriaxona 2 g/12 h; <i>Listeria</i>, ampicilina 2 g/4 h + gentamicina.</p>`}
  ]
 },

 "patologias|Infección urinaria grave": {
  upd:"21/11/2026",
  src:"TMU, cap. 9.4 (pielonefritis y prostatitis aguda: urocultivo previo, criterios de ingreso, ceftriaxona, sepsis) · Notas del SUC (antibióticos).",
  blocks:[
   {h:"Valorar", b:`<p>Fiebre, escalofríos, dolor lumbar o puñopercusión positiva, síndrome miccional; en el anciano, a menudo solo confusión o caídas${S}. Gravedad: sepsis, obstrucción de la vía urinaria (litiasis, sonda), embarazo, varón con prostatitis, inmunodepresión.</p>`},
   {h:"Tratar", b:`<ol>
<li>ABCDE, fluidos; sepsis: ${LK("pat-sepsis-y-shock-septico","Sepsis y shock séptico")}.</li>
<li>Antibiótico tras el urocultivo, en el hospital (el TMU pone la primera dosis parenteral en urgencias: ceftriaxona 1 g IV). ${SUCAB}</li>
<li>Fiebre con cólico u obstrucción: <b>urgencia urológica</b> (necesita derivar la orina)${S}.</li>
<li>Sonda vesical obstruida: cámbiala${S} (${LK("tec-sondaje-vesical","Sondaje vesical")}).</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, temperatura, conciencia, diuresis.</p>`},
   {h:"Traslado", b:`<p>Traslada con sepsis, obstrucción, embarazo, inmunodepresión, intolerancia oral o comorbilidad. Mujer joven sin comorbilidad ni sepsis: puede tratarse en domicilio tras la primera dosis y observación (TMU).</p>`},
   {h:"Notas", b:`<p>Alergia a betalactámicos (TMU): gentamicina 3 mg/kg/día o amikacina 15-20 mg/kg/día. El SUC lleva gentamicina por el Código Politrauma; su uso fuera de ese contexto, según el protocolo del servicio.</p>`}
  ]
 },

 "patologias|Infecciones graves de partes blandas": {
  upd:"21/11/2026",
  src:"TMU, cap. 9.6 (infecciones de piel y partes blandas: gravedad, infección necrosante, antibioterapia empírica) · Notas del SUC (antibióticos).",
  blocks:[
   {h:"Valorar", b:`<p><b>Infección necrosante</b> (fascitis, miositis, gangrena gaseosa): <b>dolor desproporcionado</b> a lo que se ve, edema más allá del eritema, ampollas o piel violácea, crepitación, anestesia de la zona, rápida progresión y sepsis${S}. Localización perineal (Fournier) o facial: más grave.</p>`},
   {h:"Tratar", b:`<ol>
<li>ABCDE, fluidos; sepsis o shock: ${LK("pat-sepsis-y-shock-septico","Sepsis y shock séptico")}.</li>
<li>Marca los bordes del eritema con la hora para ver la progresión${S}.</li>
<li>Analgesia opioide sin demora${S}.</li>
<li>Sospecha de necrosante: <b>cirugía urgente</b> (desbridamiento) + antibiótico de amplio espectro en el hospital. ${SUCAB}</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, perfusión, dolor, progresión de los bordes, conciencia.</p>`},
   {h:"Traslado", b:`<p>Hospital con cirugía (general, plástica o según localización) y UCI; preaviso${S}.</p>`},
   {h:"Notas", b:`<p>Celulitis con comorbilidad o gravedad (TMU): cloxacilina o cefazolina IV ± ceftriaxona o cefotaxima. La cefazolina del SUC está pensada para las fracturas abiertas (Código Politrauma).</p>`}
  ]
 }

});

/* ---------- LOTE 9b · Obstetricia y otros (21/11/2026) ---------- */
Object.assign(CHAPTERS, {

 "patologias|Parto extrahospitalario": {
  upd:"21/11/2026",
  src:"INGESA (061 Ceuta), «Atención al parto en el medio extrahospitalario» (material, cordón, alumbramiento) y Manual de atención al parto en el ámbito extrahospitalario · SERGAS, «Urgencias obstétricas» (alumbramiento dirigido) · Manual MSD, «Control del parto vaginal espontáneo» · ERC 2025 NLS (cordón y RN).",
  blocks:[
   {h:"Valorar", b:`<p><b>Parto inminente</b>: contracciones muy seguidas, ganas de empujar, cabeza visible en la vulva (coronación). Ahí no se traslada: se atiende el parto${S}. Pide la cartilla maternal: EG, gemelar, presentación, estreptococo B, placenta previa, cesárea anterior${S}.</p>
<p>Riesgo: pretérmino, presentación no cefálica, gemelar, líquido teñido, sangrado, preeclampsia${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Lugar caliente y seguro; prepara material: pinzas de cordón, tijeras, sondas de aspiración neonatal, guantes y paños estériles, toallas y gorro, y la reanimación neonatal lista (${LK("ped-rcp-neonatal","RCP neonatal")}).</li>
<li>Madre semiincorporada. Acompaña la salida de la cabeza sin traccionar, controlando para que no salga de golpe${S}.</li>
<li><b>Circular de cordón</b>: deslízala por encima de la cabeza; si no se puede y aprieta, pinza dos veces y corta entre las pinzas.</li>
<li>Hombros: ligera tracción hacia abajo para el anterior y hacia arriba para el posterior${S}.</li>
<li>RN: sécalo, piel con piel y tápalos a los dos. Si no necesita ayuda, pinza el cordón tras al menos 60 s (NLS); si necesita reanimación, antes de 30 s.</li>
<li><b>Alumbramiento</b>: <span class="w">el SUC no lleva oxitocina</span>, así que espera el alumbramiento espontáneo con el RN al pecho, que ayuda a contraer el útero${S}. No tires del cordón con fuerza; si la placenta no sale, traslada sin forzarla${S}. Si sale, revisa que esté completa, guárdala para el hospital y haz masaje del fondo uterino${S}.</li>
<li>Donde la haya (hospital, otro recurso): alumbramiento dirigido con oxitocina <span class="v">10 UI</span> IM (o 5 UI IV).</li>
<li>Anota la hora de nacimiento, Apgar y lo ocurrido.</li></ol>`},
   {h:"Monitorizar", b:`<p>Madre: TA, FC, sangrado y tono uterino (útero contraído bajo el ombligo). RN: respiración, FC, temperatura, color.</p>`},
   {h:"Traslado", b:`<p>Madre y RN juntos al hospital con maternidad. Si el parto no es inminente, traslado en decúbito lateral izquierdo${S}. Prematuro o RN comprometido: hospital con UCI neonatal (${LK("neo-evaluacion-y-monitorizacion","Neonatos")}).</p>`},
   {h:"Notas", b:`<p>Distocia de hombros, nalgas o prolapso de cordón: pide ayuda y prioriza el traslado salvo expulsivo en curso${S}. Hemorragia tras el parto: ${LK("pat-hemorragia-posparto","Hemorragia posparto")}.</p>`}
  ]
 },

 "patologias|Hemorragia posparto": {
  upd:"21/11/2026",
  src:"HUVN (Granada), Protocolo de hemorragia posparto 2023 (oxitocina, carbetocina, tranexámico hasta 24 h) · Asturias, protocolo de hemorragia posparto (oxitocina en bolo, carbetocina, ácido tranexámico 1 g) · ERC 2025, circunstancias especiales (ácido tranexámico 1 g en la hemorragia obstétrica) · Manual MSD, «Hemorragia posparto».",
  blocks:[
   {h:"Valorar", b:`<p>Sangrado abundante tras el parto, útero blando y por encima del ombligo, taquicardia, hipotensión (tardía en la gestante). Causas, las 4 T${S}: <b>tono</b> (atonía, la más frecuente), <b>trauma</b> (desgarros), <b>tejido</b> (restos placentarios) y <b>trombina</b> (coagulopatía).</p>`},
   {h:"Tratar", b:`<ol>
<li>Pide ayuda y preaviso; dos vías gruesas, O2, monitor.</li>
<li><b>Masaje uterino</b> bimanual o sobre el fondo, mantenido; vacía la vejiga${S}.</li>
<li><span class="w">El SUC no lleva uterotónicos</span> (ni oxitocina, ni carbetocina, ni misoprostol, ni metilergometrina): en la USVA, masaje uterino, ácido tranexámico y traslado rápido con preaviso.</li>
<li>Referencia hospitalaria: <b>oxitocina</b> 5 UI IV en bolo lento (nunca en menos de 30 s) o 10 UI IM, seguida de perfusión${S}; alternativa, carbetocina 100 µg IV (en ≥ 30 s) o IM.</li>
<li><b>Ácido tranexámico</b> <span class="v">1 g</span> IV en 10 min (2 amp de 500 mg); repetible. ${SUCY}.</li>
<li>Fluidos con prudencia y hemoderivados en el hospital; calor.</li>
<li>Desgarros visibles: compresión directa${S}. Restos o placenta retenida: obstetra.</li>
<li>Shock: ${LK("pat-shock-abordaje-inicial","Shock")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Pérdida estimada (pesa las compresas), tono uterino, TA, FC, índice de shock, conciencia, diuresis.</p>`},
   {h:"Traslado", b:`<p>Hospital con obstetricia, anestesia y banco de sangre; preaviso de hemorragia obstétrica masiva.</p>`},
   {h:"Notas", b:`<p>Otros uterotónicos hospitalarios: misoprostol 800 µg, metilergometrina (contraindicada en la HTA) y carboprost. El ácido tranexámico puede darse hasta 24 h después del parto según el protocolo de Granada.</p>`}
  ]
 },

 "patologias|Preeclampsia y eclampsia": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.2 (crisis hipertensiva: preeclampsia-eclampsia, objetivos de PA, sulfato de magnesio, labetalol, hidralazina) · ERC 2025, circunstancias especiales, «4P» (preeclampsia: HTA grave 160/110, sulfato de magnesio 4 g y 1 g/h; toxicidad por magnesio) · Tu hoja de fármacos (MgSO4 1,5 g/10 mL).",
  blocks:[
   {h:"Valorar", b:`<p>Gestante de más de 20 semanas o puérpera con HTA y cefalea, alteraciones visuales, dolor epigástrico o en hipocondrio derecho, edema de pulmón, oliguria o convulsiones (eclampsia). <b>HTA grave: ≥ 160/110 mmHg</b>; trátala de inmediato. HELLP: hemólisis, enzimas hepáticas altas y plaquetas bajas.</p>`},
   {h:"Tratar", b:`<ol>
<li>Decúbito lateral izquierdo, O2, monitor, vía; protege la vía aérea si convulsiona.</li>
<li><b>Sulfato de magnesio</b> (trata y previene la eclampsia; no es un antihipertensivo):
 <ul><li>TMU: carga de <span class="v">6 g</span> (4 amp de 1,5 g) en 100 mL de SG 5 % en 15-20 min y luego 1-2 g/h (4 amp en 200 mL de SG 5 % a 35-65 mL/h).</li>
 <li>ERC: <span class="v">4 g</span> IV en 5-15 min y luego 1 g/h durante 24 h.</li></ul></li>
<li><b>Antihipertensivo</b> si PA ≥ 160/110 (objetivo &lt; 160/110 antes y durante el parto; &lt; 150/100 en el posparto o con plaquetas &lt; 100.000):
 <ul><li>Labetalol 100 mg/20 mL: <span class="v">20 mg = 4 mL</span> en 2 min; luego 20-80 mg cada 10 min (máx 300 mg/día) o perfusión de 0,5-2 mg/min. ${SUCY}.</li>
 <li>Hidralazina 10-20 mg IV, repetible cada 4-6 h. ${SUCN}.</li></ul></li>
<li>Convulsión que no cede con el magnesio: benzodiacepina (${LK("pat-convulsiones-y-estatus-epileptico","Convulsiones")})${S}.</li>
<li>Edema de pulmón: ${LK("pat-insuficiencia-cardiaca-aguda-y-eap","ICA y EAP")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA cada 5-15 min, FR, reflejos rotulianos, conciencia, diuresis y SpO2. <b>Toxicidad por magnesio</b>: hiporreflexia, depresión respiratoria, bradicardia, PCR. Antídoto: cloruro cálcico 10 % <span class="v">10 mL</span> IV (lo lleva el SUC).</p>`},
   {h:"Traslado", b:`<p>Hospital con obstetricia y UCI; preaviso. El tratamiento definitivo es terminar la gestación.</p>`},
   {h:"Notas", b:`<p><b>Discrepancia</b>: dosis de carga de magnesio de 6 g en 15-20 min (TMU) frente a 4 g en 5-15 min (ERC); mantenimiento de 1-2 g/h frente a 1 g/h. El cloruro cálcico como antídoto viene en la tabla de fármacos del ERC.</p>`}
  ]
 },

 "patologias|Trauma en la embarazada": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., cap. 12 «Trauma en el embarazo y violencia doméstica» (tabla 12-4, inmunoglobulina anti-Rh, cesárea perimortem, violencia doméstica) · ERC 2025, circunstancias especiales (PCR en la embarazada) · Capítulo «PCR en la embarazada» de esta app.",
  blocks:[
   {h:"Valorar", b:`<p>Dos pacientes: <b>primero la madre</b>; el feto puede estar comprometido aunque la madre parezca estable. Busca desprendimiento de placenta (dolor, útero duro, sangrado vaginal), rotura uterina, rotura de membranas y embolia de líquido amniótico. Piensa en violencia doméstica si las lesiones no cuadran con lo que cuentan.</p>`},
   {h:"Tratar", b:`<ol>
<li>xABCDE como en cualquier trauma (${LK("pat-trauma-grave","Trauma grave")}).</li>
<li><b>Más de 20 semanas</b> (o fondo uterino por encima del ombligo): decúbito lateral izquierdo o desplazamiento manual del útero a la izquierda; con inmovilización, inclina el tablero${S}.</li>
<li>Fluidos y transfusión para corregir y prevenir el shock: la hipotensión aparece tarde en la gestante y el feto sufre antes.</li>
<li>PA ≥ 160/110: ${LK("pat-preeclampsia-y-eclampsia","Preeclampsia")}.</li>
<li>Sangrado vaginal: trata la hipotensión y avisa a obstetricia.</li>
<li>PCR: ${LK("pat-pcr-en-la-embarazada","PCR en la embarazada")}; la histerotomía de reanimación tiene más opciones en los primeros 4-5 min.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, perfusión, dolor y tono uterino, sangrado vaginal, movimientos fetales; monitorización fetal desde las 20 semanas en cuanto se pueda.</p>`},
   {h:"Traslado", b:`<p>Centro de trauma con obstetricia; si no lo hay cerca, estabiliza y traslado precoz.</p>`},
   {h:"Notas", b:`<p>Gestante Rh negativa con trauma: inmunoglobulina anti-Rh en las primeras 72 h salvo lesión lejos del útero (hospitalaria). Documenta y comunica la sospecha de violencia doméstica.</p>`}
  ]
 },

 "patologias|Hemorragia en la gestante": {
  upd:"21/11/2026",
  src:"ERC 2025, circunstancias especiales, «4P» (complicaciones placentarias y uterinas; ectópico roto) · ATLS 10.ª ed., cap. 12 (desprendimiento de placenta, coagulopatía) · TMU, cap. 4.2 (ectópico roto entre las causas graves de dolor abdominal).",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Primer trimestre</b>: embarazo ectópico roto (dolor abdominal, sangrado escaso, shock; a veces sin saber que está embarazada), aborto.</li>
<li><b>Tercer trimestre</b>: <b>placenta previa</b> (sangrado indoloro, rojo) y <b>desprendimiento de placenta</b> (dolor, útero duro, sangrado que puede ser oculto, sufrimiento fetal, coagulopatía).</li>
<li>Rotura uterina (cesárea previa), placenta acreta.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li>Decúbito lateral izquierdo si &gt; 20 semanas; O2, dos vías gruesas, monitor.</li>
<li>Shock: fluidos y hemoderivados precoces; ácido tranexámico <span class="v">1 g</span> IV en la hemorragia${S} (${LK("pat-shock-abordaje-inicial","Shock")}).</li>
<li><span class="w">No hagas tacto vaginal</span> en el sangrado del tercer trimestre (puede ser una placenta previa)${S}.</li>
<li>Mujer en edad fértil con dolor abdominal y shock: ectópico hasta que se demuestre lo contrario${S}; sin ecógrafo en la USVA, el diagnóstico es clínico.</li>
<li>Preaviso a obstetricia y anestesia: suele acabar en cirugía urgente.</li></ol>`},
   {h:"Monitorizar", b:`<p>TA, FC, perfusión, sangrado visible, dolor y tono uterino, movimientos fetales.</p>`},
   {h:"Traslado", b:`<p>Hospital con obstetricia, quirófano y banco de sangre.</p>`},
   {h:"Notas", b:`<p>El desprendimiento extenso y la embolia de líquido amniótico pueden dar una CID brusca (ATLS).</p>`}
  ]
 },

 "patologias|Paciente agitado": {
  upd:"21/11/2026",
  src:"TMU, cap. 11.1 (agitación psicomotriz: abordaje verbal, contención mecánica y aspectos legales, haloperidol, droperidol, midazolam, olanzapina, ketamina) · Tu hoja de fármacos (agitación).",
  blocks:[
   {h:"Valorar", b:`<p>Descarta primero <b>causa orgánica</b>: hipoglucemia, hipoxia, TCE, infección, intoxicación o abstinencia, retención urinaria, dolor${S}. Delirium agitado (hipertermia, taquicardia, estimulantes): riesgo de muerte súbita (${LK("pat-estimulantes-y-drogas-de-abuso","Estimulantes")}).</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Seguridad</b> primero: tu salida libre, fuerzas de seguridad si hay violencia.</li>
<li><b>Abordaje verbal</b>: actitud empática, sin desafiar ni juzgar; ofrece bebida o comida; «medicaliza» (tomar el pulso, la TA).</li>
<li>Si colabora, medicación oral: haloperidol 5 mg (50 gotas) y/o diazepam 10 mg; o olanzapina bucodispersable 10 mg y/o lorazepam 1-2 mg.</li>
<li><b>IM</b>: haloperidol <span class="v">5 mg</span>, repetible cada 20-30 min hasta 2-3 dosis; si persiste, añade midazolam <span class="v">5 mg</span> IM (pueden ir en la misma jeringa). Olanzapina 10 mg IM en la agitación psiquiátrica.</li>
<li><b>Extremadamente violento o delirium agitado</b>: ketamina IM 4-6 mg/kg → <span class="v">${rngO(Math.min(4*KG, 400), Math.min(6*KG, 400))} mg</span> (máx 400 mg), inicio en &lt; 5 min. Prepárate para la vía aérea.</li>
<li>Contención mecánica si no cede: decisión médica, personal entrenado, lo más breve posible. Si se prolonga (orientativamente &gt; 24 h), comunicación al juez.</li></ol>`},
   {h:"Monitorizar", b:`<p>Tras sedar: SpO2, FR, EtCO2 si puedes, FC, TA, temperatura, glucemia, QT (antipsicóticos).</p>`},
   {h:"Notas", b:`<p>Droperidol (0,625-1,25 mg IM) es más rápido pero alarga el QT. La ketamina puede dar un despertar disfórico (midazolam a dosis bajas), taquicardia, HTA y, rara vez, laringoespasmo.</p>`}
  ]
 },

 "patologias|Riesgo suicida": {
  upd:"21/11/2026",
  src:"TMU, cap. 11.3 (intento de suicidio: medidas de protección, entrevista, criterios de valoración psiquiátrica urgente, tabla 11.3-1 Sad Persons modificada).",
  blocks:[
   {h:"Valorar", b:`<p>Pregunta abiertamente por la ideación suicida: preguntar no la induce${S}. Valora la gravedad del intento: letalidad del método, posibilidad de ser descubierto, planificación o impulsividad, finalidad, alivio o no al ser salvado.</p>
<p><b>Sad Persons modificada</b> (TMU):</p>
<table><tr><th>Ítem</th><th>Pts</th></tr>
<tr><td>Sexo masculino</td><td>1</td></tr><tr><td>Edad &lt; 19 o &gt; 45</td><td>1</td></tr><tr><td>Depresión o desesperanza</td><td>2</td></tr><tr><td>Tentativas previas o seguimiento psiquiátrico</td><td>1</td></tr><tr><td>Alcohol o drogas</td><td>1</td></tr><tr><td>Pérdida de pensamiento racional</td><td>2</td></tr><tr><td>Separado, divorciado o viudo</td><td>1</td></tr><tr><td>Plan organizado o potencialmente letal</td><td>2</td></tr><tr><td>Sin apoyo social</td><td>1</td></tr><tr><td>Persistencia de la ideación</td><td>2</td></tr></table>
<p>≤ 5: puede valorarse de forma ambulatoria. ≥ 6: valoración urgente por salud mental.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Protección</b>: vigilancia estrecha, retira objetos peligrosos, no lo dejes solo (tampoco en el baño). Contención si es violento o hay riesgo de autolesión (${LK("pat-paciente-agitado","Paciente agitado")}).</li>
<li>Estabilización orgánica: intoxicación (${LK("pat-intoxicado-abordaje-general","Intoxicado")}), lesiones.</li>
<li>Entrevista a solas, tranquila, empática; no banalices la tentativa ni critiques. Contrasta con la familia.</li>
<li><b>Valoración psiquiátrica urgente</b> si: plan establecido, persistencia de la ideación, método violento, psicopatología grave, tóxicos con otros factores, poco apoyo, enfermedad crónica invalidante o conductas suicidas previas.</li>
<li>Rechaza el traslado con riesgo alto: ${LK("pat-capacidad-para-rechazar-el-traslado","Capacidad para rechazar el traslado")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Conducta, constantes si hay intoxicación, acompañamiento continuo durante el traslado.</p>`},
   {h:"Notas", b:`<p>Escribe la historia en términos descriptivos. Nunca restes importancia a una tentativa aparentemente impulsiva o manipulativa.</p>`}
  ]
 },

 "patologias|Capacidad para rechazar el traslado": {
  upd:"21/11/2026",
  src:"Ley 41/2002, básica reguladora de la autonomía del paciente (art. 2.4: derecho a negarse al tratamiento, por escrito; art. 8: consentimiento; art. 9.2: excepciones) · Semergen (2024), traslado sanitario involuntario del paciente psiquiátrico · Práctica clínica consolidada (asterisco) para los criterios de capacidad.",
  blocks:[
   {h:"Valorar", b:`<p>El adulto capaz e informado <b>puede negarse</b> al tratamiento o al traslado; la negativa debe constar por escrito. La capacidad se valora para cada decisión${S}:</p>
<ul><li>Comprende la información (qué tiene, qué propones, riesgos de no ir).</li>
<li>La retiene y la razona en relación con su situación.</li>
<li>Elige y comunica una decisión estable.</li></ul>
<p><b>Duda razonable de capacidad</b>: hipoglucemia, hipoxia, TCE, intoxicación, delirium, demencia, psicosis, ideación suicida activa, dolor o shock que nublan el juicio${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Trata lo reversible (glucemia, SpO2, dolor) y vuelve a valorar.</li>
<li>Informa con claridad de los riesgos concretos de quedarse (incluida la muerte si es el caso), en presencia de testigos; ofrece alternativas (otro hospital, llamar al médico de cabecera, volver a llamar al 1-1-2)${S}.</li>
<li><b>Capaz y rechaza</b>: respétalo. Negativa por escrito y firmada (si no firma, que lo hagan testigos); deja recomendaciones y signos de alarma por escrito; informa a la Sala.</li>
<li><b>No capaz</b>: decide su representante o familia en su interés (consentimiento por representación). Sin nadie y con riesgo inmediato y grave: puedes actuar sin su consentimiento (art. 9.2) con fuerzas de seguridad si hace falta, y comunicación al juzgado.</li>
<li>Riesgo para la salud pública: excepción legal al consentimiento.</li></ol>`},
   {h:"Monitorizar", b:`<p>Registra en el informe: valoración de la capacidad, información dada, alternativas, testigos, firma o negativa a firmar y hora.</p>`},
   {h:"Notas", b:`<p>Menores: decide el representante legal, oída la opinión del menor; ante riesgo grave para su vida, prevalece su interés y se comunica al juez o al fiscal${S}. Consulta con la Sala y con el médico coordinador en los casos dudosos${S}.</p>`}
  ]
 },

 "patologias|Signos de muerte": {
  upd:"21/11/2026",
  src:"Práctica clínica y médico-legal consolidada (asterisco); no hay documento específico del proyecto · Capítulo «Decisión de no iniciar o finalizar la RCP» de esta app.",
  blocks:[
   {h:"Valorar", b:`<p><b>Signos de certeza de muerte</b> (no se inicia RCP)${S}:</p>
<ul><li>Lesiones incompatibles con la vida (decapitación, sección del tronco, destrucción craneal con pérdida de masa encefálica, carbonización).</li>
<li>Livideces en zonas declives, rigidez cadavérica, putrefacción.</li></ul>
<p>Ante la duda (hipotermia, intoxicación, ahogamiento, niño), empieza la RCP${S} (${LK("pat-decision-de-no-iniciar-o-finalizar-la-rcp","No iniciar o finalizar la RCP")}).</p>`},
   {h:"Tratar", b:`<ol>
<li>Confirma la ausencia de pulso, respiración y actividad eléctrica (asistolia en dos derivaciones)${S}; anota la hora.</li>
<li><b>Muerte natural</b> con causa conocida: certificado de defunción según el protocolo del servicio${S}.</li>
<li><b>Muerte violenta o sospechosa</b> (accidente, agresión, suicidio, intoxicación) o de causa desconocida: <span class="w">no certifiques</span>; no muevas el cadáver ni alteres la escena más de lo imprescindible, y avisa a las fuerzas de seguridad para la comunicación al juzgado de guardia${S}.</li>
<li>Deja dispositivos (tubo, vías) si la muerte es judicial${S}.</li>
<li>Atiende a la familia: información clara, sin tecnicismos; ofrece apoyo${S}.</li></ol>`},
   {h:"Notas", b:`<p>En el parte digital del SUC hay un protocolo «EXITUS» con los datos mínimos, tanto para el exitus natural como para el judicial (Manual F.A.Q. del AmbulancePad). Contenido médico-legal general: confírmalo con el protocolo del SUC y la normativa vigente.</p>`}
  ]
 },

 "patologias|Incidente con múltiples víctimas": {
  upd:"21/11/2026",
  src:"Práctica clínica consolidada (asterisco): triaje START (Simple Triage And Rapid Treatment) y organización sanitaria de un IMV; no hay documento específico del proyecto.",
  blocks:[
   {h:"Valorar", b:`<p>El número de víctimas supera la capacidad de los recursos presentes: cambia el objetivo, del mejor tratamiento individual al mayor número de supervivientes${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Primer equipo en llegar: <b>no asistas a la primera víctima</b>. Seguridad, valoración de la escena e información a la Sala: tipo de incidente, número aproximado de víctimas, riesgos, accesos y recursos necesarios${S}.</li>
<li>Asume el mando sanitario hasta el relevo; identifica zonas (impacto, nido de heridos, puesto médico avanzado, evacuación)${S}.</li>
<li><b>Triaje START</b>${S} (≈ 30 s por víctima):
 <ul><li>Camina: <b>verde</b>.</li>
 <li>No respira: abre la vía aérea; sigue sin respirar → <b>negro</b>; respira → <b>rojo</b>.</li>
 <li>FR &gt; 30: <b>rojo</b>.</li>
 <li>Relleno capilar &gt; 2 s o sin pulso radial: <b>rojo</b>.</li>
 <li>No obedece órdenes sencillas: <b>rojo</b>; las obedece: <b>amarillo</b>.</li></ul></li>
<li>Durante el triaje solo maniobras salvadoras: abrir la vía aérea, torniquete, posición lateral${S}.</li>
<li>Retriaje continuo; evacuación por prioridades y reparto entre hospitales coordinado por la Sala${S}.</li></ol>`},
   {h:"Notas", b:`<p>Parte digital del SUC: crea un parte por víctima con «Extras → Copiar registro» (mismo código de incidente) y numera cada afectado en el primer recuadro (Manual F.A.Q. del AmbulancePad). <b>En el SUC el IMV se organiza desde la Sala</b> (mando, recursos, reparto de víctimas entre hospitales): informa y sigue sus instrucciones.</p>`}
  ]
 },

 "patologias|Sedación paliativa": {
  upd:"21/11/2026",
  src:"INGESA, Guía de sedación paliativa (basada en el documento OMC-SECPAL): indicaciones, requisitos, pautas de midazolam, levomepromazina, fenobarbital y propofol.",
  blocks:[
   {h:"Valorar", b:`<p>Requisitos: <b>sufrimiento intenso por un síntoma refractario</b> (que no responde a los tratamientos disponibles en un plazo razonable: delirium hiperactivo, disnea, dolor, hemorragia masiva), situación de muerte inminente o muy próxima en la sedación en la agonía, <b>consentimiento</b> del paciente o, si no puede, de la familia, y registro en la historia. El consentimiento verbal basta si consta en la historia; no hace falta firmar ningún documento.</p>`},
   {h:"Tratar", b:`<ol>
<li>Comprueba la indicación, la voluntad del paciente (instrucciones previas) y habla con la familia.</li>
<li><b>Midazolam</b> (primera línea):
 <table><tr><th></th><th>Sin benzodiacepinas previas</th><th>Con benzodiacepinas</th></tr>
 <tr><td>SC inducción y rescate</td><td>5 mg</td><td>5-10 mg</td></tr>
 <tr><td>SC continua</td><td>1,2 mg/h (30 mg/24 h)</td><td>1,2-2,4 mg/h</td></tr>
 <tr><td>IV inducción y rescate</td><td>3 mg</td><td>4,5-6 mg</td></tr>
 <tr><td>IV continua</td><td>0,75 mg/h (18 mg/24 h)</td><td>0,7-1,5 mg/h</td></tr></table>
 Dosis máxima diaria: 160 mg.</li>
<li><b>Delirium hiperactivo</b> refractario: levomepromazina SC 12,5-25 mg cada 6-8 h. ${SUCN}.</li>
<li>Tercera línea: fenobarbital 100 mg SC o IV (IV: 2 mg/kg lenta y 1 mg/kg/h) o propofol IV 1 mg/kg y 2 mg/kg/h.</li>
<li>Mantén la analgesia opioide y trata los estertores; la morfina no se usa como inductor de la sedación${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Nivel de sedación (${LK("calc-rass","RASS")} o Ramsay), confort, signos de sufrimiento; no se monitorizan constantes con objetivo de corregirlas${S}.</p>`},
   {h:"Notas", b:`<p>La guía usa rescates de la misma dosis que la inducción en un apartado y de 1/6 de la dosis diaria en otro. La sedación bien indicada es buena práctica y no es eutanasia (OMC-SECPAL).</p>`}
  ]
 },

 "patologias|Ojo rojo y trauma ocular": {
  upd:"21/11/2026",
  src:"TMU, cap. 15.1 (ojo rojo: tabla 15.1-1 de diagnóstico diferencial, queratitis, quemaduras oculares químicas con irrigación) · Práctica clínica consolidada (asterisco) para el trauma ocular penetrante y el glaucoma agudo.",
  blocks:[
   {h:"Valorar", b:`<table><tr><th></th><th>Conjuntivitis</th><th>Queratitis</th><th>Uveítis anterior</th><th>Glaucoma agudo</th></tr>
<tr><td>Visión</td><td>Normal</td><td>Baja</td><td>Baja</td><td>Baja</td></tr>
<tr><td>Dolor</td><td>No</td><td>Sí</td><td>Sí</td><td>Sí, con cefalea y vómitos</td></tr>
<tr><td>Pupila</td><td>Normal</td><td>Normal</td><td>Miótica</td><td>Midriática</td></tr>
<tr><td>Tono ocular</td><td>Normal</td><td>Normal</td><td>Normal</td><td>Aumentado</td></tr></table>
<p><b>Alarma</b>: baja de visión, dolor intenso, pupila anómala, lente de contacto con úlcera, trauma penetrante, quemadura química.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Quemadura química</b> (ácido o álcali): <b>irrigación inmediata</b> continua con 2 L de suero salino durante 30 min (o hasta pH 6,8-7,4 en los álcalis); después ciclopléjico, parche y oftalmólogo urgente.</li>
<li><b>Trauma penetrante o sospecha de rotura del globo</b>: <span class="w">no presiones ni explores a fondo</span>; no extraigas objetos enclavados; protector rígido sin presión; antiemético y analgesia (evitar Valsalva y vómitos); dieta absoluta${S}.</li>
<li><b>Glaucoma agudo</b>: analgesia, antiemético y oftalmólogo urgente${S}.</li>
<li>Úlcera corneal o queratitis herpética: valoración especializada urgente.</li></ol>`},
   {h:"Monitorizar", b:`<p>Agudeza visual (aunque sea contar dedos), dolor, vómitos.</p>`},
   {h:"Traslado", b:`<p>Hospital con oftalmología de guardia en las quemaduras químicas, el trauma penetrante, el glaucoma agudo y la úlcera corneal.</p>`},
   {h:"Notas", b:`<p>Quemaduras por radiación ultravioleta (soldadores) o térmicas: también atención especializada urgente (TMU).</p>`}
  ]
 }

});

/* ---------- LOTE 9c · Traslado interhospitalario y HEMS (21/11/2026) ---------- */
const HCHU = "Chuleta HEMS · Hamilton T1 de David (2/11/2026), apartados «Antes de despegar» y «Altitud»";
const FAQ = "SUC, Manual F.A.Q. del parte asistencial digital (AmbulancePad), 2022";

Object.assign(CHAPTERS, {

 "patologias|Traslado del paciente crítico": {
  upd:"21/11/2026",
  src:HCHU + " (autonomía de O2) · " + FAQ + " (entrega del paciente, equipos que no transmiten, copia impresa) · Práctica clínica consolidada (asterisco) para la preparación del traslado.",
  blocks:[
   {h:"Valorar", b:`<p>El traslado es un periodo de riesgo: menos manos, menos espacio, vibración, ruido y fallos de equipo. <b>Se estabiliza antes de salir</b>: lo que hoy es dudoso (vía aérea, neumotórax, sangrado) en ruta será peor${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Médico a médico</b> con el emisor: diagnóstico, motivo y destino aceptado; informe, imágenes y analíticas${S}.</li>
<li><b>A</b>: ¿necesitará vía aérea durante el trayecto? Si es probable, intuba antes de salir (${LK("pat-secuencia-rapida-de-intubacion","SRI")}).</li>
<li><b>B</b>: drena los neumotórax antes de ventilar con presión positiva o volar; SNG en el intubado.</li>
<li><b>C</b>: dos vías funcionantes, perfusiones en bombas con su dilución rotulada, vasoactivo con vía exclusiva${S}.</li>
<li><b>Material</b>: O2 para el doble del trayecto calculado (${LK("calc-o2","Oxígeno: consumo y autonomía")}), baterías cargadas y equipos conectados a la corriente del vehículo, aspiración, fármacos de rescate cargados${S}.</li>
<li>Fija tubo, vías, drenajes y sondas antes de cada transferencia de camilla; colchón de vacío si hay trauma${S}.</li>
<li>Informa al paciente o la familia; consentimiento si procede${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG, SpO2, PANI con intervalo corto o arterial, EtCO2 en el intubado, temperatura, perfusiones y sus ritmos, drenajes. El Monnal T60 y el Hamilton no transmiten por Bluetooth al parte: anota los parámetros a mano.</p>`},
   {h:"Traslado", b:`<p>Al llegar: transferencia estructurada (${LK("pat-transferencia-isbar","ISBAR")}) y entrega registrada en el parte (función, hora, nombre y firma de quien recibe). Si el envío telemático falla, entrega una copia impresa del informe.</p>`},
   {h:"Notas", b:`<p>Deterioro brusco en ruta del paciente ventilado: DOPES (${LK("pat-traslado-del-paciente-ventilado","Traslado del ventilado")}). Protocolo de traslado interhospitalario del SUC: SUC (pendiente).</p>`}
  ]
 },

 "patologias|Traslado del paciente ventilado": {
  upd:"21/11/2026",
  src:HCHU + " (prueba de preuso, alarmas, capnografía, neumotaponamiento, consumo de O2) · ERC 2025 PLS (DOPES) · " + FAQ + " (los respiradores no transmiten por Bluetooth) · Capítulos de ventilación y equipos de esta app.",
  blocks:[
   {h:"Valorar", b:`<p>Cambios de respirador, desconexiones y movimientos son los momentos de mayor riesgo: extubación, pérdida de PEEP, desaturación, hipotensión${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>En tierra</b>: prueba de preuso del respirador; pasa al modo que domines y no salgas hasta ver EtCO2 y SpO2 estables con la nueva configuración.</li>
<li>Pinza el TET en cada desconexión o cambio de circuito si depende de PEEP.</li>
<li><b>Alarmas</b> de VolMin, presión y EtCO2 ajustadas a este paciente, no las de fábrica; en cabina no se oyen, vigila la pantalla.</li>
<li><b>Capnografía</b> continua de la intubación a la transferencia.</li>
<li>Neumotaponamiento a 20-30 cmH2O, medido con manómetro (más aún si vuelas).</li>
<li>Sedoanalgesia adecuada y relajación si lucha (${LK("pat-sedoanalgesia","Sedoanalgesia")}).</li>
<li><b>O2</b>: consumo ≈ (VolMin + 3) × (FiO2 − 0,21) / 0,79 L/min en el Hamilton T1; lleva el doble de lo calculado (${LK("calc-o2","Oxígeno")}).</li>
<li>Ajustes por patología: ${LK("pat-ventilacion-mecanica-en-el-traslado","Ventilación mecánica en el traslado")}; equipos: ${LK("eq-monnal-t60","Monnal T60")}, ${LK("eq-hamilton-t1-hems","Hamilton T1")}, ${LK("eq-medumat-standard2","Medumat")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>EtCO2 y su curva, SpO2, presiones (pico y meseta), VTE, fugas, TA. <b>Deterioro brusco: DOPES</b> — desplazamiento del tubo, obstrucción, neumotórax, equipo (O2, desconexión), estómago o atrapamiento («stacking») o sedación insuficiente. Si dudas, desconecta y ventila con bolsa.</p>`},
   {h:"Notas", b:`<p>El Monnal T60 y el Hamilton no transmiten los parámetros al parte asistencial: regístralos a mano.</p>`}
  ]
 },

 "patologias|Fisiología de vuelo y altitud": {
  upd:"21/11/2026",
  src:HCHU + " (tabla de caída de PiO2, corrección de FiO2, expansión de gases) · Práctica clínica consolidada (asterisco) para el resto de factores del vuelo.",
  blocks:[
   {h:"Valorar", b:`<p>La cabina del helicóptero <b>no está presurizada</b>.</p>
<ul><li><b>Hipoxia</b> (ley de Dalton): la PiO2 cae con la altitud aunque la FiO2 programada no cambie.
 <table><tr><th>Altitud</th><th>Caída de PiO2</th></tr><tr><td>500 m</td><td>≈ 6 %</td></tr><tr><td>1.000 m</td><td>≈ 11 %</td></tr><tr><td>1.500 m</td><td>≈ 17 %</td></tr><tr><td>2.000 m</td><td>≈ 22 %</td></tr></table></li>
<li><b>Expansión de gases</b> (ley de Boyle): neumotórax, neumotaponamiento, aire en el estómago o el intestino, neumoencéfalo, embolia gaseosa${S}.</li>
<li>Otros${S}: ruido (no puedes auscultar ni oír alarmas), vibración (artefactos, dolor de fracturas), frío, aceleraciones, cinetosis.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li>FiO2 en vuelo ≈ FiO2 en tierra × PB en tierra / PB en vuelo. Si en tierra ya necesita FiO2 o PEEP altas, pacta con el piloto la altitud segura más baja y sube la FiO2 antes de ascender.</li>
<li><b>Drena cualquier neumotórax</b> antes de volar con presión positiva; <b>SNG</b> en todo paciente intubado.</li>
<li>Neumotaponamiento: mídelo tras el ascenso (vuelos sobre cumbres) y antes de aterrizar.</li>
<li>Sueros en bolsa sin aire y bombas de infusión; evita los frascos de cristal${S}.</li>
<li>Alarmas visuales y monitorización continua (EtCO2, SpO2, ECG) en lugar de la auscultación${S}.</li>
<li>Cascos o protección auditiva al paciente; mantas; antiemético si se marea${S}.</li>
<li>Accidente de buceo o embolia gaseosa: vuela lo más bajo posible (${LK("pat-accidente-de-buceo","Accidente de buceo")})${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2 durante el ascenso, presión del neumotaponamiento, distensión abdominal, alarma de «Rendimiento limitado por elevada altitud» del Hamilton T1, temperatura.</p>`},
   {h:"Notas", b:`<p>La regla del Hamilton de +5 % de %VolMin por cada 500 m es para pacientes que viven en altitud: en vuelo, titula por EtCO2.</p>`}
  ]
 },

 "patologias|Activación del helicóptero": {
  upd:"21/11/2026",
  src:"Práctica clínica consolidada (asterisco): no hay en el proyecto un protocolo del SUC de activación HEMS · Protocolo del SUC pendiente (capítulo «HEMS: activación y operativa»).",
  blocks:[
   {h:"Valorar", b:`<p>El helicóptero aporta <b>tiempo</b> (distancia o accesos difíciles), <b>capacidad</b> (equipo y destino especializado) y <b>acceso</b> (montaña, costa, islas)${S}. Situaciones típicas: trauma grave lejos del hospital útil, código tiempo-dependiente (SCACEST lejos de hemodinámica, ictus candidato a trombectomía, quemado grave), rescate en zona inaccesible, traslado interinsular o interhospitalario del crítico${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Solicitud a la Sala con datos concretos: tipo de paciente y gravedad, tiempo estimado por carretera, destino propuesto${S}.</li>
<li>Da la ubicación precisa (coordenadas) y una zona de aterrizaje posible: llana, despejada, sin cables ni obstáculos, con personas y vehículos alejados${S}.</li>
<li>Prepara al paciente para no retrasar el despegue: vía aérea decidida, vías y perfusiones aseguradas, inmovilización, informe y documentación${S}.</li>
<li>Coordina la transferencia en la helisuperficie (${LK("pat-seguridad-en-la-helisuperficie","Seguridad en la helisuperficie")}) y la información al destino.</li></ol>`},
   {h:"Notas", b:`<p><b>En el SUC el helicóptero lo activa la Sala de Coordinación</b>: tú le das la información clínica, la ubicación y lo que ganaría el paciente; la Sala decide y la tripulación técnica valora las limitaciones operativas (meteorología, horario, visibilidad, peso). Ver HEMS: activación y operativa.</p>`}
  ]
 },

 "patologias|Seguridad en la helisuperficie": {
  upd:"21/11/2026",
  src:"Práctica clínica y operativa consolidada (asterisco); no hay en el proyecto un documento operativo del SUC sobre helisuperficies.",
  blocks:[
   {h:"Valorar", b:`<p>Los peligros principales son el <b>rotor de cola</b>, el rotor principal (más bajo en el lado de la pendiente), el chorro de aire con objetos sueltos y el ruido${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>No te acerques hasta que el piloto o la tripulación te lo indiquen, con contacto visual${S}.</li>
<li>Acércate y aléjate <b>por delante o por los laterales delanteros</b>, a la vista del piloto; <span class="w">nunca por la cola</span>${S}.</li>
<li>En terreno inclinado, por el lado de abajo; nunca subiendo por la pendiente hacia el rotor${S}.</li>
<li>Agachado, sin correr, sin levantar nada por encima de la cabeza (sueros, palos de gotero, antenas)${S}.</li>
<li>Asegura lo suelto: mantas, sábanas, gorras, bolsas; protección ocular y auditiva${S}.</li>
<li>Camilla con el paciente bien sujeto y material fijado antes de entrar en el disco del rotor${S}.</li>
<li>Vehículos y curiosos lejos de la zona; nadie fuma ni enciende luces hacia la cabina de noche${S}.</li></ol>`},
   {h:"Notas", b:`<p>Sigue siempre las instrucciones de la tripulación técnica: son quienes mandan en la helisuperficie.</p>`}
  ]
 },

 "patologias|Transferencia ISBAR": {
  upd:"21/11/2026", tool:"isbar",
  src:"Instrucciones del proyecto SVA (variante «ISBAR» o «transferencia verbal») · Código Politrauma Canarias (CPC), SUC-HUC, 8/9/2026 (prealerta con MIST) · " + FAQ + " (registro de la entrega).",
  blocks:[
   {h:"Valorar", b:`<p>La transferencia es un momento de pérdida de información. Hazla estructurada, breve y con el receptor atento (pide un minuto de silencio si hace falta)${S}.</p>`},
   {h:"Tratar", b:`<table><tr><th></th><th>Qué decir</th></tr>
<tr><td><b>I</b> · Identificación</td><td>Quién eres, quién es el paciente (edad, sexo), de dónde viene.</td></tr>
<tr><td><b>S</b> · Situación</td><td>Qué le pasa ahora y por qué viene; código activado.</td></tr>
<tr><td><b>B</b> · Antecedentes</td><td>Lo relevante: alergias, anticoagulación, antecedentes, hora de inicio.</td></tr>
<tr><td><b>A</b> · Evaluación</td><td>ABCDE, constantes, ECG, lo que has hecho y cómo ha respondido; dispositivos y perfusiones en curso.</td></tr>
<tr><td><b>R</b> · Recomendación</td><td>Lo que esperas y lo pendiente: riesgos, lo que no has podido hacer.</td></tr></table>
<p><b>Trauma</b>: prealerta con MIST (mecanismo, lesiones, signos, tratamiento), como en el Código Politrauma.</p>
<ol><li>Primero la transferencia verbal y después la de camilla; luego la ronda de dudas${S}.</li>
<li>Registra la entrega en el parte: función de quien recibe, hora, nombre y firma.</li></ol>`},
   {h:"Notas", b:`<p>Aquí sí cabe el razonamiento (diagnósticos descartados, avisos al receptor), a diferencia del párrafo para la tablet.</p>`}
  ]
 }

});

/* ---------- LOTE 10a · Pruebas diagnósticas y equipos (21/11/2026) ---------- */
Object.assign(CHAPTERS, {

 "pruebas|Lectura sistemática del ECG": {
  upd:"21/11/2026",
  src:"Aprenda ECG en un día, caps. 6 (papel y derivaciones) y 7 (guía de interpretación sistemática: frecuencia, ritmo sinusal, eje, territorios) y diagnóstico diferencial (QRS ancho, bajo voltaje) · TMU, cap. 1.9 (ECG en 10 min, derivaciones derechas y posteriores).",
  blocks:[
   {h:"Valorar", b:`<p>ECG de 12 derivaciones en los primeros <b>10 min</b> ante dolor torácico, disnea, síncope, palpitaciones, alteraciones iónicas o intoxicaciones; repítelo con cada cambio clínico. Papel a 25 mm/s: 1 mm = 0,04 s; 5 mm = 0,2 s.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Calibración</b> (10 mm/mV) y <b>aVR</b>: en un ECG bien colocado, P, QRS y T son negativas en aVR; si no, piensa en electrodos cambiados${S}.</li>
<li><b>Frecuencia</b>: 300 / cuadros grandes entre R (o 1.500 / cuadros pequeños). Si es irregular, cuenta las R en 6 s (30 cuadros grandes) × 10.</li>
<li><b>Ritmo</b>: sinusal si hay P antes de cada QRS, positiva en I y aVF, con PR constante de 0,12-0,2 s. ¿Regular o irregular?</li>
<li><b>Eje</b>: QRS positivo en I y aVF = normal. Negativo en I: derecho. Negativo en aVF con I positivo: valora la izquierda (mira II)${S}.</li>
<li><b>P y PR</b>: PR largo (BAV 1.º), Wenckebach, Mobitz II, disociación (BAV 3.º); PR corto con onda delta (preexcitación).</li>
<li><b>QRS</b>: ancho si ≥ 0,12 s (bloqueo de rama, ritmo ventricular, preexcitación, hiperpotasemia, fármacos). Bajo voltaje: derrame pericárdico, obesidad, enfisema, hipotiroidismo, hipotermia.</li>
<li><b>ST y T</b> por territorios: inferior II, III, aVF; lateral I, aVL, V5, V6; septal V1, V2; anterior V3, V4. Busca la imagen especular. Equivalentes: ${LK("pru-equivalentes-de-scacest","Equivalentes de SCACEST")}.</li>
<li><b>QT</b> corregido (${LK("calc-qt-corregido","QTc")}), hipertrofias y bloqueos de rama.</li>
<li>Infarto inferior: añade <b>V3R-V4R</b> (ventrículo derecho). Descenso del ST en V1-V3: <b>V7-V9</b> (posterior).</li></ol>`},
   {h:"Monitorizar", b:`<p>Compara con ECG previos si los hay (pide los informes o la tarjeta). Transmite o fotografía el ECG para el hospital si tu circuito lo permite${S}.</p>`},
   {h:"Notas", b:`<p>El ECG interpretado por el monitor es orientativo: léelo siempre tú${S}. Ritmos: ${LK("pat-taquiarritmias","Taquiarritmias")}, ${LK("pat-bradiarritmias","Bradiarritmias")}.</p>`}
  ]
 },

 "pruebas|Equivalentes de SCACEST": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.9 (criterios de elevación del ST por derivación y sexo, derivaciones posteriores y derechas, BRIHH y marcapasos, criterios de Sgarbossa modificados, tabla 1.9-1 de causas de elevación del ST, criterios de muy alto riesgo del SCASEST) · Aprenda ECG en un día, cap. 7 (descenso del ST en V1-V3 como infarto posterior) · De Winter, Wellens y ondas T hiperagudas: práctica clínica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p><b>SCACEST clásico</b>: elevación del ST en el punto J en ≥ 2 derivaciones contiguas ≥ 1 mm; en V2-V3, ≥ 2 mm en hombres ≥ 40 años, ≥ 2,5 mm en hombres &lt; 40 y ≥ 1,5 mm en mujeres.</p>
<p><b>Equivalentes</b> (oclusión coronaria sin ese patrón):</p>
<ul><li><b>Infarto posterior</b>: descenso del ST en V1-V3 (con R alta y T positiva). Confírmalo con elevación en V7-V9.</li>
<li><b>BRIHH o marcapasos</b> con isquemia en curso: manéjalo como SCACEST. Sgarbossa modificados: elevación del ST ≥ 1 mm concordante con el QRS; descenso del ST ≥ 1 mm concordante en V1-V3; o elevación discordante ≥ 25 % de la profundidad de la S (menos específico).</li>
<li><b>BRDHH</b> con clínica isquémica prolongada: puede enmascarar un SCACEST.</li>
<li><b>Descenso del ST &gt; 1 mm en ≥ 6 derivaciones con elevación en aVR</b>: lesión de tronco o multivaso; muy alto riesgo (ICP en &lt; 2 h).</li>
<li><b>De Winter</b>${S}: descenso ascendente del ST en el punto J en V1-V6 con T altas y simétricas, a menudo con ligera elevación en aVR: oclusión proximal de la descendente anterior.</li>
<li><b>Wellens</b>${S}: T bifásicas o negativas profundas en V2-V3 en un paciente ya sin dolor: estenosis crítica de la descendente anterior; alto riesgo de oclusión.</li>
<li><b>T hiperagudas</b>${S}: anchas, altas y simétricas, a veces lo primero de una oclusión. Repite el ECG cada 10-15 min${S}.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li>Clínica compatible y uno de estos patrones: trátalo como ${LK("pat-codican-sca-con-elevacion-del-st","Codican")} y coméntalo según el circuito de reperfusión${S}.</li>
<li>Haz V3R-V4R y V7-V9 si el ECG estándar no es concluyente y la clínica sí.</li>
<li>ECG seriados: un primer ECG normal no descarta oclusión.</li>
<li>Muy alto riesgo sin elevación del ST: ${LK("pat-sca-sin-elevacion-del-st","SCASEST")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>ECG continuo y de 12 derivaciones repetido con cada cambio del dolor; arritmias de reperfusión.</p>`},
   {h:"Notas", b:`<p><b>Imitadores</b> de elevación del ST (TMU): pericarditis (difusa, cóncava, descenso del PR, sin imagen especular), repolarización precoz, Brugada tipo 1, HVI, hiperpotasemia, preexcitación, aneurisma ventricular, TEP, tako-tsubo (indistinguible), síndrome aórtico, HSA e hipotermia (onda J de Osborn).</p>`}
  ]
 },

 "pruebas|Capnografía": {
  upd:"21/11/2026",
  src:"ERC 2025, Resumen ejecutivo (capnografía con forma de onda en el SVA: confirmación del tubo, calidad de la RCP, RCE, ETCO2 ≥ 25 mmHg en la RCP guiada por fisiología, caída brusca; ETCO2 &lt; 13 mmHg en el TEP) · ERC 2025, cuidados posresucitación (normocapnia) · Chuleta HEMS · Hamilton T1 de David (TCE, shock) · Morfologías de la curva: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Normal: 35-45 mmHg, curva cuadrada con meseta${S}. La ETCO2 depende de la ventilación, del gasto cardiaco y de la producción de CO2.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Tubo traqueal</b>: confírmalo con una curva sostenida de ETCO2 (también con DSG y en la RCP). Sin curva: tubo en el esófago hasta que demuestres lo contrario.</li>
<li><b>RCP</b>: guía la calidad de las compresiones. Objetivo pragmático ≥ 25 mmHg (3,3 kPa). Una subida brusca sugiere RCE, pero no pares las compresiones solo por eso. Un valor bajo no basta para dejar la RCP. Muy baja (&lt; 13 mmHg) con compresiones buenas: apoya un TEP (inespecífico).</li>
<li><b>Caída brusca</b> en un paciente monitorizado: parada o gasto muy bajo; también desconexión, extubación u obstrucción.</li>
<li><b>Tras la RCE y en el TCE</b>: normocapnia (35-45; en el TCE mejor 35-40). Hiperventila solo como puente ante herniación (30-35).</li>
<li><b>Sedación y paciente no intubado</b>: con cánula nasal de capnografía detectas la hipoventilación antes que con la SpO2${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Morfología de la curva${S}:</p>
<ul><li>Plana: esófago, desconexión, apnea, obstrucción completa o parada.</li>
<li>«Aleta de tiburón» (ascenso lento sin meseta): broncoespasmo.</li>
<li>Muesca en la meseta («curare»): esfuerzo respiratorio del paciente, poca sedación o relajación.</li>
<li>Línea de base que no vuelve a cero: reinhalación (válvula, cal sodada, espacio muerto).</li>
<li>Descenso progresivo: hipoperfusión, hiperventilación, embolia o fuga.</li></ul>`},
   {h:"Notas", b:`<p><span class="w">En shock o trauma torácico grave, la ETCO2 infraestima la PaCO2</span>: una ETCO2 baja no es hipocapnia y no debes bajar la FR para subirla; gasometría en cuanto se pueda. Ver ${LK("pat-traslado-del-paciente-ventilado","Traslado del ventilado")}.</p>`}
  ]
 },

 "pruebas|Gasometría": {
  upd:"21/11/2026",
  src:"TMU, cap. 17.3 (alteraciones del equilibrio ácido-base: respuestas compensadoras, causas y anion gap, VN 8-16) y cap. 10.2 (cooximetría y COHb en la intoxicación por CO) · Valores normales y relación venosa-arterial: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Valores normales${S}: pH 7,35-7,45; PaCO2 35-45 mmHg; HCO3 22-26 mmol/L; PaO2 80-100 mmHg; lactato &lt; 2 mmol/L. Anion gap = Na − (Cl + HCO3), normal 8-16.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>pH</b>: acidemia o alcalemia.</li>
<li><b>Trastorno primario</b>: ¿lo explica la PaCO2 (respiratorio) o el HCO3 (metabólico)?</li>
<li><b>Compensación esperada</b> (TMU):
 <ul><li>Acidosis metabólica: la PaCO2 baja 1,3 mmHg por cada mmol/L que baja el HCO3.</li>
 <li>Alcalosis metabólica: la PaCO2 sube 0,7 mmHg por cada mmol/L que sube el HCO3.</li>
 <li>Acidosis respiratoria: el HCO3 sube 1 (aguda) o 3,5 (crónica) por cada 10 mmHg de PaCO2.</li>
 <li>Alcalosis respiratoria: el HCO3 baja 2 (aguda) o 5 (crónica) por cada 10 mmHg de PaCO2.</li></ul>
 Si no cuadra, hay un trastorno mixto.</li>
<li>Acidosis metabólica: calcula el ${LK("calc-anion-gap","anion gap")} (alto: cetoacidosis, láctica, tóxicos, insuficiencia renal).</li>
<li><b>Oxigenación</b>: ${LK("calc-pafi-spfi-e-indice-rox","PaO2/FiO2")}.</li>
<li>K, Na, Ca iónico, glucosa, Hb y lactato; COHb y MetHb si el equipo hace cooximetría.</li></ol>`},
   {h:"Monitorizar", b:`<p><span class="w">La USVA no lleva gasómetro</span>: en la calle te guías por ETCO2, SpO2 y clínica. En el traslado interhospitalario, pide la última gasometría del emisor y anota la ETCO2 a la vez para conocer el gradiente de ese paciente.</p>`},
   {h:"Notas", b:`<p><b>Venosa</b>${S}: sirve para pH, HCO3, lactato e iones (el pH venoso es unas 0,03-0,04 menor). La PCO2 venosa normal descarta hipercapnia, pero no la cuantifica. Para la oxigenación hace falta arterial o SpO2. Interpretación completa: ${LK("pat-equilibrio-acido-base","Equilibrio ácido-base")}.</p>`}
  ]
 },

 "pruebas|Ecografía en la urgencia": {
  upd:"21/11/2026",
  src:"ERC 2025, Resumen ejecutivo (POCUS en la parada) · ATLS 10.ª ed., apéndice G, estación de destrezas E (FAST y eFAST: posiciones del transductor y signos de neumotórax) · TMU, cap. 17.22 (protocolos FATE, FAST, eFAST y RUSH; diámetro y colapso de la VCI).",
  blocks:[
   {h:"Valorar", b:`<p>POCUS para responder preguntas concretas que cambian lo que haces: ¿sangra?, ¿neumotórax?, ¿taponamiento?, ¿qué tipo de shock?, ¿tolera volumen?</p>`},
   {h:"Tratar", b:`<ol>
<li><b>eFAST</b> (trauma), sonda convex:
 <ul><li>Subxifoidea: líquido pericárdico (franja negra entre pericardio y miocardio).</li>
 <li>Hepatorrenal (Morison) y esplenorrenal: líquido libre; incluye el diafragma para ver derrame pleural.</li>
 <li>Suprapúbica, en transversal y longitudinal: líquido alrededor de la vejiga.</li>
 <li>Pleural anterior: 2.º-3.er espacio, línea medioclavicular, varios espacios. Neumotórax: sin deslizamiento ni colas de cometa, «código de barras» o «estratosfera» en modo M; el punto pulmón lo confirma${S}.</li></ul></li>
<li><b>RUSH</b> (shock): bomba (taponamiento, contractilidad, VD dilatado), tanque (VCI, eFAST, líneas B, derrame pleural) y tuberías (aorta, TVP).
 <ul><li>VCI ≤ 2,1 cm que colapsa &gt; 50 %: tolera volumen. VCI &gt; 2,1 cm que colapsa &lt; 50 %: no lo tolera.</li></ul></li>
<li><b>En la parada</b>: solo si estás entrenado y sin alargar las pausas (captura el clip en la pausa del ritmo y míralo después${S}). Busca taponamiento y neumotórax. Un VD dilatado aislado no diagnostica TEP. La falta de contractilidad no basta para parar la RCP.</li></ol>`},
   {h:"Monitorizar", b:`<p>Repite el eFAST si cambia la hemodinámica: un primer eFAST negativo no descarta sangrado.</p>`},
   {h:"Notas", b:`<p><span class="w">La USVA no lleva ecógrafo</span>: este capítulo sirve para interpretar los hallazgos del centro emisor o de otro recurso. El eFAST positivo suma en la ${LK("calc-escala-abc-transfusion-masiva","escala ABC")}.</p>`}
  ]
 },

 "pruebas|Pulsioximetría, CO y metahemoglobina": {
  upd:"21/11/2026",
  src:"TMU, cap. 10.2 (intoxicación por CO: SpO2 normal con COHb alta, cooximetría, O2 con reservorio a 15 L/min hasta COHb &lt; 5 %, criterios de UCI e hiperbárica; metahemoglobinemia por tóxicos) · ERC 2025 (objetivo de SpO2) · Notas del SUC (el ZOLL mide SpCO y SpMet; cámara hiperbárica de referencia: HUC; la USVA no lleva azul de metileno) · Limitaciones de la pulsioximetría y SpMet: práctica consolidada (*). · Guía del operador del ZOLL X Series, 9650-001355-01 Rev. M (†) (SpCO y SpMet con sensor Masimo rainbow)",
  blocks:[
   {h:"Valorar", b:`<p>La SpO2 mide la Hb que absorbe como oxihemoglobina; <b>no distingue la carboxihemoglobina</b> y lee mal la metahemoglobina.</p>
<ul><li><b>CO</b>: SpO2 normal o alta con COHb elevada. La clínica no se correlaciona bien con la COHb salvo en las formas graves; &gt; 50 % es potencialmente mortal.</li>
<li><b>Metahemoglobina</b>${S}: cianosis gris-chocolate que no mejora con O2, SpO2 que se queda en torno al 85 % con PaO2 normal. Causas: nitritos y nitratos (incluido el nitroprusiato), anestésicos locales tópicos (benzocaína, prilocaína), dapsona, algunas setas.</li>
<li>Otras lecturas falsas${S}: mala perfusión, frío, movimiento, esmalte de uñas, luz ambiental, anemia grave. Hay retraso de 30-60 s respecto a la saturación real.</li></ul>`},
   {h:"Tratar", b:`<ol>
<li>Sospecha de CO o humo: <b>O2 con reservorio a 15 L/min</b> sin esperar a confirmar (${LK("pat-monoxido-de-carbono","CO")}, ${LK("pat-humo-y-cianuro","Humo y cianuro")}).</li>
<li><b>El ZOLL X Series de la USVA mide SpCO y SpMet</b> con sensor Masimo rainbow (si sale «???», no hay lectura): úsalo para orientar y documentar, pero no descartes la intoxicación con un valor bajo si la clínica encaja; se confirma con cooximetría en sangre en el hospital${S}.</li>
<li>Objetivo de SpO2 en general 94-98 %; en el EPOC con riesgo de hipercapnia, 88-92 %${S}.</li>
<li>Metahemoglobinemia sintomática: O2 y traslado; el azul de metileno es hospitalario (${SUCN}).</li></ol>`},
   {h:"Monitorizar", b:`<p>Neurológico, ECG y troponina en el CO. COHb &gt; 20 % o GCS ≤ 12: UCI; valora hiperbárica en las formas graves (cámara de referencia del SUC: HUC).</p>`},
   {h:"Notas", b:`<p>La duración del O2 depende de la COHb: hasta que sea &lt; 5 % (unas 3-4 h si estaba &lt; 15 %; 6-8 h si estaba en 15-20 %).</p>`}
  ]
 },

 "equipos|Monitor-desfibrilador ZOLL": {
  upd:"21/11/2026",
  src:"Modelo identificado por la foto del equipo de la USVA: ZOLL X Series (el X Series Advanced tiene el mismo frontal) · Guía del operador del ZOLL X Series, 9650-001355-01 Rev. M (†): funciones, cardioversión sincronizada (cap. 15), marcapasos (cap. 18), cooximetría de pulso Masimo rainbow (cap. 10) · Folleto del X Series (instantánea de 24 s) (†) · Notas del SUC (ETCO2, SpCO y SpMet) · SUC, Manual F.A.Q. del AmbulancePad (volcado al parte).",
  blocks:[
   {h:"Valorar", b:`<p><b>ZOLL X Series</b>: ECG de 3, 5 y 12 derivaciones, desfibrilación bifásica de 1 a 200 J, cardioversión sincronizada, marcapasos a demanda y fijo, SpO2 con SpCO y SpMet (Masimo rainbow), PANI, ETCO2 (Microstream) y respiración.</p>
<p><b>Frontal</b>: botón <b>MARCP</b> (marcapasos), <b>ANALIZAR</b> (modo DEA) y la secuencia numerada <b>1 SELECCIONAR ENERGÍA → 2 CARGA → 3 SHOCK</b>. Teclas de acceso rápido a la izquierda de la pantalla (derivación, 12 derivaciones, CO2, Rx, SINC., imprimir, volver); a la derecha, inicio o pantalla y la cámara (instantánea).</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Comprobación al empezar la guardia</b>${S}: batería cargada y de repuesto, parches de adulto y pediátricos en fecha, cable de ECG, sensor de SpO2 rainbow, línea de CO2, papel y autotest.</li>
<li><b>Cardioversión</b>: tecla <b>SINC.</b> → marca «S» sobre cada R (si no sale, cambia de derivación: sin marca no descarga) → 1, 2, 3 manteniendo pulsado SHOCK. <span class="w">Sale de SINC tras cada descarga</span> salvo configuración: reactívala antes de repetir.</li>
<li><b>Marcapasos</b>: parches y cable de ECG (derivación I, II o III con el QRS más alto) → <b>MARCP</b> abre el menú: Modo (demanda), Frecuencia, Salida, Iniciar marcapasos. La salida sube de 10 en 10 mA y baja de 5 en 5; deja la mínima con captura eléctrica y mecánica. Con un ECG poco fiable, modo fijo (asincrónico).</li>
<li><b>Cooximetría</b>: SpCO y SpMet solo con sensor Masimo rainbow; se muestran alternando con la SpO2. Con sensor de SpHb no sale la SpCO.</li>
<li><b>Real CPR Help</b> (profundidad y frecuencia de compresiones) necesita parches OneStep CPR.</li>
<li><b>Parte digital</b>: con el monitor conectado, «Conectar» en el AmbulancePad; en «Subjetivo Medidas», marca la hora e «Intro Datos de Tabla». Las descargas pasan solas a «Intervenciones C». Equipo de sustitución: alta en «Cambiar personal» con su dirección MAC comunicada al SUC.</li></ol>`},
   {h:"Notas", b:`<p>En pantalla, «Algunos límites alarma desact.» avisa de alarmas apagadas: ajústalas a cada paciente. «???» en SpMet o SpCO indica que no hay lectura (sensor sin cooximetría, mala señal o aún midiendo)${S}. Lecturas de SpCO y SpMet poco fiables con mala colocación, baja perfusión, movimiento o SpO2 baja. Energías, posición de parches y técnica: ${LK("eq-desfibrilacion-cardioversion-y-marcapasos","Desfibrilación, cardioversión y marcapasos")}. En el helicóptero el monitor es el corpuls3.</p>`}
  ]
 },

 "equipos|Ecógrafo de la unidad": {
  upd:"21/11/2026",
  src:"Notas del SUC (la USVA no lleva ecógrafo) · Aplicaciones clínicas: capítulo «Ecografía en la urgencia» (ERC 2025, ATLS 10.ª ed. y TMU).",
  blocks:[
   {h:"Valorar", b:`<p><span class="w">La USVA no lleva ecógrafo</span>. El diagnóstico del neumotórax a tensión, el taponamiento y el shock en la calle es clínico (con capnografía, ECG y la exploración).</p>`},
   {h:"Notas", b:`<p>La ecografía sigue siendo útil en el traslado interhospitalario (informe y hallazgos del centro emisor) y si otro recurso la aporta en escena: ${LK("pru-ecografia-en-la-urgencia","Ecografía en la urgencia")}. En la ${LK("calc-escala-abc-transfusion-masiva","escala ABC")}, sin eFAST cuentan los otros tres criterios.</p>`}
  ]
 }

});

/* ---------- LOTE 10b · Técnicas: vía aérea, respiración y circulación (21/11/2026) ---------- */
const ATLSG = "ATLS 10.ª ed., apéndice G (estaciones de destrezas)";
const IGSZ = () => KG < 5 ? "1" : KG < 12 ? "1,5" : KG < 25 ? "2" : KG < 35 ? "2,5" : KG < 60 ? "3" : KG <= 90 ? "4" : "5";

Object.assign(CHAPTERS, {

 "tecnicas|Intubación orotraqueal": {
  upd:"21/11/2026",
  src:ATLSG + " (intubación orotraqueal: LEMON, BURP, cambio de abordaje si SpO2 &lt; 90 %) · TMU, cap. 17.1 (secuencia rápida: preparación, posición de olfateo, 20-30 s por intento, confirmación) · ERC 2025, Resumen ejecutivo (videolaringoscopia, éxito &gt; 95 % en 2 intentos, pausa &lt; 5 s en la RCP, capnografía) · IGESAN, procedimiento de vía aérea avanzada (máximo 3 intentos por plan) · Chuleta HEMS (neumotaponamiento 20-30 cmH2O).",
  blocks:[
   {h:"Valorar", b:`<p>Indicaciones y fármacos: ${LK("pat-secuencia-rapida-de-intubacion","Secuencia rápida de intubación")}. Predictores de dificultad (LEMON) y plan B/C: ${LK("pat-via-aerea-dificil","Vía aérea difícil")}.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Material</b> comprobado: aspiración encendida, dos tubos (habitual${S}: 7-7,5 en mujeres, 7,5-8 en hombres) con el balón probado, fiador, bougie, laringoscopio o videolaringoscopio con luz, DSG de rescate, capnógrafo y kit de cricotiroidotomía localizado.</li>
<li><b>Posición</b>: olfateo (cabeza elevada unos 10 cm), conducto auditivo a la altura del esternón${S}; en el trauma, alineación neutra con un ayudante sujetando el cuello y el collarín abierto por delante.</li>
<li>Preoxigenación 3 min (reservorio a 15 L/min o bolsa con PEEP); oxigenación apneica con gafas a 15 L/min${S}.</li>
<li>Laringoscopio en la mano izquierda, entra por la derecha y desplaza la lengua. Si no ves bien: <b>BURP</b> (atrás, arriba y a la derecha sobre el tiroides) o ${LK("tec-fiador-y-bougie","bougie")}.</li>
<li>Pasa el tubo viendo cruzar las cuerdas; el balón justo por debajo de ellas. Profundidad orientativa en la comisura: unos 21 cm en la mujer y 23 cm en el hombre${S}.</li>
<li><b>Cada intento, 20-30 s</b>; si la SpO2 baja de 90 %, para, ventila con bolsa y cambia algo (operador, pala, bougie). Máximo 3 intentos y pasa al DSG.</li>
<li><b>Confirma con capnografía</b> (curva sostenida); ausculta ambos campos y el epigastrio.</li>
<li>Neumotaponamiento a 20-30 cmH2O con manómetro, fija el tubo y anota la marca en la comisura.</li>
<li>En la RCP: pausa de compresiones &lt; 5 s; la videolaringoscopia es preferible si la tienes.</li></ol>
${KG < 40 ? '<p class="mx">Niño: tubo, profundidad y pala por peso en ' + LK("pp-tabla-por-peso-o-edad","Tabla por peso") + ".</p>" : ""}`},
   {h:"Monitorizar", b:`<p>ETCO2 continua, SpO2, TA (la hipotensión tras intubar es frecuente), presión del neumotaponamiento, marca del tubo tras cada movilización. Desaturación brusca: DOPES (${LK("pat-traslado-del-paciente-ventilado","Traslado del ventilado")}).</p>`},
   {h:"Notas", b:`<p>SNG u orogástrica tras intubar (orogástrica si sospechas fractura de base de cráneo): ${LK("tec-sondaje-gastrico","Sondaje gástrico")}.</p>`}
  ]
 },

 "tecnicas|Dispositivos supraglóticos": {
  upd:"21/11/2026",
  src:ATLSG + " (inserción de mascarilla laríngea y de mascarilla laríngea de intubación: tamaños 3-4-5, técnica, confirmación) · ERC 2025, Resumen ejecutivo (i-gel preferible al tubo laríngeo; ventilación a 10/min sin parar compresiones; 30:2 si hay fuga) · IGESAN (plan B: DSG de 2.ª generación) · Tamaños de la i-gel por peso: fabricante (†).",
  blocks:[
   {h:"Valorar", b:`<p>Rescate cuando falla la intubación (plan B), vía aérea en la PCR si no intubas, o puente para oxigenar. No aísla del todo la vía aérea frente a la aspiración${S}.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Tamaño</b>: i-gel por peso (†): 3 de 30-60 kg, 4 de 50-90 kg, 5 &gt; 90 kg. Para este peso: <span class="v">${IGSZ()}</span>. Mascarilla laríngea clásica (ATLS): 3 mujer pequeña, 4 mujer grande u hombre pequeño, 5 hombre grande.</li>
<li>Comprueba el dispositivo; desinfla el balón del todo (si lo tiene) y lubrica la cara posterior.</li>
<li>Cabeza neutra o en olfateo (neutra en el trauma); abre la boca.</li>
<li>Introduce deslizando por el paladar duro hasta notar resistencia, sin forzar. En la mascarilla clásica, guíala con el índice en la unión tubo-mascarilla.</li>
<li>Infla el balón con el volumen que marca el dispositivo (la i-gel no tiene).</li>
<li>Confirma: tórax que sube, ausculta y <b>capnografía</b>. Fíjalo y pasa una SNG por el canal gástrico si lo tiene.</li>
<li>En la PCR: ventila a 10/min sin parar las compresiones; si hay mucha fuga, 30:2.</li></ol>`},
   {h:"Monitorizar", b:`<p>Fuga (ruido, volumen espirado bajo), ETCO2, distensión gástrica, desplazamiento al mover al paciente.</p>`},
   {h:"Notas", b:`<p>El SUC lleva <b>i-gel</b> (${SUCY}). Si se puede ventilar bien por el DSG, no hay prisa por intubar a través de él (las de intubación lo permiten). Si no oxigena: ${LK("tec-cricotiroidotomia","Cricotiroidotomía")}. Pediatría: tamaño en ${LK("pp-tabla-por-peso-o-edad","Tabla por peso")}.</p>`}
  ]
 },

 "tecnicas|Fiador y bougie": {
  upd:"21/11/2026",
  src:"TMU, cap. 17.1 (guía tipo Frova en la preparación de la secuencia rápida) · " + ATLSG + " (guía elástica de goma como cambio de abordaje) · Técnica de uso: práctica clínica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p><b>Bougie</b> (guía tipo Frova o Eschmann): cuando ves la epiglotis pero no bien la glotis (Cormack III), o con visión parcial. <b>Fiador</b>: da forma al tubo para dirigirlo, sobre todo con videolaringoscopio de pala hiperangulada${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Bougie</b>${S}: con la punta acodada hacia arriba, pásalo bajo la epiglotis hacia la línea media.</li>
<li>Confirmación táctil: «clics» de los anillos traqueales y tope al llegar a bronquios pequeños (unos 30-40 cm). Si entra entero sin tope, probablemente está en el esófago.</li>
<li><b>Mantén el laringoscopio puesto</b> y que un ayudante deslice el tubo sobre el bougie.</li>
<li>Si el tubo se engancha en la glotis, retíralo 1-2 cm y gíralo 90° en sentido antihorario.</li>
<li>Retira el bougie sujetando el tubo y confirma con capnografía.</li>
<li><b>Fiador</b>${S}: punta a 1-2 cm del extremo del tubo, sin sobresalir; forma de «palo de hockey» (unos 35° en el balón) o la curva de la pala hiperangulada. Retíralo al pasar las cuerdas mientras avanzas el tubo.</li></ol>`},
   {h:"Notas", b:`<p>El bougie también sirve para la cricotiroidotomía con bisturí (${LK("tec-cricotiroidotomia","Cricotiroidotomía")}) y para cambiar un tubo.</p>`}
  ]
 },

 "tecnicas|Cricotiroidotomía": {
  upd:"21/11/2026",
  src:ATLSG + " (cricotiroidotomía quirúrgica y con aguja, paso a paso; no quirúrgica en &lt; 12 años; oxigenación con aguja 30-45 min) · ERC 2025, Resumen ejecutivo (cricotiroidotomía quirúrgica si fracasan las estrategias estándar) · IGESAN, procedimiento de vía aérea avanzada (plan C, kit de cricotiroidotomía preparado) · Técnica con bisturí, bougie y tubo: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p><b>No intubo, no oxigeno</b> pese a mascarilla, DSG e intubación optimizados: cricotiroidotomía sin esperar a la parada. Prepara el kit y localiza la membrana desde el principio en toda vía aérea difícil.</p>`},
   {h:"Tratar", b:`<ol>
<li>Decúbito supino, cuello en extensión si no hay sospecha cervical (si la hay, neutro); relajante si no lo ha recibido.</li>
<li>Localiza la membrana cricotiroidea: escotadura tiroidea, cartílago tiroides, membrana, cricoides. Si no se palpa, incisión vertical de 8-10 cm en la línea media para encontrarla con el dedo${S}.</li>
<li>Fija la laringe con la mano no dominante.</li>
<li><b>Técnica con bisturí</b>: incisión transversal a través de la membrana, gira el bisturí 90° (corte hacia los pies), desliza el bougie por el lado del bisturí hacia la tráquea y pasa un tubo con balón del <b>5-6</b>${S}. ATLS: incisión cutánea vertical de 2-3 cm, incisión transversal de la membrana y dilatación con pinza o el mango del bisturí.</li>
<li>Si usas tubo endotraqueal, avanza solo hasta que no se vea el balón (evitas el bronquio).</li>
<li>Infla, ventila y <b>confirma con ETCO2</b>; fíjalo bien.</li></ol>`},
   {h:"Pediatría", b:`<p>En menores de 12 años no se recomienda la quirúrgica: cricotiroidotomía con aguja (catéter 16-18 G en lactantes y niños pequeños; 12-14 G en mayores) conectada a O2 a presión o al conector de un tubo del 7,5 en una jeringa de 3 mL. Insufla 1 s y deja 4 s para espirar. Solo oxigena durante 30-45 min y retiene CO2; vigila el barotrauma.</p>`},
   {h:"Notas", b:`<p>No cortes ni quites los cartílagos tiroides y cricoides. Kit de cricotiroidotomía: ${SUCY}.</p>`}
  ]
 },

 "tecnicas|CPAP": {
  upd:"21/11/2026",
  src:"TMU, cap. 2.7 (CPAP de 10 cmH2O en la IRA hipoxémica sin hipercapnia; CPAP de Boussignac y WhisperFlow; protocolo de inicio) y cap. 9.12 (Boussignac con caudalímetro de 30 L/min, hasta 20 cmH2O) · Guía VMNI v3.0 (Fumero y Rodríguez): preparación y ajuste de la interfase · Capítulo de VMNI de esta app.",
  blocks:[
   {h:"Valorar", b:`<p>EAP cardiogénico (de primera) e insuficiencia respiratoria hipoxémica sin hipercapnia. Con acidosis respiratoria, binivel. Indicaciones y contraindicaciones completas: ${LK("pat-ventilacion-no-invasiva","Ventilación no invasiva")}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Explica la técnica, incorpora al paciente a 45° y monitoriza (SpO2, FR, TA, ECG).</li>
<li>Elige la mascarilla oronasal del tamaño adecuado; protege el puente nasal si va a ser largo.</li>
<li>Acércala a la cara sujetándola con la mano antes de poner el arnés, para que se adapte.</li>
<li><b>Con ventilador</b> (Monnal T60, Medumat Standard²): modo CPAP o VNI, empieza en <b>10 cmH2O</b> en la hipoxemia (5-8 en el EAP si no tolera, y sube${S}); ajusta la FiO2 a la SpO2 objetivo.</li>
<li><b>Boussignac</b> (válvula virtual): solo necesita un caudalímetro; la presión sube con el flujo de O2 (hasta unos 20 cmH2O con 30 L/min). ${SUCY}.</li>
<li>Ajusta el arnés con la tensión mínima: deben caber uno o dos dedos entre las cintas y la cara.</li></ol>`},
   {h:"Monitorizar", b:`<p>FR, trabajo respiratorio, SpO2, TA (la presión positiva baja la precarga), fugas, nivel de conciencia y tolerancia. Si no mejora en poco tiempo o empeora: IOT.</p>`},
   {h:"Notas", b:`<p>El O2 se gasta deprisa con flujos altos: calcula la autonomía (${LK("calc-o2","Oxígeno")}). Equipos: ${LK("eq-monnal-t60","Monnal T60")}, ${LK("eq-medumat-standard2","Medumat")}.</p>`}
  ]
 },

 "tecnicas|Oxigenoterapia de alto flujo": {
  upd:"21/11/2026",
  src:"TMU, cap. 2.7 (alto flujo por cánula nasal: 10-60 L/min en el adulto; inicio con FiO2 1 y el máximo flujo tolerado; titular por respuesta, confort y SpO2) y cap. 9.12 (índice ROX) · Manual del Monnal T60, IV.11 (función de oxigenoterapia: O2 de alta presión, humidificador y gafas específicas; no es un modo ventilatorio) · Chuleta HEMS (consumo de O2).",
  blocks:[
   {h:"Valorar", b:`<p>Insuficiencia respiratoria hipoxémica que no corrige con O2 convencional, sin indicación de IOT ni hipercapnia importante${S}. Calienta y humidifica, lava el espacio muerto y da algo de PEEP${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Monnal T60</b>: necesita O2 de alta presión, humidificador colocado por debajo del paciente, circuito exclusivo en la rama inspiratoria y gafas nasales de alto flujo; haz antes el autotest con el circuito de doble rama.</li>
<li>Empieza con <b>FiO2 1 y el flujo más alto que tolere</b> (hasta 60 L/min en el adulto) y titula por la SpO2 objetivo, el trabajo respiratorio y el confort.</li>
<li>Gafas de tamaño adecuado (no ocluyen más de la mitad de la narina${S}); boca cerrada si puede.</li>
<li>Calcula el O2: consumo ≈ flujo × (FiO2 − 0,21) / 0,79 L/min. A 60 L/min con FiO2 1 son 60 L/min de O2: con botellas de traslado no aguanta mucho (${LK("calc-o2","Oxígeno")}).</li></ol>`},
   {h:"Monitorizar", b:`<p>${LK("calc-pafi-spfi-e-indice-rox","Índice ROX")} [(SpO2/FiO2)/FR] a las 2, 6 y 12 h para predecir fracaso; FR, trabajo respiratorio, SpO2. Si no mejora: VMNI o IOT sin retrasarla.</p>`},
   {h:"Notas", b:`<p><span class="w">En la USVA no se puede hacer alto flujo nasal</span>: hay humidificador, pero no gafas de alto flujo. La alternativa con lo que lleva el SUC es la ${LK("tec-cpap","CPAP")} (Boussignac o ventilador). Capítulo útil para recibir o trasladar a un paciente que ya viene con alto flujo.</p>`}
  ]
 },

 "tecnicas|Oxigenoterapia convencional": {
  upd:"21/11/2026",
  src:"ERC 2025 (SpO2 objetivo 94-98 % tras la RCE y en el niño previamente sano) · TMU, caps. 2.1, 2.2 y 2.5 (Venturi), cap. 10.2 (reservorio a 15 L/min en el CO) · " + ATLSG + " y cap. 2 (mascarilla con reservorio a ≥ 10 L/min; bolsa-mascarilla a 15 L/min) · Notas del SUC (no hay válvula a demanda) · Objetivo 88-92 % en el riesgo de hipercapnia: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>El O2 es un fármaco: <b>titúlalo a una SpO2 objetivo</b>. En general 94-98 %; con riesgo de hipercapnia (EPOC, obesidad-hipoventilación, neuromusculares) 88-92 %${S}. Sin hipoxemia no suma, salvo CO, cianuro, neumotórax${S} o el paciente crítico inestable.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Gafas nasales</b> 1-6 L/min (FiO2 ≈ 24-44 %): hipoxemia leve, buena tolerancia.</li>
<li><b>Venturi</b> 24-50 %: FiO2 fija y conocida; de elección en el EPOC (24-28 %).</li>
<li><b>Mascarilla con reservorio</b> a 10-15 L/min, con la bolsa llena antes de ponerla: hipoxemia grave, trauma grave, CO y humo.</li>
<li><b>Bolsa-mascarilla</b> a 15 L/min si no ventila bien: sello en «C-E» con una mano o, mejor, a dos manos con un segundo reanimador; una ventilación cada 5-6 s${S}. Cánula orofaríngea si no hay reflejo nauseoso.</li>
<li>Calcula la FiO2 y la autonomía: ${LK("calc-fio2-con-gafas-y-venturi","FiO2 con gafas y Venturi")}, ${LK("calc-o2","Oxígeno")}.</li></ol>`},
   {h:"Monitorizar", b:`<p>SpO2 continua, FR y trabajo respiratorio, conciencia (hipercapnia en el retenedor). Si necesita reservorio y aun así no llega: ${LK("tec-oxigenoterapia-de-alto-flujo","alto flujo")}, ${LK("tec-cpap","CPAP")} o IOT.</p>`},
   {h:"Notas", b:`<p>El SUC no lleva válvula a demanda: lo máximo sin ventilador es la mascarilla con reservorio. En el EPOC, el nebulizador va con aire medicinal o con O2 limitado a 6 min${S}.</p>`}
  ]
 },

 "tecnicas|Descompresión con aguja": {
  upd:"21/11/2026",
  src:ATLSG + " (toracocentesis con aguja paso a paso: sitio en adulto y niño, catéter de 5-8 cm) y cap. 4 (5.º espacio, por delante de la línea axilar media; el 44 % de las punciones anteriores son demasiado mediales; tubo de tórax obligatorio después) y cap. 10 (niño: 2.º espacio, línea medioclavicular, 14-18 G) · Ranger Medic Handbook 2025, TCCC (14 G y 3,25 pulgadas; 5.º espacio en la línea axilar anterior de elección; nunca medial a la línea mamilar; descompresión bilateral en la PCR traumática).",
  blocks:[
   {h:"Valorar", b:`<p><b>Neumotórax a tensión</b>: diagnóstico clínico, no radiológico. Trauma torácico con dificultad respiratoria progresiva, hipotensión, hipoventilación del lado afecto, enfisema, ingurgitación yugular; en el ventilado, presiones que suben, desaturación e hipotensión. En la calle el diagnóstico es clínico (la USVA no lleva ecógrafo); en el hospital, el eFAST sin deslizamiento pleural lo apoya.</p>`},
   {h:"Tratar", b:`<ol>
<li>O2 a alto flujo; antisepsia rápida.</li>
<li><b>Sitio en el adulto</b>: <b>4.º-5.º espacio intercostal, por delante de la línea axilar media</b> (de elección). Alternativo: 2.º espacio en la línea medioclavicular, nunca medial a la línea mamilar ni dirigido al corazón.</li>
<li><b>Catéter</b> de 14 G y al menos 8 cm (3,25 pulgadas) en adultos grandes; 5 cm solo en adultos pequeños.</li>
<li>Entra por el <b>borde superior de la costilla inferior</b> con una jeringa con 3 mL de suero, aspirando: las burbujas confirman el espacio pleural.</li>
<li>Avanza el catéter, retira la aguja y escucha la salida de aire; fíjalo.</li>
<li>Si no mejora o vuelve a empeorar: repite, o pasa a ${LK("tec-toracostomia-digital","toracostomía digital")}.</li></ol>`},
   {h:"Pediatría", b:`<p>Niño: 2.º espacio intercostal en la línea medioclavicular, por encima del borde superior de la 3.ª costilla. En lactantes y niños pequeños, catéter de 14-18 G: uno demasiado largo puede crear el neumotórax en vez de resolverlo.</p>`},
   {h:"Monitorizar", b:`<p>Convierte el neumotórax a tensión en uno simple: puede reproducirse (catéter acodado u obstruido). Reevalúa continuamente; el tubo de tórax es obligatorio después.</p>`},
   {h:"Notas", b:`<p>PCR traumática con trauma de tronco: descompresión bilateral (o toracostomía digital, preferible) antes de dar por terminada la reanimación (${LK("pat-pcr-traumatica","PCR traumática")}).</p>`}
  ]
 },

 "tecnicas|Toracostomía digital": {
  upd:"21/11/2026",
  src:ATLSG + " (toracostomía digital y con tubo: sitio en el 4.º-5.º espacio entre las líneas axilares anterior y media, incisión de 2-3 cm, disección roma sobre la costilla, apertura de la pleura con pinza, barrido digital) · Ranger Medic Handbook 2025, TCCC (de elección en la PCR traumática; indicada si hay varias descompresiones, ninguna mejoría, evacuación larga o traslado en aeronave no presurizada) · Toracostomía simple en el ventilado: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Neumotórax o hemoneumotórax a tensión cuando la aguja falla o se reproduce, PCR traumática con trauma torácico, o antes de un traslado largo o en helicóptero con un neumotórax que se reproduce.</p>`},
   {h:"Tratar", b:`<ol>
<li>Brazo del lado afecto por encima de la cabeza; antisepsia amplia; anestesia local si está consciente.</li>
<li><b>Sitio</b>: 4.º-5.º espacio intercostal (a la altura del pezón o del surco submamario), entre las líneas axilares anterior y media.</li>
<li>Incisión de 2-3 cm paralela a las costillas; disección roma hacia el <b>borde superior de la costilla</b>.</li>
<li>Perfora la pleura con una pinza cerrada sujeta cerca de la punta (sin hundirla), ábrela para ensanchar.</li>
<li>Introduce el dedo: notarás la salida de aire o sangre y el pulmón; libera adherencias y coágulos.</li>
<li><b>Paciente ventilado</b>: puede dejarse abierta (toracostomía simple), tapada con un apósito no oclusivo${S}. Si se reproduce, vuelve a meter el dedo.</li>
<li><b>Respiración espontánea</b>: necesita tubo de tórax o un sello valvulado; si no, se convierte en un neumotórax abierto${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Presiones del respirador, SpO2, TA, sangrado por el orificio (hemotórax masivo: preaviso de cirugía).</p>`},
   {h:"Notas", b:`<p>En el hospital, tubo de 28-32 F en el mismo sitio. Material de toracostomía: ${SUCY}.</p>`}
  ]
 },

 "tecnicas|Vía intraósea": {
  upd:"21/11/2026",
  src:ATLSG + " (punción intraósea humeral y tibial proximal paso a paso; lidocaína si duele la infusión) · ERC 2025, Resumen ejecutivo (en la PCR del adulto, primero IV; IO si no se consigue en dos intentos) · Lidocaína intraósea: fabricante del sistema EZ-IO (†) · Contraindicaciones: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Acceso vascular urgente cuando la vía periférica falla o tardaría demasiado: PCR (en el adulto, tras dos intentos IV), shock, quemado grave, niño. Todo fármaco y fluido IV pasa por la IO.</p>
<p>No la pongas${S} en un hueso fracturado, con una IO previa en las últimas 48 h, con infección o quemadura en el sitio, prótesis, o sin referencias palpables.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Húmero proximal</b> (más flujo; adulto): mano sobre el ombligo, codo pegado al cuerpo; sitio en lo más prominente del troquíter, 1 cm por encima del cuello quirúrgico. Aguja hacia abajo, a 45° del plano horizontal.</li>
<li><b>Tibia proximal</b> (de elección en el niño): rodilla flexionada unos 30°; cara anteromedial, 1-3 cm por debajo de la tuberosidad tibial; perpendicular al hueso, alejándote de la fisis.</li>
<li>Con el taladro, apoya la aguja contra el hueso: debe verse la marca de 5 mm. Perfora unos 2 cm en el adulto (hasta que el conector toque la piel); en el lactante, para al perder la resistencia.</li>
<li>Retira el estilete: la aguja debe quedar firme. Aspira médula (no siempre sale).</li>
<li>Conecta la extensión purgada y lava con <b>10 mL de SSF</b> a presión (adulto)${S}; comprueba que no hay edema.</li>
<li>Si está consciente y la infusión duele: lidocaína 2 % sin conservantes (†) ${KG >= 40 ? '<span class="v">40 mg = 2 mL</span> en 2 min, espera 1 min y lava' : PD(0.5, null, "mg", 40, 20, "lidocaína 2 %") + " en 2 min"}.</li>
<li>Infunde con bolsa de presión o jeringa; fija con el estabilizador y anota la hora.</li></ol>`},
   {h:"Monitorizar", b:`<p>Extravasación (edema, dureza de la zona) y síndrome compartimental; flujo libre. Retírala en cuanto haya otra vía (máximo 24 h${S}).</p>`},
   {h:"Notas", b:`<p>En el niño, la aguja por peso y longitud: ${LK("pp-tabla-por-peso-o-edad","Tabla por peso")}.</p>`}
  ]
 },

 "tecnicas|Vías centrales": {
  upd:"21/11/2026",
  src:"Notas del SUC (en la calle no se canalizan vías centrales) · " + ATLSG + " (técnica de Seldinger femoral y subclavia infraclavicular, destrezas opcionales) · Cuidados de la vía central en el traslado: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p><b>En la USVA no se canalizan vías centrales en la calle</b>: la alternativa rápida es la ${LK("tec-via-intraosea","vía intraósea")} o una periférica gruesa. Lo habitual es encontrarlas en el traslado interhospitalario.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>En el traslado</b>${S}: comprueba la marca de la luz en la piel y la fijación; identifica cada luz y qué pasa por ella; no mezcles un vasoactivo con bolos en la misma luz.</li>
<li>Purga y cierra las luces que no uses; sin aire en los sistemas.</li>
<li>Vasoactivos y cloruro cálcico o potásico concentrados: mejor por la central si la hay.</li>
<li>Si sangra en el punto: compresión; si se sale parcialmente, no la reintroduzcas.</li></ol>`},
   {h:"Notas", b:`<p>Técnica de Seldinger (ATLS) para referencia: punción con aguja y jeringa aspirando, guía por la aguja, retirada de la aguja, pequeña incisión, dilatador y catéter sobre la guía sin soltarla nunca. Femoral: 1-2 cm por dentro de la arteria y 2-3 cm por debajo del ligamento inguinal.</p>`}
  ]
 },

 "tecnicas|Pericardiocentesis": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., cap. 4 (taponamiento: pericardiocentesis subxifoidea como medida temporal y de último recurso, catéter sobre aguja o Seldinger, guía ecográfica) y apéndice G (pericardiocentesis guiada por ecografía) · TMU, cap. 1.5 (pericarditis aguda y taponamiento: pericardiocentesis urgente, preferiblemente guiada por ecocardiografía) · Técnica subxifoidea: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p><b>Taponamiento</b> con shock o PCR: hipotensión, ingurgitación yugular, tonos apagados, AESP; derrame con colapso de cavidades derechas en la ecografía.</p>
<p>Traumático: el tratamiento es quirúrgico; la pericardiocentesis es un puente de último recurso si no hay cirujano. En la PCR traumática por taponamiento, la referencia es la toracotomía de reanimación (${LK("pat-pcr-traumatica","PCR traumática")}).</p>`},
   {h:"Tratar", b:`<ol>
<li>Monitoriza ECG y constantes antes, durante y después; guía ecográfica si se hace en el hospital; en la USVA, a ciegas (subxifoidea o paraesternal).</li>
<li>Antisepsia de la zona xifoidea; anestesia local si está consciente.</li>
<li><b>Subxifoidea</b>${S}: punción 1-2 cm por debajo y a la izquierda de la xifoides, a 30-45° con la piel, <b>dirigida al hombro izquierdo</b>, aspirando continuamente.</li>
<li>Usa un catéter grueso sobre aguja (o Seldinger) para dejar un catéter flexible: la prioridad es sacar sangre del saco.</li>
<li>Al aspirar, la TA y el pulso deben mejorar; con 20-50 mL puede bastar${S}. Fija el catéter para repetir si se rellena.</li>
<li>Si aparecen extrasístoles o elevación del ST, has tocado el miocardio: retira un poco${S}.</li></ol>`},
   {h:"Notas", b:`<p>Las complicaciones son frecuentes a ciegas (lesión coronaria o ventricular, neumotórax, arritmias). Patología médica: ${LK("pat-pericarditis-y-taponamiento","Pericarditis y taponamiento")}.</p>`}
  ]
 },

 "tecnicas|Maniobras vagales": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.10 (TPSV: masaje del seno carotídeo, técnica, contraindicaciones, atropina disponible; adenosina si falla) · ERC 2025, Resumen ejecutivo (pediatría: Valsalva modificado o bolsa de hielo en la cara; maniobras vagales también con valor diagnóstico en la taquicardia de QRS ancho) · Valsalva modificado (ensayo REVERT): práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>TPSV regular de QRS estrecho en un paciente estable. Primer escalón antes de la adenosina (${LK("pat-taquiarritmias","Taquiarritmias")}). Inestable: ${LK("tec-cardioversion-electrica","cardioversión")}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Registra el ECG (tira continua) mientras la haces: si revierte o se enlentece, lo verás.</li>
<li><b>Valsalva modificado</b>${S}: semisentado a 45°, que sople en una jeringa de 10 mL intentando mover el émbolo (unos 40 mmHg) durante 15 s; en ese momento, túmbalo y elévale las piernas a 45° durante 15 s. Vuelve a semisentarlo. Repite si no revierte.</li>
<li><b>Masaje del seno carotídeo</b>: tumbado, cuello en ligera extensión, masaje suave sobre la carótida derecha 5-10 s (nunca las dos a la vez). Si falla, a los 1-2 min la izquierda. <span class="w">No si hay soplo carotídeo o antecedente de ictus</span>; ten la atropina a mano.</li>
<li><b>Lactante</b>: bolsa con hielo y agua sobre la cara unos segundos (reflejo de inmersión). Niño mayor: Valsalva (soplar por una pajita o jeringa).</li>
<li>No uses la compresión de los globos oculares${S}.</li></ol>`},
   {h:"Notas", b:`<p>Si no revierte: adenosina (adulto 6-12-18 mg en bolo rápido con lavado de 20 mL; niño 0,1-0,2 mg/kg, máximo 6 mg, y luego 0,3 mg/kg).</p>`}
  ]
 },

 "tecnicas|Cardioversión eléctrica": {
  upd:"21/11/2026",
  src:"ERC 2025, Resumen ejecutivo (cardioversión sincronizada: indicaciones, sedoanalgesia, energías iniciales, amiodarona si falla) · TMU, cap. 1.10 (posición anteroposterior en la FA, bradicardia tras la cardioversión) · Capítulo «Desfibrilación, cardioversión y marcapasos» de esta app. · Guía del operador del ZOLL X Series, 9650-001355-01 Rev. M (†) (salida de SINC tras cada descarga; sin marca no descarga)",
  blocks:[
   {h:"Valorar", b:`<p>Taquiarritmia con pulso y signos de gravedad (shock, síncope, isquemia, insuficiencia cardiaca), o TV monomorfa con cardiopatía estructural aunque esté estable.</p>`},
   {h:"Tratar", b:`<ol>
<li>O2, vía, aspiración y material de vía aérea preparados; explica al paciente.</li>
<li>Parches: anteroposterior de elección en la FA; anterolateral en el resto.</li>
<li>Sedoanalgesia breve (dosis en ${LK("eq-desfibrilacion-cardioversion-y-marcapasos","el capítulo del equipo")}); cuidado con la hipotensión.</li>
<li>Activa <b>SINC.</b> y comprueba que la marca «S» cae sobre cada R (en el ZOLL X Series, sin marca no descarga).</li>
<li>Energía inicial: <b>FA, la máxima</b>; flúter y TPSV, 70-120 J; TV con pulso, 120-150 J.</li>
<li>Avisa, que nadie toque al paciente, y mantén pulsado hasta que descargue.</li>
<li>Si falla: reactiva SINC (el ZOLL sale de SINC tras cada descarga), sube la energía y repite. Si no revierte y sigue inestable, amiodarona 300 mg IV en 10-20 min y vuelve a intentarlo.</li></ol>`},
   {h:"Monitorizar", b:`<p>Ritmo, TA, SpO2 y vía aérea hasta que despierte; bradicardia tras la cardioversión (atropina, isoprenalina y marcapasos preparados).</p>`},
   {h:"Notas", b:`<p>FA de más de 48 h o de inicio desconocido en el paciente estable: no se cardiovierte sin anticoagulación previa (${LK("pat-fibrilacion-auricular","FA")}).</p>`}
  ]
 },

 "tecnicas|Marcapasos transcutáneo": {
  upd:"21/11/2026",
  src:"TMU, cap. 1.1 (marcapasos transcutáneo: analgesia y sedación, parches anterior y posterior, FC 80, 10-20 mA hasta captura, hasta 200 mA en el inconsciente, captura con pulso femoral) · ERC 2025, Resumen ejecutivo (bradicardia: marcapasos si no responde a fármacos; puente al transvenoso; asistolia con ondas P; puñopercusión mientras llega) · Capítulo «Desfibrilación, cardioversión y marcapasos» de esta app. · Guía del operador del ZOLL X Series, 9650-001355-01 Rev. M (†) (menú del botón MARCP)",
  blocks:[
   {h:"Valorar", b:`<p>Bradicardia con signos de gravedad que no responde a atropina ni a fármacos de segunda línea; BAV de alto grado con QRS ancho (la atropina no sirve); asistolia con ondas P.</p>`},
   {h:"Tratar", b:`<ol>
<li>Analgesia y sedación ligera (dosis en ${LK("eq-desfibrilacion-cardioversion-y-marcapasos","el capítulo del equipo")}).</li>
<li>Parches <b>anterior</b> (sobre el ápex) y <b>posterior</b> (medial a la escápula izquierda); conecta también los cables de ECG para el modo a demanda.</li>
<li>Modo a demanda, <b>FC 80</b>.</li>
<li>Empieza en <b>10-20 mA</b> y sube hasta la <b>captura eléctrica</b> (espiga seguida de QRS ancho y su T); hasta 200 mA en el inconsciente. En el ZOLL: botón MARCP → Modo, Frecuencia, Iniciar marcapasos y Salida.</li>
<li>Confirma la <b>captura mecánica</b> con el pulso femoral (el carotídeo engaña por la contracción muscular) y la TA.</li>
<li>Deja la intensidad un margen por encima del umbral (unos 10 mA${S}).</li>
<li>Mientras llega el marcapasos, si la atropina falla, puñopercusión.</li></ol>`},
   {h:"Monitorizar", b:`<p>Captura continua (eléctrica y mecánica), dolor y sedación, piel bajo los parches. Traslado a centro con marcapasos transvenoso.</p>`},
   {h:"Notas", b:`<p>Fármacos y causas reversibles (hiperpotasemia, betabloqueantes, calcioantagonistas, digoxina): ${LK("pat-bradiarritmias","Bradiarritmias")}.</p>`}
  ]
 }

});

/* ---------- LOTE 10c · Técnicas: trauma, movilización y otras (21/11/2026) ---------- */
const RMH = "Ranger Medic Handbook 2025, TCCC";
const IGHM = "IGESAN, Guía de práctica clínica para el manejo del trauma grave (algoritmo de hemorragia: torniquete, hemostático, vendaje de emergencia, cinturón pélvico)";

Object.assign(CHAPTERS, {

 "tecnicas|Torniquete": {
  upd:"21/11/2026",
  src:ATLSG + " (torniquete de combate paso a paso: proximal al sangrado, nunca sobre una articulación, hasta que pare, hora anotada, segundo torniquete por encima) · " + RMH + " (sobre la piel a 5-7 cm de la herida; si persiste el pulso distal, apretar más o segundo torniquete; antes de aflojarlo en el shock, respuesta a la reanimación) · " + IGHM + " (intentar retirarlo en &lt; 2 h si se puede controlar de otro modo; no retirarlo si lleva &gt; 6 h salvo vigilancia y laboratorio; registro de tiempos).",
  blocks:[
   {h:"Valorar", b:`<p>Hemorragia exanguinante de una extremidad que no para con presión directa, amputación traumática, o escena insegura o con múltiples víctimas en la que no puedes mantener la presión.</p>`},
   {h:"Tratar", b:`<ol>
<li>Pasa la extremidad por el lazo y colócalo <b>sobre la piel, 5-7 cm por encima de la herida</b>, nunca sobre una articulación. Sin tiempo para exponer (bajo amenaza): lo más alto posible y sobre la ropa; recolócalo después.</li>
<li>Tira de la cinta hasta ajustar y adhiérela alrededor.</li>
<li>Gira la varilla <b>hasta que pare el sangrado y desaparezca el pulso distal</b>; trábala en el broche y asegúrala.</li>
<li>Duele: pon analgesia (${LK("pat-sedoanalgesia","Sedoanalgesia")}), no lo aflojes por eso.</li>
<li>Si sigue sangrando o hay pulso distal: aprieta más o pon un <b>segundo torniquete justo por encima</b>, pegado al primero.</li>
<li><b>Anota la hora</b> en el torniquete y en el parte; avisa al hospital.</li></ol>`},
   {h:"Monitorizar", b:`<p>Sangrado, pulso distal ausente, que no se afloje con los traslados. Reevalúa: si la herida se puede controlar con hemostático y vendaje compresivo, puede convertirse, siempre que el paciente esté estable y haya respondido a la reanimación (pulso periférico y conciencia normales).</p>`},
   {h:"Notas", b:`<p>Intenta no superar 2 h si hay alternativa; si lleva más de 6 h, no lo retires fuera del hospital. Zonas no torniquetables (ingle, axila, cuello): ${LK("tec-empaquetamiento-de-heridas","empaquetamiento")}. Ver ${LK("pat-hemorragia-exanguinante","Hemorragia exanguinante")}.</p>`}
  ]
 },

 "tecnicas|Empaquetamiento de heridas": {
  upd:"21/11/2026",
  src:ATLSG + " (empaquetamiento: exponer, localizar el sangrado activo, apilar gasa y presionar 5-10 min con gasa común o 3 min con gasa hemostática) · " + RMH + " (gasa hemostática dentro de la cavidad con al menos 3 min de presión directa) · " + IGHM + " (agente hemostático y compresión manual 1-3 min según el fabricante; vendaje de emergencia).",
  blocks:[
   {h:"Valorar", b:`<p>Herida profunda que sangra en una zona donde no cabe torniquete (ingle, axila, base del cuello, glúteo) o como complemento antes de convertir un torniquete.</p>`},
   {h:"Tratar", b:`<ol>
<li>Expón la herida (corta la ropa) y quita coágulos y sangre con gasas para ver de dónde sale.</li>
<li>Presión directa con los dedos sobre el punto que sangra mientras preparas la gasa.</li>
<li><b>Mete la gasa hemostática</b> (o gasa normal) directamente sobre el foco y sigue rellenando la cavidad, apretando con los dedos, hasta llenarla y sobresalir un poco.</li>
<li><b>Presión firme y mantenida</b>: al menos 3 min con gasa hemostática (o lo que diga el fabricante); 5-10 min con gasa común.</li>
<li>Cubre con un ${LK("tec-vendaje-compresivo","vendaje compresivo")} sin retirar la gasa.</li></ol>`},
   {h:"Monitorizar", b:`<p>Que el vendaje no se empape; si vuelve a sangrar, no saques la gasa: añade más encima y presiona de nuevo${S}.</p>`},
   {h:"Notas", b:`<p>No empaquetes el tórax ni el abdomen abiertos${S}. Sangrado de la base del cuello: presión directa mantenida durante el traslado${S}.</p>`}
  ]
 },

 "tecnicas|Vendaje compresivo": {
  upd:"21/11/2026",
  src:IGHM + " · " + RMH + " (vendaje compresivo, con hemostático si hace falta, para hemorragias compresibles o para convertir un torniquete) · Técnica del vendaje de emergencia: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Hemorragia compresible que cede con presión, tras empaquetar una herida, o para mantener la presión liberando tus manos.</p>`},
   {h:"Tratar", b:`<ol>
<li>Pon la compresa del vendaje (o gasas) directamente sobre la herida o el empaquetamiento.</li>
<li>Da una vuelta y, en los vendajes de emergencia con barra de presión, pasa la venda por la barra y cambia de sentido para concentrar la presión sobre la herida${S}.</li>
<li>Sigue envolviendo con tensión firme, cubriendo toda la compresa, y fija el extremo${S}.</li>
<li>Comprueba la perfusión distal: relleno capilar, color y pulso${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Sangrado que atraviesa el vendaje (añade otro encima o pasa a torniquete), perfusión distal, dolor.</p>`},
   {h:"Notas", b:`<p>Si el vendaje no controla una hemorragia de extremidad: ${LK("tec-torniquete","torniquete")}.</p>`}
  ]
 },

 "tecnicas|Cinturón pélvico": {
  upd:"21/11/2026",
  src:ATLSG + " (aplicación del inmovilizador pélvico paso a paso: trocánteres mayores, rotación interna de los miembros, sábana como alternativa) · " + IGHM + " · Indicaciones y precauciones: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Mecanismo de alta energía con shock sin otra causa, dolor pélvico o deformidad, o paciente inconsciente con mecanismo compatible: ponlo <b>ante la mínima sospecha</b>, antes de movilizar${S}. No hagas maniobras de compresión-separación repetidas${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Localiza los <b>trocánteres mayores</b>: el cinturón va centrado sobre ellos, no sobre las crestas ilíacas${S}.</li>
<li>Junta y rota hacia dentro los pies o los primeros dedos y átalos con venda o esparadrapo.</li>
<li>Pásalo por debajo con la mínima movilización: deslizándolo desde los pies hacia arriba entre dos personas por el hueco de las rodillas, o al girar al paciente sobre la camilla de cuchara${S}.</li>
<li>Céntralo, ciérralo por delante y tensa hasta el clic o la marca del dispositivo; con sábana, cruza los extremos y fíjalos con pinzas.</li>
<li>Vacía bolsillos y saca objetos de la zona${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Hemodinámica, posición (que no suba al abdomen al movilizar), pulsos y piel de los miembros inferiores. Anota la hora.</p>`},
   {h:"Notas", b:`<p>Herida abierta en la pelvis: empaqueta y pon la faja encima. Manejo: ${LK("pat-trauma-pelvico","Trauma pélvico")}.</p>`}
  ]
 },

 "tecnicas|Collarín cervical": {
  upd:"21/11/2026",
  src:"IGESAN, Guía de práctica clínica para el manejo del trauma grave (valorar el collarín según los criterios NEXUS y canadienses; apertura de vía aérea con control cervical bimanual) · ATLS 10.ª ed., caps. 2 y 7 y apéndice G (restricción de movimiento espinal; collarín tras retirar el casco) · Medición y contraindicaciones: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>No todo trauma necesita collarín: aplica ${LK("calc-nexus","NEXUS")} o la ${LK("calc-canadian-c-spine","regla canadiense")} en el paciente alerta. Inconsciente con mecanismo compatible: restricción del movimiento espinal.</p>`},
   {h:"Tratar", b:`<ol>
<li>Primero <b>control manual</b> de la cabeza en posición neutra, desde atrás o lateral${S}.</li>
<li><b>Mide</b> con los dedos la distancia del trapecio a la línea de la mandíbula y ajusta el collarín a esa marca${S}.</li>
<li>Coloca la pieza posterior y luego la anterior apoyada en el mentón; cierra con firmeza sin comprimir el cuello${S}.</li>
<li>Mantén el control manual hasta fijar la cabeza a la camilla o colchón (inmovilizador de cabeza o bloques).</li></ol>`},
   {h:"Monitorizar", b:`<p>Vía aérea y vómito (el collarín dificulta abrir la boca: aspiración preparada), ingurgitación yugular (aflójalo si sospechas HTIC y sobra presión${S}), dolor, piel.</p>`},
   {h:"Notas", b:`<p>No lo pongas a la fuerza${S}: si hay dolor o resistencia al alinear, o deformidad previa (espondilitis anquilosante), inmoviliza en la posición encontrada con almohadillado. Herida penetrante cervical sin déficit: el collarín puede ocultar un hematoma o la vía aérea${S}. Para intubar, abre la pieza anterior y que un ayudante mantenga la alineación.</p>`}
  ]
 },

 "tecnicas|Camilla de cuchara": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., apéndice G (la tabla espinal larga solo para el traslado y retirarla cuanto antes; movilización en bloque) · Uso de la camilla de cuchara: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Para recoger del suelo y trasladar al trauma con la mínima movilización${S}: mueve menos la columna y la pelvis que el volteo. Es para transferir, no para trasladar largo: pásalo al ${LK("tec-colchon-de-vacio","colchón de vacío")}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Control cervical manual y collarín si procede.</li>
<li>Ajusta la longitud de la camilla junto al paciente (cabeza a pies) y sepárala en sus dos mitades${S}.</li>
<li>Introduce cada mitad por un lateral, ladeando mínimamente al paciente (unos 10-15°) hacia el lado contrario${S}.</li>
<li>Une primero el cierre de la cabeza y luego el de los pies, comprobando que no pinzas piel ni ropa${S}.</li>
<li>Fija con correas y bloques de cabeza; levanta entre cuatro a la orden de quien lleva la cabeza${S}.</li></ol>`},
   {h:"Notas", b:`<p>Con sospecha pélvica, la cuchara evita el volteo: pon el ${LK("tec-cinturon-pelvico","cinturón")} aprovechando la maniobra.</p>`}
  ]
 },

 "tecnicas|Colchón de vacío": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., apéndice G (pasar de la tabla espinal a una superficie acolchada cuanto antes por el riesgo de úlceras; mantener la restricción del movimiento hasta descartar lesión) · Uso del colchón de vacío: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Dispositivo de elección para el <b>traslado</b> del politraumatizado con sospecha de lesión espinal o pélvica${S}: se amolda, inmoviliza todo el cuerpo y evita las úlceras de la tabla.</p>`},
   {h:"Tratar", b:`<ol>
<li>Coloca el colchón en la camilla y reparte las bolitas de forma uniforme${S}.</li>
<li>Transfiere al paciente con la ${LK("tec-camilla-de-cuchara","camilla de cuchara")}, centrado.</li>
<li>Moldea los laterales del colchón contra el cuerpo y la cabeza (o usa bloques) mientras un ayudante mantiene la alineación${S}.</li>
<li>Haz el vacío con la bomba hasta que quede rígido; cierra la válvula${S}.</li>
<li>Fija con las correas y comprueba que no queda holgura${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Rigidez durante el traslado (si se ablanda, vuelve a hacer vacío), puntos de presión, temperatura (el colchón aísla del frío), acceso a las vías y al tórax${S}.</p>`},
   {h:"Notas", b:`<p>En altitud, el vacío del colchón pierde rigidez al subir y gana al bajar: revísalo en vuelo${S}.</p>`}
  ]
 },

 "tecnicas|Retirada de casco": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., cap. 2 (retirada del casco entre dos personas para manejar la vía aérea) y apéndice G (remoción del casco paso a paso; cortador de yeso si hay dolor o parestesias o lesión cervical conocida).",
  blocks:[
   {h:"Valorar", b:`<p>Casco integral en un paciente que necesita manejo de la vía aérea, que vomita o que no puedes valorar bien. Es un procedimiento de <b>dos personas</b>.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Primera persona</b> (desde la cabeza): sujeta el casco con una mano a cada lado, cogiendo con los dedos la mandíbula para que no se desplace si el barbiquejo está flojo.</li>
<li><b>Segunda persona</b>: abre la visera, corta o suelta el barbiquejo en las anillas.</li>
<li>La segunda persona toma el control: una mano en el ángulo de la mandíbula (pulgar a un lado y dedos al otro) y la otra bajo el occipucio.</li>
<li>La primera persona abre el casco hacia los lados para liberar las orejas y lo retira con cuidado; para pasar la nariz, inclínalo hacia atrás y elévalo.</li>
<li>Durante la maniobra, la segunda persona evita cualquier lateralización y sostiene el peso de la cabeza al salir el occipital (rellena con almohadilla si hace falta para mantenerla neutra${S}).</li>
<li>La primera persona retoma el control desde arriba y se coloca el ${LK("tec-collarin-cervical","collarín")}.</li></ol>`},
   {h:"Notas", b:`<p>Si la retirada produce dolor o parestesias, para: el casco se corta en el hospital con cortador de yeso.</p>`}
  ]
 },

 "tecnicas|Dispositivo de extricación": {
  upd:"21/11/2026",
  src:"Práctica clínica y técnica consolidada (*): no hay documento del proyecto sobre el dispositivo de extricación tipo KED · Criterios de restricción espinal: IGESAN (NEXUS y canadiense).",
  blocks:[
   {h:"Valorar", b:`<p>Paciente <b>estable</b> atrapado sentado en un vehículo con sospecha de lesión espinal${S}. Si está inestable o la escena es peligrosa: <b>extracción rápida</b> con control manual, sin dispositivo${S}. Si está alerta, sin déficit y puede salir por su pie, la autoextricación guiada mueve menos la columna${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li>Control cervical manual desde atrás o lateral y ${LK("tec-collarin-cervical","collarín")}${S}.</li>
<li>Despega al paciente del respaldo lo justo para pasar el dispositivo por detrás, centrado en la columna, con la parte superior a la altura de la cabeza${S}.</li>
<li>Ajusta las aletas laterales bajo las axilas y cierra las correas del tórax: <b>media, inferior y superior</b> (la superior sin comprimir la respiración)${S}.</li>
<li>Pasa las correas de las piernas por debajo de cada muslo y ciérralas${S}.</li>
<li>Rellena el hueco entre la cabeza y el dispositivo y fija la cabeza con las cintas frontal y mentoniana${S}.</li>
<li>Gira al paciente en bloque y deslízalo sobre la tabla o la cuchara; afloja las correas de las piernas y del tórax al tumbarlo${S}.</li></ol>`},
   {h:"Notas", b:`<p>Coordina con bomberos el momento de la extracción y el corte del vehículo. Con sospecha pélvica, no tenses las correas de las piernas${S}.</p>`}
  ]
 },

 "tecnicas|Volteo y movilización del traumatizado": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., apéndice G (retirada de la tabla espinal larga: cuatro personas, quien lleva la cabeza dirige, giro en bloque, examen de la espalda) · Elevación en puente y volteo a prono: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Volteo en bloque para examinar la espalda, colocar o retirar un dispositivo o poner al paciente boca arriba. Con sospecha pélvica, evítalo y usa la ${LK("tec-camilla-de-cuchara","cuchara")}.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Cuatro personas</b>: cabeza y cuello (dirige), tórax, pelvis y piernas, y una cuarta que explora la espalda y coloca o retira el material.</li>
<li>Explica al paciente lo que vais a hacer; que cruce los brazos sobre el pecho si puede. Ata las piernas si hace falta.</li>
<li>Quien lleva la cabeza mete las manos bajo los hombros, palmas arriba, con los antebrazos a lo largo del cuello.</li>
<li>Quien lleva el tórax coge el hombro y la pelvis del lado contrario; quien lleva la pelvis cruza sus manos con las del anterior, una en la pelvis y otra en las piernas.</li>
<li>A la orden de la cabeza, giro en bloque hacia el lado; explora la espalda y vuelve a supino a la orden.</li>
<li><b>Desde prono</b>${S}: gira en dos tiempos hacia el lado donde está el dispositivo, con la cara mirando hacia donde vas a girar.</li></ol>`},
   {h:"Notas", b:`<p>Alternativa sin volteo: elevación en puente (varias personas a ambos lados levantan a la vez unos centímetros y otra desliza el material)${S}.</p>`}
  ]
 },

 "tecnicas|Sondaje gástrico": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., cap. 1 (sonda gástrica: descomprimir, reducir el riesgo de aspiración sin eliminarlo; orogástrica si sospechas fractura de la lámina cribosa) · Chuleta HEMS · Hamilton T1 de David (SNG en todo paciente intubado que vuela) · Técnica y medida: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Paciente intubado (sobre todo si ha recibido ventilación con bolsa o va a volar), distensión gástrica que dificulta la ventilación, vómitos repetidos con bajo nivel de conciencia${S}.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>Orogástrica</b> si sospechas fractura de base de cráneo o trauma facial grave: nada por la nariz.</li>
<li>Mide la longitud: punta de la nariz, lóbulo de la oreja y apéndice xifoides; marca la sonda${S}.</li>
<li>Lubrica; en el intubado, cabeza ligeramente flexionada si no hay sospecha cervical, o ayúdate del laringoscopio${S}.</li>
<li>Avanza sin forzar hasta la marca. Tos, desaturación o salida por la boca en el paciente despierto: retírala${S}.</li>
<li>Comprueba aspirando contenido gástrico y fija; déjala a bolsa o a aspiración${S}.</li></ol>`},
   {h:"Notas", b:`<p>Sangre en el aspirado: puede ser tragada, por la inserción o una lesión digestiva real. Neonatos: ${LK("neo-patologia-quirurgica-urgente","Patología quirúrgica urgente")}.</p>`}
  ]
 },

 "tecnicas|Sondaje vesical": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., cap. 1 (sonda vesical: contraindicada si se sospecha lesión de uretra; explorar periné y genitales antes) y cap. 3 (diuresis objetivo de 0,5 mL/kg/h en el adulto y 1 mL/kg/h en el niño mayor de 1 año) · Técnica: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Rara vez en la calle; útil en el traslado interhospitalario largo del crítico, el shock o el quemado grave para medir la diuresis${S}, o en la retención aguda de orina.</p>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Antes, explora periné y genitales</b>: <span class="w">no sondes si hay sangre en el meato o equimosis perineal</span> (sospecha de lesión uretral).</li>
<li>Técnica estéril: limpieza de genitales, lubricante (con anestésico si lo hay), sonda de Foley de 14-16 Ch en el adulto${S}.</li>
<li>Avanza hasta que salga orina y unos centímetros más antes de inflar el balón (con agua estéril, el volumen que indica la sonda)${S}.</li>
<li>No fuerces si encuentras resistencia (estenosis, próstata): pide valoración urológica.</li>
<li>En el varón, vuelve a colocar el prepucio en su sitio (parafimosis)${S}.</li></ol>
<p>Diuresis objetivo: ${KG >= 40 ? '<span class="v">0,5 mL/kg/h → ' + out(Math.round(0.5*KG)) + ' mL/h</span>' : '<span class="v">1 mL/kg/h → ' + out(Math.round(KG)) + ' mL/h</span> (niño mayor de 1 año)'}.</p>`},
   {h:"Notas", b:`<p>Retención con mucho volumen: vacía de una vez sin pinzar${S}.</p>`}
  ]
 },

 "tecnicas|Exploración neurológica básica": {
  upd:"21/11/2026",
  src:"ATLS 10.ª ed., apéndice G (examen neurológico abreviado: pupilas, GCS por componentes con estímulo en el lecho ungueal, trapecio o escotadura supraorbitaria, signos de lateralización) · SVATP, Traumatismo de columna (escala motora 0-5, sensibilidad y tono anal, ASIA) · Niveles motores y sensitivos clave: práctica consolidada (*).",
  blocks:[
   {h:"Valorar", b:`<p>Exploración rápida y repetible, que se anota con la hora para comparar: <b>GCS, pupilas, lateralización</b> y, en el trauma, <b>nivel medular</b>.</p>`},
   {h:"Tratar", b:`<ol>
<li><b>GCS por componentes</b> (${LK("calc-escala-de-coma-de-glasgow","GCS")}): primero espontáneo, luego a la voz y después estímulo doloroso en el lecho ungueal, el trapecio o la escotadura supraorbitaria. Anota «NV» si algo impide valorar un componente (intubado, ojos edematizados).</li>
<li><b>Pupilas</b>: tamaño, forma, simetría y reactividad.</li>
<li><b>Lateralización</b>: compara la fuerza de brazos y piernas de ambos lados. Ictus: ${LK("calc-escala-de-cincinnati","Cincinnati")}, ${LK("calc-escala-race","RACE")}.</li>
<li><b>Fuerza</b> por grupos de 0 a 5 (0 nada; 1 contracción visible; 2 sin vencer la gravedad; 3 contra la gravedad; 4 contra resistencia leve; 5 normal).</li>
<li><b>Niveles motores clave</b>${S}: C5 flexión del codo, C6 extensión de la muñeca, C7 extensión del codo, C8 flexión de los dedos, T1 separación del meñique; L2 flexión de la cadera, L3 extensión de la rodilla, L4 flexión dorsal del tobillo, L5 extensión del 1.er dedo, S1 flexión plantar.</li>
<li><b>Sensibilidad</b> (dolor y tacto) buscando un nivel${S}: C4 clavícula, T4 mamilas, T10 ombligo, L1 ingle. Explora también la zona perianal.</li>
<li>Signos de lesión medular: priapismo, respiración diafragmática, shock con bradicardia y piel caliente (neurogénico)${S}.</li></ol>`},
   {h:"Monitorizar", b:`<p>Repite GCS y pupilas con cada cambio y antes de sedar o relajar (anota la exploración previa a la IOT${S}). Descenso de 2 puntos en el GCS, anisocoria nueva o focalidad: deterioro.</p>`},
   {h:"Notas", b:`<p>Lesión medular completa o incompleta (ASIA A-E) y síndromes (central, Brown-Séquard, anterior): ${LK("pat-trauma-raquimedular","Trauma raquimedular")}. Escala para el intubado: ${LK("calc-escala-four","FOUR")}.</p>`}
  ]
 }

});


/* ================= Entrega 2 · Angioedema y Analgesia y antieméticos (28/11/2026) =================
   Redactado en el proyecto SVA Extrahospitalaria con sus fuentes. Usa LK, DK, S, T, out, rngO y KG. */
Object.assign(CHAPTERS, {

 "patologias|Angioedema": {
  upd:"28/11/2026",
  rel:["far-adrenalina", "far-dexclorfeniramina", "far-corticoides", "pat-anafilaxia", "pat-via-aerea-dificil", "tec-cricotiroidotomia", "ped-urticaria-y-angioedema"],
  src:"TMU, cap. 12.6 (urticaria aguda y angioedema: tipos, antihistamínicos, corticoides, C1-inh, icatibant, IECA) y cap. 12.2 (anafilaxia: adrenalina IM, IOT precoz con tubo ≤ 7 sin relajar, cricotiroidotomía) · Protocolo de anafilaxia IGESAN (Defensa, 2022), algoritmos A y B · IGESAN, Guía de trauma grave, apdos. 7.2.7.2, 7.2.7.5 y 7.2.7.7 (dexclorfeniramina, hidrocortisona y metilprednisolona en el angioedema) y 7.1.7.1 (tranexámico) · Ranger Medic Handbook 2025, p. 93 (vía aérea definitiva precoz) · Tus notas del SUC (kit de cricotiroidotomía) · Tu hoja de fármacos (dosis). "+S+" conocimiento clínico consolidado, no presente en los documentos.",
  blocks:[
   {h:"Valorar", b:`<p>Edema profundo de dermis, tejido subcutáneo y submucosa. Afecta a cara (labios, lengua, párpados), vía aérea superior, genitales, extremidades y submucosa intestinal (dolor abdominal).</p>
<ol><li><b>Vía aérea primero</b>: cambio de voz, estridor, disfagia, babeo, edema de lengua, úvula o suelo de la boca${S}.</li>
<li><b>¿Es anafilaxia?</b> Basta afectación de piel o mucosas con compromiso respiratorio o hipotensión → ${LK("pat-anafilaxia","Anafilaxia")}.</li>
<li><b>¿Qué mecanismo?</b> El tratamiento es distinto.
 <ul><li><b>Histaminérgico (alérgico)</b>: suele ir con urticaria. Alimentos, fármacos, picaduras, látex.</li>
 <li><b>Bradicinérgico</b>: hereditario (déficit o disfunción de C1-inh, mutación del FXII), por IECA o ARA-II (también gliptinas), adquirido (linfoproliferativos, autoinmunes, gammapatías) o idiopático. Sin habones ni prurito${S}. <span class="w">El hereditario no responde a antihistamínicos ni a corticoides</span>; el resto de los bradicinérgicos tampoco suele hacerlo${S}.</li></ul></li>
<li>Pregunta por IECA, ARA-II, gliptinas, AAS y AINE, episodios previos y familiares con lo mismo. Si tiene un angioedema hereditario conocido, pregunta si lleva su propio icatibant o C1-inh${S}.</li></ol>`},
   {h:"Tratar", f:() => {
     const im = Math.min(0.5, 0.01*KG);
     const ruc = KG < 84 ? out(50*KG) + " UI (50 UI/kg)" : "4.200 UI (2 viales)";
     return `<ol><li><b>Vía aérea comprometida o en riesgo</b>: O2, el más experto, todo preparado para una vía aérea difícil (${LK("pat-via-aerea-dificil","Vía aérea difícil")}).
 <ul><li>IOT <b>precoz</b>, con tubo de calibre pequeño (≤ 7) y <span class="w">sin relajar</span>. Esperar hace que la obstrucción progrese y que haya que ir a la cricotiroidotomía.</li>
 <li><span class="w">No repitas intentos</span>: aumentan el edema laríngeo. Si fallas, vía quirúrgica (${LK("tec-cricotiroidotomia","Cricotiroidotomía")}). La USVA lleva kit de cricotiroidotomía.</li></ul></li>
<li><b>Anafilaxia, o duda con el mecanismo</b>: trata como anafilaxia${S}. <b>Adrenalina IM</b> en la cara anterolateral del muslo, 0,01 mg/kg, máx 0,5 mg → <span class="v">${out(im)} mg = ${out(im)} mL</span> de 1 mg/mL. Repite cada 5-15 min si no responde. En el bradicinérgico la respuesta es escasa${S}.</li>
<li><b>Histaminérgico sin anafilaxia</b>:
 <ul><li>Dexclorfeniramina <span class="v">5 mg</span> IV lento o IM.</li>
 <li>Metilprednisolona 1 mg/kg IV o IM → <span class="v">${out(KG)} mg</span> (TMU). Tu hoja: 1-2 mg/kg → <span class="v">${rngO(KG, 2*KG)} mg</span>. O hidrocortisona <span class="v">100-200 mg</span> IV.</li></ul></li>
<li><b>Hereditario</b> (crisis moderada o grave). Si el paciente lleva su medicación, adminístrala${S}:
 <ul><li>Icatibant <span class="v">30 mg SC</span> (3 mL en la pared abdominal). Repetible a las 6 h si no mejora, máx 3 dosis en 24 h.</li>
 <li>C1-inh plasmático (Berinert), 20 UI/kg en perfusión rápida → <span class="v">${out(20*KG)} UI</span> (vial de 500 UI). C1-inh recombinante (Ruconest) → <span class="v">${ruc}</span>.</li>
 <li><span class="w">El icatibant y el C1-inh no están en el ampulario ni en la mochila circulatoria.</span> Donde no hay estos fármacos se usa plasma fresco congelado.</li></ul></li>
<li><b>Por IECA o ARA-II</b>: si es leve o moderado, basta con retirar el fármaco y observar. La mayoría remite en 24-48 h. Si afecta a la vía aérea, punto 1.</li></ol>`;}},
   {h:"Monitorizar", b:`<p>Voz, estridor, babeo, trabajo respiratorio, SpO2 y FR de forma continua: la progresión puede ser rápida${S}. TA y FC si hay criterios de anafilaxia. Tras la IOT, capnografía${S}.</p>
<p>Traslada siempre si hay afectación de lengua, suelo de la boca o laringe, con preaviso si la vía aérea está comprometida${S}. Tras una anafilaxia: observación de 6-8 h, y de 12-24 h si fue grave o refractaria.</p>`},
   {h:"Notas", b:`<ul><li>Desencadenantes del hereditario: traumatismos cervicofaciales, manipulaciones dentales, cirugía maxilofacial, endoscopias e intubación.</li>
<li>El angioedema por IECA puede aparecer aunque el paciente lleve años con el fármaco${S}.</li>
<li>El tranexámico figura con la indicación de edema angioneurótico hereditario (IGESAN, trauma 7.1.7.1), pero en la crisis el TMU indica C1-inh o icatibant.</li>
<li>Niño: ${LK("ped-urticaria-y-angioedema","Urticaria y angioedema en pediatría")}.</li></ul>`}
  ]
 },

 "patologias|Analgesia y antieméticos": {
  upd:"28/11/2026",
  rel:["far-no-opioides", "far-morfina", "far-fentanilo", "far-ketamina", "far-antiemeticos", "far-naloxona", "pat-sedoanalgesia", "pat-nauseas-y-vomitos", "pat-distonia-aguda", "calc-flacc"],
  src:"IGESAN, Guía de trauma grave, apdos. 7.3.1.4 (escalera analgésica), 7.3.4.1-7.3.4.3 (valoración OPQRST, analgesia por EVA, ondansetrón y granisetrón) y 7.2.7.6 (ketamina) · IGESAN, RCP v.2, anexo 17.1.4 (riesgos de AINE y opioides) · IGESAN, SCA, apdo. 6.4.4 (morfina) · TMU, caps. 4.2 (no retrasar la analgesia), 4.6 y 4.12 (antieméticos, QT, obstrucción), 3.7 (distonía) y 5.4 (AINE + opioide) · Ranger Medic Handbook 2025, sec. 2, p. 55 (ketamina analgésica, reevaluación, naloxona a mano) · SVATP, tema 9 «Sedoanalgesia» (AINE en menores de 12 años) · Fichas técnicas AEMPS: Nolotil, Enantyum, Zofran y Primperan · Tu hoja de fármacos (dosis). "+S+" conocimiento clínico consolidado, no presente en los documentos. "+T+" ficha técnica.",
  blocks:[
   {h:"Valorar", b:`<ul><li><b>Intensidad</b>: EVA o escala numérica de 0 a 10. Si no se comunica, BPS o CPOT. Niño: ${LK("calc-flacc","FLACC")}.</li>
<li><b>OPQRST</b>: cómo empezó, qué lo provoca o empeora, cómo es, dónde está y a dónde irradia, intensidad y duración.</li>
<li><b>Signos que acompañan</b>: cambios de TA, FC o respiración, sudoración, vómitos, defensa abdominal, alteración de la conciencia o de las pupilas.</li>
<li><b>Riesgos</b>. AINE: sangrado digestivo, insuficiencia renal. Opioides: apnea del sueño. Pregunta por alergias, y también por anticoagulantes y embarazo${S}.</li>
<li><b>Dolor abdominal</b>: <span class="w">no retrases la analgesia</span> por miedo a enmascarar el cuadro. No está justificado.</li></ul>`},
   {h:"Tratar", f:() => `<ol>
<li><b>Dolor leve (EVA 0-3)</b>: un solo no opioide.
 <ul><li>Paracetamol <span class="v">1 g</span> IV en 15 min.</li>
 <li>Metamizol <span class="v">2 g</span> en 100 mL de SSF, en 15-30 min. Vigila la TA. <span class="w">No en hipotensión ni inestabilidad hemodinámica</span>${T}.</li>
 <li>Dexketoprofeno <span class="v">50 mg</span> en 100 mL de SSF, en 10-30 min.</li></ul></li>
<li><b>Dolor moderado (EVA 4-6)</b>: dos no opioides combinados. Paracetamol + dexketoprofeno, o metamizol + dexketoprofeno.</li>
<li><b>Dolor intenso (EVA 7-10)</b>: uno o dos no opioides + opioide. IGESAN-trauma combina dos no opioides con fentanilo. AINE + opioide es más eficaz que cada uno por separado.
 <ul><li>Fentanilo: ${DK(0.5, 1, "µg", 50, "50 µg/mL")}. IGESAN-trauma empieza por 0,5 µg/kg.</li>
 <li>Morfina: ${DK(0.05, 0.1, "mg", 1, "la dilución a 1 mg/mL")}. En el SCA: <span class="v">3-5 mg</span> cada 10-15 min, máx 15 mg.</li>
 <li>Ketamina analgésica (Ranger Medic Handbook, p. 55): ${DK(0.1, 0.3, "mg", 10, "la dilución a 10 mg/mL")}, IV lenta en 1 min. <span class="w">No subas a 0,3-0,8 mg/kg IV</span>: da más efectos adversos.</li>
 <li>Si además necesita sedación: ${LK("pat-sedoanalgesia","Sedoanalgesia")}.</li></ul></li>
<li><b>Náuseas o vómitos</b>:
 <ul><li>Ondansetrón <span class="v">4 mg</span> IV lento, en no menos de 30 s${T}. El TMU da 4-8 mg. Prolonga el QT.</li>
 <li>Metoclopramida <span class="v">10 mg</span> IV en bolo lento, en más de 3 min${T}. <span class="w">No en obstrucción intestinal, hemorragia digestiva ni perforación</span>${T}.</li></ul></li>
<li>Con cualquier opioide, ten preparados la bolsa autoinflable y la naloxona (<span class="v">0,4 mg = 1 mL</span>, repetible).</li></ol>`},
   {h:"Monitorizar", b:`<p>Reevalúa el dolor a los 10 min de cada bolo IV. Con opioides o ketamina: SpO2, FR y conciencia; la apnea aparece con cualquier dosis si el bolo va rápido. TA tras metamizol: la causa más frecuente de hipotensión grave es la inyección rápida${T}. ECG si sumas fármacos que prolongan el QT.</p>`},
   {h:"Notas", b:`<ul><li>Paracetamol, metamizol y AINE tienen techo: por encima de su dosis máxima no analgesian más. Todo régimen debería incluir un no opioide aunque el dolor pida un opioide.</li>
<li>IGESAN-trauma también combina ketorolaco 30 mg en 100 mL de SSF, en 10-30 min. No está en tu hoja <span class="w">ni en el ampulario</span>.</li>
<li>Antiemético alternativo: granisetrón 3 mg IV (IGESAN-trauma). El TMU lo diluye en 50 mL de SG 5% y lo pasa en 15 min. No está en tu hoja <span class="w">ni en el ampulario</span>.</li>
<li>Vómitos refractarios: haloperidol 2,5-5 mg IV o IM, con ECG por el QT (TMU). Está en tu hoja, en agitación; su ficha técnica solo recomienda la vía IM: ${LK("far-haloperidol","Haloperidol")}.</li>
<li>La metoclopramida puede dar distonía aguda: ${LK("pat-distonia-aguda","Distonía aguda")}. Está contraindicada en epilepsia, Parkinson y feocromocitoma${T}.</li>
<li><b>Embarazo</b>: <span class="w">Dexketoprofeno y metamizol están contraindicados en el tercer trimestre</span>${T}. Metoclopramida: se puede usar si hace falta; evítala al final de la gestación${T}. Ondansetrón: se asocia a hendiduras bucales si se da en el primer trimestre${T}.</li>
<li><span class="w">Ketamina: contraindicada en la preeclampsia y la eclampsia, y si una subida de TA es peligrosa.</span> Puede dar reacciones al despertar, HTA y taquicardia.</li>
<li>Niño: dexketoprofeno y ketorolaco no se recomiendan en menores de 12 años. Dosis por peso: <a href="#s-pedpeso">Pediatría por peso</a>.</li>
<li>En un aviso de 11/2026 la unidad no tenía ketamina (tus notas). Compruébalo en el cambio de guardia.</li></ul>`}
  ]
 }

});

/* ================= Dotación de fármacos de la USVA (07/12/2026) ================= */
const dotTable = box => {
  const rows = DOTACION.filter(b => b.box === box).map(b => '<tr><th colspan="2">' + b.sitio + "</th></tr>" +
    b.it.map(e => "<tr><td>" + (e.f ? LK("far-" + e.f, e.n) : e.n) + (e.gen ? ' <span class="mx">' + e.gen + "</span>" : "") + (e.x ? ' <span class="mx">· ' + e.x + "</span>" : "") +
      "</td><td>" + (e.u != null ? e.u : "—") + "</td></tr>").join("")).join("");
  return '<table class="dot-t"><tr><th>Fármaco</th><th>Uds.</th></tr>' + rows + "</table>";
};
Object.assign(CHAPTERS, {
 "equipos|Fármacos de la USVA": {
  upd:"07/12/2026",
  src:DOT_SRC + " · Dosis con las que se comparan: tu hoja de fármacos y las fichas del chuletario.",
  blocks:[
   {h:"Ampulario", f:() => dotTable("Ampulario")},
   {h:"Mochila circulatoria", f:() => dotTable("Mochila circulatoria")},
   {h:"Lo que no llega con una sola dotación", b:`<ul>
<li><b>Adenosina</b>: 30 mg (5 × 6 mg). Llega para 6 + 12 + 12; no para 6 + 12 + 18 (36 mg, ERC 2025).</li>
<li><b>Amiodarona</b>: 450 mg (3 × 150). Justo la de la PCR (300 + 150) o la carga de 300 mg; la perfusión de 900 mg/24 h, no.</li>
<li><b>Sulfato de magnesio</b>: 1 ampolla (1,5 g). Los 2 g de la torsade o del asma no llegan.</li>
<li><b>Bicarbonato 1 M</b>: 40 mEq (4 × 10 mL). No llega para los 50 mEq de la hiperpotasemia ni para 1-2 mEq/kg en un adulto.</li>
<li><b>Calcio</b>: 1 ampolla de cloruro y 1 de gluconato. Llega para la hiperpotasemia (cloruro 10 mL); no para los 30 mL de gluconato de la intoxicación por betabloqueantes o calcioantagonistas.</li>
<li><b>Labetalol</b>: 100 mg (1 ampolla). Llega para 20 mg y algún bolo más; el máximo de 300 mg, no.</li>
<li><b>Naloxona</b>: 0,8 mg (2 × 0,4). Las dosis repetidas o la perfusión, no.</li>
<li><b>Flumazenilo</b>: 1 mg (2 × 0,5). El máximo de 2 mg, no.</li>
<li><b>Levetiracetam</b>: 2 g (4 × 500 mg). A 30 mg/kg llega hasta unos 66 kg; a 60 mg/kg, no.</li>
<li><b>Diazepam IV</b>: 1 ampolla (10 mg). La segunda dosis, rectal (Stesolid) o con midazolam.</li>
<li><b>Fentanilo</b>: 300 µg (2 × 150). La perfusión de sedación de tu hoja (750 µg en 100 mL), no.</li>
<li><b>Midazolam</b>: 45 mg (3 × 15). La perfusión de sedación de tu hoja (100 mg en 100 mL), no.</li>
<li><b>Furosemida</b>: 40 mg (2 × 20). Justo los 40 mg; el doble de su dosis oral, a menudo no.</li>
<li><b>Glucosa</b>: 2 de Glucocemín. Si son de 50 % (20 mL = 10 g), justo los 20 g de tu hoja; si son de 33 % (10 mL = 3,3 g), 6,6 g en total.</li>
<li><b>Hidrocortisona</b>: Actocortina de 75 mg (2) y de 375 mg (1). Los 100 mg no salen exactos (75 o 150); los 200 mg, del vial grande.</li>
<li><b>Ácido tranexámico</b>: 2 g (4 × 500). Justo los 2 g del CPC 2024, o 1 g + 1 g.</li>
</ul>`},
   {h:"Sin ficha en el chuletario", f:() => "<p>" + DOTACION.filter(b => b.sitio !== "Sueroterapia").map(b => b.it.filter(e => !e.f).map(e => e.n + (e.gen ? " (" + e.gen + ")" : ""))).flat().join(", ") + ".</p>"},
   {h:"No están en esta lista", f:() => "<p>Pueden ir en otros contenedores (nevera, vía aérea, perfusiones): " + FICHAS.filter(f => !dotItems(DOTACION, f.id).length).map(f => LK("far-" + f.id, f.n)).join(", ") + ".</p>"},
   {h:"Notas", b:`<p>Es la lista del ampulario y de la mochila circulatoria. Lo que no aparece aquí se marca como «no está en el ampulario ni en la mochila circulatoria», no como «no lo lleva la USVA». En cada ficha verás arriba lo que hay y dónde, y la calculadora avisa si la dosis pasa de lo que hay.</p>`}
  ]
 }
});

/* Versión pública: sin la sección SUC */
(function(){
  for (const k of Object.keys(CHAPTERS)) if (k.indexOf("suc|") === 0) delete CHAPTERS[k];
  delete TOPICS.suc;
  const i = SECTIONS.findIndex(s => s.id === "suc"); if (i >= 0) SECTIONS.splice(i, 1);
})();
