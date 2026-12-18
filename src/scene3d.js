import * as THREE from 'three';
import gsap from 'gsap';

// Real WebGL Three.js 3D stage: crisp architectural lighting on warm paper #F5F4EF.
// Each chapter gets a distinct, solid, information-bearing 3D centerpiece that transitions smoothly via GSAP.
export function createStage3D(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return {
      ok: false,
      goTo() {}, setRole() {}, setK() { return { low: 7, high: 2 }; }, setSkill() {},
      resize() {}, destroy() {},
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const camTarget = new THREE.Vector3(0, 0.3, 0);
  camera.position.set(0, 2.2, 9.5);

  // Clean sunlit studio lighting for warm alabaster light theme
  scene.add(new THREE.HemisphereLight(0xffffff, 0xe2dfd4, 1.35));
  const keyLight = new THREE.DirectionalLight(0xfffcf5, 1.75);
  keyLight.position.set(5, 10, 7);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 28;
  Object.assign(keyLight.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x8bb2de, 0.55);
  rimLight.position.set(-6, 4, -5);
  scene.add(rimLight);

  // Subtle shadow-catching floor plane
  const shadowFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.ShadowMaterial({ opacity: 0.12 })
  );
  shadowFloor.rotation.x = -Math.PI / 2;
  shadowFloor.position.y = -1.65;
  shadowFloor.receiveShadow = true;
  scene.add(shadowFloor);

  // Shared materials
  const matCobalt = new THREE.MeshStandardMaterial({ color: 0x1d4e89, roughness: 0.34, metalness: 0.12 });
  const matCobaltSoft = new THREE.MeshStandardMaterial({ color: 0x3b6ea5, roughness: 0.4, metalness: 0.08 });
  const matTerra = new THREE.MeshStandardMaterial({ color: 0xc84b31, roughness: 0.38, metalness: 0.08 });
  const matStone = new THREE.MeshStandardMaterial({ color: 0xd9d6cb, roughness: 0.65, metalness: 0.04 });
  const matSlate = new THREE.MeshStandardMaterial({ color: 0x5c6270, roughness: 0.52, metalness: 0.1 });
  const matInk = new THREE.MeshStandardMaterial({ color: 0x1e2128, roughness: 0.42, metalness: 0.15 });
  const matLine = new THREE.LineBasicMaterial({ color: 0x1d4e89, transparent: true, opacity: 0.35 });
  const matLineMuted = new THREE.LineBasicMaterial({ color: 0x16171a, transparent: true, opacity: 0.16 });

  const root = new THREE.Group();
  scene.add(root);

  // Helper: deterministic PRNG
  let seed = 2026;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // =========================================================
  // GROUP 0 · HERO — Exploration Gyroscope & 5 Domain Satellites
  // =========================================================
  const gHero = new THREE.Group();
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.028, 16, 80), matCobalt);
  ring1.rotation.set(0.35, 0.2, 0);
  ring1.castShadow = true;
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.020, 14, 72), matStone);
  ring2.rotation.set(-0.6, 0.5, 0.3);
  const ring3 = new THREE.Mesh(new THREE.TorusGeometry(1.98, 0.013, 12, 90), matSlate);
  ring3.rotation.set(1.1, -0.25, 0);
  const heroCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), matCobalt);
  heroCore.castShadow = true;

  const heroSats = new THREE.Group();
  const satColors = [matCobalt, matInk, matCobaltSoft, matTerra, matSlate];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const sat = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.20, 0.20), satColors[i]);
    sat.position.set(Math.cos(a) * 1.62, Math.sin(a * 2) * 0.42, Math.sin(a) * 1.38);
    sat.castShadow = true;
    heroSats.add(sat);
    const spoke = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), sat.position.clone()]),
      matLineMuted
    );
    heroSats.add(spoke);
  }
  gHero.add(ring1, ring2, ring3, heroCore, heroSats);
  root.add(gHero);

  // =========================================================
  // GROUP 1 · TRAJECTORY — 4 Ascending Education & Foundation Steps
  // =========================================================
  const gTraj = new THREE.Group();
  const trajSpecs = [
    { x: -1.65, h: 0.75, mat: matStone },
    { x: -0.55, h: 1.40, mat: matSlate },
    { x:  0.55, h: 2.15, mat: matCobaltSoft },
    { x:  1.65, h: 2.85, mat: matCobalt },
  ];
  const trajBars = [];
  trajSpecs.forEach((sp, i) => {
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.78, sp.h, 0.85), sp.mat);
    box.position.set(sp.x, -1.6 + sp.h / 2, 0);
    box.castShadow = true;
    box.receiveShadow = true;
    gTraj.add(box);
    trajBars.push(box);

    // Subtle crisp wireframe cap on top
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.04, 0.89), i === 3 ? matTerra : matInk);
    cap.position.set(sp.x, -1.6 + sp.h + 0.02, 0);
    gTraj.add(cap);
  });
  // Connecting ascending rail across tops
  const railPts = trajSpecs.map(sp => new THREE.Vector3(sp.x, -1.6 + sp.h + 0.28, 0));
  const trajRail = new THREE.Line(new THREE.BufferGeometry().setFromPoints(railPts), matLine);
  gTraj.add(trajRail);
  root.add(gTraj);

  // =========================================================
  // GROUP 2 · 5 ROLES — Interactive 5-Module Architectural Stage
  // =========================================================
  const gRoles = new THREE.Group();
  const roleModules = [];
  const roleData = [
    { h: 1.65, angle: -1.05, mat: matCobalt },     // 0: Software Tester DMI
    { h: 2.10, angle: -0.52, mat: matCobaltSoft }, // 1: Web Dev AZ Law
    { h: 1.45, angle:  0.00, mat: matInk },        // 2: Asdos SPSS Unpak
    { h: 1.55, angle:  0.52, mat: matTerra },      // 3: BizDev Sejenak
    { h: 2.25, angle:  1.05, mat: matSlate },      // 4: Accounting Puraka
  ];
  const R_ARC = 2.35;
  roleData.forEach((rd, idx) => {
    const grp = new THREE.Group();
    const x = Math.sin(rd.angle) * R_ARC;
    const z = Math.cos(rd.angle) * R_ARC - 1.3;
    grp.position.set(x, -1.6, z);
    grp.rotation.y = rd.angle * 0.6;

    const base = new THREE.Mesh(new THREE.BoxGeometry(0.76, rd.h, 0.76), rd.mat.clone());
    base.position.y = rd.h / 2;
    base.castShadow = true;
    base.receiveShadow = true;
    grp.add(base);

    // Floating wireframe halo above each role module
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.018, 10, 36), matCobalt.clone());
    halo.rotation.x = Math.PI / 2;
    halo.position.y = rd.h + 0.25;
    halo.visible = idx === 0;
    grp.add(halo);

    gRoles.add(grp);
    roleModules.push({ grp, base, halo, x, z, h: rd.h });
  });
  // Arc base track connecting all 5 role modules
  const arcPts = [];
  for (let i = 0; i <= 40; i++) {
    const a = -1.2 + (i / 40) * 2.4;
    arcPts.push(new THREE.Vector3(Math.sin(a) * R_ARC, -1.58, Math.cos(a) * R_ARC - 1.3));
  }
  gRoles.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(arcPts), matLineMuted));
  root.add(gRoles);

  // =========================================================
  // GROUP 3 · KNN CREDIT RISK — Real Interactive 3D Classifier (k = 1..21)
  // =========================================================
  const gKnn = new THREE.Group();
  // Wireframe bounding axes box
  const boxEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.8, 3.0, 3.4));
  const knnBox = new THREE.LineSegments(boxEdges, matLineMuted);
  gKnn.add(knnBox);

  const knnPoints = [];
  const sphereGeo = new THREE.SphereGeometry(0.068, 14, 14);
  const lowPts = [], highPts = [];
  for (let i = 0; i < 150; i++) {
    const highRisk = i < 54;
    const cx = highRisk ? 0.72 : -0.58;
    const cy = highRisk ? 0.45 : -0.32;
    const cz = highRisk ? -0.45 : 0.42;
    const x = THREE.MathUtils.clamp(cx + (rand() + rand() - 1) * 1.35, -1.75, 1.75);
    const y = THREE.MathUtils.clamp(cy + (rand() + rand() - 1) * 1.15, -1.35, 1.35);
    const z = THREE.MathUtils.clamp(cz + (rand() + rand() - 1) * 1.25, -1.55, 1.55);
    knnPoints.push({ x, y, z, highRisk });
    (highRisk ? highPts : lowPts).push([x, y, z]);
  }

  const instLow = new THREE.InstancedMesh(sphereGeo, matSlate, lowPts.length);
  const instHigh = new THREE.InstancedMesh(sphereGeo, matTerra, highPts.length);
  const dummy = new THREE.Object3D();
  lowPts.forEach((p, i) => { dummy.position.set(p[0], p[1], p[2]); dummy.updateMatrix(); instLow.setMatrixAt(i, dummy.matrix); });
  highPts.forEach((p, i) => { dummy.position.set(p[0], p[1], p[2]); dummy.updateMatrix(); instHigh.setMatrixAt(i, dummy.matrix); });
  instLow.castShadow = true;
  instHigh.castShadow = true;
  gKnn.add(instLow, instHigh);

  // Query applicant node at center-offset
  const qPos = new THREE.Vector3(0.08, 0.08, 0.06);
  const queryMesh = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 20), matCobalt);
  queryMesh.position.copy(qPos);
  queryMesh.castShadow = true;
  gKnn.add(queryMesh);

  // Translucent k-NN decision radius sphere
  const decisionSphere = new THREE.Mesh(
    new THREE.SphereGeometry(1, 28, 20),
    new THREE.MeshStandardMaterial({ color: 0x1d4e89, transparent: true, opacity: 0.13, roughness: 0.2, depthWrite: false })
  );
  decisionSphere.position.copy(qPos);
  const decisionWire = new THREE.Mesh(
    new THREE.SphereGeometry(1, 18, 12),
    new THREE.MeshBasicMaterial({ color: 0x1d4e89, wireframe: true, transparent: true, opacity: 0.22 })
  );
  decisionWire.position.copy(qPos);
  gKnn.add(decisionSphere, decisionWire);

  // Pre-sort neighbors by distance from qPos
  const sortedNeighbors = knnPoints
    .map(p => ({ ...p, dist: Math.hypot(p.x - qPos.x, p.y - qPos.y, p.z - qPos.z) }))
    .sort((a, b) => a.dist - b.dist);

  // Dynamic neighbor connector lines (up to 21)
  const MAX_K = 21;
  const linePositions = new Float32Array(MAX_K * 2 * 3);
  const neighborGeo = new THREE.BufferGeometry();
  neighborGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const neighborLines = new THREE.LineSegments(
    neighborGeo,
    new THREE.LineBasicMaterial({ color: 0x1d4e89, transparent: true, opacity: 0.72 })
  );
  gKnn.add(neighborLines);

  function updateKnn(kVal) {
    const k = THREE.MathUtils.clamp(Math.round(kVal), 1, MAX_K);
    const radius = sortedNeighbors[k - 1].dist + 0.06;
    gsap.to(decisionSphere.scale, { x: radius, y: radius, z: radius, duration: 0.35, ease: 'power2.out' });
    gsap.to(decisionWire.scale, { x: radius, y: radius, z: radius, duration: 0.35, ease: 'power2.out' });

    let low = 0, high = 0;
    const arr = neighborGeo.attributes.position.array;
    for (let i = 0; i < MAX_K; i++) {
      const idx = i * 6;
      if (i < k) {
        const nb = sortedNeighbors[i];
        if (nb.highRisk) high++; else low++;
        arr[idx] = qPos.x; arr[idx + 1] = qPos.y; arr[idx + 2] = qPos.z;
        arr[idx + 3] = nb.x; arr[idx + 4] = nb.y; arr[idx + 5] = nb.z;
      } else {
        arr[idx] = arr[idx + 1] = arr[idx + 2] = arr[idx + 3] = arr[idx + 4] = arr[idx + 5] = 0;
      }
    }
    neighborGeo.attributes.position.needsUpdate = true;
    return { k, low, high, radius: radius.toFixed(2) };
  }
  updateKnn(9);
  root.add(gKnn);

  // =========================================================
  // GROUP 5 · TOPOGRAPHIC COMPETENCY TERRAIN (4 Skill Peaks)
  // =========================================================
  const gTerrain = new THREE.Group();
  const peaks = [
    { x: -1.15, z: -0.9, h: 1.75 }, // Data & Statistik
    { x:  1.15, z: -0.7, h: 1.48 }, // Web & SEO
    { x: -0.95, z:  0.95, h: 1.58 }, // ERP, QA & Otomasi
    { x:  1.05, z:  0.95, h: 1.32 }, // Bisnis & Akuntansi
  ];
  const tGeo = new THREE.PlaneGeometry(4.8, 4.4, 24, 22);
  tGeo.rotateX(-Math.PI / 2);
  const posAttr = tGeo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  const colLow = new THREE.Color(0xe6e3d8);
  const colHigh = new THREE.Color(0x1d4e89);
  const tmpCol = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i), vz = posAttr.getZ(i);
    let vy = 0;
    for (const pk of peaks) {
      const d2 = (vx - pk.x) ** 2 + (vz - pk.z) ** 2;
      vy += pk.h * Math.exp(-d2 * 0.78);
    }
    posAttr.setY(i, vy);
    const t = THREE.MathUtils.clamp(vy / 1.75, 0, 1);
    tmpCol.copy(colLow).lerp(colHigh, Math.pow(t, 1.15));
    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }
  tGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  tGeo.computeVertexNormals();

  const terrainSolid = new THREE.Mesh(
    tGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.04, flatShading: true })
  );
  terrainSolid.position.y = -1.45;
  terrainSolid.castShadow = true;
  terrainSolid.receiveShadow = true;

  const terrainWire = new THREE.Mesh(
    tGeo,
    new THREE.MeshBasicMaterial({ color: 0x16171a, wireframe: true, transparent: true, opacity: 0.14 })
  );
  terrainWire.position.y = -1.44;
  gTerrain.add(terrainSolid, terrainWire);

  // Vertical beacon pins on each peak
  const peakPins = [];
  peaks.forEach((pk, idx) => {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.45, 10), idx === 0 ? matTerra : matCobalt);
    pin.position.set(pk.x, -1.45 + pk.h + 0.22, pk.z);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), idx === 0 ? matTerra : matCobalt);
    tip.position.set(pk.x, -1.45 + pk.h + 0.48, pk.z);
    gTerrain.add(pin, tip);
    peakPins.push({ pin, tip, pk });
  });
  root.add(gTerrain);

  // =========================================================
  // GROUP 6 · CLOSING — Clean Architectural Compass Ring
  // =========================================================
  const gClose = new THREE.Group();
  const cRing1 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.022, 14, 96), matCobalt);
  cRing1.rotation.x = Math.PI / 2;
  cRing1.position.y = -1.15;
  const cRing2 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.015, 12, 72), matStone);
  cRing2.rotation.x = Math.PI / 2;
  cRing2.position.y = -1.15;
  const cNeedle = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), matCobalt);
  cNeedle.position.y = -0.35;
  gClose.add(cRing1, cRing2, cNeedle);
  root.add(gClose);

  // Map all 7 frames -> active 3D group + camera choreography + stage horizontal offset
  // Frame 4 (index 4 = 4 Other Projects) uses rich 2D SVG motion graphics instead of 3D, so 3D gracefully recedes!
  const groups = [gHero, gTraj, gRoles, gKnn, null, gTerrain, gClose];
  const configs = [
    // Frame 0 (Hero): centered neatly behind cutout portrait on right half
    { cam: [-0.8, 1.1, 9.4], look: [-2.15, 0.05, 0],  mobCam: [0, 0.8, 11.4], mobLook: [0, -1.65, 0] },
    // Frame 1 (Trajectory): all 4 ascending steps visible completely on left half
    { cam: [2.8, 1.8, 10.0], look: [2.25, -0.05, 0],  mobCam: [0.4, 1.6, 11.6], mobLook: [0, -1.5, 0] },
    // Frame 2 (5 Roles): all 5 modules completely clear on left half
    { cam: [2.3, 2.35, 9.8], look: [2.2, -0.15, -0.3], mobCam: [0.4, 2.2, 11.8], mobLook: [0, -1.6, 0] },
    // Frame 3 (KNN 3D): entire 3D KNN scatter box completely clear on left half
    { cam: [2.3, 1.45, 8.5], look: [1.95, 0.0, 0],    mobCam: [0.4, 1.4, 10.6], mobLook: [0, -1.45, 0] },
    // Frame 4 (4 Projects SVG): 3D empty so animated SVG motion diagrams shine
    { cam: [0, 3.0, 12.0],   look: [0, 0, 0],         mobCam: [0, 3.0, 12.0], mobLook: [0, 0, 0] },
    // Frame 5 (Terrain): entire 4-peak mountain completely clear on right half
    { cam: [-2.9, 2.9, 9.4], look: [-2.15, -0.25, 0], mobCam: [-0.5, 2.7, 11.4], mobLook: [0, -1.5, 0] },
    // Frame 6 (Closing): subtle centered architectural landing ring
    { cam: [0, 2.4, 8.8],    look: [0, -0.3, 0],      mobCam: [0, 2.4, 10.6], mobLook: [0, -0.6, 0] },
  ];

  // Hide all groups initially except Frame 0
  groups.forEach((g, idx) => {
    if (!g) return;
    g.visible = idx === 0;
    g.scale.setScalar(idx === 0 ? 1 : 0.01);
  });

  let activeIdx = 0;
  let userYaw = 0, userPitch = 0, targetYaw = 0, targetPitch = 0;
  let dragging = false, lastX = 0, lastY = 0;

  // Allow drag-to-orbit on interactive 3D frames (Frames 2, 3, 5)
  window.addEventListener('pointerdown', e => {
    if (e.target.closest('button, a, input, .panel-card, .timeline-bar, header')) return;
    if (activeIdx === 2 || activeIdx === 3 || activeIdx === 5) {
      dragging = true; lastX = e.clientX; lastY = e.clientY;
    }
  });
  window.addEventListener('pointerup', () => { dragging = false; });
  window.addEventListener('pointermove', e => {
    if (!dragging) return;
    targetYaw = THREE.MathUtils.clamp(targetYaw + (e.clientX - lastX) * 0.006, -1.2, 1.2);
    targetPitch = THREE.MathUtils.clamp(targetPitch + (e.clientY - lastY) * 0.004, -0.35, 0.45);
    lastX = e.clientX; lastY = e.clientY;
  });

  function isMobile() { return window.innerWidth < 960; }

  function goTo(idx) {
    activeIdx = idx;
    targetYaw = 0; targetPitch = 0;

    // Immediately hide every non-active group so transitions never overlap two 3D sculptures
    groups.forEach((g, i) => {
      if (!g) return;
      gsap.killTweensOf(g.scale);
      gsap.killTweensOf(g.position);
      if (i !== idx) {
        g.visible = false;
        g.scale.setScalar(0.01);
      }
    });

    const nextG = groups[idx];
    if (nextG) {
      nextG.visible = true;
      nextG.scale.setScalar(0.72);
      nextG.position.y = -0.4;
      gsap.to(nextG.scale, { x: 1, y: 1, z: 1, duration: 0.65, ease: 'power3.out' });
      gsap.to(nextG.position, { y: 0, duration: 0.65, ease: 'power3.out' });
    }

    const cfg = configs[idx];
    const mob = isMobile();
    const camPos = mob ? cfg.mobCam : cfg.cam;
    const lookPos = mob ? cfg.mobLook : cfg.look;

    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(camTarget);
    gsap.to(camera.position, { x: camPos[0], y: camPos[1], z: camPos[2], duration: 0.72, ease: 'power3.out' });
    gsap.to(camTarget, { x: lookPos[0], y: lookPos[1], z: lookPos[2], duration: 0.72, ease: 'power3.out' });
  }

  function setRole(roleIdx) {
    roleModules.forEach((m, i) => {
      const isHot = i === roleIdx;
      m.halo.visible = isHot;
      gsap.to(m.grp.position, { y: isHot ? -1.32 : -1.6, duration: 0.45, ease: 'power2.out' });
      gsap.to(m.base.scale, { x: isHot ? 1.14 : 0.94, z: isHot ? 1.14 : 0.94, duration: 0.45, ease: 'power2.out' });
    });
    if (activeIdx === 2) {
      const r = roleModules[roleIdx];
      gsap.to(gRoles.rotation, { y: -r.grp.rotation.y * 0.85, duration: 0.65, ease: 'power2.out' });
    }
  }

  function setSkill(skillIdx) {
    peakPins.forEach((p, i) => {
      const hot = i === skillIdx;
      p.tip.material = hot ? matTerra : matCobalt;
      p.pin.material = hot ? matTerra : matCobalt;
      gsap.to(p.tip.scale, { x: hot ? 1.5 : 1, y: hot ? 1.5 : 1, z: hot ? 1.5 : 1, duration: 0.35, ease: 'power2.out' });
    });
    if (activeIdx === 5) {
      const angles = [-0.45, 0.35, -0.85, 0.75];
      gsap.to(gTerrain.rotation, { y: angles[skillIdx] || -0.3, duration: 0.65, ease: 'power2.out' });
    }
  }

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    goTo(activeIdx);
  }

  const clock = new THREE.Clock();
  let rafId = 0;
  function animate() {
    rafId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    userYaw += (targetYaw - userYaw) * 0.1;
    userPitch += (targetPitch - userPitch) * 0.1;

    if (gHero.visible) {
      ring1.rotation.z = t * 0.22;
      ring2.rotation.y = -t * 0.28;
      ring3.rotation.x = 1.1 + Math.sin(t * 0.35) * 0.12;
      heroCore.rotation.y = t * 0.55;
      heroCore.rotation.x = t * 0.25;
      heroSats.rotation.y = t * 0.18;
    }
    if (gTraj.visible) {
      gTraj.rotation.y = 0.18 + Math.sin(t * 0.45) * 0.14;
    }
    if (gRoles.visible) {
      roleModules.forEach((m, i) => {
        if (m.halo.visible) m.halo.rotation.z = t * 1.1;
        m.base.rotation.y = Math.sin(t * 0.5 + i) * 0.08;
      });
      gRoles.rotation.x = userPitch * 0.4;
    }
    if (gKnn.visible) {
      gKnn.rotation.y = t * 0.22 + userYaw;
      gKnn.rotation.x = 0.08 + userPitch;
      decisionWire.rotation.y = -t * 0.3;
    }
    if (gTerrain.visible) {
      gTerrain.rotation.y += (0.0018);
      gTerrain.rotation.x = userPitch * 0.35;
    }
    if (gClose.visible) {
      cRing1.rotation.z = t * 0.15;
      cRing2.rotation.z = -t * 0.22;
      cNeedle.rotation.y = t * 0.6;
    }

    camera.lookAt(camTarget);
    renderer.render(scene, camera);
  }

  resize();
  animate();

  return {
    ok: true,
    goTo,
    setRole,
    setK: updateKnn,
    setSkill,
    resize,
    destroy() { cancelAnimationFrame(rafId); renderer.dispose(); },
  };
}
