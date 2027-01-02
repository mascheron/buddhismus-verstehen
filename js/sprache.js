/* Sprache der Oberfläche: Deutsch ist der Grundtext, Englisch kommt aus den Wörterbüchern js/en-*.js.
   Was dort fehlt, bleibt deutsch. Die Stimmen sprechen immer Deutsch oder das Original. */
(() => {
  let en = false;
  try { en = JSON.parse(localStorage.getItem('buddhismus-kurs') || '{}').sprache === 'en'; } catch (e) { /* privater Modus */ }
  window.EN = {};
  if (en) for (const n of ['oberflaeche', 'kurs', 'ueben', 'chanten']) document.write(`<script src="js/en-${n}.js"><\/script>`);
  /* tr('Text') oder tr`Frage ${i} von ${n}`, im Wörterbuch steht dann „Frage {0} von {1}“ */
  window.tr = (s, ...w) => { const k = typeof s === 'string' ? s : s.reduce((a, t, i) => `${a}{${i - 1}}${t}`); return (Object.hasOwn(EN, k) ? EN[k] : k).replace(/\{(\d)\}/g, (m, i) => i in w ? w[i] : m); };
  /* läuft vor js/app.js: übersetzt die Inhaltsdaten an Ort und Stelle und die festen Teile der Seite. Kleingeschriebene Einzelwörter sind Kennungen. */
  window.spracheAnwenden = () => {
    if (!en) return;
    const geh = o => { for (const k in o) { const v = o[k]; if (typeof v === 'string') { if (!/^[a-z0-9-]+$/.test(v)) o[k] = tr(v); } else if (v && typeof v === 'object') geh(v); } };
    /* Deutsche Verse werden so gesprochen, wie sie da stehen: Wortlaut behalten, Englisch darunter */
    const verse = WEISHEITEN.filter(c => c.g !== 'mantra').map(c => [c, c.z.map(([t]) => [t, tr(t)])]);
    [KURS, PFAD, TAG, KARTEN, WEGE, SZENEN, PLAN, MEDGRUPPEN, MEDITATIONEN, TRAINGRUPPEN, TRAINING, TRAININGTEXTE, BEWEGGRUPPEN, BEWEGUNG, BEWEGUNGTEXTE, CHANTGRUPPEN, CHANTS, LAUTE, KRISHNAGRUPPEN, KRISHNA, WEISHEITSGRUPPEN, WEISHEITEN, MANTRAGRUPPEN, MANTRAS, DOSHA, DTEST, GESCHMACK, ROUTINE, FUNDE].forEach(geh);
    verse.forEach(([c, zeilen]) => c.z = zeilen);
    const q = s => document.querySelector(s), marke = (s, a) => q(s).setAttribute(a, tr(q(s).getAttribute(a)));
    document.documentElement.lang = 'en'; document.title = tr(document.title); marke('meta[name=description]', 'content');
    q('.sprung').textContent = tr('Zum Inhalt'); q('.marke').textContent = tr('Buddhismus verstehen');
    marke('#burger', 'aria-label'); marke('.kopf a', 'aria-label'); marke('#ton', 'aria-label'); marke('.nav', 'aria-label');
  };
})();
