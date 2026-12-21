/* Printable, to-scale pattern pieces. All units are inches.
   Each pattern returns {title, w, h, body} where body is SVG markup
   drawn in a w x h inch space. Tiling splits it across letter pages. */

const PAGE_W = 7.5, PAGE_H = 10; // printable area on 8.5x11 with 0.5in margins

const S = {
  cut:  'fill="none" stroke="#111" stroke-width="0.03"',
  seam: 'fill="none" stroke="#666" stroke-width="0.015" stroke-dasharray="0.12 0.08"',
  fold: 'fill="none" stroke="#b5543a" stroke-width="0.02" stroke-dasharray="0.3 0.1 0.05 0.1"',
  win:  'fill="#f2f5f9" stroke="#2d4a73" stroke-width="0.02" stroke-dasharray="0.2 0.1"',
};

function fmt(n) {
  // inches as a friendly fraction string, e.g. 14.5 -> 14½, 4.875 -> 4⅞
  const whole = Math.floor(n + 1e-6), frac = n - whole;
  const map = [[0,''],[0.125,'⅛'],[0.25,'¼'],[0.375,'⅜'],[0.5,'½'],[0.625,'⅝'],[0.75,'¾'],[0.875,'⅞'],[1,'']];
  let best = map[0], d = 9;
  for (const m of map) { const dd = Math.abs(frac - m[0]); if (dd < d) { d = dd; best = m; } }
  const w = best[0] === 1 ? whole + 1 : whole;
  return (w ? w : (best[1] ? '' : '0')) + best[1];
}
function inch(n) { return fmt(n) + '″'; }

