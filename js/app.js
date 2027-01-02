(() => {
'use strict';
spracheAnwenden();
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const main = $('#inhalt');
const ruhig = matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- Speicher: alles bleibt im Browser ---------- */
const LEER = { fertig: {}, notizen: {}, falsch: [], faelle: [], plan: {}, minuten: 0, sitzungen: 0, runde: 1, licht: null, ton: true, vorlesen: true, grund: 'Stille', routine: {}, training: {}, laut: .67, grundAus: false, de: false, sprache: 'de' };
let z = { ...LEER };
try { z = { ...LEER, ...JSON.parse(localStorage.getItem('buddhismus-kurs') || '{}') }; } catch (e) { /* privater Modus */ }
const sichern = () => { try { localStorage.setItem('buddhismus-kurs', JSON.stringify(z)); return true; } catch (e) { return false; } };

/* ---------- Zeichen ---------- */
const I = (d, x = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`;
const IC = {
  links: I('<path d="M15 5l-7 7 7 7"/>'), rechts: I('<path d="M9 5l7 7-7 7"/>'), zu: I('<path d="M6 6l12 12M18 6L6 18"/>'),
  ton: I('<path d="M5 11c0 5 3 8 7 8s7-3 7-8zM3 11h18M12 3v4"/>'), stumm: I('<path d="M5 11c0 5 3 8 7 8s7-3 7-8zM3 11h18M4 3l16 18"/>'), stimme: I('<path d="M4 5h16v11H11l-4 4v-4H4zM8 10.500h8"/>'),
  sonne: I('<circle cx="12" cy="12" r="4.500"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M5 19l1.700-1.700M17.300 6.700L19 5"/>'),
  mond: I('<path d="M19 14.500A8 8 0 019.500 5 8 8 0 1019 14.500z"/>'), haken: I('<circle cx="12" cy="12" r="10"/><path d="M7.500 12.500l3 3 6-7"/>'), kreis: I('<circle cx="12" cy="12" r="10"/>')
};
const BLATT = 'M0,0C-9,-5 -12,3 -8,10C-5,15 -1,18 0,27C1,18 5,15 8,10C12,3 9,-5 0,0Z';
const rad = (c = 'currentColor') => `<svg viewBox="-60 -60 120 120" aria-hidden="true">${ART.spokes(0, 0, 50, c, 5)}</svg>`;
const lotus = () => `<svg viewBox="-92 -100 184 122" aria-hidden="true">${ART.lotus()}</svg>`;
const mini = lektion => `<span class="mini">${ART.scene(lektion.art).replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true"')}</span>`;

function mandala(neu = -1, verlinkt = true) {
  const n = KURS.length;
  let s = `<svg class="mandala" viewBox="-205 -205 410 410" ${verlinkt ? tr('role="group" aria-label="Mandala des Kurses"') : 'aria-hidden="true"'}><circle r="200" fill="none" stroke="currentColor" opacity=".22" stroke-width="1.500"/><circle r="193" fill="none" stroke="currentColor" opacity=".22" stroke-width="5" stroke-dasharray="1 9.100" stroke-linecap="round"/>`;
  KURS.forEach((k, i) => {
    const f = !!z.fertig[k.id], a = i * 360 / n;
    const p = `<g transform="rotate(${a})" class="${i === neu ? 'neu' : ''}"><g class="bl" fill="${k.farbe}" fill-opacity="${f ? 1 : .09}" stroke="${f ? 'none' : 'currentColor'}" stroke-opacity=".5" stroke-width="2">
      <path d="M0,-72C-45,-112 -40,-156 0,-186C40,-156 45,-112 0,-72Z"/>${f ? `<path d="M0,-88C-24,-116 -22,-146 0,-168C22,-146 24,-116 0,-88Z" fill="#fff" fill-opacity="1" opacity=".24"/><circle cy="-128" r="7" fill="#ffd894"/>` : `<circle cy="-128" r="3" fill="currentColor" fill-opacity="1" stroke="none" opacity=".5"/>`}</g>
      <g transform="rotate(${180 / n})"><path class="bl" d="M0,-46C-20,-62 -17,-84 0,-98C17,-84 20,-62 0,-46Z" fill="${f ? '#e0872a' : 'transparent'}" stroke="${f ? 'none' : 'currentColor'}" stroke-opacity=".38" stroke-width="1.500"/></g></g>`;
    s += verlinkt ? `<a href="#/lektion/${i + 1}" data-i="${i}" aria-label="${tr`Lektion ${i + 1}: ${k.titel}${f ? tr(', abgeschlossen') : ''}`}">${p}</a>` : p;
  });
  return s + `<g class="kern">${ART.spokes(0, 0, 38, '#e0872a', 5)}</g></svg>`;
}

/* ---------- Klangschale ---------- */
let ac;
function klang(tief = false) {
  if (!z.ton) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    const t = ac.currentTime, g = tief ? 174 : 261;
    [[1, .32, 7], [2.71, .16, 4.5], [5.15, .07, 2.4], [1.006, .2, 6.5]].forEach(([m, v, d]) => {
      const o = ac.createOscillator(), e = ac.createGain(); o.frequency.value = g * m;
      e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + .012); e.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(e).connect(ac.destination); o.start(t); o.stop(t + d);
    });
  } catch (e) { /* ohne Ton geht es auch */ }
}
const summ = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { /* egal */ } };
let toastT;
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('an'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('an'), 2600); }
const mische = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- Aufnahmen: Stimme für Meditationen und Pali ---------- */
const spuren = new Map(), stimmeEl = new Audio(); stimmeEl.preload = 'auto';
const spurUrl = id => `audio/${id}.mp3?v=${ZEITEN.v}`;
const lade = id => { if (!spuren.has(id)) spuren.set(id, fetch(spurUrl(id)).then(r => { if (!r.ok) throw r; return r.blob(); }).then(b => URL.createObjectURL(b)).catch(e => { spuren.delete(id); throw e; })); return spuren.get(id); };
/* Einstellung „Audiosprache“: Chants gibt es im Original und als gesprochene deutsche Übersetzung (Endung -de) */
const inDe = id => ZEITEN[id + '-de'] ? id + '-de' : null, tonId = id => z.de && inDe(id) || id, beide = ids => ids.flatMap(id => inDe(id) ? [id, inDe(id)] : [id]);
let spielRaf = 0, spielNr = 0;
const halt = () => { spielNr++; cancelAnimationFrame(spielRaf); stimmeEl.pause(); stimmeEl.volume = 1; if (lang) { URL.revokeObjectURL(lang.url); lang = null; stimmeEl.dataset.id = ''; medien(null); } };
/* spielt [von, bis] einer Spur, meldet die Zeit und das Ende */
async function spiel(id, von, bis, { tempo = 1, zeit, ende } = {}) {
  halt(); const nr = spielNr; const u = await lade(id); if (nr !== spielNr) return;
  if (stimmeEl.dataset.id !== id) { stimmeEl.src = u; stimmeEl.dataset.id = id; }
  stimmeEl.playbackRate = tempo; stimmeEl.preservesPitch = true; stimmeEl.currentTime = von; await stimmeEl.play(); if (nr !== spielNr) return;
  const t = () => { if (nr !== spielNr) return; const c = stimmeEl.currentTime; zeit && zeit(c); if (c >= bis || stimmeEl.ended) { halt(); ende && ende(); return; } if (document.hidden) setTimeout(t, 200); else spielRaf = requestAnimationFrame(t); }; t();
}
async function alleSpeichern(k, ids) {
  k.disabled = true; let n = 0; const c = 'caches' in window ? await caches.open('buddhismus-audio') : null;
  for (const id of ids) { try { const u = spurUrl(id); if (c && !(await c.match(u))) { const a = await fetch(u); if (a.ok) await c.put(u, a); } n++; } catch (e) { break; } k.textContent = tr`${n} von ${ids.length} gespeichert`; }
  k.textContent = n === ids.length ? tr('Alle Aufnahmen sind offline verfügbar') : tr('Nicht alles geladen. Später noch einmal versuchen.'); if (n < ids.length) k.disabled = false;
}

/* ---------- Lange Spur: eine ganze Sitzung als eine einzige Tondatei ----------
   Ein gesperrtes Handy hält Zeitgeber an, eine laufende Tonspur nicht. Deshalb werden Stimme, Pausen und Gong
   vor dem Start zu einer MP3 zusammengesetzt. In den Pausen liegt ein kaum hörbares Raumrauschen: Chrome darf
   Seiten im Hintergrund einfrieren, sobald sie völlig still sind. */
let lang = null;
async function rahmen(id) {
  const b = new Uint8Array(await (await fetch(await lade(id))).arrayBuffer()), o = []; let rate = 0, proben = 0;
  let i = b[0] === 73 && b[1] === 68 ? 10 + (b[6] << 21 | b[7] << 14 | b[8] << 7 | b[9]) : 0;
  while (i + 4 <= b.length && b[i] === 255 && b[i + 1] >= 224) {
    const v1 = (b[i + 1] >> 3 & 3) === 3, k = b[i + 2] >> 4; rate = (v1 ? [44100, 48000, 32000] : [22050, 24000, 16000])[b[i + 2] >> 2 & 3]; proben = v1 ? 1152 : 576;
    const kbit = (v1 ? [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320] : [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160])[k], l = Math.floor(proben / 8 * kbit * 1000 / rate) + (b[i + 2] >> 1 & 1);
    if (o.length || !/Xing|Info/.test(String.fromCharCode(...b.subarray(i, i + 48)))) o.push(i); i += l;
  }
  if (!o.length) throw new Error('kein MP3'); o.push(i);
  return { n: o.length - 1, d: proben / rate, rate, teil: (x, y) => b.subarray(o[x], o[y]) };
}
function spurBau(still) {
  const T = []; let n = 0, k = 0;
  return {
    get t() { return n * still.d; },
    bis(t) { for (let r = Math.round(t / still.d) - n; r > 0;) { const m = Math.min(r, still.n - k); T.push(still.teil(k, k + m)); k = (k + m) % still.n; n += m; r -= m; } },
    dazu(q, von = 0, bis = q.n * q.d) { const x = Math.max(0, Math.floor(von / q.d)), y = Math.min(q.n, Math.ceil(bis / q.d) + 1); T.push(q.teil(x, y)); n += y - x; },
    url: () => URL.createObjectURL(new Blob(T, { type: 'audio/mpeg' }))
  };
}
/* o: { url, titel, art, von, tempo, takt(t), stand(laeuft), ende() } */
function spielLang(o) {
  halt(); lang = o; stimmeEl.src = o.url; stimmeEl.dataset.id = 'lang'; stimmeEl.playbackRate = o.tempo || 1; stimmeEl.preservesPitch = true; if (o.von) stimmeEl.currentTime = o.von; medien(o); return stimmeEl.play();
}
const langTakt = () => { cancelAnimationFrame(spielRaf); if (!lang || stimmeEl.paused) return; lang.takt(stimmeEl.currentTime); if (lang) spielRaf = requestAnimationFrame(langTakt); };
const langOrt = () => { const d = stimmeEl.duration; try { if (lang && isFinite(d)) navigator.mediaSession?.setPositionState?.({ duration: d, playbackRate: stimmeEl.playbackRate || 1, position: Math.min(d, stimmeEl.currentTime) }); } catch (e) { /* nicht überall */ } };
const langStand = () => { if (!lang || stimmeEl.ended) return; const an = !stimmeEl.paused; if ('mediaSession' in navigator) navigator.mediaSession.playbackState = an ? 'playing' : 'paused'; langOrt(); lang.stand(an); if (an) langTakt(); };
stimmeEl.addEventListener('play', langStand); stimmeEl.addEventListener('pause', langStand);
stimmeEl.addEventListener('timeupdate', () => { if (lang && document.hidden) lang.takt(stimmeEl.currentTime); });
['seeked', 'ratechange', 'durationchange'].forEach(e => stimmeEl.addEventListener(e, langOrt));
stimmeEl.addEventListener('seeked', () => lang && lang.takt(stimmeEl.currentTime));
stimmeEl.addEventListener('ended', () => { if (!lang) return; const o = lang; halt(); o.ende(); });
/* Anzeige und Tasten auf dem Sperrbildschirm */
function medien(o) {
  if (!('mediaSession' in navigator)) return; const s = navigator.mediaSession, zu = t => { stimmeEl.currentTime = Math.max(0, Math.min((stimmeEl.duration || 0) - .1, t)); };
  const H = { play: () => stimmeEl.play(), pause: () => stimmeEl.pause(), stop: () => stimmeEl.pause(), seekbackward: e => zu(stimmeEl.currentTime - (e.seekOffset || 15)), seekforward: e => zu(stimmeEl.currentTime + (e.seekOffset || 15)), seekto: e => zu(e.seekTime) };
  try { s.metadata = o ? new MediaMetadata({ title: o.titel, artist: o.art, album: tr('Buddhismus verstehen'), artwork: [192, 512].map(g => ({ src: new URL(`icons/icon-${g}.png`, document.baseURI).href, sizes: `${g}x${g}`, type: 'image/png' })) }) : null; if (!o) s.playbackState = 'none'; } catch (e) { /* ohne Anzeige */ }
  Object.entries(H).forEach(([k, f]) => { try { s.setActionHandler(k, o ? f : null); } catch (e) { /* unbekannte Taste */ } });
}
/* Aufnahmen früherer Fassungen wegräumen */
if ('caches' in window) caches.open('buddhismus-audio').then(async c => { for (const q of await c.keys()) if (new URL(q.url).searchParams.get('v') !== String(ZEITEN.v)) c.delete(q); }).catch(() => {});

/* ---------- Hintergrundgeräusche ----------
   Das Meer ist eine Aufnahmeschleife. Alles andere rechnet js/natur.js neu aus: ein Teppich als Schleife und darüber
   Szenen, die nacheinander gewürfelt werden. Beides sind normale Tonspuren und laufen deshalb auch bei gesperrtem Handy. */
const GERAEUSCH = {
  Stille: '<path d="M5 9v6h4l5 4V5L9 9zM17 9.500l4 5M21 9.500l-4 5"/>', Meeresrauschen: '<path d="M2 9c3-3 5-3 7 0s4 3 6.500 0 4.500-3 6.500 0M2 16c3-3 5-3 7 0s4 3 6.500 0 4.500-3 6.500 0"/>', Wind: '<path d="M3 9h11a3 3 0 10-3-3M3 13h15a3 3 0 11-3 3M3 17h7"/>', Regen: '<path d="M7 13a4 4 0 010-8 5 5 0 019.500 1A3.500 3.500 0 0117 13zM8 16l-1 3M12 16l-1 4M16 16l-1 3"/>',
  Waldbach: '<path d="M8 3c5 4-4 6 1 10s-3 6 0 8M15 3c5 4-4 6 1 10s-3 6 0 8"/>', Dschungel: '<path d="M12 21c0-6 0-9 1-12M13 9C9 4 5 5 3 8c4-1 7 0 10 1zM13 9c1-5 5-6 8-4-3 0-6 2-8 4zM13 9c4-1 7 2 7 5-2-3-4-4-7-5z"/>', Zikaden: '<path d="M12 5c3 0 4 3 4 7s-2 8-4 8-4-4-4-8 1-7 4-7zM8 9L4 18l4-2M16 9l4 9-4-2M10 5L8 3M14 5l2-2"/>', Sommerwiese: '<circle cx="12" cy="8" r="2"/><path d="M12 6V3M14 8h3M10 8H7M13.500 9.500l2 2M10.500 9.500l-2 2M12 10v11M12 21c-1-4-4-5-7-5M12 21c1-3 3-4 6-4"/>',
  Schneefall: '<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/>', Kaminfeuer: '<path d="M3 21V4h18v17M8 21c-2-4 2-5 3-10 4 3 7 6 5 10"/>', Lagerfeuer: '<path d="M12 3c1 4 5 5 5 9a5 5 0 01-10 0c0-2 1-3 2-4 1 2 2 2 2 2 1-2 1-4 1-7zM4 21l16-3M4 18l16 3"/>', Froschteich: '<path d="M4 14c0-4 3-6 8-6s8 2 8 6-4 5-8 5-8-1-8-5zM7 14c3 2 7 2 10 0"/><circle cx="7.500" cy="7" r="2"/><circle cx="16.500" cy="7" r="2"/>'
};
let naturW = null, naturNr = 0; const naturHolt = new Map();
function natur(art, teil) {
  if (!naturW) { naturW = new Worker('js/natur.js'); naturW.onmessage = e => { const f = naturHolt.get(e.data.nr); naturHolt.delete(e.data.nr); f && f[0](URL.createObjectURL(new Blob([e.data.b], { type: 'audio/wav' }))); }; naturW.onerror = () => { naturHolt.forEach(f => f[1](new Error('Geräusch'))); naturHolt.clear(); naturW = null; }; }
  const nr = ++naturNr; return new Promise((ja, nein) => { naturHolt.set(nr, [ja, nein]); naturW.postMessage({ art, teil, nr }); });
}
const meerEl = new Audio(); meerEl.loop = true;
function quelle(art) {
  if (art === 'Meeresrauschen') return { p: 0, spiel: () => lade('meer').then(u => { if (!meerEl.src) meerEl.src = u; if (ziel === art) return meerEl.play(); }), halt: () => meerEl.pause(), laut: v => meerEl.volume = v, weg() {} };
  const G = new Audio(), E = new Audio(); G.loop = true; let tot = false, bald = null; const url = (el, u) => { if (el.src) URL.revokeObjectURL(el.src); el.src = u; };
  const grund = natur(art, 'grund').then(u => { if (tot) URL.revokeObjectURL(u); else G.src = u; }), holen = () => natur(art, 'szene').then(u => { if (tot) URL.revokeObjectURL(u); else bald = u; });
  const erste = holen(); const weiter = () => { if (bald) { url(E, bald); bald = null; holen().catch(() => {}); } if (E.src) return E.play(); }; E.onended = () => { if (!tot && ziel === art) weiter().catch(() => {}); };
  return { p: 0, spiel: () => grund.then(() => { if (!tot && ziel === art) { erste.then(() => { if (!tot && ziel === art) return E.src ? E.play() : weiter(); }).catch(() => {}); return G.play(); } }), halt() { G.pause(); E.pause(); }, laut: v => { G.volume = E.volume = v; }, weg() { tot = true; for (const e of [G, E]) { e.pause(); if (e.src) URL.revokeObjectURL(e.src); e.removeAttribute('src'); } if (bald) URL.revokeObjectURL(bald); } };
}
const quellen = new Map(); let ziel = null, misch = 0;
const bereite = art => { if (art !== 'Stille' && !quellen.has(art)) quellen.set(art, quelle(art)); return quellen.get(art); };
const mischen = () => quellen.forEach(q => q.laut(Math.min(1, q.p * z.laut ** 2)));
/* blendet weich zum gewählten Geräusch über oder alles aus */
function rauschen(an, ganz) {
  const neu = an && z.grund !== 'Stille' && !z.grundAus ? z.grund : null; if (neu === ziel && !ganz) return; ziel = neu; clearInterval(misch); let vor = performance.now();
  if (ziel) { const q = bereite(ziel), a = ziel; mischen(); q.spiel().catch(() => { if (ziel === a) { quellen.get(a)?.weg(); quellen.delete(a); ziel = null; toast(tr('Dieses Geräusch lässt sich gerade nicht abspielen')); } }); }
  misch = setInterval(() => {
    const j = performance.now(), d = (j - vor) / 1000; vor = j; let ruht = true;
    quellen.forEach((q, a) => { const s = a === ziel ? 1 : 0; q.p = s ? Math.min(1, q.p + d * .25) : Math.max(0, q.p - d * .45); if (q.p !== s) ruht = false; else if (!s) { q.halt(); if (ganz || a !== z.grund) { q.weg(); quellen.delete(a); } } });
    mischen(); if (ruht) clearInterval(misch);
  }, 60);
}

