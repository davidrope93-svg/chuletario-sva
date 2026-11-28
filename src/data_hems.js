/* ---------- HEMS · Hamilton T1 (chuleta de David, 2/11/2026) ---------- */
const HEMS = [
 {id:"h-despegue", t:"Antes de despegar", b:`
<p>Modo por defecto en el intubado: <b>(S)CMV+</b>. Cualquier cambio de modo o ajuste se hace en tierra y no se despega hasta ver EtCO2 y SpO2 estables con la nueva configuración.</p>
<ol>
<li><b>Test de preuso en base:</b> calibración de circuito, sensor de flujo y sensor de O2. Si en vuelo salta «Calibración sensor de flujo neces.», los volúmenes mostrados no son fiables.</li>
<li><b>Grupo de paciente, sexo y talla reales.</b> El PCI sale de ahí, y de él dependen el Vt de arranque y todo el ASV. En ASV, %VolMin 100 % de base y +20 % si T &gt; 38,5 °C. La regla Hamilton de +5 % por cada 500 m es para pacientes que viven en altitud: en vuelo no la apliques y titula %VolMin por EtCO2.</li>
<li><b>Alarma de Presión alta y Límite P.</b> El tope de presión entregada (Límite P) es siempre la alarma de Presión alta − 10 cmH2O; están acoplados y rigen en todos los modos. Ejemplo: alarma 40 → tope 30 cmH2O. Súbela de forma consciente en asma, obesidad y RCP. Si aparece «Presión limitada», el Vt objetivo no está entrando.</li>
<li><b>Alarmas de VolMin bajo/alto y PetCO2</b> ajustadas a este paciente, no las de fábrica. En cabina no se oyen: vigila la pantalla.</li>
<li><b>Capnografía</b> conectada desde la intubación hasta la transferencia.</li>
<li><b>Neumotaponamiento:</b> el aire del balón se expande al ganar altitud. Mide con manómetro tras el ascenso (vuelos sobre cumbres) y antes del aterrizaje; objetivo 20-30 cmH2O.</li>
<li><b>Oxígeno.</b> El Consumo de O2 (l/min) que muestra el T1 solo es válido sin fugas y no incluye el nebulizador. Mezcla con turbina, así que solo gasta O2 por encima del 21 %. Aproximación conservadora, incluyendo el flujo base espiratorio fijo de 3 l/min (adulto/ped):
<div class="formula">O2 (l/min) ≈ (VolMin + 3) × (FiO2 − 0,21) / 0,79</div>
Ejemplo: VolMin 7 l/min y FiO2 0,5 → 10 × 0,37 ≈ 3,7 l/min. En VMNI usa VolMin + VMinFuga, porque la fuga también gasta O2.
<div class="formula">Autonomía (min) = capacidad (l) × (P actual − P de reserva) (bar) / consumo (l/min)</div>
Regla práctica de traslado: lleva el doble de lo calculado para el trayecto. <a href="#i-calc-o2">Abrir la calculadora de oxígeno</a></li>
<li><b>Baterías</b> cargadas y el T1 conectado a la alimentación de la aeronave durante el vuelo.</li>
</ol>`},
 {id:"h-altitud", t:"Altitud", b:`
<p>La cabina no está presurizada: la PiO2 cae con la altitud aunque la FiO2 programada no cambie.</p>
<table><tr><th>Altitud</th><th>Caída de PiO2 respecto al nivel del mar</th></tr>
<tr><td>500 m</td><td>≈ 6 %</td></tr><tr><td>1000 m</td><td>≈ 11 %</td></tr><tr><td>1500 m</td><td>≈ 17 %</td></tr><tr><td>2000 m</td><td>≈ 22 %</td></tr></table>
<div class="formula">FiO2 en vuelo ≈ FiO2 en tierra × PB en tierra / PB en vuelo</div>
<p>Si en tierra ya necesita FiO2 o PEEP altas, pacta con el piloto la altitud segura más baja y sube la FiO2 antes de ascender.</p>
<p>El gas se expande: drena cualquier neumotórax antes de volar con VPP y coloca SNG en todo paciente intubado.</p>
<p>Vigila la alarma «Rendimiento limitado por elevada altitud».</p>`},
 {id:"h-tce", t:"TCE grave", b:`
<p><b>Objetivo:</b> normocapnia con EtCO2 35-45 mmHg (mejor 35-40) y ninguna desaturación. La hiperventilación solo se usa como puente ante herniación.</p>
<table><tr><th>Parámetro</th><th>Arranque</th></tr>
<tr><td>Modo</td><td>(S)CMV+; alternativa ASV ajustando %VolMin por EtCO2</td></tr>
<tr><td>Vt</td><td>6-8 ml/kg PCI</td></tr><tr><td>FR</td><td>≈ 10/min y titular por EtCO2</td></tr>
<tr><td>PEEP</td><td>5 cmH2O</td></tr><tr><td>FiO2</td><td>1,0 al inicio; bajar solo con SpO2 estable y alta (ATLS: &gt; 98 %)</td></tr></table>
<p>Evita EtCO2 &lt; 35 mmHg: la hipocapnia empeora la isquemia cerebral.</p>
<p><b>Signos de herniación</b> (midriasis arreactiva o anisocoria nueva, postura en extensión, deterioro neurológico brusco): hiperventilación breve con objetivo EtCO2 30-35 mmHg (nunca &lt; 30) hasta el tratamiento definitivo. Nunca profiláctica.</p>
<p><b>Trampa:</b> con shock o trauma torácico grave, el EtCO2 infraestima la PaCO2. Un EtCO2 bajo no es hipocapnia: no bajes la FR para subirlo, porque la PaCO2 real puede ser normal o alta. Gasometría en cuanto sea posible.</p>
<div class="src">Fuentes: BTF prehospitalaria 3.ª ed. (Lulla 2023) y ATLS 10.ª ed.</div>`},
 {id:"h-rce", t:"Post-RCE y durante la RCP", b:`
<p>Tras RCE: normoxemia (SpO2 94-98 %) y normocapnia (PaCO2 35-45 mmHg), con ventilación protectora (ERC 2025).</p>
<table><tr><th>Parámetro</th><th>Arranque tras RCE</th></tr>
<tr><td>Modo</td><td>(S)CMV+</td></tr><tr><td>Vt</td><td>6-8 ml/kg PCI</td></tr><tr><td>FR</td><td>12-16/min y titular por EtCO2</td></tr>
<tr><td>PEEP</td><td>5 cmH2O</td></tr><tr><td>FiO2</td><td>1,0 hasta tener SpO2 fiable; luego bajar a SpO2 94-98 %</td></tr></table>
<p>Evita la hipoxemia (PaO2 &lt; 60 mmHg) y también la hiperoxemia: en cuanto la SpO2 sea fiable, baja FiO2.</p>
<p>Hipotermia accidental o inducida: vigila la hipocapnia y ajusta la FR a la baja. Bajo gasto: la señal de SpO2 es pobre y el EtCO2 infraestima la PaCO2.</p>
<p><b>Durante la RCP con el T1 (ERC 2025):</b> modo controlado por volumen, Vt 6-8 ml/kg PCI o el que eleve el tórax, FiO2 máxima, FR 10, TI 1-1,5 s (texto completo ALS ERC 2025; el resumen ejecutivo dice 1-2 s), PEEP 0-5 cmH2O, alarma de Presión alta 60-70 cmH2O (tope entregado = alarma − 10, máximo 60) y trigger por flujo desactivado. Si la ventilación mecánica no es eficaz, pasa a bolsa.</p>
<p>El botón RCP del T1 ventila en (S)CMV+ (APVcmv) o PCV+ y modifica por sí mismo los límites de alarma. Comprueba el VTE durante las compresiones y repasa en base qué valores aplica tu equipo.</p>
<div class="src">Fuentes: ALS ERC 2025, Resumen ejecutivo ERC 2025 y Protocolo RCP v2; Quick Guide HAMILTON-T1 v3.0.x.</div>`},
 {id:"h-obstr", t:"EPOC y asma intubados", b:`
<p><b>Objetivo:</b> dar tiempo para espirar. Mejor hipercapnia permisiva (pH &gt; 7,00-7,10 tolerable) que atrapamiento aéreo, salvo en TCE/HTIC, hiperpotasemia, acidosis metabólica grave o fallo de VD.</p>
<table><tr><th>Parámetro</th><th>Arranque</th></tr>
<tr><td>Modo</td><td>(S)CMV+. ASV solo en EPOC, nunca en asma grave</td></tr><tr><td>Vt</td><td>6-8 ml/kg PCI</td></tr>
<tr><td>FR</td><td>≈ 10/min; en asma grave, 5-8/min</td></tr><tr><td>I:E</td><td>1:4 a 1:5</td></tr><tr><td>PEEP</td><td>0-5 cmH2O</td></tr>
<tr><td>FiO2</td><td>Por SpO2; en EPOC hipercápnico, 88-92 %</td></tr><tr><td>Pmeseta</td><td>&lt; 30 cmH2O; si la supera, baja la FR</td></tr></table>
<p>En (S)CMV+ el ciclo se fija con Frec y TI o con I:E, según lo definido en Configuración del equipo.</p>
<p>Vigila AutoPEEP en monitorización y que la curva de flujo espiratorio vuelva a cero antes de cada respiración.</p>
<p><b>Hipotensión brusca tras intubar o en vuelo:</b> piensa en atrapamiento. Desconecta el circuito unos segundos para vaciar el pulmón, comprime el tórax si hace falta y reanuda con menos FR. Descarta neumotórax a tensión.</p>
<p><b>EPOC hipercápnico crónico:</b> no normalices el EtCO2; apunta a su basal. En ASV, parte del VolMin que necesita y conviértelo:</p>
<div class="formula">%VolMin = VolMin deseado / (0,1 × PCI) × 100</div>
<p>Al 100 % busca ≈ 0,1 l/kg PCI/min, más de lo que tolera un obstructivo grave; sus reglas reducen el autoPEEP pero no lo evitan. <a href="#i-calc-pci">Abrir la calculadora de PCI</a></p>
<p>Sedoanalgesia profunda de primera línea; relajación si sigue luchando.</p>
<p><b>Broncoespasmo grave:</b> con la alarma de Presión alta en 40 el tope es 30 y salta «Presión limitada» sin que entre el Vt. Sube la alarma de forma consciente vigilando Pmeseta y AutoPEEP.</p>
<div class="src">Fuentes: WikEM, ajustes iniciales (Weingart 2016; Oddo 2006), Hamilton, %VolMin en ASV y ficha técnica del T1.</div>`},
 {id:"h-sdra", t:"SDRA / hipoxemia grave", b:`
<p><b>Objetivo:</b> Vt bajo y presiones limitadas, aceptando SpO2 88-95 % (PaO2 55-80 mmHg). Casi siempre será un traslado secundario.</p>
<table><tr><th>Parámetro</th><th>Arranque</th></tr>
<tr><td>Modo</td><td>(S)CMV+; o ASV con %VolMin 120 %</td></tr><tr><td>Vt</td><td>6 ml/kg PCI</td></tr>
<tr><td>FR</td><td>16-20/min, subiendo para compensar el Vt bajo</td></tr><tr><td>PEEP / FiO2</td><td>Según la tabla de abajo</td></tr>
<tr><td>Pmeseta</td><td>≤ 30 cmH2O</td></tr><tr><td>ΔP (Pmeseta − PEEP)</td><td>&lt; 14 cmH2O</td></tr></table>
<p><b>Tabla ARDSnet de PEEP baja</b></p>
<table><tr><th>FiO2</th><th>PEEP (cmH2O)</th></tr>
<tr><td>0,3</td><td>5</td></tr><tr><td>0,4</td><td>5-8</td></tr><tr><td>0,5</td><td>8-10</td></tr><tr><td>0,6</td><td>10</td></tr>
<tr><td>0,7</td><td>10-14</td></tr><tr><td>0,8</td><td>14</td></tr><tr><td>0,9</td><td>14-18</td></tr><tr><td>1,0</td><td>18-24</td></tr></table>
<p>El T1 muestra Pmeseta y ΔP (presión de trabajo) en monitorización.</p>
<p>Pinza el TET en cada desconexión o cambio de respirador: perder la PEEP desrecluta y la SpO2 tarda en volver.</p>
<p>Si viene en APRV o DuoPAP y no dominas el modo, pasa a (S)CMV+ en tierra con el equipo emisor y espera estabilidad antes de despegar.</p>
<p>PEEP alta con hipovolemia baja la TA: optimiza volemia o vasopresor antes de subir PEEP.</p>
<p>Consumo de O2 alto: VolMin 10 l/min con FiO2 1,0 → ≈ 13 l/min. Recalcula la autonomía. Con FiO2 alta no hay reserva para la altitud: pacta la altitud de vuelo con el piloto.</p>
<div class="src">Fuentes: tabla ARDSnet (Malhotra, NEJM 2007), WikEM, estrategia protectora y Hamilton, ASV en SDRA.</div>`},
 {id:"h-ped", t:"Pediatría", b:`
<p>Vt 6-8 ml/kg de peso ideal, FR en el rango bajo de la normalidad para la edad, PEEP 5 cmH2O, SpO2 94-98 % y normocapnia por EtCO2 (ERC 2025, niño previamente sano).</p>
<table><tr><th>Edad</th><th>FR de referencia (/min)</th></tr>
<tr><td>Lactante</td><td>25</td></tr><tr><td>&gt; 1 año</td><td>20</td></tr><tr><td>&gt; 8 años</td><td>15</td></tr><tr><td>&gt; 12 años</td><td>10</td></tr></table>
<p>Peso siempre explícito: real o estimado con cinta de longitud. En adulto/ped el T1 calcula el PCI con talla y sexo; mete la talla real.</p>
<p>TET con balón y sin fuga: (S)CMV+. Fuga significativa (VFugas alto, TET sin balón): PCV+, titulando ΔPcontrol hasta VTE de 6-8 ml/kg, expansión torácica y EtCO2.</p>
<p>ASV está disponible en pediátrico, no en neonatal.</p>
<p>&lt; 15 kg: válvula espiratoria, circuito y sensor de flujo neonatales; grupo Neonatal (peso real) o Pediátrico. ≥ 15 kg: montaje de adulto; grupo Pediátrico o Adulto con talla y sexo. La válvula limita el grupo que deja elegir (SOP NHS GGC; sigue el de tu base si difiere).</p>
<p>Minimiza el espacio muerto (HME, adaptador de CO2) en lactantes. Neonatos: fuera de esta chuleta.</p>
<p><b>Ejemplos de arranque:</b> lactante de 8 kg (montaje neonatal): (S)CMV+, Vt 48-64 ml (6-8 ml/kg), FR 25, PEEP 5. Niño de 20 kg: (S)CMV+, Vt 120-160 ml (6-8 ml/kg), FR 20, PEEP 5.</p>
<div class="src">Fuentes: Resumen ejecutivo ERC 2025 y ficha técnica del T1; NHS GGC, montaje del Hamilton T1.</div>`},
 {id:"h-vmni", t:"VMNI en vuelo", b:`
<p>En vuelo, <b>NIV-ST mejor que NIV</b>: si el paciente se agota o se duerme, la frecuencia de seguridad sigue ventilando. Si dudas de que aguante el vuelo, intuba en tierra.</p>
<p>En el T1, PEEP/CPAP = EPAP y la presión inspiratoria se programa por encima de la PEEP: ΔPsoporte en NIV y ΔPinsp en NIV-ST (IPAP = PEEP + ΔP). Al subir la PEEP con el mismo ΔP, la IPAP sube lo mismo.</p>
<table><tr><th>Parámetro</th><th>Arranque</th><th>En el T1</th></tr>
<tr><td>General (Guía VMNI)</td><td>IPAP 8 / EPAP 4 cmH2O</td><td>PEEP 4; ΔPsoporte (NIV) o ΔPinsp (NIV-ST) 4</td></tr>
<tr><td>EPOC hipercápnico (BTS)</td><td>IPAP 10-15 / EPAP 4 cmH2O</td><td>PEEP 4; ΔPinsp 6-11</td></tr>
<tr><td>Frecuencia de seguridad</td><td>12-16/min</td><td>Frec. 12-16; TI 0,7-1 s en EPOC (NIV-ST)</td></tr>
<tr><td>CPAP (EAP)</td><td>6 cmH2O</td><td>NIV con PEEP 6 y ΔPsoporte 0</td></tr>
<tr><td>FiO2</td><td>40 % → SpO2 &gt; 90 % (EPOC 88-92 %)</td><td>Oxígeno 40 %</td></tr></table>
<p><b>Titulación:</b> ΔP de 2 en 2 hasta Vt 6-8 ml/kg, menos FR y menos uso de musculatura accesoria. En EPOC hipercápnico, IPAP objetivo 20-30 cmH2O en 10-30 min (BTS). Sube si contrae el esternocleidomastoideo; baja si espira activamente con el abdomen.</p>
<p>PEEP de 2 en 2 si hay esfuerzos que no disparan (autoPEEP) o para oxigenar. Sin revisión experta, IPAP ≤ 30 y EPAP ≤ 8 (BTS); la Guía VMNI pone el techo de EPAP en 12.</p>
<p>EPOC: I:E 1:2 a 1:4. IPAP &gt; 25 cmH2O favorece la aerofagia: coloca SNG. Consumo de O2 en VMNI: VolMin + VMinFuga.</p>
<p><b>Criterios para intubar antes de despegar:</b></p>
<ul><li>FR persistente &gt; 25/min o trabajo respiratorio que no mejora tras titular en tierra 10-30 min.</li><li>Deterioro del nivel de consciencia, vómitos o intolerancia a la mascarilla.</li><li>Inestabilidad hemodinámica.</li></ul>
<p>En cabina no oyes fugas, el acceso a la vía aérea es malo y un vómito con mascarilla es grave. Prueba en tierra con la configuración de vuelo antes de cargar.</p>
<p><b>HiFlowO2:</b> solo para traslados de pacientes que ya lo llevan (hasta 100 l/min en adulto). Sin humidificador activo se tolera mal. Consumo ≈ flujo × (FiO2 − 0,21)/0,79: 50 l/min con FiO2 0,6 son ≈ 25 l/min de O2.</p>
<div class="src">Fuentes: Guía de VMNI 3.0, Soporte Ventilatorio y ficha técnica del T1; algoritmo NIV BTS/ICHT y Quick Guide HAMILTON-T1 v3.0.x.</div>`},
 {id:"h-problemas", t:"Problemas en vuelo y alarmas", b:`
<p>Ante un deterioro, FiO2 1,0 y revisa onda de EtCO2, presiones y VTE. Si no se resuelve en segundos, pinza el TET, pasa a bolsa con válvula PEEP al nivel programado y O2 100 %, despinza y ventila a FR lenta (adulto 8-10/min) mientras repasas DOPES. Si mejora al desconectar, piensa en el equipo o en atrapamiento.</p>
<ol><li><b>D</b>esplazamiento del TET: onda de EtCO2 y profundidad del tubo.</li><li><b>O</b>bstrucción: secreciones, tubo acodado o mordido, circuito. Aspira.</li>
<li><b>P</b>ulmón: neumotórax a tensión (descomprime), broncoespasmo, atelectasia.</li><li><b>E</b>quipo: desconexión, suministro de O2, circuito, sensor de flujo, batería.</li>
<li>e<b>S</b>tómago, salvas y sedación: distensión gástrica (SNG), lucha con el respirador, atrapamiento en obstructivos.</li></ol>
<table><tr><th>Alarma del T1</th><th>Qué suele significar y qué hacer</th></tr>
<tr><td>Presión alta</td><td>Obstrucción, broncoespasmo, lucha o neumotórax: DOPES</td></tr>
<tr><td>Presión limitada</td><td>Se alcanzó el Límite P y el Vt objetivo no entra; busca la causa antes de subir la alarma</td></tr>
<tr><td>Espiración obstruida</td><td>HME o filtro saturado, válvula espiratoria: provoca atrapamiento. Cámbialo</td></tr>
<tr><td>Volumen minuto bajo / Desconexión</td><td>Fuga, desconexión o tubo desplazado: conexiones y onda de EtCO2</td></tr>
<tr><td>Verifique sensor de flujo</td><td>Agua o secreciones en el sensor; volúmenes no fiables. Bolsa mientras lo limpias o cambias</td></tr>
<tr><td>Suministro de oxígeno fallo</td><td>Según el manual, el T1 sigue ventilando con aire ambiente por la turbina: desaturará en minutos. Cambia de fuente</td></tr>
<tr><td>Oxígeno bajo</td><td>FiO2 medida por debajo de la programada: suministro o sensor de O2 agotado o sin calibrar</td></tr>
<tr><td>Rendimiento limitado por elevada altitud</td><td>El equipo no garantiza lo programado: revisa VTE y SpO2 y valora bajar la altitud</td></tr>
<tr><td>PetCO2 alta</td><td>Hipoventilación, atrapamiento o fuga; también RCE o subida del gasto, bicarbonato, retirada de torniquete o fiebre</td></tr>
<tr><td>Caída brusca de PetCO2</td><td>Desplazamiento, desconexión o caída del gasto: comprueba pulso</td></tr></table>
<p>Hipotensión al iniciar o subir la VPP: hipovolemia desenmascarada, atrapamiento en obstructivos o neumotórax a tensión.</p>
<div class="src">Fuentes: Resumen ejecutivo ERC 2025 y ficha técnica del T1; manual de operador HAMILTON-T1 v3.0.x.</div>`},
 {id:"h-fuentes", t:"Fuentes y pendientes", b:`
<p>Ficha técnica HAMILTON-T1 SW 3.0.x, Resumen ejecutivo Guías ERC 2025, Protocolo RCP v2, ATLS 10.ª ed., Guía de VMNI 3.0 y Soporte Ventilatorio · BTF, guías prehospitalarias de TCE, 3.ª ed. · WikEM · Tabla PEEP/FiO2 ARDSnet (Malhotra, NEJM 2007) · Algoritmo NIV BTS/ICHT · Quick Guide y manual de operador HAMILTON-T1 v3.0.x · NHS GGC, montaje del Hamilton T1 · Hamilton Medical (modos APV, %VolMin en ASV, ASV en SDRA).</p>
<p class="w">Pendiente de confirmar en base con el manual de operador: los valores exactos que aplica el modo RCP de tu T1 y qué hace el equipo ante «Verifique sensor de flujo».</p>`}
];
