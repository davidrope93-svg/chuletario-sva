# Chuletario SVA

Chuleta de soporte vital avanzado extrahospitalario y HEMS que funciona sin conexión. Es de uso personal.

Ábrela en https://davidrope93-svg.github.io/chuletario-sva/ y añádela a la pantalla de inicio. Desde ese momento funciona sin cobertura.
- **iPhone:** en Safari, Compartir → «Añadir a pantalla de inicio».
- **Android:** en Chrome, ⋮ → «Instalar aplicación».
- **Mac o PC:** en Chrome, el icono de instalar de la barra de direcciones. En Safari del Mac, Archivo → «Añadir al Dock».

Herramienta de consulta para profesionales sanitarios. No sustituye al juicio clínico ni a los protocolos de cada servicio.

## Cómo está hecha
PWA estática y sin dependencias.

`build.py` junta `src/` en un único `index.html`, con el CSS, el JS y las fuentes dentro. También genera `sw.js`, con el nombre de la caché sacado de la huella de `index.html`.

Construir y probar:

```
python3 build.py && node tests/run.js
python3 tests/navegador.py   # necesita: pip install playwright && python -m playwright install chromium
```

- `tests/run.js` (Node, sin navegador): datos, enlaces, cálculos y lógica de `src/logic.js`.
- `tests/navegador.py` (Chromium a tamaño de móvil):
  - Abre todas las pantallas y los 283 ítems sin errores ni desbordes.
  - Comprueba el buscador, el modo sin conexión y el aviso de versión nueva.
  - Recorre los flujos de nuevo paciente, cálculo al revés, PCR en curso con H y T e ISBAR, revisión y sección SUC privada.

La CI «Pruebas del motor» ejecuta las dos y comprueba que `index.html` y `sw.js` coinciden con `src/`. GitHub Pages publica `main` (raíz).

| Archivo de `src/` | Qué contiene |
|---|---|
| `format.js` | Formato de números: coma decimal, sin ceros finales, `*` (consolidado) y `†` (ficha técnica) |
| `logic.js` | Lógica sin pantalla y probada: unidades de perfusión (directo y al revés), peso que caduca, estado de revisión, lectura y saneado de la sección SUC privada |
| `data_drugs.js` | Hoja de fármacos de adulto (80 kg, recalculada al peso) y discrepancias |
| `drug_render.js` | Líneas de dosis por peso, perfusiones y bandas de la tenecteplasa |
| `data_hems.js` | Chuleta del Hamilton T1 (HEMS) |
| `data_topics.js` | Tipos de paciente con el código de colores de las tarjetas, secciones e índice de temas |
| `data_fichas.js` | Una ficha por principio activo: presentaciones, perfusiones, cargas, sinónimos y alias del buscador |
| `data_ficha_txt.js` | Pestaña «Ficha» de los 46 fármacos (indicaciones, contraindicaciones, observaciones, compatibilidad en Y, sueros, embarazo y fuentes) y sus presentaciones. La presentación por defecto sigue siendo la de la hoja |
| `data_usva.js` | Dotación de fármacos de la USVA (ampulario y mochila circulatoria), transcrita de las hojas del 07/12/2026: ubicación, nombre, número y ficha a la que corresponde. Son las hojas de la mochila; lo demás va en el ampulario general, salvo lo que está en `USVA_NO` |
| `data_calcs.js` | Calculadoras y escalas |
| `data_chapters.js` | Capítulos con los bloques Valorar / Tratar / Monitorizar / Notas y sus fuentes |
| `engine.js` | Motor: navegación, vistas, buscador, calculadoras de fármacos, modo PCR, ISBAR, copia de seguridad y service worker |

- **Datos del usuario:** notas, favoritos, peso, tema y registro de PCR se guardan en el teléfono (`localStorage`, prefijo `chs_`) y no salen de él. No cambiar ese prefijo, porque se perderían los datos guardados.
- **Versión publicada:** sin la sección SUC. El bloque del final de `data_chapters.js` la quita.
- **Sección SUC privada:** cada usuario puede cargar en Ajustes su propio archivo, que se guarda solo en el dispositivo (`chs_suc`) y nunca pasa por el repositorio. Ajustes tiene una plantilla. Formato:
  ```json
  {"app":"chuletario-sva-privado", "nombre":"SUC", "temas":[
    {"titulo":"Teléfonos", "grupo":"Servicio", "tipo":0, "fecha":"28/11/2026", "fuente":"Mis notas",
     "bloques":[{"titulo":"Teléfonos", "texto":"- Línea de lista\n- Otra"}, {"titulo":"Tratar", "html":"<ol><li>…</li></ol>"}]}
  ]}
  ```
  - `tipo` es el tipo de paciente, de 0 a 13.
  - Cada bloque lleva `texto` o `html`:
    - En `texto`, las líneas que empiezan por «- » forman una lista, una línea en blanco separa párrafos y los teléfonos se pueden tocar para llamar.
    - El `html` se sanea: se quitan los scripts, los `on…=` y los enlaces `javascript:`.