/* ---------- Wischen: eine Bahn aus Seiten, per Finger, Trackpad, Pfeil oder Taste ---------- */
function bahn(el, bei, start = 0) {
  let i = -1;
  const geh = (j, sanft = true) => { j = Math.max(0, Math.min(el.children.length - 1, j)); el.scrollTo({ left: j * el.clientWidth, behavior: sanft && !ruhig.matches ? 'smooth' : 'instant' }); };
  const stell = j => { if (j === i) return; i = j; [...el.children].forEach((c, k) => c.inert = k !== i); bei && bei(i); };
  const lies = () => { if (el.clientWidth) stell(Math.max(0, Math.min(el.children.length - 1, Math.round(el.scrollLeft / el.clientWidth)))); };
  el.addEventListener('scroll', e => { if (e.target === el) lies(); }, { passive: true });
  let w = 0; new ResizeObserver(() => { if (el.clientWidth !== w) { const neu = !w; w = el.clientWidth; geh(neu ? start : i, false); } }).observe(el);
  w = el.clientWidth; if (start) geh(start, false); stell(Math.min(start, el.children.length - 1));
  return { geh, get i() { return i; }, dazu(html) { const d = document.createElement('div'); d.className = 'sl'; d.innerHTML = html; d.inert = true; el.append(d); return d; } };
}
/* Kleiner Wischer innerhalb einer Seite */
function wischer(el, seiten, namen, oben = '') {
  const n = seiten.length;
  el.innerHTML = `${oben}<div class="slb">${seiten.map(x => `<div class="sl">${x}</div>`).join('')}</div><div class="stnav"><button class="pfeilkn" aria-label="${tr`Zurück`}">${IC.links}</button><div class="punkte">${namen.map((x, j) => `<button aria-label="${j + 1}. ${x}"></button>`).join('')}</div><button class="pfeilkn" aria-label="${tr`Weiter`}">${IC.rechts}</button></div>`;
  const [v, w] = $$('.pfeilkn', el), p = $$('.punkte button', el), chips = $$('.chip', el).slice(0, oben ? n : 0);
  const b = bahn($('.slb', el), i => {
    p.forEach((q, k) => { q.className = k < i ? 'war' : k === i ? 'ist' : ''; k === i ? q.setAttribute('aria-current', 'step') : q.removeAttribute('aria-current'); });
    chips.forEach((c, k) => { c.setAttribute('aria-pressed', k === i); }); v.disabled = !i; w.disabled = i === n - 1;
  });
  v.onclick = () => b.geh(b.i - 1); w.onclick = () => b.geh(b.i + 1); p.forEach((q, j) => q.onclick = () => b.geh(j)); chips.forEach((c, j) => c.onclick = () => b.geh(j));
  return b;
}

