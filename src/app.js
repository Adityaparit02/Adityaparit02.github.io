(() => {
'use strict';
const { GH, cats, projects, layers, around, aliases } = window.SITE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const hasGsap = !!(window.gsap && window.ScrollTrigger);
const motion = !reduce && hasGsap;
if (!motion) root.classList.remove('motion');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cl = v => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const byId = Object.fromEntries(projects.map(p => [p.id, p]));
const NS = 'http://www.w3.org/2000/svg';

/* ------------------------------------------------------------------ skills index */
const skills = new Map(); // label -> {label, full, layer}
const norm = s => s.toLowerCase();
const lookup = new Map();
const addSkill = (raw, layer) => {
  const [label, full] = raw.split('|');
  if (skills.has(label)) return;
  skills.set(label, { label, full: full || label, layer, projects: [] });
  lookup.set(norm(label), label); lookup.set(norm(full || label), label);
};
layers.forEach(L => L.groups.forEach(([, list]) => list.forEach(s => addSkill(s, L.id))));
around.forEach(([, list]) => list.forEach(s => addSkill(s, 'around')));
const resolve = item => (item in aliases ? aliases[item] : (lookup.has(norm(item)) ? [lookup.get(norm(item))] : []));
projects.forEach(p => {
  p.skills = [...new Set([...p.stack, ...(p.also || [])].flatMap(resolve))];
  p.skills.forEach(s => skills.get(s).projects.push(p.id));
});

/* ------------------------------------------------------------------ small renderers */
const stackLine = p => p.stack.join(', ');
const repoLine = p => p.live ? '<span class="badge dark"><i></i>Live in production</span>' : '';
const openAttrs = p => `data-open="${p.id}" data-cursor="open" aria-haspopup="dialog"`;

// marquee
const M1 = ['Python', 'Java', 'Spring Boot', 'Flask', 'TensorFlow', 'Keras', 'OpenCV', 'Llama 3', 'FAISS', 'AWS EC2', 'PostgreSQL', 'GitHub Actions'];
const M2 = ['C', 'C++', 'Node.js', 'MongoDB', 'Nginx', 'Streamlit', 'Ollama', 'Scikit-learn', 'Pandas', 'Solidity', 'Linux', 'Kotlin'];
const fill = (id, arr) => { $(id).innerHTML = arr.concat(arr).map(t => `<span>${t}</span>`).join(''); };
fill('#m1', M1); fill('#m2', M2);

// portal stack
$('#portalStack').innerHTML = byId['agri-portal'].stack.map(s => `<li class="chip static">${esc(s)}</li>`).join('');

// RAG pipeline (steps and wording from the résumé's Document Q&A project)
const icons = {
  pdf: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 13h6M10 17h4"/>',
  chunk: '<rect x="4" y="4" width="16" height="4" rx="1"/><rect x="4" y="10" width="16" height="4" rx="1"/><rect x="4" y="16" width="16" height="4" rx="1"/>',
  embed: '<circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="9" r="1.6"/><circle cx="18" cy="5" r="1.6"/><circle cx="7" cy="15" r="1.6"/><circle cx="14" cy="17" r="1.6"/><circle cx="19" cy="13" r="1.6"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
  gen: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  answer: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>'
};
const RAG = [
  ['pdf', 'PDF', 'Upload a document', 'A PDF is uploaded.'],
  ['chunk', 'Chunk', 'PyPDF2 extracts the text', 'PyPDF2 extracts the text, and it is split into chunks.'],
  ['embed', 'Embed', 'Sentence Transformers', 'Sentence Transformers turn every chunk into an embedding.'],
  ['search', 'Search', 'FAISS vector search', 'FAISS finds the chunks closest to the question.'],
  ['gen', 'Generate', 'Llama 3 via Ollama', 'Llama 3, running locally in Ollama, writes an answer from those chunks.'],
  ['answer', 'Answer', 'Grounded in your file', 'The answer comes back in Streamlit, grounded in the document.']
];
$('#pipe').innerHTML = RAG.map(([ic, b, s]) => `<li><div class="node" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[ic]}</svg></div><b>${b}</b><span>${s}</span></li>`).join('');

// GenAI tilt cards
const short = {
  dronacharya: 'Reads every program from my training batches and uses a local LLM to write a fresh problem statement and list the concepts each one covers.',
  'doc-qa': 'Ask questions about any PDF and get answers drawn from its own text, through retrieval-augmented generation.',
  smarthire: 'A mock interview agent that asks technical questions, scores the answers and writes a detailed feedback report.',
  'gene-chain-vault': 'People control who sees their genomic data. Researchers request access; every grant and revoke is recorded on-chain.',
  'agri-advisory': 'Crop and farming recommendations by location and crop type, shaped with local farmers and teachers.',
  'waste-reporting': 'Citizens report illegal dumping in Kolhapur with photos and GPS; municipal authorities are alerted.',
  'mental-health': 'A 30-question self-check for students and staff, with automatic scoring and personalised guidance.',
  emotion: 'Labels five expressions on live webcam video, with OpenCV face detection and a CNN.',
  'image-classification': 'Recognises objects from a webcam feed with a CNN trained with augmentation.',
  'stock-lstm': 'An LSTM trained on Reliance Industries price history, checked with RMSE and MAE.',
  'crack-detection': 'A binary CNN classifier that flags cracks in industrial surface images.',
  'text-sentiment': 'An LSTM that labels reviews and posts positive, negative or neutral.',
  'marvellous-portal': 'Spring Boot and MongoDB portal: batches, students, seat-limited enrolment and a live dashboard.',
  'file-packer': 'Packs and unpacks files with encryption and preserved metadata, behind a Swing UI.',
  'chat-messenger': 'Real-time client-server chat over TCP with timestamped logs.',
  'study-tracker': 'A console study-activity tracker with CSV export.',
  'ftp-server': 'Serves many clients at once with TCP sockets and POSIX threads.',
  cvfs: 'Linux-like file operations through a custom shell, on an inode structure.',
  'kernel-utils': 'Process and resource monitors that read the /proc file system.',
  'memory-inspector': 'Maps and visualises the virtual memory segments of running processes.',
  'ds-library': 'Generic linked lists, stack and queue in one C++ template library.'
};
const tcard = p => `<button type="button" class="tcard" ${openAttrs(p)}><span class="kind">${esc(p.kind)}</span><h3>${esc(p.title)}</h3><p>${esc(short[p.id] || p.points[0])}</p><span class="tagline">${esc(stackLine(p))}</span></button>`;
$('#trio').innerHTML = projects.filter(p => p.cat === 'genai').map(tcard).join('');

// jump nav
const catOrder = [['web', '#web'], ['genai', '#ai'], ['deep', '#deep'], ['automation', '#automation'], ['ml', '#ml'], ['systems', '#systems']];
$('#jump').innerHTML = catOrder.map(([c, h]) => `<a href="${h}">${cats[c]} <span>${projects.filter(p => p.cat === c).length}</span></a>`).join('');

// deep learning tiles
$('#dlGrid').innerHTML = projects.filter(p => p.cat === 'deep').map((p, i) =>
  `<button type="button" class="dtile${i < 2 ? ' wide' : ''}" ${openAttrs(p)}><div class="viz" data-demo="${p.demo}" aria-hidden="true"></div><div class="txt"><span class="kind">${esc(p.kind)}</span><h3>${esc(p.title)}</h3><p>${esc(short[p.id])}</p></div></button>`).join('');

// automation panels
$('#autoRail').innerHTML = projects.filter(p => p.cat === 'automation').map(p =>
  `<button type="button" class="apanel" ${openAttrs(p)}><span class="kind">${esc(p.kind)}</span><h3>${esc(p.title)}</h3><div class="term" aria-hidden="true">${p.log.map((l, i) => `<div${i === p.log.length - 1 ? ' class="ok"' : ''}>${esc(l)}</div>`).join('')}</div><span class="tagline">${esc(stackLine(p))}</span></button>`).join('')
  + '<div class="auto-end"><p>Each one runs on its own, on a schedule.</p><p class="caption">Logs are illustrations of each script\'s steps.</p></div>';

// full-stack bento (lead project is above, so the other four)
const bentoArt = {
  'gene-chain-vault': () => { let s = ''; for (let i = 0; i <= 24; i++) { const x = 20 + i * 15, a = Math.sin(i / 3) * 34, y1 = 80 + a, y2 = 80 - a; s += `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#d2d2d7" stroke-width="2"/><circle cx="${x}" cy="${y1}" r="4" fill="#0071e3"/><circle cx="${x}" cy="${y2}" r="4" fill="#1d1d1f"/>`; } return s; },
  'agri-advisory': () => { let s = ''; for (let i = 0; i < 7; i++) s += `<path d="M${10 + i * 6} ${150 - i * 2} Q 200 ${90 + i * 9} ${390 - i * 6} ${150 - i * 2}" fill="none" stroke="${i % 2 ? '#d2d2d7' : '#a8d5b0'}" stroke-width="3"/>`; return s + '<path d="M200 22c-15 0-26 11-26 25 0 19 26 43 26 43s26-24 26-43c0-14-11-25-26-25z" fill="#0071e3"/><circle cx="200" cy="47" r="9" fill="#fff"/>'; },
  'waste-reporting': () => '<rect x="120" y="40" width="160" height="104" rx="16" fill="#1d1d1f"/><circle cx="200" cy="92" r="30" fill="none" stroke="#fff" stroke-width="5"/><circle cx="200" cy="92" r="13" fill="#0071e3"/><rect x="146" y="30" width="34" height="14" rx="5" fill="#1d1d1f"/><circle cx="300" cy="44" r="10" fill="#0071e3"><animate attributeName="r" values="8;22;8" dur="2.4s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0;.9" dur="2.4s" repeatCount="indefinite"/></circle><circle cx="300" cy="44" r="7" fill="#0071e3"/>',
  'mental-health': () => { let s = ''; for (let i = 0; i < 30; i++) { const x = 70 + (i % 10) * 28, y = 50 + Math.floor(i / 10) * 30; s += `<circle cx="${x}" cy="${y}" r="9" fill="${i < 21 ? '#0071e3' : '#e3e3e6'}" opacity="${i < 21 ? .35 + (i / 30) : 1}"/>`; } return s; }
};
$('#bento').innerHTML = projects.filter(p => p.cat === 'web' && !p.live).map((p, i) =>
  `<button type="button" class="btile${i === 0 ? ' open' : ''}" ${openAttrs(p)}><div class="art" aria-hidden="true"><svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice">${bentoArt[p.id]()}</svg></div>${p.lead ? `<span class="lead">${p.lead}</span>` : ''}<span class="kind">${esc(p.kind)}</span><h3>${esc(p.title)}</h3><p>${esc(short[p.id])}</p></button>`).join('');

// ML glyphs (deterministic)
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const glyph = type => {
  seed = 11 + type.length * 97; const W = 160, H = 100; let s = '';
  const pt = (x, y, c = '', r = 3) => `<circle class="pt ${c}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`;
  const cloud = (cx, cy, n, sp, c) => { let o = ''; for (let i = 0; i < n; i++) o += pt(cx + (rnd() - .5) * sp, cy + (rnd() - .5) * sp * .8, c); return o; };
  const ln = (d, len = 220) => `<path class="ln" style="--len:${len}" d="${d}"/>`;
  switch (type) {
    case 'forest': for (let t = 0; t < 3; t++) { const x = 32 + t * 48; s += `<path class="ln2" d="M${x} 24 L${x - 14} 50 M${x} 24 L${x + 14} 50 M${x - 14} 50 L${x - 22} 76 M${x - 14} 50 L${x - 6} 76 M${x + 14} 50 L${x + 22} 76"/>` + pt(x, 24, 'a', 4) + pt(x - 14, 50, '', 3.5) + pt(x + 14, 50, '', 3.5) + [x - 22, x - 6, x + 22].map((v, j) => pt(v, 76, j === t ? 'a' : 'b', 3.5)).join(''); } break;
    case 'svm': s += cloud(46, 34, 9, 40, 'a') + cloud(112, 68, 9, 40, 'b') + '<path class="ln2" d="M30 96 L140 6"/><path class="ln2" d="M10 84 L120 -6"/>' + ln('M20 90 L130 0', 150); break;
    case 'sigmoid': for (let i = 0; i < 9; i++) s += pt(14 + i * 8, 80 + (rnd() - .5) * 6, 'b'); for (let i = 0; i < 9; i++) s += pt(82 + i * 8, 20 + (rnd() - .5) * 6, 'a'); s += ln('M10 82 C 70 82, 80 18, 150 18', 170); break;
    case 'tree': s += '<path class="ln2" d="M80 18 L44 50 M80 18 L116 50 M44 50 L26 82 M44 50 L62 82 M116 50 L98 82 M116 50 L134 82"/>' + pt(80, 18, 'a', 5) + pt(44, 50, '', 4.5) + pt(116, 50, '', 4.5) + pt(26, 82, 'a', 4) + pt(62, 82, 'b', 4) + pt(98, 82, 'b', 4) + pt(134, 82, 'a', 4) + ln('M80 18 L44 50 L26 82', 70); break;
    case 'line': for (let i = 0; i < 18; i++) { const x = 12 + i * 8; s += pt(x, 86 - x * .48 + (rnd() - .5) * 18); } s += ln('M8 88 L152 16', 170); break;
    case 'split': for (let i = 0; i < 22; i++) { const x = 10 + rnd() * 140; s += pt(x, 10 + rnd() * 80, x < 84 ? 'b' : 'a'); } s += '<path class="ln" style="--len:90" d="M84 4 L84 96"/>'; break;
    case 'kmeans': s += cloud(38, 32, 8, 34, 'a') + cloud(118, 30, 8, 34, 'b') + cloud(80, 74, 8, 34, 'c') + '<path class="ln2" d="M38 32 L118 30 L80 74 Z"/>'; break;
    case 'matrix': for (let r = 0; r < 5; r++) for (let c = 0; c < 9; c++) { const on = rnd() > .62; s += `<rect class="${on ? 'bar' : 'bx'}" style="transform-origin:center" x="${14 + c * 15}" y="${12 + r * 16}" width="11" height="11" rx="3"/>`; } break;
    case 'ensemble': for (let k = 0; k < 3; k++) { let d = `M10 ${70 - k * 6}`; for (let i = 1; i <= 7; i++) d += ` L${10 + i * 20} ${70 - k * 6 - i * 6 + (rnd() - .5) * 22}`; s += `<path class="ln2" d="${d}"/>`; } s += ln('M10 64 L30 58 L50 52 L70 46 L90 40 L110 34 L130 28 L150 22', 160); break;
    case 'knn': s += cloud(80, 50, 26, 120, '') + '<circle cx="80" cy="50" r="24" fill="none" stroke="#2997ff" stroke-dasharray="3 4"/>' + pt(80, 50, 'a', 4.5) + pt(70, 40, 'b') + pt(94, 56, 'b') + pt(74, 64, 'b'); break;
    case 'scatter': for (let i = 0; i < 24; i++) { const x = 10 + rnd() * 140; s += pt(x, 90 - x * .5 - rnd() * 20, i % 4 ? '' : 'a'); } s += ln('M10 84 L150 20', 160); break;
    case 'pipeline': ['', '', '', '', ''].forEach((_, i) => { s += `<rect class="bx" x="${8 + i * 30}" y="38" width="24" height="24" rx="6"/>`; }); s += ln('M20 50 L140 50', 130) + pt(140, 50, 'a', 4); break;
    case 'bars': [30, 52, 40, 70, 58, 84, 46].forEach((h, i) => { s += `<rect class="bar" x="${16 + i * 19}" y="${92 - h}" width="13" height="${h}" rx="3"/>`; }); break;
  }
  return `<svg class="glyph" viewBox="0 0 ${W} ${H}" aria-hidden="true">${s}</svg>`;
};
$('#mlGrid').innerHTML = projects.filter(p => p.cat === 'ml').map(p =>
  `<button type="button" class="mtile" ${openAttrs(p)}>${glyph(p.glyph)}<h3>${esc(p.title)}</h3><span>${esc(p.stack.slice(6).join(', '))}</span></button>`).join('');

// systems columns
const sysCol = (lang, note) => {
  const list = projects.filter(p => p.cat === 'systems' && p.lang === lang);
  return `<div class="sys-col"><h3><b>${lang}</b>${note}</h3><div class="stackc">${list.map(tcard).join('')}</div></div>`;
};
$('#sysCols').innerHTML = sysCol('C', 'Kernel, files, memory, network') + sysCol('C++', 'Templates') + sysCol('Java', 'Spring Boot, Swing, sockets');

// skills stack
const chip = raw => { const [label, full] = raw.split('|'); return `<li><button type="button" class="chip" data-skill="${esc(label)}" aria-pressed="false"${full ? ` title="${esc(full)}"` : ''}>${esc(label)}${full && full !== label ? `<span class="sr"> (${esc(full)})</span>` : ''}</button></li>`; };
const seen = new Set();
const groupHtml = ([name, list]) => { const own = list.filter(s => { const l = s.split('|')[0]; if (seen.has(l)) return false; seen.add(l); return true; }); return own.length ? `<div class="group"><h4>${esc(name)}</h4><ul class="chips">${own.map(chip).join('')}</ul></div>` : ''; };
$('#climb').insertAdjacentHTML('beforeend', layers.map(L => {
  const groups = L.groups.map(groupHtml).join('');
  const n = L.groups.reduce((a, [, l]) => a + l.length, 0);
  return `<div class="layer" data-layer="${L.id}"><div class="layer-h"><h3>${esc(L.name)}</h3><span>${n} skills</span></div>${groups}</div>`;
}).join(''));
$('#around').innerHTML = '<h3>Around every layer</h3><p>Tools, testing and the way I work with a team.</p>' + around.map(groupHtml).join('');
$('#plist').innerHTML = ['web', 'genai', 'automation', 'deep', 'ml', 'systems'].map(c =>
  `<h4>${cats[c]}</h4><ul>${projects.filter(p => p.cat === c).map(p => `<li><button type="button" class="pl" data-pid="${p.id}" aria-pressed="false">${esc(p.title)}</button><button type="button" class="open" ${openAttrs(p)} aria-label="Open ${esc(p.title)}">Open</button></li>`).join('')}</ul>`).join('');

// timeline, leadership, certifications (all from the résumé)
const T = [
  ['2020', 'Head Boy, Shantiniketan School', 'Finished SSC (CBSE) with 85.40% while serving as Head Boy (General Secretary). Also rose to Corporal in the NCC Junior Division.'],
  ['2022', 'Higher secondary, Pune', 'Completed HSC (CBSE) at Glory English Medium School.'],
  ['2026', "B.Tech, KIT's College of Engineering", 'Computer Science and Engineering with Honours in AI & ML and a Cyber Security specialisation. CGPA 8.14.'],
  ['Training', 'Marvellous Infosystems', 'Java full stack and system programming (9 projects), then Python, data science, deep learning and generative AI (20+ projects).'],
  ['Teaching', 'Guest lecturer, Aptech Solutions', 'June 2025 to June 2026: 40+ hours of lectures in C, Java, Python and generative AI, plus soft skills, at colleges in and around Kolhapur.'],
  ['Live', 'First production deployment', 'Shipped the bilingual citizen service portal for the District Superintendent Agriculture Office, Kolhapur, on AWS EC2.'],
  ['Next', 'Your team', 'Looking for a Software Developer, Python, Full Stack, Backend or AI/ML Engineer role.']
];
$('#tl').innerHTML = T.map(([y, h, p]) => `<li>${/^\d/.test(y) ? `<time>${y}</time>` : `<span class="when">${y}</span>`}<div><h3>${h}</h3><p>${p}</p></div></li>`).join('');
const L = [['Team Lead', 'Agricultural Advisory System, 5-member team'], ['Head Boy (General Secretary)', 'Shantiniketan School, 2020'], ['Corporal', 'NCC Junior Division'], ['Group Commander', 'Camp organised by the Maharashtra Ex-Servicemen Corporation']];
$('#lead').innerHTML = L.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('');
const C = ['Machine Learning with Python, Great Learning', 'Android Developer, AICTE and Google', 'Zero Trust Cloud Security, AICTE and Zscaler', 'Intelligent Automation, AICTE and Blue Prism', 'PostgreSQL, Spoken Tutorial, IIT Bombay', 'HTML and C Programming, Spoken Tutorial, IIT Bombay', 'Blender, IIT Bombay', 'Advanced Excel, iraedu.tech'];
$('#certs').innerHTML = C.map(c => `<li>${c}</li>`).join('');

/* ------------------------------------------------------------------ skill ↔ project linking */
const grid = $('#skillsGrid'), hint = $('#lpHint'), lpTitle = $('#lpTitle');
const chipsBy = label => $$(`#skills .chip[data-skill="${CSS.escape(label)}"]`);
let locked = null; // {type, key}
function paint(sel) {
  $$('#skills .chip.hit, #plist .pl.hit').forEach(e => e.classList.remove('hit'));
  $$('#skills [aria-pressed=true]').forEach(e => e.setAttribute('aria-pressed', 'false'));
  $$('#plist li.sel').forEach(e => e.classList.remove('sel'));
  grid.classList.toggle('has-sel', !!sel);
  if (!sel) { lpTitle.textContent = 'Projects'; hint.textContent = 'Select a skill to light up the projects that use it.'; return; }
  if (sel.type === 'skill') {
    const s = skills.get(sel.key);
    chipsBy(sel.key).forEach(c => { c.classList.add('hit'); if (sel === locked) c.setAttribute('aria-pressed', 'true'); });
    s.projects.forEach(id => $(`#plist .pl[data-pid="${id}"]`).classList.add('hit'));
    lpTitle.textContent = s.label;
    const n = s.projects.length;
    hint.textContent = n ? `Used in ${n} project${n > 1 ? 's' : ''}.` : `On my résumé, but not in the tech stack of a project listed here.`;
  } else {
    const p = byId[sel.key];
    const btn = $(`#plist .pl[data-pid="${p.id}"]`);
    btn.classList.add('hit'); btn.parentElement.classList.add('sel');
    if (sel === locked) btn.setAttribute('aria-pressed', 'true');
    p.skills.forEach(s => chipsBy(s).forEach(c => c.classList.add('hit')));
    lpTitle.textContent = p.title;
    hint.textContent = `Built with ${p.skills.length} skills from this stack.`;
  }
}
function lock(sel) { locked = sel; paint(sel); }
$('#skills').addEventListener('click', e => {
  const c = e.target.closest('.chip[data-skill]');
  if (c) { const k = c.dataset.skill; lock(locked && locked.type === 'skill' && locked.key === k ? null : { type: 'skill', key: k }); return; }
  const pl = e.target.closest('.pl');
  if (pl) { const k = pl.dataset.pid; lock(locked && locked.type === 'project' && locked.key === k ? null : { type: 'project', key: k }); }
});
$('#clearSel').addEventListener('click', () => lock(null));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && locked && !$('#pd').open) lock(null); });
if (finePointer) {
  $('#skills').addEventListener('pointerover', e => {
    const c = e.target.closest('.chip[data-skill], .pl'); if (!c || locked) return;
    paint(c.dataset.skill ? { type: 'skill', key: c.dataset.skill } : { type: 'project', key: c.dataset.pid });
  });
  $('#skills').addEventListener('pointerout', e => {
    const c = e.target.closest('.chip[data-skill], .pl'); if (!c || locked) return;
    if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('.chip[data-skill], .pl')) paint(null);
  });
}

