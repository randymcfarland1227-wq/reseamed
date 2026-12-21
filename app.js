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
function doneKey(p) { return 'done2:' + p.id + (p.paths ? ':' + pathOf(p) : ''); }
function progress(p) {
  const n = allSteps(p).length, done = store.get(doneKey(p), []).filter((i) => i < n).length;
  return { n, done };
}

/* ---------- shared bits ---------- */
const stepText = (s, st) => (typeof s.do === 'function' ? s.do(st) : s.do).map((a) => (Array.isArray(a) ? a : [a, null]));
const lastStep = (p) => store.get('at:' + doneKey(p), 0);
const techChips = (ids) => (ids || []).map(techById).filter(Boolean)
  .map((t) => `<a href="#tech-${t.id}">${esc(t.name)}</a>`).join('');
function stitchBar(n, doneSet, at, id) {
  return `<div class="stitchbar" role="img" aria-label="${doneSet.size} of ${n} steps done">${Array.from({ length: n }, (_, i) =>
    `<a href="#${id}/${i + 1}" class="${doneSet.has(i) ? 'd' : ''}${i === at ? ' at' : ''}" title="Step ${i + 1}"></a>`).join('')}</div>`;
}

/* ---------- library ---------- */
function renderLibrary() {
  document.title = 'Reseamed';
  const rows = PROJECTS.map((p) => {
    const { n, done } = progress(p);
    const fields = Object.entries(p.fields).map(([k, v]) => `<span>${esc(k)}: <b>${esc(v)}</b></span>`).join('');
    return `<a class="entry" href="#${p.id}">
      <div class="icon">${ICONS[p.icon]}</div>
      <div><h2>${esc(p.name)}</h2><div class="sub">${esc(p.sub)}</div><div class="fields">${fields}</div></div>
      <div class="prog">${done ? `${done} of ${n} steps done` : `${n} steps`}<div class="bar"><i style="width:${(done / n) * 100}%"></i></div></div>
    </a>`;
  }).join('');
  app.innerHTML = `
    <div class="hero"><h1>Pick a project.</h1>
      <p>Each one walks you through the steps in the order you actually do them: gather, print, cut, set up the machine, then sew. One step at a time, with a picture for each move and why it matters.</p></div>
    <div class="lib">${rows}</div>
    <div class="lib-extra"><div class="starter">
      <h2>New to sewing? Start here.</h2>
      <p>Twenty minutes on scraps before your first project makes everything after it easier.</p>
      <ol>
        <li><a href="#tech-machine-setup">Set up and test the machine</a> <span>Thread it, wind a bobbin, check the stitches.</span></li>
        <li><a href="#tech-straight-seam">Sew a straight seam</a> <span>The one skill every step uses.</span></li>
        <li><a href="#tech-pressing">Iron a seam</a> <span>Why it matters as much as the sewing.</span></li>
        <li><a href="#words">Sewing words</a> <span>Every term on this site, in plain English. In the steps, tap any underlined word.</span></li>
      </ol>
    </div>
    <div class="rules"><h2>Six habits that make it look finished</h2>
      <ol>${HOUSE_RULES.map(([a, b]) => `<li><b>${esc(a)}</b> <span>${esc(b)}</span></li>`).join('')}</ol></div></div>
    <div class="lib-tech"><h2>All techniques</h2><p class="note">Each one has pictures, the steps, the usual mistake, and a tutorial and videos.</p>${techIndex()}</div>`;
}

