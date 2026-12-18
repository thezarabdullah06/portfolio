import gsap from 'gsap';
import { createAmbient3D } from './scene3d.js';

gsap.ticker.lagSmoothing(0);

// ---------- Real CV Data ----------
const ROLES = [
  {
    idx: '01',
    title: 'Software Tester',
    org: 'Data Media Informatika',
    period: 'Nov 2026 – Sekarang',
    tag: 'Quality Assurance',
    points: [
      'Melaksanakan pengujian fungsional web app pada 4 role berbeda dengan simulasi 20+ akun user untuk memverifikasi fitur, hak akses, dan alur sistem sebelum rilis.',
      'Menyusun dokumentasi penggunaan (manual book) terstruktur untuk seluruh 4 role sebagai panduan operasional tim dan pengguna.',
    ],
    metrics: [['4 role', 'Hak akses diuji'], ['20+ akun', 'Simulasi user'], ['4 buku', 'Manual book']],
  },
  {
    idx: '02',
    title: 'Web Development',
    org: 'AZ Law Office',
    period: 'Okt 2026 – Des 2026',
    tag: 'Web, Database & SEO',
    points: [
      'Mengelola 3+ website perusahaan, merancang ulang situs dari WordPress ke PHP kustom, memperbaiki bug/error, serta memulihkan situs dari peretasan injeksi spam ilegal melalui pembersihan database.',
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
      'Mengevaluasi ketepatan interpretasi dan laporan output praktikum mahasiswa.',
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
  {
    name: 'Analisis Data & Statistik',
    tools: 'R (RStudio, Colab) · SQL (MySQL/MariaDB) · IBM SPSS · Power BI · Looker Studio · Excel / Sheets',
    note: 'Mengolah dataset besar (32.581+ baris), uji statistik bisnis, dashboard KPI, hingga pemodelan klasifikasi.',
    radar: [92, 78, 84, 80], // Data, Web, Sistem/QA, Bisnis
  },
  {
    name: 'Pengembangan Web & Desain',
    tools: 'HTML · CSS · JavaScript · PHP · WordPress (Elementor) · cPanel · VPS · On-page SEO',
    note: 'Membangun web produksi (Sejenak Space, Istana Camera), migrasi WordPress ke PHP kustom, hingga recovery database.',
    radar: [78, 92, 82, 76],
  },
  {
    name: 'Sistem, ERP & Otomasi',
    tools: 'MYOB · Desain ERD & Database Relasional · n8n · Software Testing (QA) · AI Automation · PRD & Wireframing',
    note: 'Merancang alur ERP/BOM/3-way match, otomasi kas kecil via OCR + Gemini API, serta QA multi-role.',
    radar: [84, 80, 94, 78],
  },
  {
    name: 'Bisnis & Operasional',
    tools: 'Sponsorship Outreach · Negosiasi · Public Speaking · Koordinasi Event · Administrasi Akuntansi · Analisis Pasar Modal (IDX)',
    note: 'Menjembatani hasil analisis dengan keputusan bisnis, akuntansi standar SAK, dan negosiasi kemitraan brand.',
    radar: [80, 74, 78, 92],
  },
];

// Balanced 44s showreel timing across all 7 frames (ideal for LinkedIn feed video!)
const FRAME_DURATIONS = [6.5, 6.0, 7.5, 7.5, 7.0, 5.5, 4.0];
const TOTAL_SEC = FRAME_DURATIONS.reduce((a, b) => a + b, 0);

const canvas = document.getElementById('stage3d');
const ambient3d = createAmbient3D(canvas);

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
let playing = false;
let elapsedInFrame = 0;
let activeRole = 0;
let activeSkill = 0;
let activeTl = null;

// ---------- Frame 03 · Interactive 5-Role Timeline ----------
const roleRailEl = document.getElementById('role-rail');
const roleBodyEl = document.getElementById('role-body');

function selectRole(idx, animate = true) {
  activeRole = idx;
  const r = ROLES[idx];
  [...roleRailEl.children].forEach((b, i) => b.classList.toggle('active', i === idx));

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
    opacity: 0, x: 10, duration: 0.14, ease: 'power1.in',
    onComplete: () => {
      roleBodyEl.innerHTML = html;
      gsap.fromTo(roleBodyEl, { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.28, ease: 'power2.out' });
    },
  });
}
roleRailEl.addEventListener('click', e => {
  const btn = e.target.closest('button[data-role]');
  if (btn) selectRole(Number(btn.dataset.role));
});
selectRole(0, false);