/* ------------------------------------------------------------------ smooth scroll */
let lenis = null;
const navH = () => parseFloat(getComputedStyle(root).getPropertyValue('--nav')) || 52;
function scrollToEl(el, after) {
  if (lenis) lenis.scrollTo(el, { offset: el.id === 'top' ? 0 : -navH(), duration: 1.4, onComplete: after });
  else { el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); after && setTimeout(after, reduce ? 0 : 600); }
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const id = a.getAttribute('href').slice(1); const el = id && document.getElementById(id); if (!el) return;
  e.preventDefault();
  if (!el.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT)$/.test(el.tagName)) el.setAttribute('tabindex', '-1');
  scrollToEl(el); el.focus({ preventScroll: true });
});

/* ------------------------------------------------------------------ project dialog */
const dlg = $('#pd'), panel = $('#pdPanel');
let origin = null, pushed = false, closing = false;
/* Repository for each project (Machine learning case studies share one repo) */
const REPOS = {
  'gene-chain-vault': 'gene-chain-vault', 'agri-advisory': 'agricultural-advisory-system',
  'waste-reporting': 'illegal-waste-reporting-system', 'mental-health': 'mental-health-assessment',
  'assignment-tracker': 'assignment-tracker', gitaverse: 'GitaVerse', 'data-shield': 'marvellous-data-shield',
  'platform-surveillance': 'platform-surveillance-system', 'duplicate-cleaner': 'duplicate-file-cleaner',
  dronacharya: 'dronacharya-revisionai', 'doc-qa': 'intelligent-document-qa', emotion: 'realtime-emotion-detection',
  'image-classification': 'realtime-image-classification', 'stock-lstm': 'financial-time-series-forecasting-lstm',
  'crack-detection': 'surface-crack-detection-cnn', 'text-sentiment': 'lstm-sentiment-analysis',
  'chat-messenger': 'java-socket-chat-messenger', 'marvellous-portal': 'marvellous-fullstack-portal',
  'ds-library': 'generalized-data-structures-library',
};
const DEMOS = { 'mental-health': 'https://adityaparit02.github.io/mental-health-assessment/' };
const repoUrl = p => REPOS[p.id] ? `${GH}/${REPOS[p.id]}` : p.cat === 'ml' ? `${GH}/ml-case-studies` : GH;
function fillDialog(p) {
  $('#pdCat').textContent = cats[p.cat] + (p.lead ? ', team lead' : '');
  $('#pdTitle').textContent = p.title;
  $('#pdKind').textContent = p.kind;
  $('#pdPts').innerHTML = p.points.map(t => `<li>${esc(t)}</li>`).join('');
  $('#pdStack').innerHTML = p.stack.map(s => { const r = resolve(s); return r.length ? `<li><button type="button" class="chip" data-jump="${esc(r[0])}">${esc(s)}</button></li>` : `<li><span class="chip static">${esc(s)}</span></li>`; }).join('');
  $('#pdFoot').innerHTML = (p.live
    ? '<span class="badge dark"><i></i>Live in production</span><p class="caption">The code is private because the portal runs for a government office.</p>'
    : `<a class="pill magnetic" href="${repoUrl(p)}" target="_blank" rel="noopener">${repoUrl(p) === GH ? 'View GitHub profile' : 'View code on GitHub'}</a>`
      + (DEMOS[p.id] ? `<a class="pill magnetic" href="${DEMOS[p.id]}" target="_blank" rel="noopener">Try live demo</a>` : ''))
    + `<button type="button" class="btn-line dark-btn" data-showskills="${p.id}">Show its skills</button>`;
}
function openProject(id, from, fromPop) {
  const p = byId[id]; if (!p || closing) return;
  fillDialog(p); origin = from || null;
  if (!dlg.open) dlg.showModal();
  panel.scrollTop = 0;
  lenis && lenis.stop();
  if (!fromPop) { history.pushState({ pd: id }, '', '#p/' + id); pushed = true; }
  if (motion && origin) {
    gsap.killTweensOf(panel);
    const o = origin.getBoundingClientRect(), r = panel.getBoundingClientRect();
    gsap.fromTo(panel, { x: o.left - r.left, y: o.top - r.top, scaleX: o.width / r.width, scaleY: o.height / r.height, opacity: .4 },
      { x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, duration: .7, ease: 'expo.out', clearProps: 'transform' });
    gsap.from([...panel.children].slice(1), { opacity: 0, y: 14, duration: .5, stagger: .04, delay: .25, ease: 'power2.out' });
  } else if (motion) gsap.fromTo(panel, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .4 });
}
function closeProject(fromPop) {
  if (!dlg.open || closing) return;
  const done = () => {
    closing = false; dlg.close(); if (motion) gsap.set(panel, { clearProps: 'all' });
    lenis && lenis.start();
    if (origin && document.contains(origin)) origin.focus({ preventScroll: true });
    if (!fromPop && pushed) { pushed = false; history.back(); } else pushed = false;
  };
  if (motion && origin && document.contains(origin)) {
    closing = true;
    const o = origin.getBoundingClientRect(), r = panel.getBoundingClientRect();
    gsap.to(panel, { x: o.left - r.left, y: o.top - r.top, scaleX: o.width / r.width, scaleY: o.height / r.height, opacity: 0, duration: .45, ease: 'power3.in', onComplete: done });
  } else done();
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-open]'); if (!t) return;
  e.preventDefault();
  // touch tablets: first tap expands a bento tile, second opens it
  if (t.classList.contains('btile') && !t.classList.contains('open') && !finePointer && innerWidth > 860) { setBento(t); return; }
  const fromList = t.closest('#plist');
  openProject(t.dataset.open, fromList ? t.parentElement.querySelector('.pl') : t);
});
$('#pdClose').addEventListener('click', () => closeProject());
dlg.addEventListener('cancel', e => { e.preventDefault(); closeProject(); });
dlg.addEventListener('click', e => { if (!panel.contains(e.target)) closeProject(); });
addEventListener('popstate', e => {
  if (dlg.open) { pushed = false; closeProject(true); }
  else if (e.state && e.state.pd) openProject(e.state.pd, null, true);
});
dlg.addEventListener('click', e => {
  const j = e.target.closest('[data-jump],[data-showskills]'); if (!j) return;
  const sel = j.dataset.jump ? { type: 'skill', key: j.dataset.jump } : { type: 'project', key: j.dataset.showskills };
  origin = null; closeProject();
  lock(sel);
  const target = sel.type === 'skill' ? chipsBy(sel.key)[0] : $('#skills');
  setTimeout(() => scrollToEl(sel.type === 'skill' ? target.closest('.layer') || $('#skills') : $('#skills'), () => target && target.focus({ preventScroll: true })), 60);
});
if (/^#p\//.test(location.hash)) { const id = location.hash.slice(3); history.replaceState(null, '', location.pathname); if (byId[id]) addEventListener('load', () => openProject(id)); }

/* ------------------------------------------------------------------ bento */
function setBento(tile) { $$('#bento .btile').forEach(b => b.classList.toggle('open', b === tile)); }
$('#bento').addEventListener('pointerenter', e => { const t = e.target.closest && e.target.closest('.btile'); if (t && finePointer) setBento(t); }, true);
$('#bento').addEventListener('focusin', e => { const t = e.target.closest('.btile'); if (t) setBento(t); });

/* ------------------------------------------------------------------ visibility helper */
const whenVisible = (el, on, off, threshold = 0.15) => {
  const io = new IntersectionObserver(es => es.forEach(x => (x.isIntersecting ? on() : off && off())), { threshold });
  io.observe(el); return io;
};

/* ------------------------------------------------------------------ portal demo */
(() => {
  const portal = $('#portal'), pbody = $('#pbody'), steps = $('#steps'), mail = $('#mail'), pill = $('#apill'), row = $('#arow');
  const typed = $('#typed'), submit = $('#submitBtn'), toggle = $('#demoToggle');
  let lang = 'en';
  const MAIL = {
    en: { t: 'Email sent to citizen', reg: 'Complaint #2026-0418 has been registered.', rev: 'Status update: your complaint is in review.', done: 'Status update: your complaint is resolved.' },
    mr: { t: 'नागरिकाला ईमेल पाठवला', reg: 'तक्रार क्र. २०२६-०४१८ नोंदवली गेली आहे.', rev: 'स्थिती: तुमची तक्रार तपासणीत आहे.', done: 'स्थिती: तुमची तक्रार निकाली निघाली आहे.' }
  };
  let lastMail = null;
  const showMail = k => { lastMail = k; $('#mailT').textContent = MAIL[lang].t; $('#mailB').textContent = MAIL[lang][k]; mail.classList.add('show'); };
  const hideMail = () => mail.classList.remove('show');
  const setPill = (cls, txt) => { pill.className = 'status-pill ' + cls; pill.textContent = txt; };
  const setStep = n => { [...steps.children].forEach((s, i) => s.classList.toggle('on', i < n)); steps.style.setProperty('--prog', n <= 1 ? '0%' : (n === 2 ? '33.4%' : '66.8%')); };
  const typeReveal = on => { typed.style.transition = on ? 'clip-path 1.1s steps(28)' : 'none'; typed.style.clipPath = on ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)'; };

  portal.querySelectorAll('.seg button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.l;
    portal.querySelectorAll('.seg button').forEach(x => x.setAttribute('aria-pressed', x === b));
    pbody.classList.add('out');
    setTimeout(() => {
      portal.querySelectorAll('[data-en]').forEach(el => { el.textContent = el.dataset[lang]; });
      portal.lang = lang === 'mr' ? 'mr' : 'en'; mail.lang = portal.lang;
      if (mail.classList.contains('show') && lastMail) showMail(lastMail);
      pbody.classList.remove('out');
    }, reduce ? 0 : 220);
  }));

  const seq = [
    [0, () => { hideMail(); setStep(0); setPill('st-new', 'New'); row.classList.remove('focus'); typeReveal(false); requestAnimationFrame(() => requestAnimationFrame(() => typeReveal(true))); }],
    [1500, () => { submit.classList.add('press'); setTimeout(() => submit.classList.remove('press'), 180); setStep(1); row.classList.add('focus'); showMail('reg'); }],
    [2200, hideMail],
    [900, () => { setPill('st-review', 'In review'); setStep(2); showMail('rev'); }],
    [2200, hideMail],
    [900, () => { setPill('st-done', 'Resolved'); setStep(3); showMail('done'); }],
    [2600, () => { hideMail(); row.classList.remove('focus'); }],
    [1800, null]
  ];
  let i = 0, timer = null, visible = false, userPaused = false;
  const tick = () => { const [, fn] = seq[i]; fn && fn(); i = (i + 1) % seq.length; timer = setTimeout(tick, seq[i][0]); };
  const play = () => { if (timer || userPaused || !visible) return; timer = setTimeout(tick, i === 0 ? 300 : seq[i][0]); };
  const stop = () => { clearTimeout(timer); timer = null; };
  if (reduce) { setStep(3); setPill('st-done', 'Resolved'); toggle.hidden = true; return; }
  toggle.addEventListener('click', () => {
    userPaused = !userPaused; toggle.setAttribute('aria-pressed', userPaused); toggle.textContent = userPaused ? 'Play' : 'Pause';
    userPaused ? stop() : play();
  });
  whenVisible($('#portalDemo'), () => { visible = true; play(); }, () => { visible = false; stop(); }, 0.3);
})();