/* ---------- shared blocks: sizes, patterns, cut list, machine settings ---------- */
function sizeInputs(p, st) {
  if (!p.params) return '';
  return `<div class="inputs">${Object.entries(p.params).map(([k, v]) =>
    `<label>${esc(v.label)}${p.id === 'tote' ? ' (in)' : ''}<input type="number" step="${p.id === 'tote' ? 0.5 : 1}" min="1" data-param="${k}" value="${st[k]}"></label>`).join('')}
    <button class="reset" data-reset>Reset</button></div><p class="note">${esc(p.paramsNote)}</p>`;
}
function patternCards(p, st) {
  const path = pathOf(p);
  return `<div class="pats">${p.patterns.filter((x) => !x.only || x.only === path).map((x) => {
    const pat = buildPattern(x.id, st), pages = tilePattern(pat).pages + 1;
    return `<div class="pat"><h3>${esc(x.name)}</h3><p>${esc(x.desc)} ${pages} page${pages > 1 ? 's' : ''}.</p>
      <a class="btn" href="#print-${p.id}-${x.id}">Open and print</a></div>`;
  }).join('')}</div>`;
}
function cutTable(p, st) {
  const rows = pick(p.cut, pathOf(p))(st).map((r) =>
    `<tr><td><b>${esc(r[0])}</b><small>${esc(r[1])}</small></td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td></tr>`).join('');
  return `<div class="table-wrap"><table class="cut"><thead><tr><th>Piece</th><th>How many</th><th>Size</th><th>Note</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function settingsGrid(p) {
  return `<div class="settings">${pick(p.settings, pathOf(p)).map(([k, v, why]) =>
    `<div class="set"><small>${esc(k)}</small><b>${esc(v)}</b><span>${linkTerms(esc(why), new Set())}</span></div>`).join('')}</div>`;
}
function wireParams(p, rerender) {
  app.querySelectorAll('[data-param]').forEach((inp) => inp.addEventListener('change', () => {
    const saved = store.get('params:' + p.id, {}); saved[inp.dataset.param] = inp.value;
    store.set('params:' + p.id, saved); rerender();
  }));
  const reset = app.querySelector('[data-reset]');
  if (reset) reset.addEventListener('click', () => { store.set('params:' + p.id, {}); rerender(); });
}

/* ---------- project overview: what you need + the steps in order ---------- */
function renderProject(p) {
  document.title = p.name + ' · Reseamed';
  const path = pathOf(p);
  const doneSet = new Set(store.get(doneKey(p), []));
  const steps = allSteps(p), n = steps.length;
  const at = Math.min(lastStep(p), n - 1);
  const glance = Object.entries(p.fields).map(([k, v]) => `<div><small>${esc(k)}</small>${esc(v)}</div>`).join('');

  const switcher = p.paths ? `<div class="path-switch">${Object.entries(p.paths).map(([k, v]) =>
    `<button data-path="${k}" class="${k === path ? 'on' : ''}">${esc(v)}</button>`).join('')}</div>
    <p class="path-note">${esc(pick(p.pathNote, path))}</p>` : '';

  let i = 0;
  const list = pick(p.phases, path).map(([title, ss]) => `<div class="phase">${esc(title)}</div><ol class="step-list">${ss.map((s) => {
    const idx = i++, done = doneSet.has(idx);
    return `<li class="${done ? 'done' : ''}"><a href="#${p.id}/${idx + 1}"><span class="num">${done ? '✓' : idx + 1}</span><span>${esc(s.t)}</span><span class="go">›</span></a></li>`;
  }).join('')}</ol>`).join('');

  const started = doneSet.size > 0 || at > 0;
  const cta = doneSet.size === n
    ? `<a class="btn big" href="#${p.id}/1">All done. Look back through the steps</a>`
    : `<a class="btn big" href="#${p.id}/${started ? at + 1 : 1}">${started ? `Pick up at step ${at + 1}` : 'Start step 1'} →</a>`;

  app.innerHTML = `
    <a class="back" href="#library">← All projects</a>
    <div class="p-head"><div class="icon">${ICONS[p.icon]}</div><div><h1>${esc(p.name)}</h1><p class="sub">${esc(p.sub)}</p></div></div>
    ${switcher}
    <div class="glance">${glance}</div>
    <div class="go-card">${stitchBar(n, doneSet, -1, p.id)}<div class="go-row"><span>${doneSet.size ? `${doneSet.size} of ${n} steps done` : `${n} steps, in the order you do them: print, cut, set up the machine, sew`}</span>${cta}</div></div>
    <div class="ov">
      <div class="ov-side">
        <section class="block"><h2><span class="sn">1</span>Gather these first</h2>
          <p class="note" style="margin:-4px 0 12px">Everything else, from printing to machine settings, comes up as a step, right when you need it.</p>
          <ul class="need">${pick(p.need, path).map(([a, b]) => `<li><b>${esc(a)}</b>${b ? `<span>${esc(b)}</span>` : ''}</li>`).join('')}</ul>
          <div class="callout" style="margin-top:14px">New to the machine? Practice <a href="#tech-machine-setup">setting it up</a> and <a href="#tech-straight-seam">sewing a straight seam</a> on scraps first. Underlined words like <button type="button" class="term" data-term="rst">right sides together</button> explain themselves when you tap them.</div>
        </section>
        <section class="block"><h2><span class="sn">2</span>What makes it look finished</h2>
          <ul class="finished">${pick(p.finished, path).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
        ${p.overviewFig ? `<section class="block"><h2><span class="sn">★</span>All pieces at a glance</h2>${figureHTML(p.overviewFig, params(p))}</section>` : ''}
      </div>
      <section class="block ov-main"><h2><span class="sn">3</span>The steps, in order</h2>
        ${list}
        <a class="btn ghost" href="#${p.id}/all">See every step on one page (to print)</a>
      </section>
    </div>`;

  app.querySelectorAll('[data-path]').forEach((b) => b.addEventListener('click', () => { store.set('path:' + p.id, b.dataset.path); renderProject(p); }));
}

/* ---------- one step ---------- */
function stepHTML(p, s, idx, n, st, phase) {
  const used = new Set();
  const T = (txt) => linkTerms(esc(txt), used);
  const acts = stepText(s, st);
  const hasFig = acts.some(([, f]) => f);
  const chips = techChips(s.tech);
  const extra = s.kind === 'print'
    ? `${p.params && p.editable !== false ? `<h3 class="xh">Your sizes</h3>${sizeInputs(p, st)}` : ''}<h3 class="xh">Patterns to print</h3>${patternCards(p, st)}`
    : s.kind === 'machine' ? `<h3 class="xh">Settings for this project</h3>${settingsGrid(p)}` : '';
  return `<article class="step${s.kind ? ' k-' + s.kind : ''}">
    <div class="step-top"><span class="phase-tag">${esc(phase)}</span><span class="count">Step ${idx + 1} of ${n}</span></div>
    <h1>${esc(s.t)}</h1>
    <div class="step-intro">
      <div class="whybox"><b>Why this matters</b><p>${T(s.why)}</p></div>
      ${s.need ? `<div class="needbox"><b>Have ready</b><ul>${s.need.map((x) => `<li>${T(x)}</li>`).join('')}</ul></div>` : ''}
    </div>
    ${extra}
    ${s.overviewFig ? `<h3 class="xh">How the pieces fit together</h3>${figureHTML(s.overviewFig, st)}` : ''}
    ${s.cutList ? `<h3 class="xh">Cut list</h3>${cutTable(p, st)}` : ''}
    ${extra || s.cutList ? '<h3 class="xh">Do this</h3>' : ''}
    ${hasFig ? `<div class="key">${LEGEND}</div>` : ''}
    <ol class="actions">${acts.map(([txt, fig], k) => `<li class="${fig ? 'has-fig' : ''}">
      <span class="an">${k + 1}</span><p>${T(txt)}</p>${fig ? figureHTML(fig, st, 'act') : ''}</li>`).join('')}</ol>
    ${s.tip ? `<div class="tipbox"><b>For a finished look</b><p>${T(s.tip)}</p></div>` : ''}
    ${chips ? `<div class="chips"><span>Want to see it done first?</span>${chips}</div>` : ''}
  </article>`;
}
function phaseOf(p, idx) {
  let i = 0;
  for (const [title, ss] of pick(p.phases, pathOf(p))) { if (idx < i + ss.length) return title; i += ss.length; }
  return '';
}
function renderStep(p, num) {
  const st = params(p), steps = allSteps(p), n = steps.length;
  const idx = Math.max(0, Math.min(n - 1, num - 1)), s = steps[idx];
  store.set('at:' + doneKey(p), idx);
  store.set('from', '#' + p.id + '/' + (idx + 1));
  const doneSet = new Set(store.get(doneKey(p), []));
  document.title = `Step ${idx + 1}: ${s.t} · ${p.name}`;
  const last = idx === n - 1, done = doneSet.has(idx);
  app.innerHTML = `
    <div class="step-nav-top"><a class="back" href="#${p.id}">← ${esc(p.name)}${p.paths ? ` (${esc(p.paths[pathOf(p)])})` : ''}</a></div>
    ${stitchBar(n, doneSet, idx, p.id)}
    ${stepHTML(p, s, idx, n, st, phaseOf(p, idx))}
    <div class="step-nav">
      ${idx > 0 ? `<a class="btn ghost" href="#${p.id}/${idx}">← Back</a>` : '<span></span>'}
      <button class="btn big" data-next>${last ? (done ? 'Back to the overview' : 'Done. Finish the project') : (done ? 'Next step →' : 'Done, next step →')}</button>
    </div>
    ${done ? `<p class="note center"><button class="linkish" data-undo>Mark this step not done</button></p>` : ''}`;
  wireParams(p, () => renderStep(p, num));
  app.querySelector('[data-next]').addEventListener('click', () => {
    doneSet.add(idx); store.set(doneKey(p), [...doneSet]);
    location.hash = last ? '#' + p.id : `#${p.id}/${idx + 2}`;
  });
  const undo = app.querySelector('[data-undo]');
  if (undo) undo.addEventListener('click', () => { doneSet.delete(idx); store.set(doneKey(p), [...doneSet]); renderStep(p, num); });
}
function renderAllSteps(p) {
  const st = params(p), steps = allSteps(p), n = steps.length;
  document.title = 'All steps · ' + p.name;
  app.innerHTML = `<a class="back" href="#${p.id}">← ${esc(p.name)}</a>
    <div class="all-head"><h1>${esc(p.name)}: every step</h1><button class="btn" onclick="window.print()">Print</button></div>
    ${steps.map((s, i) => stepHTML(p, s, i, n, st, phaseOf(p, i))).join('')}`;
  wireParams(p, () => renderAllSteps(p));
}

