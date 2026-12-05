/* Tabi · app del viaje a Japón. Sin dependencias de build: solo abre index.html. */
(function () {
  'use strict';
  const VERS = { original: window.TRIP, nuevo: window.TRIP_NUEVO || window.TRIP };
  const VER = VERS[localStorage.getItem('tabi-version')] ? localStorage.getItem('tabi-version') : 'original';
  const T = VERS[VER];
  const app = document.getElementById('app');
  const DOW = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const MON = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  let maps = [];

  // ---------- utilidades ----------
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const yen = (n) => n == null ? '—' : '¥' + Math.round(n).toLocaleString('es-ES');
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = (dt) => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  const fmt = (s) => { const d = parse(s); return DOW[d.getDay()] + ' ' + d.getDate() + ' ' + MON[d.getMonth()]; };
  const area = (k) => T.areas[k] || T.areas.travel;
  const dayIndex = (date) => T.days.findIndex((d) => d.date === date);

  // ---------- guardado local ----------
  const KEY = VER === 'original' ? 'tabi-v1' : 'tabi-v1-' + VER;
  const store = Object.assign({ res: {}, pack: {}, notes: {}, spent: {}, rate: 170 }, JSON.parse(localStorage.getItem(KEY) || '{}'));
  const save = () => localStorage.setItem(KEY, JSON.stringify(store));

  // ---------- fotos (Wikipedia) ----------
  const PKEY = 'tabi-photos-v2';
  const photoCache = JSON.parse(localStorage.getItem(PKEY) || '{}');
  async function wikiSummary(lang, title) {
    const url = 'https://' + lang + '.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title.replace(/ /g, '_'));
    const r = await fetch(url);
    if (!r.ok) return null;
    const j = await r.json();
    if (!j.thumbnail) return null;
    return { src: j.thumbnail.source, page: j.content_urls && j.content_urls.desktop ? j.content_urls.desktop.page : '' };
  }
  async function loadPhoto(el) {
    const wiki = el.dataset.wiki, jp = el.dataset.wikija || el.dataset.jp;
    const key = wiki + '|' + jp;
    if (!key) return;
    let p = photoCache[key];
    if (p === undefined) {
      try {
        p = (wiki && await wikiSummary('en', wiki)) || (jp && await wikiSummary('ja', jp)) || null;
      } catch (e) { p = null; }
      photoCache[key] = p;
      try { localStorage.setItem(PKEY, JSON.stringify(photoCache)); } catch (e) { /* lleno */ }
    }
    if (!p) return;
    el.innerHTML = '<img loading="lazy" alt="' + esc(el.dataset.alt) + '" src="' + esc(p.src) + '">' +
      (p.page ? '<a class="cred" href="' + esc(p.page) + '" target="_blank" rel="noopener">Wikipedia</a>' : '');
  }
  const photo = (o) => o.wiki || o.jp || o.wikiJa
    ? '<div class="photo" data-wiki="' + esc(o.wiki || '') + '" data-jp="' + esc(o.jp || '') + '" data-wikija="' + esc(o.wikiJa || '') + '" data-alt="' + esc(o.name) + '">sin foto</div>'
    : '<div class="photo">sin foto</div>';

  // ---------- Google Maps ----------
  const gmap = (p) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.lat + ',' + p.lng);
  const gmapRoute = (pts) => {
    if (pts.length < 2) return pts.length ? gmap(pts[0]) : '';
    const c = (p) => p.lat + ',' + p.lng;
    const mid = pts.slice(1, -1).map(c).join('|');
    return 'https://www.google.com/maps/dir/?api=1&origin=' + c(pts[0]) + '&destination=' + c(pts[pts.length - 1]) + (mid ? '&waypoints=' + encodeURIComponent(mid) : '') + '&travelmode=transit';
  };
  const GICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"></path><circle cx="12" cy="10" r="2.5"></circle></svg>';
  const gLink = (p) => p.lat ? '<a class="glink" href="' + gmap(p) + '" target="_blank" rel="noopener">' + GICON + 'Google Maps</a>' : '';

  // ---------- mapas ----------
  function makeMap(id, pts, opts) {
    if (!window.L) { document.getElementById(id).innerHTML = '<p class="muted" style="padding:12px">Mapa no disponible (sin conexión).</p>'; return null; }
    const m = L.map(id, { scrollWheelZoom: false });
    // Fondos de mapa que funcionan también abriendo index.html con doble clic (sin servidor).
    // Si uno falla, se cambia solo al siguiente.
    const osm = ['https://tile.openstreetmap.org/{z}/{x}/{y}.png', '© OpenStreetMap', {}];
    const esri = ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', '© Esri · OpenStreetMap', {}];
    // OpenStreetMap bloquea páginas abiertas con doble clic (file://): ahí se usa Esri.
    const tiles = location.protocol === 'file:' ? [esri, osm] : [osm, esri];
    let ti = 0, errs = 0, layer = null;
    const useTiles = () => {
      if (layer) m.removeLayer(layer);
      const t = tiles[ti];
      layer = L.tileLayer(t[0], Object.assign({ maxZoom: 18, attribution: t[1] }, t[2])).addTo(m);
      layer.on('tileerror', () => { if (++errs > 4 && ti < tiles.length - 1) { ti++; errs = 0; useTiles(); } });
    };
    useTiles();
    const ll = [];
    pts.forEach((p, i) => {
      const color = area(p.area).color;
      const icon = L.divIcon({ className: '', html: '<div style="background:' + color + ';color:#fff;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:700 12px Inter;border:2px solid #fff;box-shadow:0 1px 3px rgba(0,0,0,.4)">' + (opts && opts.numbers ? i + 1 : '') + '</div>', iconSize: [26, 26], iconAnchor: [13, 13] });
      L.marker([p.lat, p.lng], { icon }).addTo(m).bindPopup('<b>' + esc(p.name) + '</b><br>' + esc(p.jp || '') + (p.note ? '<br><small>' + esc(p.note) + '</small>' : '') + '<br><a href="' + gmap(p) + '" target="_blank" rel="noopener">Abrir en Google Maps</a>');
      ll.push([p.lat, p.lng]);
    });
    if (opts && opts.line && ll.length > 1) L.polyline(ll, { color: '#1C1B19', weight: 3, dashArray: '6 6' }).addTo(m);
    if (ll.length === 1) m.setView(ll[0], 13); else if (ll.length) m.fitBounds(ll, { padding: [30, 30] }); else m.setView([33.5, 131], 5);
    maps.push(m);
    return m;
  }

  // ---------- vistas ----------
  function viewResumen() {
    const now = new Date();
    const dep = new Date(T.departure);
    const left = Math.max(0, Math.ceil((dep - now) / 86400000));
    const pending = T.reservations.filter((r, i) => (store.res[i] || r.status) !== 'hecho');
    const budget = T.budget.reduce((a, b) => a + b.planned, 0);
    const nDays = T.days.length;

    // calendario mayo 2027 (lunes primero)
    const start = new Date(2027, 3, 26);
    const hol = { '2027-04-29': 'Día de Shōwa', '2027-05-03': 'Constitución', '2027-05-04': 'Día verde', '2027-05-05': 'Día del niño' };
    let cells = '';
    for (let i = 0; i < 42; i++) {
      const dt = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const k = iso(dt);
      const d = T.days.find((x) => x.date === k);
      const gw = k >= '2027-04-29' && k <= '2027-05-05';
      const cls = 'day' + (dt.getMonth() !== 4 ? ' out' : '') + (gw && !d ? ' gw' : '');
      const inner = '<span class="n">' + dt.getDate() + '</span><span class="t">' + esc(d ? d.title : (hol[k] || '')) + '</span>';
      cells += d
        ? '<a class="' + cls + '" style="background:' + area(d.area).tint + '" href="#/dia/' + k + '" aria-label="' + esc(fmt(k) + ': ' + d.title) + '">' + inner + '</a>'
        : '<div class="' + cls + '">' + inner + '</div>';
    }

    return `
    <section class="hero">
      <div style="flex:999 1 460px;display:flex;flex-direction:column;justify-content:center;gap:8px">
        <div class="lbl">Nuestro viaje</div>
        <h1>${esc(T.title)}</h1>
        <div style="font-size:18px;color:var(--ink2)">${fmt(T.start)} – ${fmt(T.end)} · ${esc(T.subtitle)}</div>
      </div>
      <div class="stats">
        <div class="card stat"><div class="lbl">Faltan</div><b>${left}</b><span class="muted">días</span></div>
        <div class="card stat"><div class="lbl">Duración</div><b>${nDays}</b><span class="muted">días</span></div>
        <div class="card stat"><div class="lbl">Presupuesto</div><b>${yen(budget / 1000)}k</b><span class="muted">para dos</span></div>
        <div class="card stat"><div class="lbl">Por reservar</div><b style="color:var(--accent)">${pending.length}</b><span class="muted">pendientes</span></div>
      </div>
    </section>
    <section class="card" style="margin-top:20px">
      <div class="lbl">Ruta · noches por base</div>
      <div class="route">${T.bases.map((b) => `<div style="flex:${b.nights} 1 110px;background:${area(b.area).tint}"><b>${esc(b.label)}</b><div style="font-size:13px;color:var(--ink2)">${esc(b.dates)} · ${b.nights} ${b.nights === 1 ? 'noche' : 'noches'}</div></div>`).join('')}</div>
    </section>
    <section class="row" style="margin-top:20px">
      <div class="card grow">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;align-items:center">
          <h2 style="font-size:22px">Mayo 2027</h2>
          <span class="muted" style="font-size:12px">Rayado = Golden Week (mucha gente) · toca un día para abrirlo</span>
        </div>
        <div class="cal-scroll">
          <div class="cal-head"><div>Lun</div><div>Mar</div><div>Mié</div><div>Jue</div><div>Vie</div><div>Sáb</div><div>Dom</div></div>
          <div class="cal">${cells}</div>
        </div>
      </div>
      <aside class="side">
        <div class="card">
          <div class="lbl">Pendiente de reservar</div>
          <ul class="list">${pending.slice(0, 7).map((r) => `<li><span>${esc(r.name)}</span></li>`).join('') || '<li>¡Todo reservado!</li>'}</ul>
          <a class="btn ghost" style="margin-top:14px" href="#/esenciales">Ver reservas</a>
        </div>
        <div class="card">
          <div class="lbl">Temporada</div>
          <p style="font-size:14px;margin:10px 0 0">La Golden Week (29 abr – 5 may) termina 11 días antes de llegar: precios y trenes normales. En Okinawa es época de lluvias (chubascos, no siempre todo el día): por eso los días de Okinawa tienen plan B.</p>
        </div>
      </aside>
    </section>`;
  }

  function viewDia(date) {
    let i = dayIndex(date);
    if (i < 0) {
      const today = iso(new Date());
      i = dayIndex(today);
      if (i < 0) i = 2;
    }
    const d = T.days[i];
    const a = area(d.area);
    const stops = d.items.filter((x) => x.type === 'stop' && x.lat);
    let n = 0;
    const items = d.items.map((it) => {
      if (it.type === 'leg') {
        return `<li><div class="time muted">${esc(it.time)}</div><div class="leg"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2F4B7C" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="3" width="14" height="14" rx="3"></rect><path d="M5 11h14M9 21l-2-4M15 21l2-4"></path></svg><span>${esc(it.text)}</span></div></li>`;
      }
      const num = it.lat ? ++n : '';
      const st = it.status === 'reservar' ? '<span class="pill todo">Reservar</span>' : '';
      return `<li><div class="time">${esc(it.time)}</div><div class="stop">${photo(it)}<div class="info">
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline">
          <div class="name">${num ? num + '. ' : ''}${esc(it.name)} <span class="jp">${esc(it.jp || '')}</span></div>${st}
        </div>
        <div class="note">${esc(it.note || '')}</div>${gLink(it)}</div></div></li>`;
    }).join('');

    const prev = T.days[i - 1], next = T.days[i + 1];
    return `
    <div class="row">
      <nav class="card days" aria-label="Días">${T.days.map((x) => `<a href="#/dia/${x.date}" class="${x.date === d.date ? 'on' : ''}"><span class="dot" style="background:${area(x.area).color}"></span><span class="d">${fmt(x.date).replace(/ [a-z]+$/, '')}</span><span class="p">${esc(x.title)}</span></a>`).join('')}</nav>
      <section style="flex:999 1 520px;min-width:0;display:flex;flex-direction:column;gap:16px">
        <div>
          <div class="lbl" style="color:${a.color}">Día ${i + 1} de ${T.days.length} · ${esc(a.name)}</div>
          <h1 style="font-size:38px;margin-top:6px">${fmt(d.date)} · ${esc(d.title)}</h1>
          <div class="muted" style="margin-top:6px">Noche: ${esc(d.hotel)}</div>
        </div>
        <ol class="card timeline">${items}</ol>
        <div class="pager">
          ${prev ? `<a class="btn ghost" href="#/dia/${prev.date}">← ${fmt(prev.date)}</a>` : '<span></span>'}
          ${next ? `<a class="btn ghost" href="#/dia/${next.date}">${fmt(next.date)} →</a>` : '<span></span>'}
        </div>
      </section>
      <aside class="side">
        ${stops.length ? '<div id="daymap" class="map"></div><a class="btn" href="' + gmapRoute(stops) + '" target="_blank" rel="noopener">' + GICON + 'Ruta del día en Google Maps</a>' : ''}
        ${d.weather ? `<div class="card"><div class="lbl">Clima típico</div><div style="font-size:26px;font-weight:700;margin-top:8px">${d.weather[0]}° / ${d.weather[1]}°</div><div class="muted" style="font-size:13px">Media de finales de mayo. Mira el pronóstico real 10 días antes.</div></div>` : ''}
        ${d.rain ? `<div class="card"><div class="lbl">Si llueve</div><p style="font-size:14px;margin:8px 0 0">${esc(d.rain)}</p></div>` : ''}
        <div class="card"><label class="lbl" for="notes">Notas del día</label><textarea id="notes" style="margin-top:8px" placeholder="Ideas, restaurantes, recordatorios…">${esc(store.notes[d.date] || '')}</textarea><div class="muted" style="font-size:12px">Se guarda en este navegador.</div></div>
      </aside>
    </div>`;
  }

  function viewTransporte() {
    const jrSum = T.legs.filter((l) => l.jr).reduce((a, l) => a + (l.fare || 0), 0);
    const diff = jrSum - T.jrPass14;
    return `
    <h1 style="font-size:38px">Transporte</h1>
    <p class="lead">Todos los trayectos del viaje. Las tarifas son aproximadas para una persona y sirven para comparar.</p>
    <div class="row">
      <section class="card grow">
        <h2 style="font-size:22px;margin-bottom:8px">Trayectos</h2>
        <div class="tbl-wrap"><table>
          <thead><tr><th>Fecha</th><th>Trayecto</th><th>Cómo</th><th class="num">Tarifa aprox.</th><th>JR Pass</th></tr></thead>
          <tbody>${T.legs.map((l) => `<tr><td style="white-space:nowrap;font-weight:600">${esc(l.date)}</td><td>${esc(l.from)}${l.to ? ' → ' + esc(l.to) : ''}</td><td>${esc(l.how)}${l.status === 'reservar' ? ' <span class="pill todo">Reservar</span>' : ''}</td><td class="num">${yen(l.fare)}</td><td style="color:${l.jr ? 'var(--ok-fg)' : 'var(--mute)'};font-weight:600">${l.jr ? '✓ cubierto' : '—'}</td></tr>`).join('')}</tbody>
        </table></div>
      </section>
      <aside class="side">
        <div class="card calc">
          <div class="lbl">¿Vale la pena el JR Pass?</div>
          <div class="kv" style="border-color:#3D3A34"><span>Trayectos JR, billetes sueltos</span><b>${yen(jrSum)}</b></div>
          <div class="kv" style="border-color:#3D3A34"><span>JR Pass 14 días</span><b>${yen(T.jrPass14)}</b></div>
          <div class="verdict" style="background:${diff > 0 ? '#CDEBE4' : '#FCE6D2'}">${diff > 0 ? 'Sí: ahorra ' + yen(diff) : 'No: billetes sueltos son ' + yen(-diff) + ' más baratos'}</div>
          <p style="font-size:12px;color:#D6D2C8;margin:10px 0 0">Con tantos vuelos internos, el pase nacional no compensa. Comprar shinkansen online (smartEX / JR West / JR Kyushu).</p>
        </div>
        <div class="card"><div class="lbl">Tarjeta IC (Suica)</div><p style="font-size:14px;margin:8px 0 0">En iPhone: añadir Suica a Wallet y recargar con tarjeta. Sirve en metros, trenes locales, konbini y muchos buses. Llevar siempre monedas para tranvías, ferries y buses locales que no la acepten.</p></div>
      </aside>
    </div>
    <div class="grid" style="margin-top:20px">
      <div class="card"><div class="lbl">Vuelos internacionales</div><p style="font-size:14px;margin:8px 0 0"><b>Finnair</b> Hamburgo → Helsinki → Nagoya. El vuelo HEL–NGO sale a las 00:45 y llega a las 19:35. Es de temporada, unos 4 por semana: comprobar que opere el 16 y el 31 de mayo.</p></div>
      <div class="card"><div class="lbl">Envío de maletas</div><p style="font-size:14px;margin:8px 0 0">Enviar las maletas grandes el 18 de mayo desde el hotel de Kurashiki al hotel de Fukuoka (takkyūbin, ~¥2.500 por maleta) y hacer Naoshima/Teshima solo con mochila.</p></div>
      <div class="card"><div class="lbl">Okinawa sin coche</div><p style="font-size:14px;margin:8px 0 0">En Naha: Yui Rail (monorraíl, acepta Suica) y taxis, que son baratos. Para el norte: tour en bus de un día (Churaumi, Kouri, Manzamo). Para los resorts de Onna: Airport Limousine Bus, que para en la puerta de los hoteles. Alternativa al tour: autobús Yanbaru Express hasta Motobu.</p></div>
    </div>`;
  }

  function allPlaces() {
    const seen = new Set(), out = [];
    T.days.forEach((d) => d.items.forEach((it) => {
      if (it.type !== 'stop' || !it.lat || it.cat === 'hotel' || it.cat === 'transporte' || seen.has(it.name)) return;
      seen.add(it.name);
      out.push(Object.assign({ area: d.area, date: d.date }, it));
    }));
    T.extraPlaces.forEach((p) => out.push(Object.assign({ date: null }, p)));
    return out;
  }
  const filt = { area: 'todas', cat: 'todas' };
  const CATS = { todas: 'Todas', visitas: 'Visitas', compras: 'Compras', comida: 'Comida', naturaleza: 'Playa y naturaleza' };
  function viewLugares() {
    const ps = allPlaces().filter((p) => (filt.area === 'todas' || p.area === filt.area) && (filt.cat === 'todas' || p.cat === filt.cat));
    const areas = ['todas', 'setouchi', 'fukuoka', 'nagasaki', 'okinawa', 'nagoya'];
    return `
    <h1 style="font-size:38px">Lugares y mapa</h1>
    <p class="lead">Todo lo que queremos ver, comer o comprar. El nombre en japonés sirve para enseñárselo a un taxista.</p>
    <div id="bigmap" class="map big"></div>
    <div class="chips" role="group" aria-label="Zona">${areas.map((k) => `<button class="chip ${filt.area === k ? 'on' : ''}" data-area="${k}">${k === 'todas' ? 'Todas las zonas' : esc(area(k).name)}</button>`).join('')}</div>
    <div class="chips" role="group" aria-label="Tipo" style="margin-top:0">${Object.keys(CATS).map((k) => `<button class="chip ${filt.cat === k ? 'on' : ''}" data-cat="${k}">${CATS[k]}</button>`).join('')}</div>
    <div class="cards">${ps.map((p) => `<article class="card place">${photo(p)}<div class="body">
      <span style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--ink2)"><span class="dot" style="background:${area(p.area).color}"></span>${esc(area(p.area).name)} · ${esc(CATS[p.cat] || p.cat)}</span>
      <div style="font-weight:700;font-size:16px">${esc(p.name)}</div>
      <div style="font-size:15px;color:var(--ink2)">${esc(p.jp || '')}</div>
      <div style="font-size:13px;color:var(--mute)">${esc(p.note || '')}</div>
      ${gLink(p)}
      ${p.date ? `<a href="#/dia/${p.date}" style="font-size:13px;margin-top:4px">${fmt(p.date)}</a>` : '<span class="pill wait" style="align-self:flex-start;margin-top:4px">Sin día asignado</span>'}
    </div></article>`).join('') || '<p class="muted">Nada con esos filtros.</p>'}</div>`;
  }

  const STATUS = ['pendiente', 'esperando', 'hecho'];
  const STCLASS = { pendiente: 'todo', esperando: 'wait', hecho: 'ok' };
  function viewEsenciales() {
    const rate = Number(store.rate) || 170;
    const planned = T.budget.reduce((a, b) => a + b.planned, 0);
    const spentOf = (b, i) => store.spent[i] != null ? (Number(store.spent[i]) || 0) : (b.spent || 0);
    const spent = T.budget.reduce((a, b, i) => a + spentOf(b, i), 0);
    return `
    <h1 style="font-size:38px">Esenciales</h1>
    <p class="lead">Dinero, reservas, maleta, frases y clima. Lo que marques aquí se guarda en este navegador.</p>
    <div class="grid">
      <section class="card money">
        <div class="lbl">Presupuesto (para dos)</div>
        <div style="display:flex;align-items:baseline;gap:10px;margin:8px 0 6px;flex-wrap:wrap"><b style="font-size:28px">${yen(spent)}</b><span class="muted">de ${yen(planned)} · ≈ €${Math.round(spent / rate).toLocaleString('es-ES')} / €${Math.round(planned / rate).toLocaleString('es-ES')}</span></div>
        <label style="font-size:13px" class="muted">1 € = <input type="number" id="rate" value="${rate}" min="1" step="1" aria-label="Yenes por euro"> ¥ (edítalo)</label>
        <div style="margin-top:12px">${T.budget.map((b, i) => { const s = spentOf(b, i); const pct = Math.min(100, Math.round(s / b.planned * 100)); return `
          <div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:14px"><span>${esc(b.name)}</span><span><input type="number" min="0" step="1000" data-spent="${i}" value="${s || ''}" placeholder="0" aria-label="Gastado en ${esc(b.name)}"> / ${yen(b.planned)}</span></div>
          <div class="bar"><span class="${s > b.planned ? 'over' : ''}" style="width:${pct}%"></span></div></div>`; }).join('')}</div>
      </section>
      <section class="card">
        <div class="lbl">Reservas · toca el estado para cambiarlo</div>
        ${T.reservations.map((r, i) => { const s = store.res[i] || r.status; return `<div class="kv"><div><div style="font-weight:600">${esc(r.name)}</div><div class="muted" style="font-size:12px">${esc(r.when)}</div></div><button class="pill ${STCLASS[s]}" data-res="${i}" style="align-self:center">${s}</button></div>`; }).join('')}
      </section>
      <section class="card">
        <div class="lbl">Maleta</div>
        <div style="margin-top:8px">${T.packing.map((p, i) => `<label class="chk ${store.pack[i] ? 'done' : ''}"><input type="checkbox" data-pack="${i}" ${store.pack[i] ? 'checked' : ''}><span>${esc(p)}</span></label>`).join('')}</div>
        <div class="muted" style="font-size:13px;margin-top:6px">${T.packing.filter((p, i) => store.pack[i]).length} de ${T.packing.length} listos</div>
      </section>
      <section class="card">
        <div class="lbl">Frases útiles</div>
        ${T.phrases.map((f) => `<div class="kv" style="flex-wrap:wrap"><div><b>${esc(f[0])}</b><div class="muted" style="font-size:13px">${esc(f[1])}</div></div><div style="font-size:17px;align-self:center">${esc(f[2])}</div></div>`).join('')}
      </section>
      <section class="card">
        <div class="lbl">Clima típico a finales de mayo</div>
        ${T.weather.map((w) => `<div class="kv"><div><b>${esc(w[0])}</b><div class="muted" style="font-size:13px">${esc(w[2])}</div></div><span style="white-space:nowrap">${esc(w[1])}</span></div>`).join('')}
      </section>
      <section class="card">
        <div class="lbl">Antes de volar</div>
        <ul style="font-size:14px;line-height:1.7;margin:8px 0 0;padding-left:18px">
          <li>Rellenar Visit Japan Web (QR de inmigración y aduana)</li>
          <li>Seguro de viaje</li><li>eSIM o pocket wifi</li>
          <li>Pasaporte encima para compras libres de impuestos</li>
          <li>Direcciones de hoteles en japonés (para taxis)</li>
          <li>Copias offline de billetes y reservas</li>
        </ul>
      </section>
      <section class="card">
        <div class="lbl">Emergencias</div>
        ${T.emergency.map((e) => `<div class="kv"><span>${esc(e[0])}</span><b style="white-space:nowrap">${esc(e[1])}</b></div>`).join('')}
      </section>
    </div>`;
  }

  // ---------- router ----------
  function render() {
    maps.forEach((m) => m.remove()); maps = [];
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const view = parts[0] || 'resumen';
    document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('on', a.dataset.view === view));
    if (view === 'dia') {
      app.innerHTML = viewDia(parts[1]);
      const i = Math.max(0, dayIndex(parts[1]) >= 0 ? dayIndex(parts[1]) : (dayIndex(iso(new Date())) >= 0 ? dayIndex(iso(new Date())) : 2));
      const d = T.days[i];
      const pts = d.items.filter((x) => x.type === 'stop' && x.lat).map((x) => Object.assign({ area: d.area }, x));
      if (pts.length) makeMap('daymap', pts, { numbers: true, line: true });
      const ta = document.getElementById('notes');
      ta.addEventListener('input', () => { store.notes[d.date] = ta.value; save(); });
    } else if (view === 'transporte') {
      app.innerHTML = viewTransporte();
    } else if (view === 'lugares') {
      app.innerHTML = viewLugares();
      const ps = allPlaces().filter((p) => (filt.area === 'todas' || p.area === filt.area) && (filt.cat === 'todas' || p.cat === filt.cat));
      makeMap('bigmap', ps, {});
      app.querySelectorAll('[data-area]').forEach((b) => b.addEventListener('click', () => { filt.area = b.dataset.area; render(); }));
      app.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => { filt.cat = b.dataset.cat; render(); }));
    } else if (view === 'esenciales') {
      app.innerHTML = viewEsenciales();
      app.querySelectorAll('[data-res]').forEach((b) => b.addEventListener('click', () => {
        const i = b.dataset.res, cur = store.res[i] || T.reservations[i].status;
        store.res[i] = STATUS[(STATUS.indexOf(cur) + 1) % STATUS.length]; save(); render();
      }));
      app.querySelectorAll('[data-pack]').forEach((c) => c.addEventListener('change', () => { store.pack[c.dataset.pack] = c.checked; save(); render(); }));
      app.querySelectorAll('[data-spent]').forEach((inp) => inp.addEventListener('change', () => { store.spent[inp.dataset.spent] = Number(inp.value) || 0; save(); render(); }));
      document.getElementById('rate').addEventListener('change', (e) => { store.rate = Number(e.target.value) || 170; save(); render(); });
    } else {
      app.innerHTML = viewResumen();
    }
    app.querySelectorAll('.photo[data-wiki], .photo[data-jp]').forEach(loadPhoto);
    if (!render.first) app.focus({ preventScroll: true });
    render.first = false;
    window.scrollTo(0, 0);
  }
  // ---------- selector de versión ----------
  (function () {
    const box = document.createElement('div');
    box.className = 'vtoggle'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Versión del itinerario');
    box.innerHTML = '<span class="lbl">Versión</span>' + [['original', 'Original'], ['nuevo', 'Nuevo orden']]
      .map(([k, t]) => `<button type="button" data-ver="${k}" aria-pressed="${k === VER}" class="${k === VER ? 'on' : ''}">${t}</button>`).join('');
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ver]');
      if (!b || b.dataset.ver === VER) return;
      localStorage.setItem('tabi-version', b.dataset.ver);
      location.reload();
    });
    document.querySelector('.top').appendChild(box);
  })();
  render.first = true;
  window.addEventListener('hashchange', render);
  render();
})();