/* ------------------------------------------------------------------ teaching: a lecture that runs itself */
(() => {
  const LESSONS = [
    ['C', 'From the ground up', 'Variables, loops, functions and how memory works.', 'A pointer holds an address, not a value.', ['int marks = 85;', 'int *p = &marks;', 'printf("%d", *p);', 'prints 85']],
    ['Java', 'Thinking in objects', 'Classes, objects and the ideas behind OOP.', 'A class is the plan. An object is what you build from it.', ['class Student {', '  String name;', '  void greet() { … }', '}', 'new Student().greet();']],
    ['Python', 'Less code, more ideas', 'Data types, loops, functions, lists and dictionaries.', 'Name an idea once, then use it everywhere.', ['marks = [72, 85, 91]', 'def average(m):', '    return sum(m) / len(m)', 'average(marks)', '82.67']],
    ['Generative AI and LLMs', 'Predicting the next word', 'What large language models are, and how to prompt them.', 'The model picks the most likely next word, again and again.', ['prompt: "The sky is"', 'blue    ████████████', 'clear   █████', 'falling █', 'The sky is blue']],
    ['RAG', 'Give the model your notes', 'Retrieval-augmented generation, one step at a time.', 'Look it up first. Then answer.', ['question: ask about your PDF', 'search: find the closest chunks', 'context: hand them to the model', 'answer: grounded in the document']]
  ];
  const syl = $('#syl'), slide = $('#slide'), term = $('#slideT'), seats = $('#seats'), toggle = $('#teachToggle');
  syl.innerHTML = LESSONS.map(([t, , d], i) => `<li><button type="button" data-l="${i}"><b>${t}</b><span>${d}</span></button></li>`).join('');
  const items = $$('button', syl), ROWS = 5, COLS = 14;
  seats.innerHTML = Array.from({ length: ROWS }, (_, r) => `<div>${Array.from({ length: COLS }, (_, c) => `<i style="--d:${r * 150 + Math.abs(c - (COLS - 1) / 2) * 34}ms"></i>`).join('')}</div>`).join('');
  let n = 0, timer = null, late = [], visible = false, userPaused = false;
  const show = (k, still) => {
    n = k; late.forEach(clearTimeout); late = [];
    items.forEach((b, i) => { b.classList.toggle('on', i === k); i === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    const swap = () => {
      const [, h, , d, lines] = LESSONS[k];
      $('#slideH').textContent = h; $('#slideP').textContent = d;
      term.innerHTML = lines.map((l, i) => `<div${i === lines.length - 1 ? ' class="ok"' : ''}>${esc(l)}</div>`).join('');
      slide.classList.remove('out');
      [...term.children].forEach((l, i) => still ? l.classList.add('shown') : late.push(setTimeout(() => l.classList.add('shown'), 350 + i * 420)));
      if (still) seats.classList.add('lit'); else late.push(setTimeout(() => seats.classList.add('lit'), 700));
    };
    if (still) { swap(); return; }
    slide.classList.add('out'); seats.classList.remove('lit'); late.push(setTimeout(swap, 280));
  };
  const next = () => { show((n + 1) % LESSONS.length); timer = setTimeout(next, 5600); };
  const stop = () => { clearTimeout(timer); timer = null; };
  const play = () => { if (!timer && visible && !userPaused) timer = setTimeout(next, 5600); };
  show(0, true);
  syl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; stop(); show(+b.dataset.l, reduce); if (!reduce) play(); });
  if (reduce) { toggle.hidden = true; return; }
  toggle.addEventListener('click', () => {
    userPaused = !userPaused; toggle.setAttribute('aria-pressed', userPaused); toggle.textContent = userPaused ? 'Play' : 'Pause';
    userPaused ? stop() : play();
  });
  let started = false;
  whenVisible($('#room'), () => { visible = true; if (!started) { started = true; show(0); } play(); }, () => { visible = false; stop(); }, 0.3);
})();