/* ---------- Bausteine ---------- */
const T = {
  karten(el, t) {
    el.innerHTML = `${t.hint ? `<p class="klein">${t.hint}</p>` : ''}<div class="karten ${t.items.length === 3 ? 'k3' : ''}">${t.items.map(([a, b, c]) => `<button class="karte" aria-pressed="false"><span><i class="v">${rad('#fff')}<b>${a}</b><small>${b}</small></i><i class="h" aria-hidden="true">${c}</i></span></button>`).join('')}</div>`;
    $$('.karte', el).forEach(k => k.onclick = () => { const o = k.getAttribute('aria-pressed') !== 'true'; k.setAttribute('aria-pressed', o); $('.h', k).setAttribute('aria-hidden', !o); $('.v', k).setAttribute('aria-hidden', o); });
  },
  reiter(el, t) {
    el.className = 'tool';
    wischer(el, t.items.map(x => `<div class="feld">${x[1]}</div>`), t.items.map(x => x[0]), `<div class="reiter">${t.items.map(x => `<button class="chip">${x[0]}</button>`).join('')}</div>`);
  },
  stationen(el, t) {
    el.className = 'tool';
    wischer(el, t.items.map(x => `<div class="station"><h3>${x[0]}</h3><p class="klein">${x[1]}</p><p>${x[2]}</p></div>`), t.items.map(x => x[0]));
  },
  pfeile(el, t) {
    el.className = 'tool'; let i = 0, gut = 0;
    const runde = () => {
      if (i >= t.items.length) { el.innerHTML = `<div class="satz"><span>${tr`${gut} von ${t.items.length} Pfeilen erkannt`}</span></div><p style="text-align:center">${tr`Im echten Leben fliegen beide fast gleichzeitig. Mit der Zeit siehst du den Abstand.`}</p><div class="reihe" style="justify-content:center"><button class="knopf still">${tr`Noch einmal`}</button></div>`; $('button', el).onclick = () => { i = gut = 0; runde(); }; return; }
      const [s, r, e] = t.items[i];
      el.innerHTML = `<p class="klein">${tr`Erster oder zweiter Pfeil? Satz ${i + 1} von ${t.items.length}`}</p><div class="satz"><span>${s}</span></div><div class="zwei"><button style="background:#2f4a66">${tr`Erster Pfeil`}<small>${tr`Es ist passiert`}</small></button><button style="background:#9c3a20">${tr`Zweiter Pfeil`}<small>${tr`Meine Geschichte dazu`}</small></button></div><div class="erkl" aria-live="polite"></div>`;
      $$('.zwei button', el).forEach((b, j) => b.onclick = () => {
        $$('.zwei button', el).forEach((c, k) => { c.disabled = true; c.style.opacity = k + 1 === r ? 1 : .3; });
        const ok = j + 1 === r; if (ok) { gut++; summ(15); } $('.satz span', el).className = 'weg' + r;
        const f = $('.erkl', el); f.innerHTML = `<p><b>${ok ? tr('Genau.') : tr('Schau noch mal hin.')}</b> ${e}</p><button class="knopf">${tr`Weiter`}</button>`; $('button', f).onclick = () => { i++; runde(); }; $('button', f).focus({ preventScroll: true });
      });
    }; runde();
  },
  faust(el) {
    el.className = 'tool'; let t0 = 0, iv, an = false;
    const pt = [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<g class="pt" style="transform:rotate(${i * 45}deg)"><path d="${ART.petal(122, 42)}" fill="${i % 2 ? '#de8294' : '#c9637a'}"/><path d="${ART.petal(84, 24)}" fill="#f6bfc2" opacity=".8"/></g>`).join('');
    el.innerHTML = `<button class="faust" aria-label="${tr`Festhalten und loslassen`}"><svg viewBox="-140 -140 280 280" aria-hidden="true"><circle r="134" fill="none" stroke="var(--linie)" stroke-width="5"/><circle class="ring" r="134" fill="none" stroke="#e0872a" stroke-width="7" stroke-linecap="round" stroke-dasharray="842" stroke-dashoffset="842" transform="rotate(-90)"/><g class="beb">${pt}<circle r="20" fill="#ffd894"/></g></svg></button><p class="ansage2" style="text-align:center;min-height:5em" aria-live="polite">${tr`<b>Drück auf die Blüte und halte fest.</b><br>Zehn Sekunden lang, mit echter Faust.`}</p>`;
    const b = $('.faust', el), a = $('.ansage2', el), ring = $('.ring', el);
    const fest = () => { if (an) return; an = true; t0 = performance.now(); b.classList.add('zu'); a.innerHTML = tr('<b>Halt fest.</b> Spüre, wie viel Kraft das kostet.'); iv = setInterval(() => { const s = (performance.now() - t0) / 1000; ring.style.strokeDashoffset = 842 * (1 - Math.min(1, s / 10)); if (s > 5 && s < 9.9) a.innerHTML = tr('<b>Noch fester.</b> Was geschieht mit deinem Atem?'); if (s >= 10) a.innerHTML = `<b>${tr`Jetzt lass los.`}</b>`; }, 100); };
    const los = () => { if (!an) return; an = false; clearInterval(iv); b.classList.remove('zu'); const s = (performance.now() - t0) / 1000; ring.style.strokeDashoffset = 842; if (s >= 9) { klang(); summ([20, 60, 20]); a.innerHTML = tr('Spür nach. Deine Hand ist noch da, sie ist nur offen.<br><b>So viel Kraft hat das Festhalten die ganze Zeit gekostet.</b>'); } else a.innerHTML = tr('Das war kurz. Versuch es mit vollen zehn Sekunden, dann ist der Unterschied deutlicher.'); };
    b.onpointerdown = e => { e.preventDefault(); b.focus({ preventScroll: true }); try { b.setPointerCapture(e.pointerId); } catch (x) { /* egal */ } fest(); }; b.onpointerup = b.onpointercancel = los; b.oncontextmenu = e => e.preventDefault();
    b.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) fest(); } }; b.onkeyup = e => { if (e.key === ' ' || e.key === 'Enter') los(); }; b.onblur = los;
  },
  rad(el) {
    el.className = 'tool'; const F = { [tr('Weisheit')]: '#2f6f8c', [tr('Ethik')]: '#8d4a6a', [tr('Sammlung')]: '#3f7a6c' }; let drehung = 0;
    el.innerHTML = `<div class="radhuelle"><svg class="radsvg" viewBox="-200 -215 400 415" role="group" aria-label="${tr`Das Rad der Lehre`}"><path d="M-11,-213H11L0,-195Z" fill="#e0872a"/><g class="dr"><circle r="140" fill="none" stroke="#e0872a" stroke-width="15"/><circle r="140" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>${PFAD.map((p, i) => `<g role="button" tabindex="0" aria-label="${p[0]}" data-i="${i}" transform="rotate(${i * 45})"><path d="M0,-34V-152" stroke="${F[p[2]]}" stroke-width="13"/><path d="M0,-50C-14,-72 -12,-94 0,-112C12,-94 14,-72 0,-50Z" fill="${F[p[2]]}"/><circle class="knauf" cy="-166" r="26" fill="${F[p[2]]}" stroke="var(--flaeche)" stroke-width="4"/><g transform="rotate(${-i * 45} 0 -166)"><text class="zahl" y="-158" text-anchor="middle" fill="#fff" font-size="23" font-family="Yatra">${i + 1}</text></g><path d="M-30,-198H30L16,-20H-16Z" fill="transparent"/></g>`).join('')}<circle r="36" fill="var(--flaeche)" stroke="#e0872a" stroke-width="10"/><circle r="11" fill="#e0872a"/></g></svg><div class="halt" aria-live="polite"></div></div>`;
    const g = $$('[data-i]', el), zahlen = $$('.zahl', el), dr = $('.dr', el);
    const wahl = i => { let d = (-i * 45 - drehung) % 360; if (d > 180) d -= 360; if (d < -180) d += 360; drehung += d; dr.style.transform = `rotate(${drehung}deg)`; zahlen.forEach(t => { t.style.transformOrigin = '0 -166px'; t.style.transition = 'transform 1.1s cubic-bezier(.25,1.2,.4,1)'; t.style.transform = `rotate(${-drehung}deg)`; }); g.forEach((x, j) => x.setAttribute('aria-pressed', i === j)); const p = PFAD[i]; $('.halt', el).innerHTML = `<div class="radtext"><h3 style="color:color-mix(in srgb,${F[p[2]]} 75%,var(--tinte))">${i + 1}. ${p[0]}</h3><p class="klein">${tr`${p[1]}, Übungsfeld ${p[2]}`}</p><p>${p[3]}</p><p><b>${p[4]}</b></p></div>`; };
    g.forEach((x, i) => { x.onclick = () => wahl(i); x.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); wahl(i); } }; }); wahl(0);
  },
  rede(el) {
    el.className = 'tool pruef';
    const F = [tr('Ist jetzt der richtige Zeitpunkt, auch für mich?'), tr('Ist es wahr, und weiß ich das sicher?'), tr('Ist es sanft gesagt?'), tr('Hilft es der Sache?'), tr('Schreibe ich mit einem wohlwollenden Herzen?')];
    el.innerHTML = `<p><textarea rows="3" aria-label="${tr`Deine Nachricht`}" placeholder="${tr`Was würdest du am liebsten schreiben?`}"></textarea></p>${F.map(f => `<label><input type="checkbox"><span>${f}</span></label>`).join('')}<div class="ergebnis" aria-live="polite"></div><p class="klein" style="margin:12px 0 0">${tr`Dieser Text wird nirgends gespeichert oder verschickt.`}</p>`;
    const akt = () => { const k = $$('input', el).filter(c => c.checked).length, t = $('textarea', el).value.trim(); $('.ergebnis', el).innerHTML = k === 5 ? tr('<b>Fünf von fünf.</b> Das kannst du so sagen.') : k >= 3 ? tr`<b>${k} von 5.</b> Nah dran. Ändere einen Satz und schau noch einmal.` : k || t ? tr`<b>${k} von 5.</b> Schreib es dir ruhig von der Seele. Abschicken kannst du morgen.` : tr('Hak an, was wirklich zutrifft.'); };
    $$('input', el).forEach(c => c.onchange = () => { akt(); summ(10); }); $('textarea', el).oninput = akt; akt();
  },
  tag(el) {
    el.className = 'tool';
    const C = [[0, '#0d1230', '#232850'], [4, '#141a3e', '#4b4274'], [5.5, '#4a5088', '#e09a86'], [7, '#8fb8cf', '#fbdcae'], [12, '#4f9fc4', '#d5ebe2'], [16.5, '#6fa9c4', '#f2dfb4'], [18.5, '#5a4a86', '#ef9a72'], [20, '#1c1f4a', '#4b3a6c'], [24, '#0d1230', '#232850']];
    const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
    el.innerHTML = `<div class="tagbild"><svg viewBox="0 0 600 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="st">${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 600}" cy="${(i * 53) % 130}" r="${i % 3 ? .9 : 1.6}" fill="#fff6de"/>`).join('')}</g><g class="so"><circle r="34" opacity=".3"/><circle r="19"/></g><path d="M0,150C90,110 150,130 220,146C300,104 380,120 450,142C520,118 570,128 600,140V200H0Z" fill="#1d3f48" opacity=".6"/><path d="M0,172C160,158 440,158 600,172V200H0Z" fill="#17323a"/><g transform="translate(300 172) scale(.3)" fill="#122830"><path d="M-120,-70H120V6H-120Z"/><path d="M-168,-58C-130,-72 -112,-92 -96,-122H96C112,-92 130,-72 168,-58ZM-122,-112C-90,-130 -68,-160 -52,-196H52C68,-160 90,-130 122,-112ZM-76,-186C-44,-208 -14,-252 0,-330C14,-252 44,-208 76,-186Z"/><path d="M-20,0V-46Q0,-72 20,-46V0Z" fill="#ffcf7a"/></g></svg></div>
      <input type="range" min="0" max="23.75" step=".25" value="3" aria-label="${tr`Uhrzeit`}"><div class="reihe" style="align-items:baseline;gap:16px"><span class="uhr"></span><h3></h3></div><div class="halt" style="min-height:190px"></div>`;
    const r = $('input', el), akt = () => {
      const h = +r.value, e = [...TAG].reverse().find(x => x[0] <= h) || TAG[TAG.length - 1]; let i = 0; while (C[i + 1][0] < h) i++; const t = (h - C[i][0]) / (C[i + 1][0] - C[i][0]);
      $('.tagbild', el).style.background = `linear-gradient(${mix(C[i][1], C[i + 1][1], t)},${mix(C[i][2], C[i + 1][2], t)})`;
      const tagS = h >= 5 && h <= 19, q = tagS ? (h - 5) / 14 : ((h + 5) % 24) / 10; const so = $('.so', el); so.setAttribute('transform', `translate(${40 + q * 520} ${160 - Math.sin(q * Math.PI) * 125})`); so.setAttribute('fill', tagS ? '#fff3c4' : '#dfe3ee'); $('.st', el).style.opacity = h < 5 ? 1 : h > 19 ? Math.min(1, h - 19) : 0;
      const uhr = `${Math.floor(h)}:${String(h % 1 * 60).padStart(2, '0')}`; $('.uhr', el).textContent = uhr; r.setAttribute('aria-valuetext', tr`${uhr} Uhr, ${e[1]}`); const H = $('h3', el); if (H.textContent !== e[1]) { H.textContent = e[1]; $('.halt', el).innerHTML = `<div class="feld" style="margin-top:10px"><p>${e[2]}</p><p>${tr`<b>Für zu Hause:</b> ${e[3]}`}</p></div>`; }
    }; r.oninput = akt; akt();
  }
};

function quiz(el, fragen, ende) {
  let gut = 0; const n = fragen.length;
  el.innerHTML = '<div class="slb"></div>'; const B = bahn($('.slb', el));
  const runde = i => {
    if (i >= n) { ende(B.dazu(''), gut, n); return; }
    const [q, o, e, key] = fragen[i], w = mische(o.map((t, j) => [t, j === 0]));
    const s = B.dazu(`<p class="klein">${tr`Frage ${i + 1} von ${n}`}</p><p class="quizfrage">${q}</p>${w.map(x => `<button class="wahl">${x[0]}</button>`).join('')}<div class="erkl" aria-live="polite"></div>`); if (!i) s.inert = false;
    const b = $$('.wahl', s); b.forEach((c, j) => c.onclick = () => {
      b.forEach((d, k) => { d.disabled = true; if (w[k][1]) d.classList.add('gut'); }); const ok = w[j][1];
      if (ok) { gut++; summ(15); z.falsch = z.falsch.filter(k => k !== key); } else { c.classList.add('schlecht'); if (!z.falsch.includes(key)) z.falsch.push(key); } sichern();
      const f = $('.erkl', s); f.innerHTML = `<p><b>${ok ? tr('Richtig.') : tr('Nicht ganz.')}</b> ${e}</p><button class="knopf">${i < n - 1 ? tr('Nächste Frage') : tr('Fertig')}</button>`; runde(i + 1); $('button', f).onclick = () => B.geh(i + 1); $('button', f).focus({ preventScroll: true });
    });
  }; runde(0);
}
const alleFragen = () => KURS.flatMap(k => k.quiz.map((q, i) => [...q, `${k.id}-${i}`]));

/* ---------- Seiten ---------- */
const S = {};
let D = null;
/* Ein Kapitel als Stapel von Seiten */
function deck(seiten, { farbe, start = 0, pfad, voll, immer, name = tr('Seite'), zurueck = '#/' }) {
  const n = seiten.length, viele = n > 16;
  setze(`<div class="deck">${seiten.map(s => `<section class="seite">${s}</section>`).join('')}</div><div class="dleiste" role="group" aria-label="${tr`Seiten`}">${voll ? `<a class="dkn" href="${zurueck}" aria-label="${tr`Kapitel schließen`}">${IC.zu}</a>` : ''}<button class="dkn" aria-label="${tr`Vorige Seite`}">${IC.links}</button>${viele ? '<div class="dzahl" aria-live="polite"></div>' : `<div class="seg">${seiten.map((_, i) => `<button aria-label="${tr`${name} ${i + 1} von ${n}`}"></button>`).join('')}</div>`}<button class="dkn vor" aria-label="${tr`Nächste Seite`}">${IC.rechts}</button></div>`, farbe);
  document.body.classList.add('deckan'); if (voll) document.body.classList.add('voll');
  const [v, w] = $$('button.dkn'), seg = $$('.seg button');
  const B = D = bahn($('.deck'), i => {
    v.disabled = !i; w.disabled = i === n - 1; seg.forEach((q, k) => { q.className = k <= i ? 'war' : ''; k === i ? q.setAttribute('aria-current', 'step') : q.removeAttribute('aria-current'); }); if (viele) $('.dzahl').textContent = tr`${i + 1} von ${n}`;
    if (i && !z.gewischt) { z.gewischt = 1; sichern(); }
    if (B0) history.replaceState(null, '', pfad + (i || immer ? '/' + (i + 1) : '')); D0 && D0(i);
  }, Math.max(0, Math.min(n - 1, start))); var B0 = 1, D0 = null;
  v.onclick = () => B.geh(B.i - 1); w.onclick = () => B.geh(B.i + 1); seg.forEach((q, j) => q.onclick = () => B.geh(j));
  return { ...B, geh: B.geh, set bei(f) { D0 = f; } };
}
addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || !D || $('.fest,.sitz,.menue') || e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea,.ziehen')) return; e.preventDefault(); D.geh(D.i + d); });
const wink = () => z.gewischt ? '' : `<p class="wink">${tr`${I('<path d="M9 11V5.500a1.500 1.500 0 013 0V11l5.500 1.200a2 2 0 011.500 2.300L18 20h-8l-4-5.500a1.500 1.500 0 012.300-1.900L9 13.500z"/>')}Wisch nach links`}</p>`;
const blatt = s => `<div class="spalte">${s}</div>`;
function setze(html, farbe) { D = null; document.body.classList.remove('deckan', 'voll'); main.innerHTML = html; main.style.setProperty('--hue', farbe || 'var(--robe)'); }

S.start = () => {
  const n = KURS.filter(k => z.fertig[k.id]).length, naechste = KURS.findIndex(k => !z.fertig[k.id]), alle = n === KURS.length;
  const blaetter = ruhig.matches ? '' : [8, 24, 63, 82, 94].map((l, i) => `<svg class="fall" style="left:${l}%;--dx:${i % 2 ? -90 : 110}px;animation-duration:${13 + i * 3}s;animation-delay:${-i * 4.3}s" viewBox="-13 -6 26 34" aria-hidden="true"><path d="${BLATT}" fill="${i % 2 ? '#3a6157' : '#5b8a72'}"/></svg>`).join('');
  const k = KARTEN[Math.floor(Date.now() / 864e5) % KARTEN.length];
  setze(`<section class="held"><div class="bild b-breit">${ART.held()}</div><div class="bild b-schmal">${ART.scene('erwachen')}</div>${blaetter}
    <div class="text"><h1 tabindex="-1">${tr`Buddhismus verstehen`}</h1><p>${tr`Vierzehn Lektionen zu den Vier Edlen Wahrheiten und dem Achtfachen Pfad. Mit 32 geführten Meditationen, 30 Entspannungs- und Achtsamkeitsübungen, Yoga und Chi Gong, 132 Mantras und Versen zum Chanten und Übungen für schwierige Menschen.`}</p><div class="reihe"><a class="knopf" href="#/lektion/${alle ? 1 : naechste + 1}">${n && !alle ? `${tr`Weiter mit Lektion`} ` + (naechste + 1) : alle ? tr('Noch einmal von vorn') : tr('Kurs beginnen')}</a><a class="knopf still" href="#/meditation">${tr`Meditieren`}</a></div></div></section>
    <section class="block breit"><div class="kursraster"><div class="mandala-halt">${mandala()}<div class="stand"><b>${tr`${n} von ${KURS.length} Blättern`}</b><span class="klein">${alle ? tr('Dein Mandala ist vollendet.') : tr('Jede Lektion färbt ein Blatt deines Mandalas.')}${z.runde > 1 ? ` ${tr`Runde ${z.runde}.`}` : ''}</span>${alle ? `<p style="margin-top:14px"><button class="knopf" id="los">${tr`Mandala loslassen`}</button></p>` : ''}</div></div>
    <div><h2>${tr`Der Weg durch den Kurs`}</h2><ol class="liste" style="margin-top:14px">${KURS.map((l, i) => `<li class="${z.fertig[l.id] ? 'fertig' : ''}"><a href="#/lektion/${i + 1}" data-i="${i}">${mini(l)}<span><b style="color:var(--tinte)">${tr`${i + 1}. ${l.titel}</b>${l.zusatz ? l.zusatz : l.pali}, ${l.min} Minuten`}</span><span class="haken">${z.fertig[l.id] ? IC.haken : IC.kreis}<span class="sr">${z.fertig[l.id] ? tr('abgeschlossen') : tr('offen')}</span></span></a></li>`).join('')}</ol></div></div></section>
    <section class="impuls block"><div class="breit zeig"><blockquote>${k[0]}</blockquote><p class="klein">${k[1]}</p><p>${k[2]}</p></div></section>
    <section class="block breit" id="inst"></section>`);
  $$('.liste a').forEach(a => { const m = $(`.mandala a[data-i="${a.dataset.i}"]`); a.onmouseenter = a.onfocus = () => m.classList.add('hell'); a.onmouseleave = a.onblur = () => m.classList.remove('hell'); });
  if (alle) $('#los').onclick = loslassen; installiere();
};

S.lektion = (nr, seite) => {
  const i = nr - 1, k = KURS[i]; if (!k) return S.start();
  document.title = tr`${k.titel} | Buddhismus verstehen`;
  deck([`<div class="kopfbild">${ART.scene(k.art)}</div><div class="spalte"><header class="lkopf"><div class="deva"><span lang="pi-Deva">${k.deva}</span><span lang="pi">${k.pali}</span></div><h1 tabindex="-1">${k.titel}</h1><p class="zus">${tr`Lektion ${nr}${k.zusatz ? ': ' + k.zusatz : ''}`}</p><p class="lead">${k.lead}</p></header>${wink()}</div>`,
    ...k.teile.map((t, j) => blatt(t.frage ? `<div class="teil zeig"><div class="frage">${rad('#fff')}<label for="f${j}">${t.frage}</label><textarea id="f${j}" rows="5" placeholder="${tr`Schreib, was dir zuerst kommt.`}">${esc(z.notizen[k.id])}</textarea><p class="klein">${tr`Bleibt nur auf deinem Gerät.`}</p></div></div>` : `<div class="teil zeig"><h2>${t.h}</h2>${t.html || ''}${t.tool ? `<div data-t="${j}"></div>` : ''}${t.nach || ''}</div>`)),
    blatt(`<div class="uebung zeig"><svg viewBox="-14 -7 28 36" aria-hidden="true"><path d="${BLATT}" fill="var(--bodhi)"/><path d="M0,1V19M0,7L-5,4M0,7L5,4M0,12L-4,9M0,12L4,9" stroke="var(--grund)" stroke-width=".9" fill="none"/></svg><div><h2>${k.uebung[0]}</h2><p style="margin-top:.5em">${k.uebung[1]}</p></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Was ist hängen geblieben?`}</h2><div class="tool" id="quiz"></div></div>`),
    blatt(`<div class="teil zeig schluss">${lotus()}<h2>${z.fertig[k.id] ? tr('Diese Lektion kennst du schon') : tr('Geschafft')}</h2><p><button class="knopf" id="ab">${z.fertig[k.id] ? tr('Weiter zur nächsten Lektion') : tr('Lektion abschließen und Blatt färben')}</button></p><p class="klein">${tr`Zum Nachlesen: ${k.quellen.join('; ')}.`}</p></div>`)
  ], { farbe: k.farbe, start: seite, pfad: `#/lektion/${nr}`, voll: true });
  $$('[data-t]').forEach(e => { const t = k.teile[e.dataset.t]; T[t.tool](e, t); });
  let st; const ta = $('.frage textarea'); ta.oninput = () => { z.notizen[k.id] = ta.value; clearTimeout(st); const ok = sichern(); st = setTimeout(() => $('.frage .klein').textContent = ok ? tr('Gespeichert, nur auf deinem Gerät.') : tr('Speichern ist in diesem Browser gerade nicht möglich.'), 500); };
  quiz($('#quiz'), k.quiz.map((q, j) => [...q, `${k.id}-${j}`]), (el, g, n) => { el.innerHTML = `<p class="quizfrage">${tr`${g} von ${n} richtig`}</p><p>${g === n ? tr('Das sitzt.') : tr('Die offenen Fragen warten unter „Üben“ auf dich.')}</p><button class="knopf">${tr`Weiter`}</button>`; $('button', el).onclick = () => D.geh(D.i + 1); });
  $('#ab').onclick = () => { const neu = !z.fertig[k.id]; z.fertig[k.id] = 1; sichern(); if (neu) fest(i); else location.hash = i < KURS.length - 1 ? `#/lektion/${nr + 1}` : '#/'; };
};

function dialog(el) { const alt = document.activeElement; document.body.append(el); document.body.style.overflow = 'hidden'; $$('main,.nav,.kopf').forEach(x => x.inert = true); return () => { el.remove(); document.body.style.overflow = ''; $$('main,.nav,.kopf').forEach(x => x.inert = false); alt && alt.isConnected && alt.focus({ preventScroll: true }); }; }

function fest(i) {
  const k = KURS[i], n = KURS.filter(x => z.fertig[x.id]).length, alle = n === KURS.length, d = document.createElement('div');
  d.className = 'fest'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', tr('Lektion abgeschlossen'));
  d.innerHTML = `<div>${mandala(i, false)}<h2>${alle ? tr('Dein Mandala ist vollendet') : tr('Ein neues Blatt')}</h2><p>${alle ? tr('Alle vierzehn Lektionen. In tibetischen Klöstern streut man Mandalas über Tage oder Wochen aus farbigem Sand und fegt sie danach zusammen. Magst du deines loslassen?') : tr`„${k.titel}“ ist abgeschlossen. ${n} von ${KURS.length} Blättern haben Farbe.`}</p><div class="reihe">${alle ? `<a class="knopf" id="w" href="#/">${tr`Mandala ansehen`}</a>` : `<a class="knopf" id="w" href="#/lektion/${(KURS.findIndex((x, j) => j > i && !z.fertig[x.id]) + 1) || KURS.findIndex(x => !z.fertig[x.id]) + 1}">${tr`Nächste Lektion`}</a><a class="knopf still" style="color:#ffe3bb;box-shadow:inset 0 0 0 2px #ffe3bb99" href="#/">${tr`Zur Übersicht`}</a>`}</div></div>`;
  const weg = dialog(d); klang(); summ([20, 80, 30]); $$('a', d).forEach(a => a.onclick = weg); $('#w', d).focus(); d.onkeydown = e => { if (e.key === 'Escape') weg(); };
}

/* Das Mandala zerfällt zu Sand und wird vom Wind fortgetragen */
function loslassen() {
  const svg = $('.mandala-halt .mandala'), b = svg.getBoundingClientRect(), d = document.createElement('div');
  d.className = 'fest'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', tr('Mandala loslassen')); d.innerHTML = `<canvas></canvas><div style="position:relative;padding-top:52vh"><h2>${tr`Alles Gestaltete vergeht`}</h2><p>${tr`Was du gelernt hast, bleibt. Dein Mandala darf neu beginnen. Deine Notizen behältst du.`}</p><div class="reihe"><button class="knopf" id="ja">${tr`Loslassen`}</button><button class="knopf still" id="nein" style="color:#ffe3bb;box-shadow:inset 0 0 0 2px #ffe3bb99">${tr`Noch behalten`}</button></div></div>`;
  const weg = dialog(d), c = $('canvas', d), dpr = Math.min(2, devicePixelRatio || 1), W = c.width = innerWidth * dpr, H = c.height = innerHeight * dpr, x = c.getContext('2d');
  const gr = Math.min(innerWidth * .8, innerHeight * .48, 400) * dpr, ox = (W - gr) / 2, oy = innerHeight * .05 * dpr, img = new Image();
  const klon = svg.cloneNode(true); klon.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); klon.setAttribute('width', 400); klon.setAttribute('height', 400); klon.style.color = '#ffe3bb';
  img.onload = () => x.drawImage(img, ox, oy, gr, gr); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(klon));
  $('#nein', d).onclick = weg; $('#ja', d).focus(); d.onkeydown = e => { if (e.key === 'Escape') weg(); };
  const ende = () => { z.fertig = {}; z.runde++; sichern(); weg(); S.start(); toast(tr('Der Platz ist wieder frei.')); scrollTo(0, 0); };
  $('#ja', d).onclick = () => {
    $('.reihe', d).remove(); klang(true); if (ruhig.matches) return setTimeout(ende, 1500);
    const px = x.getImageData(ox, oy, gr, gr), P = [], sch = Math.max(3, Math.round(gr / 130));
    for (let yy = 0; yy < gr; yy += sch) for (let xx = 0; xx < gr; xx += sch) { const o = ((yy | 0) * px.width + (xx | 0)) * 4; if (px.data[o + 3] > 90) P.push([ox + xx, oy + yy, `rgb(${px.data[o]},${px.data[o + 1]},${px.data[o + 2]})`, xx / gr * 1.7 + Math.random() * .8, .6 + Math.random(), Math.random() * 6.3]); }
    const t0 = performance.now(); (function bild(t) { const s = (t - t0) / 1000; x.clearRect(0, 0, W, H); for (const p of P) { const q = Math.max(0, s - p[3]); if (q > 2.8) continue; x.globalAlpha = 1 - q / 2.8; x.fillStyle = p[2]; x.fillRect(p[0] + q * q * 130 * dpr * p[4] + Math.sin(q * 3 + p[5]) * 9 * q * dpr, p[1] - q * q * 38 * dpr * p[4] + Math.cos(q * 2 + p[5]) * 14 * q * dpr, sch * .9, sch * .9); } if (s < 5.6) requestAnimationFrame(bild); else ende(); })(t0);
  };
}

S.meditation = id => {
  document.title = tr('Meditieren | Buddhismus verstehen');
  setze(`<div class="kopfbild">${ART.scene('sammlung')}</div><div class="breit"><header class="lkopf"><div class="deva"><span lang="pi-Deva">भावना</span><span lang="pi">Bhāvanā</span></div><h1 tabindex="-1">${tr`Meditieren`}</h1><p class="lead spalte" style="margin-inline:0">${tr`Bhāvanā heißt „entfalten“. Such dir eine Übung aus, setz dich hin und lass dich begleiten.`}</p><a class="akut" href="#/training"><span><h2>${tr`Entspannung und Achtsamkeit`}</h2><span>${tr`30 geführte Übungen: Progressive Muskelentspannung, Autogenes Training und dein höheres Selbst.`}</span></span>${lotus()}</a><a class="akut" href="#/bewegung" style="margin-top:0;--hue:#8a4a74"><span><h2>${tr`Yoga und Chi Gong`}</h2><span>${tr`${BEWEGUNG.length} Übungen für Einsteiger. Eine Figur macht jede Bewegung vor, die Stimme leitet dich an.`}</span></span><span class="figrund">${FIGUR.klein(BEWEGUNG[1].bild, 'yoga')}</span></a><p class="klein">${z.sitzungen ? tr`Bisher ${z.sitzungen} ${z.sitzungen === 1 ? tr('Sitzung') : tr('Sitzungen')}, zusammen ${z.minuten} Minuten.` : tr('Noch keine Sitzung. Zwei Minuten reichen für den Anfang.')}</p></header>
    ${MEDGRUPPEN.map(([g, n]) => `<section class="mgr"><h2>${n}</h2><div class="medliste">${MEDITATIONEN.filter(m => m.g === g).map(m => `<a class="med" href="#/meditation/${m.id}"><span class="rund" style="background:${m.farbe}">${lotus()}</span><span><b>${m.titel}</b><span class="klein">${tr`${m.kurz} ${m.minuten[0]} bis ${m.minuten[m.minuten.length - 1]} Minuten.`}</span></span></a>`).join('')}</div></section>`).join('')}
    <p style="margin:0 0 40px"><button class="knopf still" id="off">${tr`Alle Stimmen offline speichern`}</button></p>
    <div class="grenze spalte" style="margin-inline:0"><h3>${tr`Wenn es zu viel wird`}</h3><p>${tr`Meditation kann alte Gefühle hochholen. Öffne dann die Augen, steh auf und trink etwas Kaltes. Bei einer Traumatisierung oder psychischen Erkrankung sprich vorher mit einer Fachperson.`}</p></div></div>`, '#1f5a70');
  $('#off').onclick = e => alleSpeichern(e.target, ['stille-48', 'gong-48', 'meer', ...MEDITATIONEN.map(m => 'med-' + m.id)]);
  const m = MEDITATIONEN.find(x => x.id === id); if (m) sitzung(m);
};

S.training = id => {
  document.title = tr('Entspannung und Achtsamkeit | Buddhismus verstehen'); const m = TRAINING.find(x => x.id === id), G = TRAINGRUPPEN, von = g => TRAINING.filter(t => t.g === g), da = g => von(g).filter(t => z.training[t.id]).length;
  deck([`<div class="kopfbild">${ART.scene('verweilungen')}</div><div class="spalte"><header class="lkopf"><div class="deva"><span lang="pi-Deva">पस्सद्धि</span><span lang="pi">Passaddhi</span></div><h1 tabindex="-1">${tr`Entspannung und Achtsamkeit`}</h1><p class="lead">${tr`Passaddhi heißt Beruhigung. Drei Reihen führen dich dorthin: über die Muskeln, über innere Sätze und über deine weise Seite.`}</p></header>${wink()}<div class="reihen">${G.map(([g, n], i) => `<a class="med chk" href="#/training/${i + 2}" style="--hue:${von(g)[0].farbe}"><span class="cnr">${i + 1}</span><span><b>${n}</b><span class="klein">${tr`${von(g).length} Übungen${da(g) ? tr`, ${da(g)} schon gemacht` : ''}`}</span></span></a>`).join('')}</div><p><button class="knopf still" id="off">${tr`Alle Übungen offline speichern`}</button></p></div>`,
    ...G.map(([g, n, t], i) => `<div class="breit" style="--hue:${von(g)[0].farbe}"><header class="lkopf"><h2>${n}</h2><p class="spalte" style="margin-inline:0">${t}</p></header><div class="medliste uebungen">${von(g).map((m, k) => `<a class="med chk" href="#/training/${m.id}"><span class="cnr">${z.training[m.id] ? IC.haken : k + 1}</span><span><b>${m.titel}</b><span class="klein">${m.kurz} <span style="white-space:nowrap">${tr`${m.minuten[0]} bis ${m.minuten[m.minuten.length - 1]} Minuten.`}</span>${z.training[m.id] ? `<span class="sr"> ${tr`Schon gemacht.`}</span>` : ''}</span></span></a>`).join('')}</div>${i < 2 ? `<p class="klein">${tr`Übe nicht beim Autofahren.`}</p>` : ''}</div>`)],
    { farbe: '#4f5f8f', start: m ? G.findIndex(x => x[0] === m.g) + 1 : +id ? id - 1 : 0, pfad: '#/training', name: tr('Reihe') });
  $('#off').onclick = e => alleSpeichern(e.target, ['stille-48', 'gong-48', 'meer', ...G.map(x => 'med-' + x[0])]);
  if (m) { history.replaceState(null, '', '#/training/' + m.id); sitzung(m); }
};

/* ---------- Yoga und Chi Gong: animierte Figur, Anleitung mit Stimme ---------- */
S.bewegung = id => {
  document.title = tr('Yoga und Chi Gong | Buddhismus verstehen'); const m = BEWEGUNG.find(x => x.id === id), G = BEWEGGRUPPEN, von = g => BEWEGUNG.filter(t => t.g === g), da = g => von(g).filter(t => z.training[t.id]).length, kl = m => FIGUR.klein(m.bild, m.g);
  deck([`<div class="kopfbild">${ART.scene('weg')}</div><div class="spalte"><header class="lkopf"><div class="deva"><span lang="pi-Deva">कायगतासति</span><span lang="pi">Kāyagatāsati</span></div><h1 tabindex="-1">${tr`Yoga und Chi Gong`}</h1><p class="lead">${tr`Kāyagatāsati heißt Achtsamkeit, die im Körper wohnt. Schau der Figur zu, hör auf die Stimme und beweg dich im Takt deines Atems.`}</p></header>${wink()}<div class="reihen">${G.map(([g, n], i) => `<a class="med chk" href="#/bewegung/${i + 2}"><span class="figrund">${kl(von(g)[1])}</span><span><b>${n}</b><span class="klein">${tr`${von(g).length} Übungen${da(g) ? tr`, ${da(g)} schon gemacht` : ''}`}</span></span></a>`).join('')}</div>
      <p>${tr`Der Buddha empfahl, den Körper im Gehen, Stehen, Sitzen und Liegen wach zu spüren (MN 10). Yoga kommt aus Indien, Chi Gong aus China. Beide sind eigene Wege und nicht Lehre des Buddha, aber gute Freunde der Achtsamkeit.`}</p><p>${tr`<b>Rechts ist, wo du auf dem Bildschirm rechts siehst.</b> Die Figur macht alles wie ein Spiegel mit. Dehne nur so weit, dass der Atem ruhig bleibt. Wenn etwas wehtut, hör auf. Nach einer Operation, in der Schwangerschaft oder bei Beschwerden frag vorher in deiner Praxis nach.`}</p><p><button class="knopf still" id="off">${tr`Alle Übungen offline speichern`}</button></p></div>`,
    ...G.map(([g, n, t]) => `<div class="breit" style="--hue:${von(g)[0].farbe}"><header class="lkopf"><h2>${n}</h2><p class="spalte" style="margin-inline:0">${t}</p></header><div class="medliste uebungen figliste">${von(g).map(m => `<a class="med" href="#/bewegung/${m.id}"><span class="figrund">${kl(m)}${z.training[m.id] ? `<i>${IC.haken}</i>` : ''}</span><span><b>${m.titel}</b>${m.fremd ? `<span class="fremd" lang="${g === 'yoga' ? 'sa' : 'zh-Latn'}">${m.fremd}</span>` : ''}<span class="klein">${m.kurz} <span style="white-space:nowrap">${tr`${m.minuten[0]}${m.minuten[1] ? ` ${tr`bis ${m.minuten[m.minuten.length - 1]}`}` : ''} Minuten.`}</span>${z.training[m.id] ? `<span class="sr"> ${tr`Schon gemacht.`}</span>` : ''}</span></span></a>`).join('')}</div></div>`)],
    { farbe: '#8a4a74', start: m ? G.findIndex(x => x[0] === m.g) + 1 : +id ? id - 1 : 0, pfad: '#/bewegung', name: tr('Reihe') });
  $('#off').onclick = e => alleSpeichern(e.target, ['stille-48', 'gong-48', 'meer', ...G.map(x => 'med-' + x[0])]);
  if (m) { history.replaceState(null, '', '#/bewegung/' + m.id); sitzung(m); }
};

let sitzungZu = null;
function sitzung(m) {
  const turnt = m.g === 'yoga' || m.g === 'qigong', reihe = turnt ? BEWEGUNG : TRAINING, heim = !m.teile ? '#/meditation' : turnt ? '#/bewegung' : '#/training';
  const N = 27, d = document.createElement('div'); d.className = turnt ? 'sitz turnt' : 'sitz'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', m.titel);
  d.style.background = `color-mix(in srgb,${m.farbe} 42%,#0e1126)`;
  const perlen = Array.from({ length: N }, (_, i) => { const a = (i + .5) / N * Math.PI * 2 - Math.PI / 2; return `<circle class="perle" cx="${(Math.cos(a) * 176).toFixed(1)}" cy="${(Math.sin(a) * 176).toFixed(1)}" r="11" fill="#ffffff2b"/>`; }).join('');
  d.innerHTML = `<div class="oben"><button class="x">${tr`${IC.zu}Beenden`}</button><div class="reihe" style="gap:0"><button class="st"></button><button class="to"></button></div></div><svg class="mala" viewBox="-205 -205 410 440"><circle r="176" fill="none" stroke="#ffffff33" stroke-width="2"/>${perlen}<path d="M0,-176" /><g transform="translate(0 192)"><circle r="15" fill="#f29a3c"/><path d="M-7,13L-11,42M0,15V44M7,13L11,42" stroke="#f29a3c" stroke-width="4" stroke-linecap="round"/></g>${turnt ? '<g class="buehne"></g>' : ''}<g class="spul" hidden><circle class="ring" r="176" fill="none" stroke="transparent" stroke-width="62"/><text class="uhrzeit" y="146" text-anchor="middle"></text><circle class="knauf" r="17" tabindex="0" role="slider" aria-label="${tr`Stelle in der Meditation`}" aria-valuemin="0"/></g>${turnt ? '' : `<g transform="translate(0 34)"><g class="atmen"><circle cy="-34" r="122" fill="#fff" opacity=".07"/><circle cy="-34" r="94" fill="#fff" opacity=".07"/>${ART.lotus(1.12)}</g></g>`}</svg><div class="mitte" style="display:grid;justify-items:center;gap:14px;width:100%"></div><div class="grund"><div class="gwahl" role="group" aria-label="${tr`Hintergrundgeräusch`}">${Object.entries(GERAEUSCH).map(([n, i]) => `<button class="chip gr" data-g="${n}">${I(i)}${tr(n)}</button>`).join('')}</div><div class="gzeile"><button class="gan"></button><input type="range" min="0" max="100" aria-label="${tr`Lautstärke der Geräusche`}"></div></div>`;
  const mitte = $('.mitte', d), weg = dialog(d), ps = $$('.perle', d); let min = m.minuten[0], lauft = false, zeit = 0, letzte = 0, raf, schritt = -1, lock = null, schluss = false, mitSpur = false, vorbei = false, reden = [];
  const spur = m.spur || 'med-' + m.id, Z0 = ZEITEN[spur] || [], Z = m.teile ? m.teile.map(i => Z0[i]) : Z0, zurueck = m.teile ? `${heim}/${(turnt ? BEWEGGRUPPEN : TRAINGRUPPEN).findIndex(x => x[0] === m.g) + 2}` : heim; lade(spur).catch(() => {});
  const figur = turnt && FIGUR.buehnenfigur($('.buehne', d), m.g, ruhig.matches); let vorRaf = 0;
  let dauer = [], ges = 0; const plane = () => { const rede = i => Z[i] ? Z[i][1] - Z[i][0] : 0, fest = x => x[2] !== undefined, su = m.schritte.reduce((a, x) => a + (fest(x) ? 0 : x[0]), 0), rest = min * 60 - m.schritte.reduce((a, x, i) => a + (fest(x) ? rede(i) + .3 + x[2] : 0), 0); dauer = m.schritte.map((x, i) => fest(x) ? rede(i) + .3 + x[2] : Math.max(x[0] / su * rest, Z[i] ? rede(i) + (i ? 2.5 : 5) : 0)); ges = dauer.reduce((a, x) => a + x, 0); };
  const baue = async () => {
    const [st, q, go] = await Promise.all(['stille-48', spur, 'gong-48'].map(rahmen)), B = spurBau(st); let t = 0;
    reden = m.schritte.map((_, i) => { B.bis(t + (i ? .3 : 2.5)); const a = B.t; if (Z[i]) B.dazu(q, ...Z[i]); t += dauer[i]; return [a, B.t]; });
    B.bis(ges); if (!m.schlaf) B.dazu(go); return B.url();
  };
  const knoepfe = () => { $('.to', d).innerHTML = z.ton ? IC.ton + tr('Klang an') : IC.stumm + tr('Klang aus'); $('.st', d).innerHTML = IC.stimme + (z.vorlesen ? tr('Stimme an') : tr('Stimme aus')); };
  const wach = async () => { if (mitSpur && z.vorlesen && !turnt) /* wer mitturnt, braucht das Bild */ return lock?.release?.().catch(() => {}); try { lock = await navigator.wakeLock?.request('screen'); } catch (e) { /* nicht erlaubt */ } };
  const aufraeumen = () => { schluss = true; lauft = false; cancelAnimationFrame(raf); cancelAnimationFrame(vorRaf); halt(); rauschen(false, true); lock?.release?.().catch(() => {}); document.removeEventListener('visibilitychange', sicht); weg(); sitzungZu = null; };
  const sicht = () => { if (!document.hidden && lauft) wach(); }; document.addEventListener('visibilitychange', sicht);
  sitzungZu = aufraeumen; const raus = () => { aufraeumen(); if (m.teile) { history.replaceState(null, '', zurueck); S[turnt ? 'bewegung' : 'training'](zurueck.split('/')[2]); } else { history.replaceState(null, '', '#/meditation'); S.meditation(); } };
  $('.x', d).onclick = raus; d.onkeydown = e => { if (e.key === 'Escape') raus(); };
  $('.to', d).onclick = () => { z.ton = !z.ton; sichern(); knoepfe(); if (z.ton) klang(); }; $('.st', d).onclick = () => { z.vorlesen = !z.vorlesen; sichern(); knoepfe(); if (lauft) wach(); }; knoepfe();
  /* Geräusche: wählen, an und aus, Lautstärke */
  const G = $('.grund', d), regler = $('input', G); regler.value = Math.round(z.laut * 100);
  const gzeig = () => { const still = z.grund === 'Stille', an = !still && !z.grundAus; $$('.gr', G).forEach(c => c.setAttribute('aria-pressed', c.dataset.g === z.grund)); $('.gan', G).innerHTML = I(GERAEUSCH[z.grund]) + (still ? tr('Stille') : `${tr(z.grund)} ${tr(an ? 'an' : 'aus')}`); $('.gan', G).setAttribute('aria-pressed', an); regler.disabled = !an; G.classList.toggle('mit', an); };
  const gmitte = () => { const w = $('.gwahl', G), c = $(`[data-g="${z.grund}"]`, w); w.scrollLeft = c.offsetLeft - (w.clientWidth - c.offsetWidth) / 2; };
  const ghoer = () => rauschen(true); /* auch in der Pause zu hören, damit sich Klang und Lautstärke einstellen lassen */
  $$('.gr', G).forEach(c => c.onclick = () => { z.grund = c.dataset.g; z.grundAus = false; sichern(); gzeig(); ghoer(); });
  $('.gan', G).onclick = () => { if (z.grund === 'Stille') return; z.grundAus = !z.grundAus; sichern(); gzeig(); ghoer(); };
  regler.oninput = () => { z.laut = regler.value / 100; mischen(); ghoer(); }; regler.onchange = sichern;
  /* Spulen entlang der Perlen */
  const sp = $('.spul', d), knauf = $('.knauf', d); let zieht = null; const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  const male = an => { ps.forEach((p, i) => p.setAttribute('fill', i < Math.floor(an * N + .001) ? '#f2b35c' : '#ffffff2b')); const a = an * Math.PI * 2; knauf.setAttribute('cx', (Math.sin(a) * 176).toFixed(1)); knauf.setAttribute('cy', (-Math.cos(a) * 176).toFixed(1)); const t = `${mmss(an * ges)} / ${mmss(ges)}`, u = $('.uhrzeit', d); if (u.textContent !== t) { u.textContent = t; knauf.setAttribute('aria-valuemax', Math.round(ges)); knauf.setAttribute('aria-valuenow', Math.round(an * ges)); knauf.setAttribute('aria-valuetext', t.replace('/', tr('von'))); } };
  const spule = t => { t = Math.max(0, Math.min(ges - 1, t)); const r = reden.find(x => t > x[0] && t < x[1]); if (r) t = Math.max(0, r[0] - .1); if (mitSpur) stimmeEl.currentTime = t; letzte = performance.now(); takt(t); };
  const winkel = e => { const m = $('.mala', d).getScreenCTM(), x = (e.clientX - m.e) / m.a, y = (e.clientY - m.f) / m.d; return (Math.atan2(x, -y) / (Math.PI * 2) + 1) % 1; };
  sp.addEventListener('pointerdown', e => { if (vorbei || sp.hasAttribute('hidden')) return; e.preventDefault(); try { sp.setPointerCapture(e.pointerId); } catch (f) { /* ohne Fang */ } zieht = winkel(e); d.classList.add('zieht'); summ(8); male(zieht); });
  sp.addEventListener('pointermove', e => { if (zieht === null) return; const w = winkel(e); zieht = Math.abs(w - zieht) > .5 ? (zieht > .5 ? .999 : 0) : w; male(zieht); });
  const loslassen = ok => { if (zieht === null) return; const t = zieht * ges; zieht = null; d.classList.remove('zieht'); if (ok && !vorbei) { spule(t); if (!z.gespult) { z.gespult = 1; sichern(); } } else male(Math.min(1, zeit / ges)); };
  sp.addEventListener('pointerup', () => loslassen(true)); sp.addEventListener('pointercancel', () => loslassen(false)); sp.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  knauf.onkeydown = e => { const w = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10, PageUp: 60, PageDown: -60 }[e.key]; if (w && !vorbei) { e.preventDefault(); spule(zeit + w); } };
  const vor = () => { gzeig(); gmitte(); bereite(z.grund); mitte.innerHTML = `<h2 style="text-align:center">${m.titel}</h2><p>${m.hinweis || m.kurz}</p><div class="reihe" role="group" aria-label="${tr`Dauer`}">${m.minuten.map(x => `<button class="chip" aria-pressed="${x === min}">${tr`${x} Minuten`}</button>`).join('')}</div><button class="knopf kn">${tr`Beginnen`}</button>`; $$('.chip', mitte).forEach((c, i) => c.onclick = () => { min = m.minuten[i]; $$('.chip', mitte).forEach((e, j) => e.setAttribute('aria-pressed', i === j)); }); $('.kn', mitte).onclick = los; $('.kn', mitte).focus({ preventScroll: true });
    /* Vorschau: die Hauptbewegung läuft, bis es losgeht */
    if (turnt) { const t0 = performance.now(), lauf = t => { figur.zeig(m.vor, BEWEGUNGEN[m.vor], Math.max(0, t - t0) / 1000); if (!ruhig.matches) vorRaf = requestAnimationFrame(lauf); }; lauf(t0); } };
  const stand = an => { if (vorbei || schluss) return; lauft = an; d.classList.toggle('pause', !an); d.classList.toggle('ruhe', an); if (!an) gmitte(); $('.kn', mitte).textContent = an ? 'Pause' : tr('Weiter'); rauschen(an); if (an) { wach(); if (!mitSpur) { letzte = performance.now(); raf = requestAnimationFrame(uhr); } } else lock?.release?.().catch(() => {}); };
  const los = async () => {
    plane(); klang(); cancelAnimationFrame(vorRaf); d.classList.add('ruhe'); sp.removeAttribute('hidden'); male(0); if (m.schlaf) d.classList.add('schlaf'); mitte.innerHTML = `<div class="ich"></div><div class="ansage" aria-live="polite"><span>${tr`Die Stimme wird geladen …`}</span></div><button class="knopf kn" disabled>Pause</button>`;
    const K = $('.kn', mitte); K.onclick = () => { if (mitSpur) { if (stimmeEl.paused) stimmeEl.play(); else stimmeEl.pause(); } else stand(!lauft); };
    const a = $('.atmen', d); if (a) { a.style.animation = 'none'; a.getBoundingClientRect(); a.style.animation = ''; }
    try { const url = await baue(); if (schluss) return URL.revokeObjectURL(url); mitSpur = true; await spielLang({ url, titel: m.titel, art: turnt ? (m.g === 'yoga' ? 'Yoga' : tr('Chi Gong')) : tr('Geführte Meditation'), takt, stand, ende: () => fertig() }); }
    catch (e) { if (schluss) return; halt(); mitSpur = false; if (!navigator.onLine) toast(tr('Die Stimme ist offline noch nicht gespeichert')); stand(true); }
    K.disabled = false; if (!z.gespult) toast(tr('Zieh am Kreis zum Spulen. Mit Pause öffnest du die Einstellungen.'));
  };
  const uhr = t => { if (!lauft || schluss || mitSpur) return; zeit += Math.max(0, t - letzte) / 1000; letzte = t; takt(zeit); if (!vorbei) raf = requestAnimationFrame(uhr); };
  const takt = t => {
    if (schluss) return; zeit = t; const an = Math.min(1, zeit / ges);
    if (mitSpur) { const v = zeit >= ges ? z.ton : z.vorlesen || !reden.some(x => zeit >= x[0] - .1 && zeit <= x[1] + .1); if (stimmeEl.volume !== +v) stimmeEl.volume = +v; }
    if (vorbei) return;
    if (zieht === null) male(an);
    let s = 0, acc = 0; for (; s < dauer.length - 1; s++) { acc += dauer[s]; if (zeit < acc) break; }
    if (s !== schritt) { schritt = s; $('.ansage', mitte).innerHTML = `<span>${m.schritte[s][1]}</span>`; if (m.g === 'pme') { const an = !!m.schritte[s][3]; d.classList.toggle('spann', an); $('.ich', mitte).textContent = an ? tr('anspannen') : s ? tr('loslassen') : ''; } }
    if (turnt) { const b = m.schritte[s][3], w = figur.zeig(b, BEWEGUNGEN[b], t), i = $('.ich', mitte); if (i.textContent !== w) i.textContent = w; }
    if (m.schlaf) d.style.filter = `brightness(${1 - Math.min(.8, an)})`;
    if (m.atem) { const i = zeit % 10 < 4 ? tr('einatmen') : tr('ausatmen'); if ($('.ich', mitte).textContent !== i) $('.ich', mitte).textContent = i; }
    if (an >= 1) fertig();
  };
  const fertig = () => { if (vorbei || schluss) return; vorbei = true; lauft = false; rauschen(false); G.hidden = true; zieht = null; sp.setAttribute('hidden', ''); if (!mitSpur && !m.schlaf) klang(true); z.sitzungen++; z.minuten += min; if (m.teile) z.training[m.id] = 1; d.classList.remove('spann'); sichern(); const nach = m.teile && reihe[reihe.indexOf(m) + 1]; lock?.release?.().catch(() => {}); ps.forEach(p => p.setAttribute('fill', '#f2b35c')); mitte.innerHTML = m.schlaf ? `<button class="knopf kn still">${tr`Schließen`}</button>` : `<h2>${turnt ? tr('Schön gemacht') : tr('Danke fürs Sitzen')}</h2><p>${tr`${min} Minuten. ${turnt ? tr('Spür noch einen Atemzug nach, bevor du weitergehst.') : tr('Bleib noch einen Atemzug, bevor du aufstehst.')}`}</p><div class="reihe" style="justify-content:center"><button class="knopf kn">${tr`Fertig`}</button>${nach && nach.g === m.g ? `<a class="knopf still" href="${heim}/${nach.id}">${tr`Weiter: ${nach.titel}`}</a>` : ''}</div>`; $('.kn', mitte).onclick = raus; $('.kn', mitte).focus({ preventScroll: true }); };
  vor();
}

