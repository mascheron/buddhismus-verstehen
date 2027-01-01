/* Die Figur für Yoga und Chi Gong: ein Gelenkmodell, das zwischen Haltungen gleitet.
   Boden ist y = 0, oben ist negativ. Ansicht f = von vorn, s = von der Seite (Blick nach rechts).
   Haltung: p Becken, c Schultermitte, k Krümmung der Wirbelsäule, n Halswinkel, w Kopfdrehung, d Blick zur Seite,
   L/R Beine [Knöchel, Kniebeuge, Zehen], l/r Arme [Handgelenk, Ellbogenbeuge, Handrichtung, gerader Weg], o Lichtkugel.
   L und l sind von vorn links im Bild, von der Seite hinten. Füße und Hände stehen fest, Knie und Ellbogen ergeben sich. */
(() => {
  const BEIN = 46, ARM = 30, G = Math.PI / 180;
  const mix = (a, b, t) => a + (b - a) * t, mp = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)], ab = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const f1 = v => Math.round(v * 10) / 10;
  /* Gelenk zwischen a und e bei zwei gleich langen Gliedern, b = Beuge von -1 bis 1 */
  const knick = (a, e, l, b) => { const d = Math.max(.01, ab(a, e)), h = Math.sqrt(Math.max(0, l * l - d * d / 4)) * b; return [(a[0] + e[0]) / 2 - (e[1] - a[1]) / d * h, (a[1] + e[1]) / 2 + (e[0] - a[0]) / d * h]; };
  const reich = (a, e, l) => { const d = ab(a, e); return d > 2 * l ? mp(a, e, 2 * l / d) : e; };
  function wurzel(J, g) {
    if (J.v === 's') return 'LR'.includes(g) ? J.p : J.c;
    const q = J.c, dx = q[0] - J.p[0], dy = q[1] - J.p[1], d = Math.hypot(dx, dy) || 1, s = g === 'L' || g === 'l' ? -1 : 1, w = 'LR'.includes(g) ? 8 : 16, m = 'LR'.includes(g) ? J.p : J.c;
    return [m[0] - dy / d * w * s, m[1] + dx / d * w * s + ('lr'.includes(g) ? 3 : 0)];
  }
  function loese(H) {
    const J = { v: H.v, p: H.p, c: H.c, k: H.k || 0, n: H.n || 0, w: H.w ?? H.n ?? 0, d: H.d || 0, o: H.o || [0, -110, 4, 0] };
    for (const g of 'LRlr') { const l = 'LR'.includes(g) ? BEIN : ARM, a = wurzel(J, g), e = reich(a, H[g][0], l); J[g] = { e, b: H[g][1], j: knick(a, e, l, H[g][1]), z: H[g][2] || null, g: H[g][3] }; }
    return J;
  }
  function zwischen(A, B, t) {
    if (A.v !== B.v) return t < .5 ? A : B; if (t <= 0) return A; if (t >= 1) return B;
    const J = { v: B.v, p: mp(A.p, B.p, t), c: mp(A.c, B.c, t), o: A.o.map((x, i) => mix(x, B.o[i], t)) }; for (const x of 'knwd') J[x] = mix(A[x], B[x], t);
    for (const g of 'LRlr') {
      const a = A[g], b = B[g], arm = 'lr'.includes(g), l = arm ? ARM : BEIN, w = wurzel(J, g); let e;
      if (arm && !b.g && ab(a.e, b.e) > 14) { /* Arme schwingen im Bogen um die Schulter, außen herum */
        const wa = wurzel(A, g), wb = wurzel(B, g), links = J.v === 'f' && g === 'l', wi = (q, m) => { let x = Math.atan2(q[1] - m[1], q[0] - m[0]); if (links && x <= 0) x += 2 * Math.PI; return x; };
        const x = mix(wi(a.e, wa), wi(b.e, wb), t), d = mix(ab(a.e, wa), ab(b.e, wb), t); e = [w[0] + Math.cos(x) * d, w[1] + Math.sin(x) * d];
      } else e = mp(a.e, b.e, t);
      e = reich(w, e, l); const wa = wurzel(A, g), rest = a.b * b.b < 0 ? null : knick(wa, a.e, l, a.b);
      const k = rest ? knick(w, e, l, mix(a.b, b.b, t)).map((v, i) => v + (a.j[i] - rest[i]) * (1 - t)) : mp(a.j, b.j, t);
      const ha = a.z || hand(a), hb = b.z || hand(b); J[g] = { e, j: k, b: rest ? mix(a.b, b.b, t) : t < .5 ? a.b : b.b, z: a.z || b.z ? mp(ha, hb, t) : null };
    }
    return J;
  }
  const hand = x => { const d = ab(x.e, x.j) || 1; return [(x.e[0] - x.j[0]) / d * 7, (x.e[1] - x.j[1]) / d * 7]; };

  /* ---- Zeichnen ---- */
  const P = (x, y) => `${f1(x)},${f1(y)}`;
  function kapsel(a, b, r, s) { /* verjüngtes Glied mit runden Enden */
    const d = Math.max(.01, ab(a, b)), w = Math.atan2(b[1] - a[1], b[0] - a[0]); if (d <= Math.abs(r - s)) { const [m, q] = r > s ? [a, r] : [b, s]; return `M${P(m[0] - q, m[1])}a${f1(q)},${f1(q)} 0 1 1 ${f1(2 * q)},0a${f1(q)},${f1(q)} 0 1 1 ${f1(-2 * q)},0Z`; }
    const u = Math.acos((r - s) / d), A = [w + u, w - u], q = (m, r, x) => P(m[0] + Math.cos(x) * r, m[1] + Math.sin(x) * r);
    return `M${q(a, r, A[1])}L${q(b, s, A[1])}A${f1(s)},${f1(s)} 0 ${u > Math.PI / 2 ? 1 : 0} 1 ${q(b, s, A[0])}L${q(a, r, A[0])}A${f1(r)},${f1(r)} 0 ${u < Math.PI / 2 ? 1 : 0} 1 ${q(a, r, A[1])}Z`;
  }
  function rund(p) { let d = `M${P(...p[0])}`; const n = p.length; for (let i = 0; i < n; i++) { const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n]; d += `C${P(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6)} ${P(c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6)} ${P(...c)}`; } return d + 'Z'; }
  const KLEID = {
    yoga: { haut: '#d99a6c', haut2: '#b97a50', haar: '#2b1a2c', oben: '#e2725b', oben2: '#c4563f', hose: '#4a3f86', hose2: '#352c66', band: '#f7c46c' },
    qigong: { haut: '#dca377', haut2: '#bb8055', haar: '#1f1a26', oben: '#f4ead6', oben2: '#d3c4a6', hose: '#2f6a63', hose2: '#224f4a', band: '#c8452e' }
  };
  /* Umriss des Rumpfs: Breiten nach vorn und hinten entlang der Wirbelsäule */
  function rumpf(J, von, bis, flare = 0, atem = 0) {
    const s = J.v === 's', dx = J.c[0] - J.p[0], dy = J.c[1] - J.p[1], d = Math.hypot(dx, dy) || 1, m = [(J.p[0] + J.c[0]) / 2 - dy / d * J.k * 2, (J.p[1] + J.c[1]) / 2 + dx / d * J.k * 2];
    const pt = t => { const u = 1 - t; if (t < 0) { const q = pt(0), w = pt(.02), l = ab(q, w) || 1; return [q[0] + (w[0] - q[0]) / l * t * 55, q[1] + (w[1] - q[1]) / l * t * 55]; } return [u * u * J.p[0] + 2 * u * t * m[0] + t * t * J.c[0], u * u * J.p[1] + 2 * u * t * m[1] + t * t * J.c[1]]; };
    const B = s ? [[-.4, 11, 13], [0, 11, 14], [.25, 11, 10.5], [.5, 12, 11], [.75, 13.5, 12], [.95, 10, 11], [1.08, 5, 6]] : [[-.4, 15, 15], [0, 15, 15], [.3, 12.5, 12.5], [.55, 14, 14], [.8, 17, 17], [.97, 17.5, 17.5], [1.1, 9, 9]];
    const br = (t, i) => { let k = 1; while (k < B.length - 1 && B[k][0] < t) k++; const a = B[k - 1], b = B[k], q = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))); return mix(a[i], b[i], q) + (t > .4 && t < 1 ? atem : 0) + (t < .1 ? flare * (.1 - t) * 2 : 0); };
    const V = [], H = []; for (let i = 0; i <= 8; i++) { const t = mix(von, bis, i / 8), a = pt(t), b = pt(t + .01), l = ab(a, b) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; V.push([a[0] + nx * br(t, 1), a[1] + ny * br(t, 1)]); H.unshift([a[0] - nx * br(t, 2), a[1] - ny * br(t, 2)]); }
    return [...V, ...H];
  }
  const TEILE = {
    f: ['Lf', 'L2', 'L1', 'Rf', 'R2', 'R1', 'hue', 'hals', 'rumpf', 'band', 'dutt', 'kopf', 'haar', 'gesicht', 'ku', 'l1', 'r1', 'l2', 'r2', 'lh', 'rh'],
    s: ['ku', 'l1', 'l2', 'lh', 'Lf', 'L2', 'L1', 'hals', 'Rf', 'R2', 'R1', 'hue', 'rumpf', 'band', 'dutt', 'kopf', 'haar', 'gesicht', 'rh', 'r2', 'r1']
  };
  function formen(J, stil, atem = 0) {
    const q = stil === 'qigong', s = J.v === 's', o = {}, w = {};
    for (const g of 'LRlr') w[g] = wurzel(J, g);
    for (const g of 'LR') {
      const x = J[g], z = x.z || (s ? [14, 3] : [g === 'L' ? -4 : 4, 5]), e = x.e;
      o[g + '1'] = kapsel(w[g], x.j, q ? 11.5 : 10.5, q ? 9.5 : 7.5); o[g + '2'] = kapsel(x.j, q ? mp(x.j, e, .93) : mp(x.j, e, .86), q ? 9.5 : 7.5, q ? 9 : 5.4);
      o[g + 'f'] = kapsel(x.j, e, 3, 4.4) + kapsel(e, [e[0] + z[0], e[1] + z[1]], 4.6, 3.2);
    }
    for (const g of 'lr') {
      const x = J[g], z = x.z || hand(x), e = x.e; o[g + '1'] = kapsel(w[g], x.j, q ? 8.5 : 6.6, q ? 7.4 : 5.2); o[g + '2'] = q ? kapsel(x.j, mp(x.j, e, .9), 7.2, 7.6) : kapsel(x.j, e, 5.2, 3.8);
      o[g + 'h'] = kapsel(mp(x.j, e, .8), e, 3.6, 3.6) + kapsel(e, [e[0] + z[0], e[1] + z[1]], 4.1, 2.8);
    }
    o.hue = s ? kapsel(J.p, J.p, 13, 13) : kapsel(w.L, w.R, 12, 12);
    o.rumpf = rund(rumpf(J, q ? -.36 : .12, 1.08, q ? 5 : 0, atem)); { const B = rumpf(J, .1, .22, 0, 0); o.band = q ? `M${B.map(a => P(...a)).join('L')}Z` : ''; }
    const k = [J.c[0] + Math.sin(J.n * G) * 25, J.c[1] - Math.cos(J.n * G) * 25]; o.hals = kapsel(J.c, k, 5.6, 5);
    const T = `translate(${P(...k)}) rotate(${f1(J.w)})`, x = f1(J.d * 4.5);
    if (s) { o.kopf = 'M-10,-4C-10,-15 9,-16 11,-5C11,-3 11.5,-2 13.6,1.6C13.8,3 12,3 11.6,4C12,6 11.5,7 11,8C10.5,12 7,13 3,12C-6,12 -10,5 -10,-4Z'; o.haar = 'M10.6,-6C8,-7 5,-9 3,-8C2,-3 0,0 -2,1C-3,5 -5,8 -8,7C-14,1 -14,-9 -6,-13.500C2,-17 11,-13 10.600,-6Z'; o.dutt = 'M-17,-10a6.500,6.500 0 1 1 13,0a6.500,6.500 0 1 1 -13,0Z'; o.gesicht = 'M6,-.5q2,1.600 4,.2M8.5,7q1.500,.4 2.300,-.6'; }
    else { o.kopf = 'M-10.500,-3C-10.500,-16 10.500,-16 10.500,-3C10.500,6 5,13 0,13C-5,13 -10.500,6 -10.500,-3Z'; o.haar = `M-11.500,-1C-13,-18 13,-18 11.500,-1C10,-5 ${f1(6 + J.d * 4)},-9 ${f1(J.d * 4)},-9.500C${f1(-6 + J.d * 4)},-9 -10,-5 -11.500,-1Z`; o.dutt = 'M-6.500,-17a6.500,6.500 0 1 1 13,0a6.500,6.500 0 1 1 -13,0Z'; o.gesicht = `M${x - 6},-.5q2,1.600 4,0M${+x + 2},-.5q2,1.600 4,0M${f1(x - 2.6)},6.500q2.600,2 5.200,0`; }
    return { o, T };
  }
  const FARBE = (K, t, s, q) => ({ hals: K.haut2, kopf: K.haut, haar: K.haar, dutt: K.haar, hue: K.hose, rumpf: K.oben, band: K.band })[t] || (t[1] === 'f' ? (s && t[0] === 'L' ? K.haut2 : K.haut) : t[1] === 'h' ? (s && t[0] === 'l' ? K.haut2 : K.haut) : 'LR'.includes(t[0]) ? (t[0] === 'L' ? K.hose2 : K.hose) : q ? (t[0] === 'l' && s ? K.oben2 : K.oben) : s && t[0] === 'l' ? K.haut2 : K.haut);
  const KOPF = ['dutt', 'kopf', 'haar', 'gesicht'];
  function svg(J, stil) {
    const { o, T } = formen(J, stil), K = KLEID[stil], s = J.v === 's', q = stil === 'qigong';
    return `<g class="figur">${TEILE[J.v].map(t => t === 'ku' ? `<circle class="kugel" fill="url(#ku)" cx="${f1(J.o[0])}" cy="${f1(J.o[1])}" r="${f1(J.o[2] * 1.3)}" opacity="${f1(J.o[3])}"/>` : t === 'gesicht' ? `<path data-k="${t}" d="${o[t]}" transform="${T}" fill="none" stroke="#5a2f26" stroke-width="1.300" stroke-linecap="round"/>` : `<path data-k="${t}" d="${o[t]}" fill="${FARBE(K, t, s, q)}"${KOPF.includes(t) ? ` transform="${T}"` : ''}${q && /^[lr][12]$/.test(t) ? ` stroke="${K.oben2}" stroke-width=".8"` : ''}/>`).join('')}</g>`;
  }

  /* ---- Bühne: runde Landschaft hinter der Figur ---- */
  const HG = {
    yoga: `<linearGradient id="by" x2="0" y2="1"><stop stop-color="#5d4a8a"/><stop offset=".45" stop-color="#e08f7c"/><stop offset=".75" stop-color="#fbd9a0"/></linearGradient>`,
    qigong: `<linearGradient id="bq" x2="0" y2="1"><stop stop-color="#2d6f7d"/><stop offset=".5" stop-color="#8fc0b4"/><stop offset=".8" stop-color="#eaf0d6"/></linearGradient>`
  };
  const bambus = (x, h, c) => `<g stroke="${c}" stroke-width="4.500" fill="none"><path d="M${x},100V${-h}" stroke-dasharray="25 1.500"/></g><g fill="${c}">${[.2, .45, .7, .95].map((k, i) => `<path transform="translate(${x} ${100 - (100 + h) * k}) rotate(${i % 2 ? 152 : 28})" d="M0,0C8,-5 18,-5 26,0C18,4 8,4 0,0Z"/>`).join('')}</g>`;
  const buehne = stil => `<defs>${HG[stil]}<clipPath id="bk"><circle r="158"/></clipPath><radialGradient id="ku"><stop stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffe08a" stop-opacity=".75"/><stop offset="1" stop-color="#ffc24d" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#bk)">` + (stil === 'yoga'
    ? `<rect x="-160" y="-160" width="320" height="320" fill="url(#by)"/><g class="sonne"><circle cy="-22" r="74" fill="#ffe9b8" opacity=".28"/><circle cy="-22" r="52" fill="#fff0c9" opacity=".8"/></g><path d="M-160,40C-120,0 -100,8 -70,34C-40,6 -20,16 10,38C50,-4 80,4 110,30C130,16 150,20 160,30V160H-160Z" fill="#a8607f" opacity=".55"/><path d="M-160,66C-110,40 -60,52 0,62C60,44 110,48 160,62V160H-160Z" fill="#6b4379" opacity=".7"/><path d="M-160,86H160V160H-160Z" fill="#3f2b58"/><path d="M-124,90H124L136,104H-136Z" fill="#3aa08f"/><path d="M-136,104H136V108H-136Z" fill="#247567"/>`
    : `<rect x="-160" y="-160" width="320" height="320" fill="url(#bq)"/><circle cx="66" cy="-88" r="26" fill="#fff6da" opacity=".85"/><path d="M-160,20C-130,-50 -118,-70 -104,-66C-88,-60 -84,-10 -60,0C-44,-30 -34,-36 -24,-30C-6,-16 0,20 24,24C50,-20 66,-34 80,-26C100,-10 120,10 160,4V160H-160Z" fill="#4d8f8c" opacity=".55"/><g class="nebel"><ellipse cx="-50" cy="30" rx="120" ry="12" fill="#fff" opacity=".4"/><ellipse cx="80" cy="48" rx="110" ry="10" fill="#fff" opacity=".45"/></g><path d="M-160,70C-100,52 -40,62 20,66C80,56 120,58 160,66V160H-160Z" fill="#3f7f6a"/><path d="M-160,88C-60,82 60,82 160,88V160H-160Z" fill="#265a4c"/>${bambus(-132, 120, '#2c6650')}${bambus(-116, 90, '#3d7f60')}${bambus(130, 104, '#2c6650')}`)
    + `<ellipse class="schatten" cy="97" rx="60" ry="6" fill="#170f2b" opacity=".35"/></g><circle r="158" fill="none" stroke="#fff6df" stroke-opacity=".35" stroke-width="2"/>`;

  /* ---- Ablauf: Liste von [Haltung, Sekunden gleiten, Sekunden halten, Wort] ---- */
  const KAMERA = 95;
  function buehnenfigur(el, stil, ruhig) {
    el.innerHTML = buehne(stil) + `<g class="fh" transform="translate(0 ${KAMERA})"></g>`; const halt = el.querySelector('.fh'), schatten = el.querySelector('.schatten'); let sicht = '', pf = {}, kugel, J = null, von = null, start = 0, name = null, M = null, letzt = 0;
    const H = h => h.J || (h.J = loese(h)), male = (jetzt, t, blende) => {
      if (jetzt.v !== sicht) { sicht = jetzt.v; halt.innerHTML = svg(jetzt, stil); pf = {}; halt.querySelectorAll('[data-k]').forEach(p => pf[p.dataset.k] = p); kugel = halt.querySelector('.kugel'); }
      const { o, T } = formen(jetzt, stil, ruhig ? 0 : Math.sin(t * .9) * .7); for (const k in pf) { pf[k].setAttribute('d', o[k]); if (KOPF.includes(k)) pf[k].setAttribute('transform', T); }
      kugel.setAttribute('cx', f1(jetzt.o[0])); kugel.setAttribute('cy', f1(jetzt.o[1])); kugel.setAttribute('r', f1(jetzt.o[2] * 1.3)); kugel.setAttribute('opacity', jetzt.o[3].toFixed(2));
      const X = [jetzt.L.e[0], jetzt.R.e[0], jetzt.p[0], ...(jetzt.c[1] > -75 ? [jetzt.c[0]] : [])], a = Math.min(...X), b = Math.max(...X); schatten.setAttribute('cx', f1((a + b) / 2)); schatten.setAttribute('rx', f1((b - a) / 2 + 24)); halt.style.opacity = blende;
    };
    return {
      /* Stand der Bewegung m zur Zeit t; gibt das Wort zum Atem zurück */
      zeig(n, m, t) {
        if (n !== name || t < start || Math.abs(t - letzt) > 3) { von = J || H(m[m.length - 1][0]); if (n !== name || t < start) start = t; name = n; M = m; if (!J) start = t - m.reduce((a, x) => a + x[1] + x[2], 0); } letzt = t;
        const ges = M.reduce((a, x) => a + x[1] + x[2], 0); let e = t - start, erst = e < ges; if (M.length === 1 && e >= ges) e = ges - .001; else e %= ges; let i = 0; while (i < M.length - 1 && e >= M[i][1] + M[i][2]) { e -= M[i][1] + M[i][2]; i++; }
        const ziel = H(M[i][0]), A = i ? H(M[i - 1][0]) : erst ? von : H(M[M.length - 1][0]), q = Math.min(1, e / Math.max(.01, M[i][1])), s = ruhig ? 1 : q * q * (3 - 2 * q); J = zwischen(A, ziel, s);
        male(J, t, A.v !== ziel.v && !ruhig ? Math.abs(1 - 2 * s).toFixed(2) : 1); return M[i][3] || '';
      }
    };
  }
  const spiegel = h => { const m = a => a && [-a[0], a[1], ...a.slice(2)], a = x => [m(x[0]), -x[1], m(x[2]), x[3]]; return { ...h, J: null, p: m(h.p), c: m(h.c), k: -(h.k || 0), n: -(h.n || 0), w: -(h.w ?? h.n ?? 0), d: -(h.d || 0), o: m(h.o), L: a(h.R), R: a(h.L), l: a(h.r), r: a(h.l) }; };
  window.FIGUR = { loese, zwischen, svg, buehne, KAMERA, spiegel, buehnenfigur, klein: (h, stil) => `<svg viewBox="-160 -160 320 320" aria-hidden="true">${buehne(stil)}<g transform="translate(0 ${KAMERA})">${svg(h.J || (h.J = loese(h)), stil)}</g></svg>` };
})();
