/* ---------- Código de colores: el mismo de las tarjetas (0-11) + 2 categorías nuevas (12-13) ---------- */
const TYPES = [
  {n:1,  name:"PCR",              sub:"parada cardiorrespiratoria"},
  {n:2,  name:"Cardiológico",     sub:"dolor torácico · arritmia · EAP"},
  {n:3,  name:"Respiratorio",     sub:"asma · EPOC · neumotórax"},
  {n:4,  name:"Neurológico",      sub:"convulsión · coma · ictus · cefalea"},
  {n:5,  name:"Psiquiátrico",     sub:"agitación · riesgo suicida"},
  {n:6,  name:"Trauma",           sub:"xABCDE"},
  {n:7,  name:"Intoxicado",       sub:"toxíndromes · antídotos"},
  {n:8,  name:"Alérgico",         sub:"anafilaxia"},
  {n:9,  name:"Metabólico",       sub:"glucemia · potasio"},
  {n:10, name:"Séptico y shock",  sub:"qSOFA · tipos de shock"},
  {n:11, name:"Dolor y sedación", sub:"analgesia · sedación · IOT"},
  {n:12, name:"Digestivo",        sub:"abdomen · hemorragia digestiva", nuevo:true},
  {n:13, name:"Gestante",         sub:"embarazo · parto · posparto", nuevo:true},
  {n:0,  name:"General y traslado", sub:"traslado · HEMS · IMV"}
];
const TYPENAME = Object.fromEntries(TYPES.map(t => [t.n, t.name]));

const SECTIONS = [
  {id:"patologias", n:"Patologías", d:"Por tipo de paciente"},
  {id:"farmacos", n:"Fármacos", d:"Dosis al peso del paciente"},
  {id:"calculadoras", n:"Calculadoras y escalas", d:"Cálculos y puntuaciones"},
  {id:"perfusiones", n:"Perfusiones", d:"De dosis a mL/h y al revés", link:"i-calc-perf"},
  {id:"pedpeso", n:"Pediatría por peso", d:"Material, dosis y parámetros por peso"},
  {id:"pediatria", n:"Urgencias pediátricas", d:"Situaciones clínicas en el niño"},
  {id:"neonatos", n:"Transporte de neonatos", d:"Estabilización y traslado del recién nacido"},
  {id:"pruebas", n:"Pruebas diagnósticas", d:"ECG, capnografía, gasometría, ecografía"},
  {id:"equipos", n:"Electromedicina", d:"Equipos de la USVA y del helicóptero, y la dotación de fármacos"},
  {id:"tecnicas", n:"Técnicas", d:"Procedimientos paso a paso"},
  {id:"suc", n:"SUC", d:"Notas del servicio y protocolos internos"}
];
const PREFIX = {patologias:"pat", calculadoras:"calc", pedpeso:"pp", pediatria:"ped", neonatos:"neo", pruebas:"pru", equipos:"eq", tecnicas:"tec", suc:"suc"};
const KIND = {patologias:"Patología", calculadoras:"Escala o cálculo", farmacos:"Fármaco", pedpeso:"Pediatría", pediatria:"Pediatría", neonatos:"Neonatos", pruebas:"Prueba", equipos:"Equipo", tecnicas:"Técnica", suc:"SUC"};
/* Códigos tiempo-dependientes: acceso directo en el inicio */
const CODES = ["pat-codican-sca-con-elevacion-del-st", "pat-codigo-ictus", "pat-sepsis-y-shock-septico", "pat-trauma-grave", "pat-pcr-en-el-adulto"];