/* ---------- sewing words ---------- */
function renderWords() {
  document.title = 'Sewing words · Reseamed';
  const list = [...GLOSSARY].sort((a, b) => a.name.localeCompare(b.name));
  app.innerHTML = `<a class="back" href="#library">← All projects</a>
    <div class="hero"><h1>Sewing words</h1><p>Every term the steps use, in plain English. In a step, tap any underlined word to see it here.</p></div>
    <div class="words">${list.map((g) => `<div class="word" id="w-${g.id}"><h3>${esc(g.name)}</h3><p>${esc(g.def)}</p>${g.fig ? figureHTML(g.fig, {}, 'gloss') : ''}</div>`).join('')}</div>`;
}
const pop = document.createElement('div');
pop.className = 'pop'; pop.hidden = true;
document.body.appendChild(pop);
function showTerm(id) {
  const g = termById(id); if (!g) return;
  pop.innerHTML = `<div class="pop-card" role="dialog" aria-label="${esc(g.name)}"><button class="x" aria-label="Close">×</button>
    <h3>${esc(g.name)}</h3><p>${esc(g.def)}</p>${g.fig ? figureHTML(g.fig, {}, 'gloss') : ''}<a href="#words">All sewing words →</a></div>`;
  pop.hidden = false;
}
document.addEventListener('click', (e) => {
  const t = e.target.closest('.term');
  if (t) { e.preventDefault(); showTerm(t.dataset.term); return; }
  if (!pop.hidden && (e.target === pop || e.target.closest('.x') || e.target.closest('.pop a'))) pop.hidden = true;
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') pop.hidden = true; });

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
    `<a href="#${p.id}/${nums[0]}" data-goto-path="${path || ''}" data-proj="${p.id}">${esc(p.name)}${path ? ` (${esc(p.paths[path])})` : ''}: step${nums.length > 1 ? 's' : ''} ${nums.join(', ')}</a>`).join('');
  const i = TECHNIQUES.indexOf(t), prev = TECHNIQUES[i - 1], next = TECHNIQUES[i + 1];
  app.innerHTML = `<a class="back" href="#techniques">← Techniques</a>
    <div class="lib-head"><h1>${esc(t.name)}</h1><p>${esc(t.when)}</p></div>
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
    <a class="back" href="${esc(String(store.get('from', '')).startsWith('#' + p.id + '/') ? store.get('from') : '#' + p.id)}">← Back</a>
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
  pop.hidden = true;
  const h = location.hash.replace(/^#\/?/, '');
  const parts = h.startsWith('print-') ? ['print', ...h.slice(6).split('-')] : h.split('/').filter(Boolean);
  const find = (id) => PROJECTS.find((x) => x.id === id);
  if (h.startsWith('tech-') && techById(h.slice(5))) renderTech(techById(h.slice(5)));
  else if (h === 'techniques') renderTechniques();
  else if (h === 'words') renderWords();
  else if (parts[0] === 'print' && find(parts[1])) renderPrint(find(parts[1]), parts[2]);
  else if (find(parts[0]) && parts[1] === 'all') renderAllSteps(find(parts[0]));
  else if (find(parts[0]) && +parts[1] > 0) renderStep(find(parts[0]), +parts[1]);
  else if (find(parts[0])) renderProject(find(parts[0]));
  else renderLibrary();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
