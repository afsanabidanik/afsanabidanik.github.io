'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;

// Theme (light / dark), remembered between visits
const themeBtn = $('#theme');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const paintTheme = () => { themeBtn.textContent = isDark() ? '☀️' : '🌙'; themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme'); };
themeBtn.onclick = () => { const next = isDark() ? 'light' : 'dark'; root.dataset.theme = next; try { localStorage.setItem('theme', next); } catch {} paintTheme(); };
paintTheme();

// Mobile menu
const menu = $('#menu'), nav = $('#nav');
const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
menu.onclick = () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); };
$$('#nav a').forEach(a => a.addEventListener('click', closeMenu));
addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

// Copy buttons + toast
let toastTimer;
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3000); };
const copy = async (text, msg) => { try { await navigator.clipboard.writeText(text); toast(msg || 'Copied.'); } catch { toast('Copy is not available here. Select the text and copy it directly.'); } };
$$('[data-copy]').forEach(b => b.onclick = () => copy(b.dataset.copy, b.dataset.msg));
$$('[data-copy-from]').forEach(b => b.onclick = () => copy($(b.dataset.copyFrom).textContent.trim().replace(/\s+/g, ' '), b.dataset.msg));
$('#year').textContent = new Date().getFullYear();

// Skills: click to see how I used it
const SKILLS = {
  'Languages & foundations': { 'Python': 'Machine learning experiments and research.', 'JavaScript': 'Interactive features in EMSync.', 'TypeScript': '', 'C#': 'The Water & Sewage Management System.', 'Java': 'My ATM Management System, built with Swing.', 'C / C++': 'My foundation for OOP and data structures.', 'SQL': 'Designing the database behind Water & Sewage.', 'HTML & CSS': 'The interface of EMSync.', 'OOP & DSA': 'Phitron recognized my results in this area.' },
  'Web & applications': { 'React': '', 'Next.js': '', 'React Native': '', 'PHP MVC': 'The architecture behind EMSync.', 'Windows Forms': 'The interface of Water & Sewage.', 'Backend Development': 'Behind both EMSync and Water & Sewage.' },
  'AI & data science': { 'PyTorch': 'Training and evaluating deep learning models.', 'Scikit-learn': 'Training and evaluating models in my research.', 'NumPy': 'Numerical work in my experiments.', 'Pandas': 'Exploring and cleaning data before modeling.', 'Feature Engineering': 'Preparing data for my ML models.', 'EDA': 'Understanding datasets before modeling.', 'Deep Learning': '' },
  'Databases & tools': { 'PostgreSQL': '', 'MySQL': '', 'MS SQL Server': 'The normalized database behind Water & Sewage.', 'Oracle DB': '', 'Git & GitHub': 'Where all my project source code lives.', 'Linux': '', 'Vercel': '', 'LaTeX': 'I learned it in an AIUB R&D Club workshop.', 'Arduino': 'Hands-on embedded experiments.' }
};
const box = $('#skill-groups'), note = $('#skill-note'), idle = note.textContent;
Object.entries(SKILLS).forEach(([group, items]) => {
  const row = document.createElement('div'), title = document.createElement('h3'), list = document.createElement('div');
  row.className = 'skill-row'; list.className = 'chips'; title.textContent = group;
  Object.entries(items).forEach(([name, used]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'chip'; b.textContent = name; b.setAttribute('aria-pressed', 'false');
    b.onclick = () => {
      const was = b.getAttribute('aria-pressed') === 'true';
      $$('.chip', box).forEach(c => c.setAttribute('aria-pressed', 'false'));
      if (was) { note.textContent = idle; return; }
      b.setAttribute('aria-pressed', 'true');
      const strong = document.createElement('strong'); strong.textContent = name + ': ';
      note.replaceChildren(strong, used || 'Part of my everyday toolkit.');
    };
    list.append(b);
  });
  row.append(title, list); box.append(row);
});

// Certificates, with an APA 7 style reference under each
const CERTS = [
  ['ICCA 2026 Research Presentation', 'ICCA 2026, AIUB', '2026-10-16', 'presentation', 'ICCA-2026-Presentation.pdf', 'ICCA-2026-Presentation-preview.png', 'Presented research on gestational diabetes prediction using a hybrid machine learning model.'],
  ['Data Structures & Algorithms', 'Phitron', '2026-03-09', 'recognition', 'Phitron-DSA-Recognition.pdf', 'Phitron-DSA-Recognition-preview.png', 'Recognition for outstanding results in data structures and algorithms.'],
  ['Getting Started with LaTeX', 'AIUB Research & Development Club', '2025-11-07', 'participation', 'LaTeX-Workshop.pdf', 'LaTeX-Workshop-preview.png', 'Webinar on writing, formatting, and compiling documents with LaTeX.'],
  ['From Idea to Paper', 'AIUB Research & Development Club, OSA', '2025-08-21', 'participation', 'Research-Writing-Workshop.png', 'Research-Writing-Workshop.png', 'Participation in a guided research writing workshop at AIUB.'],
  ['IT Essentials', 'Cisco Networking Academy', '2024-10-01', 'course completion', 'Cisco-IT-Essentials.pdf', 'Cisco-IT-Essentials-preview.png', 'Computer hardware, operating systems, networking, and foundational IT security.']
];
const esc = s => s.replace(/&/g, '&amp;');
$('#cert-grid').innerHTML = CERTS.map(([title, issuer, iso, kind, file, preview, text]) => {
  const d = new Date(iso + 'T00:00:00'), when = `${d.getFullYear()}, ${d.toLocaleString('en-US', { month: 'long' })} ${d.getDate()}`;
  const ext = file.split('.').pop().toUpperCase();
  return `<article class="cert"><a class="shot" href="assets/certificates/${file}" target="_blank" rel="noopener noreferrer" aria-label="Open ${esc(title)} certificate"><img src="assets/certificates/${preview}" alt="${esc(title)} certificate awarded to MD Afsan Abid" loading="lazy" decoding="async"></a><div class="cbody"><h3>${esc(title)}</h3><p>${esc(text)}</p><p class="apa">${esc(issuer)}. (${when}). <em>${esc(title)}</em> [Certificate of ${kind}].</p><div class="btns"><a class="btn small" href="assets/certificates/${file}" target="_blank" rel="noopener noreferrer">View</a><a class="btn small" href="assets/certificates/${file}" download>Download ${ext}</a></div></div></article>`;
}).join('');

// Highlight the current section in the menu
if ('IntersectionObserver' in window) {
  const links = $$('#nav a'), io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-30% 0px -60% 0px' });
  $$('main section[id]').forEach(s => io.observe(s));
}
