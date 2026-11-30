# Código fuente de la app DL02 (rama `fuente`)

La app publicada (rama `main`, GitHub Pages) sale de aquí. Sirve de base para hacer otra app igual
(por ejemplo, la del municipio de Santiago, N.L.).

## Cómo se arma

```
python3 build.py            # escribe out/site/  (index.html, app.css, app.js, data.js, sw.js, manifest, íconos)
SIN_MIN=1 python3 build.py  # igual pero sin compactar, para depurar
```

`build.py` junta en orden los archivos de `src/js/` y `src/css/`, genera `data.js` con los datos del
distrito (`out/*.json`) y, si encuentra `node` + `esbuild`, compacta el JS y el CSS (solo quita espacios;
no cambia nombres). Para publicar se copia `out/site/` a la rama `main`.

## Dónde está cada cosa

`src/index.html` es el esqueleto de la página y `src/sw.js` el modo sin internet.
El código vive en `src/js/`, un archivo por tema. Se cargan en este orden:

| Archivo | Qué contiene |
|---|---|
| `00-iconos.js` | Íconos de línea (trazos SVG). |
| `00-mascota.js` | El dibujo de Davidsito (generado con `tools/mk_mascot.py`; no se edita a mano). |
| `01-datos.js` | Datos del distrito que vienen en `data.js`, catálogos y utilidades de texto, fecha y geometría. |
| `02-estado.js` | El estado `S`: se lee del teléfono al abrir y se guarda con `save()`. Secciones recorridas. |
| `03-utiles.js` | Compartir archivos, CSV y Excel, fotos en el teléfono, enlaces. |
| `04-usuarios.js` | Clave de acceso, usuarios, roles y permisos. |
| `05-mapa.js` | Lienzo, proyección, dibujo, gestos, zoom, encuadre, GPS, buscador y ficha de sección. |
| `06-mapa-capas.js` | Capas (resultado, avance, prioridad, gestorías, estructura), casillas, gestorías, calles y simbología. |
| `07-pantalla.js` | Pestañas, panel deslizable, ventanas, avisos y animaciones. |
| `08-recorridos.js` | Pestaña Hoy y ficha de un recorrido; ruta a Google Maps. |
| `09-modo-calle.js` | Seguir el recorrido con GPS, voz y conteo de puertas. |
| `10-agenda.js` | Semana, eventos del día, ver y editar un evento. |
| `11-gestorias.js` | Captura rápida, ubicación, lista, seguimiento en 3 estados, evidencias y mensajes. |
| `12-hoja-drive.js` | Envío de gestorías a la hoja de Google. |
| `13-avance.js` | Pestaña Avance. |
| `14-estructura.js` | Organigrama, zonas, secciones, promotores, metas y búsqueda. |
| `15-davidsito.js` | Resumen del día, propuestas y aviso sobre el mapa. |
| `16-dia-d.js` | Casillas, representantes, reporte por pasos, sala de guerra. |
| `17-fiscalizacion.js` | Eventos y su registro, gastos, tope y avisos. |
| `18-mas.js` | Pestaña Más: herramientas, respaldo y ajustes. |
| `19-vista-maestra.js` | Pantalla de la oficina (`?maestra`). |
| `20-primera-vez.js` | Usuarios iniciales y gestorías de ejemplo. |
| `99-arranque.js` | Primer dibujo y registro del modo sin internet. |

Los estilos están en `src/css/`, numerados. **El orden importa**: una hoja posterior corrige a las
anteriores (`00-base.css` es la base y `17-pulido-general.css` el estilo general de botones, campos y tarjetas).

### Cómo leer el código

- Todo es JavaScript sin librerías y sin módulos: los archivos comparten el mismo espacio global.
  Las funciones se pueden llamar entre archivos sin importar nada.
- Cada función está definida una sola vez. Algunas funciones largas tienen secciones `parte1: { … }`,
  `parte2: { … }` con un comentario que dice de dónde viene cada una; dentro de una sección,
  `break parteN` significa «termina esta sección y sigue con la siguiente».
- Lo que la app guarda está en `S` (`localStorage`, clave `dl02v3`); las fotos, en IndexedDB.
- Para cambiar algo: editar el archivo del tema, correr `build.py` y correr las pruebas.

## Pruebas

Todas usan Playwright (Chromium) contra `out/site/`.

- `tools/shot12.js … shot40.js` — pruebas de regresión por función.
- `sim/run_all.sh` — simulación completa por rol y por fecha (146 revisiones); `sim/dd1.js`, `fz1.js`,
  `reg14.js`, `map2.js`, `back1.js`, `dv3.js`, `s7_avance.js` — módulos nuevos.
- `sim/snap.js <carpeta>` + `sim/cmp.py A B` — 134 capturas deterministas de toda la app para comparar
  dos compilaciones pixel a pixel. Úsalo antes y después de un cambio que «no debería verse».

## Lo demás

- `out/` — datos ya procesados del DL02 (JSON) que usa `build.py`.
- `tools/` — scripts que generan esos datos: `dl02.py`, `shpread.py` (cartografía INE → `dl02_data.json`),
  `results.py` (resultados 2024), `plan40.py`, `streets*.py`, `map2.py` (calles y plan de recorridos),
  `mk_mascot.py` (mascota; usa fotos que NO están en este repo).
- `shp/`, `res/`, `casillas/` — cartografía INE, resultados oficiales 2024 y ubicación de casillas.
- `herramientas/consolidacion/` — registro de cómo se ordenó el código en noviembre de 2026.

## Para adaptar a otro territorio (p. ej. municipio de Santiago)

1. En `tools/dl02.py`: filtrar por municipio en vez de distrito local.
2. En `tools/results.py`: usar `NL_AYUN_2024.xlsx` filtrado al municipio.
3. Regenerar calles y recorridos con un `export.osm` del municipio (no incluido).
4. Casillas: filtrar el PDF/JSON a las secciones del municipio.
5. Cambiar nombres, colores y candidato (`01-datos.js`, `src/index.html`, `src/css/00-base.css`),
   propuestas y estructura (`14-estructura.js`, `15-davidsito.js`), fechas y partidos
   (`16-dia-d.js`, `17-fiscalizacion.js`), clave de almacenamiento (`02-estado.js`) y clave de acceso (`04-usuarios.js`).
6. Mascota: hacer una nueva para el candidato y pegarla en `00-mascota.js`.

## Reglas que se mantienen

- No guardar nombres de funcionarios de casilla del PDF del INE (solo domicilios).
- Nunca cargar la lista nominal.
- Las gestorías nunca se condicionan al voto.
- No usar la plataforma de WhatsApp Business para envíos automáticos (su política lo prohíbe a campañas).
- Este repositorio es público: no subir datos de ciudadanos, la dirección del script de la hoja ni claves.
