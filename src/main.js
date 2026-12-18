import gsap from 'gsap';
import { createStage3D } from './scene3d.js';

// Real CV data for interactive Role Switcher (Frame 03) & Skill Switcher (Frame 06)
const ROLES = [
  {
    idx: '01',
    title: 'Software Tester',
    org: 'Data Media Informatika',
    period: 'Nov 2026 – Sekarang',
    tag: 'Quality Assurance',
    points: [
      'Melaksanakan pengujian fungsional web app pada 4 role berbeda dengan simulasi 20+ akun user untuk memverifikasi kesesuaian fitur, hak akses, dan alur sistem sebelum rilis.',
      'Menyusun dokumentasi penggunaan (manual book) terstruktur untuk seluruh 4 role sebagai panduan operasional pengguna dan tim terkait.',
    ],
    metrics: [['4 role', 'Hak akses diuji'], ['20+ akun', 'Simulasi user'], ['4 buku', 'Manual operasional']],
  },
  {
    idx: '02',
    title: 'Web Development',
    org: 'AZ Law Office',
    period: 'Okt 2026 – Des 2026',
    tag: 'Web, Database & SEO',
    points: [
      'Mengelola 3+ website perusahaan, merancang ulang situs dari WordPress ke PHP kustom, memperbaiki bug/error, serta memulihkan situs yang terdampak peretasan injeksi spam ilegal melalui pembersihan database.',
      'Mengelola basis data 650+ peserta (pendaftaran mediator, pembaruan data, pelatihan) serta memublikasikan 20+ artikel dan pustaka untuk optimasi on-page SEO.',
    ],
    metrics: [['3+ situs', 'WP → PHP kustom'], ['650+ data', 'Basis data peserta'], ['20+ artikel', 'On-page SEO']],
  },
  {
    idx: '03',
    title: 'Asisten Dosen – Statistics for Business',
    org: 'Universitas Pakuan',
    period: 'Okt 2026 – Des 2026',
    tag: 'Data & Statistik',
    points: [
      'Membimbing 50+ mahasiswa S1 Bisnis Digital dalam praktikum pengolahan data dan analisis statistik bisnis menggunakan IBM SPSS.',
      'Mengevaluasi ketepatan interpretasi dan kualitas laporan output praktikum mahasiswa.',
    ],
    metrics: [['50+ mhs', 'Praktikum dibimbing'], ['IBM SPSS', 'Statistik bisnis']],
  },
  {
    idx: '04',
    title: 'Business Development',
    org: 'Sejenak Space by MOVA by Sparta Experience',
    period: 'Okt 2026 – Des 2026',
    tag: 'Kemitraan & Event',
    points: [
      'Mengelola outreach kemitraan brand dan mengamankan 5+ sponsor (product sampling, goodie bag, booth, doorprize) dengan total nilai ±Rp3,5 juta.',
      'Mendukung rangkaian event yoga & wellness di 4+ lokasi wilayah Sentul & Jakarta: Damar Langit, Racquet Club Sentul, Taman Budaya Sentul City, dan Land\'s End PIK.',
    ],
    metrics: [['5+ sponsor', 'Outreach brand'], ['±Rp3,5 jt', 'Nilai kemitraan'], ['4+ lokasi', 'Sentul – Jakarta']],
  },
  {
    idx: '05',
    title: 'Accounting Staff',
    org: 'Puraka (Pusat Hukum & Resolusi Konflik)',
    period: '2024 – 2025',
    tag: 'Akuntansi & Pelaporan',
    points: [
      'Merancang struktur 50+ akun keuangan (Chart of Accounts) sesuai standar SAK serta membangun buku pembantu piutang dan utang organisasi.',
      'Mengonversi data mentah mutasi debit/kredit bank dan catatan utang menjadi rangkaian laporan keuangan bulanan & tahunan utuh untuk periode 3 tahun (termasuk Laporan Posisi Keuangan).',
      'Menganalisis kondisi keuangan berkala guna mendukung evaluasi kesehatan finansial bagi manajemen.',
    ],
    metrics: [['50+ COA', 'Standar SAK'], ['3 tahun', 'Laporan lengkap']],
  },
];

