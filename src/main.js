import {
  PROFILE_DATA,
  ROLES_DATA,
  PROJECT_CATS,
  AWARDS_DATA,
  SKILLS_DATA,
  CONTACT_DATA,
} from './game/data.js';
import { createRetroAudio } from './game/audio.js';
import { createPixelGame } from './game/engine.js';

// ---------- Retro 8-bit Audio ----------
const audio = createRetroAudio();
const sfxBtn = document.getElementById('sfx-toggle');

function syncSfxUI() {
  if (!sfxBtn) return;
  const on = audio.isEnabled();
  sfxBtn.setAttribute('aria-pressed', String(on));
  sfxBtn.textContent = on ? '🔊 SFX ON' : '🔇 SFX OFF';
}
if (sfxBtn) {
  sfxBtn.addEventListener('click', () => {
    audio.toggle();
    syncSfxUI();
  });
  syncSfxUI();
}

// ---------- Game HUD & Modal Inspector ----------
const gameCanvas = document.getElementById('game-canvas');
const hudStageEl = document.getElementById('hud-stage');
const hudCoinsEl = document.getElementById('hud-coins');
const hudDiscEl = document.getElementById('hud-disc');
const promptEl = document.getElementById('ctrl-prompt');
const ctrlActBtn = document.getElementById('ctrl-act');
const warpBtns = [...document.querySelectorAll('[data-warp]')];

const modalOverlay = document.getElementById('game-modal');
const modalBadgeEl = document.getElementById('modal-badge');
const modalTitleEl = document.getElementById('modal-title');
const modalBodyEl = document.getElementById('modal-body');
const modalCloseBtn = document.getElementById('modal-close');

let modalOpen = false;

function esc(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function openModal({ badge, badgeClass = 'badge', title, html }) {
  if (!modalOverlay) return;
  modalBadgeEl.className = badgeClass;
  modalBadgeEl.textContent = badge;
  modalTitleEl.textContent = title;
  modalBodyEl.innerHTML = html;
  modalOverlay.hidden = false;
  modalOpen = true;
  document.body.classList.add('modal-open');
  modalCloseBtn?.focus();
}

function closeModal() {
  if (!modalOverlay || !modalOpen) return;
  modalOverlay.hidden = true;
  modalOpen = false;
  document.body.classList.remove('modal-open');
}

modalCloseBtn?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalOpen) closeModal();
});