/* ------------------------------------------------------------------ deep learning demos */
const demos = [];
function svgEl(viewBox, inner) { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', viewBox); s.setAttribute('preserveAspectRatio', 'xMidYMid meet'); s.innerHTML = inner; return s; }
function addDemo(el, api) { demos.push(api); if (reduce) { api.still && api.still(); return; } whenVisible(el, api.start, api.stop, 0.2); }

// emotion
$$('[data-demo="emotion"]').forEach(el => {
  let grid = ''; for (let y = 0; y < 10; y++) for (let x = 0; x < 16; x++) grid += `<rect x="${x * 20}" y="${y * 20}" width="19" height="19" fill="#fff" opacity="${(0.015 + ((x * 7 + y * 13) % 9) / 300).toFixed(3)}"/>`;
  const F = {
    happy: ['M136 122 Q160 146 184 122 Q160 146 136 122', 'M134 84 Q142 81 150 82', 'M170 82 Q178 81 186 84'],
    sad: ['M138 134 Q160 118 182 134 Q160 118 138 134', 'M134 80 Q142 82 150 86', 'M170 86 Q178 82 186 80'],
    angry: ['M140 131 Q160 124 180 131 Q160 124 140 131', 'M134 79 Q143 83 152 88', 'M168 88 Q177 83 186 79'],
    surprised: ['M150 128 Q160 108 170 128 Q160 148 150 128', 'M134 76 Q142 70 150 76', 'M170 76 Q178 70 186 76'],
    neutral: ['M140 128 Q160 128 180 128 Q160 128 140 128', 'M134 82 Q142 82 150 82', 'M170 82 Q178 82 186 82']
  };
  const s = svgEl('0 0 320 200', `${grid}<g id="emoG"><rect class="emo-box" x="96" y="44" width="128" height="134" rx="4"/><rect class="emo-tag" x="96" y="20" width="96" height="24" rx="4"/><text class="emo-label" x="106" y="37">happy</text><g class="face"><ellipse cx="160" cy="108" rx="46" ry="56"/><circle cx="142" cy="98" r="3.5" fill="#d2d2d7"/><circle cx="178" cy="98" r="3.5" fill="#d2d2d7"/><path class="m" d="${F.happy[0]}"/><path class="b1" d="${F.happy[1]}"/><path class="b2" d="${F.happy[2]}"/></g></g>`);
  el.appendChild(s);
  const m = s.querySelector('.m'), b1 = s.querySelector('.b1'), b2 = s.querySelector('.b2'), lbl = s.querySelector('.emo-label'), g = s.querySelector('#emoG');
  const keys = Object.keys(F); let k = 0, t = null;
  const show = n => { const f = F[keys[n]]; m.setAttribute('d', f[0]); b1.setAttribute('d', f[1]); b2.setAttribute('d', f[2]); m.style.d = `path("${f[0]}")`; b1.style.d = `path("${f[1]}")`; b2.style.d = `path("${f[2]}")`; lbl.textContent = keys[n]; g.setAttribute('transform', `translate(${(n % 3 - 1) * 8} ${(n % 2) * 4})`); g.style.transition = 'transform .6s'; };
  addDemo(el, { start: () => { if (t) return; t = setInterval(() => { k = (k + 1) % keys.length; show(k); }, 1700); }, stop: () => { clearInterval(t); t = null; }, still: () => show(0) });
});

// CNN
$$('[data-demo="cnn"]').forEach(el => {
  let inner = '<g class="cnn">';
  const inp = []; for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { inner += `<rect class="px" x="${22 + x * 11}" y="${64 + y * 11}" width="10" height="10" style="fill:#fff;fill-opacity:.1"/>`; inp.push(1); }
  const stack = (x, n, size, y0) => { let o = ''; for (let i = 0; i < n; i++) o += `<rect class="${i === n - 1 ? 'lit' : ''}" x="${x + i * 5}" y="${y0 - i * 5}" width="${size}" height="${size}" rx="2"/>`; return o; };
  inner += stack(108, 4, 52, 84) + stack(178, 5, 34, 92) + stack(232, 6, 20, 100);
  inner += '<path class="flow" d="M88 97 L108 104"/><path class="flow" d="M178 108 L170 108"/><path class="flow" d="M232 112 L226 112"/><path class="flow" d="M276 104 L284 104"/>';
  for (let i = 0; i < 5; i++) inner += `<circle cx="296" cy="${66 + i * 18}" r="6"/>`;
  inner += '<text x="22" y="50" style="font-size:12px;fill:#86868b">input</text><text x="122" y="22" style="font-size:12px;fill:#86868b">conv + pool</text><text x="272" y="50" style="font-size:12px;fill:#86868b">softmax</text></g>';
  const s = svgEl('0 0 320 200', inner); el.appendChild(s);
  const px = [...s.querySelectorAll('.px')], outs = [...s.querySelectorAll('circle')]; let t = null, n = 0;
  const step = () => { px.forEach(p => p.style.fillOpacity = (0.06 + Math.random() * 0.6).toFixed(2)); outs.forEach((o, i) => o.classList.toggle('on', i === n % 5)); n++; };
  addDemo(el, { start: () => { s.classList.remove('paused-anim'); if (!t) { step(); t = setInterval(step, 1400); } }, stop: () => { s.classList.add('paused-anim'); clearInterval(t); t = null; }, still: step });
});

// LSTM line
$$('[data-demo="lstm"]').forEach(el => {
  const cv = document.createElement('canvas'); el.appendChild(cv); const ctx = cv.getContext('2d');
  let W = 0, H = 0, series = [], pred = [], raf = null, t0 = 0;
  const gen = () => { series = []; let v = .5; for (let i = 0; i < 90; i++) { v += (Math.random() - .48) * .07; v = Math.max(.12, Math.min(.88, v)); series.push(v); } pred = series.map((v, i) => i ? series[i - 1] * .6 + v * .4 + (Math.random() - .5) * .03 : v); };
  const size = () => { const r = el.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  const X = i => 20 + (W - 40) * i / (series.length - 1), Y = v => H - 24 - (H - 60) * v;
  const draw = k => {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = '#1d1d1f'; ctx.lineWidth = 1; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(20, Y(i / 4)); ctx.lineTo(W - 20, Y(i / 4)); ctx.stroke(); }
    ctx.lineWidth = 2; ctx.strokeStyle = '#6e6e73'; ctx.beginPath(); series.forEach((v, i) => i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v))); ctx.stroke();
    const n = Math.floor(k * (pred.length - 1));
    ctx.strokeStyle = '#2997ff'; ctx.lineWidth = 2.5; ctx.beginPath(); for (let i = 0; i <= n; i++) i ? ctx.lineTo(X(i), Y(pred[i])) : ctx.moveTo(X(i), Y(pred[i])); ctx.stroke();
    if (n > 0) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(n), Y(pred[n]), 4, 0, 7); ctx.fill(); }
    ctx.font = '600 12px Geist, sans-serif'; ctx.fillStyle = '#6e6e73'; ctx.fillText('actual', 20, 22); ctx.fillStyle = '#2997ff'; ctx.fillText('predicted', 70, 22);
  };
  const loop = t => { if (!t0) t0 = t; const k = ((t - t0) / 5200); if (k > 1.35) { t0 = t; gen(); } draw(Math.min(1, k)); raf = requestAnimationFrame(loop); };
  gen(); size(); new ResizeObserver(() => { size(); draw(reduce ? 1 : 0); }).observe(el);
  addDemo(el, { start: () => { if (!raf) { t0 = 0; raf = requestAnimationFrame(loop); } }, stop: () => { cancelAnimationFrame(raf); raf = null; }, still: () => draw(1) });
});