const SKILLS = [
  { name: 'Analisis Data & Statistik', tools: 'R (RStudio, Colab) · SQL (MySQL/MariaDB) · IBM SPSS · Power BI · Looker Studio · Excel / Sheets', note: 'Fondasi pengolahan dataset besar, uji statistik bisnis, hingga pemodelan klasifikasi.' },
  { name: 'Pengembangan Web & Desain', tools: 'HTML · CSS · JavaScript · PHP · WordPress (Elementor) · cPanel · VPS · On-page SEO', note: 'Membangun web dari nol, migrasi ke PHP kustom, pemulihan database, hingga optimasi pencarian.' },
  { name: 'Sistem, ERP & Otomasi', tools: 'MYOB · Desain ERD & Database Relasional · n8n · Software Testing (QA) · AI Automation · PRD & Wireframing', note: 'Menghubungkan alur bisnis, pencatatan otomatis berbasis AI/OCR, dan pengujian multi-role.' },
  { name: 'Bisnis & Operasional', tools: 'Sponsorship Outreach · Negosiasi · Public Speaking · Koordinasi Event · Administrasi Akuntansi · Analisis Pasar Modal (IDX)', note: 'Menjembatani hasil analisis teknis dengan keputusan bisnis, komunikasi forum, dan mitra brand.' },
];

const FRAME_DURATIONS = [7, 7, 10, 9, 7, 6, 5]; // 51s full showreel
const TOTAL_SEC = FRAME_DURATIONS.reduce((a, b) => a + b, 0);

const canvas = document.getElementById('stage3d');
const stage3d = createStage3D(canvas);

const frames = [...document.querySelectorAll('.frame')];
const segs = [...document.querySelectorAll('.tl-seg')];
const navLinks = [...document.querySelectorAll('.nav-jump')];
const wipe = document.getElementById('wipe');
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const timecodeEl = document.getElementById('timecode');
const frameCodeEl = document.getElementById('frame-code');

let current = 0;
let transitioning = false;
let playing = false;
let elapsedInFrame = 0;
let activeRole = 0;
let activeSkill = 0;

// ---------- Render Role Detail (Frame 03) ----------
const roleTabsEl = document.getElementById('role-tabs');
const roleBodyEl = document.getElementById('role-body');

function selectRole(idx, animate = true) {
  activeRole = idx;
  const r = ROLES[idx];
  [...roleTabsEl.children].forEach((b, i) => b.classList.toggle('active', i === idx));
  stage3d.setRole(idx);

  const html = `
    <div class="role-head">
      <div><span class="badge">${r.tag}</span><h3>${r.title}</h3><div class="role-org">${r.org}</div></div>
      <span class="role-period">${r.period}</span>
    </div>
    <ul class="role-points">${r.points.map(p => `<li>${p}</li>`).join('')}</ul>
    <div class="role-metrics">${r.metrics.map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join('')}</div>
  `;
  if (!animate) { roleBodyEl.innerHTML = html; return; }
  gsap.to(roleBodyEl, {
    opacity: 0, y: 8, duration: 0.16, ease: 'power1.in',
    onComplete: () => {
      roleBodyEl.innerHTML = html;
      gsap.fromTo(roleBodyEl, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
    },
  });
}

roleTabsEl.addEventListener('click', e => {
  const btn = e.target.closest('button[data-role]');
  if (!btn) return;
  selectRole(Number(btn.dataset.role));
});
selectRole(0, false);

// ---------- Interactive 3D KNN Slider (Frame 04) ----------
const kSlider = document.getElementById('k-slider');
const kValEl = document.getElementById('k-val');
const kLowEl = document.getElementById('k-low');
const kHighEl = document.getElementById('k-high');
const kVerdictEl = document.getElementById('k-verdict');

function applyK(val) {
  const res = stage3d.setK(val);
  kSlider.value = res.k;
  kValEl.textContent = res.k;
  kLowEl.textContent = `${res.low} tetangga`;
  kHighEl.textContent = `${res.high} tetangga`;
  const safe = res.low >= res.high;
  kVerdictEl.textContent = safe ? 'Risiko Rendah (Layak)' : 'Risiko Tinggi (Perlu Tinjauan)';
  kVerdictEl.classList.toggle('warn', !safe);
}
kSlider.addEventListener('input', e => applyK(Number(e.target.value)));
applyK(9);

// ---------- Interactive Skill Cluster Switcher (Frame 06) ----------
const skillTabsEl = document.getElementById('skill-tabs');
const skillDetailEl = document.getElementById('skill-detail');

function selectSkill(idx) {
  activeSkill = idx;
  const sk = SKILLS[idx];
  [...skillTabsEl.children].forEach((b, i) => b.classList.toggle('active', i === idx));
  stage3d.setSkill(idx);
  skillDetailEl.innerHTML = `<div class="skill-tools">${sk.tools}</div><p class="skill-note">${sk.note}</p>`;
  gsap.fromTo(skillDetailEl, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' });
}
skillTabsEl.addEventListener('click', e => {
  const btn = e.target.closest('button[data-skill]');
  if (!btn) return;
  selectSkill(Number(btn.dataset.skill));
});
selectSkill(0);

// ---------- Frame 05 Animated SVG Motion Loops ----------
let svgLoops = [];
function startFrame5Motion() {
  stopFrame5Motion();
  // Pulse packets traveling through ERP & Cent AI SVG flows
  const packets = document.querySelectorAll('#frame-4 .svg-packet');
  packets.forEach((el, i) => {
    const startX = Number(el.dataset.x0 || 24);
    const endX = Number(el.dataset.x1 || 296);
    svgLoops.push(gsap.fromTo(el, { attr: { cx: startX } }, {
      attr: { cx: endX }, duration: 2.2 + i * 0.35, repeat: -1, ease: 'none',
    }));
  });
  // Animated UX validation bar fill (33 responden)
  const uxBar = document.getElementById('ux-bar');
  if (uxBar) {
    svgLoops.push(gsap.fromTo(uxBar, { scaleX: 0 }, { scaleX: 1, duration: 1.1, delay: 0.3, ease: 'power3.out', transformOrigin: 'left center' }));
  }
}
function stopFrame5Motion() {
  svgLoops.forEach(t => t.kill());
  svgLoops = [];
}

// Ensure animations stay synchronized with real wall-clock time even on lower-FPS GPUs
gsap.ticker.lagSmoothing(0);

// ---------- Choreographed Frame-to-Frame Transitions ----------
let activeTl = null;

function animateFrameIn(idx, dir) {
  const f = frames[idx];
  const els = f.querySelectorAll('[data-anim]');
  gsap.killTweensOf(els);
  gsap.fromTo(els,
    { opacity: 0, y: dir >= 0 ? 20 : -20 },
    { opacity: 1, y: 0, duration: 0.48, stagger: 0.055, delay: 0.08, ease: 'power3.out' }
  );

  // Count-up stat numbers on Hero (Frame 0)
  if (idx === 0) {
    f.querySelectorAll('[data-count]').forEach(el => {
      const target = parseFloat(el.dataset.count);
      const dec = Number(el.dataset.dec || 0);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 0.85, delay: 0.15, ease: 'power2.out',
        onUpdate: () => {
          el.textContent = dec ? obj.v.toFixed(dec).replace('.', ',') : Math.round(obj.v);
        },
      });
    });
  }
  if (idx === 4) startFrame5Motion(); else stopFrame5Motion();
}

