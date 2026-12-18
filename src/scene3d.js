import * as THREE from 'three';
import gsap from 'gsap';

// Restrained, airy architectural Three.js layer (frosted translucent polyhedron + whisper-thin orbital rings + subtle depth motes).
// Adds true 3D spatial continuity between video frames without heavy/bulky 3D blocks competing with editorial content.
export function createAmbient3D(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    return { ok: false, goTo() {}, resize() {}, destroy() {} };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
  camera.position.set(0, 0.4, 9.6);
  const lookAt = new THREE.Vector3(0, 0, 0);

  // One continuous airy geometric sculpture that gently repositions and re-angles per frame
  const rig = new THREE.Group();
  scene.add(rig);

  // Frosted low-poly geodesic core (subtle sage-cobalt translucent fill + fine wireframe)
  const icoGeo = new THREE.IcosahedronGeometry(1.55, 1);
  const icoFill = new THREE.Mesh(
    icoGeo,
    new THREE.MeshBasicMaterial({ color: 0xdfe6ea, transparent: true, opacity: 0.42, depthWrite: false })
  );
  const icoWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(icoGeo),
    new THREE.LineBasicMaterial({ color: 0x1d4e89, transparent: true, opacity: 0.22 })
  );
  const core = new THREE.Group();
  core.add(icoFill, icoWire);
  rig.add(core);

  // Two whisper-thin orbital ellipses (cobalt & muted terracotta, matching architectural paper mood)
  function makeEllipse(rx, ry, color, opacity, tiltX, tiltY, tiltZ) {
    const curve = new THREE.EllipseCurve(0, 0, rx, ry, 0, Math.PI * 2, false, 0);
    const pts = curve.getPoints(96).map(p => new THREE.Vector3(p.x, p.y, 0));
    const line = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity })
    );
    line.rotation.set(tiltX, tiltY, tiltZ);
    return line;
  }

  const orb1 = makeEllipse(3.15, 1.55, 0x1d4e89, 0.22, 0.42, 0.25, -0.22);
  const orb2 = makeEllipse(2.55, 2.25, 0xc84b31, 0.18, -0.58, -0.35, 0.35);
  const orb3 = makeEllipse(3.85, 1.85, 0x141518, 0.08, 0.92, 0.15, 0.12);
  rig.add(orb1, orb2, orb3);

  // Fine architectural dust motes for quiet depth parallax
  let seed = 404;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const count = 48;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3]     = (rand() - 0.5) * 11;
    pos[i * 3 + 1] = (rand() - 0.5) * 6.5;
    pos[i * 3 + 2] = (rand() - 0.5) * 5;
  }
  const ptsGeo = new THREE.BufferGeometry();
  ptsGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const motes = new THREE.Points(
    ptsGeo,
    new THREE.PointsMaterial({ color: 0x1d4e89, size: 0.055, transparent: true, opacity: 0.32 })
  );
  scene.add(motes);

  // Subtle camera & sculpture choreography per frame (keeps 1 continuous calm spatial feel)
  const poses = [
    { x:  2.05, y:  0.10, z: 0.0,  scale: 1.05, rx: 0.15, ry: 0.2 }, // 01 Hero (frames behind portrait)
    { x: -2.45, y: -0.35, z: -1.0, scale: 0.85, rx: 0.45, ry: 1.1 }, // 02 Profil
    { x: -2.65, y:  0.25, z: -1.4, scale: 0.78, rx: 0.25, ry: 2.0 }, // 03 5 Peran
    { x:  0.00, y:  0.30, z: -2.6, scale: 0.72, rx: 0.65, ry: 2.8 }, // 04 2 Website Live (recedes quietly)
    { x:  2.75, y: -0.45, z: -1.8, scale: 0.76, rx: 0.35, ry: 3.6 }, // 05 Proyek Data/KNN/ERP/AI
    { x:  2.40, y:  0.15, z: -0.9, scale: 0.88, rx: 0.55, ry: 4.4 }, // 06 Penghargaan & Keahlian
    { x:  0.00, y: -0.10, z: -0.6, scale: 1.08, rx: 0.20, ry: 5.2 }, // 07 Kontak (gentle centered halo)
  ];

  let active = 0;
  let ptrX = 0, ptrY = 0, smX = 0, smY = 0;
  window.addEventListener('pointermove', e => {
    ptrX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    ptrY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  }, { passive: true });

  function goTo(idx) {
    active = idx;
    const p = poses[idx] || poses[0];
    const mob = window.innerWidth < 960;
    gsap.killTweensOf(rig.position);
    gsap.killTweensOf(rig.scale);
    gsap.killTweensOf(rig.rotation);
    gsap.to(rig.position, { x: mob ? 0 : p.x, y: mob ? 1.1 : p.y, z: p.z, duration: 0.9, ease: 'power3.out' });
    gsap.to(rig.scale, { x: mob ? p.scale * 0.75 : p.scale, y: mob ? p.scale * 0.75 : p.scale, z: mob ? p.scale * 0.75 : p.scale, duration: 0.9, ease: 'power3.out' });
    gsap.to(rig.rotation, { x: p.rx, y: p.ry, duration: 0.95, ease: 'power3.out' });
  }

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    goTo(active);
  }

  const clock = new THREE.Clock();
  let rafId = 0;
  function tick() {
    rafId = requestAnimationFrame(tick);
    const t = clock.getElapsedTime();
    smX += (ptrX - smX) * 0.05;
    smY += (ptrY - smY) * 0.05;

    core.rotation.y = t * 0.14;
    core.rotation.x = t * 0.08;
    orb1.rotation.z = -0.22 + t * 0.07;
    orb2.rotation.z = 0.35 - t * 0.05;
    motes.rotation.y = t * 0.025;

    camera.position.x = smX * 0.35;
    camera.position.y = 0.4 - smY * 0.22;
    camera.lookAt(lookAt);
    renderer.render(scene, camera);
  }

  resize();
  tick();
  return { ok: true, goTo, resize, destroy() { cancelAnimationFrame(rafId); renderer.dispose(); } };
}