// ---------- Frame 05 · Crisp Interactive SVG KNN Classifier (moved into 05!) ----------
const knnSvg = document.getElementById('knn-svg');
const kSlider = document.getElementById('k-slider');
const kValEl = document.getElementById('k-val');
const kVerdictEl = document.getElementById('k-verdict');

let seed = 91;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const KNN_PTS = [];
for (let i = 0; i < 48; i++) {
  const high = i < 19;
  const cx = high ? 178 : 96;
  const cy = high ? 48 : 88;
  const x = Math.max(20, Math.min(248, cx + (rand() + rand() - 1) * 76));
  const y = Math.max(16, Math.min(118, cy + (rand() + rand() - 1) * 46));
  KNN_PTS.push({ x, y, high });
}
const Q = { x: 138, y: 68 };
const KNN_SORTED = KNN_PTS.map(p => ({ ...p, d: Math.hypot(p.x - Q.x, p.y - Q.y) })).sort((a, b) => a.d - b.d);

function renderKnnSvg(kVal) {
  const k = Math.max(1, Math.min(21, Math.round(kVal)));
  const r = KNN_SORTED[k - 1].d + 5;
  let low = 0, high = 0;
  let lines = '';
  for (let i = 0; i < k; i++) {
    const p = KNN_SORTED[i];
    if (p.high) high++; else low++;
    lines += `<line x1="${Q.x}" y1="${Q.y}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke="#1d4e89" stroke-opacity=".42" stroke-width="1"/>`;
  }
  const dots = KNN_PTS.map(p =>
    `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.2" fill="${p.high ? '#c84b31' : '#58606e'}" fill-opacity="${p.high ? '.85' : '.68'}"/>`
  ).join('');

  knnSvg.innerHTML = `
    <line x1="16" y1="122" x2="254" y2="122" stroke="#141518" stroke-opacity=".14"/>
    <line x1="16" y1="12" x2="16" y2="122" stroke="#141518" stroke-opacity=".14"/>
    <circle cx="${Q.x}" cy="${Q.y}" r="${r.toFixed(1)}" fill="#1d4e89" fill-opacity=".08" stroke="#1d4e89" stroke-opacity=".55" stroke-dasharray="3 3"/>
    ${lines}
    ${dots}
    <circle cx="${Q.x}" cy="${Q.y}" r="5.5" fill="#1d4e89" stroke="#fff" stroke-width="2"/>
  `;
  kSlider.value = k;
  kValEl.textContent = k;
  const safe = low >= high;
  kVerdictEl.textContent = `${low} rendah · ${high} tinggi → ${safe ? 'Layak' : 'Risiko tinggi'}`;
  kVerdictEl.classList.toggle('warn', !safe);
}
kSlider.addEventListener('input', e => renderKnnSvg(Number(e.target.value)));
renderKnnSvg(9);

// ---------- Frame 06 · Interactive Skill Radar SVG & Switcher ----------
const skillTabsEl = document.getElementById('skill-tabs');
const skillDetailEl = document.getElementById('skill-detail');
const radarPoly = document.getElementById('radar-poly');

function radarPoints(vals) {
  const cx = 130, cy = 115, R = 78;
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI]; // Top: Data, Right: Web, Bottom: Sistem/QA, Left: Bisnis
  return vals.map((v, i) => {
    const rad = (v / 100) * R;
    return `${(cx + Math.cos(angles[i]) * rad).toFixed(1)},${(cy + Math.sin(angles[i]) * rad).toFixed(1)}`;
  }).join(' ');
}

