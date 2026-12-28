import { buildSprites } from './sprites.js';

export const WORLD_W = 2490;
export const VIEW_H = 270;
export const GROUND_Y = 226;

export const ZONES = [
  { id: 'profil',      code: '1-1', label: 'Profil',      startX: 0,    endX: 390,  banner: 'WORLD 1-1 · PROFIL' },
  { id: 'pengalaman',  code: '1-2', label: 'Pengalaman',  startX: 390,  endX: 905,  banner: 'WORLD 1-2 · PENGALAMAN' },
  { id: 'proyek',      code: '1-3', label: 'Proyek',      startX: 905,  endX: 1495, banner: 'WORLD 1-3 · PROYEK (19)' },
  { id: 'penghargaan', code: '1-4', label: 'Penghargaan', startX: 1495, endX: 1855, banner: 'WORLD 1-4 · PENGHARGAAN' },
  { id: 'keahlian',    code: '1-5', label: 'Keahlian',    startX: 1855, endX: 2185, banner: 'WORLD 1-5 · KEAHLIAN' },
  { id: 'kontak',      code: '1-6', label: 'Kontak',      startX: 2185, endX: WORLD_W, banner: 'WORLD 1-6 · KONTAK' },
];

export function createPixelGame(canvas, { audio, onInteract, onStateChange, isModalOpen } = {}) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const sprites = buildSprites();

  // ---- Build Level Geometry (Solid Pipes, Platforms, Interactive Stations) ----
  const pipes = [
    { x: 432, w: 30, h: 36, label: 'QA',     hint: 'Software Tester · Data Media',  target: { type: 'role', index: 0 } },
    { x: 520, w: 30, h: 46, label: 'ASDOS',  hint: 'Asisten Dosen SPSS · Unpak',    target: { type: 'role', index: 1 } },
    { x: 608, w: 30, h: 52, label: 'WEB',    hint: 'Web Dev · AZ Law Office',       target: { type: 'role', index: 2 } },
    { x: 696, w: 30, h: 42, label: 'BIZDEV', hint: 'BizDev · Sejenak Space',        target: { type: 'role', index: 3 } },
    { x: 784, w: 30, h: 34, label: 'ACCT',   hint: 'Accounting · Puraka',           target: { type: 'role', index: 4 } },
  ].map(p => ({
    ...p,
    y: GROUND_Y - p.h,
    id: `pipe-${p.label.toLowerCase()}`,
    kind: 'pipe',
    cx: p.x + p.w / 2,
    cy: GROUND_Y - p.h / 2,
    discovered: false,
  }));

  // Floating brick platforms for fun Mario jumping arcs
  const bricks = [
    // Over World 1-1 intro
    { x: 168, y: 158, w: 16, h: 16 },
    { x: 200, y: 158, w: 16, h: 16 },
    { x: 232, y: 158, w: 16, h: 16 },
    { x: 264, y: 158, w: 16, h: 16 },
    // Project terrace (World 1-3)
    { x: 960,  y: 156, w: 16, h: 16 },
    { x: 992,  y: 156, w: 16, h: 16 },
    { x: 1070, y: 156, w: 16, h: 16 },
    { x: 1102, y: 156, w: 16, h: 16 },
    { x: 1180, y: 156, w: 16, h: 16 },
    { x: 1212, y: 156, w: 16, h: 16 },
    { x: 1290, y: 156, w: 16, h: 16 },
    { x: 1322, y: 156, w: 16, h: 16 },
    { x: 1392, y: 156, w: 16, h: 16 },
    { x: 1424, y: 156, w: 16, h: 16 },
    // Stepped Award Dais (World 1-4)
    { x: 1545, y: 210, w: 48, h: 16, solidStep: true },
    { x: 1620, y: 194, w: 48, h: 32, solidStep: true },
    { x: 1695, y: 194, w: 48, h: 32, solidStep: true },
    { x: 1770, y: 210, w: 48, h: 16, solidStep: true },
    // Skill cloud brick run (World 1-5)
    { x: 1900, y: 174, w: 48, h: 16 },
    { x: 1966, y: 160, w: 48, h: 16 },
    { x: 2032, y: 160, w: 48, h: 16 },
    { x: 2098, y: 174, w: 48, h: 16 },
  ];

  // Interactive '?' Mystery Blocks (head-bumpable from below!)
  const qBlocks = [
    { x: 184, y: 158, label: 'PROFIL',    hint: 'Tentang Muhammad Thezar Abdullah', target: { type: 'profile' } },
    { x: 248, y: 158, label: 'KAMPUS',    hint: 'Pendidikan Unpak & BNSP KKNI II',  target: { type: 'education' } },
    { x: 976,  y: 156, label: 'DATA (4)', hint: '4 Proyek SQL, R, Colab & BDV',     target: { type: 'project', key: 'data' } },
    { x: 1086, y: 156, label: 'WEB (7)',  hint: '7 Proyek Web, AI OCR & UI/UX',     target: { type: 'project', key: 'web' } },
    { x: 1196, y: 156, label: 'ERP (5)',  hint: '5 Proyek ERP, Audit TI & SDLC',    target: { type: 'project', key: 'erp' } },
    { x: 1306, y: 156, label: 'FIN (2)',  hint: '2 Proyek Financial Modeling & UMKM', target: { type: 'project', key: 'finance' } },
    { x: 1408, y: 156, label: 'VIDEO (1)', hint: 'AI Reels @n0name1p · 66,6K Views', target: { type: 'project', key: 'video' } },
  ].map((b, i) => ({
    ...b,
    id: `qblock-${i}`,
    kind: 'qblock',
    w: 16,
    h: 16,
    cx: b.x + 8,
    cy: b.y + 8,
    bumpY: 0,
    bumpVy: 0,
    discovered: false,
  }));

  // Floating Trophy pickups (World 1-4)
  const trophies = [
    { x: 1569, y: 184, label: 'MMU I',  hint: 'Silver Medal Business Analytics 2025', target: { type: 'award', index: 0 } },
    { x: 1644, y: 168, label: 'MMU II', hint: 'Innovation Award 2025',                target: { type: 'award', index: 1 } },
    { x: 1719, y: 168, label: 'VIDEO',  hint: 'Juara 2 Video Competition Unpak',      target: { type: 'award', index: 2 } },
    { x: 1794, y: 184, label: 'BNSP',   hint: 'KKNI Level II Akuntansi (2024–2027)',  target: { type: 'award', index: 3 } },
  ].map((t, i) => ({
    ...t,
    id: `trophy-${i}`,
    kind: 'trophy',
    w: 22,
    h: 22,
    cx: t.x,
    cy: t.y,
    discovered: false,
  }));

  // Floating Skill Star pickups (World 1-5)
  const stars = [
    { x: 1924, y: 148, label: 'DATA',   hint: 'R, SQL, SPSS, Power BI, Looker', target: { type: 'skill', index: 0 } },
    { x: 1990, y: 134, label: 'WEB',    hint: 'HTML5, Tailwind, JS, PHP, Figma', target: { type: 'skill', index: 1 } },
    { x: 2056, y: 134, label: 'ERP/QA', hint: 'ERP Modeling, QA, n8n, AI Auto',  target: { type: 'skill', index: 2 } },
    { x: 2122, y: 148, label: 'FIN',    hint: 'Akuntansi SAK, NPV/IRR, IDX',     target: { type: 'skill', index: 3 } },
  ].map((s, i) => ({
    ...s,
    id: `star-${i}`,
    kind: 'star',
    w: 22,
    h: 22,
    cx: s.x,
    cy: s.y,
    discovered: false,
  }));

  // Goal Flagpole & Contact Castle (World 1-6)
  const flagpole = { x: 2258, topY: 96, baseY: GROUND_Y, flagY: 108, triggered: false, sliding: false };
  const castle = {
    id: 'castle-contact',
    kind: 'castle',
    x: 2334,
    y: GROUND_Y - 88,
    w: 94,
    h: 88,
    cx: 2381,
    cy: GROUND_Y - 44,
    label: 'KONTAK',
    hint: 'Email, WA, LinkedIn, GitHub & CV PDF',
    target: { type: 'contact' },
    discovered: false,
  };

  // All interactive props unified for proximity & direct click hit-testing
  const interactables = [...qBlocks, ...pipes, ...trophies, ...stars, castle];

  // Collectible golden coins along jump arcs & over pipes (18 coins!)
  const coinCoords = [
    [160, 198], [184, 126], [248, 126], [326, 192],
    [447, 162], [535, 152], [623, 146], [711, 156], [799, 164],
    [976, 124], [1086, 124], [1196, 124], [1306, 124], [1408, 124],
    [1644, 122], [1719, 122], [1990, 92], [2056, 92],
  ];
  const coins = coinCoords.map(([x, y], i) => ({ x, y, collected: false, phase: i * 0.45 }));

  // Parallax clouds
  const clouds = [
    { x: 60, y: 40, w: 46, s: 0.22 },
    { x: 260, y: 62, w: 34, s: 0.16 },
    { x: 520, y: 34, w: 54, s: 0.25 },
    { x: 780, y: 58, w: 40, s: 0.18 },
    { x: 1080, y: 36, w: 50, s: 0.24 },
    { x: 1360, y: 60, w: 36, s: 0.15 },
    { x: 1640, y: 42, w: 52, s: 0.22 },
    { x: 1940, y: 54, w: 42, s: 0.19 },
    { x: 2260, y: 38, w: 48, s: 0.21 },
  ];

  // Decorative background bushes (non-solid)
  const bushes = [92, 342, 488, 666, 868, 1034, 1252, 1472, 1848, 2180, 2452];

  // ---- Player & Camera State ----
  const player = {
    x: 68,
    y: GROUND_Y - 18,
    w: 14,
    h: 18,
    vx: 0,
    vy: 0,
    facing: 1,
    grounded: true,
    coyote: 0,
    jumpBuffer: 0,
    walkT: 0,
    hitCooldown: 0,
  };

  let viewW = 480;
  let camX = 0;
  let coinCount = 0;
  let score = 0;
  let currentZone = ZONES[0];
  let nearestTarget = null;
  let hoveredTarget = null;
  let time = 0;
  let lastTs = 0;
  let rafId = 0;

  // Particles & floating text popups
  const particles = [];
  const popups = [];

  function spawnParticles(x, y, color, count = 8, spread = 80) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = spread * (0.45 + Math.random() * 0.7);
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
        color,
        size: Math.random() > 0.4 ? 3 : 2,
      });
    }
  }

  function spawnPopup(x, y, text, color = '#ffe478') {
    popups.push({ x, y, text, color, life: 0.9, maxLife: 0.9 });
  }

  // ---- Input Handling ----
  const keys = { left: false, right: false, jump: false };

  function emitState() {
    onStateChange?.({
      coins: coinCount,
      totalCoins: coins.length,
      score,
      zone: currentZone,
      nearest: nearestTarget ? { id: nearestTarget.id, label: nearestTarget.label, hint: nearestTarget.hint } : null,
      discoveredCount: interactables.filter(it => it.discovered).length,
      totalStations: interactables.length,
      playerX: Math.round(player.x),
    });
  }

  function triggerInteract(item) {
    if (!item) return;
    if (!item.discovered) {
      item.discovered = true;
      score += 200;
      spawnPopup(item.cx, item.cy - 22, '+200', '#7dffb3');
      spawnParticles(item.cx, item.cy - 6, '#f7b928', 10, 70);
    }
    if (item.kind === 'qblock') {
      item.bumpVy = -95;
      audio?.bump?.();
    } else if (item.kind === 'pipe') {
      audio?.warp?.();
    } else {
      audio?.open?.();
    }
    emitState();
    onInteract?.(item.target, item);
  }

  function setInput(name, pressed) {
    if (name === 'left' || name === 'right') {
      keys[name] = Boolean(pressed);
    } else if (name === 'jump') {
      if (pressed && !keys.jump) player.jumpBuffer = 0.12;
      keys.jump = Boolean(pressed);
    } else if (name === 'interact' && pressed) {
      if (nearestTarget) triggerInteract(nearestTarget);
    }
  }

  function isGameKeyActive(e) {
    if (isModalOpen?.()) return false;
    if (e.target?.closest?.('input, textarea, select, [contenteditable]')) return false;
    const threshold = Math.max(320, (canvas.clientHeight || 500) * 0.7);
    return (window.scrollY || document.documentElement.scrollTop || 0) < threshold;
  }

  function isSpaceKey(e) {
    return e.code === 'Space' || e.key === ' ' || e.key === 'Space' || e.key === 'Spacebar' || e.keyCode === 32;
  }

  function onKeyDown(e) {
    if (!isGameKeyActive(e)) return;

    if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
      e.preventDefault();
      setInput('left', true);
    } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
      e.preventDefault();
      setInput('right', true);
    } else if (isSpaceKey(e) || e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      e.stopPropagation();
      setInput('jump', true);
    } else if (e.code === 'KeyE' || e.code === 'Enter') {
      if (nearestTarget && !e.target?.closest?.('a, button')) {
        e.preventDefault();
        triggerInteract(nearestTarget);
      }
    }
  }

  function onKeyPress(e) {
    if (!isGameKeyActive(e)) return;
    if (isSpaceKey(e)) e.preventDefault();
  }

  function onKeyUp(e) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') setInput('left', false);
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') setInput('right', false);
    else if (isSpaceKey(e) || e.code === 'ArrowUp' || e.code === 'KeyW') {
      if (isGameKeyActive(e) && isSpaceKey(e)) e.preventDefault();
      setInput('jump', false);
    }
  }

  function clientToWorld(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    const wx = ((clientX - r.left) / Math.max(1, r.width)) * viewW + camX;
    const wy = ((clientY - r.top) / Math.max(1, r.height)) * VIEW_H;
    return { wx, wy };
  }

  function findHitAt(wx, wy) {
    for (let i = interactables.length - 1; i >= 0; i--) {
      const it = interactables[i];
      const pad = it.kind === 'castle' ? 6 : 16;
      const topExtra = it.kind === 'qblock' || it.kind === 'trophy' || it.kind === 'star' ? 24 : 20;
      const x0 = (it.x !== undefined ? it.x : it.cx - it.w / 2) - pad;
      const x1 = (it.x !== undefined ? it.x + it.w : it.cx + it.w / 2) + pad;
      const y0 = (it.y !== undefined ? it.y : it.cy - it.h / 2) - topExtra;
      const y1 = (it.y !== undefined ? it.y + it.h : it.cy + it.h / 2) + pad;
      if (wx >= x0 && wx <= x1 && wy >= y0 && wy <= y1) return it;
    }
    return null;
  }

  function onPointerMoveCanvas(e) {
    const { wx, wy } = clientToWorld(e.clientX, e.clientY);
    hoveredTarget = findHitAt(wx, wy);
    canvas.style.cursor = hoveredTarget ? 'pointer' : 'default';
  }

  function onClickCanvas(e) {
    const { wx, wy } = clientToWorld(e.clientX, e.clientY);
    const hit = findHitAt(wx, wy);
    if (hit) {
      if (Math.abs(player.x - hit.cx) > 90) {
        player.x = Math.max(24, Math.min(WORLD_W - 40, hit.cx - 26));
        player.y = GROUND_Y - player.h;
        player.vx = 0;
        player.vy = 0;
        spawnParticles(player.x + 7, player.y + 9, '#ffffff', 8, 50);
      }
      triggerInteract(hit);
    }
  }

  function warpToZone(zoneId) {
    const targets = {
      profil:      184,
      pengalaman:  432,
      proyek:      976,
      penghargaan: 1560,
      keahlian:    1916,
      kontak:      2234,
    };
    const camAnchors = {
      profil:      0,
      pengalaman:  390,
      proyek:      930,
      penghargaan: 1490,
      keahlian:    1850,
      kontak:      2020,
    };
    const tx = targets[zoneId];
    if (tx === undefined) return;
    player.x = tx;
    player.y = GROUND_Y - player.h;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.grounded = true;
    spawnParticles(player.x + 7, player.y + 10, '#7dffb3', 12, 70);
    audio?.warp?.();
    const z = ZONES.find(zn => zn.id === zoneId);
    if (z) currentZone = z;
    camX = Math.max(0, Math.min(WORLD_W - viewW, camAnchors[zoneId] ?? player.x - viewW * 0.35));
    emitState();
  }

  window.addEventListener('keydown', onKeyDown, { capture: true, passive: false });
  window.addEventListener('keyup', onKeyUp);
  canvas.addEventListener('pointermove', onPointerMoveCanvas);
  canvas.addEventListener('click', onClickCanvas);

  // ---- Resize keeping crisp square retro pixels ----
  function resize() {
    const parent = canvas.parentElement;
    const cw = Math.max(320, parent ? parent.clientWidth : window.innerWidth);
    const ch = Math.max(240, parent ? parent.clientHeight : 540);
    const aspect = cw / ch;
    viewW = Math.round(Math.max(210, Math.min(620, VIEW_H * aspect)));
    canvas.width = viewW;
    canvas.height = VIEW_H;
    ctx.imageSmoothingEnabled = false;
    camX = Math.max(0, Math.min(WORLD_W - viewW, camX));
  }
  resize();
  window.addEventListener('resize', resize);

  // ---- Solid Platforms Helper (Ground + Pipe tops + Brick platforms) ----
  function getSolids() {
    const arr = [
      ...bricks.map(b => ({ x: b.x, y: b.y, w: b.w, h: b.h, isQ: false })),
      ...qBlocks.map(q => ({ x: q.x, y: q.y + q.bumpY, w: q.w, h: q.h, isQ: true, ref: q })),
      ...pipes.map(p => ({ x: p.x - 2, y: p.y, w: p.w + 4, h: p.h, isQ: false })),
    ];
    return arr;
  }

  // ---- Update Simulation ----
  function update(dt) {
    time += dt;
    const modalOpen = Boolean(isModalOpen?.());

    // Update interactive ? block bounce springs
    qBlocks.forEach(q => {
      if (q.bumpY !== 0 || q.bumpVy !== 0) {
        q.bumpVy += 640 * dt;
        q.bumpY += q.bumpVy * dt;
        if (q.bumpY >= 0) {
          q.bumpY = 0;
          q.bumpVy = 0;
        }
      }
    });

    if (!modalOpen) {
      const accel = player.grounded ? 920 : 620;
      const maxSpd = 148;
      const drag = player.grounded ? 840 : 120;

      if (keys.left && !keys.right) {
        player.vx = Math.max(-maxSpd, player.vx - accel * dt);
        player.facing = -1;
      } else if (keys.right && !keys.left) {
        player.vx = Math.min(maxSpd, player.vx + accel * dt);
        player.facing = 1;
      } else {
        if (Math.abs(player.vx) <= drag * dt) player.vx = 0;
        else player.vx -= Math.sign(player.vx) * drag * dt;
      }

      if (player.grounded) player.coyote = 0.1;
      else player.coyote = Math.max(0, player.coyote - dt);

      if (player.jumpBuffer > 0) player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
      if (player.hitCooldown > 0) player.hitCooldown = Math.max(0, player.hitCooldown - dt);

      if (player.jumpBuffer > 0 && player.coyote > 0) {
        player.vy = -278;
        player.grounded = false;
        player.coyote = 0;
        player.jumpBuffer = 0;
        spawnParticles(player.x + player.w / 2, player.y + player.h, '#eef5ff', 5, 42);
        audio?.jump?.();
      }

      // Gravity
      player.vy = Math.min(420, player.vy + 760 * dt);

      const solids = getSolids();

      // Move X & resolve horizontal pipe/step collisions
      player.x += player.vx * dt;
      player.x = Math.max(10, Math.min(WORLD_W - player.w - 10, player.x));

      for (const s of solids) {
        if (
          player.x + player.w > s.x &&
          player.x < s.x + s.w &&
          player.y + player.h > s.y + 3 &&
          player.y < s.y + s.h - 2
        ) {
          if (player.vx > 0) player.x = s.x - player.w;
          else if (player.vx < 0) player.x = s.x + s.w;
          player.vx = 0;
        }
      }

      // Move Y & resolve landings / '?' block head-bumps
      const prevBottom = player.y + player.h;
      const prevTop = player.y;
      player.y += player.vy * dt;
      player.grounded = false;

      if (player.y + player.h >= GROUND_Y) {
        player.y = GROUND_Y - player.h;
        player.vy = 0;
        player.grounded = true;
      }

      for (const s of solids) {
        if (player.x + player.w > s.x + 1 && player.x < s.x + s.w - 1) {
          if (player.vy >= 0 && prevBottom <= s.y + 6 && player.y + player.h >= s.y) {
            player.y = s.y - player.h;
            player.vy = 0;
            player.grounded = true;
          } else if (player.vy < 0 && prevTop >= s.y + s.h - 6 && player.y <= s.y + s.h) {
            player.y = s.y + s.h;
            player.vy = 24;
            if (s.isQ && s.ref && player.hitCooldown <= 0) {
              player.hitCooldown = 0.25;
              triggerInteract(s.ref);
            } else {
              audio?.bump?.();
            }
          }
        }
      }

      // Walk animation
      if (player.grounded && Math.abs(player.vx) > 12) {
        player.walkT += dt * (Math.abs(player.vx) * 0.095);
      } else {
        player.walkT = 0;
      }

      // Collect gold coins
      const pcx = player.x + player.w / 2;
      const pcy = player.y + player.h / 2;
      for (const c of coins) {
        if (c.collected) continue;
        if (Math.hypot(pcx - c.x, pcy - c.y) < 16) {
          c.collected = true;
          coinCount += 1;
          score += 100;
          spawnParticles(c.x, c.y, '#ffe478', 7, 65);
          spawnPopup(c.x, c.y - 6, '+100', '#ffe478');
          audio?.coin?.();
          emitState();
        }
      }

      // Goal Flagpole victory trigger
      if (!flagpole.triggered && Math.abs(pcx - flagpole.x) < 12 && player.y + player.h <= GROUND_Y + 2) {
        flagpole.triggered = true;
        flagpole.sliding = true;
        score += 1000;
        audio?.fanfare?.();
        spawnPopup(flagpole.x, flagpole.topY + 12, 'GOAL! +1000', '#7dffb3');
        spawnParticles(flagpole.x, flagpole.topY + 10, '#f5c242', 16, 110);
        spawnParticles(flagpole.x, flagpole.topY + 18, '#c84b31', 12, 95);
        emitState();
      }
    }

    if (flagpole.sliding) {
      flagpole.flagY += 72 * dt;
      if (flagpole.flagY >= flagpole.baseY - 24) {
        flagpole.flagY = flagpole.baseY - 24;
        flagpole.sliding = false;
      }
    }

    // Update active zone & nearest interactable prompt
    const pcx = player.x + player.w / 2;
    const pcy = player.y + player.h / 2;
    const nextZone = ZONES.find(z => pcx >= z.startX && pcx < z.endX) || ZONES[ZONES.length - 1];
    let changed = false;
    if (nextZone.id !== currentZone.id) {
      currentZone = nextZone;
      changed = true;
    }

    let best = null;
    let bestD = 54;
    for (const it of interactables) {
      const dist = Math.hypot(pcx - it.cx, pcy - it.cy);
      const maxD = it.kind === 'castle' ? 68 : it.kind === 'qblock' ? 68 : 44;
      if (dist < maxD && dist < bestD) {
        bestD = dist;
        best = it;
      }
    }
    if ((best?.id || null) !== (nearestTarget?.id || null)) {
      nearestTarget = best;
      changed = true;
    }
    if (changed) emitState();

    // Smooth camera tracking with slight look-ahead
    const targetCamX = Math.max(
      0,
      Math.min(WORLD_W - viewW, player.x - viewW * 0.36 + player.facing * 28)
    );
    camX += (targetCamX - camX) * Math.min(1, dt * 6.5);

    // Update particles & floating popups
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.vy += 260 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    for (let i = popups.length - 1; i >= 0; i--) {
      const pp = popups[i];
      pp.life -= dt;
      if (pp.life <= 0) { popups.splice(i, 1); continue; }
      pp.y -= 28 * dt;
    }
  }

  // ---- Pixel Crisp Drawing Helpers ----
  function drawCloud(x, y, w) {
    const px = Math.round(x);
    const py = Math.round(y);
    ctx.fillStyle = '#e7f1ff';
    ctx.fillRect(px + 2, py + 7, w - 4, 8);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(px + 4, py + 5, w - 8, 7);
    ctx.fillRect(px + 9, py + 1, Math.round(w * 0.34), 6);
    ctx.fillRect(px + Math.round(w * 0.42), py + 3, Math.round(w * 0.34), 6);
  }

  function drawMountain(x, peakY, halfW, color, capColor) {
    const base = GROUND_Y;
    for (let row = 0; row < base - peakY; row += 4) {
      const t = row / (base - peakY);
      const hw = Math.round(halfW * t);
      ctx.fillStyle = row < (base - peakY) * 0.25 && capColor ? capColor : color;
      ctx.fillRect(Math.round(x - hw), peakY + row, hw * 2, 4);
    }
  }

  function drawHill(x, h, r, mainCol, hiCol) {
    const base = GROUND_Y;
    for (let row = 0; row < h; row += 3) {
      const k = Math.sqrt(Math.max(0, row / h));
      const hw = Math.round(r * k);
      ctx.fillStyle = mainCol;
      ctx.fillRect(Math.round(x - hw), base - h + row, hw * 2, 3);
      ctx.fillStyle = hiCol;
      ctx.fillRect(Math.round(x - hw), base - h + row, Math.max(2, Math.round(hw * 0.4)), 3);
    }
  }

  function drawBush(x) {
    const px = Math.round(x - camX);
    if (px < -40 || px > viewW + 40) return;
    ctx.fillStyle = '#2d8a4e';
    ctx.fillRect(px, GROUND_Y - 10, 32, 10);
    ctx.fillRect(px + 6, GROUND_Y - 16, 20, 6);
    ctx.fillStyle = '#53b868';
    ctx.fillRect(px + 4, GROUND_Y - 10, 10, 4);
    ctx.fillRect(px + 8, GROUND_Y - 14, 10, 4);
    ctx.fillRect(px + 18, GROUND_Y - 9, 8, 3);
  }

  function drawTag(worldX, worldY, text, active = false, discovered = false) {
    const sx = Math.round(worldX - camX);
    if (sx < -80 || sx > viewW + 80) return;
    ctx.font = 'bold 7px monospace';
    const tw = Math.ceil(ctx.measureText(text).width);
    const pw = tw + 8;
    const ph = 11;
    const bx = Math.round(sx - pw / 2);
    const by = Math.round(worldY - ph);

    // Crisp retro sign pill
    ctx.fillStyle = '#161922';
    ctx.fillRect(bx - 1, by - 1, pw + 2, ph + 2);
    ctx.fillStyle = active ? '#ffe478' : discovered ? '#dcf5e7' : '#ffffff';
    ctx.fillRect(bx, by, pw, ph);
    ctx.fillStyle = active ? '#161922' : discovered ? '#1c6b43' : '#1d4e89';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, sx, by + ph / 2 + 0.5);
  }

  function drawPipe(p) {
    const sx = Math.round(p.x - camX);
    if (sx < -50 || sx > viewW + 50) return;
    const sy = p.y;
    // Pipe body
    ctx.fillStyle = '#152218';
    ctx.fillRect(sx - 1, sy, p.w + 2, p.h);
    ctx.fillStyle = '#1fa34a';
    ctx.fillRect(sx, sy + 12, p.w, p.h - 12);
    ctx.fillStyle = '#53d769';
    ctx.fillRect(sx + 4, sy + 12, 6, p.h - 12);
    ctx.fillStyle = '#116e30';
    ctx.fillRect(sx + p.w - 7, sy + 12, 7, p.h - 12);
    // Pipe rim
    ctx.fillStyle = '#152218';
    ctx.fillRect(sx - 3, sy - 1, p.w + 6, 13);
    ctx.fillStyle = '#22b350';
    ctx.fillRect(sx - 2, sy, p.w + 4, 11);
    ctx.fillStyle = '#75eb87';
    ctx.fillRect(sx + 2, sy + 1, 7, 9);
    ctx.fillStyle = '#127332';
    ctx.fillRect(sx + p.w - 6, sy, 8, 11);

    const active = nearestTarget?.id === p.id || hoveredTarget?.id === p.id;
    drawTag(p.cx, sy - 6, active ? `★ ${p.label}` : p.label, active, p.discovered);
  }

  function drawCastle() {
    const sx = Math.round(castle.x - camX);
    if (sx < -120 || sx > viewW + 120) return;
    const y = castle.y;
    // Base block
    ctx.fillStyle = '#1f232c';
    ctx.fillRect(sx - 1, y + 32, 96, 56);
    ctx.fillStyle = '#c84b31';
    ctx.fillRect(sx, y + 33, 94, 55);
    // Upper tower
    ctx.fillStyle = '#1f232c';
    ctx.fillRect(sx + 20, y + 6, 54, 30);
    ctx.fillStyle = '#b44028';
    ctx.fillRect(sx + 21, y + 7, 52, 29);
    // Battlements
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = '#1f232c';
      ctx.fillRect(sx + i * 16 - 1, y + 26, 12, 8);
      ctx.fillStyle = '#e06b4f';
      ctx.fillRect(sx + i * 16, y + 27, 10, 7);
    }
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = '#1f232c';
      ctx.fillRect(sx + 21 + i * 18, y, 14, 9);
      ctx.fillStyle = '#e06b4f';
      ctx.fillRect(sx + 22 + i * 18, y + 1, 12, 8);
    }
    // Windows
    ctx.fillStyle = '#171923';
    ctx.fillRect(sx + 32, y + 17, 8, 12);
    ctx.fillRect(sx + 54, y + 17, 8, 12);
    // Arched door
    ctx.fillStyle = '#171923';
    ctx.fillRect(sx + 35, y + 58, 24, 30);
    ctx.fillRect(sx + 38, y + 52, 18, 6);
    ctx.fillStyle = '#f5c242';
    ctx.fillRect(sx + 54, y + 72, 2, 2);

    const active = nearestTarget?.id === castle.id || hoveredTarget?.id === castle.id;
    drawTag(castle.cx, y - 8, active ? '★ KONTAK' : 'KONTAK', active, castle.discovered);
  }

  function drawWelcomeArch() {
    const sx = Math.round(44 - camX);
    if (sx < -160 || sx > viewW + 60) return;
    // Wooden sign board behind spawn
    ctx.fillStyle = '#5c3c1e';
    ctx.fillRect(sx + 10, GROUND_Y - 40, 4, 40);
    ctx.fillRect(sx + 88, GROUND_Y - 40, 4, 40);
    ctx.fillStyle = '#1d2129';
    ctx.fillRect(sx, GROUND_Y - 58, 102, 26);
    ctx.fillStyle = '#fff9ec';
    ctx.fillRect(sx + 2, GROUND_Y - 56, 98, 22);
    ctx.fillStyle = '#1d4e89';
    ctx.font = 'bold 8px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('THEZAR.TECH', sx + 51, GROUND_Y - 49);
    ctx.fillStyle = '#c84b31';
    ctx.font = 'bold 6px monospace';
    ctx.fillText('IPK 3.88 · KSPM', sx + 51, GROUND_Y - 40);
  }

  // ---- Main Render Loop ----
  function render() {
    // 1. Daylight sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    sky.addColorStop(0, '#4f8df7');
    sky.addColorStop(0.55, '#8ac2ff');
    sky.addColorStop(1, '#e6f3ff');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, viewW, VIEW_H);

    // 2. Parallax clouds
    clouds.forEach(cl => {
      const span = WORLD_W * 0.5 + viewW;
      const cx = ((cl.x + time * 8 * cl.s - camX * cl.s) % span + span) % span - 60;
      drawCloud(cx, cl.y, cl.w);
    });

    // 3. Distant Mount Salak / Bogor silhouette (very light parallax)
    const mShift = camX * 0.14;
    drawMountain(240 - mShift, 108, 170, '#7aa7c7', '#dff0ff');
    drawMountain(350 - mShift, 130, 130, '#6b98b8', null);
    drawMountain(760 - mShift, 114, 180, '#7aa7c7', '#dff0ff');
    drawMountain(1240 - mShift, 106, 190, '#7aa7c7', '#dff0ff');
    drawMountain(1680 - mShift, 122, 150, '#6b98b8', null);

    // 4. Rolling emerald hills (mid parallax)
    const hShift = camX * 0.34;
    for (let i = 0; i < 9; i++) {
      const hx = i * 260 + 90 - hShift;
      drawHill(hx, i % 2 === 0 ? 52 : 38, i % 2 === 0 ? 96 : 72, '#3ba15a', '#64cb7a');
    }

    // 5. Zone divider wooden signposts
    ZONES.forEach(z => {
      if (z.id === 'profil') return;
      const zx = Math.round(z.startX + 12 - camX);
      if (zx < -80 || zx > viewW + 80) return;
      ctx.fillStyle = '#5c3c1e';
      ctx.fillRect(zx, GROUND_Y - 24, 3, 24);
      ctx.fillStyle = '#181a20';
      ctx.fillRect(zx - 16, GROUND_Y - 34, 35, 12);
      ctx.fillStyle = '#f8e9c4';
      ctx.fillRect(zx - 15, GROUND_Y - 33, 33, 10);
      ctx.fillStyle = '#5c3c1e';
      ctx.font = 'bold 6px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(z.code, zx + 1.5, GROUND_Y - 28);
    });

    // 6. Decorative bushes
    bushes.forEach(drawBush);

    // 7. Ground tiles (grass top + rich brick/earth texture)
    const startTile = Math.floor(camX / 16) * 16;
    for (let gx = startTile; gx < camX + viewW + 16; gx += 16) {
      const sx = Math.round(gx - camX);
      ctx.fillStyle = '#258742';
      ctx.fillRect(sx, GROUND_Y, 16, 8);
      ctx.fillStyle = '#5cd16f';
      ctx.fillRect(sx, GROUND_Y, 16, 3);
      ctx.fillStyle = '#c46a3b';
      ctx.fillRect(sx, GROUND_Y + 8, 16, VIEW_H - GROUND_Y - 8);
      // Crisp pixel earth blocks
      ctx.fillStyle = '#9c4c26';
      ctx.fillRect(sx, GROUND_Y + 8, 16, 2);
      ctx.fillRect(sx + 7, GROUND_Y + 10, 1, 14);
      ctx.fillRect(sx, GROUND_Y + 24, 16, 2);
      ctx.fillRect(sx + 15, GROUND_Y + 26, 1, 18);
      ctx.fillStyle = '#df8d5a';
      ctx.fillRect(sx + 2, GROUND_Y + 12, 3, 2);
      ctx.fillRect(sx + 10, GROUND_Y + 28, 3, 2);
    }

    // 8. Spawn welcome arch sign
    drawWelcomeArch();

    // 9. Brick platforms & stepped award dais
    bricks.forEach(b => {
      const sx = Math.round(b.x - camX);
      if (sx < -64 || sx > viewW + 64) return;
      for (let yy = b.y; yy < b.y + b.h; yy += 16) {
        for (let xx = sx; xx < sx + b.w; xx += 16) {
          ctx.drawImage(sprites.brick, xx, yy);
        }
      }
    });

    // 10. Interactive Mystery '?' blocks
    qBlocks.forEach(q => {
      const sx = Math.round(q.x - camX);
      if (sx < -40 || sx > viewW + 40) return;
      const sy = Math.round(q.y + q.bumpY);
      const bob = q.discovered ? 0 : Math.round(Math.sin(time * 5 + q.x) * 0.6);
      ctx.drawImage(q.discovered ? sprites.qBlockUsed : sprites.qBlock, sx, sy + bob);
      const active = nearestTarget?.id === q.id || hoveredTarget?.id === q.id;
      drawTag(q.cx, sy - 6, active ? `★ ${q.label}` : q.label, active, q.discovered);
    });

    // 11. Pipes
    pipes.forEach(drawPipe);

    // 12. Trophies & Skill Stars (bobbing pickups)
    trophies.forEach(t => {
      const sx = Math.round(t.x - camX);
      if (sx < -40 || sx > viewW + 40) return;
      const bob = Math.round(Math.sin(time * 3.5 + t.x * 0.05) * 2.5);
      ctx.drawImage(sprites.trophy, sx - 7, Math.round(t.y - 7 + bob));
      const active = nearestTarget?.id === t.id || hoveredTarget?.id === t.id;
      drawTag(t.x, t.y - 11 + bob, active ? `★ ${t.label}` : t.label, active, t.discovered);
    });

    stars.forEach(s => {
      const sx = Math.round(s.x - camX);
      if (sx < -40 || sx > viewW + 40) return;
      const bob = Math.round(Math.sin(time * 4 + s.x * 0.05) * 2.5);
      ctx.drawImage(sprites.star, sx - 7, Math.round(s.y - 7 + bob));
      const active = nearestTarget?.id === s.id || hoveredTarget?.id === s.id;
      drawTag(s.x, s.y - 11 + bob, active ? `★ ${s.label}` : s.label, active, s.discovered);
    });

    // 13. Collectible Gold Coins
    coins.forEach(c => {
      if (c.collected) return;
      const sx = Math.round(c.x - camX);
      if (sx < -20 || sx > viewW + 20) return;
      const bob = Math.round(Math.sin(time * 4.5 + c.phase) * 2);
      const cw = Math.max(2, Math.round(Math.abs(Math.cos(time * 3.8 + c.phase)) * 8));
      const sy = Math.round(c.y - 5 + bob);
      ctx.fillStyle = '#3b2405';
      ctx.fillRect(Math.round(sx - cw / 2 - 1), sy - 1, cw + 2, 12);
      ctx.fillStyle = '#f7be2e';
      ctx.fillRect(Math.round(sx - cw / 2), sy, cw, 10);
      if (cw >= 4) {
        ctx.fillStyle = '#fff5a6';
        ctx.fillRect(Math.round(sx - cw / 2 + 1), sy + 2, 2, 6);
      }
    });

    // 14. Goal Flagpole & Castle
    const fx = Math.round(flagpole.x - camX);
    if (fx > -30 && fx < viewW + 30) {
      ctx.fillStyle = '#1b5e30';
      ctx.fillRect(fx - 2, flagpole.topY, 4, flagpole.baseY - flagpole.topY);
      ctx.fillStyle = '#f7be2e';
      ctx.fillRect(fx - 4, flagpole.topY - 6, 8, 7);
      // Flag pennant
      ctx.fillStyle = '#1d4e89';
      ctx.fillRect(fx + 2, Math.round(flagpole.flagY), 18, 12);
      ctx.fillStyle = '#ffe478';
      ctx.fillRect(fx + 6, Math.round(flagpole.flagY) + 3, 6, 6);
    }
    drawCastle();

    // 15. Player Sprite ("THEZAR")
    const px = Math.round(player.x - camX);
    const py = Math.round(player.y);
    let spr = sprites.playerIdle;
    if (!player.grounded) spr = sprites.playerJump;
    else if (Math.abs(player.vx) > 12) spr = Math.floor(player.walkT) % 2 === 0 ? sprites.playerWalk1 : sprites.playerWalk2;

    // Ground contact shadow
    if (player.grounded) {
      ctx.fillStyle = 'rgba(20,21,24,.24)';
      ctx.fillRect(px + 2, GROUND_Y - 1, 10, 2);
    }

    ctx.save();
    if (player.facing < 0) {
      ctx.translate(px + spr.width, py + 2);
      ctx.scale(-1, 1);
      ctx.drawImage(spr, 0, 0);
    } else {
      ctx.drawImage(spr, px, py + 2);
    }
    ctx.restore();

    // 16. Particles & Floating Popups
    particles.forEach(p => {
      const sx = Math.round(p.x - camX);
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(sx, Math.round(p.y), p.size, p.size);
    });
    ctx.globalAlpha = 1;

    popups.forEach(pp => {
      const sx = Math.round(pp.x - camX);
      ctx.globalAlpha = Math.max(0, pp.life / pp.maxLife);
      ctx.font = 'bold 8px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#171923';
      ctx.fillText(pp.text, sx + 1, Math.round(pp.y) + 1);
      ctx.fillStyle = pp.color;
      ctx.fillText(pp.text, sx, Math.round(pp.y));
    });
    ctx.globalAlpha = 1;
  }

  function loop(ts) {
    rafId = requestAnimationFrame(loop);
    const now = ts / 1000;
    const dt = lastTs ? Math.min(0.05, Math.max(0, now - lastTs)) : 0.016;
    lastTs = now;
    update(dt);
    render();
  }

  emitState();
  rafId = requestAnimationFrame(loop);

  return {
    setInput,
    warpToZone,
    openNearest: () => nearestTarget && triggerInteract(nearestTarget),
    getState: () => ({
      coins: coinCount,
      totalCoins: coins.length,
      score,
      zone: currentZone.id,
      zoneCode: currentZone.code,
      playerX: Math.round(player.x),
      playerY: Math.round(player.y),
      nearest: nearestTarget?.label || null,
      discoveredCount: interactables.filter(it => it.discovered).length,
      totalStations: interactables.length,
    }),
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('keydown', onKeyDown, { capture: true });
      window.removeEventListener('keypress', onKeyPress, { capture: true });
      window.removeEventListener('keyup', onKeyUp, { capture: true });
      canvas.removeEventListener('pointermove', onPointerMoveCanvas);
      canvas.removeEventListener('click', onClickCanvas);
    },
  };
}