// crack scan
$$('[data-demo="crack"]').forEach(el => {
  let tex = ''; seed = 3; for (let i = 0; i < 260; i++) tex += `<circle cx="${(rnd() * 320).toFixed(0)}" cy="${(rnd() * 200).toFixed(0)}" r="${(rnd() * 2.2 + .4).toFixed(1)}" fill="#fff" opacity="${(rnd() * .12).toFixed(2)}"/>`;
  const crackD = () => { let x = 70 + Math.random() * 40, y = 18, d = `M${x} ${y}`; while (y < 182) { x += (Math.random() - .35) * 26; y += 12 + Math.random() * 10; d += ` L${x.toFixed(0)} ${y.toFixed(0)}`; } return d; };
  const s = svgEl('0 0 320 200', `<defs><linearGradient id="scanGrad" x1="0" x2="1"><stop offset="0" stop-color="#2997ff" stop-opacity="0"/><stop offset="1" stop-color="#2997ff" stop-opacity=".55"/></linearGradient></defs><rect width="320" height="200" fill="#161618"/>${tex}<path class="ck" fill="none" stroke="#050505" stroke-width="3" stroke-linejoin="round"/><rect class="crack-box"/><rect class="crack-scan" y="0" width="40" height="200"/><rect class="lbl-bg" x="12" y="12" rx="4" height="24" width="88" fill="#2997ff" opacity="0"/><text class="crack-lbl" x="22" y="29"></text>`);
  el.appendChild(s);
  const ck = s.querySelector('.ck'), box = s.querySelector('.crack-box'), scan = s.querySelector('.crack-scan'), lbl = s.querySelector('.crack-lbl'), bg = s.querySelector('.lbl-bg');
  let raf = null, t0 = 0, has = true, decided = false;
  const sample = () => { has = !has; ck.setAttribute('d', has ? crackD() : ''); box.classList.remove('on'); lbl.textContent = ''; bg.setAttribute('opacity', 0); decided = false; };
  const decide = () => { decided = true; if (has) { const b = ck.getBBox(); box.setAttribute('x', b.x - 8); box.setAttribute('y', b.y - 6); box.setAttribute('width', b.width + 16); box.setAttribute('height', b.height + 12); box.classList.add('on'); } lbl.textContent = has ? 'crack' : 'no crack'; bg.setAttribute('width', has ? 62 : 86); bg.setAttribute('opacity', has ? 1 : .35); };
  const loop = t => { if (!t0) t0 = t; const k = (t - t0) / 2200; scan.setAttribute('x', (-40 + Math.min(1, k) * 360).toFixed(1)); if (k >= 1 && !decided) decide(); if (k > 2) { t0 = t; sample(); } raf = requestAnimationFrame(loop); };
  sample();
  addDemo(el, { start: () => { if (!raf) { t0 = 0; raf = requestAnimationFrame(loop); } }, stop: () => { cancelAnimationFrame(raf); raf = null; }, still: () => { if (!has) sample(); scan.setAttribute('x', 400); decide(); } });
});

