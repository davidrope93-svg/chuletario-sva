/* Dotación de fármacos de la USVA: ampulario y mochila circulatoria.
   Transcrita de las fotos de las listas de la unidad que pasó David el 07/12/2026.
   No es toda la dotación: faltan la nevera y los demás contenedores, así que lo que no está aquí
   se describe como «no está en el ampulario ni en la mochila circulatoria», nunca como «no lo lleva».
   Campos de cada fila:
     n   nombre tal como figura en la lista        gen  principio activo, si n es un nombre comercial
     u   unidades (null si la lista no lo dice)    f    id de la ficha del chuletario, si la hay
     q   cantidad por unidad                       du   unidad de q, la misma que la presentación de la ficha
     m   texto que identifica la presentación de la ficha (fichas con varios fármacos o varias concentraciones)
     nc  no inyectable: no cuenta para el aviso de la calculadora
     x   aclaración (lo que falta por confirmar) */
const DOT_FECHA = "07/12/2026";
const DOT_SRC = "Listas del ampulario y de la mochila circulatoria de la USVA (fotos de David, " + DOT_FECHA + ")";
const DOTACION = [
 {box:"Ampulario", sitio:"Kit de adrenalina", it:[
  {n:"Adrenalina 1 mg", u:20, f:"adrenalina", q:1, du:"mg"}]},
 {box:"Ampulario", sitio:"Bolsillo 1", it:[
  {n:"Propofol", u:1, f:"propofol", du:"mg", q:null, x:"presentación por confirmar"},
  {n:"Pantoprazol 40 mg", u:2},
  {n:"Combiprasal", gen:"ipratropio 0,5 mg + salbutamol 2,5 mg", u:2, f:"broncodilatadores", nc:1},
  {n:"Ipratropio 500 µg", u:2, f:"broncodilatadores", m:"Ipratropio", q:0.5, du:"mg"},
  {n:"Ipratropio 250 µg", u:2, f:"broncodilatadores", m:"Ipratropio", q:0.25, du:"mg"},
  {n:"Budesonida 0,25 mg", u:2},
  {n:"Budesonida 0,5 mg", u:2},
  {n:"Salbutamol 2,5 mg", u:2, f:"broncodilatadores", m:"Salbutamol para nebulizar", q:2.5, du:"mg", x:"¿monodosis?"},
  {n:"Salbutamol 5 mg", u:2, f:"broncodilatadores", m:"Salbutamol para nebulizar", q:5, du:"mg", x:"¿monodosis?"}]},
 {box:"Ampulario", sitio:"Hoja 1", it:[
  {n:"Adenosina 6 mg", u:5, f:"adenosina", q:6, du:"mg"},
  {n:"Atropina 1 mg", u:5, f:"atropina", q:1, du:"mg"},
  {n:"Valium 10 mg", gen:"diazepam", u:1, f:"diazepam", q:10, du:"mg"},
  {n:"Metilprednisolona 125 mg", u:2, f:"corticoides"},
  {n:"Metilprednisolona 40 mg", u:3, f:"corticoides"},
  {n:"Acetilcisteína", u:1, x:"cantidad poco legible en la foto"},
  {n:"Actocortina 375 mg", gen:"hidrocortisona", u:1, f:"corticoides"},
  {n:"Actocortina 75 mg", gen:"hidrocortisona", u:2, f:"corticoides"},
  {n:"Sulfato de magnesio", u:1, f:"magnesio", q:1500, du:"mg"},
  {n:"Urapidil 50 mg", u:1, f:"urapidilo", q:50, du:"mg"},
  {n:"Amchafibrín 500 mg", gen:"ácido tranexámico", u:4, f:"tranexamico", q:500, du:"mg"},
  {n:"Apocard", gen:"flecainida", u:1}]},
 {box:"Ampulario", sitio:"Hoja 2", it:[
  {n:"Benadón 300 mg", gen:"piridoxina", u:1},
  {n:"Benerva 100 mg", gen:"tiamina", u:1},
  {n:"Buscapina 20 mg", gen:"butilescopolamina", u:1},
  {n:"Beloken 5 mg", gen:"metoprolol", u:3},
  {n:"Bicarbonato 1 M 10 mL", u:4, f:"bicarbonato", q:10, du:"mEq"},
  {n:"Cloruro cálcico", u:1, f:"calcio"},
  {n:"Cloruro potásico", u:1, f:"kcl", du:"mEq", q:null, x:"concentración por confirmar"},
  {n:"Cloruro sódico", u:2, x:"concentración por confirmar"}]},
 {box:"Ampulario", sitio:"Hoja 3", it:[
  {n:"Digoxina 0,5 mg", u:2},
  {n:"Dexametasona 4 mg", u:2},
  {n:"Konakion 10 mg", gen:"fitomenadiona (vitamina K)", u:1},
  {n:"Dolantina 100 mg", gen:"petidina", u:2},
  {n:"Morfina 10 mg (1 %)", u:2, f:"morfina", q:10, du:"mg"},
  {n:"Fentanilo 150 µg", u:2, f:"fentanilo", q:150, du:"µg"},
  {n:"Haloperidol", u:2, f:"haloperidol", q:5, du:"mg"},
  {n:"Flumazenilo 0,5 mg", u:2, f:"flumazenilo", q:0.5, du:"mg"},
  {n:"Naloxona 0,4 mg", u:2, f:"naloxona", q:0.4, du:"mg"},
  {n:"Etomidato 20 mg", u:2, f:"etomidato", q:20, du:"mg"},
  {n:"Efedrina", u:1, x:"presentación por confirmar"},
  {n:"Heparina 25.000 UI", u:1, f:"heparina", q:25000, du:"UI"},
  {n:"Heparina 5.000 UI", u:1, f:"heparina", q:5000, du:"UI"},
  {n:"Levetiracetam 500 mg", u:4, f:"levetiracetam", q:500, du:"mg"},
  {n:"Lidocaína 2 %", u:1, f:"lidocaina", m:"^2 %", du:"mg", q:null, x:"volumen de la ampolla por confirmar"}]},
 {box:"Ampulario", sitio:"Hoja 4", it:[
  {n:"Largactil 25 mg", gen:"clorpromazina", u:1},
  {n:"Manidón", gen:"verapamilo", u:1},
  {n:"Midazolam 15 mg", u:3, f:"midazolam", q:15, du:"mg"},
  {n:"Enantyum 50 mg", gen:"dexketoprofeno", u:1, f:"no-opioides", m:"Dexketoprofeno", q:50, du:"mg"},
  {n:"Tramadol 100 mg", u:1},
  {n:"Metamizol 2 g", u:1, f:"no-opioides", m:"Metamizol", q:2000, du:"mg"},
  {n:"Rivotril con agua", gen:"clonazepam", u:2},
  {n:"Polaramine 5 mg", gen:"dexclorfeniramina", u:1, f:"dexclorfeniramina", q:5, du:"mg"},
  {n:"Dogmatil 100 mg", gen:"sulpirida", u:1},
  {n:"Primperan", gen:"metoclopramida", u:2, f:"antiemeticos", m:"Metoclopramida", q:10, du:"mg"},
  {n:"Ondansetrón 4 mg", u:2, f:"antiemeticos", m:"Ondansetr", q:4, du:"mg"},
  {n:"Somatostatina con agua", u:1},
  {n:"Sinogan", gen:"levomepromazina", u:1},
  {n:"Fenitoína", u:1},
  {n:"Gluconato cálcico", u:1, f:"calcio"},
  {n:"Furosemida 20 mg", u:2, f:"furosemida", q:20, du:"mg"},
  {n:"Labetalol 100 mg", u:1, f:"labetalol", q:100, du:"mg"},
  {n:"Amiodarona 150 mg", u:3, f:"amiodarona", q:150, du:"mg"}]},
 {box:"Ampulario", sitio:"Bolsillo 2", it:[
  {n:"Stesolid 5 mg", gen:"diazepam rectal", u:2, f:"diazepam", nc:1},
  {n:"Stesolid 10 mg", gen:"diazepam rectal", u:2, f:"diazepam", nc:1},
  {n:"Glucocemín", gen:"glucosa hipertónica", u:2, f:"glucosa", x:"concentración por confirmar (33 % o 50 %)"}]},
 {box:"Mochila circulatoria", sitio:"Pastillero", it:[
  {n:"Adiro 100 mg", gen:"AAS", u:3, f:"aas", m:"Comprimidos", nc:1},
  {n:"Adiro 300 mg", gen:"AAS", u:2, f:"aas", m:"Comprimidos", nc:1},
  {n:"Plavix 75 mg", gen:"clopidogrel", u:2, f:"p2y12", m:"Clopidogrel", nc:1},
  {n:"Plavix 300 mg", gen:"clopidogrel", u:2, f:"p2y12", m:"Clopidogrel", nc:1},
  {n:"Cafinitrina 1 mg", gen:"nitroglicerina sublingual", u:3, f:"nitroglicerina", m:"Comprimido SL", nc:1},
  {n:"Brilique 90 mg", gen:"ticagrelor", u:4, f:"p2y12", m:"Ticagrelor", nc:1},
  {n:"Bisoprolol 5 mg", u:4},
  {n:"Enalapril 5 mg", u:3},
  {n:"Enalapril 20 mg", u:3},
  {n:"Captopril 25 mg", u:3},
  {n:"Apocard", gen:"flecainida oral", u:2},
  {n:"Alprazolam 0,25 mg", u:2},
  {n:"Alprazolam 0,5 mg", u:2},
  {n:"Alprazolam 1 mg", u:2},
  {n:"Diazepam 5 mg", gen:"oral", u:2, f:"diazepam", nc:1},
  {n:"Propranolol", u:2},
  {n:"Efient", gen:"prasugrel", u:2, f:"p2y12", m:"Prasugrel", nc:1}]},
 {box:"Mochila circulatoria", sitio:"Sueroterapia", it:[
  {n:"SSF 100 mL", u:null},
  {n:"SSF 500 mL", u:2},
  {n:"Ringer lactato 500 mL", u:1}]}
];
