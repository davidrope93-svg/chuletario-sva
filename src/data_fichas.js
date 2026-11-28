/* ---------- Fichas de fármaco: una por principio activo ----------
   pres:  [etiqueta, concentración por mL, unidad, cantidad por ampolla o vial]   (null si no consta en tus fuentes)
   usos:  [grupo de tu hoja, nombre en tu hoja, filtro opcional por línea]
   perf:  perfusiones de tu hoja: cantidad, unidad, volumen, suero, unidad de dosis, puntos de dosis
   carga: cargas de volumen fijo a pasar en X minutos
   ficha: indicaciones, contraindicaciones, observaciones, compatibilidad en Y, sueros, embarazo → pendiente de redactar */
const FICHAS = [
 {id:"adrenalina", n:"Adrenalina", t:1, alias:"epinefrina adre", pres:[["Ampolla 1 mg/1 mL",1,"mg",1]], usos:[["pcr","Adrenalina"],["vaso","Adrenalina perfusión"],["resp","Adrenalina IM"]],
  perf:[{l:"1 mg en 100 mL SSF (10 µg/mL)", amt:1, u:"mg", vol:100, du:"ugmin", pts:[2,10]}]},
 {id:"noradrenalina", n:"Noradrenalina", t:10, alias:"norepinefrina nora vasopresor", pres:[["Braun 0,5 mg/mL base · ampolla 10 mL = 5 mg",0.5,"mg",5]], usos:[["vaso","Noradrenalina"]],
  perf:[{l:"1 amp (5 mg) en 100 mL SG5% (≈ 50 µg/mL)", amt:5, u:"mg", vol:100, du:"ugkgmin", pts:[0.05,0.1,0.3]}]},
 {id:"dobutamina", n:"Dobutamina", t:10, alias:"inotropo", pres:[["250 mg/20 mL",12.5,"mg",250]], usos:[["vaso","Dobutamina"]],
  perf:[{l:"1 amp en 250 mL (1 mg/mL)", amt:250, u:"mg", vol:250, du:"ugkgmin", pts:[5]}]},
 {id:"isoprenalina", n:"Isoprenalina", t:2, alias:"isoproterenol aleudrina bradicardia", pres:[["Ampolla 0,2 mg/mL",0.2,"mg",0.2]], usos:[["arr","Isoprenalina"]],
  perf:[{l:"1 mg (5 amp) en 250 mL (4 µg/mL)", amt:1, u:"mg", vol:250, du:"ugmin", pts:[2,10]}]},
 {id:"amiodarona", n:"Amiodarona", t:2, alias:"trangorex antiarritmico", pres:[["Ampolla 150 mg/3 mL",50,"mg",150]], usos:[["pcr","Amiodarona"],["arr","Amiodarona (TV / FA)"]],
  carga:[{l:"300 mg en 50 mL SG5%", vol:50, t:[10,20,60]}]},
 {id:"lidocaina", n:"Lidocaína", t:2, alias:"xilocaina", pres:[["2 % · 20 mg/mL",20,"mg",null]], usos:[["pcr","Lidocaína 2 %"]]},
 {id:"adenosina", n:"Adenosina", t:2, alias:"adenocor tsv", pres:[["Ampolla 6 mg/2 mL",3,"mg",6]], usos:[["arr","Adenosina"]]},
 {id:"atropina", n:"Atropina", t:2, alias:"anticolinergico bradicardia organofosforados", pres:[["Ampolla 1 mg/mL",1,"mg",1]], usos:[["arr","Atropina"],["antid","Atropina (organofosforados)"]]},
 {id:"procainamida", n:"Procainamida", t:2, alias:"biocoryl antiarritmico", pres:[["1 g/10 mL",100,"mg",1000]], usos:[["arr","Procainamida"]]},
 {id:"magnesio", n:"Sulfato de magnesio", t:2, alias:"mgso4 magnesio sulmetin torsade", pres:[["1,5 g/10 mL",150,"mg",1500]], usos:[["arr","Sulfato de magnesio"],["resp","MgSO4 asma grave"]],
  carga:[{l:"TdP: 2 g en 100 mL", vol:100, t:[10,20]}]},
 {id:"aas", n:"AAS", t:2, alias:"aspirina acetilsalicilico acetilsalicilato lisina inyesprin antiagregante", usos:[["sca","AAS"]]},
 {id:"p2y12", n:"Antiagregantes P2Y12", t:2, alias:"ticagrelor clopidogrel prasugrel brilique plavix efient", usos:[["sca","P2Y12"]]},
 {id:"nitroglicerina", n:"Nitroglicerina", t:2, alias:"ntg solinitrina nitrato vernies", pres:[["Sublingual 0,4-1 mg",null,null,null],["Ampolla 5 mg/5 mL",1,"mg",5]], usos:[["sca","Nitroglicerina"]],
  perf:[{l:"5 mg en 50 mL (100 µg/mL)", amt:5, u:"mg", vol:50, du:"ugmin", pts:[10,200]}]},
 {id:"morfina", n:"Morfina", t:11, alias:"cloruro morfico opioide", pres:[["Ampolla 10 mg/mL (diluir a 1 mg/mL)",10,"mg",10]], usos:[["sca","Morfina"]]},
 {id:"heparina", n:"Heparina sódica", t:2, alias:"hnf heparina no fraccionada anticoagulante", pres:[["1 % = 1.000 UI/mL",1000,"UI",null]], usos:[["sca","Heparina sódica"]]},
 {id:"tenecteplasa", n:"Tenecteplasa", t:2, alias:"tnk metalyse fibrinolisis fibrinolitico trombolisis", pres:[["Reconstituida 1 mL = 5 mg",5,"mg",null]], usos:[["sca","Tenecteplasa"]]},
 {id:"enoxaparina", n:"Enoxaparina", t:2, alias:"clexane hbpm heparina bajo peso", usos:[["sca","Enoxaparina"]]},
 {id:"furosemida", n:"Furosemida", t:2, alias:"seguril diuretico eap", pres:[["Ampolla 20 mg/2 mL",10,"mg",20]], usos:[["sca","Furosemida"]]},
 {id:"urapidilo", n:"Urapidilo", t:2, alias:"elgadil hipertension", pres:[["Ampolla 50 mg/10 mL",5,"mg",50]], usos:[["sca","Urapidilo"]]},
 {id:"labetalol", n:"Labetalol", t:2, alias:"trandate hipertension betabloqueante", pres:[["Ampolla 100 mg/20 mL",5,"mg",100]], usos:[["sca","Labetalol"]]},
 {id:"fentanilo", n:"Fentanilo", t:11, alias:"fentanest opioide analgesia", pres:[["50 µg/mL",50,"µg",null]], usos:[["sri","Fentanilo"],["sed","Fentanilo"],["analg","Fentanilo"]],
  perf:[{l:"750 µg en 100 mL (7,5 µg/mL)", amt:750, u:"µg", vol:100, du:"ugkgh", pts:[1,2]}]},
 {id:"etomidato", n:"Etomidato", t:11, alias:"hypnomidate hipnotico induccion", pres:[["2 mg/mL · ampolla 20 mg/10 mL",2,"mg",20]], usos:[["sri","Etomidato"],["agit","Sedación CVE","Etomidato"]]},
 {id:"ketamina", n:"Ketamina", t:11, alias:"ketolar disociativo", pres:[["50 mg/mL",50,"mg",null],["Diluida 10 mg/mL",10,"mg",null]], usos:[["sri","Ketamina"],["analg","Ketamina analgésica"],["agit","Ketamina IM (delirium agitado)"]]},
 {id:"propofol", n:"Propofol 1 %", t:11, alias:"diprivan hipnotico", pres:[["10 mg/mL",10,"mg",null]], usos:[["sri","Propofol 1 %"],["sed","Propofol 1 %"],["agit","Sedación CVE","Propofol"]],
  perf:[{l:"Puro, 10 mg/mL (jeringa de 50 mL)", amt:500, u:"mg", vol:50, du:"mgkgh", pts:[1,3]}]},
 {id:"midazolam", n:"Midazolam", t:11, alias:"dormicum benzodiacepina bzd", pres:[["5 mg/mL",5,"mg",null]], usos:[["sri","Midazolam"],["sed","Midazolam"],["conv","Midazolam IM/IN"]],
  perf:[{l:"100 mg en 100 mL (1 mg/mL)", amt:100, u:"mg", vol:100, du:"mgkgh", pts:[0.05,0.2]}]},
 {id:"succinilcolina", n:"Succinilcolina", t:11, alias:"suxametonio anectine relajante", pres:[["50 mg/mL",50,"mg",null]], usos:[["sri","Succinilcolina"]]},
 {id:"rocuronio", n:"Rocuronio", t:11, alias:"esmeron relajante bloqueante neuromuscular", pres:[["10 mg/mL",10,"mg",null]], usos:[["sri","Rocuronio"],["sed","Rocuronio"]],
  perf:[{l:"Puro, 10 mg/mL (jeringa de 50 mL)", amt:500, u:"mg", vol:50, du:"mgkgh", pts:[0.3,0.6]}]},
 {id:"no-opioides", n:"Analgésicos no opioides", t:11, alias:"paracetamol metamizol nolotil dexketoprofeno enantyum aine", usos:[["analg","No opioides"]]},
 {id:"antiemeticos", n:"Antieméticos", t:11, alias:"ondansetron zofran metoclopramida primperan vomitos", usos:[["analg","Antieméticos"]]},
 {id:"broncodilatadores", n:"Salbutamol e ipratropio", t:3, alias:"ventolin atrovent nebulizacion broncodilatador broncoespasmo", usos:[["resp","Nebulización"]]},
 {id:"corticoides", n:"Corticoides", t:3, alias:"metilprednisolona urbason hidrocortisona actocortina", usos:[["resp","Corticoides"]]},
 {id:"dexclorfeniramina", n:"Dexclorfeniramina", t:8, alias:"polaramine antihistaminico", pres:[["Ampolla 5 mg/1 mL",5,"mg",5]], usos:[["resp","Dexclorfeniramina"]]},
 {id:"diazepam", n:"Diazepam", t:4, alias:"valium benzodiacepina bzd", pres:[["Ampolla 10 mg/2 mL",5,"mg",10]], usos:[["conv","Diazepam IV"]]},
 {id:"levetiracetam", n:"Levetiracetam", t:4, alias:"keppra antiepileptico", pres:[["Vial 500 mg/5 mL",100,"mg",500]], usos:[["conv","Levetiracetam"]],
  carga:[{l:"Dosis en 100 mL SSF", vol:100, t:[15]}]},
 {id:"valproico", n:"Ácido valproico", t:4, alias:"valproato depakine antiepileptico", pres:[["Vial 400 mg",null,"mg",400]], usos:[["conv","Valproico"]]},
 {id:"naloxona", n:"Naloxona", t:7, alias:"antidoto opiaceos", pres:[["Ampolla 0,4 mg/mL",0.4,"mg",0.4]], usos:[["antid","Naloxona"]]},
 {id:"flumazenilo", n:"Flumazenilo", t:7, alias:"anexate antidoto benzodiacepinas", pres:[["0,1 mg/mL",0.1,"mg",null]], usos:[["antid","Flumazenilo"]]},
 {id:"glucosa", n:"Glucosa 50 %", t:9, alias:"glucosado hipertonico dextrosa tiamina hipoglucemia", usos:[["antid","Glucosa 50 %"]]},
 {id:"glucagon", n:"Glucagón", t:9, alias:"glucagen hipoglucemia betabloqueantes", pres:[["Vial 1 mg",null,"mg",1]], usos:[["antid","Glucagón"]]},
 {id:"bicarbonato", n:"Bicarbonato 1 M", t:7, alias:"bicarbonato sodico triciclicos hiperpotasemia", pres:[["1 mEq/mL",1,"mEq",null]], usos:[["antid","Bicarbonato 1 M"]]},
 {id:"calcio", n:"Calcio", t:9, alias:"gluconato calcico cloruro calcico hiperpotasemia", usos:[["antid","Calcio"]]},
 {id:"hidroxocobalamina", n:"Hidroxocobalamina", t:7, alias:"cyanokit cianuro humo", usos:[["antid","Hidroxocobalamina"]]},
 {id:"insulina", n:"Insulina rápida", t:9, alias:"insulina regular actrapid hiperpotasemia cetoacidosis hiperglucemico", pres:[["Vial 100 UI/mL",100,"UI",null]], usos:[["antid","Insulina rápida"]],
  perf:[{l:"CAD o EHH: 50 UI en 500 mL de SSF (0,1 UI/mL)", amt:50, u:"UI", vol:500, du:"uih", pts:[6]}]},
 {id:"kcl", n:"Cloruro potásico", t:9, alias:"kcl potasio potasico hipopotasemia", pres:[["Ampolla 1 M (1 mEq/mL)",1,"mEq",null]], usos:[["antid","Cloruro potásico"]],
  carga:[{l:"HipoK grave: 20 mEq en 500 mL de SSF", vol:500, t:[60,120]}]},
 {id:"tranexamico", n:"Ácido tranexámico", t:6, alias:"tranexamico amchafibrin txa hemorragia", pres:[["Ampolla 500 mg/5 mL",100,"mg",500]], usos:[["trauma","Ácido tranexámico"]],
  carga:[{l:"1 g en 100 mL", vol:100, t:[10]}]},
 {id:"haloperidol", n:"Haloperidol", t:5, alias:"agitacion antipsicotico neuroleptico", usos:[["agit","Agitación"]]}
];
const FICHA_FIELDS = [["indic","Indicaciones"],["contra","Contraindicaciones"],["obs","Observaciones"],["ysite","Compatibilidad en Y"],["sueros","Sueros compatibles"],["embarazo","Embarazo y lactancia"]];

