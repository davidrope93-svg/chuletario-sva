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
```

La CI «Pruebas del motor» ejecuta las pruebas y comprueba que `index.html` y `sw.js` coinciden con `src/`. GitHub Pages publica `main` (raíz).

| Archivo de `src/` | Qué contiene |
|---|---|
| `format.js` | Formato de números: coma decimal, sin ceros finales, `*` (consolidado) y `†` (ficha técnica) |
| `data_drugs.js` | Hoja de fármacos de adulto (80 kg, recalculada al peso) y discrepancias |
| `drug_render.js` | Líneas de dosis por peso, perfusiones y bandas de la tenecteplasa |
| `data_hems.js` | Chuleta del Hamilton T1 (HEMS) |
| `data_topics.js` | Tipos de paciente con el código de colores de las tarjetas, secciones e índice de temas |
| `data_fichas.js` | Una ficha por principio activo: presentaciones, perfusiones, cargas, sinónimos y alias del buscador |
| `data_calcs.js` | Calculadoras y escalas |
| `data_chapters.js` | Capítulos con los bloques Valorar / Tratar / Monitorizar / Notas y sus fuentes |
| `engine.js` | Motor: navegación, vistas, buscador, calculadoras de fármacos, modo PCR, ISBAR, copia de seguridad y service worker |

- **Datos del usuario:** notas, favoritos, peso, tema y registro de PCR se guardan en el teléfono (`localStorage`, prefijo `chs_`) y no salen de él. No cambiar ese prefijo, porque se perderían los datos guardados.
- **Versión publicada:** sin la sección SUC. El bloque del final de `data_chapters.js` la quita.
- **Actualizaciones:** la app busca versión nueva al abrirse, al volver a primer plano y cada 30 minutos. Cuando la encuentra, muestra el aviso «Actualizar».

## Historial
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