function renderTargetModal(target) {
  if (!target) return;

  if (target.type === 'profile') {
    openModal({
      badge: 'WORLD 1-1 · PROFIL',
      title: PROFILE_DATA.name,
      html: `
        <div class="m-profile">
          <img src="assets/portrait-hero.png" alt="${esc(PROFILE_DATA.name)}" class="m-portrait">
          <div>
            <p class="m-sub">${esc(PROFILE_DATA.subtitle)}</p>
            <p class="m-copy">${esc(PROFILE_DATA.bio)}</p>
            <div class="m-stats">
              ${PROFILE_DATA.highlights.map(h => `<div><strong>${esc(h.val)}</strong><span>${esc(h.label)}</span></div>`).join('')}
            </div>
          </div>
        </div>
        <div class="m-actions">
          <a class="btn btn-primary btn-sm" href="cv.pdf" download="CV_Muhammad_Thezar_Abdullah.pdf">Unduh CV (PDF)</a>
          <a class="btn btn-ghost btn-sm" href="https://drive.google.com/drive/folders/1Dnn3oF7HXYk2mG9Klox1RHp9dJ35E3g_" target="_blank" rel="noopener">Folder Bukti Drive ↗</a>
          <button class="btn btn-ghost btn-sm" type="button" data-jump-read="profil">Lihat di Mode Baca ↓</button>
        </div>
      `,
    });
  } else if (target.type === 'education') {
    openModal({
      badge: 'WORLD 1-1 · PENDIDIKAN',
      title: 'Pendidikan & Sertifikasi Nasional',
      html: `
        <div class="m-grid-2">
          ${PROFILE_DATA.education.map(ed => `
            <div class="m-subcard">
              <span class="m-date">${esc(ed.period)}</span>
              <h4>${esc(ed.title)}</h4>
              <p>${esc(ed.desc)}</p>
            </div>
          `).join('')}
        </div>
        <figure class="m-figure">
          <img src="assets/forum-action.jpg" alt="Muhammad Thezar Abdullah berbicara di forum akademik">
          <figcaption>Berbicara dalam forum akademik &amp; kebijakan · FEB Universitas Pakuan</figcaption>
        </figure>
      `,
    });
  } else if (target.type === 'role') {
    const r = ROLES_DATA[target.index];
    if (!r) return;
    openModal({
      badge: `PIPA ${r.short} · ${r.tag}`,
      badgeClass: r.badgeClass,
      title: `${r.title} — ${r.org}`,
      html: `
        <p class="m-date" style="margin-bottom:10px">${esc(r.period)}</p>
        <ul class="m-list">${r.points.map(pt => `<li>${esc(pt)}</li>`).join('')}</ul>
        <div class="m-chips">${r.metrics.map(m => `<span>${esc(m)}</span>`).join('')}</div>
        <div class="m-actions">
          <button class="btn btn-ghost btn-sm" type="button" data-jump-read="pengalaman">Semua 5 Pengalaman di Mode Baca ↓</button>
        </div>
      `,
    });
  } else if (target.type === 'project') {
    const cat = PROJECT_CATS.find(c => c.key === target.key);
    if (!cat) return;
    const cardsHtml = cat.items.map(item => `
      <div class="m-subcard ${cat.isVideo ? 'm-video-card' : ''}">
        <div class="m-video-copy">
          <div class="m-subhead">
            <h4>${esc(item.title)}</h4>
            <span class="m-date">${esc(item.date)}</span>
          </div>
          ${item.img && !cat.isVideo ? `<img src="${esc(item.img)}" alt="${esc(item.title)}" class="m-shot">` : ''}
          <p>${esc(item.desc)}</p>
          <div class="m-chips">${item.tools.map(t => `<span>${esc(t)}</span>`).join('')}</div>
          ${item.links.length ? `<div class="m-links">${item.links.map(([lbl, url]) => `<a class="p-link" href="${esc(url)}" target="_blank" rel="noopener">${esc(lbl)} ↗</a>`).join('')}</div>` : ''}
        </div>
        ${item.img && cat.isVideo ? `
          <a class="ig-phone-frame m-ig-frame" href="${esc(item.img)}" target="_blank" rel="noopener">
            <img src="${esc(item.img)}" alt="Screenshot Instagram @n0name1p">
          </a>
        ` : ''}
      </div>
    `).join('');

    openModal({
      badge: `WORLD 1-3 · ${cat.short}`,
      badgeClass: cat.badgeClass,
      title: cat.title,
      html: `
        <p class="m-sub" style="margin-bottom:14px">${esc(cat.subtitle)}</p>
        <div class="m-stack">${cardsHtml}</div>
        <div class="m-actions">
          <button class="btn btn-primary btn-sm" type="button" data-jump-read="proyek" data-filter-jump="${esc(cat.key)}">Filter di Mode Baca ↓</button>
          <a class="btn btn-ghost btn-sm" href="https://drive.google.com/drive/folders/1Dnn3oF7HXYk2mG9Klox1RHp9dJ35E3g_" target="_blank" rel="noopener">Folder Bukti Drive ↗</a>
        </div>
      `,
    });
  } else if (target.type === 'award') {
    const a = AWARDS_DATA[target.index];
    if (!a) return;
    openModal({
      badge: `TROFI · ${a.badge}`,
      badgeClass: a.badgeClass,
      title: a.title,
      html: `
        <p class="m-sub">${esc(a.org)}</p>
        <p class="m-date" style="margin-top:6px">Tahun / Masa Berlaku: ${esc(a.year)}</p>
        <div class="m-grid-2" style="margin-top:16px">
          ${AWARDS_DATA.map((aw, idx) => `
            <div class="m-subcard ${idx === target.index ? 'is-highlight' : ''}">
              <span class="m-date">${esc(aw.year)}</span>
              <h4>${esc(aw.title)}</h4>
              <p>${esc(aw.org)}</p>
            </div>
          `).join('')}
        </div>
      `,
    });
  } else if (target.type === 'skill') {
    const s = SKILLS_DATA[target.index];
    if (!s) return;
    openModal({
      badge: `POWER-UP · ${s.short}`,
      title: s.name,
      html: `
        <p class="m-copy" style="margin-bottom:12px">Seluruh alat kerja dan metodologi pada klaster <strong>${esc(s.name)}</strong>:</p>
        <div class="m-chips" style="margin-bottom:14px">${s.tools.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <div class="m-grid-2">
          ${SKILLS_DATA.map((sk, idx) => `
            <div class="m-subcard ${idx === target.index ? 'is-highlight' : ''}">
              <h4>${esc(sk.name)}</h4>
              <p>${esc(sk.tools.join(' · '))}</p>
            </div>
          `).join('')}
        </div>
        <p class="m-date" style="margin-top:12px">Bahasa: Bahasa Indonesia (Native) · Bahasa Inggris (Intermediate)</p>
      `,
    });
  } else if (target.type === 'contact') {
    openModal({
      badge: 'GOAL CASTLE · KONTAK',
      title: 'Terbuka untuk Magang, Proyek & Kolaborasi',
      html: `
        <p class="m-copy" style="margin-bottom:12px">Hubungi langsung lewat Email, WhatsApp, atau LinkedIn. CV ATS terbaru (2 halaman) dan seluruh bukti portofolio siap diunduh.</p>
        <div class="m-contact-list">
          ${CONTACT_DATA.map(c => `
            <a class="m-contact-row" href="${esc(c.href)}" ${c.ext ? 'target="_blank" rel="noopener"' : ''} ${c.download ? `download="${esc(c.download)}"` : ''}>
              <span>${esc(c.label)}</span>
              <strong>${esc(c.value)}</strong>
              <span>↗</span>
            </a>
          `).join('')}
        </div>
      `,
    });
  }

  // Bind jump-to-Mode-Baca buttons inside modal
  modalBodyEl.querySelectorAll('[data-jump-read]').forEach(btn => {
    btn.addEventListener('click', () => {
      const secId = btn.dataset.jumpRead;
      const filterKey = btn.dataset.filterJump;
      closeModal();
      if (filterKey) setFilter(filterKey, true);
      document.getElementById(secId)?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

// ---------- Boot Playable Pixel Platformer Engine ----------
let game = null;
if (gameCanvas) {
  game = createPixelGame(gameCanvas, {
    audio,
    isModalOpen: () => modalOpen,
    onInteract: target => renderTargetModal(target),
    onStateChange: st => {
      if (hudStageEl) hudStageEl.textContent = `${st.zone.code}`;
      if (hudCoinsEl) hudCoinsEl.textContent = `${String(st.coins).padStart(2, '0')}/${st.totalCoins}`;
      if (hudDiscEl) hudDiscEl.textContent = `${st.discoveredCount}/${st.totalStations}`;
      warpBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.warp === st.zone.id);
      });
      if (promptEl) {
        if (st.nearest) {
          promptEl.innerHTML = `<strong>[${esc(st.nearest.label)}]</strong> ${esc(st.nearest.hint)} — Tekan <strong>E</strong> / <strong>BUKA</strong>`;
        } else {
          promptEl.textContent = '◄ ► / A D Jalan · Spasi / ▲ Lompat · Klik pipa / blok [?] langsung';
        }
      }
      if (ctrlActBtn) {
        ctrlActBtn.classList.toggle('is-ready', Boolean(st.nearest));
      }
    },
  });
}

// Bind Top World Warp Buttons
warpBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.warp;
    closeModal();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    game?.warpToZone(id);
  });
});