// sentiment
$$('[data-demo="sentiment"]').forEach(el => {
  const S = [
    ['The story was moving and the acting was brilliant', { moving: 'pos', brilliant: 'pos' }, 0],
    ['Slow, predictable and far too long', { 'Slow,': 'neg', predictable: 'neg', long: 'neg' }, 1],
    ['The film is out on Friday', {}, 2]
  ];
  el.innerHTML = '<div class="sent"><div class="words"></div><div class="out"><span>positive</span><span>negative</span><span>neutral</span></div></div>';
  const wEl = el.querySelector('.words'), outs = [...el.querySelectorAll('.out span')]; let k = 0, timers = [];
  const run = (n, instant) => {
    timers.forEach(clearTimeout); timers = [];
    const [txt, tags, lab] = S[n]; const ws = txt.split(' ');
    wEl.innerHTML = ws.map(w => `<span>${w}</span>`).join(' '); outs.forEach(o => o.classList.remove('on'));
    const spans = [...wEl.children];
    const tagAll = () => { spans.forEach((sp, i) => { sp.className = tags[ws[i]] || 'neu'; }); outs[lab].classList.add('on'); };
    if (instant) return tagAll();
    spans.forEach((sp, i) => timers.push(setTimeout(() => sp.classList.add('neu'), 120 * i)));
    timers.push(setTimeout(() => spans.forEach((sp, i) => { if (tags[ws[i]]) sp.className = tags[ws[i]]; }), 120 * ws.length + 400));
    timers.push(setTimeout(() => outs[lab].classList.add('on'), 120 * ws.length + 900));
  };
  let iv = null;
  addDemo(el, { start: () => { if (iv) return; run(k); iv = setInterval(() => { k = (k + 1) % S.length; run(k); }, 3600); }, stop: () => { clearInterval(iv); iv = null; timers.forEach(clearTimeout); }, still: () => run(0, true) });
});

/* ------------------------------------------------------------------ automation logs */
$$('.apanel').forEach(p => {
  const lines = $$('.term div', p);
  if (!motion) { lines.forEach(l => l.classList.add('shown')); return; }
  const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); lines.forEach((l, i) => setTimeout(() => l.classList.add('shown'), 250 + i * 330)); }, { threshold: .55 });
  io.observe(p);
});

/* ------------------------------------------------------------------ count-up */
function count(el) {
  const to = +el.dataset.count, dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '';
  const t0 = performance.now(), d = 1600;
  (function step(t) { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 4); el.textContent = (to * e).toFixed(dec) + suf; if (k < 1) requestAnimationFrame(step); })(t0);
}
if (motion) {
  $$('[data-count]').forEach(el => { el.textContent = (0).toFixed(+(el.dataset.dec || 0)) + (el.dataset.suf || ''); });
  const co = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { count(e.target); co.unobserve(e.target); } }), { threshold: .6 });
  $$('[data-count]').forEach(el => co.observe(el));
}

/* ------------------------------------------------------------------ copy email */
$('#copy').addEventListener('click', async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText('paritaditya1234@gmail.com'); b.textContent = 'Copied'; } catch (_) { b.textContent = 'Select and copy'; } setTimeout(() => { b.textContent = 'Copy'; }, 1800); });

/* ------------------------------------------------------------------ active nav link */
const navLinks = $$('#navlinks a'), navMap = {}; navLinks.forEach(a => { navMap[a.getAttribute('href').slice(1)] = a; });
const no = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; navLinks.forEach(a => a.classList.remove('active')); const id = e.target.id === 'storyScene' ? 'story' : e.target.id; navMap[id] && navMap[id].classList.add('active'); }), { rootMargin: '-45% 0px -50% 0px' });
['work', 'ai', 'projects', 'skills', 'teaching', 'storyScene', 'contact'].forEach(id => no.observe(document.getElementById(id)));

/* ------------------------------------------------------------------ scroll-linked basics (work with or without GSAP) */
const wordsEl = $('#words'); wordsEl.innerHTML = wordsEl.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
const wordSpans = [...wordsEl.children], prog = $('#progress'), tl = $('#tl'), climb = $('#climb'), layerEls = $$('.layer', climb);
const pipeItems = $$('#pipe li'), ragQ = $('#ragQ'), rag = $('#rag');
let lastRag = -1;
function setRag(p) {
  rag.style.setProperty('--rp', p.toFixed(4)); rag.style.setProperty('--ro', p > 0.001 && p < .999 ? 1 : 0);
  const n = Math.min(5, Math.floor(p * 6.0001 - 0.0001));
  pipeItems.forEach((li, i) => li.classList.toggle('on', i <= n && p > 0));
  if (n !== lastRag) { lastRag = n; ragQ.innerHTML = n < 0 ? 'How the <em>Intelligent Document Question Answering</em> system turns a PDF into an answer.' : esc(RAG[n][3]); }
}
let ticking = false;
function onFrame() {
  ticking = false;
  const vh = innerHeight, de = document.documentElement;
  prog.style.setProperty('--p', (scrollY / Math.max(1, de.scrollHeight - vh)).toFixed(4));
  const mid = vh * .65; wordSpans.forEach(s => s.classList.toggle('lit', !motion || s.getBoundingClientRect().top < mid));
  const tr = tl.getBoundingClientRect(); tl.style.setProperty('--tlp', (motion ? cl((vh * .6 - tr.top) / tr.height) * 100 : 100) + '%');
  const cr = climb.getBoundingClientRect(), cp = motion ? cl((vh * .55 - cr.top) / cr.height) : 1;
  climb.style.setProperty('--cp', cp.toFixed(4));
  layerEls.forEach(l => l.classList.toggle('reached', !motion || l.getBoundingClientRect().top < vh * .55 + 10));
  if (!motion || innerWidth <= 860) { const rr = rag.getBoundingClientRect(); setRag(motion ? cl((vh * .8 - rr.top) / (rr.height + vh * .3)) : 1); }
}
const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(onFrame); } };
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onFrame();

/* ------------------------------------------------------------------ hero: compile the photo, then assemble the name */
const stage = $('#stage'), hero = $('#hero'), canvas = $('#pixels'), frameEl = $('#frame'), heroImg = $('#heroImg'), asciiCv = $('#ascii'), heroSub = $('#heroSub');
let heroP = 0, tabVisible = !document.hidden, heroVisible = true;