S.gelassenheit = teil => {
  document.title = tr('Gelassenheit | Buddhismus verstehen');
  if (teil === 'fall') return fallbogen();
  deck([`<div class="kopfbild">${ART.scene('gelassen')}</div><div class="spalte"><header class="lkopf"><div class="deva"><span lang="pi-Deva">उपेक्खा</span><span lang="pi">Upekkhā</span></div><h1 tabindex="-1">${tr`Gelassen mit schwierigen Menschen`}</h1><p class="lead">${tr`Nachbarn, frühere Partner, Bekannte, die Kraft kosten: Du kannst sie nicht ändern. Was sie in dir auslösen, kannst du üben.`}</p></header><a class="akut" href="#/meditation/akut"><span><h2>${tr`Es kocht gerade?`}</h2><span>${tr`Zwei Minuten atmen, bevor du antwortest.`}</span></span>${lotus()}</a>${wink()}</div>`,
    blatt(`<div class="teil zeig"><h2>${tr`Eine Situation durcharbeiten`}</h2><p>${tr`Acht kurze Schritte, von „Was ist passiert?“ bis „Was tue ich jetzt?“. Am Ende hast du einen klaren nächsten Schritt.`}</p><a class="knopf" href="#/gelassenheit/fall">${tr`Situation durcharbeiten`}</a><div id="faelle" style="margin-top:20px"></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Fünf Wege aus dem Groll`}</h2><p>${tr`Der Buddha nennt fünf Möglichkeiten, wenn jemand Groll in dir weckt. Du brauchst nur eine, die heute passt.`}</p><div class="tool" data-f></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Das Wasser suchen`}</h2><p>${tr`Sāriputta, einer der wichtigsten Schüler, vergleicht den Umgang mit schwierigen Menschen mit Durst auf einer heißen Straße. Wo findest du bei diesem Menschen noch etwas Trinkbares?`}</p><div data-w></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Trockenübung`}</h2><p>${tr`Vier Situationen, wie sie jede Woche vorkommen. Was würdest du tun? Hier kostet ein Fehlgriff nichts.`}</p><div class="szene"></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Nachricht prüfen`}</h2><p>${tr`Bevor du auf „Senden“ tippst: die fünf Prüfsteine für gute Rede.`}</p><div data-r></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Sieben Tage Gelassenheit`}</h2><p>${tr`Jeden Tag ein kleiner Schritt. Tippe auf das Blatt, wenn du ihn gemacht hast. Ein Tag Pause ist kein Rückschritt.`}</p><ol class="plan">${PLAN.map((p, i) => `<li><button class="blatt" aria-pressed="${!!z.plan[i]}" aria-label="${tr`Tag ${i + 1} erledigt`}"><svg viewBox="-13 -7 26 36"><path d="${BLATT}" fill="currentColor"/><text x="0" y="11" text-anchor="middle">${i + 1}</text></svg></button><div><h3>${p[0]}</h3><p style="margin:.2em 0 .4em">${p[1]}</p><a href="${p[2]}">${p[3]}</a></div></li>`).join('')}</ol></div>`),
    blatt(`<div class="teil zeig"><div class="grenze"><h3>${tr`Gelassenheit heißt nicht, alles hinzunehmen`}</h3><p>${tr`Du darfst Nein sagen, Kontakt abbrechen, dir rechtlichen Rat holen oder die Polizei rufen. Loslassen betrifft den Groll, nicht deine Grenzen.`}</p></div></div>`)],
    { farbe: '#2b6573', start: teil === 'nachricht' ? 5 : +teil ? teil - 1 : 0, pfad: '#/gelassenheit' });
  wischer($('[data-f]'), WEGE.map(w => `<div class="station"><h3>${w[0]}</h3><p class="klein" lang="pi">${w[1]}</p><p>${w[2]}</p><p class="klein">${w[3]}</p></div>`), WEGE.map(w => w[0]));
  T.rede($('[data-r]')); T.reiter($('[data-w]'), { items: [
    [tr('Harte Taten, gute Worte'), `<p>${tr`Ein Mönch findet am Weg einen Lumpen. Er tritt ihn fest, reißt das brauchbare Stück ab und geht weiter. <b>Nimm das Gute an dem, was dieser Mensch sagt</b>, und lass den Rest liegen.`}</p>`],
    [tr('Harte Worte, gute Taten'), `<p>${tr`Ein Teich ist voller Algen. Wer Durst hat, schiebt sie mit den Händen zur Seite und trinkt. <b>Achte auf das, was dieser Mensch tut</b>, nicht auf seinen Ton.`}</p>`],
    [tr('Nur selten ein lichter Moment'), `<p>${tr`In einem Hufabdruck steht ein wenig Wasser. Man kniet sich hin und trinkt vorsichtig, um es nicht aufzuwühlen. <b>Erinnere dich an die seltenen guten Augenblicke.</b>`}</p>`],
    [tr('Gar nichts zu finden'), `<p>${tr`Ein Schwerkranker liegt allein auf einer einsamen Straße. <b>Hier bleibt nur Mitgefühl</b>: Möge er einen Weg heraus finden. Das darfst du auch aus sicherer Entfernung wünschen.`}</p>`] ] });
  $$('.blatt').forEach((b, i) => b.onclick = () => { z.plan[i] = !z.plan[i]; b.setAttribute('aria-pressed', z.plan[i]); sichern(); if (z.plan[i]) { summ(20); if (PLAN.every((_, j) => z.plan[j])) { klang(); toast(tr('Sieben Tage. Gut gemacht.')); } } });
  szenen($('.szene')); faelle();
};
function szenen(el) {
  const W = SZENEN.map(s => mische(s.wahl));
  const B = wischer(el, SZENEN.map((s, i) => `<div class="sb">${ART.scene(s.bild).replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true"')}</div><div class="si"><p class="klein">${tr`Situation ${i + 1} von ${SZENEN.length}`}</p><h3 style="margin:.2em 0 .5em">${s.titel}</h3><p>${s.text}</p>${W[i].map(x => `<button class="wahl">${x[0]}</button>`).join('')}<div class="erkl" aria-live="polite"></div></div>`), SZENEN.map(s => s.titel));
  $$('.sl', el).forEach((e, i) => { const w = W[i], k = $$('.wahl', e); k.forEach((b, j) => b.onclick = () => { k.forEach(c => c.classList.remove('gut', 'schlecht')); b.classList.add(w[j][2] ? 'gut' : 'schlecht'); $('.erkl', e).innerHTML = `<p><b>${[tr('Der zweite Pfeil.'), tr('Verständlich.'), tr('Ein gelassener Weg.')][w[j][2]]}</b> ${w[j][1]}</p><div class="reihe"><button class="knopf">${i < SZENEN.length - 1 ? tr('Nächste Situation') : tr('Von vorn')}</button><span class="klein">${tr`Oder probier eine andere Antwort.`}</span></div>`; $('.erkl button', e).onclick = () => B.geh((i + 1) % SZENEN.length); }); });
}
const FELDER = [['fakt', tr('Erster Pfeil')], ['deutung', tr('Zweiter Pfeil')], ['koerper', tr('Im Körper')], ['muss', tr('Mein „Muss“')], ['hand', tr('In meiner Hand')], ['weg', tr('Mein Weg heute')], ['schritt', tr('Nächster Schritt')]];
function faelle() {
  const e = $('#faelle'); if (!e) return; e.innerHTML = z.faelle.length ? `<h3 style="margin:10px 0">${tr`Deine bisherigen Situationen`}</h3>${z.faelle.map((f, i) => `<details class="fallkarte"><summary>${esc(f.wer || tr('Ohne Namen'))}, ${new Date(f.am).toLocaleDateString(tr('de-DE'), { day: 'numeric', month: 'long' })}</summary><dl>${FELDER.filter(x => f[x[0]]).map(x => `<dt>${x[1]}</dt><dd>${esc(f[x[0]])}</dd>`).join('')}<dt>${tr`Anspannung`}</dt><dd>${tr`von ${f.vorher} auf ${f.nachher}`}</dd></dl><button class="chip" data-d="${i}">${tr`Löschen`}</button></details>`).reverse().join('')}` : '';
  $$('[data-d]', e).forEach(b => b.onclick = () => { if (b.dataset.sicher) { z.faelle.splice(+b.dataset.d, 1); sichern(); faelle(); toast(tr('Gelöscht')); } else { b.dataset.sicher = 1; b.textContent = tr('Wirklich löschen?'); } });
}
let fall = null;
function fallbogen() {
  fall = fall || { vorher: 6, nachher: 4 }; let s = 0;
  setze(`<div class="leiste" style="transform:none;display:none"></div><div class="spalte" style="padding:30px 0 60px"><a class="klein" href="#/gelassenheit">${tr`Zurück zu Gelassenheit`}</a><div class="punkte" style="margin-top:12px">${Array(9).fill('<button tabindex="-1"></button>').join('')}</div><div id="sch"></div><div class="stnav"><button class="pfeilkn" id="zur" aria-label="${tr`Zurück`}">${IC.links}</button><button class="knopf" id="wei">${tr`Weiter`}</button></div><p class="klein" style="margin-top:26px">${tr`Nur du siehst das. Es bleibt auf diesem Gerät und verlässt es nicht.`}</p></div>`, '#2b6573');
  const feld = (k, p, r = 4) => `<textarea rows="${r}" data-k="${k}" aria-label="${p}" placeholder="${p}">${esc(fall[k])}</textarea>`;
  const chips = (k, l) => `<div class="reihe" style="gap:8px;margin-bottom:14px">${l.map(x => `<button class="chip" data-c="${k}" aria-pressed="${fall[k] === x}">${x}</button>`).join('')}</div>`;
  const pegel = k => `<div class="pegel">${fall[k]}</div><input type="range" min="0" max="10" value="${fall[k]}" data-k="${k}" aria-label="${tr`Anspannung von 0 bis 10`}"><div class="klein" style="display:flex;justify-content:space-between"><span>${tr`ruhig`}</span><span>${tr`kaum auszuhalten`}</span></div>`;
  const B = [
    () => `<h2>${tr`Um wen geht es?`}</h2><p>${tr`Ein Spitzname oder Kürzel reicht.`}</p>${chips('wer', [tr('Nachbar'), tr('Nachbarin'), tr('Ex-Partner'), tr('Ex-Partnerin'), tr('Familie'), tr('Bekannte'), tr('Arbeit')])}<input type="text" data-k="wer" value="${esc(fall.wer)}" aria-label="${tr`Name oder Kürzel`}" placeholder="${tr`Oder eigenes Kürzel`}"><p style="margin-top:1.4em"><b>${tr`Wie angespannt bist du gerade?`}</b></p>${pegel('vorher')}`,
    () => `<h2>${tr`Was ist passiert?`}</h2><p>${tr`Der erste Pfeil. Schreib nur, was eine Kamera aufgenommen hätte.`}</p>${feld('fakt', tr('Er hat … Sie schrieb …'))}`,
    () => `<h2>${tr`Was erzählst du dir dazu?`}</h2><p>${tr`Der zweite Pfeil. Hier darf alles stehen, auch das Ungerechte. Achte auf „immer“, „nie“ und „mit Absicht“.`}</p>${feld('deutung', tr('Das heißt doch, dass …'))}`,
    () => `<h2>${tr`Wo spürst du es?`}</h2><p>${tr`Leg kurz eine Hand auf die Stelle und atme dreimal dorthin.`}</p>${chips('koerper', [tr('Kiefer'), tr('Hals'), tr('Brust'), tr('Bauch'), tr('Schultern'), tr('Hände'), tr('Überall'), tr('Nirgends')])}`,
    () => `<h2>${tr`Wie lautet dein „Muss“?`}</h2><p>${tr`Das ist der Durst, an dem das Leiden hängt. „Sie muss einsehen …“, „Er darf nicht …“, „Ich muss …“`}</p>${feld('muss', tr('Er oder sie muss …'), 3)}<p style="margin-top:1em">${tr`Lies den Satz laut. Und dann so: „Ich wünsche mir, dass …“ Merkst du einen Unterschied?`}</p>`,
    () => `<h2>${tr`Was liegt in deiner Hand?`}</h2><p>${tr`Nicht in deiner Hand: seine Meinung, ihr Ton, die Vergangenheit. In deiner Hand: was du sagst, wie nah du jemanden lässt, was du als Nächstes tust.`}</p>${feld('hand', tr('Ich kann …'))}`,
    () => `<h2>${tr`Welcher Weg passt heute?`}</h2><p>${tr`Fünf Wege aus dem Groll. Einer genügt.`}</p>${WEGE.map(w => `<button class="wahl" data-c="weg" data-v="${w[0]}" aria-pressed="${fall.weg === w[0]}"><b>${w[0]}.</b> ${w[2]}</button>`).join('')}`,
    () => `<h2>${tr`Dein nächster Schritt`}</h2><p>${tr`Klein, konkret und heute oder morgen machbar. Auch „Ich antworte erst am Freitag“ oder „Ich sage Nein“ ist ein Schritt.`}</p>${feld('schritt', tr('Ich werde …'), 3)}<p style="margin-top:1.4em"><b>${tr`Wie angespannt bist du jetzt?`}</b></p>${pegel('nachher')}`,
    () => `<h2>${+fall.nachher < +fall.vorher ? tr('Etwas leichter') : tr('Du hast hingeschaut')}</h2><p>${+fall.nachher < +fall.vorher ? tr`Von ${fall.vorher} auf ${fall.nachher}. Der Mensch ist noch derselbe. Dein Griff ist lockerer.` : tr('Die Anspannung ist noch da, und das ist in Ordnung. Manches braucht mehr als einen Durchgang. Vielleicht tut dir jetzt Bewegung gut oder ein Gespräch.')}</p><dl class="uebers tool">${FELDER.filter(x => fall[x[0]]).map(x => `<dt>${x[1]}</dt><dd>${esc(fall[x[0]])}</dd>`).join('') || `<dd>${tr`Du hast nichts aufgeschrieben. Auch das Nachdenken zählt.`}</dd>`}</dl><p class="reihe"><a href="#/meditation/schwierig">${tr`Dazu passt: Dem schwierigen Menschen begegnen`}</a></p>`
  ];
  const zeig = fokus => {
    $('#sch').innerHTML = `<div class="schritt">${B[s]()}</div>`; $$('.punkte button').forEach((p, k) => { p.className = k < s ? 'war' : k === s ? 'ist' : ''; p.setAttribute('aria-label', tr`Schritt ${k + 1}`); p.onclick = () => { if (k < s) { s = k; zeig(1); } }; });
    $('#zur').style.visibility = s ? '' : 'hidden'; $('#wei').textContent = s === 8 ? tr('Speichern') : tr('Weiter');
    $$('[data-k]').forEach(e => e.oninput = () => { fall[e.dataset.k] = e.value; const p = e.type === 'range' && $('.pegel'); if (p) p.textContent = e.value; if (e.dataset.k === 'wer') $$('[data-c=wer]').forEach(c => c.setAttribute('aria-pressed', c.textContent === e.value)); });
    $$('[data-c]').forEach(c => c.onclick = () => { const k = c.dataset.c; fall[k] = c.dataset.v || c.textContent; $$(`[data-c=${k}]`).forEach(o => { o.setAttribute('aria-pressed', o === c); if (o.dataset.v) o.classList.toggle('gut', o === c); }); const i = $(`input[data-k=${k}]`); if (i) i.value = fall[k]; });
    const g = $('.wahl[aria-pressed=true]'); if (g) g.classList.add('gut');
    if (fokus) { const h = $('#sch h2'); h.tabIndex = -1; h.focus({ preventScroll: true }); scrollTo({ top: 0, behavior: ruhig.matches ? 'auto' : 'smooth' }); }
  };
  let t0 = null; const sch = $('#sch').parentElement;
  sch.addEventListener('touchstart', e => t0 = e.target.closest('input,textarea') ? null : [e.touches[0].clientX, e.touches[0].clientY], { passive: true });
  sch.addEventListener('touchend', e => { if (!t0) return; const x = e.changedTouches[0].clientX - t0[0], y = e.changedTouches[0].clientY - t0[1]; if (Math.abs(x) < 60 || Math.abs(y) > Math.abs(x)) return; if (x < 0 && s < 8) { s++; zeig(1); } if (x > 0 && s) { s--; zeig(1); } });
  $('#zur').onclick = () => { s--; zeig(1); };
  $('#wei').onclick = () => { if (s < 8) { s++; zeig(1); return; } z.faelle.push({ ...fall, am: Date.now() }); const ok = sichern(); fall = null; klang(); location.hash = '#/gelassenheit'; toast(ok ? tr('Gespeichert, nur auf diesem Gerät') : tr('Speichern ist in diesem Browser nicht möglich')); };
  zeig();
}

/* Kartenstapel: links wischen nimmt die nächste, rechts holt die vorige zurück, Tippen dreht um */
let stapel = null, oben = 0;
/* Der Reihe nach: erst das Dhammapada nach Versnummer, dann die übrigen Lehrreden */
const versNr = c => +(c[1].match(/Dhammapada (\d+)/) || [0, 1e4])[1];
const gereiht = () => [...KARTEN].sort((a, b) => versNr(a) - versNr(b));
function kartenstapel(el) {
  const reihe = () => z.kartenfolge === 'reihe';
  if (!stapel) { stapel = reihe() ? gereiht() : mische(KARTEN); oben = reihe() ? z.kartenort || 0 : 0; } const n = KARTEN.length, k = i => stapel[(i % n + n) % n];
  const html = c => `<span><i class="v"><span class="kb">${ART.scene(c[3]).replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true"')}</span><span class="kt"><b>${c[0]}</b><small>${c[1]}</small></span></i><i class="h" aria-hidden="true">${lotus()}<span>${c[2]}</span></i></span>`;
  el.innerHTML = `<div class="kfolge" role="group" aria-label="${tr`Reihenfolge`}"><button class="chip" data-f="mix"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h3.500c2 0 3.200 1 4.300 2.600l2.600 4.300c1 1.700 2.300 2.600 4.300 2.600H21M3 16.500h3.500c1.500 0 2.600-.6 3.500-1.600M13.900 8.600C14.900 7.600 16 7 17.700 7H21M18.500 4.300 21.200 7l-2.700 2.700M18.500 13.800l2.700 2.700-2.700 2.700"/></svg>${tr`Mischen`}</button><button class="chip" data-f="reihe">${tr`Der Reihe nach`}</button></div><div class="stapel"></div><div class="stnav"><button class="pfeilkn" aria-label="${tr`Vorige Karte`}">${IC.links}</button><span class="klein" aria-live="polite"></span><button class="pfeilkn" aria-label="${tr`Nächste Karte`}">${IC.rechts}</button></div>`;
  const st = $('.stapel', el), [v, w] = $$('.pfeilkn', el); let fliegt = false;
  const male = von => {
    if (reihe()) { z.kartenort = (oben % n + n) % n; sichern(); }
    st.innerHTML = [2, 1].map(d => `<div class="ziehen unter u${d}" aria-hidden="true">${html(k(oben + d))}</div>`).join('') + `<button class="ziehen" aria-label="${tr`Weisheitskarte, tippen zum Umdrehen`}">${html(k(oben))}</button>`;
    $('.klein', el).textContent = tr`${(oben % n + n) % n + 1} von ${n}`; const c = $('button.ziehen', st); let x0 = null, y0, t0, dx = 0, gezogen = false;
    if (von) { c.style.transition = 'none'; c.style.transform = `translateX(${von * 120}%) rotate(${von * 16}deg)`; c.getBoundingClientRect(); c.style.transition = ''; c.style.transform = ''; }
    c.onpointerdown = e => { if (fliegt) return; x0 = e.clientX; y0 = e.clientY; t0 = e.timeStamp; dx = 0; gezogen = false; c.setPointerCapture(e.pointerId); };
    c.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(dx) > 8) { gezogen = true; c.style.transition = 'none'; c.style.transform = `translate(${dx}px,${Math.abs(dx) * .06}px) rotate(${dx * .05}deg)`; st.style.setProperty('--zug', Math.min(1, Math.abs(dx) / 160)); } };
    const ab = e => { if (x0 === null) return; x0 = null; c.style.transition = ''; st.style.removeProperty('--zug'); const tempo = Math.abs(dx) / Math.max(1, e.timeStamp - t0); if (e.type === 'pointerup' && (Math.abs(dx) > 90 || Math.abs(dx) > 30 && tempo > .45)) wirf(dx < 0 ? 1 : -1); else c.style.transform = ''; };
    c.onpointerup = c.onpointercancel = ab;
    c.onclick = () => { if (gezogen) { gezogen = false; return; } const o = c.classList.toggle('offen'); $('.h', c).setAttribute('aria-hidden', !o); $('.v', c).setAttribute('aria-hidden', o); };
    c.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); wirf(d, true); } };
  };
  const wirf = (d, fokus) => { if (fliegt) return; summ(8); const c = $('button.ziehen', st); if (d < 0) { oben--; male(-1); } else { fliegt = true; c.style.transform = 'translate(-130%,6%) rotate(-18deg)'; st.style.setProperty('--zug', 1); setTimeout(() => { fliegt = false; if (!st.isConnected) return; st.style.removeProperty('--zug'); oben++; male(); if (fokus) $('button.ziehen', st).focus({ preventScroll: true }); }, ruhig.matches ? 0 : 280); } if (d < 0 && fokus) $('button.ziehen', st).focus({ preventScroll: true }); };
  const zeigFolge = () => $$('.kfolge .chip', el).forEach(b => b.setAttribute('aria-pressed', (b.dataset.f === 'reihe') === reihe()));
  /* „Mischen“ mischt bei jedem Tippen neu, „Der Reihe nach“ geht von der offenen Karte aus weiter */
  $$('.kfolge .chip', el).forEach(b => b.onclick = () => {
    if (fliegt || b.dataset.f === 'reihe' && reihe()) return; const jetzt = k(oben); z.kartenfolge = b.dataset.f; summ(12);
    if (reihe()) { stapel = gereiht(); oben = stapel.indexOf(jetzt); } else { do stapel = mische(KARTEN); while (stapel[0] === jetzt); oben = 0; }
    sichern(); zeigFolge(); fliegt = true; st.classList.add('mischt'); const d = ruhig.matches ? 0 : 1;
    setTimeout(() => male(), 280 * d); setTimeout(() => { fliegt = false; st.classList.remove('mischt'); }, 620 * d);
  });
  v.onclick = () => wirf(-1); w.onclick = () => wirf(1); zeigFolge(); male();
}
S.ueben = seite => {
  document.title = tr('Üben | Buddhismus verstehen'); const offen = z.falsch.length;
  deck([blatt(`<div class="teil kteil"><h1 tabindex="-1">${tr`Weisheitskarten`}</h1><p class="klein khinweis" style="margin:.4em 0 0">${tr`Wischen für die nächste, tippen zum Umdrehen.`}</p><div id="karten"></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Zehn direkte Fragen`}</h2><p>${offen ? tr`Zuerst kommen die ${offen === 1 ? tr('eine Frage') : offen + ` ${tr`Fragen`}`}, bei ${offen === 1 ? tr('der') : tr('denen')} du zuletzt danebenlagst.` : tr('Gemischt aus allen Lektionen.')}</p><div class="tool" id="q"></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Deine Antworten`}</h2><div id="not"></div></div>`)], { farbe: '#4b3574', start: +seite ? seite - 1 : 0, pfad: '#/ueben' });
  kartenstapel($('#karten'));
  const starte = () => { const a = alleFragen(), f = a.filter(q => z.falsch.includes(q[3])), r = mische(a.filter(q => !z.falsch.includes(q[3]))); quiz($('#q'), [...mische(f), ...r].slice(0, 10), (el, g, n) => { el.innerHTML = `<p class="quizfrage">${tr`${g} von ${n} richtig`}</p><p>${g >= 9 ? tr('Du kennst die Lehre. Jetzt kommt der Alltag.') : g >= 6 ? tr('Gute Grundlage. Noch eine Runde festigt den Rest.') : tr('Kein Grund zum Ärgern, sonst fliegt der zweite Pfeil. Schau in die Lektionen und komm wieder.')}</p><button class="knopf">${tr`Neue Runde`}</button>`; $('button', el).onclick = starte; }); }; starte();
  const no = KURS.map((k, i) => [k, i]).filter(([k]) => (z.notizen[k.id] || '').trim());
  $('#not').innerHTML = no.length ? no.map(([k, i]) => `<details class="fallkarte"><summary>${k.titel}</summary><p class="klein" style="margin-top:10px">${k.teile.find(t => t.frage).frage}</p><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(z.notizen[k.id])}</p><a href="#/lektion/${i + 1}">${tr`In der Lektion bearbeiten`}</a></details>`).join('') + `<p style="margin-top:18px"><button class="knopf still" id="exp">${tr`Als Textdatei sichern`}</button></p>` : `<p>${tr`In jeder Lektion wartet eine persönliche Frage. Was du dort aufschreibst, findest du hier wieder.`}</p>`;
  if (no.length) $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([no.map(([k]) => `${k.titel}\n${k.teile.find(t => t.frage).frage}\n\n${z.notizen[k.id]}\n`).join('\n----\n\n')], { type: 'text/plain;charset=utf-8' })); a.download = tr('buddhismus-notizen.txt'); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
};

