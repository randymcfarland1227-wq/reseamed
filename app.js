/* Reseamed: library, project pages, printable patterns. No build step. */

const app = document.getElementById('app');
const store = {
  get(k, d) { try { const v = localStorage.getItem('reseamed:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('reseamed:' + k, JSON.stringify(v)); } catch {} },
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const ICONS = {
  tote: `<svg viewBox="0 0 64 64"><path d="M14 24h36l-3 30H17z" fill="#dfe6f0" stroke="#23395d" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 24c0-12 16-12 16 0" fill="none" stroke="#23395d" stroke-width="2.5"/><path d="M32 26v26" stroke="#a8740f" stroke-width="1.5" stroke-dasharray="3 2"/></svg>`,
  hoodie: `<svg viewBox="0 0 64 64"><path d="M22 14c2-6 18-6 20 0l10 8 6 16-7 3-4-9v26H17V32l-4 9-7-3 6-16z" fill="#f6e7c4" stroke="#a8740f" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 44h16M32 20v38M17 30h30" stroke="#a8740f" stroke-width="1.2" opacity=".6"/></svg>`,
  quilt: `<svg viewBox="0 0 64 64"><rect x="8" y="8" width="48" height="48" rx="3" fill="#fbf8f2" stroke="#23395d" stroke-width="2.5"/><g fill="#dfe6f0" stroke="#23395d" stroke-width="1"><rect x="13" y="13" width="17" height="17"/><rect x="34" y="13" width="17" height="17"/><rect x="13" y="34" width="17" height="17"/><rect x="34" y="34" width="17" height="17"/></g><circle cx="21.5" cy="21.5" r="4" fill="#a8740f"/><rect x="38" y="38" width="9" height="9" fill="#a8740f"/></svg>`,
};

/* ---------- state ---------- */
function params(p) {
  const saved = store.get('params:' + p.id, {});
  const st = {};
  for (const [k, v] of Object.entries(p.params || {})) {
    const n = parseFloat(saved[k]); st[k] = isFinite(n) && n > 0 ? n : v.def;
  }
  if (p.id === 'tote') st.gap = Math.round(st.W * 0.3 * 2) / 2; // space between strap inner edges
  return st;
}
const pathOf = (p) => p.paths ? store.get('path:' + p.id, 'make') : null;
const pick = (v, path) => (path && v && !Array.isArray(v) && typeof v === 'object' && v[path] !== undefined) ? v[path] : v;
function allSteps(p) {
  const phases = pick(p.phases, pathOf(p));
  return phases.flatMap(([, steps]) => steps);
}
function doneKey(p) { return 'done:' + p.id + (p.paths ? ':' + pathOf(p) : ''); }
function progress(p) {
  const n = allSteps(p).length, done = store.get(doneKey(p), []).filter((i) => i < n).length;
  return { n, done };
}

/* ---------- library ---------- */
function renderLibrary() {
  document.title = 'Reseamed';
  const rows = PROJECTS.map((p) => {
    const { n, done } = progress(p);
    const fields = Object.entries(p.fields).map(([k, v]) => `<span>${k}: <b>${esc(v)}</b></span>`).join('');
    return `<a class="entry" href="#${p.id}">
      <div class="icon">${ICONS[p.icon]}</div>
      <div><h2>${esc(p.name)}</h2><div class="sub">${esc(p.sub)}</div><div class="fields">${fields}</div></div>
      <div class="prog">${done ? `${done} of ${n} steps` : `${n} steps`}<div class="bar"><i style="width:${(done / n) * 100}%"></i></div></div>
    </a>`;
  }).join('');
  app.innerHTML = `
    <div class="lib-head"><h1>The library</h1><p>Every project, fully planned. Open one and work top to bottom.</p></div>
    <div class="lib">${rows}</div>
    <div class="lib-head" style="margin-top:34px"><h2>Techniques</h2><p>The core moves behind the steps, each with a diagram, how to do it, the usual mistake, and links to a tutorial and videos.</p></div>
    ${techIndex()}
    <div class="rules"><h2>House rules</h2><p class="note" style="margin:0 0 8px">The six habits behind every “Finish” note in the steps.</p>
      <ol>${HOUSE_RULES.map(([a, b]) => `<li><b>${esc(a)}</b> <span>${esc(b)}</span></li>`).join('')}</ol></div>`;
}

/* ---------- project ---------- */
function renderProject(p) {
  document.title = p.name + ' · Reseamed';
  const path = pathOf(p), st = params(p);
  const doneSet = new Set(store.get(doneKey(p), []));
  const glance = Object.entries(p.fields).map(([k, v]) => `<div><small>${k}</small>${esc(v)}</div>`).join('');

  const switcher = p.paths ? `<div class="path-switch">${Object.entries(p.paths).map(([k, v]) =>
    `<button data-path="${k}" class="${k === path ? 'on' : ''}">${esc(v)}</button>`).join('')}</div>` : '';

  const inputs = p.params ? `<div class="inputs">${Object.entries(p.params).map(([k, v]) =>
    `<label>${esc(v.label)}${p.id === 'tote' ? ' (in)' : ''}<input type="number" step="${p.id === 'tote' ? 0.5 : 1}" min="1" data-param="${k}" value="${st[k]}"></label>`).join('')}
    <button class="reset" data-reset>Reset</button></div><p class="note">${esc(p.paramsNote)}</p>` : '';

  const cutRows = pick(p.cut, path)(st).map((r) =>
    `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td></tr>`).join('');

  let i = 0;
  const phases = pick(p.phases, path).map(([title, steps]) => `<div class="phase">${esc(title)}</div><ol class="steps">${steps.map((s) => {
    const idx = i++, done = doneSet.has(idx);
    const d = typeof s.d === 'function' ? s.d(st) : s.d;
    const how = typeof s.how === 'function' ? s.how(st) : s.how;
    const chips = (s.tech || []).map(techById).filter(Boolean).map((t) => `<a href="#tech-${t.id}">${esc(t.name)}</a>`).join('');
    return `<li class="${done ? 'done' : ''}"><input type="checkbox" data-step="${idx}" ${done ? 'checked' : ''} aria-label="Done">
      <div><div class="t"><span class="n">${idx + 1}.</span> ${esc(s.t)}</div>${d ? `<p class="d">${esc(d)}</p>` : ''}
      ${how ? `<details class="how" ${done ? '' : 'open'}><summary>Step by step</summary><div class="how-body"><ol>${how.map((h) => `<li>${esc(h)}</li>`).join('')}</ol>${s.fig ? figureHTML(s.fig, st, 'in-step') : ''}</div></details>` : (s.fig ? figureHTML(s.fig, st, 'in-step') : '')}
      ${s.f ? `<p class="f">${esc(s.f)}</p>` : ''}${chips ? `<div class="chips"><span>How to:</span>${chips}</div>` : ''}</div></li>`;
  }).join('')}</ol>`).join('');

  const pats = p.patterns.map((x) => {
    const pat = buildPattern(x.id, st), pages = tilePattern(pat).pages + 1;
    return `<div class="pat"><h3>${esc(x.name)}</h3><p>${esc(x.desc)} ${pages} page${pages > 1 ? 's' : ''}, letter.</p>
      <a class="btn" href="#print-${p.id}-${x.id}">Open printable</a></div>`;
  }).join('');

  app.innerHTML = `
    <a class="back" href="#library">← Library</a>
    <div class="p-head"><h1>${esc(p.name)}</h1><p class="sub">${esc(p.sub)}</p></div>
    ${switcher}
    <div class="glance">${glance}</div>
    <div class="why">${esc(pick(p.why, path))}</div>
    ${p.settings ? `<div class="settings">${pick(p.settings, path).map(([k, v]) => `<div><small>${esc(k)}</small>${esc(v)}</div>`).join('')}</div>` : ''}
    <section class="block"><h2>What you need</h2><ul class="need">${pick(p.need, path).map(([a, b]) => `<li><b>${esc(a)}</b>${b ? ` <span>· ${esc(b)}</span>` : ''}</li>`).join('')}</ul></section>
    <section class="block"><h2>Cut list</h2>${inputs}
      <table class="cut"><thead><tr><th>Piece</th><th>From</th><th>Qty</th><th>Size</th><th>Note</th></tr></thead><tbody>${cutRows}</tbody></table></section>
    <section class="block"><h2>Steps</h2>${LEGEND}${phases}</section>
    <section class="block pats-wrap"><h2>Patterns</h2><div class="pats">${pats}</div>
      <p class="note">Print at 100% (“Actual size”) and check the 2″ test square before cutting.</p>
      <button class="btn ghost" data-print-steps>Print these steps</button></section>`;

  app.querySelectorAll('[data-step]').forEach((cb) => cb.addEventListener('change', () => {
    const set = new Set(store.get(doneKey(p), []));
    cb.checked ? set.add(+cb.dataset.step) : set.delete(+cb.dataset.step);
    store.set(doneKey(p), [...set]);
    const li = cb.closest('li'); li.classList.toggle('done', cb.checked);
    const det = li.querySelector('details.how'); if (det) det.open = !cb.checked;
  }));
  app.querySelectorAll('[data-path]').forEach((b) => b.addEventListener('click', () => { store.set('path:' + p.id, b.dataset.path); renderProject(p); }));
  app.querySelectorAll('[data-param]').forEach((inp) => inp.addEventListener('change', () => {
    const saved = store.get('params:' + p.id, {}); saved[inp.dataset.param] = inp.value;
    store.set('params:' + p.id, saved); renderProject(p);
  }));
  const reset = app.querySelector('[data-reset]');
  if (reset) reset.addEventListener('click', () => { store.set('params:' + p.id, {}); renderProject(p); });
  app.querySelector('[data-print-steps]').addEventListener('click', () => {
    app.querySelectorAll('details.how').forEach((x) => { x.open = true; });
    document.body.classList.add('printing-project'); window.print(); document.body.classList.remove('printing-project');
  });
}

/* ---------- techniques ---------- */
function techIndex() {
  return `<div class="tech-index">${TECH_GROUPS.map(([g, label]) => `<div class="tg"><h3>${esc(label)}</h3>${TECHNIQUES.filter((t) => t.g === g).map((t) =>
    `<a href="#tech-${t.id}">${esc(t.name)}</a>`).join('')}</div>`).join('')}</div>`;
}
function usedIn(id) {
  const out = [];
  for (const p of PROJECTS) {
    const paths = p.paths ? Object.keys(p.paths) : [null];
    for (const path of paths) {
      const steps = pick(p.phases, path).flatMap(([, s]) => s);
      const nums = steps.map((s, i) => (s.tech || []).includes(id) ? i + 1 : 0).filter(Boolean);
      if (nums.length) out.push({ p, path, nums });
    }
  }
  return out;
}
function renderTechniques() {
  document.title = 'Techniques · Reseamed';
  app.innerHTML = `<a class="back" href="#library">← Library</a>
    <div class="lib-head"><h1>Techniques</h1><p>Each one has a diagram, the steps, the usual mistake, and a tutorial and videos to watch.</p></div>${techIndex()}`;
}
function renderTech(t) {
  document.title = t.name + ' · Reseamed';
  const uses = usedIn(t.id).map(({ p, path, nums }) =>
    `<a href="#${p.id}" data-goto-path="${path || ''}" data-proj="${p.id}">${esc(p.name)}${path ? ` (${esc(p.paths[path])})` : ''}: step${nums.length > 1 ? 's' : ''} ${nums.join(', ')}</a>`).join('');
  const i = TECHNIQUES.indexOf(t), prev = TECHNIQUES[i - 1], next = TECHNIQUES[i + 1];
  app.innerHTML = `<a class="back" href="#techniques">← Techniques</a>
    <div class="p-head"><h1>${esc(t.name)}</h1><p class="sub">${esc(t.when)}</p></div>
    ${LEGEND}${figureHTML(t.id, {}, 'big')}
    <section class="block"><h2>How</h2><ol class="tech-steps">${t.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      <p class="mistake"><b>Usual mistake:</b> ${esc(t.mistake)}</p></section>
    <section class="block"><h2>Learn more</h2><div class="learn">
      ${t.links.map(([label, url]) => `<a class="btn ghost" href="${url}" target="_blank" rel="noopener">Read: ${esc(label)} ↗</a>`).join('')}
      <a class="btn" href="https://www.youtube.com/results?search_query=${encodeURIComponent(t.q)}" target="_blank" rel="noopener">Watch videos on YouTube ↗</a></div></section>
    ${uses ? `<section class="block"><h2>Used in</h2><div class="uses">${uses}</div></section>` : ''}
    <div class="tech-nav">${prev ? `<a href="#tech-${prev.id}">← ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a href="#tech-${next.id}">${esc(next.name)} →</a>` : ''}</div>`;
  app.querySelectorAll('[data-goto-path]').forEach((a) => a.addEventListener('click', () => { if (a.dataset.gotoPath) store.set('path:' + a.dataset.proj, a.dataset.gotoPath); }));
}

/* ---------- printable ---------- */
function buildPattern(id, st) {
  if (id === 'quiltBlock12') return PATTERNS.quiltBlock(12.5, 8, 'TEE BLOCK 12½″');
  if (id === 'quiltBlock6') return PATTERNS.quiltBlock(6.5, 4, 'POLO SQUARE 6½″');
  return PATTERNS[id](st);
}
function renderPrint(p, id) {
  const meta = p.patterns.find((x) => x.id === id);
  if (!meta) return renderProject(p);
  const pat = buildPattern(id, params(p)), t = tilePattern(pat);
  document.title = meta.name + ' pattern · Reseamed';
  document.body.classList.add('sheets-mode');
  app.innerHTML = `
    <a class="back" href="#${p.id}">← ${esc(p.name)}</a>
    <div class="print-bar"><h1>${esc(p.name)}: ${esc(meta.name)}</h1>
      <ol><li>Print with scale at <b>100%</b> or <b>Actual size</b> (not “Fit to page”).</li>
      <li>Measure the 2″ test square on page 1.</li>
      ${t.pages > 1 ? '<li>Tape pages together using the map on page 1.</li>' : ''}</ol>
      <button class="btn" onclick="window.print()">Print ${t.pages + 1} pages</button></div>
    <div class="sheets">${t.sheets.map((s) => `<div class="sheet">${s}</div>`).join('')}</div>`;
}

/* ---------- router ---------- */
function route() {
  document.body.classList.remove('sheets-mode');
  const h = location.hash.replace(/^#\/?/, '');
  const parts = h.startsWith('print-') ? ['print', ...h.slice(6).split('-')] : h.split('/').filter(Boolean);
  const find = (id) => PROJECTS.find((x) => x.id === id);
  if (h.startsWith('tech-') && techById(h.slice(5))) renderTech(techById(h.slice(5)));
  else if (h === 'techniques') renderTechniques();
  else if (parts[0] === 'print' && find(parts[1])) renderPrint(find(parts[1]), parts[2]);
  else if (find(parts[0])) renderProject(find(parts[0]));
  else renderLibrary();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
