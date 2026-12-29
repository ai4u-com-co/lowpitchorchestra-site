# Low Pitch Orchestra — sitio de una sola pantalla

Rediseño de https://lowpitchorchestra.com/ bajo un concepto: todo el sitio cabe y se usa en
la pantalla visible, sin scroll vertical, como una app de tablet.

Referente del cliente: https://publicrecords.nyc/, remezclado: un **friso horizontal** de fotos que
deriva de lado (nunca en vertical) sobre un jardín desenfocado, el logo solo arriba a la izquierda,
una **consola** al pie (Servicios / Clientes / Nosotros / Contacto · Escuchar · EN/ES · Negro/Naranja)
y paneles que suben como bandeja.

**Tipografía.** Una sola familia (Jost) y dos tamaños: `--fs-s` para rótulos y `--fs-m` para todo lo
que se lee. Sin cursivas ni tamaños intermedios. Los cuatro paneles comparten el mismo borde izquierdo.

**Playlist.** «Suena ahora», en la consola, es el botón: al pulsarlo el reproductor de Spotify
(`PLAYLIST` en `app.js`) ocupa ese lugar dentro de la consola; en tableta y celular queda justo encima
y el botón está junto a los conmutadores. Hasta ese clic la página no hace ninguna petición a Spotify.
Sin sesión de Spotify suenan muestras de 30 segundos: es una regla de Spotify, no del sitio.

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