function goToFrame(nextIdx, { fromAuto = false } = {}) {
  const target = Math.max(0, Math.min(frames.length - 1, nextIdx));
  if (target === current && !fromAuto) return;

  if (activeTl) {
    activeTl.kill();
    activeTl = null;
  }
  gsap.set(wipe, { scaleX: 0 });
  elapsedInFrame = 0;

  const prev = current;
  const dir = target >= prev ? 1 : -1;
  current = target;

  // Update active timeline & nav states immediately
  segs.forEach((s, i) => {
    s.classList.toggle('active', i === current);
    s.classList.toggle('done', i < current);
    const fill = s.querySelector('.tl-fill');
    if (fill) fill.style.transform = `scaleX(${i < current ? 1 : 0})`;
  });
  navLinks.forEach(a => a.classList.toggle('active', Number(a.dataset.jump) === current));
  frameCodeEl.textContent = `0${current + 1} / 0${frames.length}`;

  // Move Three.js 3D camera & switch 3D centerpiece cleanly
  stage3d.goTo(current);

  const outEl = frames[prev];
  const inEl = frames[current];

  if (prev !== current) {
    frames.forEach((el, i) => {
      if (i !== prev && i !== current) { el.classList.remove('is-active'); gsap.set(el, { opacity: 0 }); }
    });
    activeTl = gsap.timeline({ onComplete: () => { activeTl = null; } });
    activeTl
      .to(outEl, { opacity: 0, y: dir > 0 ? -16 : 16, duration: 0.22, ease: 'power2.in' }, 0)
      .fromTo(wipe, { scaleX: 0, transformOrigin: dir > 0 ? 'left center' : 'right center' },
        { scaleX: 1, duration: 0.20, ease: 'power2.inOut' }, 0.02)
      .add(() => {
        outEl.classList.remove('is-active');
        outEl.scrollTop = 0;
        inEl.classList.add('is-active');
        inEl.scrollTop = 0;
        gsap.set(inEl, { opacity: 1, y: 0 });
        animateFrameIn(current, dir);
      }, 0.22)
      .to(wipe, { scaleX: 0, transformOrigin: dir > 0 ? 'right center' : 'left center', duration: 0.24, ease: 'power2.out' }, 0.23);
  } else {
    inEl.classList.add('is-active');
    gsap.set(inEl, { opacity: 1, y: 0 });
    animateFrameIn(current, 1);
  }

  updateTimecode();
}

// ---------- Video Timeline Engine (Play / Pause / Scrub / Timecode) ----------
function fmtTime(sec) {
  const s = Math.max(0, Math.min(TOTAL_SEC, Math.floor(sec)));
  return `00:${String(s).padStart(2, '0')}`;
}

