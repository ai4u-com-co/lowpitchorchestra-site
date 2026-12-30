# Low Pitch Orchestra — sitio de una sola pantalla

Rediseño de https://lowpitchorchestra.com/ bajo un concepto: todo el sitio cabe y se usa en
la pantalla visible, sin scroll vertical, como una app de tablet.

Referente del cliente: https://publicrecords.nyc/, remezclado: un **friso horizontal** de fotos que
deriva de lado (nunca en vertical) sobre un jardín desenfocado, el logo solo arriba a la izquierda,
una **consola** al pie (Servicios / Clientes / Nosotros / Contacto · Escuchar · EN/ES · Negro/Naranja)
y paneles que suben como bandeja.

**Tipografía.** Una sola familia (Jost) y dos tamaños: `--fs-s` para rótulos y `--fs-m` para todo lo
que se lee. Sin cursivas ni tamaños intermedios. Los cuatro paneles comparten el mismo borde izquierdo.

**Playlist.** En la consola hay un vinilo: es el botón y gira mientras suena. Es un disco de imagen: la
carátula de la canción que está sonando lo llena entero, limpia, dentro de un borde fino de vinilo negro,
sin nada encima salvo el agujero del eje. La marca de play/pausa va junto a «Suena ahora», que muestra
siempre el nombre de la canción (no cambia al pasar sobre las fotos) y, al pulsarlo, abre la playlist en Spotify. El reproductor de Spotify (`PLAYLIST` en `app.js`) hace sonar la
música fuera de la vista; solo aparece, encima de la consola, si el navegador no deja arrancar el sonido
desde nuestro botón (algunos celulares piden tocar dentro del reproductor). En tableta y celular hay un
vinilo pequeño junto a los conmutadores. Hasta el primer clic la página no hace ninguna petición a Spotify.
Sin sesión de Spotify suenan muestras de 30 segundos: es una regla de Spotify, no del sitio.

**Flores.** Las siete flores van juntas en la capa de adelante del friso y solas en ella: así la distancia
entre una y otra no cambia nunca (cada capa se mueve a su velocidad) y ninguna foto las tapa. Están a pasos
iguales, un séptimo de la banda entre centros, una arriba y otra abajo (`cx` en `WORKS`). Las fotos ocupan
las otras dos capas.

**Dominio.** El sitio se sirve en `https://lowpitchorchestra.com/` desde GitHub Pages (`main`). El dominio
se configura en Settings → Pages, no con un archivo `CNAME` puesto a mano: si el dominio queda puesto antes de
que el DNS apunte a GitHub, `github.io` redirige al sitio anterior y el nuevo deja de verse.

**Al compartir el enlace** (WhatsApp y demás) sale `assets/brand/og-cover-orange.jpg`: el logo negro sobre
el naranja `#f53502`, 1200×630. `assets/brand/lpo-logo-on-orange.png` es el mismo logo en cuadrado, para usar suelto.

**Tema.** El naranja es el predeterminado; el negro queda para quien lo elija en el conmutador (se recuerda
en ese navegador).

- `index.html` — friso (3 capas), logo, conmutadores, bandeja con 4 paneles, consola, reproductor, cursor.
- `styles.css` — tokens negro/naranja y tipografía en `:root` y `[data-theme="orange"]`, friso, consola,
  reproductor, bandeja, tableta, celular.
- `app.js` — textos EN/ES (`I18N`), tema y idioma persistidos en localStorage, obras del friso
  (escaladas a la altura libre para que siempre quepan), deriva/puntero/arrastre/rueda en X, bandeja,
  playlist.
- Concepto anterior (escenario + tracklist) en el tag `v1-tracklist`.
- `assets/` — fotos del sitio actual reducidas para web.

Sitio estático: sirve la carpeta tal cual (`python3 -m http.server`) o despliega a Vercel sin build.
Contenido tomado íntegramente del sitio actual (WordPress), incluidos textos de servicios y About.
