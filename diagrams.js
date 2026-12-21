/* Step diagrams. Each figure is a list of panels: [caption, svg inner, (w, h)].
   Colors: blue = right side of fabric, pale blue = wrong side, tan = a second piece,
   red dashes = stitching, purple dash-dot = fold. */

const C = {
  a: '#4a6a96', aw: '#d3deec', b: '#c9a46a', bw: '#f1e6d0', st: '#d9480f', fold: '#7a4fa0',
  ink: '#141a24', mute: '#556070', paper: '#f6f3ec', bat: '#fbf7ea', gray: '#cfd6e0', gold: '#e0a82e',
};
const r1 = (n) => Math.round(n * 10) / 10;
const R = (x, y, w, h, fill, extra = '') => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" stroke="${C.ink}" stroke-width="1" ${extra}/>`;
const P = (d, fill = 'none', extra = '') => `<path d="${d}" fill="${fill}" stroke="${C.ink}" stroke-width="1" stroke-linejoin="round" ${extra}/>`;
const SW = (d) => `<path d="${d}" fill="none" stroke="${C.st}" stroke-width="1.8" stroke-dasharray="4 2.5" stroke-linecap="round"/>`;
const F = (d) => `<path d="${d}" fill="none" stroke="${C.fold}" stroke-width="1.4" stroke-dasharray="6 2 1.5 2"/>`;
const L = (d, col, w = 5) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const T = (x, y, t, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" font-size="${o.s || 9}" text-anchor="${o.a || 'middle'}" fill="${o.c || C.ink}" font-family="Inter,Arial,sans-serif" ${o.b ? 'font-weight="700"' : ''}>${t}</text>`;
function A(x1, y1, x2, y2, col = C.ink) {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 5;
  const p = (t) => `${r1(x2 - h * Math.cos(a + t))},${r1(y2 - h * Math.sin(a + t))}`;
  return `<line x1="${x1}" y1="${y1}" x2="${r1(x2 - 3 * Math.cos(a))}" y2="${r1(y2 - 3 * Math.sin(a))}" stroke="${col}" stroke-width="1.2"/><polygon points="${x2},${y2} ${p(0.45)} ${p(-0.45)}" fill="${col}"/>`;
}
const iron = (x, y) => `<path d="M${x} ${y}h44v-5q0-15-24-15h-9q-11 0-11 20z" fill="${C.gray}" stroke="${C.ink}"/><path d="M${x + 14} ${y - 20}v-5h20v5" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
const clip = (x, y) => `<rect x="${x - 3}" y="${y - 5}" width="6" height="10" rx="1.5" fill="${C.ink}"/>`;
const zig = (x1, x2, y1, y2, step = 4) => { let d = `M${x1} ${y1}`; let k = 0; for (let y = y1 + step; y <= y2; y += step) d += ` L${k++ % 2 ? x1 : x2} ${y}`; return SW(d); };
const defs = `<defs>
  <pattern id="rs-plaid" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#efe1c6"/><rect x="0" width="8" height="24" fill="#4a6a96" opacity=".45"/><rect y="0" width="24" height="8" fill="#4a6a96" opacity=".45"/><rect x="15" width="2" height="24" fill="#b3261e" opacity=".8"/><rect y="15" width="24" height="2" fill="#b3261e" opacity=".8"/></pattern>
  <pattern id="rs-rib" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#dbe3ee"/><rect width="2" height="4" fill="#b7c5d9"/></pattern>
</defs>`;
const qpt = (p0, p1, p2, t) => [(1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]];
const machine = (fill = '#e9edf3') => P('M18 24 Q18 14 28 14 H132 Q142 14 142 24 V98 H112 V44 H42 V70 H18 Z', fill) + R(26, 70, 10, 6, C.gray) + `<line x1="31" y1="76" x2="31" y2="86" stroke="${C.ink}" stroke-width="1.5"/>`;

const FIGS = {
  /* ---------------- techniques ---------------- */
  'machine-setup': () => [
    ['Thread path: spool, guides, tension discs, take-up lever, needle. Follow the numbers on your machine.',
      machine() + `<circle cx="122" cy="9" r="5" fill="${C.b}" stroke="${C.ink}"/>` +
      `<path d="M122 9 H64 L52 34 L36 22 L31 80" fill="none" stroke="${C.st}" stroke-width="1.6"/>` +
      [[64, 9, 1], [52, 34, 2], [36, 22, 3], [31, 80, 4]].map(([x, y, n]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#fff" stroke="${C.st}"/>` + T(x, y + 3, n, { s: 8, b: 1, c: C.st })).join('')],
    ['Drop the bobbin in so it unwinds the way your manual shows, and pull the tail through the slot.',
      R(30, 22, 100, 70, '#e9edf3', 'rx="10"') + `<circle cx="78" cy="57" r="22" fill="${C.bw}" stroke="${C.ink}"/><circle cx="78" cy="57" r="6" fill="#fff" stroke="${C.ink}"/>` +
      `<path d="M78 35 Q105 35 118 30" fill="none" stroke="${C.st}" stroke-width="1.6"/>` + R(112, 26, 10, 6, C.gray) +
      `<path d="M50 70 A30 30 0 0 0 64 84" fill="none" stroke="${C.ink}" stroke-width="1.2"/>` + A(58, 80, 66, 85) + T(80, 104, 'direction varies by machine', { c: C.mute })],
    ['Test on two scraps of your fabric. Good tension: the threads lock between the layers, and both sides look the same.',
      R(10, 43, 140, 8, C.aw) + R(10, 54, 140, 8, C.bw) +
      `<path d="M10 41 H30 L33 52 L36 41 H56 L59 52 L62 41 H82 L85 52 L88 41 H108 L111 52 L114 41 H150" fill="none" stroke="${C.st}" stroke-width="1.6"/>` +
      `<path d="M10 64 H30 L33 53 L36 64 H56 L59 53 L62 64 H82 L85 53 L88 64 H108 L111 53 L114 64 H150" fill="none" stroke="${C.a}" stroke-width="1.6"/>` +
      T(80, 30, 'top thread') + T(80, 80, 'bobbin thread')],
  ],

  'straight-seam': () => [
    ['Right sides together, raw edges even, clipped every 4–6″.',
      R(24, 22, 112, 70, C.a) + R(20, 18, 112, 70, C.aw) + clip(132, 30) + clip(132, 53) + clip(132, 76) + T(70, 56, 'wrong side up', { c: C.mute })],
    ['Raw edge on the ½″ line of the throat plate. Watch the edge on the line, not the needle.',
      `<rect width="160" height="110" fill="#e4e8ee"/>` + [92, 100, 108, 116].map((x) => `<line x1="${x}" y1="8" x2="${x}" y2="102" stroke="${C.mute}" stroke-width="${x === 108 ? 1.6 : .7}"/>`).join('') +
      T(108, 7, '½″', { s: 8 }) + R(6, 16, 102, 90, C.aw) + `<circle cx="60" cy="40" r="3" fill="${C.ink}"/>` + SW('M60 44 V104') + A(126, 60, 110, 60) + T(140, 63, 'here', { s: 9, b: 1 })],
    ['Lock both ends: 3 stitches forward, 3 back, then sew on. Same at the end.',
      R(10, 30, 140, 50, C.aw) + SW('M22 56 H138') + SW('M22 51 H36') + A(22, 44, 38, 44) + A(38, 38, 22, 38) + SW('M124 51 H138') + T(80, 96, 'or use the lock-stitch button', { c: C.mute })],
  ],

  pressing: () => [
    ['Press the seam flat, just as you sewed it. This sets the stitches.',
      L('M10 76 H130', C.a) + L('M10 84 H130', C.b) + SW('M112 70 V90') + iron(70, 64) + A(92, 32, 92, 40)],
    ['Pressed open: one allowance each way. Press from the wrong side.',
      L('M10 80 H79 V68 H60', C.a) + L('M150 80 H81 V68 H100', C.b) + iron(58, 56) + A(80, 22, 80, 30)],
    ['Pressed to one side: both allowances together.',
      L('M10 80 H79 V64 H58', C.a) + L('M150 80 H82 V72 H64', C.b) + iron(56, 54) + A(78, 20, 78, 28)],
    ['Lift and lower the iron. Sliding it stretches the seam.',
      iron(56, 64) + A(78, 24, 78, 34) + A(78, 34, 78, 24) + `<path d="M40 90 H120" stroke="${C.mute}" stroke-width="1.2"/>` + A(110, 90, 120, 90, C.mute) +
      `<path d="M72 84 L88 96 M88 84 L72 96" stroke="#b3261e" stroke-width="2.4"/>`],
  ],

  'seam-finish': () => [
    ['Raw edges unravel in the wash.',
      R(20, 20, 90, 70, C.aw) + [26, 34, 42, 50, 58, 66, 74, 82].map((y) => `<path d="M110 ${y} q4 2 7 ${y % 16 ? 1 : -1}" stroke="${C.mute}" fill="none"/>`).join('')],
    ['Zigzag, width 4–5: the right swing of the needle lands just off the edge.',
      R(20, 15, 90, 80, C.aw) + zig(100, 113, 15, 95)],
    ['Pressing open? Zigzag each allowance alone. Pressing to one side? Zigzag them together.',
      R(20, 20, 58, 70, C.aw) + R(82, 20, 58, 70, C.bw) + `<line x1="80" y1="20" x2="80" y2="90" stroke="${C.ink}" stroke-width="2"/>` + zig(22, 30, 20, 90) + zig(130, 138, 20, 90)],
  ],

  'flat-fell': () => [
    ['Sew ½″, right sides together. Trim the under allowance to ⅛″.',
      L('M10 44 H130', C.a) + L('M10 52 H114', C.b) + `<path d="M114 52 H130" stroke="${C.mute}" stroke-width="1.4" stroke-dasharray="2 2"/>` + SW('M106 36 V60') + T(124, 70, 'trim', { s: 9 })],
    ['Open it out. Lay both allowances to one side, the long one on top.',
      L('M10 82 H79 V66 H54', C.a) + L('M150 82 H82 V73 H70', C.b) + SW('M80.5 60 V88')],
    ['Fold the long allowance’s edge under, around the short one. Press.',
      L('M10 82 H79 V64 H56 Q50 64 50 68.5 Q50 73 56 73 H66', C.a) + L('M150 82 H82 V73 H71', C.b) + SW('M80.5 58 V88')],
    ['Topstitch close to the fold. No raw edges left, inside or out.',
      L('M10 82 H79 V64 H56 Q50 64 50 68.5 Q50 73 56 73 H66', C.a) + L('M150 82 H82 V73 H71', C.b) + SW('M80.5 58 V88') + SW('M55 56 V90')],
  ],

  topstitch: () => [
    ['Edgestitch: ⅛″ from a fold. Let the inner edge of the foot ride the fold.',
      R(20, 15, 120, 80, C.a) + `<line x1="140" y1="15" x2="140" y2="95" stroke="${C.ink}" stroke-width="2.5"/>` + SW('M134 15 V95') +
      `<rect x="118" y="38" width="30" height="28" rx="4" fill="rgba(207,214,224,.75)" stroke="${C.ink}"/><circle cx="134" cy="52" r="2" fill="${C.ink}"/>` + T(134, 108, '⅛″', { s: 9, b: 1 })],
    ['Topstitch: two rows beside a seam, on the side the allowances are pressed to. Stitch length 3.5.',
      R(15, 15, 65, 80, C.a) + R(80, 15, 65, 80, C.a) + `<line x1="80" y1="15" x2="80" y2="95" stroke="${C.ink}" stroke-width="2"/>` + SW('M84 15 V95') + SW('M91 15 V95') + T(112, 106, 'allowances pressed this way →', { s: 8, c: C.mute })],
    ['Where it shows, don’t backstitch. Pull the top thread to the back, knot, trim.',
      R(15, 30, 80, 50, C.a) + SW('M20 55 H78') + `<path d="M80 55 Q100 40 118 52 M80 56 Q100 70 118 58" fill="none" stroke="${C.st}" stroke-width="1.4"/><circle cx="121" cy="55" r="4" fill="${C.st}"/>` + T(156, 76, 'knot on the back', { s: 8, a: 'end' })],
  ],

  'thick-layers': () => [
    ['At a thick spot the foot tips up and stitches skip.',
      L('M10 82 H150', C.a, 6) + R(70, 66, 44, 13, C.a) + `<g transform="rotate(-14 62 62)"><rect x="38" y="56" width="44" height="12" rx="3" fill="${C.gray}" stroke="${C.ink}"/></g>` + `<line x1="62" y1="20" x2="62" y2="60" stroke="${C.ink}" stroke-width="1.6"/>`],
    ['Slide a folded scrap under the back of the foot so it sits level, then sew on.',
      L('M10 82 H150', C.a, 6) + R(78, 66, 44, 13, C.a) + R(42, 66, 30, 13, C.bw) + `<rect x="44" y="53" width="64" height="12" rx="3" fill="${C.gray}" stroke="${C.ink}"/>` + `<line x1="86" y1="18" x2="86" y2="53" stroke="${C.ink}" stroke-width="1.6"/>` + A(30, 50, 46, 68) + T(24, 46, 'scrap', { s: 9 })],
    ['Over the thickest part, turn the handwheel by hand, toward you.',
      machine() + `<circle cx="146" cy="44" r="11" fill="#e9edf3" stroke="${C.ink}"/><path d="M134 30 A16 16 0 0 1 154 28" fill="none" stroke="${C.st}" stroke-width="1.6"/>` + A(150, 25, 157, 31, C.st) + T(126, 108, 'handwheel: turn toward you', { s: 9, c: C.st })],
  ],

  strap: () => [
    ['Press the strip in half lengthwise, then open it.',
      L('M20 66 H140', C.a) + F('M80 54 V78') + T(80, 92, '5″ wide strip, cross-section', { c: C.mute })],
    ['Press both long edges in to meet the center crease.',
      L('M78 60 H24 Q18 60 18 66 Q18 72 24 72 H136 Q142 72 142 66 Q142 60 136 60 H82', C.a, 4)],
    ['Fold in half again. Four layers, 1¼″ wide.',
      L('M110 63 H54 Q48 63 48 59.5 Q48 56 54 56 H110 Q121 56 121 66 Q121 76 110 76 H54 Q48 76 48 72.5 Q48 69 54 69 H110', C.a, 4)],
    ['Edgestitch both long sides at ⅛″, stitch length 3.5.',
      R(15, 44, 130, 22, C.a) + SW('M15 48 H145') + SW('M15 62 H145') + T(80, 86, '1¼″', { s: 9, b: 1 })],
  ],

  'box-corners': () => [
    ['Sew the sides and bottom. Leave the square cut-outs open.',
      P('M30 12 H130 V72 H114 V92 H46 V72 H30 Z', C.aw) + SW('M35 12 V72') + SW('M125 12 V72') + SW('M46 87 H114') + T(80, 50, 'wrong side out', { c: C.mute })],
    ['Pull a cut-out open and flatten it so the side seam sits right on the bottom seam.',
      P('M80 18 L28 72 H132 Z', C.aw) + `<line x1="80" y1="18" x2="80" y2="72" stroke="${C.ink}" stroke-width="2"/>` + A(112, 36, 84, 44) + T(126, 32, 'seams lined up', { s: 8 })],
    ['Sew straight across, ½″ from the raw edge.',
      P('M80 18 L28 72 H132 Z', C.aw) + `<line x1="80" y1="18" x2="80" y2="72" stroke="${C.ink}" stroke-width="2"/>` + SW('M36 66 H124')],
    ['Turned right side out: a flat, square bottom.',
      P('M28 34 H100 V96 H28 Z', C.a) + P('M100 34 L130 22 V84 L100 96 Z', '#36527c') + P('M28 34 L58 22 H130 L100 34 Z', '#e9edf3')],
  ],

  'bag-out': () => [
    ['Outer bag, right side out, goes inside the lining, wrong side out. Sew around the top.',
      R(22, 22, 116, 80, C.aw) + R(34, 22, 92, 58, C.a) + SW('M22 27 H138') + T(80, 55, 'outer', { c: '#fff' }) + T(80, 94, 'lining', { c: C.mute })],
    ['Pull the whole bag out through the gap you left in the lining.',
      `<rect x="22" y="12" width="116" height="74" fill="${C.aw}"/>` + P('M62 86 H22 V12 H138 V86 H98') + SW('M27 81 H62') + SW('M98 81 H133') + `<path d="M80 50 Q80 90 80 104" fill="none" stroke="${C.ink}" stroke-width="1.2"/>` + A(80, 94, 80, 106) + T(108, 102, '6″ gap', { s: 9, b: 1, a: 'start' })],
    ['Line up the gap’s pressed-under edges and edgestitch it closed.',
      R(20, 40, 120, 40, C.aw) + `<line x1="52" y1="60" x2="108" y2="60" stroke="${C.ink}" stroke-width="2.2"/>` + SW('M48 57 H112')],
    ['Curves: clip inward curves, notch outward ones, so they lie flat once turned.',
      (() => {
        const p0 = [12, 92], p1 = [80, -8], p2 = [148, 92];
        let cuts = '';
        for (let t = 0.12; t < 0.9; t += 0.1) {
          const [x, y] = qpt(p0, p1, p2, t), [x2, y2] = qpt(p0, p1, p2, t + 0.01);
          const nx = -(y2 - y), ny = x2 - x, n = Math.hypot(nx, ny);
          cuts += `<line x1="${r1(x)}" y1="${r1(y)}" x2="${r1(x + 7 * nx / n)}" y2="${r1(y + 7 * ny / n)}" stroke="${C.ink}" stroke-width="1.2"/>`;
        }
        return P('M12 92 Q80 -8 148 92 V104 H12 Z', C.aw) + SW('M20 100 Q80 8 140 100') + cuts;
      })()],
  ],

  'trace-garment': () => {
    const half = 'M80 18 L62 20 L40 30 L22 62 L34 68 L44 50 V98 H80 Z';
    return [
      ['Fold the hoodie in half down the center. Trace right along each seam.',
        R(4, 4, 152, 102, C.paper) + P(half, C.a) + P(half, 'none', `stroke-dasharray="2 2" transform="translate(-1.5 -1.5)"`) + F('M80 10 V104') + T(118, 60, 'fold', { s: 9, c: C.fold })],
      ['Add ½″ seam allowance outside every traced line.',
        R(4, 4, 152, 102, C.paper) + `<path d="${half}" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linejoin="round"/><path d="${half}" fill="none" stroke="${C.paper}" stroke-width="8" stroke-linejoin="round"/>` + P(half, C.aw, 'stroke-dasharray="2 2"') + T(122, 60, 'cut on the', { s: 8 }) + T(122, 70, 'outer line', { s: 8 })],
      ['For flannel: +½″ at the side seam, +½″ each side of the sleeve at the top (nothing at the cuff), +½″ at center front.',
        P(half, C.aw) + P('M44 50 L40 50 V98 H44 Z', C.gold) + P('M80 18 H85 V98 H80 Z', C.gold) +
        P('M112 22 L148 22 L140 98 L120 98 Z', C.aw) + P('M112 22 L106 22 L120 98 Z', C.gold) + P('M148 22 L154 22 L140 98 Z', C.gold) + T(130, 108, 'sleeve', { s: 8, c: C.mute })],
    ];
  },

  'plaid-match': () => {
    const piece = 'M30 14 L60 14 L74 34 V100 H30 Z';
    return [
      ['Cut the first piece from a single layer.',
        `<rect x="4" y="4" width="152" height="102" fill="url(#rs-plaid)"/>` + P(piece, 'none', 'stroke-width="2.5" stroke="#fff"') + P(piece, 'none', 'stroke-dasharray="4 3"')],
      ['Flip it over and lay it on the fabric so its stripes sit exactly on the stripes below. Cut the second.',
        `<rect x="4" y="4" width="152" height="102" fill="url(#rs-plaid)"/>` + P('M130 14 L100 14 L86 34 V100 H130 Z', 'url(#rs-plaid)', 'stroke-width="2.5"') + A(40, 56, 80, 56)],
      ['Pin at every main stripe along the seam before you sew. The stripes meet straight across.',
        `<rect x="10" y="10" width="68" height="90" fill="url(#rs-plaid)" stroke="${C.ink}"/><rect x="82" y="10" width="68" height="90" fill="url(#rs-plaid)" stroke="${C.ink}"/>` +
        `<line x1="80" y1="6" x2="80" y2="104" stroke="${C.ink}" stroke-width="2"/>` + [16, 40, 64, 88].map((y) => `<circle cx="80" cy="${y}" r="3" fill="${C.gold}" stroke="${C.ink}"/>`).join('')],
    ];
  },

  'rib-bands': () => [
    ['Sew the rib into a loop, then fold it in half, wrong sides together.',
      `<ellipse cx="80" cy="55" rx="52" ry="30" fill="url(#rs-rib)" stroke="${C.ink}"/><ellipse cx="80" cy="55" rx="38" ry="18" fill="#fff" stroke="${C.ink}"/>` + `<line x1="80" y1="25" x2="80" y2="37" stroke="${C.st}" stroke-width="2"/>` + T(80, 104, 'seam', { s: 8, c: C.st })],
    ['Mark quarters on the band and on the opening. The band is smaller.',
      `<ellipse cx="80" cy="34" rx="56" ry="18" fill="url(#rs-plaid)" stroke="${C.ink}"/><ellipse cx="80" cy="80" rx="40" ry="14" fill="url(#rs-rib)" stroke="${C.ink}"/>` +
      [[24, 34], [136, 34], [80, 16], [80, 52], [40, 80], [120, 80], [80, 66], [80, 94]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${C.gold}" stroke="${C.ink}"/>`).join('')],
    ['Match the marks. Stretch the band, not the flannel, and sew band side up.',
      `<rect x="20" y="14" width="120" height="44" fill="url(#rs-plaid)" stroke="${C.ink}"/><rect x="20" y="58" width="120" height="30" fill="url(#rs-rib)" stroke="${C.ink}"/>` + SW('M20 61 H140') + A(70, 98, 24, 98) + A(90, 98, 136, 98) + T(80, 108, 'stretch', { s: 8 })],
  ],

  'sep-zipper': () => [
    ['Fold each center front edge under ½″ and press.',
      R(10, 10, 62, 92, C.a) + R(88, 10, 62, 92, C.a) + F('M64 10 V102') + F('M96 10 V102') + `<line x1="72" y1="10" x2="72" y2="102" stroke="${C.ink}" stroke-width="2.4"/><line x1="88" y1="10" x2="88" y2="102" stroke="${C.ink}" stroke-width="2.4"/>`],
    ['Clip the zipper tape under each fold, teeth just showing.',
      R(66, 6, 28, 98, '#e3e6eb') + Array.from({ length: 16 }, (_, i) => `<rect x="${i % 2 ? 80 : 77}" y="${8 + i * 6}" width="3" height="4" fill="${C.ink}"/>`).join('') +
      R(10, 10, 63, 92, C.a) + R(87, 10, 63, 92, C.a) + clip(69, 22) + clip(91, 22) + clip(69, 80) + clip(91, 80)],
    ['With the zipper foot, topstitch ¼″ from each fold.',
      R(66, 6, 28, 98, '#e3e6eb') + Array.from({ length: 16 }, (_, i) => `<rect x="${i % 2 ? 80 : 77}" y="${8 + i * 6}" width="3" height="4" fill="${C.ink}"/>`).join('') +
      R(10, 10, 63, 92, C.a) + R(87, 10, 63, 92, C.a) + SW('M67 10 V102') + SW('M93 10 V102')],
    ['Before the second side, close the zipper and line the plaid up across it.',
      `<rect x="10" y="10" width="64" height="92" fill="url(#rs-plaid)" stroke="${C.ink}"/><rect x="86" y="10" width="64" height="92" fill="url(#rs-plaid)" stroke="${C.ink}"/>` + R(74, 10, 12, 92, '#e3e6eb') + A(60, 106, 100, 106)],
  ],

  interfacing: () => [
    ['Cut up the sides and under the sleeves. Work on the back of the print.',
      P('M46 18 L30 25 L16 42 L28 50 L38 42 V98 H122 V42 L132 50 L144 42 L130 25 L114 18 Q80 34 46 18 Z', C.a) + R(62, 48, 36, 30, C.gold) +
      `<path d="M38 44 V98 M122 44 V98 M38 44 H58 M122 44 H102" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 3"/>`],
    ['Bumpy glue side down, on the wrong side of the shirt.',
      L('M14 72 H146', C.aw, 7) + L('M30 62 H130', '#e6dcc4', 5) + Array.from({ length: 21 }, (_, i) => `<circle cx="${32 + i * 4.8}" cy="65.5" r="1" fill="${C.ink}"/>`).join('') + T(80, 50, 'interfacing, glue side down') + T(80, 90, 'shirt, wrong side up', { c: C.mute })],
    ['Press straight down 10 seconds, lift, move, overlap. Never slide.',
      R(20, 15, 120, 80, '#f3f3f3') + [[24, 19], [62, 19], [100, 19], [24, 57], [62, 57], [100, 57]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="36" height="34" rx="8" fill="rgba(74,106,150,.18)" stroke="${C.a}"/>` + T(x + 18, y + 21, i + 1, { b: 1 })).join('')],
  ],

  'quarter-inch': () => [
    ['Run the fabric edge along the edge of a ¼″ foot.',
      `<rect width="160" height="110" fill="#e4e8ee"/>` + R(4, 10, 100, 96, C.aw) + `<rect x="74" y="30" width="30" height="40" rx="5" fill="rgba(207,214,224,.85)" stroke="${C.ink}"/><circle cx="88" cy="50" r="2.2" fill="${C.ink}"/>` + SW('M88 54 V106') + A(120, 50, 106, 50) + T(134, 53, 'edge', { s: 9 })],
    ['Test: sew three 2½″ strips together. The middle strip should measure exactly 2″.',
      R(20, 20, 40, 70, C.aw) + R(60, 20, 40, 70, C.bw) + R(100, 20, 40, 70, C.aw) + A(64, 100, 96, 100) + A(96, 100, 64, 100) + T(80, 108, '2″', { s: 9, b: 1 })],
    ['If it’s off, put a strip of tape on the plate where the edge should run.',
      `<rect width="160" height="110" fill="#e4e8ee"/>` + R(96, 6, 10, 88, C.gold) + `<circle cx="80" cy="40" r="3" fill="${C.ink}"/>` + T(101, 106, 'tape', { s: 9 })],
  ],

  hst: () => [
    ['Two squares right sides together. Draw a line corner to corner.',
      R(46, 22, 66, 66, C.a) + R(44, 20, 66, 66, C.bw) + `<line x1="44" y1="20" x2="110" y2="86" stroke="${C.ink}" stroke-width="1.2"/>`],
    ['Sew ¼″ on each side of the line.',
      R(44, 20, 66, 66, C.bw) + `<line x1="44" y1="20" x2="110" y2="86" stroke="${C.ink}" stroke-width="1.2"/>` + SW('M50 20 L110 80') + SW('M44 26 L104 86')],
    ['Cut on the line.',
      P('M36 6 L102 6 L102 72 Z', C.bw) + P('M58 40 L58 106 L124 106 Z', C.bw)],
    ['Press open. Two identical squares; trim to size.',
      P('M14 30 H70 V86 Z', C.a) + P('M14 30 V86 H70 Z', C.b) + P('M90 30 H146 V86 Z', C.a) + P('M90 30 V86 H146 Z', C.b)],
  ],

  sashing: () => [
    ['Sew each row: block, sashing strip, block.',
      [10, 60, 110].map((x) => R(x, 30, 40, 40, C.bw) + `<circle cx="${x + 20}" cy="50" r="9" fill="${C.gold}"/>`).join('') + R(50, 30, 10, 40, C.a) + R(100, 30, 10, 40, C.a)],
    ['Mark the long strip where every block edge falls, using the row above as the guide.',
      [10, 60, 110].map((x) => R(x, 10, 40, 40, C.bw)).join('') + R(50, 10, 10, 40, C.a) + R(100, 10, 10, 40, C.a) + R(10, 60, 140, 10, C.a) +
      [10, 50, 60, 100, 110, 150].map((x) => `<line x1="${x}" y1="50" x2="${x}" y2="76" stroke="${C.gold}" stroke-width="1.2" stroke-dasharray="2 2"/>`).join('') + [10, 60, 110].map((x) => R(x, 80, 40, 24, C.bw)).join('')],
    ['Borders: measure through the middle of the quilt, not along the edges.',
      R(15, 10, 130, 92, C.bw) + A(20, 56, 140, 56) + A(140, 56, 20, 56) + T(80, 50, 'measure here', { s: 9, b: 1 }) + `<path d="M15 10 Q12 56 15 102" fill="none" stroke="#b3261e" stroke-width="1.6" stroke-dasharray="3 2"/>`],
  ],

  'pin-baste': () => [
    ['Tape the backing to the floor, right side down, smooth and taut.',
      `<rect width="160" height="110" fill="#e7e2d8"/>` + R(16, 14, 128, 82, '#eef0f4') + [[16, 30], [16, 80], [144, 30], [144, 80], [50, 14], [110, 14], [50, 96], [110, 96]].map(([x, y]) => `<rect x="${x - 6}" y="${y - 3}" width="12" height="6" fill="${C.gold}" transform="rotate(${x === 16 || x === 144 ? 90 : 0} ${x} ${y})"/>`).join('')],
    ['Smooth the batting on top, then the quilt top, right side up.',
      R(10, 4, 140, 90, '#eef0f4') + R(18, 12, 124, 74, C.bat) + R(26, 20, 108, 58, C.bw) + `<path d="M26 49 H134 M80 20 V78" stroke="${C.a}" stroke-width="5"/>` + T(80, 106, 'backing, batting, top', { s: 8, c: C.mute })],
    ['Safety-pin through all three layers about every 4″, from the center out.',
      R(16, 14, 128, 82, C.bw) + Array.from({ length: 24 }, (_, i) => { const x = 30 + (i % 6) * 20, y = 24 + Math.floor(i / 6) * 20; return `<path d="M${x - 5} ${y} q5 -5 10 0" fill="none" stroke="${C.ink}" stroke-width="1.2"/>`; }).join('')],
  ],

  ditch: () => [
    ['The ditch is the low side of a seam. Stitch right in it and the stitches disappear.',
      L('M10 46 H79', C.a) + L('M81 52 H150', C.b) + L('M79 46 V52 H62', C.a, 3) + L('M81 52 H66', C.b, 3) + R(10, 58, 140, 16, C.bat) + L('M10 80 H150', C.aw) + SW('M83 40 V86') + A(108, 30, 86, 44) + T(124, 28, 'ditch', { s: 9, b: 1 })],
    ['Quilt from the center outward: middle seams first, then toward the edges.',
      R(15, 10, 130, 90, C.bw) + `<path d="M15 55 H145 M58 10 V100 M102 10 V100 M15 32 H145 M15 78 H145" stroke="${C.a}" stroke-width="4"/>` + A(80, 55, 140, 55, C.st) + A(80, 55, 20, 55, C.st)],
    ['Roll the sides of the quilt so the bulk fits through the machine.',
      machine() + `<rect x="40" y="56" width="88" height="22" rx="11" fill="${C.bw}" stroke="${C.ink}"/>` + `<path d="M60 58 q6 9 0 18 M84 58 q6 9 0 18 M108 58 q6 9 0 18" fill="none" stroke="${C.mute}"/>`],
  ],

  binding: () => [
    ['Join strips at a right angle and sew corner to corner. Trim to ¼″, press open.',
      R(10, 58, 92, 24, C.a) + R(78, 10, 24, 72, C.aw) + SW('M78 58 L102 82')],
    ['Press the long strip in half lengthwise, wrong sides together.',
      R(10, 40, 140, 30, C.a) + F('M10 55 H150') + A(80, 30, 80, 46) + A(80, 80, 80, 64)],
    ['Raw edges along the quilt edge, on the front. Sew ⅜″; stop ⅜″ before the corner.',
      R(10, 30, 122, 76, C.bw) + R(10, 30, 106, 12, C.a) + SW('M10 39 H114') + `<circle cx="114" cy="39" r="2.5" fill="${C.st}"/>` + T(126, 22, 'stop', { s: 9 })],
    ['Fold the strip up at 45°, then back down along the next edge. Keep sewing.',
      R(10, 30, 122, 76, C.bw) + R(10, 30, 122, 12, C.a) + R(120, 30, 12, 76, C.a) + F('M120 30 H132') + P('M120 30 L132 30 L132 42 Z', '#36527c') + SW('M126 30 V104')],
    ['Wrap it to the back and stitch in the ditch from the front.',
      L('M10 44 H120', C.bw) + R(10, 48, 110, 14, C.bat) + L('M10 66 H120', C.aw) + `<path d="M64 38 H122 Q132 38 132 55 Q132 72 122 72 H64" fill="none" stroke="${C.a}" stroke-width="5"/>` + SW('M66 30 V80') + T(30, 30, 'front', { s: 8 }) + T(30, 86, 'back', { s: 8 })],
  ],

  /* ---------------- project figures ---------------- */
  toteLeg: () => [
    ['Cut along the inseam and open the leg flat. The outseam stays as a stripe.',
      P('M30 8 H70 L66 102 H34 Z', C.a) + `<path d="M64 8 L61 102" stroke="${C.gold}" stroke-width="1.2" stroke-dasharray="3 2"/>` + `<path d="M36 8 L39 102" stroke="#fff" stroke-width="1.4" stroke-dasharray="4 3"/>` + T(50, 6, 'cut', { s: 8 }) +
      A(76, 55, 92, 55) + P('M96 8 H156 L150 102 H102 Z', C.a) + `<path d="M126 8 L126 102" stroke="${C.gold}" stroke-width="1.2" stroke-dasharray="3 2"/>` + T(126, 108, 'outseam', { s: 8 })],
  ],
  toteLayout: (st) => {
    const sw = (st.W + st.G + 1) / 2 + 0.5, sh = st.H + st.G / 2 + 1, k = 3.2, x0 = 80 - sw * k / 2, y0 = 14, c = st.G / 2 + 1;
    return [[`Strip on the opened leg, grain running down the leg, outseam in the same spot on all four. ${inch(sw)} × ${inch(sh)}.`,
      P('M22 4 H138 L128 106 H32 Z', C.a) + `<path d="M${x0 + sw * k * 0.7} 4 V106" stroke="${C.gold}" stroke-width="1.4" stroke-dasharray="3 2"/>` +
      P(`M${x0} ${y0} H${x0 + sw * k} V${y0 + (sh - c) * k} H${x0 + (sw - c) * k} V${y0 + sh * k} H${x0} Z`, 'rgba(255,255,255,.35)', 'stroke="#fff" stroke-width="1.8"') +
      T(x0 + sw * k / 2, y0 + 16, 'strip', { c: '#fff', b: 1 }) + T(x0 + sw * k * 0.7 + 4, y0 + sh * k + 14, 'outseam', { a: 'start', s: 8, c: '#fff' })]];
  },
  toteFront: () => [
    ['Two strips make the front, two make the back. Topstitch beside the center seam.',
      P('M20 10 H140 V80 H128 V100 H32 V80 H20 Z', C.a) + `<line x1="80" y1="10" x2="80" y2="100" stroke="${C.ink}" stroke-width="1.6"/>` + SW('M83 10 V100') + SW('M89 10 V100') +
      `<path d="M50 10 V100 M112 10 V100" stroke="${C.gold}" stroke-width="1" stroke-dasharray="3 2" opacity=".8"/>`],
  ],
  toteExploded: () => [
    ['3D bag map: each paper strip is ½ of a wall, so the full bag takes 4 outer strips (#1+#2 = Front, #3+#4 = Back) around an inner lining bag (2 double-wide sheets or 4 template halves), plus 2 straps.',
      // Left: Assembled 3D standing tote
      `<path d="M36 28 C36 6, 62 6, 62 24" fill="none" stroke="#1e3a5f" stroke-width="3.2"/>` +
      P('M14 34 L34 22 L84 27 L64 39 Z', C.bw) +
      P('M14 34 L39 36.5 V98 L14 95.5 Z', C.a) + P('M39 36.5 L64 39 V100.5 L39 98 Z', '#3c5a82') +
      P('M64 39 L84 27 V88.5 L64 100.5 Z', '#283f5e') +
      `<path d="M26 42 V35 C26 12, 52 15, 52 38 V45" fill="none" stroke="#283f5e" stroke-width="3.5"/>` +
      T(26, 68, '#1', { c: '#fff', b: 1, s: 8 }) + T(51, 70, '#2', { c: '#fff', b: 1, s: 8 }) + T(48, 111, '3D Tote', { s: 8, b: 1 }) +
      // Right: 3D Exploded layers (Back #3+#4 -> Lining -> Front #1+#2)
      `<path d="M108 48 L206 16 M174 55 L272 23" stroke="${C.mute}" stroke-width=".8" stroke-dasharray="2 2"/>` +
      // Back (#3 + #4)
      P('M206 16 L237 19 V69 L216 67 V56 L206 55 Z', '#5e7a9e') + T(222, 42, '#3', { c: '#fff', b: 1, s: 8 }) +
      P('M241 19.5 L272 23 V60 L262 59 V70 L241 68 Z', '#5e7a9e') + T(256, 45, '#4', { c: '#fff', b: 1, s: 8 }) + T(255, 14, 'Back (#3+#4)', { s: 7.5, b: 1 }) +
      // Inner Lining shell
      P('M158 32 L222 39 V78 L211 77 V88 L169 84 V73 L158 72 Z', C.b) +
      P('M146 37 L210 44 V83 L199 82 V93 L157 89 V78 L146 77 Z', C.bw) + T(178, 63, 'Lining bag', { s: 8, b: 1 }) +
      // Front (#1 + #2)
      `<path d="M127 50 C127 32, 155 35, 155 53" fill="none" stroke="#283f5e" stroke-width="3"/>` +
      P('M108 48 L139 51 V102 L118 100 V89 L108 88 Z', C.a) + T(124, 74, '#1', { c: '#fff', b: 1, s: 8.5 }) +
      SW('M141 51 V102') +
      P('M143 51.5 L174 55 V92 L164 91 V103 L143 101 Z', C.a) + T(158, 77, '#2', { c: '#fff', b: 1, s: 8.5 }) +
      T(141, 112, 'Front (#1+#2)', { s: 7.5, b: 1 }), 286, 116],
  ],
  toteJoin: () => [
    ['Lay L1 (cutout bottom-left) and R1 (cutout bottom-right) good-sides up. Their straight 19″ center edges meet in the middle.',
      P('M16 14 H74 V96 H34 V76 H16 Z', C.a) + T(46, 52, 'L1', { c: '#fff', b: 1, s: 11 }) +
      P('M86 14 H144 V76 H126 V96 H86 Z', C.a) + T(114, 52, 'R1', { c: '#fff', b: 1, s: 11 }) +
      `<path d="M114 10 Q80 -2 48 10" fill="none" stroke="${C.st}" stroke-width="1.5"/>` + A(54, 8, 46, 11, C.st)],
    ['Flip R1 onto L1 like a book page (wrong side up). Cutouts stack on bottom-left; stitch ½″ down the straight 19″ right edge.',
      P('M42 16 H106 V98 H62 V78 H42 Z', C.a) + P('M38 12 H102 V94 H58 V74 H38 Z', C.aw) +
      SW('M95 12 V94') + T(68, 48, 'R1 on L1', { s: 9, b: 1 }) + T(130, 54, '← sew ½″', { s: 8, b: 1, c: C.st })],
    ['Open flat and topstitch beside the center seam = Front. Repeat with L2 + R2 = Back.',
      P('M20 14 H140 V76 H124 V96 H36 V76 H20 Z', C.a) + `<line x1="80" y1="14" x2="80" y2="96" stroke="${C.ink}" stroke-width="1.6"/>` +
      SW('M83 14 V96') + SW('M88 14 V96') + T(50, 52, 'L1', { c: '#fff', b: 1 }) + T(110, 52, 'R1', { c: '#fff', b: 1 })],
  ],
  toteOuter: () => [
    ['Stack Back onto Front (good sides together). Stitch Left side, Bottom tab, and Right side at ½″—leave Top and both 4½″ corner cutouts open.',
      P('M22 18 H142 V78 H124 V98 H40 V78 H22 Z', C.a) + P('M18 14 H138 V74 H120 V94 H36 V74 H18 Z', C.aw) +
      `<line x1="78" y1="14" x2="78" y2="94" stroke="${C.mute}" stroke-width="1"/>` +
      SW('M24 14 V74') + SW('M132 14 V74') + SW('M36 88 H120') + T(78, 10, 'top open', { s: 8, b: 1 }) + T(78, 50, 'Back on Front', { s: 9, b: 1 })],
  ],
  toteStraps: (st) => [
    [`Strap ends stick up 1½″ above the top edge, strap hanging down over the bag. Inner edges ${inch(st.gap / 2)} each side of the center seam.`,
      R(10, 30, 140, 76, C.a) + `<line x1="80" y1="30" x2="80" y2="106" stroke="${C.ink}" stroke-width="1.4"/>` +
      `<path d="M58 20 V88 Q58 100 70 100 H90 Q102 100 102 88 V20" fill="none" stroke="#2c3f60" stroke-width="12"/>` + `<path d="M58 20 V88 Q58 100 70 100 H90 Q102 100 102 88 V20" fill="none" stroke="${C.st}" stroke-width="1" stroke-dasharray="3 2"/>` +
      SW('M10 35 H150') + A(64, 14, 78, 14) + A(96, 14, 82, 14) + T(30, 26, '1½″ up', { s: 8 })],
  ],
  hoodiePocket: () => [
    ['Pocket bottom sits on the line where the waistband will join. Hand openings stay free.',
      P('M48 8 L24 18 L8 60 L20 64 L30 44 V92 H130 V44 L140 64 L152 60 L136 18 L112 8 Q80 26 48 8 Z', 'url(#rs-plaid)') + R(30, 92, 100, 14, 'url(#rs-rib)') +
      P('M50 92 V68 Q56 56 66 54 H94 Q104 56 110 68 V92 Z', C.a) + SW('M52 92 V70 M108 92 V70 M66 57 H94') + `<line x1="80" y1="18" x2="80" y2="106" stroke="#e3e6eb" stroke-width="3"/>`],
  ],
  hoodieLining: () => [
    ['Flannel lining sits just behind the hood’s front edge, folded under and edgestitched.',
      P('M30 100 Q20 40 70 14 Q120 8 136 50 L132 100 Z', '#8a97a9') + P('M44 100 Q38 48 76 26 Q114 22 124 56 L120 100 Z', 'url(#rs-plaid)') + SW('M47 100 Q41 48 77 29 Q112 25 121 57 L117 100')],
  ],
  quiltPolo: () => [
    ['Four 6½″ polo squares, ¼″ seams, make one 12½″ block. Press seams in opposite directions so the center lines up.',
      [[30, 10], [80, 10], [30, 58], [80, 58]].map(([x, y]) => R(x, y, 48, 46, C.bw) + `<rect x="${x + 18}" y="${y + 16}" width="12" height="12" fill="${C.gold}"/>`).join('') + `<path d="M79 10 V104 M30 57 H128" stroke="${C.ink}" stroke-width="2"/>`],
  ],
  quiltLayout: (st) => {
    const q = quiltMath(st.tees, st.polos), W = 220, k = Math.min((W - 20) / q.W, 180 / q.H), w = q.W * k, h = q.H * k, ox = (W - w) / 2, oy = 6;
    let g = R(ox, oy, w, h, C.a);
    const bx = ox + 3 * k, by = oy + 3 * k;
    g += R(bx, by, q.innerW * k, q.innerH * k, '#6f88ab');
    const blocks = q.cols * q.rows - q.spare;
    for (let r = 0; r < q.rows; r++) for (let c = 0; c < q.cols; c++) {
      const i = r * q.cols + c, x = bx + c * 14 * k, y = by + r * 14 * k;
      g += R(x, y, 12 * k, 12 * k, i < blocks ? C.bw : '#e9edf3') + (i < blocks ? `<circle cx="${r1(x + 6 * k)}" cy="${r1(y + 6 * k)}" r="${r1(2.2 * k)}" fill="${i >= st.tees ? C.b : C.gold}"/>` : '');
    }
    return [[`Your layout: ${q.cols} × ${q.rows} blocks, ${q.W}″ × ${q.H}″ finished. Gold = tee, tan = polo block${q.spare ? ', gray = fill block' : ''}.`, g, W, h + 12]];
  },
};

/* One figure as HTML. `ref` is a FIGS id; panels can be picked with 'id:1,3'. */
function figureHTML(ref, st, cls = '') {
  const [id, pick] = ref.split(':');
  if (!FIGS[id]) return '';
  let panels = FIGS[id](st || {});
  const nums = pick ? pick.split(',').map((n) => +n - 1) : panels.map((_, i) => i);
  panels = nums.map((i) => [i, panels[i]]).filter(([, p]) => p);
  const many = panels.length > 1;
  return `<div class="fig ${cls}">${panels.map(([i, [cap, svg, w = 160, h = 110]]) =>
    `<figure class="pn${w > 160 ? ' wide' : ''}"><svg viewBox="0 0 ${w} ${r1(h)}" role="img" aria-label="${esc(cap)}">${defs}${svg}</svg><figcaption>${many ? `<b>${i + 1}</b> ` : ''}${esc(cap)}</figcaption></figure>`).join('')}</div>`;
}
const LEGEND = `<div class="legend"><span><i style="background:${C.a}"></i>Right side</span><span><i style="background:${C.aw}"></i>Wrong side</span><span><i class="ln" style="border-color:${C.st}"></i>Stitching</span><span><i class="ln" style="border-color:${C.fold}"></i>Fold</span></div>`;

/* ---------------- beginner figures (round 3) ---------------- */
Object.assign(FIGS, {
  basics: () => [
    ['Right side: the side that shows when it’s finished. Wrong side: the back. In these pictures, dark blue is right side, pale blue is wrong side.',
      R(12, 20, 62, 72, C.a) + T(43, 60, 'right side', { c: '#fff', b: 1 }) + R(86, 20, 62, 72, C.aw) + T(117, 60, 'wrong side', { b: 1 })],
    ['Right sides together: lay the two good sides face to face. You see the wrong sides on the outside while you sew.',
      R(30, 26, 100, 70, C.a) + R(24, 18, 100, 70, C.aw) + T(74, 56, 'wrong side up', { c: C.mute }) + T(132, 104, 'right side underneath', { a: 'end', s: 8, c: C.mute })],
    ['Seam allowance: the strip between the cut edge and the stitching. “Sew at ½″” means the stitching sits ½″ in from the edge.',
      R(14, 22, 132, 70, C.aw) + SW('M120 22 V92') + `<line x1="120" y1="100" x2="146" y2="100" stroke="${C.ink}"/>` + A(133, 100, 146, 100) + A(133, 100, 120, 100) + T(133, 16, '½″', { b: 1 }) + T(74, 60, 'raw edge = the cut edge →', { s: 8, c: C.mute })],
  ],
  toteOpen: () => [
    ['Cut each leg off straight across, just below the crotch.',
      P('M40 6 H120 L124 40 L112 104 H88 L80 46 L72 104 H48 L36 40 Z', C.a) + `<path d="M34 42 H126" stroke="${C.st}" stroke-width="2"/>` + T(80, 38, 'cut here', { s: 8, c: '#fff', b: 1 })],
    ['Cut up the inside seam of the leg (the inseam), right beside its stitching. Leave the outside seam alone.',
      P('M50 6 H110 L106 104 H54 Z', C.a) + `<path d="M104 6 L100 104" stroke="${C.gold}" stroke-width="1.4" stroke-dasharray="3 2"/>` + `<path d="M58 6 L60 104" stroke="${C.st}" stroke-width="2"/>` +
      T(40, 56, 'cut', { b: 1, c: C.st }) + T(126, 56, 'keep', { b: 1 })],
    ['Cut the thick hem off, then open the leg out flat. The outside seam now runs down the middle like a stripe.',
      P('M30 6 H130 L124 92 H36 Z', C.a) + R(36, 92, 88, 10, '#2c3f60') + `<path d="M30 91 H130" stroke="${C.st}" stroke-width="2"/>` + `<path d="M80 6 V92" stroke="${C.gold}" stroke-width="1.4" stroke-dasharray="3 2"/>` + T(140, 100, 'hem', { s: 8, a: 'start' })],
  ],
  totePocket: () => [
    ['Pocket centered on one lining panel, its top 3½″ below the top edge. Sew around the sides and bottom, with a small triangle at each top corner.',
      R(14, 8, 132, 96, C.bw) + R(56, 32, 48, 44, C.a) + SW('M58 32 V74 H102 V32') + SW('M58 32 L64 38 M102 32 L96 38') + `<line x1="50" y1="8" x2="50" y2="32" stroke="${C.ink}"/>` + A(50, 20, 50, 8) + A(50, 20, 50, 32) + T(44, 24, '3½″', { a: 'end', s: 8 })],
  ],
  toteTop: () => [
    ['Roll the top seam so the lining sits just inside, about ⅛″ below the edge. From outside you only see denim.',
      L('M60 100 V30 Q60 20 70 20 Q80 20 80 30 V100', C.a, 8) + L('M80 100 V36', C.b, 5) + A(110, 24, 86, 26) + T(114, 28, 'lining rolled in', { a: 'start', s: 8 })],
    ['Two rows of stitching all the way round: ⅛″ from the top, then 1″ down. The 1″ row runs through the strap ends and holds them.',
      R(10, 26, 140, 80, C.a) + `<path d="M58 6 V60 M102 6 V60" stroke="#2c3f60" stroke-width="12"/>` + SW('M10 29 H150') + SW('M10 44 H150') + T(152, 20, '⅛″', { a: 'end', s: 8, c: '#fff' }) + T(152, 56, '1″', { a: 'end', s: 8, c: '#fff' })],
  ],
  shirtPanels: () => [
    ['Shirt fronts and backs sewn together into one big rectangle. Then the pattern goes on top, with the seams where you want them.',
      [[10, 10, 70, 46], [80, 10, 70, 46], [10, 56, 70, 46], [80, 56, 70, 46]].map(([x, y, w, h]) => R(x, y, w, h, 'url(#rs-plaid)')).join('') + `<path d="M80 10 V102 M10 56 H150" stroke="${C.ink}" stroke-width="2"/>` +
      P('M40 20 L30 26 L26 70 L24 96 H122 L120 70 L116 26 L106 20 Q73 32 40 20 Z', 'none', 'stroke="#fff" stroke-width="2" stroke-dasharray="5 3"')],
  ],
  setSleeve: () => [
    ['Body opened flat, right side up. The top of the sleeve (its highest point) meets the shoulder seam. Pin along the armhole, then sew.',
      P('M46 30 L20 38 V104 H140 V38 L114 30 Q80 44 46 30 Z', 'url(#rs-plaid)') + `<line x1="80" y1="36" x2="80" y2="104" stroke="${C.ink}" stroke-width="1.4"/>` +
      P('M20 38 Q6 52 4 70 L20 78 Z', C.aw) + T(10, 92, 'sleeve', { s: 8 }) + `<circle cx="20" cy="38" r="3.5" fill="${C.st}"/>` + T(30, 22, 'shoulder seam', { s: 8, a: 'start' })],
  ],
  sideSeam: () => [
    ['Hoodie inside out, folded at the shoulders. One long seam on each side: from the cuff, under the arm, down to the hem.',
      P('M50 10 L10 30 L4 60 L24 66 L36 44 V104 H124 V44 L136 66 L156 60 L150 30 L110 10 Z', C.aw) + SW('M7 58 L36 44 V102') + SW('M153 58 L124 44 V102') + A(14, 80, 24, 70) + T(12, 92, 'start at cuff', { s: 8, a: 'start' })],
  ],
  quiltTrim: () => [
    ['Square ruler on the interfaced tee, print centered (a touch high for a chest print). Cut around the ruler with the rotary cutter.',
      R(10, 8, 140, 98, C.aw) + `<circle cx="80" cy="50" r="18" fill="${C.gold}"/>` + R(40, 16, 80, 80, 'rgba(255,255,255,.35)', 'stroke-width="2"') + `<path d="M40 16 V96 H120" stroke="${C.st}" stroke-width="2"/>` + T(80, 104, '12½″ ruler', { s: 8 })],
  ],
});