function updateTimecode() {
  let prior = 0;
  for (let i = 0; i < current; i++) prior += FRAME_DURATIONS[i];
  timecodeEl.textContent = `${fmtTime(prior + elapsedInFrame)} / ${fmtTime(TOTAL_SEC)}`;
}

function setPlaying(state) {
  playing = state;
  lastTick = performance.now();
  playBtn.setAttribute('aria-pressed', String(playing));
  playBtn.innerHTML = playing
    ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg><span>Jeda</span>'
    : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg><span>Putar</span>';
}

playBtn.addEventListener('click', () => {
  if (!playing && current === frames.length - 1 && elapsedInFrame >= FRAME_DURATIONS[current] - 0.2) {
    goToFrame(0);
  }
  setPlaying(!playing);
});
document.getElementById('hero-play')?.addEventListener('click', () => {
  setPlaying(true);
  if (current === 0) goToFrame(1);
});
document.getElementById('replay-all')?.addEventListener('click', () => {
  goToFrame(0);
  setPlaying(true);
});

prevBtn.addEventListener('click', () => { setPlaying(false); goToFrame(current - 1); });
nextBtn.addEventListener('click', () => { setPlaying(false); goToFrame(current + 1); });

segs.forEach((seg, i) => seg.addEventListener('click', () => { setPlaying(false); goToFrame(i); }));
navLinks.forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  setPlaying(false);
  goToFrame(Number(a.dataset.jump));
}));

// Mouse wheel debounced frame step (respects inner scroll on compact screens)
let wheelLock = 0;
window.addEventListener('wheel', e => {
  if (Math.abs(e.deltaY) < 24) return;
  const active = frames[current];
  const canScrollDown = active.scrollTop + active.clientHeight < active.scrollHeight - 4;
  const canScrollUp = active.scrollTop > 4;
  if (e.deltaY > 0 && canScrollDown) return;
  if (e.deltaY < 0 && canScrollUp) return;

  const now = performance.now();
  if (now - wheelLock < 720) return;
  wheelLock = now;
  setPlaying(false);
  goToFrame(current + (e.deltaY > 0 ? 1 : -1));
}, { passive: true });

// Keyboard shortcuts (Space = Play/Pause, Arrows = Next/Prev)
window.addEventListener('keydown', e => {
  if (e.target.closest('input, textarea')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
    e.preventDefault(); setPlaying(false); goToFrame(current + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
    e.preventDefault(); setPlaying(false); goToFrame(current - 1);
  } else if (e.key === ' ') {
    e.preventDefault(); setPlaying(!playing);
  }
});

// Touch horizontal swipe on mobile
let touchX = 0, touchY = 0;
window.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; }, { passive: true });
window.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    setPlaying(false);
    goToFrame(current + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

// Playback ticker: real wall-clock elapsed time + live sub-choreography in Frames 03, 04, 06
let lastTick = performance.now();
function playbackLoop(now) {
  requestAnimationFrame(playbackLoop);
  const dt = Math.min(0.5, Math.max(0, (now - lastTick) / 1000));
  lastTick = now;

  if (playing) {
    const dur = FRAME_DURATIONS[current];
    elapsedInFrame += dt;
    const pct = Math.min(1, elapsedInFrame / dur);
    const fill = segs[current]?.querySelector('.tl-fill');
    if (fill) fill.style.transform = `scaleX(${pct})`;
    updateTimecode();

    if (current === 2) {
      const wanted = Math.min(4, Math.floor(pct * 5));
      if (wanted !== activeRole) selectRole(wanted);
    }
    if (current === 3) {
      const kSteps = [5, 9, 15, 9];
      const wantedK = kSteps[Math.min(3, Math.floor(pct * 4))];
      if (Number(kSlider.value) !== wantedK) applyK(wantedK);
    }
    if (current === 5) {
      const wantedS = Math.min(3, Math.floor(pct * 4));
      if (wantedS !== activeSkill) selectSkill(wantedS);
    }

    if (elapsedInFrame >= dur) {
      if (current < frames.length - 1) goToFrame(current + 1, { fromAuto: true });
      else setPlaying(false);
    }
  }
}

window.addEventListener('resize', () => stage3d.resize());

// Initial entrance on Frame 01
frames[0].classList.add('is-active');
animateFrameIn(0, 1);
updateTimecode();
requestAnimationFrame(playbackLoop);

// Expose test hooks cleanly for verification
window.__portfolio = { goToFrame, selectRole, applyK, selectSkill, setPlaying, getState: () => ({ current, playing, activeRole, activeSkill, k: Number(kSlider.value), webgl: stage3d.ok }) };
