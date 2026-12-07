/* ---------- Dotación de fármacos de la USVA 90 de Tenerife (0.21; la 93 lleva otra) ----------
   Transcrita de las fotos de las hojas de la mochila circulatoria y del ampulario que pasó David el 07/12/2026.
   Cada elemento: {u: ubicación, n: tal cual en la hoja, g: qué es, c: número (null = ilegible en la foto),
                   f: id de la ficha del chuletario (o ""), p: texto de la presentación de la ficha que corresponde (o "")}.
   Lo que no aparece aquí puede ir en la nevera o en otra mochila: la app dice «no está en estas hojas», no «no lo lleva». */
const USVA_FECHA = "07/12/2026";
const USVA_FUENTE = "Hojas de dotación de la mochila circulatoria y del ampulario de la USVA 90 de Tenerife (fotos del " + USVA_FECHA + ")";
const USVA = [
 {u:"Kit adrenalina", n:"Adrenalina", g:"Adrenalina 1 mg/1 mL", c:20, f:"adrenalina", p:"1 mg/1 mL"},

 {u:"Ampulario · bolsillo 1", n:"Propofol", g:"Propofol 1 %", c:1, f:"propofol", p:""},
 {u:"Ampulario · bolsillo 1", n:"Pantoprazol 40 mg", g:"Pantoprazol 40 mg vial", c:2, f:"", p:""},
 {u:"Ampulario · bolsillo 1", n:"Combiprasal", g:"Ipratropio 0,5 mg + salbutamol 2,5 mg, monodosis para nebulizar", c:2, f:"broncodilatadores", p:""},
 {u:"Ampulario · bolsillo 1", n:"Bromuro de ipratropio 500 µg", g:"Ipratropio 500 µg monodosis", c:2, f:"broncodilatadores", p:"Ipratropio monodosis 500"},
 {u:"Ampulario · bolsillo 1", n:"Bromuro de ipratropio 250 µg", g:"Ipratropio 250 µg monodosis", c:2, f:"broncodilatadores", p:""},
 {u:"Ampulario · bolsillo 1", n:"Budesonida 0,25 mg", g:"Budesonida nebulizada 0,25 mg", c:2, f:"corticoides", p:""},
 {u:"Ampulario · bolsillo 1", n:"Budesonida 0,5 mg", g:"Budesonida nebulizada 0,5 mg", c:2, f:"corticoides", p:""},
 {u:"Ampulario · bolsillo 1", n:"Salbutamol 2,5 mg", g:"Salbutamol 2,5 mg monodosis para nebulizar", c:2, f:"broncodilatadores", p:"Salbutamol para nebulizar"},
 {u:"Ampulario · bolsillo 1", n:"Salbutamol 5 mg", g:"Salbutamol 5 mg monodosis para nebulizar", c:2, f:"broncodilatadores", p:"Salbutamol para nebulizar"},

 {u:"Ampulario · hoja 1", n:"Adenosina 6 mg", g:"Adenosina 6 mg/2 mL", c:5, f:"adenosina", p:"6 mg/2 mL"},
 {u:"Ampulario · hoja 1", n:"Atropina 1 mg", g:"Atropina 1 mg/mL", c:5, f:"atropina", p:"1 mg/mL"},
 {u:"Ampulario · hoja 1", n:"Valium 10 mg", g:"Diazepam 10 mg/2 mL", c:1, f:"diazepam", p:"10 mg/2 mL"},
 {u:"Ampulario · hoja 1", n:"Metilprednisolona 125 mg", g:"Metilprednisolona 125 mg vial", c:2, f:"corticoides", p:""},
 {u:"Ampulario · hoja 1", n:"Metilprednisolona 40 mg", g:"Metilprednisolona 40 mg vial", c:3, f:"corticoides", p:""},
 {u:"Ampulario · hoja 1", n:"Acetilcisteína (Fluimucil)", g:"N-acetilcisteína", c:null, f:"", p:""},
 {u:"Ampulario · hoja 1", n:"Actocortina 375 mg", g:"Hidrocortisona 375 mg (vial de 500 mg de fosfato sódico)", c:null, f:"corticoides", p:""},
 {u:"Ampulario · hoja 1", n:"Actocortina 75 mg", g:"Hidrocortisona 75 mg (vial de 100 mg de fosfato sódico)", c:2, f:"corticoides", p:""},
 {u:"Ampulario · hoja 1", n:"Sulfato de magnesio", g:"Sulfato de magnesio 1,5 g/10 mL", c:1, f:"magnesio", p:"1,5 g/10 mL"},
 {u:"Ampulario · hoja 1", n:"Urapidil 50 mg", g:"Urapidilo 50 mg/10 mL", c:1, f:"urapidilo", p:"50 mg/10 mL"},
 {u:"Ampulario · hoja 1", n:"Amchafibrin 500 mg", g:"Ácido tranexámico 500 mg/5 mL", c:4, f:"tranexamico", p:"500 mg/5 mL"},
 {u:"Ampulario · hoja 1", n:"Apocard", g:"Flecainida IV (150 mg/15 mL)", c:1, f:"", p:""},

 {u:"Ampulario · hoja 2", n:"Benadon 300 mg", g:"Piridoxina (vitamina B6) 300 mg", c:1, f:"", p:""},
 {u:"Ampulario · hoja 2", n:"Benerva 100 mg", g:"Tiamina (vitamina B1) 100 mg", c:1, f:"", p:""},
 {u:"Ampulario · hoja 2", n:"Buscapina 20 mg", g:"Butilescopolamina 20 mg", c:1, f:"", p:""},
 {u:"Ampulario · hoja 2", n:"Beloken 5 mg", g:"Metoprolol 5 mg/5 mL", c:3, f:"", p:""},
 {u:"Ampulario · hoja 2", n:"Bicarbonato 1 M 10 mL", g:"Bicarbonato 1 M, ampolla 10 mL = 10 mEq", c:4, f:"bicarbonato", p:"Ampolla 1 M"},
 {u:"Ampulario · hoja 2", n:"Cloruro de calcio", g:"Cloruro cálcico 10 %", c:1, f:"calcio", p:""},
 {u:"Ampulario · hoja 2", n:"Cloruro de potasio (ClK)", g:"Cloruro potásico (la hoja no dice si es 1 M o 2 M)", c:1, f:"kcl", p:""},
 {u:"Ampulario · hoja 2", n:"Cloruro de sodio (ClNa)", g:"Cloruro sódico concentrado (la hoja no dice la concentración)", c:2, f:"", p:""},

 {u:"Ampulario · hoja 3", n:"Digoxina 0,5 mg", g:"Digoxina 0,5 mg", c:2, f:"", p:""},
 {u:"Ampulario · hoja 3", n:"Dexametasona 4 mg", g:"Dexametasona 4 mg", c:2, f:"corticoides", p:""},
 {u:"Ampulario · hoja 3", n:"Konakion 10 mg", g:"Fitomenadiona (vitamina K) 10 mg", c:1, f:"", p:""},
 {u:"Ampulario · hoja 3", n:"Dolantina 100 mg", g:"Petidina 100 mg", c:2, f:"", p:""},
 {u:"Ampulario · hoja 3", n:"Morfina 10 mg (1 %)", g:"Morfina 1 %, 10 mg/1 mL", c:2, f:"morfina", p:"1 %"},
 {u:"Ampulario · hoja 3", n:"Fentanilo 150 µg", g:"Fentanilo 150 µg/3 mL", c:2, f:"fentanilo", p:"150 µg"},
 {u:"Ampulario · hoja 3", n:"Haloperidol", g:"Haloperidol 5 mg/1 mL", c:2, f:"haloperidol", p:"5 mg/1 mL"},
 {u:"Ampulario · hoja 3", n:"Flumazenilo 0,5 mg", g:"Flumazenilo 0,5 mg/5 mL", c:2, f:"flumazenilo", p:"0,5 mg/5 mL"},
 {u:"Ampulario · hoja 3", n:"Naloxona 0,4 mg", g:"Naloxona 0,4 mg/1 mL", c:2, f:"naloxona", p:"0,4 mg/1 mL"},
 {u:"Ampulario · hoja 3", n:"Etomidato 20 mg", g:"Etomidato 20 mg/10 mL", c:2, f:"etomidato", p:"20 mg"},
 {u:"Ampulario · hoja 3", n:"Efedrina", g:"Efedrina", c:1, f:"", p:""},
 {u:"Ampulario · hoja 3", n:"Heparina 25.000 UI", g:"Heparina sódica 5 %, vial 5 mL = 25.000 UI", c:1, f:"heparina", p:"25.000 UI"},
 {u:"Ampulario · hoja 3", n:"Heparina 5.000 UI", g:"Heparina sódica 1 %, vial 5 mL = 5.000 UI", c:1, f:"heparina", p:"= 5.000 UI"},
 {u:"Ampulario · hoja 3", n:"Levetiracetam 500 mg", g:"Levetiracetam 500 mg/5 mL", c:4, f:"levetiracetam", p:"500 mg/5 mL"},
 {u:"Ampulario · hoja 3", n:"Lidocaína 2 %", g:"Lidocaína 2 %", c:1, f:"lidocaina", p:"2 %"},

 {u:"Ampulario · hoja 4", n:"Largactil 25 mg", g:"Clorpromazina 25 mg", c:1, f:"", p:""},
 {u:"Ampulario · hoja 4", n:"Manidón", g:"Verapamilo 5 mg/2 mL", c:1, f:"", p:""},
 {u:"Ampulario · hoja 4", n:"Midazolam 15 mg", g:"Midazolam 15 mg/3 mL", c:3, f:"midazolam", p:"15 mg"},
 {u:"Ampulario · hoja 4", n:"Enantyum 50 mg", g:"Dexketoprofeno 50 mg/2 mL", c:1, f:"no-opioides", p:"Dexketoprofeno"},
 {u:"Ampulario · hoja 4", n:"Tramadol 100 mg", g:"Tramadol 100 mg", c:1, f:"", p:""},
 {u:"Ampulario · hoja 4", n:"Metamizol 2 g", g:"Metamizol 2 g/5 mL", c:1, f:"no-opioides", p:"Metamizol"},
 {u:"Ampulario · hoja 4", n:"Rivotril + agua", g:"Clonazepam 1 mg + disolvente", c:2, f:"", p:""},
 {u:"Ampulario · hoja 4", n:"Polaramine 5 mg", g:"Dexclorfeniramina 5 mg/1 mL", c:1, f:"dexclorfeniramina", p:"5 mg/1 mL"},
 {u:"Ampulario · hoja 4", n:"Dogmatil 100 mg", g:"Sulpirida 100 mg", c:1, f:"", p:""},
 {u:"Ampulario · hoja 4", n:"Primperan", g:"Metoclopramida 10 mg/2 mL", c:2, f:"antiemeticos", p:"Metoclopramida"},
 {u:"Ampulario · hoja 4", n:"Ondansetrón 4 mg", g:"Ondansetrón 4 mg/2 mL", c:2, f:"antiemeticos", p:"Ondansetrón"},
 {u:"Ampulario · hoja 4", n:"Somatostatina + agua", g:"Somatostatina + disolvente", c:1, f:"", p:""},
 {u:"Ampulario · hoja 4", n:"Sinogan", g:"Levomepromazina 25 mg", c:1, f:"", p:""},
 {u:"Ampulario · hoja 4", n:"Fenitoína", g:"Fenitoína", c:1, f:"", p:""},
 {u:"Ampulario · hoja 4", n:"Gluconato cálcico", g:"Gluconato cálcico 10 %", c:1, f:"calcio", p:""},
 {u:"Ampulario · hoja 4", n:"Furosemida 20 mg", g:"Furosemida 20 mg/2 mL", c:2, f:"furosemida", p:"20 mg/2 mL"},
 {u:"Ampulario · hoja 4", n:"Labetalol 100 mg", g:"Labetalol 100 mg/20 mL", c:1, f:"labetalol", p:"100 mg/20 mL"},
 {u:"Ampulario · hoja 4", n:"Amiodarona 150 mg", g:"Amiodarona 150 mg/3 mL", c:3, f:"amiodarona", p:"150 mg/3 mL"},

 {u:"Ampulario · bolsillo 2", n:"Stesolid 5 mg", g:"Diazepam rectal 5 mg (microenema)", c:2, f:"diazepam", p:""},
 {u:"Ampulario · bolsillo 2", n:"Stesolid 10 mg", g:"Diazepam rectal 10 mg (microenema)", c:2, f:"diazepam", p:""},
 {u:"Ampulario · bolsillo 2", n:"Glucocemín", g:"Glucosa al 33 %, ampolla 10 mL = 3,3 g (no al 50 %)", c:2, f:"glucosa", p:""},

 {u:"Mochila circulatoria · pastillero", n:"Adiro 100 mg", g:"AAS 100 mg comprimido", c:3, f:"aas", p:"Comprimidos"},
 {u:"Mochila circulatoria · pastillero", n:"Adiro 300 mg", g:"AAS 300 mg comprimido", c:2, f:"aas", p:"Comprimidos"},
 {u:"Mochila circulatoria · pastillero", n:"Plavix 75 mg", g:"Clopidogrel 75 mg", c:2, f:"p2y12", p:"Clopidogrel"},
 {u:"Mochila circulatoria · pastillero", n:"Plavix 300 mg", g:"Clopidogrel 300 mg", c:2, f:"p2y12", p:"Clopidogrel"},
 {u:"Mochila circulatoria · pastillero", n:"Cafinitrina 1 mg", g:"Nitroglicerina 1 mg sublingual", c:3, f:"nitroglicerina", p:"Comprimido SL"},
 {u:"Mochila circulatoria · pastillero", n:"Brilique 90 mg", g:"Ticagrelor 90 mg", c:4, f:"p2y12", p:"Ticagrelor"},
 {u:"Mochila circulatoria · pastillero", n:"Bisoprolol 5 mg", g:"Bisoprolol 5 mg", c:4, f:"", p:""},
 {u:"Mochila circulatoria · pastillero", n:"Enalapril 5 mg", g:"Enalapril 5 mg", c:3, f:"", p:""},
 {u:"Mochila circulatoria · pastillero", n:"Enalapril 20 mg", g:"Enalapril 20 mg", c:3, f:"", p:""},
 {u:"Mochila circulatoria · pastillero", n:"Captopril 25 mg", g:"Captopril 25 mg", c:3, f:"", p:""},
 {u:"Mochila circulatoria · pastillero", n:"Apocard", g:"Flecainida 100 mg comprimido", c:3, f:"", p:""},
 {u:"Mochila circulatoria · pastillero", n:"Alprazolam 0,25 mg", g:"Alprazolam 0,25 mg", c:2, f:"", p:""},
 {u:"Mochila circulatoria · pastillero", n:"Alprazolam 0,5 mg", g:"Alprazolam 0,5 mg", c:2, f:"", p:""},
 {u:"Mochila circulatoria · pastillero", n:"Alprazolam 1 mg", g:"Alprazolam 1 mg", c:2, f:"", p:""},
 {u:"Mochila circulatoria · pastillero", n:"Diazepam 5 mg", g:"Diazepam 5 mg comprimido", c:2, f:"diazepam", p:""},
 {u:"Mochila circulatoria · pastillero", n:"Propranolol", g:"Propranolol comprimido", c:2, f:"", p:""},
 {u:"Mochila circulatoria · pastillero", n:"Efient", g:"Prasugrel", c:null, f:"p2y12", p:"Prasugrel"}
];
/* Notas por ficha: lo que dicen tus notas de lo que no está en estas hojas, o una aclaración */
const USVA_NOTA = {
  noradrenalina:"Tus notas creen que la lleva: puede ir en otra mochila.",
  succinilcolina:"En un aviso de 11/2026 la USVA la tenía (tus notas): puede ir en la nevera.",
  rocuronio:"En un aviso de 11/2026 la USVA no lo tenía (tus notas).",
  ketamina:"En un aviso de 11/2026 la USVA no la tenía (tus notas).",
  insulina:"Tus notas dicen que la lleva: puede ir en la nevera.",
  hidroxocobalamina:"Tus notas dicen que la lleva (Cyanokit): puede ir en otra mochila.",
  glucagon:"Puede ir en la nevera.",
  glucosa:"En estas hojas solo hay glucosa al 33 % (Glucocemín, 2 ampollas de 10 mL = 3,3 g cada una). 20 g de glucosa son unas 6 ampollas al 33 % (60 mL)."
};
/* Fichas a las que una hoja de dotación lleva: estado por ficha */
function usvaDe(fid){ return USVA.filter(x => x.f === fid); }
function usvaPres(fid, label){ return usvaDe(fid).some(x => x.p && label.includes(x.p)); }
/* 0.22: cuánto lleva la USVA del fármaco de la presentación P = [nombre, mg/mL, unidad, cantidad por ampolla], para avisar
   en la calculadora. Cuenta las filas con presentación conocida (número × cantidad por ampolla de esa presentación); en las
   fichas con varios fármacos, solo las del mismo fármaco. null: no hay con qué contar; {tot:null}: falta un número o una cantidad. */
const USVA_VARIOS = ["no-opioides", "antiemeticos", "broncodilatadores", "p2y12", "aas", "corticoides"];
function usvaStock(fid, pres, P){
  const key = l => USVA_VARIOS.includes(fid) ? l.split(/[ ·,]/)[0].toLowerCase() : "";
  const rel = usvaDe(fid).filter(x => x.p).map(x => [x, (pres || []).find(q => q[0].includes(x.p))])
    .filter(([, q]) => q && q[2] === P[2] && key(q[0]) === key(P[0]));
  if (!rel.length) return null;
  if (rel.some(([x, q]) => x.c == null || q[3] == null)) return {tot:null, rel};
  return {tot:rel.reduce((s, [x, q]) => s + x.c * q[3], 0), rel};
}