- **Peso:** si lleva más de 3 h sin cambiarse, el botón se pone en ámbar con «¿80 kg?». «Nuevo paciente» pide el peso y vacía la ISBAR y el registro de la PCR anterior (si la PCR sigue en curso, no se toca).
- **Revisión:** cada capítulo y calculadora se puede marcar como «Revisado por mí» (`chs_rev`, con fecha). Si el capítulo se actualiza después (`upd` posterior a esa fecha), vuelve a salir en «Revisión».
- **Actualizaciones:** la app busca versión nueva al abrirse, al volver a primer plano y cada 30 minutos. Cuando la encuentra, muestra el aviso «Actualizar».

## Historial
- **0.24 (07/12/2026)**
  - **La dotación pasa a segundo plano.** El chuletario es para consultar cómo se trata cada cosa, lo lleve la ambulancia o no.
    - Lo que lleva la USVA va en gris al final de la pestaña Dosis, no arriba de la ficha.
    - La lista A-Z ya no marca lo que no se lleva.
    - El aviso de la calculadora y la marca «· USVA» pasan a gris.
  - **Las hojas son de la USVA 90 (Tenerife); la 93 lleva otra.** La página se llama «Dotación de la USVA 90», el enlace del inicio «Dotación 90» y los textos dicen «dotación de la 90».
  - 52 pruebas de motor y 32 de navegador.
- **0.23 (07/12/2026)**
  - **Ampulario general:** las hojas de la 0.21 son la mochila; todo lo demás va en el ampulario general de la unidad, salvo la ketamina (se coge del hospital) y la tenecteplasa (no se lleva). Cada ficha lo dice así (`usvaEstado` y `USVA_NO` en `src/data_usva.js`), y la página «Dotación USVA» separa mochila, ampulario general y lo que no se lleva.
  - KCl 1 M y ClNa al 20 %. Codican y TEP dicen que la USVA no lleva tenecteplasa. Rocuronio, noradrenalina, glucagón y valproico, en el ampulario general.
  - 52 pruebas de motor.
- **0.22 (07/12/2026)**
  - **Aviso de existencias:** la calculadora avisa si la dosis de un bolo, o lo que lleva la mezcla de una perfusión, pasa de lo que hay en las hojas de dotación (p. ej. adenosina 36 mg con 30 mg en el ampulario, o fentanilo 750 µg en la mezcla con 300 µg). El selector de presentación marca «· USVA» la que se lleva.
  - Corregido con las hojas: la USVA sí lleva sulpirida (vértigo) y propranolol oral (crisis tirotóxica).
  - 51 pruebas de motor y 30 de navegador.
- **0.21 (07/12/2026)**
  - **Dotación de la USVA:** cada ficha dice si el fármaco está en el ampulario o en la mochila circulatoria, con el número y dónde va, y marca «· USVA» en la presentación que se lleva. Si no está en esas hojas, lo dice en rojo sin quitar el tratamiento. Página «Dotación USVA» en Herramientas, con toda la lista por bolsillos y hojas, y las fichas que faltan. El buscador encuentra los nombres comerciales de las hojas (Stesolid, Glucocemín, Actocortina, Efient…).
  - **Textos corregidos con la dotación:** la USVA lleva gluconato además de cloruro cálcico, fenitoína, tiamina, vitamina K, Combiprasal, Stesolid rectal, clopidogrel y prasugrel, dexametasona, somatostatina, pantoprazol y levomepromazina; el diltiazem no está; la glucosa que lleva es al 33 %; Actocortina de 75 y 375 mg. Los capítulos tocados tienen fecha nueva y vuelven a salir en «Revisión».
  - 49 pruebas de motor y 27 de navegador.
