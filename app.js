(() => {
  const field = document.getElementById('field');
  const layers = [...field.querySelectorAll('.layer')];
  const tray = document.getElementById('tray');
  const panels = [...tray.querySelectorAll('.panel')];
  const brand = document.querySelector('.brand');
  const tabs = [...document.querySelectorAll('.console .tab')];
  const npText = document.getElementById('np-text');
  const cursor = document.getElementById('cursor');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = () => window.matchMedia('(max-width: 767px)').matches;
  const store = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ---------- copy, in both languages ---------- */
  const I18N = {
    en: {
      inquiries: 'For inquiries:', phone: 'Phone and WhatsApp:',
      lead: 'believes music is more than background: it’s identity, emotion, and experience. With a reputation for refined taste and creative precision, we specialize in bespoke music curation for brands, spaces, and moments that demand distinction',
      rest1: 'Our work has earned the trust of leading names across fashion, design, hospitality, and media, bringing together culture, nuance, and sound in perfect harmony.',
      rest2: 'Sonic branding and identity, curated playlists for spaces and brands, music direction for events, music supervision for film, fashion and content, and sound strategy.',
      services: 'Services', clients: 'Clients', aboutus: 'About us', contact: 'Contact',
      np: 'Now playing', listen: 'Listen to the playlist', openin: 'Open the playlist in Spotify', tagline: 'Curated sound. Elevated atmosphere.',
      dark: 'Black', orange: 'Orange',
      start: 'Start a conversation', sectors: 'Fashion, design, hospitality and media.',
      'f.orchid': 'Orchid', 'f.bromeliad': 'Bromeliad', 'f.hibiscus': 'Hibiscus', 'f.hydrangea': 'Hydrangea',
      'p.turntable': 'Turntable', 'p.tapes': 'Tapes and records', 'p.speaker': 'Loudspeaker', 'p.booth': 'The booth', 'p.console': 'Console',
      's.sonic': 'Sonic Branding & Identity',
      's.sonic.text': 'We collaborate with forward-thinking brands to craft a unique and lasting audio signature. From subtle ambient moods to bold musical statements, our sonic branding is tailored to express your essence across all touchpoints: physical, digital, and experiential.',
      's.consult': 'Creative Consultation & Sound Strategy',
      's.consult.text': 'Need a fresh perspective on your brand’s musical voice? We offer sound strategy sessions and ongoing consultation to guide internal teams or provide external expertise. From one-off audits to long-term collaboration, we help refine your auditory presence.',
      's.playlists': 'Curated Playlists for Spaces & Brands',
      's.playlists.text': 'Custom playlists designed to enhance atmosphere and support brand storytelling. Whether it’s a concept store in Paris, a gallery opening in Berlin, or a luxury retreat in the Mediterranean, we curate music that speaks your language and elevates every moment.',
      's.events': 'Music Direction for Events',
      's.events.text': 'From runway shows and product launches to private gatherings and exhibitions, Low Pitch Orchestra provides full-spectrum music direction. Every track is selected with intention, shaping the emotional arc of the event and creating an immersive, memorable experience.',
      's.supervision': 'Music Supervision for Film, Fashion & Content',
      's.supervision.text': 'We source and license music for campaigns, short films, and branded content, balancing mood, narrative, and originality. Our supervision ensures seamless integration and emotional resonance, working hand-in-hand with directors, editors, and producers.',
      about: 'Low Pitch Orchestra',
    },
    es: {
      inquiries: 'Para consultas:', phone: 'Teléfono y WhatsApp:',
      lead: 'cree que la música es más que un fondo: es identidad, emoción y experiencia. Con una reputación de gusto refinado y precisión creativa, nos especializamos en curaduría musical a la medida para marcas, espacios y momentos que exigen distinción',
      rest1: 'Nuestro trabajo se ha ganado la confianza de nombres líderes en moda, diseño, hospitalidad y medios, reuniendo cultura, matiz y sonido en perfecta armonía.',
      rest2: 'Identidad y branding sonoro, playlists curadas para espacios y marcas, dirección musical para eventos, supervisión musical para cine, moda y contenido, y estrategia de sonido.',
      services: 'Servicios', clients: 'Clientes', aboutus: 'Nosotros', contact: 'Contacto',
      np: 'Suena ahora', listen: 'Escuchar la playlist', openin: 'Abrir la playlist en Spotify', tagline: 'Sonido curado. Atmósfera elevada.',
      dark: 'Negro', orange: 'Naranja',
      start: 'Empecemos una conversación', sectors: 'Moda, diseño, hospitalidad y medios.',
      'f.orchid': 'Orquídea', 'f.bromeliad': 'Bromelia', 'f.hibiscus': 'Hibisco', 'f.hydrangea': 'Hortensia',
      'p.turntable': 'Tornamesa', 'p.tapes': 'Casetes y discos', 'p.speaker': 'Parlante', 'p.booth': 'La cabina', 'p.console': 'Consola',
      's.sonic': 'Identidad y branding sonoro',
      's.sonic.text': 'Colaboramos con marcas visionarias para crear una firma sonora única y duradera. De atmósferas sutiles a declaraciones musicales contundentes, nuestro branding sonoro se diseña para expresar tu esencia en todos los puntos de contacto: físicos, digitales y experienciales.',
      's.consult': 'Consultoría creativa y estrategia de sonido',
      's.consult.text': '¿Necesitas una mirada fresca sobre la voz musical de tu marca? Ofrecemos sesiones de estrategia de sonido y acompañamiento continuo para guiar equipos internos o aportar experiencia externa. De auditorías puntuales a colaboraciones de largo plazo, ayudamos a refinar tu presencia sonora.',
      's.playlists': 'Playlists curadas para espacios y marcas',
      's.playlists.text': 'Playlists a la medida, diseñadas para realzar la atmósfera y sostener la narrativa de la marca. Sea una concept store en París, la inauguración de una galería en Berlín o un retiro de lujo en el Mediterráneo, curamos música que habla tu idioma y eleva cada momento.',
      's.events': 'Dirección musical para eventos',
      's.events.text': 'De pasarelas y lanzamientos de producto a reuniones privadas y exposiciones, Low Pitch Orchestra ofrece dirección musical integral. Cada pista se elige con intención, dando forma al arco emocional del evento y creando una experiencia inmersiva y memorable.',
      's.supervision': 'Supervisión musical para cine, moda y contenido',
      's.supervision.text': 'Buscamos y licenciamos música para campañas, cortometrajes y contenido de marca, equilibrando atmósfera, narrativa y originalidad. Nuestra supervisión garantiza una integración impecable y resonancia emocional, trabajando mano a mano con directores, editores y productores.',
      about: 'Low Pitch Orchestra',
    },
  };
  let lang = document.documentElement.lang === 'es' ? 'es' : 'en';
  const t = k => (I18N[lang][k] ?? I18N.en[k] ?? k);

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (el.classList.contains('row-text') && el.firstElementChild) el.firstElementChild.textContent = t(key);
      else el.textContent = t(key);
    });
    document.querySelectorAll('#switch-lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    field.querySelectorAll('.work').forEach(a => { const w = WORKS.find(x => x.id === a.dataset.id); if (w) a.setAttribute('aria-label', captionOf(w)); });
    npPlay.title = t('listen'); [npDisc, npPlayM].forEach(b => b.setAttribute('aria-label', t('listen')));
    setNowPlaying();
  }
  document.querySelectorAll('#switch-lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; store.set('lpo-lang', lang); applyLang(); }));

  /* ---------- theme ---------- */
  function applyTheme(name) {
    if (name === 'orange') document.documentElement.setAttribute('data-theme', name); else document.documentElement.removeAttribute('data-theme');
    document.querySelectorAll('#switch-theme button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.theme === name)));
    const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = name === 'orange' ? '#f53502' : '#171717';
  }
  document.querySelectorAll('#switch-theme button').forEach(b => b.addEventListener('click', () => { store.set('lpo-theme', b.dataset.theme); applyTheme(b.dataset.theme); }));
  applyTheme(document.documentElement.getAttribute('data-theme') === 'orange' ? 'orange' : 'dark');

  /* ---------- the works on the frieze. Heights follow a golden-ratio scale (φ = 1.618):
     xl : l : m  =  φ³ : φ² : φ^1.5  — big photographs and nothing small. ---------- */
  const PHI = 1.618;
  const SCALE = { xl: Math.pow(PHI, 3), l: Math.pow(PHI, 2), m: Math.pow(PHI, 1.5) };   // the least photograph still takes two fifths of the free height
  // ar = width / height; x is a fraction of the band, y a fraction of the free height
  const WORKS = [
    // far layer: photographs
    { id: 'sonic',     kind: 'service', src: 'assets/w-sonic.jpg',     ar: .75,  size: 'xl', layer: 0, x: .058, y: .16, caption: 's.sonic' },
    { id: 'tokyo',     kind: 'photo',   src: 'assets/ig-tokyo.jpg',    ar: .8,   size: 'm',  layer: 0, x: .2267, y: .08, caption: 'Tokyo Music Bar, Mexico City' },
    { id: 'playlists', kind: 'service', src: 'assets/w-playlists.jpg', ar: 1.33, size: 'l',  layer: 0, x: .3133, y: .08, caption: 's.playlists' },
    { id: 'crowd',     kind: 'photo',   src: 'assets/ig-crowd.jpg',    ar: 1,    size: 'm',  layer: 0, x: .44, y: .72, caption: 'Click Clack Hotel, Bogotá' },
    { id: 'paradisco', kind: 'photo',   src: 'assets/ig-paradisco.jpg', ar: .8,  size: 'm',  layer: 0, x: .62, y: .12, caption: 'Paradisco, bar de escucha' },
    { id: 'console',   kind: 'photo',   src: 'assets/ph-console.jpg', ar: .5625, size: 'l', layer: 0, x: .685, y: .08, caption: 'p.console' },
    { id: 'turntable', kind: 'photo',   src: 'assets/ph-turntable.jpg', ar: .5627, size: 'xl', layer: 0, x: .735, y: .20, caption: 'p.turntable' },
    { id: 'booth',     kind: 'photo',   src: 'assets/ph-booth.jpg', ar: .5627, size: 'l', layer: 0, x: .835, y: .46, caption: 'p.booth' },
    // middle layer: photographs
    { id: 'supervision', kind: 'service', src: 'assets/w-supervision.jpg', ar: .75, size: 'm', layer: 1, x: .108, y: .70, caption: 's.supervision' },
    { id: 'bambino',   kind: 'photo',   src: 'assets/ig-bambino.jpg',  ar: .8,   size: 'm',  layer: 1, x: .205, y: .66, caption: 'Bambino, Paris' },
    { id: 'events',    kind: 'service', src: 'assets/w-events.jpg',    ar: .667, size: 'l',  layer: 1, x: .265, y: .30, caption: 's.events' },
    { id: 'consult',   kind: 'service', src: 'assets/w-consult.jpg',   ar: .75,  size: 'xl', layer: 1, x: .3467, y: .08, caption: 's.consult' },
    { id: 'boavista',  kind: 'photo',   src: 'assets/ig-boavista.jpg', ar: .8,   size: 'xl', layer: 1, x: .4533, y: .28, caption: 'Boavista Social Club, Lisbon' },
    { id: 'super-rayo', kind: 'photo',  src: 'assets/ig-super-rayo.jpg', ar: .8, size: 'l',  layer: 1, x: .5733, y: .30, caption: 'Super Rayo' },
    { id: 'about-b',   kind: 'about',   src: 'assets/w-about.jpg',     ar: .75,  size: 'm',  layer: 1, x: .64, y: .12, caption: 'about' },
    { id: 'speaker',   kind: 'photo',   src: 'assets/ph-speaker.jpg', ar: .75, size: 'xl', layer: 1, x: .80, y: .28, caption: 'p.speaker' },
    { id: 'tapes',     kind: 'photo',   src: 'assets/ph-tapes.jpg', ar: .5627, size: 'l', layer: 1, x: .955, y: .12, caption: 'p.tapes' },
    // near layer: the flowers and nothing else. They share one layer so that the distance between them never
    // changes (layers move at different speeds), they stand at equal steps along the band, a seventh apart, high
    // and low by turns, and nothing passes in front of them: a rest between photographs. cx is the centre of the
    // flower, as a share of the band.
    { id: 'bromelia',  kind: 'photo',   src: 'assets/fl-bromelia.jpg', ar: .5625, size: 'l', layer: 2, cx: .03 + 0 / 7, y: .60, caption: 'f.bromeliad' },
    { id: 'cattleya',  kind: 'photo',   src: 'assets/fl-cattleya.jpg', ar: .5625, size: 'xl', layer: 2, cx: .03 + 1 / 7, y: .30, caption: 'f.orchid' },
    { id: 'vanda-white', kind: 'photo', src: 'assets/fl-vanda-white.jpg', ar: .5625, size: 'l', layer: 2, cx: .03 + 2 / 7, y: .10, caption: 'f.orchid' },
    { id: 'hibiscus-red', kind: 'photo', src: 'assets/fl-hibiscus-red.jpg', ar: .5616, size: 'l', layer: 2, cx: .03 + 3 / 7, y: .60, caption: 'f.hibiscus' },
    { id: 'hydrangea', kind: 'photo',   src: 'assets/fl-hydrangea.jpg', ar: .5616, size: 'l', layer: 2, cx: .03 + 4 / 7, y: .10, caption: 'f.hydrangea' },
    { id: 'hibiscus-orange', kind: 'photo', src: 'assets/fl-hibiscus-orange.jpg', ar: .5616, size: 'l', layer: 2, cx: .03 + 5 / 7, y: .60, caption: 'f.hibiscus' },
    { id: 'vanda-purple', kind: 'photo', src: 'assets/fl-vanda-purple.jpg', ar: .5625, size: 'l', layer: 2, cx: .03 + 6 / 7, y: .10, caption: 'f.orchid' },
  ];
  const captionOf = w => (I18N.en[w.caption] ? t(w.caption) : w.caption);

  let TW = 2400, FH = 600;
  function metrics() {
    const w = window.innerWidth, h = field.clientHeight;
    FH = h;
    TW = phone() ? Math.max(3600, w * 8.3) : Math.max(6600, w * 4.8);
    // the unit is a share of the free height, so the whole scale fits above the console on any screen
    const unit = h * (phone() ? 0.145 : 0.20);
    const out = {}; for (const k in SCALE) out[k] = Math.round(unit * SCALE[k]); return out;   // heights, px
  }
  function build() {
    const heights = metrics();
    const pad = 24;   // room for the breathing and the tilt
    // the logo keeps the top band to itself: no photograph ever passes behind it
    const head = brand ? Math.ceil(brand.getBoundingClientRect().bottom) + 14 : pad;
    layers.forEach((layer, li) => {
      layer.textContent = '';
      for (let dx = -1; dx <= 1; dx++) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.style.transform = `translate(${dx * TW}px, 0)`;
        WORKS.filter(w => w.layer === li).forEach(w => {
          const height = Math.min(heights[w.size], FH - head - pad), width = Math.round(height * w.ar);
          const a = document.createElement(w.kind === 'photo' ? 'div' : 'a');
          a.className = 'work' + (w.logo ? ' logo-tile' : '') + (w.kind === 'photo' ? ' photo' : '');
          a.dataset.id = w.id;
          if (w.kind !== 'photo') a.href = '#' + (w.kind === 'client' ? 'clients' : w.kind === 'service' ? 'services' : 'about');
          a.setAttribute('aria-label', captionOf(w));
          a.style.width = width + 'px'; a.style.height = Math.round(height) + 'px';
          const seed = WORKS.indexOf(w);
          a.style.setProperty('--breathe', (7 + (seed % 5) * 1.3).toFixed(1) + 's');
          a.style.setProperty('--breathe-delay', (-(seed * 1.7) % 9).toFixed(1) + 's');
          a.style.setProperty('--amp', (5 + (seed % 4) * 3) + 'px');
          a.style.left = Math.round(w.cx != null ? w.cx * TW - width / 2 : w.x * TW) + 'px';
          a.style.top = Math.round(Math.max(head, Math.min(w.y * FH, FH - height - pad))) + 'px';
          if (w.logo) { a.appendChild(document.createElement('span')); }
          else {
            const img = document.createElement('img');
            img.src = w.src; img.alt = ''; img.draggable = false; img.decoding = 'async';
            img.style.height = '100%'; img.style.objectFit = 'cover';
            a.appendChild(img);
          }
          a.addEventListener('click', e => { e.preventDefault(); if (dragged) return; openFor(w); });
          a.addEventListener('mouseenter', () => { slow = true; lit(w.id, true); });
          a.addEventListener('mouseleave', () => { slow = false; lit(w.id, false); });
          tile.appendChild(a);
        });
        layer.appendChild(tile);
      }
    });
  }
  function lit(id, on) { field.querySelectorAll(`.work[data-id="${id}"]`).forEach(el => el.classList.toggle('is-lit', on)); }
  // the line beside the record: the song (once one has played, playing or paused), a link to the playlist on
  // Spotify; until then the tagline. It is never borrowed for anything else: what the pointer is over does not change it.
  function setNowPlaying() {
    npText.textContent = '';
    if (!track) { npText.textContent = t('tagline'); return; }
    const a = document.createElement('a');
    a.textContent = track.title; a.href = 'https://open.spotify.com/playlist/' + PLAYLIST.id; a.target = '_blank'; a.rel = 'noopener'; a.title = t('openin');
    npText.appendChild(a);
  }

  /* ---------- motion: horizontal only. A slow drift, steered by the pointer, dragged by touch ---------- */
  let x = 0;
  const BASE = -0.55;
  let vel = BASE, target = BASE;
  let tiltTarget = 0, tilt = 0;   // vertical tilt of the layers, a few px by depth, steered by the pointer
  let slow = false, paused = false, pointerIn = false, dragging = false, dragged = false;
  const EASE = 0.09, MAX = 2.2, TILT = 28;
  const mod = (n, m) => ((n % m) + m) % m;

  function render() {
    layers.forEach(layer => {
      const d = parseFloat(layer.dataset.depth);
      layer.style.transform = `translate3d(${mod(x * d, TW) - TW}px, ${(tilt * (d - 1)).toFixed(2)}px, 0)`;
    });
  }
  function tick() {
    if (!dragging) {
      const want = paused ? 0 : pointerIn ? target : BASE;
      const k = slow ? 0.12 : 1;
      vel += (want * k - vel) * EASE;
      x += vel;
    }
    tilt += (tiltTarget - tilt) * 0.06;
    render();
    requestAnimationFrame(tick);
  }

  window.addEventListener('mousemove', e => {
    cursor.style.translate = `${e.clientX}px ${e.clientY}px`;
    cursor.classList.add('is-on');
    if (reduce || phone()) return;
    const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    pointerIn = !e.target.closest('.tray, .console, .switches');   // the chrome does not steer the frieze
    target = -((e.clientX - cx) / cx) * MAX;
    tiltTarget = pointerIn ? -((e.clientY - cy) / cy) * TILT : 0;
  });
  document.addEventListener('mouseleave', () => { pointerIn = false; tiltTarget = 0; cursor.classList.remove('is-on'); });
  document.addEventListener('mouseover', e => cursor.classList.toggle('is-big', !!e.target.closest('a, button')));

  let start = null;
  field.addEventListener('pointerdown', e => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true; dragged = false; start = { x: e.clientX, px: x };
    field.setPointerCapture(e.pointerId);
  });
  field.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 6) dragged = true;
    const last = x; x = start.px + dx; vel = x - last;
    if (reduce) render();   // no animation loop under reduced motion, so the drag paints itself
  });
  const endDrag = e => {
    if (!dragging) return;
    dragging = false;
    vel = Math.max(-18, Math.min(18, vel));
    if (!dragged && e && !e.target.closest('.work')) openPanel(null);   // a tap on the empty frieze closes the tray
    setTimeout(() => { dragged = false; }, 50);
  };
  field.addEventListener('pointerup', endDrag);
  field.addEventListener('pointercancel', endDrag);
  // the wheel moves the frieze sideways; the page itself never scrolls
  window.addEventListener('wheel', e => {
    if (e.target.closest('.tray')) return;
    e.preventDefault();
    x -= (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY);
  }, { passive: false });

  /* ---------- tray + tabs ---------- */
  function openPanel(name) {
    const open = !!name;
    panels.forEach(p => p.classList.toggle('is-on', p.dataset.panel === name));
    tabs.forEach(b => b.setAttribute('aria-expanded', String(b.dataset.panel === name)));
    tray.classList.toggle('is-open', open);
    tray.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('tray-open', open);
    paused = open && !phone();
    if (open) { history.replaceState(null, '', '#' + name); tray.querySelector('.tray-inner').scrollTop = 0; }
    else history.replaceState(null, '', location.pathname + location.search);
  }
  tabs.forEach(b => b.addEventListener('click', () => openPanel(b.getAttribute('aria-expanded') === 'true' ? null : b.dataset.panel)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') openPanel(null); });
  if (brand) brand.addEventListener('click', e => { e.preventDefault(); openPanel(null); });

  const serviceRows = [...document.querySelectorAll('#service-rows .row')];
  serviceRows.forEach(r => {
    const p = r.querySelector('.row-text'); const s = document.createElement('span'); p.textContent = ''; p.appendChild(s);
    r.querySelector('.row-btn').addEventListener('click', () => setRow(r.dataset.id, !r.classList.contains('is-open')));
    r.addEventListener('mouseenter', () => lit(r.dataset.id, true));
    r.addEventListener('mouseleave', () => lit(r.dataset.id, false));
  });
  function setRow(id, open) {
    serviceRows.forEach(r => {
      const on = r.dataset.id === id && open;
      r.classList.toggle('is-open', on); r.classList.toggle('is-current', on);
      r.querySelector('.row-btn').setAttribute('aria-expanded', String(on));
    });
  }
  const clientRows = [...document.querySelectorAll('#client-rows .sleeve')];
  clientRows.forEach(r => {
    r.addEventListener('mouseenter', () => lit(r.dataset.id, true));
    r.addEventListener('mouseleave', () => lit(r.dataset.id, false));
    r.addEventListener('click', () => clientRows.forEach(c => c.classList.toggle('is-current', c === r)));
  });
  function openFor(w) {
    if (w.kind === 'service') { openPanel('services'); setRow(w.id, true); }
    else if (w.kind === 'client') { openPanel('clients'); clientRows.forEach(c => c.classList.toggle('is-current', c.dataset.id === w.id)); }
    else if (w.kind === 'about') { openPanel('about'); }
  }

  /* ---------- the playlist. Spotify's player is fetched only when the visitor asks to listen: until then the page
     calls no one. It takes the place of "now playing" in the console; where the console has no room for it
     (tablet, phone) it stands just above. ---------- */
  const PLAYLIST = { id: '4hIlTLbfmwyYpECdjMjsuy', name: 'Tesh : All In !!' };
  const player = document.getElementById('player');
  const npPlay = document.getElementById('np-play'), npPlayM = document.getElementById('np-play-m'), npDisc = document.getElementById('np-disc');
  let controller = null, asked = false, playing = false, track = null, trackUri = '', want = false, guard = 0;
  const known = {};
  function showTrack(uri) {
    track = known[uri];
    document.body.style.setProperty('--art', track.art ? 'url("' + track.art + '")' : 'none');
    document.body.classList.toggle('has-art', !!track.art);
    setNowPlaying();
  }
  // the name and the cover of what is playing, asked of Spotify's public oEmbed (it answers any site and needs no key)
  function nameOf(uri) {
    if (!uri || uri === trackUri) return; trackUri = uri;
    if (known[uri]) { showTrack(uri); return; }
    fetch('https://open.spotify.com/oembed?url=' + encodeURIComponent(uri)).then(r => (r.ok ? r.json() : null)).then(d => {
      if (!d || !d.title) return;
      known[uri] = {
        title: d.title,
        art: /^https:\/\/[\w.\-\/]+$/.test(d.thumbnail_url || '') ? d.thumbnail_url : '',
      };
      if (uri === trackUri) showTrack(uri);
    }).catch(() => {});
  }
  // Spotify's own player comes into view only when the sound would not start from our button
  function reveal(on) { document.body.classList.toggle('needs-spotify', on); player.inert = !on; }
  function watch() { clearTimeout(guard); guard = setTimeout(() => { if (want && !playing) reveal(true); }, 6000); }
  function paintPlaying(on) {
    if (on === playing) return; playing = on;
    document.body.classList.toggle('is-playing', on);
    [npDisc, npPlayM].forEach(b => b.setAttribute('aria-pressed', String(on)));
    if (on) reveal(false);
    setNowPlaying();
  }
  // without Spotify's script the plain player still works; the visitor presses play inside it
  function plainEmbed() {
    const f = document.createElement('iframe');
    f.src = 'https://open.spotify.com/embed/playlist/' + PLAYLIST.id; f.title = PLAYLIST.name;
    f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    player.textContent = ''; player.appendChild(f); reveal(true);
  }
  function listen() {
    want = !playing; watch();
    if (controller) { controller.togglePlay(); return; }
    if (asked) return; asked = true;
    document.body.classList.add('is-listening'); player.inert = true;
    window.onSpotifyIframeApiReady = api => {
      api.createController(document.getElementById('player-embed'), { uri: 'spotify:playlist:' + PLAYLIST.id, width: '100%', height: 80 }, c => {
        controller = c;
        c.addListener('playback_update', e => { paintPlaying(!e.data.isPaused); nameOf(e.data.playingURI); });
        c.addListener('ready', () => c.play());
      });
    };
    const s = document.createElement('script');
    s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true; s.onerror = plainEmbed;
    document.head.appendChild(s);
  }
  [npPlay, npPlayM, npDisc].forEach(b => b.addEventListener('click', listen));

  /* ---------- boot ---------- */
  build(); render(); applyLang();
  if (!reduce) requestAnimationFrame(tick);
  const hash = location.hash.replace('#', '');
  if (['services', 'clients', 'about', 'contact'].includes(hash)) openPanel(hash);
  let rw; window.addEventListener('resize', () => { clearTimeout(rw); rw = setTimeout(() => { build(); render(); }, 150); });
})();