function text(x, y, str, size = 0.22, opts = '') {
  const esc = String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<text x="${x}" y="${y}" font-size="${size}" font-family="Inter,Arial,sans-serif" ${/fill=/.test(opts) ? '' : 'fill="#111"'} ${opts}>${esc}</text>`;
}
function grain(x, y1, y2) {
  const h = 0.18;
  return `<g stroke="#111" stroke-width="0.025" fill="none">
    <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/>
    <polyline points="${x - h},${y1 + h * 1.6} ${x},${y1} ${x + h},${y1 + h * 1.6}"/>
    <polyline points="${x - h},${y2 - h * 1.6} ${x},${y2} ${x + h},${y2 - h * 1.6}"/></g>`
    + text(x + 0.15, (y1 + y2) / 2, 'grain', 0.18, `transform="rotate(90 ${x + 0.15} ${(y1 + y2) / 2})"`);
}
function notch(x, y, dir = 'down') {
  // small triangle notch pointing into the piece from an edge
  const s = 0.14;
  const pts = dir === 'down' ? `${x - s},${y} ${x + s},${y} ${x},${y + s * 1.8}`
                             : `${x},${y - s} ${x},${y + s} ${x + s * 1.8},${y}`;
  return `<polygon points="${pts}" fill="#111"/>`;
}

const PATTERNS = {
  /* ---------- Tote ---------- */
  toteStrip(st) {
    const sw = (st.W + st.G + 1) / 2 + 0.5;      // strip width incl. ½ center seam + ½ side seam
    const sh = st.H + st.G / 2 + 1;              // height incl. ½ top + ½ bottom seam
    const c = st.G / 2 + 1;                       // corner cut-out (½ seams)
    const p = 0.25;                               // paper margin
    const X = (v) => v + p, Y = (v) => v + p;
    const strapIn = 0.5 + st.gap / 2, strapOut = strapIn + 1.25;
    const body = `
      <path ${S.cut} d="M${X(0)} ${Y(0)} H${X(sw)} V${Y(sh - c)} H${X(sw - c)} V${Y(sh)} H${X(0)} Z"/>
      <path ${S.seam} d="M${X(sw - 0.5)} ${Y(sh - c)} V${Y(0.5)} H${X(0.5)} V${Y(sh - 0.5)} H${X(sw - c)}"/>
      ${notch(X(strapIn), Y(0))}${notch(X(strapOut), Y(0))}
      ${text(X(strapIn) - 0.1, Y(0.75), 'strap', 0.18)}
      ${grain(X(sw / 2 + 1.5), Y(3), Y(sh - 5))}
      ${text(X(0.7), Y(1.6), 'TOTE · OUTER STRIP (PIECES A & B)', 0.4, 'font-weight="700"')}
      ${text(X(0.7), Y(2.15), `${inch(sw)} × ${inch(sh)} · Cut 2 UP (A1 Front-L, A2 Back-L) + 2 FLIPPED (B1 Front-R, B2 Back-R)`, 0.21)}
      ${text(X(0.7), Y(2.5), '½″ seams included (dashed line = stitch line). Pair A1+B1 = Front, A2+B2 = Back.', 0.21)}
      <g transform="translate(${X(0.12)} ${Y(sh / 2)}) rotate(-90)">${text(-1.6, 0.18, 'CENTER SEAM EDGE', 0.2, 'font-weight="600"')}</g>
      <g transform="translate(${X(sw - 0.12)} ${Y(sh / 2 - 2)}) rotate(90)">${text(-1.2, 0.18, 'SIDE EDGE', 0.2, 'font-weight="600"')}</g>
      ${text(X(sw - c - 0.05), Y(sh - c - 0.25), `cut out ${inch(c)} square`, 0.18, 'text-anchor="end"')}
      ${text(X(0.7), Y(sh - 0.8), 'BOTTOM EDGE', 0.2, 'font-weight="600"')}`;
    return { title: 'Tote outer strip', w: sw + 2 * p, h: sh + 2 * p, body };
  },
  toteCorner(st) {
    const c = st.G / 2 + 1, p = 0.5;
    const body = `
      <rect ${S.cut} x="${p}" y="${p}" width="${c}" height="${c}"/>
      ${text(p, p + c + 0.45, `CORNER CUT-OUT · ${inch(c)} square`, 0.26, 'font-weight="700"')}
      ${text(p, p + c + 0.8, `Cut this out of both bottom corners of each finished panel.`, 0.2)}
      ${text(p, p + c + 1.08, `Gives a ${inch(st.G)} deep bottom with ½″ seams.`, 0.2)}`;
    return { title: 'Tote corner cut-out', w: Math.max(c + 2 * p, 6.5), h: c + 2 * p + 1.2, body };
  },

  /* ---------- Hoodie ---------- */
  kangaroo() {
    const o = 0.5; // shift so the ½″ seam allowance sits on paper
    const T = (x, y) => `${x + o + 0.25} ${y + o + 0.25}`;
    const fin = `M${T(3.5,0)} H${(14.5+o+0.25)} Q${T(15.2,4.2)} ${T(18,5.5)} V${8+o+0.25} H${0+o+0.25} V${5.5+o+0.25} Q${T(2.8,4.2)} ${T(3.5,0)} Z`;
    const cut = `M${T(3.3,-0.5)} H${(14.7+o+0.25)} Q${T(15.55,3.75)} ${T(18.5,5.25)} V${8.5+o+0.25} H${-0.5+o+0.25} V${5.25+o+0.25} Q${T(2.45,3.75)} ${T(3.3,-0.5)} Z`;
    const cx = 9 + o + 0.25;
    const body = `
      <path ${S.cut} d="${cut}"/>
      <path ${S.seam} d="${fin}"/>
      <line ${S.fold} x1="${cx}" y1="${0.25}" x2="${cx}" y2="${9.25}"/>
      ${text(cx + 0.12, 1.3, 'Zip-up hoodie: cut here and add ½″ to each half', 0.17)}
      ${grain(cx + 3.5, 2.1, 7.6)}
      ${text(4.2, 3.0, 'KANGAROO POCKET', 0.36, 'font-weight="700"')}
      ${text(4.2, 3.45, 'Cut 2: outer + lining (self-lined = no raw edges)', 0.2)}
      ${text(4.2, 3.75, 'Finished 18″ wide × 8″ tall · ½″ seams included', 0.2)}
      ${text(4.2, 4.05, 'Sized for XL–XXL. Hold it to your hoodie first.', 0.2)}
      ${text(4.2, 8.55, 'BOTTOM: lines up with the waistband seam', 0.2, 'font-weight="600"')}`;
    return { title: 'Kangaroo pocket', w: 19.5, h: 9.5, body };
  },
  patchTemplates() {
    const p = 0.15, sq = 4.5, hst = 4.875, y2 = p + sq + 0.3;
    const body = `
      <rect ${S.cut} x="${p}" y="${p}" width="${sq}" height="${sq}"/>
      <rect ${S.seam} x="${p + 0.25}" y="${p + 0.25}" width="${sq - 0.5}" height="${sq - 0.5}"/>
      ${grain(p + 0.6, p + 0.8, p + 3.6)}
      ${text(p + 1.1, p + 2.1, 'SQUARE', 0.3, 'font-weight="700"')}
      ${text(p + 1.1, p + 2.45, 'Cut 4½″ · sews to 4″', 0.2)}
      ${text(p + 1.1, p + 2.75, 'dashed = ¼″ seam line', 0.17)}
      <rect ${S.cut} x="${p}" y="${y2}" width="${hst}" height="${hst}"/>
      <line ${S.fold} x1="${p}" y1="${y2 + hst}" x2="${p + hst}" y2="${y2}"/>
      ${text(p + 0.25, y2 + 0.5, 'HALF-SQUARE TRIANGLES', 0.26, 'font-weight="700"')}
      ${text(p + 0.25, y2 + 0.85, 'Cut 4⅞″ squares in pairs.', 0.2)}
      ${text(p + 0.25, y2 + 1.15, 'Each pair sews into two', 0.2)}
      ${text(p + 0.25, y2 + 1.45, '4″ triangle patches.', 0.2)}`;
    return { title: 'Patchwork templates', w: 7.4, h: y2 + hst + 0.05, body };
  },

  /* ---------- Quilt ---------- */
  quiltBlock(size, windowSize, label) {
    const p = 0.3;
    const wOff = p + (size - windowSize) / 2, c = p + size / 2;
    const body = `
      <rect ${S.cut} x="${p}" y="${p}" width="${size}" height="${size}"/>
      <rect ${S.seam} x="${p + 0.25}" y="${p + 0.25}" width="${size - 0.5}" height="${size - 0.5}"/>
      <rect ${S.win} x="${wOff}" y="${wOff}" width="${windowSize}" height="${windowSize}"/>
      <g stroke="#2d4a73" stroke-width="0.02"><line x1="${c - 0.5}" y1="${c}" x2="${c + 0.5}" y2="${c}"/><line x1="${c}" y1="${c - 0.5}" x2="${c}" y2="${c + 0.5}"/></g>
      ${text(p + 0.5, p + 0.75, label, 0.3, 'font-weight="700"')}
      ${text(p + 0.5, p + 1.08, `Cut ${inch(size)} · sews to ${inch(size - 0.5)} (¼″ seams)`, 0.2)}
      ${text(wOff + 0.2, wOff + 0.45, 'Optional: cut this window out so you can', 0.17, 'fill="#2d4a73"')}
      ${text(wOff + 0.2, wOff + 0.7, 'see the logo through it.', 0.17, 'fill="#2d4a73"')}`;
    return { title: label, w: size + 2 * p, h: size + 2 * p, body };
  },
};

/* ---------- Tiling ---------- */
function tilePattern(pat) {
  const cols = Math.max(1, Math.ceil(pat.w / PAGE_W - 1e-6));
  const rows = Math.max(1, Math.ceil(pat.h / PAGE_H - 1e-6));
  const letters = 'ABCDEFGH';
  const sheets = [];

  // Cover sheet: test square + assembly map
  const mapW = 3.2, cell = Math.min(mapW / cols, 3.2 / rows * (PAGE_W / PAGE_H));
  let map = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = 0.4 + c * cell, y = 4.6 + r * cell * (PAGE_H / PAGE_W);
    map += `<rect x="${x}" y="${y}" width="${cell}" height="${cell * PAGE_H / PAGE_W}" fill="#fff" stroke="#111" stroke-width="0.02"/>`
        + text(x + cell / 2, y + cell * PAGE_H / PAGE_W / 2 + 0.1, letters[r] + (c + 1), 0.28, 'text-anchor="middle" font-weight="700"');
  }
  const total = rows * cols;
  sheets.push(`<svg viewBox="0 0 ${PAGE_W} ${PAGE_H}" xmlns="http://www.w3.org/2000/svg">
    ${text(0.4, 0.8, 'Reseamed', 0.3, 'font-weight="700"')}
    ${text(0.4, 1.35, pat.title, 0.42, 'font-weight="700"')}
    ${text(0.4, 1.75, `${total + 1} pages including this one · print at 100% / Actual size`, 0.2)}
    <rect x="0.4" y="2.2" width="2" height="2" fill="none" stroke="#111" stroke-width="0.02"/>
    ${text(0.55, 3.25, 'TEST SQUARE', 0.2, 'font-weight="700"')}
    ${text(0.55, 3.55, 'must measure 2″ × 2″', 0.17)}
    ${text(2.7, 2.5, 'Check the test square with a ruler before', 0.2)}
    ${text(2.7, 2.8, 'cutting. If it is off, the printer scaled it.', 0.2)}
    ${total > 1 ? text(2.7, 3.3, 'Assembly: trim the top and left margin of each', 0.2)
      + text(2.7, 3.6, 'page except row A / column 1, line up the gray', 0.2)
      + text(2.7, 3.9, 'frames edge to edge, and tape.', 0.2) : ''}
    ${total > 1 ? map : ''}
  </svg>`);

  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x0 = c * PAGE_W, y0 = r * PAGE_H, id = letters[r] + (c + 1);
    const neighbors = [
      r > 0 ? `↑ ${letters[r - 1]}${c + 1}` : '', c > 0 ? `← ${letters[r]}${c}` : '',
      c < cols - 1 ? `${letters[r]}${c + 2} →` : '', r < rows - 1 ? `↓ ${letters[r + 1]}${c + 1}` : ''];
    sheets.push(`<svg viewBox="${x0} ${y0} ${PAGE_W} ${PAGE_H}" xmlns="http://www.w3.org/2000/svg">
      ${pat.body}
      <rect x="${x0 + 0.01}" y="${y0 + 0.01}" width="${PAGE_W - 0.02}" height="${PAGE_H - 0.02}" fill="none" stroke="#aaa" stroke-width="0.015"/>
      ${text(x0 + PAGE_W - 0.15, y0 + PAGE_H - 0.15, id, 0.3, 'text-anchor="end" font-weight="700" fill="#999"')}
      ${neighbors[0] ? text(x0 + PAGE_W / 2, y0 + 0.25, neighbors[0], 0.16, 'text-anchor="middle" fill="#999"') : ''}
      ${neighbors[1] ? text(x0 + 0.12, y0 + PAGE_H / 2, neighbors[1], 0.16, 'fill="#999"') : ''}
      ${neighbors[2] ? text(x0 + PAGE_W - 0.12, y0 + PAGE_H / 2, neighbors[2], 0.16, 'text-anchor="end" fill="#999"') : ''}
      ${neighbors[3] ? text(x0 + PAGE_W / 2, y0 + PAGE_H - 0.15, neighbors[3], 0.16, 'text-anchor="middle" fill="#999"') : ''}
    </svg>`);
  }
  return { sheets, pages: total };
}
