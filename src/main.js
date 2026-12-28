import gsap from 'gsap';
import { createAmbient3D } from './scene3d.js';

gsap.ticker.lagSmoothing(0);

// ---------- Scroll-Driven Sculta 3D Stage ----------
const stageCanvas = document.getElementById('stage3d');
const stagePillEl = document.getElementById('stage-pill');
const ambient3d = createAmbient3D(stageCanvas, {
  onStageChange: label => {
    if (stagePillEl) stagePillEl.textContent = `SCULTA 3D · ${label}`;
  },
});

window.addEventListener('resize', () => ambient3d.resize());

// ---------- Top Scroll Progress Bar & Sticky Header State ----------
const headerEl = document.getElementById('site-header');
const scrollBarEl = document.getElementById('scroll-progress');

function updateScrollUI() {
  const scrollY = window.scrollY || 0;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.max(0, Math.min(1, scrollY / maxScroll));
  if (scrollBarEl) scrollBarEl.style.transform = `scaleX(${pct})`;
  if (headerEl) headerEl.classList.toggle('is-scrolled', scrollY > 18);
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('resize', updateScrollUI, { passive: true });
updateScrollUI();

// ---------- Mobile Navigation Toggle ----------
const menuBtn = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

function closeMobileMenu() {
  if (!menuBtn || !navMenu) return;
  menuBtn.setAttribute('aria-expanded', 'false');
  navMenu.classList.remove('is-open');
}

if (menuBtn && navMenu) {
  menuBtn.addEventListener('click', () => {
    const next = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', String(next));
    navMenu.classList.toggle('is-open', next);
  });
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobileMenu();
  });
}

// ---------- Scroll-Spy Active Navigation Link ----------
const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const observedSections = navLinks
  .map(a => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

function setActiveNav(id) {
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
  });
}

if ('IntersectionObserver' in window && observedSections.length) {
  const spy = new IntersectionObserver(
    entries => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target?.id) {
        setActiveNav(visible[0].target.id);
      }
    },
    { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.45] }
  );
  observedSections.forEach(sec => spy.observe(sec));
}

// ---------- Category Filter for All 18 Projects ----------
const filterBtns = [...document.querySelectorAll('#project-filters [data-filter]')];
const projectCards = [...document.querySelectorAll('#projects-grid [data-cat]')];
const projectCountEl = document.getElementById('project-visible-count');
let activeFilter = 'all';

function setFilter(cat, animate = true) {
  activeFilter = cat || 'all';
  filterBtns.forEach(btn => {
    const isMatch = btn.dataset.filter === activeFilter;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', String(isMatch));
  });

  const shown = [];
  projectCards.forEach(card => {
    const match = activeFilter === 'all' || card.dataset.cat === activeFilter;
    card.hidden = !match;
    card.classList.toggle('is-filtered-out', !match);
    if (match) {
      card.classList.add('is-revealed');
      shown.push(card);
    }
  });

  if (projectCountEl) {
    const total = projectCards.length;
    projectCountEl.textContent =
      activeFilter === 'all'
        ? `Menampilkan ${shown.length} proyek`
        : `Menampilkan ${shown.length} dari ${total} proyek`;
  }

  if (animate && shown.length) {
    gsap.fromTo(
      shown,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.32, stagger: 0.025, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }
  updateScrollUI();
  ambient3d.resize();
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter, true));
});
setFilter('all', false);

// ---------- Interactive SVG kNN Credit Risk Classifier ----------
const knnSvg = document.getElementById('knn-svg');
const kSlider = document.getElementById('k-slider');
const kValEl = document.getElementById('k-val');
const kVerdictEl = document.getElementById('k-verdict');

let seed = 91;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const KNN_PTS = [];
for (let i = 0; i < 48; i++) {
  const high = i < 19;
  const cx = high ? 196 : 104;
  const cy = high ? 48 : 96;
  const x = Math.max(20, Math.min(280, cx + (rand() + rand() - 1) * 86));
  const y = Math.max(16, Math.min(128, cy + (rand() + rand() - 1) * 50));
  KNN_PTS.push({ x, y, high });
}
const Q = { x: 152, y: 74 };
const KNN_SORTED = KNN_PTS.map(p => ({ ...p, d: Math.hypot(p.x - Q.x, p.y - Q.y) })).sort((a, b) => a.d - b.d);

function renderKnnSvg(kVal) {
  if (!knnSvg || !kSlider || !kValEl || !kVerdictEl) return;
  const k = Math.max(1, Math.min(21, Math.round(kVal)));
  const r = KNN_SORTED[k - 1].d + 5;
  let low = 0;
  let high = 0;
  let lines = '';
  for (let i = 0; i < k; i++) {
    const p = KNN_SORTED[i];
    if (p.high) high++;
    else low++;
    lines += `<line x1="${Q.x}" y1="${Q.y}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#1d4e89" stroke-opacity=".42" stroke-width="1"/>`;
  }
  const dots = KNN_PTS.map(
    p =>
      `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.4" fill="${
        p.high ? '#c84b31' : '#58606e'
      }" fill-opacity="${p.high ? '.86' : '.70'}"/>`
  ).join('');

  knnSvg.innerHTML = `
    <line x1="16" y1="134" x2="288" y2="134" stroke="#141518" stroke-opacity=".14"/>
    <line x1="16" y1="12" x2="16" y2="134" stroke="#141518" stroke-opacity=".14"/>
    <circle cx="${Q.x}" cy="${Q.y}" r="${r.toFixed(1)}" fill="#1d4e89" fill-opacity=".08" stroke="#1d4e89" stroke-opacity=".55" stroke-dasharray="3 3"/>
    ${lines}
    ${dots}
    <circle cx="${Q.x}" cy="${Q.y}" r="5.5" fill="#1d4e89" stroke="#fff" stroke-width="2"/>
  `;
  kSlider.value = String(k);
  kValEl.textContent = String(k);
  const safe = low >= high;
  kVerdictEl.textContent = `${low} rendah · ${high} tinggi → ${safe ? 'Layak' : 'Risiko tinggi'}`;
  kVerdictEl.classList.toggle('warn', !safe);
}