/* Cada grupo: [nombre, color, temas]. Un tema puede llevar su propio color con «Título@n». */
const TOPICS = {
 patologias: [
  ["PCR", 1, ["PCR en el adulto", "Cuidados tras la recuperación de la circulación", "PCR traumática", "PCR en la embarazada", "PCR en hipotermia", "Decisión de no iniciar o finalizar la RCP"]],
  ["Cardiológico", 2, ["Codican: SCA con elevación del ST", "SCA sin elevación del ST", "Bradiarritmias", "Taquiarritmias", "Fibrilación auricular", "Síndrome aórtico agudo", "Pericarditis y taponamiento", "Crisis hipertensiva", "Insuficiencia cardiaca aguda y EAP", "Tromboembolismo pulmonar", "Síncope", "Paciente con DAI o marcapasos", "Isquemia arterial aguda"]],
  ["Respiratorio", 3, ["Asma grave", "EPOC agudizada", "Insuficiencia respiratoria aguda", "Neumonía grave", "Hemoptisis masiva", "Ventilación no invasiva"]],
  ["Neurológico", 4, ["Código ictus", "Ataque isquémico transitorio", "Coma de origen desconocido", "Convulsiones y estatus epiléptico", "Cefalea con signos de alarma", "Hemorragia subaracnoidea", "Síndrome vertiginoso", "Distonía aguda", "Síndrome neuroléptico maligno y serotoninérgico"]],
  ["Psiquiátrico", 5, ["Paciente agitado", "Riesgo suicida", "Capacidad para rechazar el traslado"]],
  ["Trauma", 6, ["Trauma grave", "Traumatismo craneoencefálico", "Trauma torácico", "Trauma abdominal", "Trauma pélvico", "Trauma raquimedular", "Hemorragia exanguinante", "Quemados", "Electrocución", "Ahogamiento", "Hipotermia accidental", "Golpe de calor", "Síndrome de aplastamiento", "Síndrome compartimental", "Accidente de buceo", "Ojo rojo y trauma ocular"]],
  ["Intoxicado", 7, ["Intoxicado: abordaje general", "Toxíndromes", "Antídotos", "Opiáceos", "Benzodiacepinas", "Alcohol", "Paracetamol", "Antidepresivos tricíclicos", "Betabloqueantes y calcioantagonistas", "Monóxido de carbono", "Humo y cianuro", "Organofosforados", "Estimulantes y drogas de abuso"]],
  ["Alérgico", 8, ["Anafilaxia", "Angioedema"]],
  ["Metabólico", 9, ["Hipoglucemia", "Cetoacidosis diabética", "Estado hiperglucémico hiperosmolar", "Hiperpotasemia", "Hipopotasemia", "Hiponatremia", "Hipernatremia", "Hipercalcemia", "Hipocalcemia", "Hipomagnesemia", "Crisis suprarrenal", "Crisis tirotóxica", "Coma mixedematoso", "Rabdomiólisis", "Equilibrio ácido-base"]],
  ["Séptico y shock", 10, ["Sepsis y shock séptico", "Shock: abordaje inicial", "Fiebre: abordaje inicial", "Síndrome meníngeo", "Meningitis", "Infección urinaria grave", "Infecciones graves de partes blandas"]],
  ["Dolor y sedación", 11, ["Secuencia rápida de intubación", "Vía aérea difícil", "Sedoanalgesia", "Analgesia y antieméticos", "Ventilación mecánica en el traslado", "Sedación paliativa"]],
  ["Digestivo", 12, ["Dolor abdominal agudo", "Hemorragia digestiva", "Pancreatitis aguda", "Cólico biliar y colecistitis", "Cólico renal", "Obstrucción intestinal", "Isquemia mesentérica", "Náuseas y vómitos"]],
  ["Gestante", 13, ["Parto extrahospitalario", "Hemorragia posparto", "Preeclampsia y eclampsia", "Trauma en la embarazada", "Hemorragia en la gestante", "PCR en la embarazada"]],
  ["General y traslado", 0, ["Traslado del paciente crítico", "Traslado del paciente ventilado", "Fisiología de vuelo y altitud", "Activación del helicóptero", "Seguridad en la helisuperficie", "Transferencia ISBAR", "Incidente con múltiples víctimas", "Signos de muerte"]]
 ],
 calculadoras: [
  ["Neurológico", 4, ["Escala de coma de Glasgow", "Escala de Cincinnati", "NIHSS", "Escala RACE", "Escala de Rankin modificada", "Escala FOUR"]],
  ["Cardiovascular", 2, ["QT corregido", "PAM e índice de shock@10", "Wells para TEP", "CHA2DS2-VA", "HAS-BLED", "Killip-Kimball", "GRACE", "TIMI"]],
  ["Respiratorio y ventilación", 3, ["Peso corporal ideal y Vt", "Oxígeno: consumo y autonomía", "PaFi, SpFi e índice ROX", "CRB-65 y CURB-65", "FiO2 con gafas y Venturi"]],
  ["Metabólico y electrolitos", 9, ["Anión GAP", "Sodio corregido por glucemia", "Osmolaridad", "Déficit de agua libre", "Calcio corregido por albúmina"]],
  ["Sepsis y gravedad", 10, ["qSOFA", "NEWS2"]],
  ["Trauma", 6, ["Quemados: superficie y fluidos", "NEXUS", "Canadian C-Spine", "Trauma Score revisado", "Escala ABC (transfusión masiva)"]],
  ["Pediatría", 0, ["Peso estimado por edad", "Necesidades basales (Holliday-Segar)", "Apgar", "Wood-Downes-Ferrés@3", "Westley (crup)@3", "FLACC@11"]],
  ["Sedación", 11, ["RASS", "Ramsay"]],
  ["Obstetricia", 13, ["Edad gestacional y fecha probable de parto"]],
  ["Perfusiones", 0, ["Perfusiones"]],
  ["Tóxicos", 7, ["Nomograma de Rumack-Matthew"]]
 ],
 pedpeso: [
  ["Herramienta", 0, ["Tabla por peso o edad"]]
 ],
 pediatria: [
  ["Valoración", 0, ["Triángulo de evaluación pediátrica", "ABCDE pediátrico"]],
  ["Soporte vital", 1, ["RCP pediátrica", "RCP neonatal", "Shock pediátrico@10", "Sepsis pediátrica@10", "Anafilaxia en pediatría@8", "Secuencia rápida de intubación pediátrica@11"]],
  ["Respiratorio", 3, ["Asma en pediatría", "Bronquiolitis", "Laringitis aguda", "Epiglotitis"]],
  ["Neurológico", 4, ["Convulsiones pediátricas", "TCE pediátrico@6"]],
  ["Metabólico", 9, ["Hipoglucemia pediátrica", "Cetoacidosis pediátrica", "Deshidratación"]],
  ["Otros", 0, ["Politrauma pediátrico@6", "Taquiarritmias pediátricas@2", "Fiebre en el niño@10", "Urticaria y angioedema@8"]]
 ],
 neonatos: [
  ["Estabilización", 0, ["Evaluación y monitorización", "Termorregulación", "Incubadora de transporte", "Glucemia y líquidos@9"]],
  ["Respiratorio", 3, ["Soporte respiratorio", "Indicaciones de intubación", "Neumotórax neonatal", "Surfactante"]],
  ["Circulatorio y neurológico", 2, ["Shock neonatal@10", "Alteraciones de la frecuencia cardiaca", "Cardiopatía ductus-dependiente", "Convulsiones neonatales@4", "Encefalopatía hipóxico-isquémica@4"]],
  ["Situaciones especiales", 0, ["Prematuro", "Patología quirúrgica urgente@12", "Fármacos en neonatología"]]
 ],
 pruebas: [
  ["Pruebas", 0, ["Lectura sistemática del ECG@2", "Equivalentes de SCACEST@2", "Capnografía@3", "Gasometría@9", "Ecografía en la urgencia", "Pulsioximetría, CO y metahemoglobina@7"]]
 ],
 equipos: [
  ["Ventiladores", 3, ["Hamilton T1 (HEMS)", "Monnal T60", "Medumat Standard²"]],
  ["Monitorización y terapia eléctrica", 2, ["Monitor-desfibrilador ZOLL", "Desfibrilación, cardioversión y marcapasos"]],
  ["Otros", 0, ["Ecógrafo de la unidad"]],
  ["Dotación", 0, ["Fármacos de la USVA"]]
 ],
 tecnicas: [
  ["Vía aérea", 11, ["Intubación orotraqueal", "Dispositivos supraglóticos", "Fiador y bougie", "Cricotiroidotomía"]],
  ["Ventilación y oxígeno", 3, ["CPAP", "Oxigenoterapia de alto flujo", "Oxigenoterapia convencional"]],
  ["Tórax", 6, ["Descompresión con aguja", "Toracostomía digital"]],
  ["Circulación", 2, ["Vía intraósea@0", "Vías centrales@0", "Pericardiocentesis", "Maniobras vagales", "Cardioversión eléctrica", "Marcapasos transcutáneo"]],
  ["Control de hemorragia", 6, ["Torniquete", "Empaquetamiento de heridas", "Vendaje compresivo", "Cinturón pélvico"]],
  ["Inmovilización y movilización", 6, ["Collarín cervical", "Camilla de cuchara", "Colchón de vacío", "Retirada de casco", "Dispositivo de extricación", "Volteo y movilización del traumatizado"]],
  ["Otras", 0, ["Sondaje gástrico@12", "Sondaje vesical@0", "Exploración neurológica básica@4"]]
 ],
 suc: [
  ["Servicio", 0, ["Notas del servicio", "Teléfonos"]],
  ["Protocolos internos", 0, ["Protocolo Codican@2", "Protocolo de código ictus@4", "Protocolo de PCR y post-RCE@1", "Protocolo de trauma grave@6", "Protocolo de pediatría", "Protocolo de obstetricia@13", "Traslado interhospitalario", "HEMS: activación y operativa"]]
 ]
};
/* Fármacos: color por grupo de tu hoja, con excepciones por fármaco */
const DRUGCAT_TYPE = {pcr:1, arr:2, vaso:10, sca:2, sri:11, sed:11, analg:11, resp:3, conv:4, antid:7, trauma:6, agit:5};
const DRUG_TYPE_OVERRIDE = {"Adrenalina IM":8, "Dexclorfeniramina":8, "Corticoides":3};