/* Name made of fine particles. Typed arrays, batched by colour: one fill() per colour per frame. */
const pixels = (() => {
  if (!motion || !canvas.getContext) return null;
  const ctx = canvas.getContext('2d');
  // three white shades and two blues: luminous rather than flat
  const COLORS = ['#ffffff', 'rgba(245,245,247,.82)', 'rgba(220,226,235,.6)', 'rgba(170,214,255,.95)', 'rgba(41,151,255,1)'];
  const SHARE = [0.46, 0.2, 0.1, 0.14, 0.1];
  let W = 0, H = 0, N = 0, size = 1.2, mouseR = 110;
  let hx, hy, x, y, vx, vy, sx, sy, ph, dl, x0, y0, ends = [];
  let dissolve = 0, raf = null, started = false, t0 = 0, intro = false, subY = 0;
  const INTRO = 950;
  const mouse = { x: -1e4, y: -1e4, on: false };
  const backOut = k => { const c1 = 1.25, c3 = c1 + 1, q = k - 1; return 1 + c3 * q * q * q + c1 * q * q; };

  function build(withIntro) {
    const r = stage.getBoundingClientRect(); W = r.width; H = r.height;
    const mobile = W < 640, dpr = Math.min(mobile ? 3 : 2, devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const ow = Math.ceil(W), oh = Math.ceil(H);
    const off = document.createElement('canvas'); off.width = ow; off.height = oh;
    const o = off.getContext('2d', { willReadFrequently: true });
    const lines = mobile ? ['Aditya', 'Parit'] : ['Aditya Parit'];
    const fam = 'Geist, "Helvetica Neue", Arial, sans-serif';
    o.font = `900 200px ${fam}`; if ('letterSpacing' in o) o.letterSpacing = '-12px';
    const wide = Math.max(...lines.map(l => o.measureText(l).width));
    const fs = Math.min(mobile ? 150 : 210, 200 * (W * (mobile ? 0.74 : 0.8)) / wide, H * (mobile ? 0.13 : 0.22));
    o.font = `900 ${fs}px ${fam}`; if ('letterSpacing' in o) o.letterSpacing = `${-0.06 * fs}px`;
    o.textAlign = 'center'; o.textBaseline = 'alphabetic'; o.fillStyle = '#fff';
    const base = H * (mobile ? 0.83 : 0.84), lh = fs * 0.92;
    lines.forEach((l, i) => o.fillText(l, W / 2, base - (lines.length - 1 - i) * lh));
    subY = base + fs * 0.2 + 10;
    heroSub && heroSub.style.setProperty('--subY', subY + 'px');

    const data = o.getImageData(0, 0, ow, oh).data;
    let filled = 0; for (let i = 3; i < data.length; i += 4) if (data[i] > 128) filled++;
    const target = mobile ? 5000 : 14500;
    const step = Math.min(3, Math.max(2, Math.sqrt(filled / target)));
    const pts = [], jit = mobile ? 0.12 : 0.4;
    for (let yy = 0; yy < oh; yy += step) for (let xx = 0; xx < ow; xx += step) {
      if (data[((yy | 0) * ow + (xx | 0)) * 4 + 3] > 128) pts.push(xx + (Math.random() - 0.5) * step * jit, yy + (Math.random() - 0.5) * step * jit);
    }
    N = pts.length / 2;
    size = mobile ? 1.4 : (W < 1000 ? 1.25 : 1.5);
    mouseR = mobile ? 80 : Math.min(140, Math.max(90, W * 0.075));
    const prevX = x, prevY = y, prevN = x ? x.length : 0;
    hx = new Float32Array(N); hy = new Float32Array(N); x = new Float32Array(N); y = new Float32Array(N);
    vx = new Float32Array(N); vy = new Float32Array(N); sx = new Float32Array(N); sy = new Float32Array(N);
    ph = new Float32Array(N); dl = new Float32Array(N); x0 = new Float32Array(N); y0 = new Float32Array(N);
    // shuffle once, then lay the particles out in contiguous colour ranges
    const order = Array.from({ length: N }, (_, i) => i);
    for (let i = N - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; const t = order[i]; order[i] = order[j]; order[j] = t; }
    ends = []; let acc = 0; SHARE.forEach((s, b) => { acc += s; ends.push(b === SHARE.length - 1 ? N : Math.round(acc * N)); });
    for (let k = 0; k < N; k++) {
      const s = order[k], px = pts[s * 2], py = pts[s * 2 + 1];
      hx[k] = px; hy[k] = py;
      const a = Math.random() * Math.PI * 2, sp = 0.35 + Math.random() * 0.9;
      sx[k] = Math.cos(a) * sp * 0.8; sy[k] = Math.sin(a) * sp * 0.5 - (0.7 + Math.random() * 0.8); // scatter mostly upward
      ph[k] = Math.random() * 6.283;
      if (withIntro) {
        if (Math.random() < 0.72) { x0[k] = px + (Math.random() - 0.5) * W * 0.35; y0[k] = H + 10 + Math.random() * H * 0.35; } // dust rising from below
        else { x0[k] = Math.random() * W; y0[k] = Math.random() * H; }                                                         // scattered
        dl[k] = (px / W) * 380 + Math.random() * 160;
        x[k] = x0[k]; y[k] = y0[k];
      } else if (k < prevN) { x[k] = prevX[k]; y[k] = prevY[k]; dl[k] = -1e9; }
      else { x[k] = px; y[k] = py; dl[k] = -1e9; }
    }
    if (withIntro) { intro = true; t0 = 0; }
  }

  function frame(t) {
    raf = null;
    if (!t0) t0 = t;
    const el = t - t0;
    ctx.clearRect(0, 0, W, H);
    const fade = 1 - dissolve;
    if (fade <= 0.01) return;
    const mon = mouse.on, mx = mouse.x, my = mouse.y, mr = mouseR, mr2 = mr * mr;
    for (let i = 0; i < N; i++) {
      const k = (el - dl[i]) / INTRO;
      if (k < 1) { // eased intro with a small overshoot
        if (k <= 0) { x[i] = x0[i]; y[i] = y0[i]; } else { const e = backOut(k); x[i] = x0[i] + (hx[i] - x0[i]) * e; y[i] = y0[i] + (hy[i] - y0[i]) * e; }
        continue;
      }
      let ax = (hx[i] - x[i]) * 0.065, ay = (hy[i] - y[i]) * 0.065;
      if (mon) {
        const dx = x[i] - mx, dy = y[i] - my, d2 = dx * dx + dy * dy;
        if (d2 < mr2) { const d = Math.sqrt(d2) + 0.001, f = 1 - d / mr, push = f * f * 7; ax += dx / d * push; ay += dy / d * push; }
      }
      vx[i] = (vx[i] + ax) * 0.84; vy[i] = (vy[i] + ay) * 0.84;
      x[i] += vx[i]; y[i] += vy[i];
    }
    if (intro && el > INTRO + 600) intro = false;
    const spread = Math.pow(dissolve, 1.35) * Math.max(W, H) * 0.6;
    const sh = t * 0.0015, amp = 0.38;
    ctx.globalAlpha = Math.min(1, fade * 1.15);
    let s = 0;
    for (let b = 0; b < ends.length; b++) {
      const e = ends[b];
      ctx.fillStyle = COLORS[b]; ctx.beginPath();
      for (let i = s; i < e; i++) {
        const p = ph[i];
        ctx.rect(x[i] + sx[i] * spread + Math.sin(sh + p) * amp, y[i] + sy[i] * spread + Math.cos(sh * 1.3 + p) * amp, size, size);
      }
      ctx.fill(); s = e;
    }
    ctx.globalAlpha = 1;
    run();
  }
  function run() { if (!raf && started && heroVisible && tabVisible && dissolve < 0.99) raf = requestAnimationFrame(frame); }
  function halt() { if (raf) cancelAnimationFrame(raf); raf = null; }

  const setMouse = (cx, cy) => { const r = canvas.getBoundingClientRect(); mouse.x = cx - r.left; mouse.y = cy - r.top; mouse.on = true; };
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && heroVisible) setMouse(e.clientX, e.clientY); }, { passive: true });
  document.addEventListener('pointerleave', () => { mouse.on = false; });
  stage.addEventListener('touchstart', e => setMouse(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  stage.addEventListener('touchmove', e => setMouse(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  stage.addEventListener('touchend', () => { mouse.on = false; }, { passive: true });

  let rw = 0, rh = 0, rt = null;
  new ResizeObserver(() => {
    if (!started) return;
    const w = stage.clientWidth, h = stage.clientHeight;
    if (Math.abs(w - rw) < 2 && Math.abs(h - rh) < 120) return; // ignore mobile URL-bar jitter
    rw = w; rh = h; clearTimeout(rt); rt = setTimeout(() => { build(false); run(); }, 160);
  }).observe(stage);

  return {
    start() { started = true; rw = stage.clientWidth; rh = stage.clientHeight; build(true); run(); },
    setDissolve(v) { if (Math.abs(v - dissolve) < 0.002) return; dissolve = v; canvas.style.opacity = v >= 0.99 ? 0 : 1; run(); },
    run, halt
  };
})();

/* The photo, rendered as code: brightness mapped to characters from real tech words. */
const ascii = (() => {
  if (!motion || !asciiCv.getContext) return null;
  const g = asciiCv.getContext('2d');
  const TOK = ('def class {} => SELECT import python java 0 1 return const async await if else for in True None lambda try: except '
    + '@app.route Flask() SpringBoot TensorFlow Keras cv2 FAISS Llama3 RAG LLM SQL FROM WHERE JOIN git push AWS EC2 Nginx socket() '
    + 'pthread malloc() /proc inode template<T> Node.js public static void main() 0 1 1 0 ').split('');
  let ready = false;
  function draw() {
    const fw = frameEl.offsetWidth, fh = frameEl.offsetHeight;
    if (!fw || !fh || !heroImg.naturalWidth) return;
    const d = Math.min(2, devicePixelRatio || 1);
    asciiCv.width = Math.round(fw * d); asciiCv.height = Math.round(fh * d); g.setTransform(d, 0, 0, d, 0, 0);
    g.fillStyle = '#000'; g.fillRect(0, 0, fw, fh);
    const fs = fw < 420 ? 9 : 10.5, cw = fs * 0.62, chh = fs * 1.12;
    const cols = Math.floor(fw / cw), rows = Math.floor(fh / chh);
    // the same cover crop as the <img> (object-position 50% 42%)
    const nw = heroImg.naturalWidth, nh = heroImg.naturalHeight, ia = nw / nh, ba = fw / fh;
    let sw, sh, sxx, syy;
    if (ia > ba) { sh = nh; sw = nh * ba; sxx = (nw - sw) * 0.5; syy = 0; } else { sw = nw; sh = nw / ba; sxx = 0; syy = (nh - sh) * 0.42; }
    const sc = document.createElement('canvas'); sc.width = cols; sc.height = rows;
    const sg = sc.getContext('2d', { willReadFrequently: true });
    sg.drawImage(heroImg, sxx, syy, sw, sh, 0, 0, cols, rows);
    const px = sg.getImageData(0, 0, cols, rows).data, lum = new Float32Array(cols * rows);
    let lo = 1, hi = 0;
    for (let i = 0; i < lum.length; i++) { const v = (px[i * 4] * 0.2126 + px[i * 4 + 1] * 0.7152 + px[i * 4 + 2] * 0.0722) / 255; lum[i] = v; if (v < lo) lo = v; if (v > hi) hi = v; }
    const span = Math.max(0.05, hi - lo);
    g.font = `600 ${fs}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`; g.textBaseline = 'top';
    let ti = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const b = Math.pow((lum[r * cols + c] - lo) / span, 0.9);
      let ch = TOK[ti++ % TOK.length];
      if (b < 0.1) continue;
      if (ch === ' ') { if (b < 0.5) continue; ch = '.'; }
      g.globalAlpha = 0.28 + 0.72 * b;
      g.fillStyle = b > 0.72 ? '#f5f5f7' : b > 0.46 ? '#9fd0ff' : '#2997ff';
      g.fillText(ch, c * cw + (fw - cols * cw) / 2, r * chh + (fh - rows * chh) / 2);
    }
    g.globalAlpha = 1; ready = true;
  }
  // hover lens: the ASCII "X-ray" follows the cursor (mouse only, never touch)
  if (finePointer) {
    frameEl.addEventListener('pointermove', e => {
      if (frameEl.dataset.mode !== 'lens' || heroP > 0.02 || e.pointerType !== 'mouse') return;
      const r = frameEl.getBoundingClientRect(), s = parseFloat(getComputedStyle(stage).getPropertyValue('--s')) || 1.1;
      const cx = r.width / 2, cy = r.height / 2;
      frameEl.style.setProperty('--lx', (cx + (e.clientX - r.left - cx) / s).toFixed(1) + 'px');
      frameEl.style.setProperty('--ly', (cy + (e.clientY - r.top - cy) / s).toFixed(1) + 'px');
      frameEl.style.setProperty('--lo', 1);
    });
    frameEl.addEventListener('pointerleave', () => frameEl.style.setProperty('--lo', 0));
  }
  let rt = null;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (heroP < 0.02) draw(); }, 200); });
  return { draw, get ready() { return ready; } };
})();

/* the subtitle types itself once, then the caret fades */
function typeSub() {
  if (!heroSub) return;
  const tx = $('.tx', heroSub), full = heroSub.dataset.text;
  heroSub.classList.add('typing');
  let i = 0;
  const tick = () => { tx.textContent = full.slice(0, ++i); if (i < full.length) setTimeout(tick, 32); else setTimeout(() => heroSub.classList.add('done'), 1500); };
  tick();
}