function selectSkill(idx) {
  activeSkill = idx;
  const sk = SKILLS[idx];
  [...skillTabsEl.children].forEach((b, i) => b.classList.toggle('active', i === idx));
  skillDetailEl.innerHTML = `<div class="skill-tools">${sk.tools}</div><p class="skill-note">${sk.note}</p>`;
  gsap.fromTo(skillDetailEl, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' });
  if (radarPoly) {
    gsap.to(radarPoly, { attr: { points: radarPoints(sk.radar) }, duration: 0.45, ease: 'power2.out' });
  }
}
skillTabsEl.addEventListener('click', e => {
  const btn = e.target.closest('button[data-skill]');
  if (btn) selectSkill(Number(btn.dataset.skill));
});
selectSkill(0);

// ---------- Per-Frame Rich Motion Loops (SVG Charts, Live Site Subtle Zoom) ----------
let frameLoops = [];
function clearFrameLoops() {
  frameLoops.forEach(t => t.kill());
  frameLoops = [];
}

function startFrameMotion(idx) {
  clearFrameLoops();
  // Frame 02: Ascending Foundation Bars grow cleanly
  if (idx === 1) {
    const bars = document.querySelectorAll('#frame-1 .edu-bar-rect');
    frameLoops.push(gsap.fromTo(bars, { scaleY: 0, transformOrigin: 'bottom center' }, {
      scaleY: 1, duration: 0.72, stagger: 0.1, delay: 0.18, ease: 'power3.out',
    }));
  }
  // Frame 04: Gentle cinema Ken Burns zoom on the 2 live website screenshots
  if (idx === 3) {
    const imgs = document.querySelectorAll('#frame-3 .site-shot img');
    frameLoops.push(gsap.fromTo(imgs, { scale: 1.07 }, {
      scale: 1.0, duration: 5.5, ease: 'power1.out',
    }));
  }
  // Frame 05: Animated SVG packets on ERP & Cent AI flows + UX bar
  if (idx === 4) {
    document.querySelectorAll('#frame-4 .svg-packet').forEach((el, i) => {
      const x0 = Number(el.dataset.x0 || 48), x1 = Number(el.dataset.x1 || 236);
      frameLoops.push(gsap.fromTo(el, { attr: { cx: x0 } }, {
        attr: { cx: x1 }, duration: 2.0 + i * 0.35, repeat: -1, ease: 'none',
      }));
    });
    const uxBar = document.getElementById('ux-bar');
    if (uxBar) {
      frameLoops.push(gsap.fromTo(uxBar, { scaleX: 0, transformOrigin: 'left center' }, {
        scaleX: 1, duration: 0.9, delay: 0.2, ease: 'power3.out',
      }));
    }
  }
}

// ---------- Choreographed Frame-to-Frame Transitions ----------
function animateFrameIn(idx, dir) {
  const f = frames[idx];
  const els = f.querySelectorAll('[data-anim]');
  gsap.killTweensOf(els);
  gsap.fromTo(els,
    { opacity: 0, y: dir >= 0 ? 18 : -18 },
    { opacity: 1, y: 0, duration: 0.46, stagger: 0.055, delay: 0.08, ease: 'power3.out' }
  );

  if (idx === 0) {
    f.querySelectorAll('[data-count]').forEach(el => {
      const target = parseFloat(el.dataset.count);
      const dec = Number(el.dataset.dec || 0);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 0.85, delay: 0.14, ease: 'power2.out',
        onUpdate: () => { el.textContent = dec ? obj.v.toFixed(dec).replace('.', ',') : Math.round(obj.v); },
      });
    });
  }
  startFrameMotion(idx);
}

