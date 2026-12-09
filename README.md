# El Botín del Vaquero · MASS Western Night

Panel de juego para el evento MASS Western Night de Grupo MASS: una ruleta giratoria (con el isotipo de MASS al centro) y un tablero de 27 cofres que se abren con animación y revelan un premio.

Al abrir aparece una presentación tipográfica de MASS Western Night. Al girar, la ruleta hace un acercamiento a pantalla completa y regresa a su lugar al cerrar el resultado. Cada ganador se quita de la ruleta y queda en "Ya salieron", así que nadie sale dos veces. Al cambiar entre la ruleta y los cofres pasa una cortinilla con el nombre de la sección.

- `index.html` es el panel completo en un solo archivo (fuentes incluidas). Se abre con doble clic o se publica tal cual en cualquier hosting estático.
- `fuente/` tiene el HTML de trabajo y `build.cjs`, que incrusta las fuentes: `node fuente/build.cjs`.

Los premios se escriben desde el botón "Poner premios" y se guardan en el navegador donde se use.

Publicado en https://botin-vaquero-mass.pages.dev/ (Cloudflare Pages, cuenta Proyectos Digie). Flujo: primero se sube aquí y después se publica en Cloudflare.

## Guardado en la nube

- `functions/api/state.js` guarda premios, nombres y avance en Cloudflare KV (`BOTIN`, ver `wrangler.toml`).
- Sin clave: el candado es abrir la libreta (5 toques al farol derecho). El equipo que la abre sube sus cambios; "Guardar cofres" y "Guardar ruleta" los suben al momento.
- Quien abre el enlace sin entrar a la libreta ve lo último guardado, pero sus jugadas no se suben.
- Publicar: `mkdir -p public && cp index.html public/ && npx wrangler@4 pages deploy --project-name botin-vaquero-mass --branch main`