/* ---------- Búsqueda: sinónimos, siglas y nombres comerciales ---------- */
const SYN = {
 tnk:"tenecteplasa", ntg:"nitroglicerina", aas:"aas", adre:"adrenalina", epinefrina:"adrenalina", nora:"noradrenalina",
 sri:"secuencia intubacion", iot:"intubacion", eap:"edema insuficiencia", tep:"tromboembolismo", hda:"hemorragia", hdb:"hemorragia",
 iam:"codican sca infarto", infarto:"codican sca", scacest:"codican", stemi:"codican", scasest:"sca", fa:"fibrilacion", tsv:"taquiarritmias adenosina",
 tv:"taquiarritmias", fv:"pcr desfibrilacion", rce:"recuperacion", rcp:"pcr", pcr:"pcr", tce:"traumatismo craneoencefalico", gcs:"glasgow",
 acv:"ictus", avc:"ictus", crisis:"convulsiones", epilepsia:"convulsiones", status:"estatus", vmni:"no invasiva", cpap:"cpap", vm:"ventilacion",
 potasio:"hiperpotasemia hipopotasemia potasico", kcl:"potasico", hiperk:"hiperpotasemia", hipok:"hipopotasemia", sodio:"hiponatremia hipernatremia", calcio:"hipercalcemia hipocalcemia calcio", magnesio:"hipomagnesemia magnesio",
 azucar:"hipoglucemia glucosa", glucemia:"hipoglucemia hiperglucemico", cad:"cetoacidosis", ehh:"hiperosmolar", ira:"insuficiencia", epoc:"epoc",
 hta:"hipertensiva", dai:"dai", mp:"marcapasos", saa:"aortico", diseccion:"aortico", hsa:"subaracnoidea", ait:"isquemico transitorio",
 imv:"multiples victimas", hems:"helicoptero hems", isbar:"isbar", sepsis:"sepsis", shock:"shock", quemado:"quemados", ahogado:"ahogamiento",
 embarazada:"gestante embarazada", parto:"parto", hpp:"posparto", eclampsia:"eclampsia", co:"monoxido", cianuro:"cianuro", opioides:"opiaceos",
 relajante:"rocuronio succinilcolina", hipnotico:"etomidato propofol ketamina midazolam", pam:"pam", is:"indice shock", qtc:"qt",
 pafi:"pafi", rox:"rox", news:"news2", peso:"peso", perfusion:"perfusiones", bomba:"perfusiones", oxigeno:"oxigeno", o2:"oxigeno"
};
const ALIAS = {
 "pat-codican-sca-con-elevacion-del-st":"codigo infarto iam scacest stemi", "pat-sca-sin-elevacion-del-st":"scasest iamsest angina",
 "pat-codigo-ictus":"acv avc fast cincinnati", "pat-sepsis-y-shock-septico":"codigo sepsis", "pat-trauma-grave":"politrauma politraumatizado xabcde",
 "pat-pcr-en-el-adulto":"parada rcp sva desfibrilacion", "pat-cuidados-tras-la-recuperacion-de-la-circulacion":"rce postparada", "pat-anafilaxia":"alergia shock anafilactico",
 "pat-transferencia-isbar":"transferencia traspaso relevo", "pat-insuficiencia-cardiaca-aguda-y-eap":"edema agudo de pulmon"
};