new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; if (!pixels) return; heroVisible ? pixels.run() : pixels.halt(); }).observe(stage);
document.addEventListener('visibilitychange', () => { tabVisible = !document.hidden; if (!pixels) return; tabVisible ? pixels.run() : pixels.halt(); });

function heroFrame(p) {
  heroP = p;
  const vw = innerWidth, vh = innerHeight, e = 1 - Math.pow(1 - cl(p / .65), 3), m = vw < 700;
  const w0 = Math.min(vw * (m ? .8 : .4), vh * .74 * .75), h0 = vh * (m ? .62 : .74);
  const set = (k, v) => stage.style.setProperty(k, v);
  set('--w', lerp(w0, vw, e) + 'px'); set('--h', lerp(h0, vh, e) + 'px'); set('--rad', lerp(28, 0, e) + 'px'); set('--ty', lerp(-46, -50, e) + '%');
  set('--s', lerp(1.1, 1, e)); set('--dimv', lerp(0, .5, cl((p - .4) / .35)));
  set('--no', 1 - cl(p / .3)); set('--to', cl((p - .5) / .28));
  if (p > 0.02) frameEl.style.setProperty('--lo', 0);
  pixels && pixels.setDissolve(cl(p / .32));
}

/* ------------------------------------------------------------------ GSAP motion layer */
if (!motion) { $$('[data-split]').forEach(h => h.classList.add('split-ready')); return; }

gsap.registerPlugin(ScrollTrigger);
if (window.SplitText) gsap.registerPlugin(SplitText);

// Lenis smooth scroll, driven by GSAP's ticker
if (window.Lenis) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// hero opening: the ASCII photo compiles into the real one, then the name assembles. Scrolling never waits for it.
ScrollTrigger.create({ trigger: hero, start: 'top top', end: 'bottom bottom', onUpdate: s => heroFrame(s.progress), onRefresh: s => heroFrame(s.progress) });
heroFrame(0);
Promise.race([
  Promise.all([heroImg.decode ? heroImg.decode().catch(() => {}) : 0, document.fonts ? document.fonts.load('900 100px Geist').catch(() => {}) : 0]),
  new Promise(r => setTimeout(r, 1500))
]).then(() => {
  ascii && ascii.draw();
  const compile = !!(ascii && ascii.ready && heroP < 0.02);
  if (compile) frameEl.dataset.mode = 'compile';
  root.classList.add('hero-go');
  const tl = gsap.timeline();
  if (compile) tl.fromTo(frameEl, { '--cp': -0.12 }, { '--cp': 1.12, duration: 1.4, ease: 'power2.inOut', onComplete: () => { frameEl.dataset.mode = finePointer ? 'lens' : 'off'; } }, 0.45);
  tl.call(() => pixels && pixels.start(), null, compile ? 1.5 : 0.6);
  tl.call(typeSub, null, compile ? 2.6 : 1.7);
});

// split headings
$$('[data-split]').forEach(h => {
  if (!window.SplitText || h.querySelector('.grad')) {
    h.classList.add('split-ready');
    gsap.from(h, { y: 40, opacity: 0, filter: 'blur(12px)', duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    return;
  }
  SplitText.create(h, {
    type: 'lines,words', mask: 'lines', linesClass: 'split-line', autoSplit: true,
    onSplit: self => { h.classList.add('split-ready'); return gsap.from(self.words, { yPercent: 115, duration: 1.1, ease: 'expo.out', stagger: .045, scrollTrigger: { trigger: h, start: 'top 88%', once: true } }); }
  });
});

// light bands open like a lid
$$('#work, #web').forEach(b => {
  gsap.fromTo(b, { clipPath: 'inset(0% 3% 0% 3% round 44px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: b, start: 'top bottom', end: 'top 35%', scrub: true } });
});

// portal tilt-in + portal content
const portalWin = $('#portal');
gsap.fromTo(portalWin, { '--rx': '24deg', '--sc': .88 }, { '--rx': '0deg', '--sc': 1, ease: 'none', scrollTrigger: { trigger: '#portalDemo', start: 'top bottom', end: 'top 25%', scrub: true } });
gsap.from('.win.admin', { x: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '#portalDemo', start: 'top 70%', once: true } });

// generic entrance for blocks (one orchestrated reveal per group, not every element)
const reveal = (targets, trigger, vars = {}) => {
  // fromTo with explicit end values: a CSS opacity transition on the target can't corrupt the end state
  const { y = 50, rotateX, ...rest } = vars;
  const from = { y, opacity: 0 }, to = { y: 0, opacity: 1 };
  if (rotateX != null) { from.rotateX = rotateX; to.rotateX = 0; }
  return gsap.fromTo(targets, from, Object.assign(to, { duration: 1.1, ease: 'expo.out', stagger: .08, clearProps: 'transform,opacity', scrollTrigger: { trigger, start: 'top 82%', once: true } }, rest));
};
reveal('.facts .fact', '.facts');
reveal('#work .lede, #work .pts li, #work .stack, #work .more-btn, #work .badge', '.portal-grid', { stagger: .06 });
reveal('#ai .lede', '#ai .lede');
reveal('#trio .tcard', '#trio', { y: 80, rotateX: -12 });
reveal('#projects .work-head .lede, #jump a', '#jump', { stagger: .04 });
reveal('#dlGrid .dtile', '#dlGrid', { y: 70 });
reveal('#bento .btile', '#bento', { y: 70 });
reveal('#mlGrid .mtile', '#mlGrid', { y: 40, stagger: { each: .04, grid: 'auto', from: 'start' } });
$$('.sys-col').forEach(c => reveal($$('.tcard, h3', c), c, { y: 60 }));
reveal('#teaching .lede', '#teaching .lede');
reveal('#teaching .fact, #syl li', '.teach-grid', { y: 30 });
gsap.fromTo('#room', { '--rx': '18deg', '--sc': .9 }, { '--rx': '0deg', '--sc': 1, ease: 'none', scrollTrigger: { trigger: '#room', start: 'top bottom', end: 'top 30%', scrub: true } });
reveal('.tl li', '.tl', { y: 30, stagger: .1 });
reveal('.side h3, .side li', '.side', { y: 20, stagger: .03 });
reveal('#contact .lede, #contact .actions, #contact .contact-card', '#contact .actions', { y: 30 });
reveal('#storyScene .lede, #storyScene .kicker', '#storyScene .lede', { y: 30 });
reveal('#skills .lede', '#skills .lede');
layerEls.forEach(l => reveal($$('.layer-h, .chip', l), l, { y: 18, duration: .8, stagger: .008, scrollTrigger: { trigger: l, start: 'top 88%', once: true } }));
reveal('#around .group, #around h3', '#around', { y: 18, stagger: .05 });

// photo parallax
$$('[data-par]').forEach(img => gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));

// desktop-only pinned scenes
const mm = gsap.matchMedia();
mm.add('(min-width: 861px)', () => {
  // RAG pipeline: pin and walk a query through it
  ScrollTrigger.create({ trigger: '#rag', start: 'center 55%', end: '+=110%', pin: true, scrub: true, onUpdate: s => setRag(s.progress), onLeaveBack: () => setRag(0) });
  // automation: vertical scroll becomes horizontal travel
  const sec = $('#automation'), rail = $('#autoRail');
  const dist = () => Math.max(0, rail.scrollWidth - innerWidth);
  sec.classList.add('pinned');
  const tw = gsap.to(rail, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1 } });
  return () => { sec.classList.remove('pinned'); tw.revert(); };
});

/* custom cursor */
if (finePointer) {
  root.classList.add('has-cursor');
  const cur = $('#cursor'), lbl = $('.ring span', cur);
  const xr = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' }), yr = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
  const dot = $('.dot', cur);
  addEventListener('pointermove', e => { xr(e.clientX); yr(e.clientY); gsap.set(dot, { x: e.clientX - gsap.getProperty(cur, 'x'), y: e.clientY - gsap.getProperty(cur, 'y') }); }, { passive: true });
  document.addEventListener('pointerover', e => {
    const t = e.target.closest && e.target.closest('a, button, [data-open], .seg button');
    cur.classList.toggle('big', !!t);
    const isOpen = !!(t && t.dataset && t.dataset.cursor === 'open');
    cur.classList.toggle('label', isOpen); lbl.textContent = 'Open';
  });
  addEventListener('pointerdown', () => cur.classList.add('down')); addEventListener('pointerup', () => cur.classList.remove('down'));
  document.addEventListener('pointerleave', () => gsap.to(cur, { opacity: 0, duration: .2 })); document.addEventListener('pointerenter', () => gsap.to(cur, { opacity: 1, duration: .2 }));

  // magnetic buttons
  document.addEventListener('pointermove', e => {
    const m = e.target.closest && e.target.closest('.magnetic');
    $$('.magnetic.pulled').forEach(x => { if (x !== m) { x.classList.remove('pulled'); gsap.to(x, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }); } });
    if (!m) return;
    const r = m.getBoundingClientRect();
    m.classList.add('pulled');
    gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .4, ease: 'power3.out' });
  }, { passive: true });

  // 3D tilt cards follow the mouse
  document.addEventListener('pointermove', e => {
    const c = e.target.closest && e.target.closest('.tcard');
    $$('.tcard.tilting').forEach(x => { if (x !== c) { x.classList.remove('tilting'); x.style.setProperty('--tx', '0deg'); x.style.setProperty('--ty', '0deg'); } });
    if (!c) return;
    const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    c.classList.add('tilting');
    c.style.setProperty('--ty', ((px - .5) * 14).toFixed(2) + 'deg'); c.style.setProperty('--tx', ((.5 - py) * 12).toFixed(2) + 'deg');
    c.style.setProperty('--mx', (px * 100).toFixed(1) + '%'); c.style.setProperty('--my', (py * 100).toFixed(1) + '%');
  }, { passive: true });
}

// layout settles after fonts and images
const refresh = () => ScrollTrigger.refresh();
document.fonts && document.fonts.ready.then(refresh);
addEventListener('load', refresh);
})();