// Bind On-Screen Arcade Controls (touch hold + mouse hold)
function bindHoldControl(el, inputName) {
  if (!el) return;
  const press = e => {
    e.preventDefault();
    el.classList.add('is-down');
    game?.setInput(inputName, true);
  };
  const release = () => {
    el.classList.remove('is-down');
    game?.setInput(inputName, false);
  };
  el.addEventListener('pointerdown', press);
  el.addEventListener('pointerup', release);
  el.addEventListener('pointerleave', release);
  el.addEventListener('pointercancel', release);
}

bindHoldControl(document.getElementById('ctrl-left'), 'left');
bindHoldControl(document.getElementById('ctrl-right'), 'right');
bindHoldControl(document.getElementById('ctrl-jump'), 'jump');

ctrlActBtn?.addEventListener('click', () => {
  if (!game) return;
  if (game.getState().nearest) {
    game.openNearest();
  } else {
    // Helpful hint jump if pressed with no adjacent block
    game.setInput('jump', true);
    setTimeout(() => game.setInput('jump', false), 120);
  }
});

// Jump smoothly between Game Stage & Mode Baca
document.getElementById('goto-read')?.addEventListener('click', () => {
  document.getElementById('mode-baca')?.scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('back-to-game')?.addEventListener('click', e => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---------- Category Filter for All 19 Projects (Mode Baca) ----------
const filterBtns = [...document.querySelectorAll('#project-filters [data-filter]')];
const projectCards = [...document.querySelectorAll('#projects-grid [data-cat]')];
const projectCountEl = document.getElementById('project-visible-count');
let activeFilter = 'all';

function setFilter(cat) {
  activeFilter = cat || 'all';
  filterBtns.forEach(btn => {
    const isMatch = btn.dataset.filter === activeFilter;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', String(isMatch));
  });

  let visible = 0;
  projectCards.forEach(card => {
    const match = activeFilter === 'all' || card.dataset.cat === activeFilter;
    card.hidden = !match;
    if (match) visible += 1;
  });

  if (projectCountEl) {
    projectCountEl.textContent =
      activeFilter === 'all'
        ? `Menampilkan ${visible} proyek`
        : `Menampilkan ${visible} dari ${projectCards.length} proyek`;
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});
setFilter('all');

// ---------- Interactive SVG kNN Credit Risk Classifier (Mode Baca) ----------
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
    p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.4" fill="${p.high ? '#c84b31' : '#58606e'}" fill-opacity="${p.high ? '.86' : '.70'}"/>`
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

// ---------- Interactive Skill Radar Synced With All 4 Visible Cards (Mode Baca) ----------
const skillCards = [...document.querySelectorAll('#skill-cards [data-skill]')];
const radarPoly = document.getElementById('radar-poly');
const radarCaptionEl = document.getElementById('radar-caption');
let activeSkill = 0;

function radarPoints(vals) {
  const cx = 140;
  const cy = 122;
  const R = 82;
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
  return vals
    .map((v, i) => {
      const rad = (v / 100) * R;
      return `${(cx + Math.cos(angles[i]) * rad).toFixed(1)},${(cy + Math.sin(angles[i]) * rad).toFixed(1)}`;
    })
    .join(' ');
}

function selectSkill(idx) {
  const safeIdx = Math.max(0, Math.min(SKILLS_DATA.length - 1, Number(idx) || 0));
  activeSkill = safeIdx;
  const profile = SKILLS_DATA[safeIdx];
  skillCards.forEach((card, i) => {
    const isAct = i === safeIdx;
    card.classList.toggle('is-active', isAct);
    card.setAttribute('aria-pressed', String(isAct));
  });
  if (radarCaptionEl) radarCaptionEl.textContent = `Fokus klaster: ${profile.name}`;
  if (radarPoly) radarPoly.setAttribute('points', radarPoints(profile.vals));
}

skillCards.forEach(card => {
  const idx = Number(card.dataset.skill);
  card.addEventListener('click', () => selectSkill(idx));
  card.addEventListener('focus', () => selectSkill(idx));
  card.addEventListener('pointerenter', () => selectSkill(idx));
});
selectSkill(0);

// ---------- Expose Clean Test API ----------
window.__game = game;
window.__portfolio = {
  setFilter,
  renderKnnSvg,
  selectSkill,
  openModalTarget: renderTargetModal,
  closeModal,
  getState: () => ({
    filter: activeFilter,
    visibleProjects: projectCards.filter(c => !c.hidden).length,
    totalProjects: projectCards.length,
    activeSkill,
    k: kSlider ? Number(kSlider.value) : null,
    modalOpen,
    ...(game ? game.getState() : {}),
  }),
};