if (kSlider) {
  kSlider.addEventListener('input', e => renderKnnSvg(Number(e.target.value)));
  renderKnnSvg(9);
}

// ---------- Interactive Skill Radar Synced With All 4 Visible Cards ----------
const SKILL_PROFILES = [
  { name: 'Analisis Data & Statistik', vals: [94, 76, 84, 82] },
  { name: 'Pengembangan Web & Desain', vals: [76, 94, 82, 76] },
  { name: 'Sistem, ERP & Otomasi', vals: [84, 80, 95, 78] },
  { name: 'Finance, Bisnis & Operasional', vals: [80, 72, 78, 93] },
];

const skillCards = [...document.querySelectorAll('#skill-cards [data-skill]')];
const radarPoly = document.getElementById('radar-poly');
const radarCaptionEl = document.getElementById('radar-caption');
let activeSkill = 0;

function radarPoints(vals) {
  const cx = 140;
  const cy = 122;
  const R = 82;
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI]; // Top: Data, Right: Web, Bottom: ERP/QA, Left: Finance/Bisnis
  return vals
    .map((v, i) => {
      const rad = (v / 100) * R;
      return `${(cx + Math.cos(angles[i]) * rad).toFixed(1)},${(cy + Math.sin(angles[i]) * rad).toFixed(1)}`;
    })
    .join(' ');
}

function selectSkill(idx) {
  const safeIdx = Math.max(0, Math.min(SKILL_PROFILES.length - 1, Number(idx) || 0));
  activeSkill = safeIdx;
  const profile = SKILL_PROFILES[safeIdx];

  skillCards.forEach((card, i) => {
    const isAct = i === safeIdx;
    card.classList.toggle('is-active', isAct);
    card.setAttribute('aria-pressed', String(isAct));
  });

  if (radarCaptionEl) {
    radarCaptionEl.textContent = `Fokus klaster: ${profile.name}`;
  }

  if (radarPoly) {
    gsap.to(radarPoly, {
      attr: { points: radarPoints(profile.vals) },
      duration: 0.42,
      ease: 'power2.out',
    });
  }
}

skillCards.forEach(card => {
  const idx = Number(card.dataset.skill);
  card.addEventListener('click', () => selectSkill(idx));
  card.addEventListener('focus', () => selectSkill(idx));
  card.addEventListener('pointerenter', () => selectSkill(idx));
});
selectSkill(0);

// ---------- Gentle Below-the-Fold Scroll Reveals (Never Hides Visible Content) ----------
const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const revealEls = [...document.querySelectorAll('[data-reveal]')];

if (!reducedMotion && 'IntersectionObserver' in window) {
  const foldY = window.innerHeight * 0.98;
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('will-reveal');
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
  );

  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= foldY) {
      el.classList.add('is-revealed');
    } else {
      el.classList.add('will-reveal');
      revealObserver.observe(el);
    }
  });
} else {
  revealEls.forEach(el => el.classList.add('is-revealed'));
}

// ---------- Animate Foundation SVG Bars When Visible ----------
const eduBars = document.querySelectorAll('.edu-bar-rect');
if (!reducedMotion && eduBars.length && 'IntersectionObserver' in window) {
  const barObs = new IntersectionObserver(
    entries => {
      if (entries.some(e => e.isIntersecting)) {
        gsap.fromTo(
          eduBars,
          { scaleY: 0, transformOrigin: 'bottom center' },
          { scaleY: 1, duration: 0.68, stagger: 0.09, ease: 'power3.out' }
        );
        barObs.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  const chartBox = eduBars[0].closest('.edu-chart');
  if (chartBox) barObs.observe(chartBox);
}

// ---------- Subtle Animated Packets in Workflow SVGs ----------
if (!reducedMotion) {
  document.querySelectorAll('.svg-packet').forEach((el, i) => {
    const x0 = Number(el.dataset.x0 || 48);
    const x1 = Number(el.dataset.x1 || 236);
    gsap.fromTo(
      el,
      { attr: { cx: x0 } },
      { attr: { cx: x1 }, duration: 2.2 + i * 0.35, repeat: -1, ease: 'none' }
    );
  });
}

// ---------- Smooth Back-to-Top Helper ----------
document.getElementById('back-to-top')?.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
});

// Expose compact inspection API
window.__portfolio = {
  setFilter,
  renderKnnSvg,
  selectSkill,
  getState: () => ({
    filter: activeFilter,
    visibleProjects: projectCards.filter(c => !c.hidden).length,
    totalProjects: projectCards.length,
    activeSkill,
    k: kSlider ? Number(kSlider.value) : null,
    webgl: ambient3d.ok,
    scrollHeight: document.documentElement.scrollHeight,
    ...(ambient3d.getStatus ? ambient3d.getStatus() : {}),
  }),
};
