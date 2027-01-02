/* Alle Illustrationen des Kurses, als SVG gezeichnet.
   Eine Landschaft, viele Tageszeiten: von der Nacht des Erwachens bis zum hellen Tag. */
(function () {
  let W = 1200;
  const H = 700;

  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const n = v => Math.round(v * 10) / 10;

  function smooth(pts) {
    let d = `M${n(pts[0][0])},${n(pts[0][1])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)},${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)},${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])},${n(p2[1])}`;
    }
    return d;
  }
  /* Bergkamm: y = Grundhöhe, amp = Höhe der Gipfel */
  function ridge(seed, y, amp, steps, fill, extra = '') {
    const r = rng(seed), pts = [];
    for (let i = 0; i <= steps; i++) {
      const k = i % 2 ? 0.35 + r() * 0.75 : 0.05 + r() * 0.4;
      pts.push([-60 + (W + 120) * (i + (i && i < steps ? (r() - .5) * .7 : 0)) / steps, y - amp * k]);
    }
    return `<path d="${smooth(pts)}L${W + 60},${H + 20}L-60,${H + 20}Z" fill="${fill}" ${extra}/>`;
  }
  const lin = (id, stops, x2 = 0, y2 = 1) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
  const rad = (id, stops) => {
    const [o1, c1, a1 = 1] = stops[stops.length - 2], [o2, c2] = stops[stops.length - 1];
    const f = [[.3, .55], [.55, .25], [.78, .07]].map(([t, a]) => [o1 + (o2 - o1) * t, c2, +(a1 * a).toFixed(3)]);
    stops = [...stops.slice(0, -1), ...f, [o2, c2, 0]];
    return `<radialGradient id="${id}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
  };
  const sky = id => `<rect width="${W}" height="${H}" fill="url(#${id})"/>`;
  const glow = (id, x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`;

  function stars(seed, count, maxY, color = '#fff6de') {
    const r = rng(seed); let s = '';
    for (let i = 0; i < count; i++) {
      const a = 0.25 + r() * 0.7;
      s += `<circle cx="${n(r() * W)}" cy="${n(r() * r() * maxY + 8)}" r="${n(0.7 + r() * 1.5)}" fill="${color}" opacity="${n(a)}"${i % 7 === 0 ? ` class="tw" style="animation-delay:${n(-r() * 6)}s"` : ''}/>`;
    }
    return s;
  }
  function mist(seed, y, color, op = 0.5, count = 5) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < count; i++) {
      const w = 260 + r() * 420, x = r() * W, yy = y + (r() - 0.5) * 50;
      s += `<ellipse cx="${n(x)}" cy="${n(yy)}" rx="${n(w)}" ry="${n(8 + r() * 15)}" fill="${color}" opacity="${n(op * (0.4 + r() * 0.6))}"/>`;
    }
    return `<g class="drift" filter="url(#weich)">${s}</g>`;
  }
  const birds = (x, y, c, k = 1) => `<g fill="none" stroke="${c}" stroke-width="${2.4 * k}" stroke-linecap="round">${
    [[0, 0, 15], [38, -17, 12], [72, 5, 11], [104, -23, 9], [-34, 13, 10]].map(([a, b, w]) =>
      `<path d="M${n(x + (a - w) * k)},${n(y + (b - w * 0.35) * k)}q${n(w * .6 * k)},${n(-w * .35 * k)} ${n(w * k)},${n(w * .4 * k)}q${n(w * .4 * k)},${n(-w * .75 * k)} ${n(w * k)},${n(-w * .4 * k)}"/>`).join('')}</g>`;

  /* Sitzende Gestalt, Ursprung = Mitte der Sitzfläche */
  function sitter(x, y, k, c) {
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <ellipse cx="0" cy="2" rx="128" ry="13" fill="${c.shadow}" opacity=".45"/>
      <path d="M-16,-176C-18,-160 -26,-156 -46,-150C-66,-143 -70,-122 -74,-98C-78,-76 -80,-58 -66,-46L-20,-30L20,-30L66,-46C80,-58 78,-76 74,-98C70,-122 66,-143 46,-150C26,-156 18,-160 16,-176Z" fill="${c.skin}"/>
      <path d="M18,-158C30,-154 42,-152 50,-148C68,-141 71,-120 75,-97C79,-74 82,-54 66,-42L0,-26L-48,-38C-52,-58 -50,-78 -46,-94C-32,-112 -4,-134 18,-158Z" fill="${c.robe}"/>
      <path d="M18,-158C-2,-132 -30,-112 -46,-94C-47,-88 -48,-82 -49,-76C-24,-98 14,-118 34,-152Z" fill="${c.fold}"/>
      <path d="M44,-132C50,-108 50,-84 42,-62M26,-122C32,-102 30,-82 20,-64" fill="none" stroke="${c.fold}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M-116,-16C-122,-40 -84,-54 -44,-54C-20,-54 -8,-46 0,-44C8,-46 20,-54 44,-54C84,-54 122,-40 116,-16C112,2 60,6 0,2C-60,6 -112,2 -116,-16Z" fill="${c.robe}"/>
      <path d="M-104,-10C-60,-2 -18,-10 30,-30C56,-40 84,-34 104,-22C84,-26 62,-24 42,-14C14,0 -50,6 -104,-10Z" fill="${c.fold}"/>
      <path d="M-70,-62C-64,-46 -40,-40 -22,-39C-10,-44 10,-44 22,-39C10,-29 -12,-29 -26,-31C-46,-32 -72,-40 -70,-62Z" fill="${c.skin}"/>
      <ellipse cx="0" cy="-40" rx="23" ry="7.5" fill="${c.skin}"/><path d="M-20,-41C-8,-35 8,-35 20,-41" fill="none" stroke="${c.line}" stroke-width="1.6" opacity=".5"/>
      <path d="M-25,-207C-32,-206 -31,-184 -26,-178M25,-207C32,-206 31,-184 26,-178" stroke="${c.skin}" stroke-width="7" stroke-linecap="round" fill="none"/>
      <path d="M0,-240C18,-240 26,-226 26,-208C26,-188 15,-168 0,-168C-15,-168 -26,-188 -26,-208C-26,-226 -18,-240 0,-240Z" fill="${c.skin}"/>
      <path d="M-27,-206C-29,-234 -15,-244 -10,-245C-10,-257 10,-257 10,-245C15,-244 29,-234 27,-206C22,-222 12,-227 0,-227C-12,-227 -22,-222 -27,-206Z" fill="${c.hair}"/>
      <path d="M-17,-203q6,4 12,0M5,-203q6,4 12,0M-5,-182q5,3 10,0M0,-202v9" fill="none" stroke="${c.line}" stroke-width="1.7" stroke-linecap="round" opacity=".75"/>
    </g>`;
  }
  const FIG = { skin: '#b9794f', robe: '#d9782d', fold: '#b4561d', hair: '#2a2130', line: '#5a2f1c', shadow: '#0c1226' };
  const sil = c => ({ skin: c, robe: c, fold: c, hair: c, line: c, shadow: c });

  const leaf = (x, y, s, a, c) => `<path transform="translate(${n(x)} ${n(y)}) rotate(${n(a)}) scale(${n(s)})" d="M0,0C-9,-5 -12,3 -8,10C-5,15 -1,18 0,27C1,18 5,15 8,10C12,3 9,-5 0,0Z" fill="${c}"/>`;
  const petal = (len, w) => `M0,0C${-w},${-len * .32} ${-w * .8},${-len * .74} 0,${-len}C${w * .8},${-len * .74} ${w},${-len * .32} 0,0Z`;

  /* Bodhibaum: Stamm, Äste, Krone aus Laubwolken, herzförmige Blätter am Rand */
  function bodhi(x, y, k, c, seed = 7) {
    const r = rng(seed); let a = '', b = '', d = '', e = '';
    for (let i = 0; i < 54; i++) {
      const t = r() * Math.PI * 2, q = Math.sqrt(r());
      const px = Math.cos(t) * q * 285, py = -390 + Math.sin(t) * q * 118 + Math.abs(Math.cos(t) * q) * 42, s = 34 + r() * 36;
      a += `<circle cx="${n(px)}" cy="${n(py)}" r="${n(s)}"/>`;
      if (i % 2) b += `<circle cx="${n(px * .94 + 5)}" cy="${n(py - 15)}" r="${n(s * .72)}"/>`;
      if (i % 4 === 1) d += `<circle cx="${n(px * .9 + 12)}" cy="${n(py - 30)}" r="${n(s * .42)}"/>`;
    }
    for (let i = 0; i < 74; i++) {
      const t = (i / 74) * Math.PI * 2, px = Math.cos(t) * (290 + r() * 42), py = -380 + Math.sin(t) * (122 + r() * 44) + Math.abs(Math.cos(t)) * 46;
      e += leaf(px, py, .7 + r() * .7, (r() - .5) * 80, [c.l1, c.l2, c.l3][i % 3]);
    }
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M-78,8C-52,-4 -40,-50 -36,-110C-32,-178 -60,-220 -128,-290L-112,-302C-60,-252 -30,-240 -16,-206C-12,-252 -22,-290 -30,-350L-8,-352C-4,-300 4,-262 12,-222C34,-252 72,-276 122,-316L136,-302C78,-252 42,-206 38,-120C36,-60 48,-6 82,8C48,2 34,4 18,10C4,2 -10,2 -22,10C-38,2 -52,4 -78,8Z" fill="${c.trunk}"/>
      <path d="M-12,-190C-8,-130 -16,-60 -24,0M14,-196C18,-130 12,-70 20,0M-58,-226C-36,-204 -26,-180 -24,-140" fill="none" stroke="${c.bark}" stroke-width="5" stroke-linecap="round" opacity=".6"/>
      <g fill="${c.l1}">${a}</g><g fill="${c.l2}">${b}</g><g fill="${c.l3}" opacity=".8">${d}</g>${e}</g>`;
  }
  function lotus(x, y, k, c, extra = '') {
    const p = (len, w, angs, f) => angs.map(a => `<path d="${petal(len, w)}" transform="rotate(${a})" fill="${f}"/>`).join('');
    return `<g transform="translate(${x} ${y}) scale(${k})" ${extra}>
      <ellipse cx="0" cy="4" rx="84" ry="13" fill="${c.pad}"/>
      ${p(84, 23, [-74, 74, -58, 58], c.a)}${p(92, 25, [-40, 40, -21, 21], c.b)}${p(94, 25, [0], c.c)}${p(66, 23, [-52, 52, -30, 30], c.c)}${p(58, 22, [-12, 12], c.d)}
    </g>`;
  }
  const ROSA = { pad: '#2f5d55', a: '#c9637a', b: '#de8294', c: '#f0a9b2', d: '#fbd5d3' };

  function water(seed, y0, y1, c, count = 34) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < count; i++) {
      const t = r(), y = y0 + (y1 - y0) * t, w = 20 + 130 * t * r() + 20, x = r() * W;
      s += `<path d="M${n(x - w)},${n(y)}q${n(w)},${n(-3 - 4 * t)} ${n(w * 2)},0q${n(-w)},${n(3 + 3 * t)} ${n(-w * 2)},0Z" fill="${c}" opacity="${n(.15 + r() * .35)}"/>`;
    }
    return s;
  }
  const spokes = (x, y, r, c, w) => {
    let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/><circle cx="${x}" cy="${y}" r="${r * .22}" fill="none" stroke="${c}" stroke-width="${w * .8}"/><circle cx="${x}" cy="${y}" r="${r * .07}" fill="${c}"/>`;
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      s += `<path d="M${n(x + Math.cos(a) * r * .22)},${n(y + Math.sin(a) * r * .22)}L${n(x + Math.cos(a) * r)},${n(y + Math.sin(a) * r)}" stroke="${c}" stroke-width="${w * .7}"/><circle cx="${n(x + Math.cos(a) * r * 1.0)}" cy="${n(y + Math.sin(a) * r)}" r="${w * .95}" fill="${c}"/>`;
    }
    return s;
  };
  function monk(x, y, k, robe, fold, skin) {
    return `<g transform="translate(${x} ${y}) scale(${k})">
      <ellipse cx="4" cy="1" rx="34" ry="5" fill="#2a2440" opacity=".25"/>
      <path d="M-9,-14L-12,-1L1,-1L0,-14ZM8,-14L10,-3L22,-3L17,-14Z" fill="${skin}"/>
      <path d="M-4,-140C-20,-136 -26,-118 -27,-96C-29,-66 -29,-38 -25,-10C-8,-4 14,-5 27,-11C27,-40 27,-66 24,-92C22,-116 18,-136 4,-140Z" fill="${robe}"/>
      <path d="M-22,-112C-6,-96 6,-62 4,-8M-26,-70C-14,-56 -10,-34 -12,-8M20,-112C10,-104 2,-98 -2,-92" fill="none" stroke="${fold}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M12,-104C26,-98 34,-90 40,-84L36,-77C24,-80 14,-86 8,-92Z" fill="${skin}"/>
      <path d="M24,-88C22,-70 32,-62 42,-62C52,-62 62,-70 60,-88Z" fill="#33283a"/><ellipse cx="42" cy="-88" rx="18" ry="4" fill="#57455a"/>
      <path d="M-5,-150L6,-150L8,-134L-8,-136Z" fill="${skin}"/><ellipse cx="3" cy="-161" rx="13" ry="15.5" fill="${skin}"/><path d="M-10,-163C-10,-178 14,-180 16,-165C8,-170 -2,-168 -5,-156C-8,-157 -10,-160 -10,-163Z" fill="#3a2a30" opacity=".55"/>
    </g>`;
  }
  const palm = (x, y, h, lean, c) => {
    let f = '';
    for (let i = 0; i < 9; i++) {
      const a = -195 + i * 26, q = a * Math.PI / 180, L = h * .36;
      const ex = Math.cos(q) * L, ey = Math.sin(q) * L * .6 + L * .32;
      f += `<path d="M0,0Q${n(ex * .55)},${n(Math.sin(q) * L * .8 - L * .12)} ${n(ex)},${n(ey)}Q${n(ex * .45)},${n(Math.sin(q) * L * .45)} 0,0Z"/>`;
    }
    return `<g fill="${c}"><path d="M${x - h * .022},${y}Q${x + lean * .2},${y - h * .5} ${x + lean - 2},${y - h}L${x + lean + 3},${y - h}Q${x + lean * .2 + h * .04},${y - h * .5} ${x + h * .028},${y}Z"/><g transform="translate(${x + lean} ${y - h})">${f}</g></g>`;
  };
  /* Thailändisches Tempeldach */
  const temple = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">
    <rect x="-120" y="-70" width="240" height="70" fill="${c.wall}"/>
    ${[-96, -62, 40, 74].map(a => `<rect x="${a}" y="-58" width="22" height="58" rx="2" fill="${c.dark}"/>`).join('')}
    <path d="M-20,0V-46Q0,-72 20,-46V0Z" fill="${c.lamp}"/>
    <path d="M-168,-58C-130,-72 -112,-92 -96,-122L96,-122C112,-92 130,-72 168,-58L150,-54C60,-62 -60,-62 -150,-54Z" fill="${c.roof}"/>
    <path d="M-122,-112C-90,-130 -68,-160 -52,-196L52,-196C68,-160 90,-130 122,-112L106,-108C50,-116 -50,-116 -106,-108Z" fill="${c.roof2}"/>
    <path d="M-76,-186C-44,-208 -14,-252 0,-306C14,-252 44,-208 76,-186L62,-183C30,-190 -30,-190 -62,-183Z" fill="${c.roof}"/>
    <path d="M-168,-58q-16,-4 -20,-22q8,12 24,10ZM168,-58q16,-4 20,-22q-8,12 -24,10ZM-122,-112q-14,-4 -18,-20q8,11 22,9ZM122,-112q14,-4 18,-20q-8,11 -22,9ZM-3,-300L0,-344L3,-300Z" fill="${c.gold}"/>
  </g>`;
  const stupa = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">
    <path d="M-230,0V-30H230V0ZM-196,-30V-58H196V-30ZM-164,-58V-82H164V-58Z" fill="${c.base}"/>
    <path d="M-230,-30H230V-25H-230ZM-196,-58H196V-53H-196ZM-164,-82H164V-77H-164Z" fill="${c.shade}"/>
    <path d="M-140,-82C-156,-170 -110,-246 0,-250C110,-246 156,-170 140,-82Z" fill="${c.dome}"/>
    <path d="M24,-249C118,-240 155,-168 140,-82H84C104,-150 92,-216 24,-249Z" fill="${c.shade}"/>
    <rect x="-36" y="-288" width="72" height="42" fill="${c.base}"/><rect x="-44" y="-296" width="88" height="10" fill="${c.shade}"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${-28 + i * 3},${-298 - i * 15}h${56 - i * 6}l-3,-13h${-50 + i * 6}Z" fill="${i % 2 ? c.gold2 : c.gold}"/>`).join('')}
    <path d="M-3,-430L0,-470L3,-430Z" fill="${c.gold}"/><circle cx="0" cy="-472" r="5" fill="${c.gold}"/>
  </g>`;

  const scenes = {
    erwachen(cx = 600) {
      const R = W + 20;
      return {
        defs: lin('e1', [[0, '#0f1836'], [.42, '#2a3566'], [.68, '#8a5c86'], [.84, '#e39a7f'], [1, '#f7cf96']]) + rad('e2', [[0, '#ffe9b8', .95], [.35, '#fbc98a', .4], [1, '#fbc98a', 0]]) + rad('e3', [[0, '#fff8dc', 1], [.18, '#fff3c9', .5], [1, '#fff3c9', 0]]),
        body: sky('e1') + stars(3, Math.round(W / 9), 420) + glow('e3', cx - 215, 70, 70) + `<path transform="translate(${cx - 1045} -58)" d="M830,98L834,124L860,128L834,132L830,158L826,132L800,128L826,124Z" fill="#fffbe8" class="tw"/>`
          + glow('e2', cx, 545, 330) + ridge(11, 545, 105, 11, '#7d5a86') + ridge(23, 575, 75, 13, '#5d4a78') + mist(5, 560, '#f9cfa6', .5)
          + `<path d="M-20,606C250,574 ${R - 300},574 ${R},606V720H-20Z" fill="#2c2f52"/>` + bodhi(cx, 622, .9, { trunk: '#2b2140', bark: '#4b3658', l1: '#16273f', l2: '#22404c', l3: '#3a6157' })
          + glow('e2', cx, 505, 150) + `<g transform="translate(${cx - 600} 0)"><path d="M470,622C470,606 730,606 730,622L742,640H458Z" fill="#8a5a3c"/><path d="M470,622C540,612 660,612 730,622L727,628C660,619 540,619 473,628Z" fill="#c98a55"/></g>` + sitter(cx, 620, .7, FIG)
          + `<path d="M-20,650C200,628 420,646 600,642C800,636 ${R - 200},630 ${R},652V720H-20Z" fill="#1a1d3b"/>` + grass(4, 648, '#1a1d3b', Math.round(W / 13))
      };
    },
    ueberblick() {
      return {
        defs: lin('u1', [[0, '#6fa3b5'], [.55, '#bcd5cf'], [1, '#f2e6c4']]) + rad('u2', [[0, '#fffbe6', .95], [1, '#fffbe6', 0]]),
        body: sky('u1') + glow('u2', 600, 300, 380) + ridge(31, 470, 190, 9, '#8fb4b3') + ridge(37, 520, 130, 11, '#6c9a96') + mist(9, 500, '#f6f3df', .75)
          + ridge(41, 590, 70, 9, '#4b7f71') + palm(235, 590, 190, 24, '#2f6257') + palm(300, 600, 140, -16, '#2f6257') + palm(930, 594, 200, -26, '#2f6257') + palm(1005, 604, 150, 18, '#2f6257')
          + stupa(600, 606, 1, { base: '#e9e2cf', dome: '#f8f4e6', shade: '#c9c6b6', gold: '#dba13a', gold2: '#b97d22' })
          + `<path d="M-20,604C300,590 900,590 1220,604V720H-20Z" fill="#3d6f5e"/><path d="M572,604H628C650,640 700,680 760,720H440C500,680 550,640 572,604Z" fill="#e8d9ae"/>` + birds(840, 190, '#3f6a72') + `<path d="M-20,688C300,676 900,678 1220,688V720H-20Z" fill="#2d5a4c"/>` + grass(8, 684, '#2d5a4c', 90)
      };
    },
    dukkha() {
      const r = rng(77); let rain = '';
      for (let i = 0; i < 120; i++) { const x = r() * 1300, y = r() * 660, l = 16 + r() * 34; rain += `<path d="M${n(x)},${n(y)}l${n(-l * .28)},${n(l)}"/>`; }
      const wave = (y, a, c, p) => { const pts = []; for (let i = 0; i <= 16; i++) pts.push([-60 + i * 84, y + Math.sin(i * 1.55 + p) * a]); return `<path d="${smooth(pts)}V720H-60Z" fill="${c}"/>`; };
      return {
        defs: lin('d1', [[0, '#141b2e'], [.6, '#33445c'], [1, '#5b7080']]) + rad('d2', [[0, '#ffd28a', .9], [.3, '#f3a95a', .35], [1, '#f3a95a', 0]]),
        body: sky('d1') + [[180, 96, 250, 52], [520, 64, 330, 56], [930, 104, 300, 60], [720, 168, 230, 32], [320, 176, 200, 28]].map(([x, y, a, b], i) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${i % 2 ? '#26334a' : '#1d2840'}" filter="url(#weich2)"/>`).join('')
          + ridge(51, 430, 95, 11, '#2c3b52') + wave(440, 11, '#2a3e55', 0) + wave(484, 17, '#22354b', 1.3)
          + glow('d2', 655, 436, 120)
          + `<g transform="translate(600 506) rotate(-5)"><path d="M-150,-34C-90,-8 90,-8 158,-44C140,10 96,26 0,26C-90,26 -136,8 -150,-34Z" fill="#5b3a2e"/><path d="M-150,-34C-90,-8 90,-8 158,-44L154,-32C90,0 -90,2 -146,-22Z" fill="#8a5b41"/>
             <path d="M-52,-14C-60,-58 -44,-92 -18,-96C12,-92 30,-58 26,-12Z" fill="#c26a2c"/><path d="M-36,-84C-14,-66 -4,-40 -4,-12" stroke="#964a1c" stroke-width="4" fill="none"/><path d="M6,-70C24,-62 38,-52 50,-46L46,-38C30,-42 12,-50 0,-56Z" fill="#a9684a"/><ellipse cx="-12" cy="-112" rx="16" ry="19" fill="#a9684a"/><path d="M-29,-114C-30,-136 6,-138 5,-112C-4,-124 -18,-124 -29,-114Z" fill="#241c28"/>
             <path d="M52,-92V-40" stroke="#3b2721" stroke-width="5"/><rect x="43" y="-86" width="18" height="24" rx="4" fill="#ffd98f"/><path d="M40,-88h24l-6,-9h-12Z" fill="#3b2721"/></g>`
          + wave(540, 20, '#1a2a3f', 2.6) + wave(600, 22, '#132033', 4) + wave(655, 18, '#0d1727', 5.2) + `<g stroke="#a9c0cf" stroke-width="1.5" opacity=".34" stroke-linecap="round" class="rain">${rain}</g>`
      };
    },
    ursache() {
      const fl = (x, y, k, c, cls) => `<g transform="translate(${x} ${y}) scale(${k})"><path class="${cls}" d="M0,0C-52,-4 -66,-52 -40,-94C-34,-76 -24,-72 -20,-80C-34,-128 -4,-160 10,-206C18,-166 52,-140 48,-92C56,-98 58,-108 58,-118C78,-74 60,-6 0,0Z" fill="${c}"/></g>`;
      const r = rng(8); let sp = ''; for (let i = 0; i < 46; i++) { const t = r(); sp += `<circle cx="${n(600 + (r() - .5) * 420 * (1 - t * .2))}" cy="${n(500 - t * 440)}" r="${n(1.2 + r() * 2.6)}" fill="${i % 2 ? '#ffb24a' : '#ff7a3a'}" opacity="${n(.9 - t * .7)}" class="tw" style="animation-delay:${n(-r() * 6)}s"/>`; }
      const moth = (x, y, k, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M0,0C-22,-26 -38,-14 -32,2C-28,14 -10,12 0,4C10,12 28,14 32,2C38,-14 22,-26 0,0Z" fill="#f0cfa0"/><path d="M0,2C-14,-10 -26,-8 -24,2ZM0,2C14,-10 26,-8 24,2Z" fill="#c78b5a"/><ellipse cx="0" cy="4" rx="3" ry="11" fill="#5b3429"/></g>`;
      return {
        defs: lin('c1', [[0, '#1a1020'], [.6, '#44192a'], [1, '#7a2b22']]) + rad('c2', [[0, '#ffc05a', .8], [.4, '#f0662b', .35], [1, '#f0662b', 0]]),
        body: sky('c1') + ridge(61, 520, 150, 9, '#331524') + ridge(67, 570, 80, 12, '#26101d') + glow('c2', 600, 440, 400)
          + `<path d="M-20,590C300,566 900,566 1220,590V720H-20Z" fill="#1b0c17"/><ellipse cx="600" cy="592" rx="260" ry="34" fill="#e0562a" opacity=".3" filter="url(#weich2)"/>`
          + fl(600, 590, 1.9, '#d8411f', 'fl1') + fl(604, 590, 1.4, '#f27a24', 'fl2') + fl(598, 590, .95, '#ffb33c', 'fl1') + fl(602, 590, .5, '#fff0b5', 'fl2')
          + `<g stroke-linecap="round" stroke-width="25"><path d="M480,604L706,578" stroke="#4a2420"/><path d="M500,576L724,606" stroke="#6b3526"/><path d="M548,612L660,612" stroke="#35191a"/></g><g fill="none" stroke="#ff8a3a" stroke-width="3" opacity=".8"><path d="M520,598l60,-7M610,592l80,10"/></g>`
          + sp + moth(440, 300, 1, 24) + moth(770, 250, .8, -30) + moth(700, 400, .62, 200) + moth(505, 180, .6, -12)
      };
    },
    aufhoeren() {
      const rip = [1, 2, 3, 4].map(i => `<ellipse cx="600" cy="556" rx="${90 * i + 40}" ry="${13 * i + 5}" fill="none" stroke="#fff4e0" stroke-width="2" opacity="${.5 - i * .09}"/>`).join('');
      return {
        defs: lin('a1', [[0, '#8fb0c4'], [.35, '#d9c6c4'], [.62, '#f8d8b4'], [1, '#fdebc8']]) + lin('a2', [[0, '#f3d3b4'], [.3, '#a9bfc4'], [1, '#4f7f8c']]) + rad('a3', [[0, '#fffdf0', 1], [.25, '#fff3cc', .8], [1, '#fff3cc', 0]]),
        body: sky('a1') + glow('a3', 600, 330, 300) + `<circle cx="600" cy="330" r="56" fill="#fffaf0"/>` + ridge(71, 408, 120, 9, '#b9b6c4', 'opacity=".8"') + ridge(73, 418, 70, 13, '#93a0b2') + `<rect y="410" width="1200" height="300" fill="url(#a2)"/>` + mist(13, 412, '#fff3de', .95, 7)
          + `<path d="M560,412H640L690,700H510Z" fill="#fff6dd" opacity=".4" filter="url(#weich2)"/>` + water(15, 430, 700, '#fff8ea') + rip
          + lotus(600, 548, 1.5, { ...ROSA, pad: '#3d756c' }) + `<g fill="#3d756c"><ellipse cx="360" cy="610" rx="92" ry="17"/><ellipse cx="850" cy="634" rx="112" ry="20"/><ellipse cx="960" cy="566" rx="56" ry="10"/></g><g stroke="#6aa093" stroke-width="2"><path d="M360,610l70,-8M360,610l-64,6M850,634l80,-10M850,634l-84,4"/></g>`
          + `<path d="${petal(46, 14)}" transform="translate(834 630) rotate(8)" fill="#de8294"/><path d="${petal(42, 11)}" transform="translate(834 630) rotate(-16)" fill="#f0a9b2"/>` + birds(300, 190, '#6c7f95')
      };
    },
    weg() {
      return {
        defs: lin('w1', [[0, '#e88f5f'], [.4, '#f6bd78'], [.75, '#fde4ae'], [1, '#fff2cf']]) + rad('w2', [[0, '#fffbe6', 1], [.4, '#fff1c0', .6], [1, '#fff1c0', 0]]),
        body: sky('w1') + glow('w2', 600, 270, 380) + `<circle cx="600" cy="270" r="122" fill="#fff6d8"/>` + `<g class="wheel">${spokes(600, 270, 122, '#c8581f', 10)}</g>`
          + ridge(81, 460, 120, 10, '#cf8f7a') + mist(21, 440, '#fff0cf', .8) + ridge(83, 520, 90, 8, '#8a7a72')
          + `<path d="M-20,520C240,440 430,470 620,500C820,530 1010,450 1220,500V720H-20Z" fill="#547a62"/><path d="M-20,600C260,540 520,570 700,590C900,610 1060,560 1220,590V720H-20Z" fill="#39634f"/>`
          + `<path d="M430,720C500,660 690,640 690,604C690,574 540,574 536,546C533,522 612,518 612,498C612,488 600,482 598,470L604,470C608,482 626,486 626,499C626,522 566,526 570,545C575,568 762,566 764,606C766,654 640,676 610,720Z" fill="#fbe6b4"/>`
          + palm(200, 600, 200, 30, '#274b3e') + palm(960, 610, 220, -30, '#274b3e') + palm(1040, 620, 160, 14, '#274b3e') + monk(660, 628, .48, '#d9692a', '#a8481a', '#8c5638') + birds(790, 150, '#9a4a2c') + grass(18, 690, '#274b3e', 80)
      };
    },
    weisheit() {
      const pk = (x, y, w, h, a, b) => `<path d="M${x - w},${y}C${x - w * .5},${y - h * .4} ${x - w * .22},${y - h * .8} ${x},${y - h}C${x + w * .2},${y - h * .74} ${x + w * .5},${y - h * .42} ${x + w},${y}Z" fill="${a}"/><path d="M${x},${y - h}C${x + w * .2},${y - h * .74} ${x + w * .5},${y - h * .42} ${x + w},${y}H${x + w * .2}C${x + w * .3},${y - h * .4} ${x - w * .04},${y - h * .62} ${x},${y - h}Z" fill="${b}"/>`;
      const cl = (s, y, c, k) => { const r = rng(s); let o = ''; for (let i = 0; i < 26; i++) o += `<circle cx="${n(i * 50 - 30 + r() * 20)}" cy="${n(y + r() * 26)}" r="${n((34 + r() * 42) * k)}"/>`; return `<g fill="${c}" class="drift">${o}<rect x="-200" y="${y + 20}" width="1600" height="300"/></g>`; };
      return {
        defs: lin('s1', [[0, '#2f6f95'], [.5, '#7db4c4'], [1, '#e7efdd']]) + rad('s2', [[0, '#fffdf0', .95], [1, '#fffdf0', 0]]),
        body: sky('s1') + glow('s2', 790, 190, 240) + `<circle cx="790" cy="190" r="44" fill="#fffbe9"/>` + pk(240, 620, 300, 300, '#7fa6b4', '#6a92a4') + pk(1010, 620, 300, 330, '#759fae', '#618a9c') + cl(3, 470, '#dfe9e2', .8)
          + pk(600, 680, 330, 450, '#3f6675', '#2d4f60') + `<path d="M600,230C560,290 540,318 520,352L556,336L572,362L600,326L622,356L640,330L676,360C650,316 628,272 600,230Z" fill="#f4f8f3"/>`
          + sitter(600, 240, .27, { ...FIG, shadow: '#2d4f60' }) + cl(9, 570, '#f0f4ea', 1) + cl(14, 650, '#fbfaf1', 1.1) + birds(360, 220, '#f4f8f3', 1.3)
      };
    },
    ethik() {
      const lamp = (x, y) => `<path d="M${x},${y - 26}v10" stroke="#3a2a35" stroke-width="2"/><circle cx="${x}" cy="${y}" r="26" fill="#ffc978" opacity=".3"/><ellipse cx="${x}" cy="${y}" rx="11" ry="14" fill="#ffb454"/><ellipse cx="${x}" cy="${y}" rx="5" ry="13" fill="#ffe1a0"/>`;
      return {
        defs: lin('t1', [[0, '#3f4a7c'], [.45, '#a77a9a'], [.75, '#eeb08f'], [1, '#f8d3a3']]) + lin('t2', [[0, '#d9a08f'], [1, '#3c4a74']]),
        body: sky('t1') + stars(33, 40, 200) + ridge(91, 420, 130, 9, '#8d7397') + ridge(93, 440, 70, 12, '#675a86') + `<rect y="432" width="1200" height="280" fill="url(#t2)"/>` + water(27, 450, 700, '#ffe2bd') + mist(25, 436, '#f8cfae', .7)
          + `<path d="M-20,470C80,440 200,452 292,500C330,530 300,600 240,720H-20ZM1220,470C1120,440 1000,452 908,500C870,530 900,600 960,720H1220Z" fill="#2f3c58"/>`
          + `<path d="M268,520C420,380 780,380 932,520L908,536C770,420 430,420 292,536Z" fill="#8d3f2c"/><path d="M292,536C430,420 770,420 908,536L896,546C770,436 430,436 304,546Z" fill="#5f2a26"/>`
          + [[360, 462], [440, 428], [520, 411], [600, 406], [680, 411], [760, 428], [840, 462]].map(([x, y]) => `<path d="M${x},${y}v-46" stroke="#a54d33" stroke-width="6" stroke-linecap="round"/>`).join('') + `<path d="M330,428C450,338 750,338 870,428" fill="none" stroke="#a54d33" stroke-width="6"/>`
          + `<g opacity=".25" transform="translate(0 1000) scale(1 -1)"><path d="M268,470C420,330 780,330 932,470L908,486C770,370 430,370 292,486Z" fill="#5f2a26"/></g>`
          + monk(548, 414, .76, '#d9782d', '#a8541d', '#8c5638')
          + `<g transform="translate(664 412) scale(-.76 .76)"><path d="M-12,-142C-28,-136 -30,-112 -28,-88L-34,-8C-10,-2 14,-4 30,-9L22,-92C22,-118 16,-138 4,-142Z" fill="#3e7d7a"/><path d="M-26,-84C-8,-78 10,-80 22,-88" stroke="#2b5c5b" stroke-width="6" fill="none"/><path d="M10,-112C24,-108 36,-98 46,-92L40,-84C26,-88 14,-94 6,-98Z" fill="#a9684a"/><ellipse cx="0" cy="-162" rx="13" ry="16" fill="#a9684a"/><path d="M-14,-158C-20,-184 12,-186 15,-166C6,-172 -2,-168 -4,-150C-6,-142 -14,-146 -14,-158Z" fill="#2a2130"/><path d="M-10,-10h12v10h-14ZM10,-10h10l6,8h-14Z" fill="#a9684a"/><path d="M34,-100c8,-10 24,-8 26,2c-6,8 -20,10 -26,-2Z" fill="#f0b35a"/></g>`
          + lamp(360, 420) + lamp(840, 420) + palm(130, 480, 230, 30, '#232c46') + palm(1070, 480, 240, -30, '#232c46')
      };
    },
    sammlung() {
      const fig = sitter(600, 440, .92, { ...FIG, shadow: '#16324a' });
      return {
        defs: lin('m1', [[0, '#0d2238'], [.6, '#1f4f66'], [1, '#4d8790']]) + lin('m2', [[0, '#3f7a86'], [1, '#0c2134']]) + rad('m3', [[0, '#f5f0d4', .85], [.45, '#cfe3d2', .25], [1, '#cfe3d2', 0]]),
        body: sky('m1') + stars(44, 90, 330) + glow('m3', 600, 240, 330) + `<circle cx="600" cy="240" r="138" fill="#f6efd2"/><g fill="#e4dbb6" opacity=".6"><circle cx="550" cy="200" r="22"/><circle cx="660" cy="290" r="30"/><circle cx="640" cy="180" r="12"/><circle cx="540" cy="290" r="14"/></g>`
          + ridge(101, 440, 110, 10, '#1d4a5e') + `<rect y="440" width="1200" height="270" fill="url(#m2)"/><path d="M510,442H690L730,700H470Z" fill="#f6efd2" opacity=".24" filter="url(#weich2)"/>` + water(37, 455, 700, '#dcebd9', 40)
          + `<g opacity=".2" transform="translate(0 896) scale(1 -1)">${fig}</g>` + [1, 2, 3].map(i => `<ellipse cx="600" cy="452" rx="${130 + i * 74}" ry="${10 + i * 10}" fill="none" stroke="#e9f2de" stroke-width="2" opacity="${.5 - i * .12}"/>`).join('')
          + `<path d="M456,446C470,428 730,428 744,446C720,462 480,462 456,446Z" fill="#2e6358"/>` + fig + lotus(300, 560, .62, ROSA) + lotus(900, 590, .78, ROSA) + mist(39, 436, '#bcd8d2', .35)
      };
    },
    vergaenglich() {
      const r = rng(91); let a = '', b = '', f = '';
      for (let i = 0; i < 44; i++) { const t = r() * 6.28, q = Math.sqrt(r()), x = 430 + Math.cos(t) * q * 235, y = 236 + Math.sin(t) * q * 118, s = 22 + r() * 32; (a += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(s)}"/>`); if (i % 2) b += `<circle cx="${n(x + 6)}" cy="${n(y - 12)}" r="${n(s * .62)}"/>`; }
      for (let i = 0; i < 64; i++) { const t = r(), x = 470 + t * 760, y = 190 + t * 210 + (r() - .5) * 260; f += leaf(x, y, .6 + r() * .9, r() * 360, ['#c8481f', '#e28a2b', '#f2b54a', '#a8361d'][i % 4]); }
      for (let i = 0; i < 40; i++) f += leaf(120 + r() * 900, 606 + r() * 60, .7 + r() * .6, 70 + r() * 50, ['#c8481f', '#e28a2b', '#f2b54a'][i % 3]);
      return {
        defs: lin('v1', [[0, '#9db7b8'], [.5, '#e3d9bd'], [1, '#f5d8a4']]) + rad('v2', [[0, '#fff8de', .9], [1, '#fff8de', 0]]),
        body: sky('v1') + glow('v2', 820, 280, 300) + ridge(111, 510, 130, 9, '#b9b598') + ridge(113, 550, 80, 11, '#97a184') + mist(43, 530, '#fff3d4', .7) + `<path d="M-20,590C300,556 800,580 1220,600V720H-20Z" fill="#7d8256"/>`
          + `<path d="M372,606C400,590 408,520 402,450C396,386 352,340 300,300L314,288C360,318 396,344 412,372C414,320 400,280 396,230L414,228C424,280 430,320 436,360C462,330 500,310 548,270L560,284C510,330 462,372 456,446C452,520 462,586 500,606C460,600 420,600 372,606Z" fill="#5b3a30"/><g fill="#b8431e">${a}</g><g fill="#e28a2b">${b}</g>` + f
          + `<path d="M-20,650C300,622 800,640 1220,656V720H-20Z" fill="#5d6541"/>` + sitter(690, 612, .5, { ...FIG, shadow: '#3c4429' }) + grass(47, 656, '#5d6541', 80) + birds(880, 130, '#6f6a5c')
      };
    },
    verweilungen() {
      const lan = (x, y, k, c, d, i) => `<g class="float" style="animation-delay:${-i * 1.7}s"><g transform="translate(${x} ${y}) scale(${k})"><circle r="104" fill="${c}" opacity=".17"/><circle r="72" fill="${c}" opacity=".2"/><path d="M-36,-44C-44,-16 -40,22 -28,44H28C40,22 44,-16 36,-44C18,-54 -18,-54 -36,-44Z" fill="${c}"/><path d="M-16,-49C-20,-16 -18,20 -12,44H12C18,20 20,-16 16,-49Z" fill="${d}"/><ellipse cx="0" cy="44" rx="28" ry="6" fill="#fff4cf"/></g></g>`;
      const r = rng(5); let s = ''; for (let i = 0; i < 26; i++) { const k = .07 + r() * .16; s += `<g transform="translate(${n(r() * 1200)} ${n(40 + r() * 360)}) scale(${n(k * 10) / 10 || .1})" opacity="${n(.5 + r() * .5)}"><circle r="90" fill="#ffb765" opacity=".25"/><path d="M-36,-44C-44,-16 -40,22 -28,44H28C40,22 44,-16 36,-44C18,-54 -18,-54 -36,-44Z" fill="#ffb765"/></g>`; }
      const seat = (x, k) => `<g transform="translate(${x} 610) scale(${k})"><path d="M-34,0C-40,-34 -28,-62 -8,-66C14,-64 30,-36 34,0Z" fill="#171533"/><circle cx="-2" cy="-78" r="14" fill="#171533"/></g>`;
      return {
        defs: lin('b1', [[0, '#1b1a45'], [.5, '#4b3574'], [.85, '#a75c86'], [1, '#d98a86']]) + lin('b2', [[0, '#9c5a84'], [1, '#1f1c48']]),
        body: sky('b1') + stars(55, 80, 340) + s + ridge(121, 500, 110, 10, '#4a3568') + `<rect y="490" width="1200" height="220" fill="url(#b2)"/>` + water(57, 500, 640, '#ffce95', 40)
          + lan(375, 300, .95, '#f0847a', '#ffc9a8', 0) + lan(528, 200, 1.12, '#f2a53c', '#ffe09a', 1) + lan(690, 290, 1, '#8fc07a', '#e2f0b0', 2) + lan(835, 190, .92, '#7fb2d8', '#d8effa', 3)
          + `<path d="M-20,620C300,596 900,596 1220,620V720H-20Z" fill="#171533"/>` + seat(470, .9) + seat(540, 1) + seat(604, .66) + seat(668, .95) + seat(742, .86) + grass(59, 626, '#171533', 90)
      };
    },
    kloster() {
      return {
        defs: lin('k1', [[0, '#7fa9c9'], [.45, '#f1c3a9'], [.8, '#fbdcae'], [1, '#fdeccb']]) + rad('k2', [[0, '#fffbe9', 1], [.3, '#ffedbd', .7], [1, '#ffedbd', 0]]),
        body: sky('k1') + glow('k2', 860, 400, 320) + `<circle cx="860" cy="400" r="46" fill="#fff9e4"/>` + ridge(131, 480, 130, 9, '#c4a5a8') + ridge(133, 520, 80, 12, '#9d93a0') + mist(63, 500, '#fff0d4', .9)
          + palm(250, 590, 260, 22, '#4b6a62') + palm(640, 580, 210, -18, '#5f7d72') + palm(980, 590, 270, -28, '#4b6a62') + palm(1060, 600, 200, 22, '#4b6a62')
          + temple(420, 590, 1.05, { wall: '#f0dfc2', dark: '#7c4a3a', lamp: '#ffcf7a', roof: '#b4482a', roof2: '#3f7564', gold: '#dda23a' })
          + `<path d="M-20,586C300,574 900,576 1220,590V720H-20Z" fill="#7d9a72"/><path d="M-20,622C300,606 900,608 1220,626V720H-20Z" fill="#e9cf9e"/><path d="M-20,682C300,670 900,668 1220,684V720H-20Z" fill="#5f8060"/>`
          + [470, 575, 680, 785].map((x, i) => monk(x, 664 - i, .98 - i * .03, ['#d9692a', '#cf6226', '#dd7a2e', '#c95c24'][i], '#9c4217', ['#8c5638', '#a9684a', '#7d4a31', '#9a6042'][i])).join('') + grass(67, 690, '#476a50', 90)
      };
    },
    gelassen() {
      const wv = (y, a, c, p, st = 20) => { const pts = []; for (let i = 0; i <= st; i++) pts.push([-60 + i * 1320 / st, y + Math.sin(i * 1.3 + p) * a]); return `<path d="${smooth(pts)}V720H-60Z" fill="${c}"/>`; };
      const sp = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${f * k} ${k})" fill="#f3f7f2"><path d="M0,40C-60,30 -96,-10 -104,-74C-84,-44 -72,-34 -60,-30C-70,-70 -58,-104 -40,-128C-40,-90 -28,-66 -14,-52C-10,-76 0,-88 12,-98C8,-60 20,-10 40,40Z"/><circle cx="-112" cy="-92" r="7"/><circle cx="-60" cy="-140" r="6"/><circle cx="-90" cy="-118" r="4"/><circle cx="-20" cy="-112" r="5"/><circle cx="-132" cy="-60" r="4"/></g>`;
      return {
        defs: lin('g1', [[0, '#33586b'], [.55, '#8fb0ae'], [1, '#e9dcba']]) + rad('g2', [[0, '#fff6d8', .9], [1, '#fff6d8', 0]]),
        body: sky('g1') + glow('g2', 600, 300, 330) + [[220, 120, 260, 36], [900, 90, 320, 42], [640, 150, 180, 20]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#547684" opacity=".6" filter="url(#weich2)"/>`).join('')
          + wv(452, 8, '#5f8f95', 0) + wv(486, 14, '#437983', 1.4)
          + `<path d="M396,640C410,560 440,520 452,462C460,420 500,404 540,400C590,392 640,396 680,408C730,420 744,456 756,506C768,552 800,580 812,640Z" fill="#4a4b55"/><path d="M680,408C730,420 744,456 756,506C768,552 800,580 812,640H700C716,560 690,470 680,408Z" fill="#35363f"/><path d="M470,560C500,520 500,470 520,430M590,600C600,540 580,500 600,450" stroke="#64656f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M500,408C540,394 640,392 690,410C640,404 560,408 500,408Z" fill="#6d8a66"/>`
          + sitter(596, 404, .6, { ...FIG, shadow: '#2b3230' }) + sp(430, 560, 1.15, 1) + sp(792, 560, 1.15, -1) + wv(556, 18, '#2f6470', 2.4) + wv(604, 20, '#245360', 3.8) + wv(654, 16, '#193f4c', .7) + water(69, 570, 700, '#f3f7f2', 26) + birds(830, 200, '#2f4c5a')
      };
    },
    schriften() {
      const blatt = (x, y, w, c, d) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-9" width="${w}" height="18" rx="3" fill="${c}"/><path d="M${-w / 2 + 22},-3H${w / 2 - 22}M${-w / 2 + 22},3H${w / 2 - 40}" stroke="${d}" stroke-width="2" stroke-dasharray="9 4 15 5 6 4"/><circle cx="${-w * .2}" r="3.500" fill="#3a2418"/><circle cx="${w * .2}" r="3.500" fill="#3a2418"/></g>`;
      const korb = (x, c, d) => `<g transform="translate(${x} 508)"><path d="M-74,0H74L58,104C40,114 -40,114 -58,104Z" fill="${c}"/><path d="M-72,20H72M-69,42H69M-65,64H65M-62,86H62" stroke="${d}" stroke-width="6" stroke-dasharray="16 9" fill="none"/><path d="M-36,0L-28,108M0,0V110M36,0L28,108" stroke="${d}" stroke-width="4" opacity=".6"/><ellipse rx="76" ry="14" fill="${d}"/><ellipse rx="62" ry="9" fill="#2a1b1c"/><g>${[-38, -14, 12, 36].map((a, i) => `<rect x="${a - 9}" y="${-54 - i % 2 * 16}" width="18" height="${58 + i % 2 * 16}" rx="4" fill="${['#e8c98d', '#d9b36f', '#f0d9a4', '#c99c56'][i]}"/><rect x="${a - 9}" y="${-36 - i % 2 * 16}" width="18" height="7" fill="#b4482a"/>`).join('')}</g></g>`;
      return {
        defs: lin('s1', [[0, '#1c1a38'], [.6, '#4a2f45'], [1, '#6e4238']]) + rad('s2', [[0, '#ffdf9a', .95], [.35, '#f0a552', .45], [1, '#f0a552', 0]]),
        body: `<rect width="1200" height="700" fill="#24305c"/>` + stars(41, 150, 420) + `<circle cx="700" cy="190" r="30" fill="#fff3cf"/><path fill-rule="evenodd" d="M0,0H1200V720H0ZM360,420V300C360,170 470,92 600,60C730,92 840,170 840,300V420Z" fill="url(#s1)"/><path d="M360,420V300C360,170 470,92 600,60C730,92 840,170 840,300V420" fill="none" stroke="#8a5236" stroke-width="16"/><path d="M0,420H1200V720H0Z" fill="#3b2430"/><path d="M0,420H1200V434H0Z" fill="#8a5236"/>`
          + glow('s2', 600, 420, 360) + korb(330, '#a86a35', '#7c4822') + korb(870, '#a86a35', '#7c4822') + korb(600, '#b97a3e', '#8a5228')
          + `<path d="M150,640H1050L1100,720H100Z" fill="#6a3d2a"/><path d="M150,640H1050V652H146Z" fill="#9a5c38"/>` + blatt(600, 668, 520, '#f0d9a4', '#6a4526') + blatt(590, 690, 540, '#e2c487', '#6a4526')
          + `<g transform="translate(196 640)"><path d="M-44,-18C-44,4 44,4 44,-18L66,-26C60,-12 50,-6 40,2L26,10H-26L-40,2Z" fill="#c98a3a"/><g class="fl1"><path d="M58,-26C44,-46 58,-60 62,-84C74,-62 78,-44 64,-26Z" fill="#ffb64e"/><path d="M60,-28C53,-42 60,-50 63,-62C69,-50 70,-40 64,-28Z" fill="#fff0bd"/></g></g>` + glow('s2', 258, 580, 150)
      };
    },
    lehrreden() {
      const reh = (x, k, f) => `<g transform="translate(${x} 566) scale(${k * f} ${k})"><path d="M-92,-30C-104,-62 -78,-88 -30,-90C6,-92 30,-96 44,-118C52,-134 52,-152 60,-166L82,-176L112,-160C114,-152 106,-148 96,-148L86,-146C88,-120 84,-84 62,-58C66,-40 62,-26 44,-20L70,-8C72,0 64,2 56,0L10,-12C-20,-8 -48,-8 -62,-14L-30,-2C-28,4 -36,6 -44,4L-88,-8C-98,-12 -96,-20 -92,-30Z" fill="#b5713a"/><path d="M-60,-16C-20,-8 20,-12 46,-22C60,-40 74,-60 80,-92C66,-60 20,-36 -60,-16Z" fill="#8f5228"/><path d="M62,-166C50,-178 44,-190 46,-202C60,-198 70,-188 74,-174Z" fill="#9c5f30"/><g fill="#f4d9ac">${[[-66, -62], [-46, -72], [-28, -60], [-8, -72], [10, -60], [-50, -48], [28, -78]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4.500"/>`).join('')}</g><circle cx="86" cy="-162" r="3.400" fill="#2a1b1c"/></g>`;
      return {
        defs: lin('r1', [[0, '#5fa3ad'], [.55, '#c8dcb8'], [1, '#f7e6b4']]) + rad('r2', [[0, '#fff8dd', 1], [1, '#ffe9a8', 0]]),
        body: sky('r1') + glow('r2', 600, 290, 420) + ridge(151, 500, 110, 9, '#8fb9a2') + ridge(153, 540, 70, 12, '#6fa08a') + mist(71, 520, '#fff6d6', .7)
          + palm(150, 590, 270, 24, '#4b7a62') + palm(1060, 590, 280, -24, '#4b7a62') + palm(1130, 600, 210, 18, '#4b7a62') + palm(70, 600, 200, -16, '#4b7a62')
          + `<path d="M-20,566C300,548 900,548 1220,568V720H-20Z" fill="#5f9160"/><path d="M-20,628C300,612 900,612 1220,632V720H-20Z" fill="#477a50"/>`
          + `<path d="M500,590C520,520 560,520 572,478H628C640,520 680,520 700,590Z" fill="#c98a2c"/><path d="M540,478H660V494H540ZM480,586H720V606H480Z" fill="#e2a83e"/><g class="wheel">${spokes(600, 300, 150, '#d9922a', 20)}</g>${spokes(600, 300, 112, '#f2c465', 3)}` + reh(342, 1, 1) + reh(858, 1, -1) + grass(73, 650, '#386645', 110) + birds(830, 150, '#3f6b70')
      };
    },
    chanten() {
      const welle = r => `<path d="M${600 - r},300A${r},${r * .86} 0 0 1 ${600 + r},300" fill="none" stroke="#ffd894" stroke-width="3" stroke-dasharray="2 13" stroke-linecap="round" opacity="${(1.05 - r / 620).toFixed(2)}"/>`;
      const kerze = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-7" y="-46" width="14" height="46" rx="2" fill="#f4e4c0"/><g class="fl2"><path d="M0,-46C-11,-60 -3,-70 0,-88C4,-70 11,-60 0,-46Z" fill="#ffb64e"/><path d="M0,-48C-5,-56 -2,-62 0,-72C3,-62 5,-56 0,-48Z" fill="#fff0bd"/></g></g>`;
      return {
        defs: lin('c1', [[0, '#161636'], [.5, '#47305f'], [.8, '#a3546a'], [1, '#e59a6c']]) + rad('c2', [[0, '#ffe2a6', .9], [.4, '#f5a765', .4], [1, '#f5a765', 0]]),
        body: sky('c1') + stars(43, 110, 300) + glow('c2', 600, 420, 430) + ridge(161, 500, 120, 9, '#5d3a63') + ridge(163, 550, 70, 12, '#472d54')
          + [230, 310, 390, 470, 550].map(welle).join('')
          + temple(600, 560, 1.2, { wall: '#4b2f4f', dark: '#33213f', lamp: '#ffcf7a', roof: '#6b3550', roof2: '#4a3a5c', gold: '#d99a4a' })
          + `<path d="M-20,566C300,552 900,552 1220,568V720H-20Z" fill="#2c1f3d"/>` + sitter(330, 628, .68, FIG) + sitter(870, 628, .68, { ...FIG, skin: '#8c5638' }) + sitter(600, 654, .86, { ...FIG, skin: '#a9684a' })
          + [[120, 660, 1], [196, 682, 1.2], [460, 690, 1.1], [742, 690, 1.1], [1004, 682, 1.2], [1084, 660, 1]].map(a => kerze(...a)).join('')
      };
    },
    krishna() {
      const feder = (x, y, a, k) => {
        let f = ''; for (let i = 0; i < 30; i++) { const t = i / 29, yy = -40 - t * 250, l = 44 + 52 * Math.sin(Math.PI * (.18 + t * .72)); [-1, 1].forEach(q => { f += `<path d="M0,${n(yy)}Q${n(q * l * .55)},${n(yy - 8)} ${n(q * l)},${n(yy - 44)}" stroke="${['#2f8f7a', '#3fa886', '#8bbf5a'][i % 3]}"/>`; }); }
        return `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><g fill="none" stroke-width="5" stroke-linecap="round">${f}<path d="M0,60C4,-60 -3,-180 0,-300" stroke="#e6cf8a" stroke-width="5"/></g><path d="M0,-238C-62,-262 -62,-356 0,-404C62,-356 62,-262 0,-238Z" fill="#3fa886"/><path d="M0,-250C-48,-270 -48,-346 0,-384C48,-346 48,-270 0,-250Z" fill="#d9a441"/><ellipse cy="-312" rx="31" ry="42" fill="#1fa3a8"/><path d="M0,-276C-26,-284 -28,-328 -9,-340C-4,-334 4,-334 9,-340C28,-328 26,-284 0,-276Z" fill="#1d2f7a"/></g>`;
      };
      const loch = [-150, -60, -20, 20, 60, 100, 140].map((x, i) => `<ellipse cx="${x}" cy="-3" rx="${i ? 7 : 11}" ry="5" fill="#4a2a18"/>`).join('');
      return {
        defs: lin('kr1', [[0, '#12305a'], [.45, '#2b6f86'], [.72, '#e0a861'], [1, '#f7d79a']]) + rad('kr2', [[0, '#fff0c4', .95], [.4, '#fbd08a', .4], [1, '#fbd08a', 0]]) + lin('kr3', [[0, '#e8b268'], [1, '#3b7d8a']]),
        body: sky('kr1') + stars(57, 90, 230) + glow('kr2', 600, 400, 380) + ridge(171, 500, 90, 9, '#3f6b7a') + ridge(177, 530, 55, 12, '#2c5263') + `<rect y="536" width="${W}" height="190" fill="url(#kr3)"/>` + water(59, 550, 690, '#fdeec4', 40)
          + feder(566, 520, -15, .72) + feder(642, 520, 17, .72) + feder(604, 524, 1, .87)
          + `<g transform="translate(600 548) rotate(-7)"><rect x="-235" y="-15" width="470" height="30" rx="15" fill="#c98a45"/><rect x="-235" y="-12" width="470" height="8" rx="4" fill="#ecc07a" opacity=".8"/>${[-205, -105, 185].map(x => `<rect x="${x}" y="-16" width="15" height="32" rx="3" fill="#a3382f"/>`).join('')}${loch}</g>`
          + lotus(330, 640, .8, ROSA, 'class="boot"') + lotus(880, 636, .8, ROSA, 'class="boot"') + lotus(600, 672, .95, ROSA)
      };
    },
    ayurveda() {
      const kraut = (x, y, k, c, d) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0,0C-4,-60 4,-130 0,-190" stroke="${d}" stroke-width="6" fill="none" stroke-linecap="round"/>${[[-30, -40, -60], [30, -58, 60], [-32, -88, -54], [32, -104, 54], [-26, -134, -44], [26, -148, 44], [0, -182, 0]].map(([a, b, w]) => `<path d="${petal(62, 24)}" transform="translate(${a * .1} ${b}) rotate(${w})" fill="${c}"/>`).join('')}</g>`;
      const schale = (x, y, w, c, d, f) => `<g transform="translate(${x} ${y})"><path d="M${-w},0C${-w * .9},${w * .75} ${-w * .4},${w * .9} 0,${w * .9}S${w * .9},${w * .75} ${w},0Z" fill="${c}"/><ellipse rx="${w}" ry="${w * .2}" fill="${d}"/><path d="M${-w * .84},2C${-w * .4},${-w * .5} ${w * .4},${-w * .5} ${w * .84},2C${w * .4},${w * .16} ${-w * .4},${w * .16} ${-w * .84},2Z" fill="${f}"/></g>`;
      return {
        defs: lin('a1', [[0, '#8fc4b4'], [.6, '#e3ecc4'], [1, '#fbe6ae']]) + rad('a2', [[0, '#fffbe2', 1], [1, '#fff0b8', 0]]),
        body: sky('a1') + glow('a2', 840, 190, 340) + `<circle cx="840" cy="190" r="48" fill="#fffbe9"/>` + ridge(171, 470, 130, 9, '#9fc7a2') + ridge(173, 520, 80, 12, '#7db08a') + mist(77, 500, '#fffbe0', .8)
          + kraut(120, 580, 1.25, '#3f7d54', '#2f5f42') + kraut(230, 590, .95, '#5c9a5c', '#3d6e45') + kraut(1080, 586, 1.25, '#3f7d54', '#2f5f42') + kraut(980, 592, .9, '#6aa562', '#3d6e45')
          + `<path d="M-20,560H1220V720H-20Z" fill="#a5683a"/><path d="M-20,560H1220V576H-20Z" fill="#c98a54"/><path d="M-20,618H1220M-20,668H1220" stroke="#8a5229" stroke-width="3" opacity=".6"/>`
          + schale(360, 520, 74, '#b4482a', '#8f3620', '#eab02e') + schale(820, 522, 70, '#2f6f78', '#22545c', '#c9562e')
          + `<g transform="translate(590 470)"><path d="M70,-120L96,-128L40,40L14,34Z" fill="#8a5a38"/><path d="M-96,0C-92,80 -60,104 -44,116L-58,138H58L44,116C60,104 92,80 96,0Z" fill="#6e6a6c"/><ellipse rx="96" ry="20" fill="#4f4b50"/><path d="M-74,2C-40,-22 40,-22 74,2C40,14 -40,14 -74,2Z" fill="#5c9a5c"/><path d="M62,-118C64,-132 100,-142 104,-128L40,40L14,34Z" fill="#a87048"/></g>`
          + lotus(470, 636, .8, ROSA) + [[680, 612], [712, 622], [696, 634]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#d9692a"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#f2a866"/>`).join('') + leaf(760, 604, 1.8, 60, '#3f7d54') + leaf(800, 622, 1.6, 100, '#5c9a5c') + birds(300, 170, '#4b7a70')
      };
    }
  };

  function grass(seed, y, c, count) {
    const r = rng(seed); let s = '';
    for (let i = 0; i < count; i++) { const x = r() * W, h = 14 + r() * 32, l = (r() - .5) * 24; s += `M${n(x - 3)},${y + 16}Q${n(x)},${n(y - h * .4)} ${n(x + l)},${n(y - h)}Q${n(x + 3)},${n(y - h * .3)} ${n(x + 4)},${y + 16}Z`; }
    return `<path d="${s}" fill="${c}"/>`;
  }

  const FILTER = `<filter id="weich" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="14 5"/></filter><filter id="weich2" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="18"/></filter>`;
  const ALT = {
    erwachen: 'Der Buddha sitzt unter dem Bodhibaum, am Himmel steht der Morgenstern', ueberblick: 'Ein weißer Stupa mit goldener Spitze zwischen Palmen', dukkha: 'Ein Mensch allein in einem kleinen Boot auf dunklem Wasser im Regen', ursache: 'Ein großes Feuer in der Nacht, Falter fliegen hinein', aufhoeren: 'Eine offene Lotosblüte auf einem stillen See im Morgenlicht', weg: 'Ein Pfad windet sich durch Hügel zu einer Sonne in Form des achtspeichigen Rades', weisheit: 'Eine Gestalt sitzt auf einem Gipfel über dem Wolkenmeer', ethik: 'Zwei Menschen begegnen sich auf einer Brücke, einer reicht dem anderen eine Gabe', sammlung: 'Eine Gestalt meditiert vor dem vollen Mond auf stillem Wasser', vergaenglich: 'Der Wind trägt rote und goldene Blätter von einem Baum', verweilungen: 'Vier farbige Laternen steigen in den Abendhimmel, Menschen schauen zu', kloster: 'Vier Mönche gehen mit ihren Schalen im Morgenlicht an einem Tempel vorbei', gelassen: 'Eine Gestalt sitzt ruhig auf einem Felsen, um den die Brandung schlägt', schriften: 'Drei Körbe voller Palmblatt-Handschriften im Licht einer Öllampe', lehrreden: 'Zwei Hirsche ruhen neben dem goldenen Rad der Lehre', krishna: 'Pfauenfedern und eine Bambusflöte über einem Fluss mit Lotosblüten, die Zeichen Krishnas', chanten: 'Drei Mönche rezitieren am Abend bei Kerzenlicht vor einem Tempel', ayurveda: 'Mörser, Gewürzschalen und Kräuter auf einem Tisch im Morgenlicht'
  };
  /* Jede Ausgabe bekommt eigene IDs, damit sich Verläufe auf einer Seite nicht überschreiben */
  let nr = 0;
  function huelle(s, w, alt, cls = '') {
    const k = ++nr;
    return `<svg class="art ${cls}" viewBox="0 0 ${w} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${alt}"><defs>${FILTER}${s.defs}</defs>${s.body}</svg>`
      .replace(/ id="(\w+)"/g, ` id="$1-${k}"`).replace(/url\(#(\w+)\)/g, `url(#$1-${k})`);
  }
  window.ART = {
    names: Object.keys(scenes),
    scene(name, cls = '') { return huelle(scenes[name](), W, tr(ALT[name]), cls); },
    held() {
      W = 1800;
      const s = scenes.erwachen(1175); W = 1200;
      return huelle(s, 1800, tr(ALT.erwachen));
    },
    lotus: (k = 1) => lotus(0, 0, k, ROSA), petal, spokes, leaf
  };
})();