/* ---------- Chanten ---------- */
const perlenkranz = n => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2 - Math.PI / 2; return `<circle class="cp" cx="${(Math.cos(a) * 84).toFixed(1)}" cy="${(Math.sin(a) * 84).toFixed(1)}" r="${n > 27 ? 2 : n > 9 ? 6.5 : 9}"/>`; }).join('');
S.chanten = nr => {
  document.title = tr('Chanten | Buddhismus verstehen'); if (nr && CHANTS[nr - 1]) return chant(nr - 1, PALI);
  setze(`<div class="kopfbild">${ART.scene('chanten')}</div><div class="breit"><header class="lkopf"><div class="deva"><span lang="pi-Deva">परित्त</span><span lang="pi">Paritta</span></div><h1 tabindex="-1">${tr`Chanten`}</h1><p class="lead spalte" style="margin-inline:0">${tr`Die 30 bekanntesten Mantras und Schutzverse auf Pali. Hör zu, lies mit, sprich nach. Das Herz versteht schneller als der Kopf.`}</p><p><a class="knopf" href="#/chanten/1">${tr`Mit Namo Tassa beginnen`}</a></p></header>
    <a class="akut" href="#/mantras" style="margin:8px 0 14px;--hue:#8c1f34"><span><h2>${tr`Mantras aus Tibet`}</h2><span>${tr`${MANTRAS.length} berühmte Mantras mit bewegten Bildern, Bedeutung und innerem Bild.`}</span></span>${lotus()}</a>
    <a class="akut" href="#/weisheiten" style="margin:0 0 14px;--hue:#2f6f73"><span><h2>${tr`Weisheiten zum Loslassen und Glücklichsein`}</h2><span>${tr`${WEISHEITEN.length} kurze Verse auf Deutsch und Sanskrit, zum Mitsprechen.`}</span></span>${lotus()}</a>
    <a class="akut" href="#/krishna" style="margin:8px 0 34px"><span><h2>${tr`Hare-Krishna-Verse`}</h2><span>${tr`${KRISHNA.length} Mantras und Weisheiten auf Sanskrit, aus der hinduistischen Bhakti-Tradition.`}</span></span>${lotus()}</a>
    ${CHANTGRUPPEN.map(([g, n]) => `<section class="mgr"><h2>${n}</h2><div class="medliste">${CHANTS.map((c, i) => [c, i]).filter(([c]) => c.g === g).map(([c, i]) => `<a class="med chk" href="#/chanten/${i + 1}"><span class="cnr">${i + 1}</span><span><b lang="pi">${c.titel}</b><span class="klein">${c.de}</span></span></a>`).join('')}</div></section>`).join('')}
    <section class="mgr"><h2>${tr`So klingt Pali`}</h2><p class="spalte" style="margin-inline:0">${tr`Pali liest sich fast, wie man es schreibt. Tippe auf ein Beispiel, um es zu hören.`}</p><div class="laute">${LAUTE.map((l, i) => `<button class="laut" data-l="${i}"><b lang="pi">${l[0]}</b><span>${l[1]}</span><i lang="pi">${l[2]}</i></button>`).join('')}</div></section>
    <section class="mgr spalte" style="margin-inline:0"><h2>${tr`Warum chanten?`}</h2><p>${tr`Jahrhundertelang war Rezitieren die einzige Art, die Lehre zu bewahren. Bis heute beginnt und endet der Tag im Kloster damit. Der gleichmäßige Atem beruhigt, die Worte geben dem Geist einen Platz zum Ausruhen.`}</p><p>${tr`Du musst nicht schön singen und nichts glauben. Ein gleichmäßiger Ton genügt.`}</p><p class="klein">${tr`Die Pali-Stimme ist am Computer erzeugt und folgt den Pali-Lauten. Im Kloster klingt es getragener, und jedes Land hat seine eigene Melodie.`}</p><p><button class="knopf still" id="off">${tr`Alle Aufnahmen offline speichern`}</button></p></section></div>`, '#8a3f5c');
  $$('.laut').forEach(b => b.onclick = () => { const Z = ZEITEN.laute[b.dataset.l]; $$('.laut').forEach(x => x.classList.toggle('an', x === b)); spiel('laute', ...Z, { ende: () => b.classList.remove('an') }).catch(() => toast(tr('Ton konnte nicht geladen werden'))); });
  $('#off').onclick = e => alleSpeichern(e.target, ['laute', 'stille-24', 'gong-24', 'stille-48', 'gong-48', ...beide(CHANTS.map(c => 'chant-' + c.id))]);
};
S.krishna = nr => {
  document.title = tr('Hare-Krishna-Verse | Buddhismus verstehen'); if (nr && KRISHNA[nr - 1]) return chant(nr - 1, BHAKTI);
  setze(`<div class="kopfbild">${ART.scene('krishna')}</div><div class="breit"><header class="lkopf"><div class="deva"><span lang="sa">हरे कृष्ण</span><span lang="sa">Hare Krishna</span></div><h1 tabindex="-1"><span style="white-space:nowrap">Hare Krishna:</span> ${tr`Verse und Mantras`}</h1><p class="lead spalte" style="margin-inline:0">${tr`${KRISHNA.length} Mantras und Weisheiten auf Sanskrit, für Gelassenheit, Ruhe, Liebe, Karma und Weisheit. Hör zu, lies mit, sprich nach.`}</p><p class="spalte" style="margin-inline:0">${tr`Diese Verse gehören zur hinduistischen Bhakti-Tradition, dem Weg der liebenden Hingabe an Krishna. Sie sind nicht Lehre des Buddha. Gemeinsam ist beiden Wegen das Loslassen und der ruhige Geist.`}</p><p class="reihe"><a class="knopf" href="#/krishna/1">${tr`Mit dem Mahāmantra beginnen`}</a><a href="#/chanten">${tr`Zu den Pali-Versen`}</a></p></header>
    ${KRISHNAGRUPPEN.map(([g, n]) => `<section class="mgr"><h2>${n}</h2><div class="medliste">${KRISHNA.map((c, i) => [c, i]).filter(([c]) => c.g === g).map(([c, i]) => `<a class="med chk" href="#/krishna/${i + 1}"><span class="cnr">${i + 1}</span><span><b lang="sa">${c.titel}</b><span class="klein">${c.de}</span></span></a>`).join('')}</div></section>`).join('')}
    <section class="mgr spalte" style="margin-inline:0"><h2>${tr`So wird gechantet`}</h2><p>${tr`Japa heißt das leise Wiederholen eines Mantras auf einer Kette mit 108 Perlen. Eine Runde mit dem Mahāmantra dauert etwa zwanzig Minuten. Du kannst mit neun Wiederholungen anfangen.`}</p><p class="klein">${tr`Die Sanskrit-Stimme ist am Computer erzeugt und spricht die Verse, sie singt nicht. Die Übersetzungen sind eigene Übertragungen.`}</p><p><button class="knopf still" id="off">${tr`Alle Aufnahmen offline speichern`}</button></p></section></div>`, '#a35a12');
  $('#off').onclick = e => alleSpeichern(e.target, ['stille-48', 'gong-48', ...beide(KRISHNA.map(c => 'krishna-' + c.id))]);
};
S.weisheiten = nr => {
  document.title = tr('Weisheiten zum Chanten | Buddhismus verstehen'); if (nr && WEISHEITEN[nr - 1]) return chant(nr - 1, WORTE);
  setze(`<div class="kopfbild">${ART.scene('aufhoeren')}</div><div class="breit"><header class="lkopf"><h1 tabindex="-1">${tr`Weisheiten zum Chanten`}</h1><p class="lead spalte" style="margin-inline:0">${tr`${WEISHEITEN.length} kurze Verse zum Loslassen und Glücklichsein. Hör zu, sprich mit, wiederhole sie, bis sie von allein weiterklingen.`}</p><p class="spalte" style="margin-inline:0">${tr`Die meisten deutschen Verse sind für diesen Kurs geschrieben, in der Art heutiger Achtsamkeitslehrer. Dazu kommen Zeilen von Laozi, Teresa von Ávila und Angelus Silesius und zehn alte indische Mantras aus Upanischaden und Yoga. Sie stammen nicht vom Buddha.`}</p><p class="reihe"><a class="knopf" href="#/weisheiten/1">${tr`Mit dem Atem beginnen`}</a><a href="#/chanten">${tr`Zu den Pali-Versen`}</a></p></header>
    ${WEISHEITSGRUPPEN.map(([g, n]) => `<section class="mgr"><h2>${n}</h2><div class="medliste">${WEISHEITEN.map((c, i) => [c, i]).filter(([c]) => c.g === g).map(([c, i]) => `<a class="med chk" href="#/weisheiten/${i + 1}"><span class="cnr">${i + 1}</span><span><b${g === 'mantra' ? ' lang="sa"' : ''}>${c.titel}</b><span class="klein">${c.de}</span></span></a>`).join('')}</div></section>`).join('')}
    <section class="mgr spalte" style="margin-inline:0"><h2>${tr`So wird es ein Chant`}</h2><p>${tr`Bleib auf einem Ton, der dir leichtfällt, und lass jede Zeile mit dem Ausatmen ausklingen. Nach ein paar Runden kannst du leiser werden, bis du den Vers nur noch denkst.`}</p><p class="klein">${tr`Die Stimmen sind am Computer erzeugt. Sie sprechen die Verse, sie singen nicht.`}</p><p><button class="knopf still" id="off">${tr`Alle Aufnahmen offline speichern`}</button></p></section></div>`, '#2f6f73');
  $('#off').onclick = e => alleSpeichern(e.target, ['stille-48', 'gong-48', ...beide(WEISHEITEN.map(c => 'weisheit-' + c.id))]);
};
/* gezeichnete Bilder: im DOM liegen nur das aktuelle und seine Nachbarn, in der Übersicht stehen sie als Bilddateien */
const tkBild = c => THANGKA.bild(c.id, c.ring, c.alt), tkUrl = new Map();
S.mantras = nr => {
  document.title = tr('Mantras aus Tibet | Buddhismus verstehen'); if (nr && MANTRAS[nr - 1]) return chant(nr - 1, TIBET);
  setze(`<div class="breit"><header class="tkkopf"><div class="tkhalt">${tkBild(MANTRAS[0])}</div><div><div class="deva"><span lang="bo">${MANTRAS[0].ring}</span></div><h1 tabindex="-1">${tr`Mantras aus Tibet`}</h1><p class="lead">${tr`${MANTRAS.length} berühmte Mantras und Gebete zum Chanten. Jedes hat ein bewegtes Bild, eine Übersetzung, seine Bedeutung und ein inneres Bild für die Vorstellung.`}</p><p class="reihe"><a class="knopf" href="#/mantras/1">${tr`Mit Oṁ maṇi padme hūṁ beginnen`}</a><a href="#/chanten">${tr`Zu den Pali-Versen`}</a></p></div></header>
    ${MANTRAGRUPPEN.map(([g, n]) => `<section class="mgr"><h2>${n}</h2><div class="tkraster">${MANTRAS.map((c, i) => [c, i]).filter(([c]) => c.g === g).map(([c, i]) => `<a class="tkk" href="#/mantras/${i + 1}"><img data-i="${i}" alt="" width="600" height="600"><span><b lang="${c.lg}">${c.titel}</b><span class="klein">${c.de}</span></span></a>`).join('')}</div></section>`).join('')}
    <section class="mgr spalte" style="margin-inline:0"><h2>${tr`So chantest du mit innerem Bild`}</h2><p>${tr`Schau das Bild ein paar Atemzüge lang an. Dann schließ die Augen und lass es vor dir entstehen, erst nur das Licht, dann die Farben. Es muss nicht scharf sein. Sprich das Mantra dazu, und lass das Bild am Ende in Licht zerfließen.`}</p><p>${tr`In Tibet gibt traditionell ein Lehrer ein Mantra weiter. Für die vollständige tantrische Praxis braucht es dort eine Einweihung. Hier lernst du die Mantras kennen und kannst sie mit guter Absicht sprechen.`}</p><p class="klein">${tr`Die Stimme ist am Computer erzeugt und spricht die Mantras, sie singt nicht. Sanskrit-Mantras hörst du in Sanskrit-Aussprache. Die tibetischen Gebete spricht dieselbe indische Stimme nach Lautschrift, das ist eine Annäherung. Übersetzungen, Erklärungen und Bilder sind für diesen Kurs entstanden.`}</p><p><button class="knopf still" id="off">${tr`Alle Aufnahmen offline speichern`}</button></p></section></div>`, '#8c1f34');
  $('.tkkopf .tk').classList.add('lebt');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target); const c = MANTRAS[e.target.dataset.i];
    if (!tkUrl.has(c.id)) tkUrl.set(c.id, URL.createObjectURL(new Blob([THANGKA.bild(c.id, '', '').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')], { type: 'image/svg+xml' })));
    e.target.src = tkUrl.get(c.id);
  }), { rootMargin: '300px' });
  $$('.tkk img').forEach(b => io.observe(b));
  $('#off').onclick = e => alleSpeichern(e.target, ['stille-48', 'gong-48', ...beide(MANTRAS.map(c => 'mantra-' + c.id))]);
};
const PALI = { L: CHANTS, G: CHANTGRUPPEN, pfad: '#/chanten', vor: 'chant-', lang: 'pi', farbe: '#8a3f5c', art: tr('Pali-Rezitation') }, BHAKTI = { L: KRISHNA, G: KRISHNAGRUPPEN, pfad: '#/krishna', vor: 'krishna-', lang: 'sa', farbe: '#a35a12', art: tr('Hare-Krishna-Vers') }, WORTE = { L: WEISHEITEN, G: WEISHEITSGRUPPEN, pfad: '#/weisheiten', vor: 'weisheit-', lang: 'de', farbe: '#2f6f73', art: tr('Weisheit zum Chanten') }, TIBET = { L: MANTRAS, G: MANTRAGRUPPEN, pfad: '#/mantras', vor: 'mantra-', lang: 'sa', farbe: '#8c1f34', art: 'Mantra' };
let tonWechsel = null;
function chant(start, V) {
  let hier = start;
  let tempo = 1; const { L } = V, spr = c => c.lg || (c.z[0][2] && V === WORTE ? 'sa' : V.lang), tk = V === TIBET;
  const d = deck(L.map((c, i) => `<div class="spalte chant" data-c="${i}">${tk ? '<div class="tkhalt"></div>' : ''}<header><p class="klein">${V.G.find(g => g[0] === c.g)[1]}</p><h2${spr(c) === 'de' ? '' : ` lang="${spr(c)}"`}>${c.titel}</h2><p class="cde">${c.de}</p><p class="klein">${c.wann}</p></header>
    <div class="cspiel"><button class="cplay" aria-label="${tr`Abspielen`}"><svg viewBox="-96 -96 192 192" aria-hidden="true"><g class="cperlen"></g><circle r="62" fill="var(--hue)"/><path class="ic" d="M-16,-26L30,0L-16,26Z" fill="#fff"/></svg></button><div><div class="reihe" role="group" aria-label="${tr`Wiederholungen`}">${(c.mal > 3 && V !== PALI ? [1, 9, 27, 108] : [1, 3, 9, 27]).map(n => `<button class="chip" data-n="${n}" aria-pressed="${n === (c.mal || 1)}">${n}×</button>`).join('')}</div><button class="chip" data-tempo aria-pressed="false">${tr`Langsam zum Mitsprechen`}</button></div></div>
    <ol class="czeilen">${c.z.map((z, j) => `<li><button data-z="${j}">${z[2] ? `<span class="dv" lang="${tk ? 'bo' : 'sa'}">${z[2]}</span>` : ''}<span class="pi" lang="${spr(c)}">${z[0]}</span>${z[1] ? `<span class="dt">${z[1]}</span>` : ''}</button></li>`).join('')}</ol>${tk ? `<section class="tktext"><h3>${tr`Bedeutung`}</h3><p>${c.bed}</p>${c.aus ? `<p>${tr`In Tibet klingt es ungefähr so: <i>${c.aus}</i>`}</p>` : ''}<h3>${tr`Inneres Bild`}</h3><p>${c.bild}</p></section>` : ''}${c.z[0][V === WORTE ? 2 : 1] && !inDe(V.vor + c.id) ? `<p class="klein nurorig">${tr`Die deutsche Aufnahme fehlt hier noch. Du hörst das Original.`}</p>` : ''}<p class="klein">${tr`Tippe auf eine Zeile, um nur sie zu hören.${c.quelle ? ` ${tr`Quelle: ${c.quelle}.`}` : ` ${tr`Für diesen Kurs geschrieben.`}`}`}</p></div>`), { farbe: V.farbe, start, pfad: V.pfad, voll: true, immer: true, zurueck: V.pfad, name: tr('Rezitation') });
  $$('.chant').forEach((el, i) => {
    const c = L[i]; let id = tonId(V.vor + c.id), Z = ZEITEN[id]; const zl = $$('[data-z]', el), ic = $('.ic', el), P = $('.cplay', el); let n = c.mal || 1, runde = 0, an = false, akt = -1, ich = null;
    const perlen = () => { $('.cperlen', el).innerHTML = perlenkranz(n); mal(); }, mal = () => $$('.cp', el).forEach((p, k) => p.classList.toggle('voll', k < runde));
    const zeile = j => { if (j === akt) return; akt = j; zl.forEach((b, k) => b.classList.toggle('an', k === j)); if (j >= 0) { const r = zl[j].getBoundingClientRect(), s = el.parentElement.getBoundingClientRect(); if (r.bottom > s.bottom - 30 || r.top < s.top + 10) zl[j].scrollIntoView({ block: 'center', behavior: ruhig.matches ? 'auto' : 'smooth' }); } };
    const zeig = () => { el.classList.toggle('spielt', an); ic.setAttribute('d', an ? 'M-20,-24H-6V24H-20ZM6,-24H20V24H6Z' : 'M-16,-26L30,0L-16,26Z'); P.setAttribute('aria-label', an ? tr('Anhalten') : tr('Abspielen')); };
    const aus = () => { an = false; zeile(-1); zeig(); }; el.aus = aus;
    /* alle Wiederholungen samt Pausen und Gong in einer Spur, damit es auch bei gesperrtem Handy weitergeht */
    const los = async () => {
      an = true; zeig(); halt(); const nr = spielNr;
      try {
        const q = await rahmen(id), k = q.rate / 1000, [st, go] = await Promise.all([`stille-${k}`, `gong-${k}`].map(rahmen)); if (nr !== spielNr) return;
        const B = spurBau(st), R = Math.round((q.n * q.d + .9) / q.d) * q.d; for (let j = 0; j < n; j++) { B.dazu(q); B.bis((j + 1) * R); } if (z.ton) B.dazu(go);
        const takt = t => {
          const r = Math.floor(t / R + 1e-6), u = t - r * R, voll = Math.min(n, r + (u > q.n * q.d - .1 ? 1 : 0)); if (voll !== runde) { if (voll > runde) summ(12); runde = voll; mal(); }
          zeile(r < n ? Z.findIndex(x => u >= x[0] - .1 && u <= x[1] + .25) : -1); if (runde >= n && an) aus();
        };
        ich = { url: B.url(), titel: c.titel, art: V.art, tempo, von: runde * R, takt, stand: x => { if (runde < n) { an = x; zeig(); } }, ende: aus }; await spielLang(ich);
      } catch (e) { if (nr !== spielNr && lang !== ich) return; halt(); aus(); toast(tr('Ton konnte nicht geladen werden')); }
    };
    /* Sprache gewechselt: dieselbe Runde in der anderen Stimme, eine laufende geht gleich weiter */
    el.sprache = () => { const neu = tonId(V.vor + c.id); if (neu === id) return; const lief = an; if (i === hier) halt(); aus(); ich = null; id = neu; Z = ZEITEN[id]; if (lief) { if (runde >= n) runde = 0; mal(); los(); } };
    P.onclick = () => { if (an) { if (ich && lang === ich) stimmeEl.pause(); else { halt(); aus(); } } else if (ich && lang === ich && runde < n) stimmeEl.play(); else { if (runde >= n) runde = 0; mal(); los(); } };
    zl.forEach((b, j) => b.onclick = () => { an = false; zeig(); spiel(id, Z[j][0], Z[j][1] + .15, { tempo, zeit: () => zeile(j), ende: () => zeile(-1) }).catch(() => toast(tr('Ton konnte nicht geladen werden'))); });
    $$('[data-n]', el).forEach(b => b.onclick = () => { n = +b.dataset.n; runde = 0; const lief = an; if (ich && lang === ich) { halt(); aus(); } $$('[data-n]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); perlen(); if (lief) los(); });
    $('[data-tempo]', el).onclick = () => { tempo = tempo === 1 ? .72 : 1; stimmeEl.playbackRate = tempo; $$('[data-tempo]').forEach(b => b.setAttribute('aria-pressed', tempo !== 1)); }; perlen();
  });
  const malen = i => tk && $$('.tkhalt').forEach((h, k) => { if (Math.abs(k - i) > 1) h.innerHTML = ''; else if (!h.firstChild) h.innerHTML = tkBild(L[k]); h.firstChild?.classList.toggle('lebt', k === i); }); malen(start);
  const laden = i => lade(tonId(V.vor + L[i].id)).catch(() => {}); laden(start);
  d.bei = i => { hier = i; halt(); $$('.chant').forEach(e => e.aus()); malen(i); laden(i); };
  tonWechsel = () => { const e = $$('.chant'); if (e[0]?.sprache) { e.forEach(x => x.sprache()); laden(hier); } };
}

/* ---------- Ayurveda ---------- */
S.ayurveda = seite => {
  document.title = tr('Ayurveda | Buddhismus verstehen'); const heute = new Date().toLocaleDateString('sv-SE'); if (z.routine.tag !== heute) z.routine = { tag: heute };
  deck([`<div class="kopfbild">${ART.scene('ayurveda')}</div><div class="spalte"><header class="lkopf"><div class="deva"><span lang="sa">आयुर्वेद</span><span lang="sa">Āyurveda</span></div><h1 tabindex="-1">${tr`Gesund leben mit Ayurveda`}</h1><p class="lead">${tr`„Das Wissen vom langen Leben“ ist eine eigene indische Heiltradition, kein Teil der Lehre Buddhas. Beide teilen eine Idee: Das gute Maß liegt in der Mitte.`}</p></header>${wink()}</div>`,
    blatt(`<div class="teil zeig"><h2>${tr`Drei Kräfte`}</h2><p>${tr`Ayurveda beschreibt Menschen mit drei Doshas. Jeder trägt alle drei in sich, nur gemischt. Nimm sie als Bild, um dich zu beobachten, nicht als Diagnose.`}</p><div class="karten k3">${Object.values(DOSHA).map(x => `<button class="karte" aria-pressed="false" style="--hue:${x[2]}"><span><i class="v">${rad('#fff')}<b>${x[0]}</b><small>${x[1]}</small></i><i class="h" aria-hidden="true">${x[3]}</i></span></button>`).join('')}</div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Was ist gerade stark bei dir?`}</h2><p>${tr`Fünf Fragen zu den letzten Tagen.`}</p><div class="tool" id="dt"></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Essen`}</h2><div data-e></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Sechs Geschmäcker`}</h2><p>${tr`Ayurveda empfiehlt, dass jeder in einer Hauptmahlzeit vorkommt, und sei es als Prise.`}</p><div class="karten">${GESCHMACK.map(g => `<button class="karte" aria-pressed="false"><span><i class="v">${rad('#fff')}<b>${g[0]}</b><small>${g[1]}</small></i><i class="h" aria-hidden="true">${g[2]}</i></span></button>`).join('')}</div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Bewegung`}</h2><div data-b></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Schlaf und Ruhe`}</h2><ul><li>${tr`<b>Gleiche Zeiten.</b> Der Körper mag Rhythmus mehr als Wochenendausschlafen.`}</li><li>${tr`<b>Licht runter.</b> Eine Stunde vorher warmes Licht und kein Nachrichtenlesen.`}</li><li>${tr`<b>Warme Füße.</b> Ein Fußbad oder eingeölte Füße helfen vielen beim Einschlafen.`}</li><li>${tr`<b>Kühl und dunkel.</b> Das Schlafzimmer, nicht das Bett.`}</li></ul><p>${tr`Dazu passt eine Meditation:`} <a href="#/meditation/einschlafen">${tr`Sanft einschlafen`}</a> ${tr`oder`} <a href="#/meditation/abend">${tr`Den Tag ablegen`}</a>.</p></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Dein Tag heute`}</h2><p>${tr`Dinacaryā heißt der ayurvedische Tageslauf. Hak ab, was heute gelungen ist. Zwei Dinge reichen völlig.`}</p><ol class="plan">${ROUTINE.map((p, i) => `<li><button class="blatt" aria-pressed="${!!z.routine[i]}" aria-label="${tr`${p[1]} erledigt`}"><svg viewBox="-13 -7 26 36"><path d="${BLATT}" fill="currentColor"/></svg></button><div><span class="klein">${p[0]}</span><h3>${p[1]}</h3><p style="margin:.2em 0 0">${p[2]}</p></div></li>`).join('')}</ol></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Der König, der zu viel aß`}</h2><p>${tr`König Pasenadi keuchte nach einer riesigen Mahlzeit zum Buddha. Der sagte ihm einen Vers: Wer achtsam ist und beim Essen sein Maß kennt, dem werden die Beschwerden weniger, er altert langsamer und bleibt länger gesund.`}</p><p>${tr`Der König ließ ihn sich bei jedem Essen vorsagen. Nach und nach genügte ihm ein Topf Reis, und er wurde schlank und munter. (SN 3.13)`}</p><div class="frage"><p style="margin:0;font:400 1.5rem/1.28 var(--titel)">${tr`Woran merkst du, dass du genug hast, bevor der Teller leer ist?`}</p></div></div>`),
    blatt(`<div class="teil zeig"><h2>${tr`Gut einkaufen`}</h2><ul><li>${tr`<b>Gewürze aus der Küche</b> wie Ingwer, Kreuzkümmel, Fenchel und Kurkuma sind in normalen Mengen ein einfacher Anfang.`}</li><li>${tr`<b>Pulver und Pillen</b> sind etwas anderes. In manchen ayurvedischen Präparaten aus dem Internet wurden Blei, Quecksilber oder Arsen gefunden. Kauf nur geprüfte Ware oder lass sie weg.`}</li><li>${tr`<b>Wer Medikamente nimmt oder schwanger ist,</b> fragt vor Kräuterkuren in der Apotheke oder Praxis nach. Kurkuma-Kapseln zum Beispiel vertragen sich nicht mit jedem Blutverdünner.`}</li></ul><p>${tr`Der wichtigste Tipp kostet nichts: langsam essen, täglich gehen, genug schlafen.`}</p></div>`)
  ], { farbe: '#3a7a4c', start: +seite ? seite - 1 : 0, pfad: '#/ayurveda' });
  $$('.karte').forEach(k => k.onclick = () => { const o = k.getAttribute('aria-pressed') !== 'true'; k.setAttribute('aria-pressed', o); $('.h', k).setAttribute('aria-hidden', !o); $('.v', k).setAttribute('aria-hidden', o); });
  T.stationen($('[data-e]'), { items: [[tr('Warm und frisch'), tr('Die Grundregel'), tr('Gekochtes ist leichter zu verdauen als Kaltes aus dem Kühlschrank, sagt Ayurveda. Probier eine Woche lang ein warmes Frühstück, etwa Haferbrei mit Zimt.')], [tr('Mittags groß, abends klein'), tr('Die Uhrzeit'), tr('Zur Mittagszeit gilt das Verdauungsfeuer, Agni, als am stärksten. Ein leichtes, frühes Abendessen tut auch dem Schlaf gut.')], [tr('Nicht ganz voll'), tr('Die Menge'), tr('Der alte Rat: den Magen zur Hälfte mit Essen füllen, zu einem Viertel mit Flüssigkeit, und ein Viertel frei lassen.')], [tr('Erst Hunger, dann Essen'), tr('Der Abstand'), tr('Warte, bis die letzte Mahlzeit verdaut ist. Oft ist der Hunger zwischendurch nur Langeweile oder Durst.')], ['Kicharī', tr('Ein Rezept'), tr('Reis und gelbe Mungbohnen zu gleichen Teilen weich kochen. Kreuzkümmel, Ingwer und Kurkuma in etwas Ghee oder Öl anrösten und unterrühren. Salz, Zitrone, fertig.')], [tr('Achtsam'), tr('Die Verbindung zum Buddha'), tr('Eine Mahlzeit am Tag ohne Bildschirm und ohne Gespräch. Die ersten drei Bissen ganz langsam.')]] });
  T.reiter($('[data-b]'), { items: [[tr('Jeden Tag'), `<p>${tr`<b>Bis zur halben Kraft.</b> So lautet die ayurvedische Faustregel: Hör auf, wenn du durch den Mund atmen musst und die Stirn feucht wird. Lieber täglich zwanzig Minuten als einmal die Woche bis zum Umfallen.`}</p>`], [tr('Nach dem Essen'), `<p>${tr`<b>Geh zehn Minuten.</b> Ein kurzer Spaziergang nach der Mahlzeit hilft der Verdauung und dämpft den Anstieg des Blutzuckers. Das ist auch in Studien gut belegt.`}</p>`], ['Yoga', `<p>${tr`<b>Drei Haltungen für den Morgen.</b> Katze und Kuh im Vierfüßlerstand, die sanfte Vorbeuge im Stehen, die Kindshaltung. Je fünf Atemzüge, ohne Ehrgeiz.`} <a href="#/bewegung/2">${tr`Yoga mit Anleitung`}</a></p>`], [tr('Gehmeditation'), `<p>${tr`<b>Bewegung und Stille zugleich.</b> Auch der Buddha lobte das Gehen: Es mache ausdauernd, halte gesund und helfe der Verdauung (AN 5.29).`} <a href="#/meditation/gehen">${tr`Gehen wie ein Mönch`}</a></p>`]] });
  $$('.blatt').forEach((b, i) => b.onclick = () => { z.routine[i] = !z.routine[i]; b.setAttribute('aria-pressed', z.routine[i]); sichern(); if (z.routine[i]) summ(20); });
  const dt = $('#dt'), test = () => {
    const p = { vata: 0, pitta: 0, kapha: 0 }; dt.innerHTML = '<div class="slb"></div>'; const B = bahn($('.slb', dt));
    const fr = i => {
      if (i >= DTEST.length) { const k = Object.keys(p).sort((a, b) => p[b] - p[a])[0], x = DOSHA[k], s = B.dazu(`<p class="klein">${tr`Gerade stark`}</p><h3 style="font-size:1.8rem">${x[0]}</h3><p>${x[3]}</p><ul>${x[4].map(t => `<li>${t}</li>`).join('')}</ul><p><a href="${x[5]}">${tr`Dazu passt: ${x[6]}`}</a></p><button class="chip">${tr`Noch einmal`}</button>`); $('button', s).onclick = test; return; }
      const s = B.dazu(`<p class="klein">${tr`Frage ${i + 1} von ${DTEST.length}`}</p><p class="quizfrage">${DTEST[i][0]}</p>${DTEST[i][1].map(a => `<button class="wahl">${a}</button>`).join('')}`); if (!i) s.inert = false;
      $$('.wahl', s).forEach((b, j) => b.onclick = () => { $$('.wahl', s).forEach(c => c.disabled = true); b.classList.add('gut'); p[Object.keys(p)[j]]++; fr(i + 1); setTimeout(() => B.geh(i + 1), 250); });
    }; fr(0);
  }; test();
};

/* ---------- Burger-Menü ---------- */
function menue() {
  const d = document.createElement('div'); d.className = 'menue'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', tr('Menü'));
  const hier = '#/' + location.hash.split('/').slice(1, 3).filter(Boolean).join('/'), ort = h => `href="${h}"${h === hier ? ' aria-current="page"' : ''}`;
  const auf = (titel, h, unter, offen) => unter ? `<details ${offen ? 'open' : ''}><summary>${titel}</summary><div>${h ? `<a ${ort(h)}>${tr`Übersicht`}</a>` : ''}${unter.map(([t, l]) => `<a ${ort(l)}>${t}</a>`).join('')}</div></details>` : `<a class="mh" ${ort(h)}>${titel}</a>`; const a = location.hash.split('/')[1] || '';
  d.innerHTML = `<nav class="mpanel" aria-label="${tr`Menü`}"><div class="mfest"><div class="mkopf"><b>${tr`Menü`}</b><button class="dkn" aria-label="${tr`Menü schließen`}">${IC.zu}</button></div>
    <section class="einst"><b>${tr`Einstellungen`}</b>${[[tr('Textsprache'), 'sprache', [['de', 'Deutsch'], ['en', 'English']], z.sprache], [tr('Audiosprache'), 'stimme', [['orig', tr('Original')], ['de', 'Deutsch']], z.de ? 'de' : 'orig']].map(([name, art, wahl, ist]) => `<div class="ezeile"><span>${name}</span><div class="sprachen" role="group" aria-label="${name}">${wahl.map(([k, n]) => `<button data-${art}="${k}" aria-pressed="${ist === k}">${n}</button>`).join('')}</div></div>`).join('')}<p>${tr`Audio gilt für Chants und Mantras. Meditationen sind immer auf Deutsch.`}</p></section></div>
    ${auf(tr('Startseite'), '#/')}${auf(tr('Kurs: 14 Lektionen'), '', KURS.map((k, i) => [`${i + 1}. ${k.titel}`, `#/lektion/${i + 1}`]), a === 'lektion' || !a)}${auf(tr('Meditieren'), '#/meditation', MEDITATIONEN.map(m => [m.titel, '#/meditation/' + m.id]), a === 'meditation')}${auf(tr('Entspannung und Achtsamkeit'), '#/training', TRAINING.map(m => [m.titel, '#/training/' + m.id]), a === 'training')}${auf(tr('Yoga und Chi Gong'), '#/bewegung', BEWEGUNG.map(m => [m.titel, '#/bewegung/' + m.id]), a === 'bewegung')}${auf(tr('Chanten und Mantras'), '#/chanten', CHANTS.map((c, i) => [`${c.titel}<small>${c.de}</small>`, `#/chanten/${i + 1}`]), a === 'chanten')}${auf(tr('Mantras aus Tibet'), '#/mantras', MANTRAS.map((c, i) => [`${c.titel}<small>${c.de}</small>`, `#/mantras/${i + 1}`]), a === 'mantras')}${auf(tr('Weisheiten zum Chanten'), '#/weisheiten', WEISHEITEN.map((c, i) => [`${c.titel}<small>${c.de}</small>`, `#/weisheiten/${i + 1}`]), a === 'weisheiten')}${auf(tr('Hare-Krishna-Verse'), '#/krishna', KRISHNA.map((c, i) => [`${c.titel}<small>${c.de}</small>`, `#/krishna/${i + 1}`]), a === 'krishna')}${auf(tr('Gelassenheit'), '#/gelassenheit', [[tr('Situation durcharbeiten'), '#/gelassenheit/fall'], [tr('Fünf Wege aus dem Groll'), '#/gelassenheit/3'], [tr('Trockenübung'), '#/gelassenheit/5'], [tr('Nachricht prüfen'), '#/gelassenheit/nachricht'], [tr('Sieben Tage Gelassenheit'), '#/gelassenheit/7']], a === 'gelassenheit')}${auf('Ayurveda', '#/ayurveda', [[tr('Selbsttest'), '#/ayurveda/3'], [tr('Essen'), '#/ayurveda/4'], [tr('Bewegung'), '#/ayurveda/6'], [tr('Schlaf und Ruhe'), '#/ayurveda/7'], [tr('Dein Tag heute'), '#/ayurveda/8']], a === 'ayurveda')}${auf(tr('Üben'), '', [[tr('Weisheitskarten'), '#/ueben'], [tr('Zehn direkte Fragen'), '#/ueben/2'], [tr('Deine Antworten'), '#/ueben/3']], a === 'ueben')}</nav>`;
  /* Sprachwechsel lädt die Seite neu, damit alle Inhalte übersetzt ankommen */
  $$('[data-sprache]', d).forEach(b => b.onclick = () => { if (b.dataset.sprache === z.sprache) return; z.sprache = b.dataset.sprache; if (sichern()) location.reload(); else toast(tr('Speichern ist in diesem Browser nicht möglich')); });
  $$('[data-stimme]', d).forEach(b => b.onclick = () => { stimmeWahl(b.dataset.stimme === 'de'); $$('[data-stimme]', d).forEach(x => x.setAttribute('aria-pressed', x === b)); });
  const weg0 = dialog(d), weg = () => { d.classList.add('zu'); setTimeout(weg0, ruhig.matches ? 0 : 220); }; $('.dkn', d).onclick = weg; $('.dkn', d).focus({ preventScroll: true });
  d.onclick = e => { if (e.target === d) weg(); if (e.target.closest('a')) weg0(); }; d.onkeydown = e => { if (e.key === 'Escape') weg(); };
  let x0 = null; d.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true }); d.addEventListener('touchend', e => { if (x0 !== null && e.changedTouches[0].clientX - x0 < -70) weg(); });
  $('[aria-current]', d)?.scrollIntoView({ block: 'center' });
}
$('#burger').innerHTML = I('<path d="M4 7h16M4 12h16M4 17h16"/>'); $('#burger').onclick = menue;

/* ---------- Surprise: zufällige Fundstücke ---------- */
let fundRest = [];
function surprise() {
  const d = document.createElement('div'); d.className = 'fest fund'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', tr('Überraschung'));
  const zieh = () => { if (!fundRest.length) fundRest = mische(FUNDE); const f = fundRest.pop(); return `<article class="fkarte"><div class="fb">${ART.scene(f[3]).replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true"')}<span class="ftyp">${f[0]}</span></div><div class="ft"><h2>${f[1]}</h2><p>${f[2]}</p>${f[4] ? `<a href="${f[4]}">${f[5]}</a>` : ''}</div></article>`; };
  d.innerHTML = `<div class="fkopf"><button class="dkn" aria-label="${tr`Schließen`}">${IC.zu}</button></div><div class="slb" aria-live="polite"></div><div class="reihe"><button class="knopf">${tr`Noch eine Überraschung`}</button></div><svg class="knospe" viewBox="-140 -140 280 280" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<g style="--w:${i * 45}deg"><path d="${ART.petal(122, 42)}" fill="${i % 2 ? '#de8294' : '#c9637a'}"/></g>`).join('')}<circle r="20" fill="#ffd894"/></svg>`;
  const weg = dialog(d), b = bahn($('.slb', d), i => { while (i > $('.slb', d).children.length - 2 && $('.slb', d).children.length) b0(); });
  const b0 = () => b.dazu(zieh()); b0().inert = false; b0(); klang(); summ([15, 40, 15]);
  d.onclick = e => { if (e.target.closest('a')) weg(); }; $('.dkn', d).onclick = weg; $('.knopf', d).onclick = () => { b.geh(b.i + 1); summ(10); }; $('.knopf', d).focus({ preventScroll: true });
  d.onkeydown = e => { if (e.key === 'Escape') weg(); if (e.key === 'ArrowRight') b.geh(b.i + 1); if (e.key === 'ArrowLeft') b.geh(b.i - 1); };
}
$('#ueb').innerHTML = `<svg viewBox="-92 -100 184 122" aria-hidden="true">${ART.lotus()}</svg>`; $('#ueb').title = tr('Überrasch mich'); $('#ueb').setAttribute('aria-label', tr('Überrasch mich')); $('#ueb').onclick = surprise;

$('.kopf a').innerHTML = `${rad('var(--safran)')}<span>${tr`Buddhismus<i> verstehen</i>`}</span>`;
$('#hell').onclick = () => { z.licht = document.documentElement.dataset.licht === 'dunkel' ? 'hell' : 'dunkel'; sichern(); licht(); };

/* ---------- Stimme: Original oder Deutsch ---------- */
const tonZeig = () => { document.documentElement.dataset.ton = z.de ? 'de' : 'orig'; };
function stimmeWahl(de) { if (z.de === de) return; z.de = de; sichern(); tonZeig(); summ(10); if (tonWechsel) tonWechsel(); toast(de ? tr('Chants und Mantras jetzt auf Deutsch') : tr('Chants und Mantras jetzt im Original')); }
tonZeig();

/* ---------- Vollbild ---------- */
const vb = $('#voll'), vbIst = () => document.fullscreenElement || document.webkitFullscreenElement;
const vbZeig = () => { const a = !!vbIst(); vb.innerHTML = a ? I('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>') : I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'); vb.setAttribute('aria-label', a ? tr('Vollbild beenden') : tr('Vollbild')); vb.title = vb.getAttribute('aria-label'); };
const html = document.documentElement; vb.hidden = !(html.requestFullscreen || html.webkitRequestFullscreen); vbZeig();
vb.onclick = async () => { try { if (vbIst()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document); else await (html.requestFullscreen || html.webkitRequestFullscreen).call(html, { navigationUI: 'hide' }); } catch (e) { toast(tr('Vollbild ist hier nicht möglich')); } };
['fullscreenchange', 'webkitfullscreenchange'].forEach(e => document.addEventListener(e, vbZeig));

/* ---------- Installation als App ---------- */
let frageInstall = null;
const alsApp = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone;
function installiere() {
  const e = $('#inst'); if (!e) return; if (alsApp()) { e.hidden = true; return; } e.hidden = false; const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  e.innerHTML = `<div class="install"><p>${tr`<b>Als App auf deinem Gerät</b>${frageInstall ? tr('Mit eigenem Symbol, im Vollbild und auch ohne Internet.') : ios ? tr('In Safari: Teilen antippen, dann „Zum Home-Bildschirm“. Danach geht es auch ohne Internet.') : tr('In Chrome: Menü öffnen und „App installieren“ wählen. Danach geht es auch ohne Internet.')}`}</p>${frageInstall ? `<button class="knopf">${tr`App installieren`}</button>` : ''}</div>`;
  if (frageInstall) $('button', e).onclick = async () => { const f = frageInstall; frageInstall = null; f.prompt(); await f.userChoice; installiere(); };
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); frageInstall = e; installiere(); });
addEventListener('appinstalled', () => { frageInstall = null; toast(tr('Die App ist installiert')); const e = $('#inst'); if (e) e.hidden = true; });

/* ---------- Rahmen ---------- */
function licht() { const d = z.licht ? z.licht === 'dunkel' : matchMedia('(prefers-color-scheme:dark)').matches; document.documentElement.dataset.licht = d ? 'dunkel' : 'hell'; $('#hell').innerHTML = d ? IC.sonne : IC.mond; $('#hell').setAttribute('aria-label', d ? tr('Helle Ansicht') : tr('Dunkle Ansicht')); $('meta[name=theme-color]').content = d ? '#12152b' : '#1a1d3b'; }
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', licht); licht();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
addEventListener('scroll', () => { const l = $('.leiste'); if (l) { const h = document.documentElement.scrollHeight - innerHeight; l.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; } }, { passive: true });

let erst = true;
function route() {
  if (sitzungZu) sitzungZu(); halt();
  const [, a = '', b = '', c = ''] = location.hash.split('/'); document.title = tr('Buddhismus verstehen | Interaktiver Grundkurs');
  const male = () => {
    if (a === 'lektion') S.lektion(+b, c ? c - 1 : 0); else if (a === 'meditation') S.meditation(b); else if (a === 'training') S.training(b); else if (a === 'bewegung') S.bewegung(b); else if (a === 'gelassenheit') S.gelassenheit(b); else if (a === 'ueben') S.ueben(b); else if (a === 'chanten') S.chanten(+b); else if (a === 'krishna') S.krishna(+b); else if (a === 'weisheiten') S.weisheiten(+b); else if (a === 'mantras') S.mantras(+b); else if (a === 'ayurveda') S.ayurveda(b); else S.start();
    const t = { lektion: '', '': '', krishna: 'chanten', weisheiten: 'chanten', mantras: 'chanten', training: 'meditation', bewegung: 'meditation' }[a] ?? a; $$('.nav li a').forEach(n => n.getAttribute('href') === (t ? `#/${t}` : '#/') ? n.setAttribute('aria-current', 'page') : n.removeAttribute('aria-current'));
    $$('.zeig').forEach(e => io.observe(e)); if (!erst) { scrollTo(0, 0); if (!$('.sitz')) ($('.seite:not([inert]) :is(h1,h2)', main) || $('h1,h2', main))?.focus({ preventScroll: true }); } erst = false;
  };
  if (document.startViewTransition && !ruhig.matches && !erst && !b.match(/^[a-z]/)) document.startViewTransition(male); else male();
}
addEventListener('hashchange', route);
$('.nav ul').innerHTML = [['#/', tr('Kurs'), `<g class="dreh">${ART.spokes(16, 16, 12, 'currentColor', 1.9)}</g>`], ['#/meditation', tr('Meditieren'), `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M16,26C11,20 11,12 16,6C21,12 21,20 16,26Z"/><path d="M12,13C9,12 7,12 6,12C6,20 10,26 16,26C22,26 26,20 26,12C25,12 23,12 20,13"/><path d="M6,17C4,17 3,17 2,18C5,24 10,26 16,26C22,26 27,24 30,18C29,17 28,17 26,17"/></g>`], ['#/chanten', tr('Chanten'), `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7,15C7,23 11,26 16,26C21,26 25,23 25,15ZM5,15H27M16,11V6"/><path d="M10,10C8.500,8 8.500,6 10,4M22,10C23.500,8 23.500,6 22,4"/></g>`], ['#/gelassenheit', tr('Gelassenheit'), `<g transform="translate(16 7) scale(.86)" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linejoin="round"><path d="${BLATT}"/><path d="M0,2V15"/></g>`], ['#/ueben', tr('Üben'), `<g transform="rotate(45 16 16)" fill="none" stroke="currentColor" stroke-width="2"><path d="M8,8H24V24H8ZM13.300,5V27M18.700,5V27M5,13.300H27M5,18.700H27M13.300,5H18.700M13.300,27H18.700M5,13.300V18.700M27,13.300V18.700"/></g>`]].map(n => `<li><a href="${n[0]}"><svg viewBox="0 0 32 32" aria-hidden="true">${n[2]}</svg>${n[1]}</a></li>`).join('');
route();

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
})();