function goToFrame(nextIdx, { fromAuto = false } = {}) {
  const target = Math.max(0, Math.min(frames.length - 1, nextIdx));
  if (target === current && !fromAuto) return;

  if (activeTl) { activeTl.kill(); activeTl = null; }
  gsap.set(wipe, { scaleX: 0 });
  elapsedInFrame = 0;

  const prev = current;
  const dir = target >= prev ? 1 : -1;
  current = target;

  segs.forEach((s, i) => {
    s.classList.toggle('active', i === current);
    s.classList.toggle('done', i < current);
    const fill = s.querySelector('.tl-fill');
    if (fill) fill.style.transform = `scaleX(${i < current ? 1 : 0})`;
  });
  navLinks.forEach(a => a.classList.toggle('active', Number(a.dataset.jump) === current));
  frameCodeEl.textContent = `0${current + 1} / 0${frames.length}`;

  ambient3d.goTo(current);

  const outEl = frames[prev];
  const inEl = frames[current];

  if (prev !== current) {
    frames.forEach((el, i) => {
      if (i !== prev && i !== current) { el.classList.remove('is-active'); gsap.set(el, { opacity: 0 }); }
    });
    activeTl = gsap.timeline({ onComplete: () => { activeTl = null; } });
    activeTl
      .to(outEl, { opacity: 0, y: dir > 0 ? -14 : 14, duration: 0.22, ease: 'power2.in' }, 0)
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

// ---------- Video Timeline Engine ----------
function fmtTime(sec) {
  const s = Math.max(0, Math.min(Math.round(TOTAL_SEC), Math.floor(sec)));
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
  if (!playing && current === frames.length - 1 && elapsedInFrame >= FRAME_DURATIONS[current] - 0.2) goToFrame(0);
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
  e.preventDefault(); setPlaying(false); goToFrame(Number(a.dataset.jump));
}));

let wheelLock = 0;
window.addEventListener('wheel', e => {
  if (Math.abs(e.deltaY) < 24) return;
  const active = frames[current];
  if (e.deltaY > 0 && active.scrollTop + active.clientHeight < active.scrollHeight - 4) return;
  if (e.deltaY < 0 && active.scrollTop > 4) return;
  const now = performance.now();
  if (now - wheelLock < 700) return;
  wheelLock = now;
  setPlaying(false);
  goToFrame(current + (e.deltaY > 0 ? 1 : -1));
}, { passive: true });

window.addEventListener('keydown', e => {
  if (e.target.closest('input, textarea')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); setPlaying(false); goToFrame(current + 1); }
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); setPlaying(false); goToFrame(current - 1); }
  else if (e.key === ' ') { e.preventDefault(); setPlaying(!playing); }
});

let touchX = 0, touchY = 0;
window.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; }, { passive: true });
window.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) { setPlaying(false); goToFrame(current + (dx < 0 ? 1 : -1)); }
}, { passive: true });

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

    // Sub-choreography inside active chapters during video playback
    if (current === 2) {
      const w = Math.min(4, Math.floor(pct * 5));
      if (w !== activeRole) selectRole(w);
    }
    if (current === 4) {
      const ks = [5, 9, 15, 9];
      const wk = ks[Math.min(3, Math.floor(pct * 4))];
      if (Number(kSlider.value) !== wk) renderKnnSvg(wk);
    }
    if (current === 5) {
      const ws = Math.min(3, Math.floor(pct * 4));
      if (ws !== activeSkill) selectSkill(ws);
    }

    if (elapsedInFrame >= dur) {
      if (current < frames.length - 1) goToFrame(current + 1, { fromAuto: true });
      else setPlaying(false);
    }
  }
}

window.addEventListener('resize', () => ambient3d.resize());

frames[0].classList.add('is-active');
animateFrameIn(0, 1);
updateTimecode();
requestAnimationFrame(playbackLoop);

window.__portfolio = {
  goToFrame, selectRole, renderKnnSvg, selectSkill, setPlaying,
  getState: () => ({ current, playing, activeRole, activeSkill, k: Number(kSlider.value), webgl: ambient3d.ok, totalSec: TOTAL_SEC }),
};
