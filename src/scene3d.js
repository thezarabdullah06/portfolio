import * as THREE from 'three';

// Continuous scroll-driven architectural Three.js backdrop.
// Frosted geodesic core, whisper-thin orbital ellipses, orbiting octahedron satellite,
// and subtle depth motes glide smoothly in 3D space as the visitor scrolls vertically.
export function createAmbient3D(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return { ok: false, setScrollProgress() {}, resize() {}, destroy() {} };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
  camera.position.set(0, 0.35, 9.6);
  const lookAt = new THREE.Vector3(0, 0, 0);

  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const rig = new THREE.Group();
  scene.add(rig);

  // Frosted low-poly geodesic core
  const icoGeo = new THREE.IcosahedronGeometry(1.58, 1);
  const icoFill = new THREE.Mesh(
    icoGeo,
    new THREE.MeshBasicMaterial({
      color: 0xdfe6ea,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
    })
  );
  const icoWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(icoGeo),
    new THREE.LineBasicMaterial({ color: 0x1d4e89, transparent: true, opacity: 0.24 })
  );
  const core = new THREE.Group();
  core.add(icoFill, icoWire);
  rig.add(core);

  // Inner faint wireframe octahedron core for architectural depth
  const innerGeo = new THREE.OctahedronGeometry(0.86, 0);
  const innerWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(innerGeo),
    new THREE.LineBasicMaterial({ color: 0xc84b31, transparent: true, opacity: 0.16 })
  );
  core.add(innerWire);

  // Orbital ellipses (cobalt, terracotta, subtle ink)
  function makeEllipse(rx, ry, color, opacity, tiltX, tiltY, tiltZ) {
    const curve = new THREE.EllipseCurve(0, 0, rx, ry, 0, Math.PI * 2, false, 0);
    const pts = curve.getPoints(108).map(p => new THREE.Vector3(p.x, p.y, 0));
    const line = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity })
    );
    line.rotation.set(tiltX, tiltY, tiltZ);
    return line;
  }

  const orb1 = makeEllipse(3.2, 1.55, 0x1d4e89, 0.24, 0.42, 0.25, -0.22);
  const orb2 = makeEllipse(2.6, 2.28, 0xc84b31, 0.18, -0.56, -0.34, 0.34);
  const orb3 = makeEllipse(3.9, 1.9, 0x141518, 0.08, 0.9, 0.14, 0.12);
  rig.add(orb1, orb2, orb3);

  // Orbiting secondary wireframe octahedron satellite attached to orb1
  const satGeo = new THREE.OctahedronGeometry(0.32, 0);
  const satFill = new THREE.Mesh(
    satGeo,
    new THREE.MeshBasicMaterial({
      color: 0xeae8e0,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
  );
  const satWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(satGeo),
    new THREE.LineBasicMaterial({ color: 0x1d4e89, transparent: true, opacity: 0.42 })
  );
  const satellite = new THREE.Group();
  satellite.add(satFill, satWire);
  orb1.add(satellite);

  // Subtle architectural dust motes for quiet depth parallax
  let seed = 404;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const count = 56;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (rand() - 0.5) * 12;
    pos[i * 3 + 1] = (rand() - 0.5) * 7.2;
    pos[i * 3 + 2] = (rand() - 0.5) * 5.2;
  }
  const ptsGeo = new THREE.BufferGeometry();
  ptsGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const motes = new THREE.Points(
    ptsGeo,
    new THREE.PointsMaterial({ color: 0x1d4e89, size: 0.055, transparent: true, opacity: 0.3 })
  );
  scene.add(motes);

  // Waypoints mapped smoothly across normalized vertical scroll [0..1]
  // 0.00 Hero -> 0.20 Profil -> 0.40 Pengalaman -> 0.62 Proyek -> 0.80 Penghargaan/Keahlian -> 1.00 Kontak
  const waypoints = [
    { t: 0.0,  x:  2.15, y:  0.12, z:  0.0,  scale: 1.06, rx: 0.14, ry: 0.2 },
    { t: 0.2,  x: -2.45, y: -0.25, z: -0.9,  scale: 0.88, rx: 0.42, ry: 1.25 },
    { t: 0.4,  x: -2.75, y:  0.22, z: -1.4,  scale: 0.8,  rx: 0.26, ry: 2.35 },
    { t: 0.62, x:  2.55, y: -0.32, z: -2.0,  scale: 0.78, rx: 0.58, ry: 3.65 },
    { t: 0.82, x: -2.2,  y:  0.18, z: -1.1,  scale: 0.9,  rx: 0.34, ry: 4.7 },
    { t: 1.0,  x:  0.0,  y: -0.05, z: -0.5,  scale: 1.08, rx: 0.2,  ry: 5.7 },
  ];

  function lerp(a, b, k) {
    return a + (b - a) * k;
  }

  function smoothstep(k) {
    return k * k * (3 - 2 * k);
  }

  function samplePath(p) {
    const clamped = Math.max(0, Math.min(1, p));
    for (let i = 0; i < waypoints.length - 1; i++) {
      const a = waypoints[i];
      const b = waypoints[i + 1];
      if (clamped >= a.t && clamped <= b.t) {
        const k = smoothstep((clamped - a.t) / Math.max(0.0001, b.t - a.t));
        return {
          x: lerp(a.x, b.x, k),
          y: lerp(a.y, b.y, k),
          z: lerp(a.z, b.z, k),
          scale: lerp(a.scale, b.scale, k),
          rx: lerp(a.rx, b.rx, k),
          ry: lerp(a.ry, b.ry, k),
        };
      }
    }
    return waypoints[waypoints.length - 1];
  }

  let targetScrollP = 0;
  let scrollP = 0;
  let ptrX = 0;
  let ptrY = 0;
  let smX = 0;
  let smY = 0;

  function readScrollProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScrollP = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  }

  function setScrollProgress(p) {
    targetScrollP = Math.max(0, Math.min(1, Number(p) || 0));
  }

  function onPointerMove(e) {
    ptrX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    ptrY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
  }

  window.addEventListener('scroll', readScrollProgress, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  function applyPose(elapsed) {
    const mob = window.innerWidth < 960;
    const pose = samplePath(scrollP);
    const sc = mob ? pose.scale * 0.7 : pose.scale;

    rig.position.set(mob ? pose.x * 0.22 : pose.x, mob ? 1.05 + pose.y * 0.5 : pose.y, pose.z);
    rig.scale.set(sc, sc, sc);
    rig.rotation.set(pose.rx, pose.ry, 0);

    const drift = reducedMotion ? 0 : elapsed;
    core.rotation.y = drift * 0.14 + scrollP * 1.1;
    core.rotation.x = drift * 0.08 + scrollP * 0.45;
    innerWire.rotation.y = -drift * 0.22;
    orb1.rotation.z = -0.22 + drift * 0.065 + scrollP * 0.65;
    orb2.rotation.z = 0.34 - drift * 0.05 - scrollP * 0.5;
    orb3.rotation.x = 0.9 + scrollP * 0.35;

    const satAngle = drift * 0.32 + scrollP * Math.PI * 2.2;
    satellite.position.set(Math.cos(satAngle) * 3.2, Math.sin(satAngle) * 1.55, 0);
    satellite.rotation.set(drift * 0.6, drift * 0.8, 0);

    motes.rotation.y = drift * 0.02 + scrollP * 0.32;
    motes.position.y = (scrollP - 0.5) * 0.75;

    camera.position.x = smX * (reducedMotion ? 0 : 0.36);
    camera.position.y = 0.35 - smY * (reducedMotion ? 0 : 0.22);
    camera.lookAt(lookAt);
  }

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    readScrollProgress();
    applyPose(clock.getElapsedTime());
    renderer.render(scene, camera);
  }

  const clock = new THREE.Clock();
  let rafId = 0;

  function tick() {
    rafId = requestAnimationFrame(tick);
    const t = clock.getElapsedTime();
    scrollP += (targetScrollP - scrollP) * (reducedMotion ? 1 : 0.065);
    smX += (ptrX - smX) * 0.05;
    smY += (ptrY - smY) * 0.05;
    applyPose(t);
    renderer.render(scene, camera);
  }

  readScrollProgress();
  scrollP = targetScrollP;
  resize();
  tick();

  return {
    ok: true,
    setScrollProgress,
    resize,
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', readScrollProgress);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.dispose();
    },
  };
}
