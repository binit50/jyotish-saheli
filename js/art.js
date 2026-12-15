/* Inline SVG artwork: the jharokha-arch kundli, flame mark and small icons. */
(function (JS) {
  'use strict';
  const { i18n } = JS;

  /* North Indian chart grid is drawn on 70..330; map it onto the wheel centre (200,240), half-width 84. */
  const K = 84 / 130;
  const P = (x, y) => [(200 + (x - 200) * K).toFixed(1), (240 + (y - 200) * K).toFixed(1)];
  const pts = poly => poly.map(p => P(p[0], p[1]).join(',')).join(' ');

  const HOUSES = [
    { n: 1, poly: [[200, 70], [135, 135], [200, 200], [265, 135]], c: [200, 128] },
    { n: 2, poly: [[70, 70], [200, 70], [135, 135]], c: [135, 94] },
    { n: 3, poly: [[70, 70], [70, 200], [135, 135]], c: [94, 135] },
    { n: 4, poly: [[70, 200], [135, 135], [200, 200], [135, 265]], c: [130, 200] },
    { n: 5, poly: [[70, 200], [70, 330], [135, 265]], c: [94, 265] },
    { n: 6, poly: [[70, 330], [200, 330], [135, 265]], c: [135, 306] },
    { n: 7, poly: [[200, 330], [265, 265], [200, 200], [135, 265]], c: [200, 272] },
    { n: 8, poly: [[200, 330], [330, 330], [265, 265]], c: [265, 306] },
    { n: 9, poly: [[330, 330], [330, 200], [265, 265]], c: [306, 265] },
    { n: 10, poly: [[330, 200], [265, 135], [200, 200], [265, 265]], c: [270, 200] },
    { n: 11, poly: [[330, 200], [330, 70], [265, 135]], c: [306, 135] },
    { n: 12, poly: [[330, 70], [200, 70], [265, 135]], c: [265, 94] }
  ];

  const GRAHA = {
    hi: ['सू', 'चं', 'मं', 'बु', 'गु', 'शु', 'श', 'रा', 'के'],
    en: ['Su', 'Mo', 'Ma', 'Me', 'Ju', 'Ve', 'Sa', 'Ra', 'Ke']
  };

  function nakshatraTicks() {
    let s = '';
    for (let i = 0; i < 27; i++) {
      const a = (i * 360 / 27 - 90) * Math.PI / 180;
      const r1 = 166, r2 = i % 3 === 0 ? 178 : 173;
      s += `<line x1="${(200 + r1 * Math.cos(a)).toFixed(1)}" y1="${(240 + r1 * Math.sin(a)).toFixed(1)}" x2="${(200 + r2 * Math.cos(a)).toFixed(1)}" y2="${(240 + r2 * Math.sin(a)).toFixed(1)}"/>`;
    }
    return s;
  }

  function grahaRing(lang) {
    return GRAHA[lang].map((g, i) => {
      const a = (i * 40 - 90) * Math.PI / 180;
      return `<text x="${(200 + 146 * Math.cos(a)).toFixed(1)}" y="${(240 + 146 * Math.sin(a)).toFixed(1)}">${g}</text>`;
    }).join('');
  }

  function hero() {
    const lang = i18n.lang;
    const houses = HOUSES.map(h => {
      const hot = h.n === 5 || h.n === 7;
      const [cx, cy] = P(h.c[0], h.c[1]);
      return `<polygon class="kh${hot ? ' hot' : ''}" points="${pts(h.poly)}"/>` +
        `<text class="kn${hot ? ' hot' : ''}" x="${cx}" y="${cy}">${i18n.digits(h.n)}</text>`;
    }).join('');
    const [sx0, sy0] = P(70, 70), [sx1, sy1] = P(330, 330);
    return `<svg class="art-hero" viewBox="0 0 400 500" role="img" aria-label="${i18n.t('art.aria')}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="glow" cx="50%" cy="48%" r="55%"><stop offset="0" stop-color="#3A2C7A" stop-opacity=".85"/><stop offset="1" stop-color="#120E24" stop-opacity="0"/></radialGradient>
        <linearGradient id="archStroke" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6C766"/><stop offset="1" stop-color="#E9A93B" stop-opacity=".15"/></linearGradient>
      </defs>
      <path d="M14 490V205A186 186 0 0 1 386 205V490Z" fill="url(#glow)" stroke="url(#archStroke)" stroke-width="2"/>
      <path d="M28 490V205A172 172 0 0 1 372 205V490" fill="none" stroke="#E9A93B" stroke-opacity=".28" stroke-width="1"/>
      <g class="ticks">${nakshatraTicks()}</g>
      <circle cx="200" cy="240" r="164" class="ring"/>
      <g class="spin graha">${grahaRing(lang)}</g>
      <circle cx="200" cy="240" r="128" class="ring dash"/>
      <circle cx="200" cy="240" r="119" class="ring"/>
      <g class="kundli">
        <rect x="${sx0}" y="${sy0}" width="${(sx1 - sx0).toFixed(1)}" height="${(sy1 - sy0).toFixed(1)}" class="kframe"/>
        ${houses}
      </g>
      <circle cx="200" cy="240" r="3.2" fill="#C9432E"/>
      <g class="diya">
        <path d="M168 462c4 14 20 22 32 22s28-8 32-22z" fill="#C9432E"/>
        <path d="M168 462h64" stroke="#F6C766" stroke-width="2"/>
        <path class="flame" d="M200 428c-11 14-10 26 0 31 10-5 11-17 0-31z" fill="#F6C766"/>
        <path class="flame in" d="M200 442c-5 7-4 12 0 14 4-2 5-7 0-14z" fill="#FFF3D1"/>
      </g>
    </svg>`;
  }

  /* Small flame mark for the header and language screen. */
  function mark(size) {
    return `<svg class="mark" width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="#E9A93B" stroke-opacity=".5"/>
      <path class="flame" d="M20 6c-7 8-6 15 0 18 6-3 7-10 0-18z" fill="#F6C766"/>
      <path d="M10 27c3 5 8 7 10 7s7-2 10-7z" fill="#C9432E"/>
    </svg>`;
  }

  const icon = {
    check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    dash: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="9.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };

  JS.art = { hero, mark, icon };
})(window.JS = window.JS || {});