- **0.20 (30/11/2026)**
  - **Derechos de autor:** «© 2026 David Rodríguez Pérez. Todos los derechos reservados.» al pie del inicio y en Ajustes → Acerca de, y archivo [LICENSE](LICENSE) (todos los derechos reservados; la tipografía Atkinson Hyperlegible, © 2020 Braille Institute of America, sigue con su SIL Open Font License 1.1, igual que cualquier otro recurso de terceros con la suya).
  - 44 pruebas de motor y 24 de navegador.
- **0.19 (28/11/2026)**
  - **Pestaña «Ficha» de los 46 fármacos**, redactada en el proyecto SVA Extrahospitalaria. Las fuentes son el TMU, IGESAN, HUGCDN, CHUIMI, la ERC y el Ranger; lo que viene de la ficha técnica de CIMA va marcado con †. Lo que no consta que lleve la USVA, marcado.
  - **Presentaciones completas** (ampollas y viales con su cantidad), para que la calculadora diga cuántas abrir. La de por defecto sigue siendo la de la hoja.
  - **Capítulos de Angioedema y Analgesia** actualizados: marcas de la USVA y corregido que el haloperidol sí está en la hoja.
  - **Pestaña Dosis con fuente** donde llevaba asterisco: MgSO4 en el asma (TMU 2.1), glucagón IM (TMU 6.5) y velocidad del calcio (TMU y ERC). El tranexámico 2 g cita el memorándum del Código Politrauma.
  - 43 pruebas de motor y 24 de navegador.
- **0.18 (28/11/2026)**
  - Capítulos de Angioedema y de Analgesia y antieméticos, redactados en el proyecto SVA Extrahospitalaria con sus fuentes. Ya tienen contenido los 283 temas.
  - La ketamina analgésica cita el Ranger Medic Handbook 2025, p. 55, en lugar del asterisco.
  - Pendiente: la pestaña «Ficha» de los fármacos.
- **0.17 (28/11/2026)**
  - **Modo PCR ampliado:**
    - «Llego a una PCR en curso»: cuánto lleva la RCP, descargas del DEA, último análisis y adrenalina ya puesta. Los relojes arrancan desde ahí.
    - Panel «Ahora toca», según las pautas de la hoja.
    - Ritmo (FV/TVSP, AESP, asistolia) y ETCO2 en el registro.
    - H y T para marcar (descartada o sospecha), con enlaces a los capítulos de lo que sospechas.
    - «Pasar a la ISBAR» rellena Situación y Evaluación.
  - **Pruebas de navegador en la CI** (`tests/navegador.py`). Ya han encontrado dos fallos: tablas que ensanchaban la página en cuatro capítulos y `#s-perfusiones` en blanco.
  - 40 + 24 pruebas.
- **0.16 (28/11/2026)**
  - «Nuevo paciente» y aviso ámbar cuando el peso lleva más de 3 h sin tocarse. Enlace a estimar el peso por la edad.
  - Cálculo al revés en cada fármaco: de mL/h a dosis con la mezcla de la ficha y el peso.
  - Sección SUC privada importable, solo en el dispositivo, con plantilla, buscador y copia de seguridad.
  - «Revisado por mí» en capítulos y calculadoras, con la página «Revisión» (primero los tiempo-dependientes) y aviso si cambian después de revisarlos.
  - La copia de seguridad incluye las revisiones y la sección privada.
  - 36 pruebas.
- **0.15 (28/11/2026)**
  - Fusiona el contenido de la 0.14 con las funciones de la 0.3:
    - Código de colores de las tarjetas por tipo de paciente (0-13).
    - Una página por fármaco, con dosis, calculadora de bolo, perfusión y carga, y ficha.
    - Modo PCR, plantilla ISBAR y buscador con siglas y nombres comerciales.
    - Tamaño de letra, copia de seguridad y aviso de versión nueva.
  - Bloques de los capítulos renombrados a Valorar / Tratar, como en las tarjetas.
  - Fichas nuevas de insulina rápida y cloruro potásico. La calculadora de perfusión admite UI.
  - Pruebas y CI.
- **0.14 (21/11/2026)**
  - 193 capítulos y 42 calculadoras.
  - Versión pública, sin la sección SUC.

© 2026 David Rodríguez Pérez. Todos los derechos reservados. Ver [LICENSE](LICENSE).
