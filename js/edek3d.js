// Edek 3D w nagłówku edek.kids: model z Blendera (3d/edek.glb), oddycha, patrzy za kursorem, macha na start i po kliknięciu.
import * as THREE from 'three';
import { GLTFLoader } from './loaders/GLTFLoader.js';

const pudlo = document.getElementById('edek3d');
const zapas = document.getElementById('edek-zapas');
const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
} catch (e) {
  renderer = null;
}

if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  pudlo.appendChild(renderer.domElement);

  const scena = new THREE.Scene();
  const kamera = new THREE.PerspectiveCamera(30, 1, 0.01, 20);
  kamera.position.set(0, 0.58, 2.2);
  kamera.lookAt(0, 0.5, 0);

  scena.add(new THREE.HemisphereLight(0xfff4dd, 0x8fb8ff, 1.6));
  const slonce = new THREE.DirectionalLight(0xffffff, 2.4);
  slonce.position.set(1.5, 2.2, 2.5);
  scena.add(slonce);
  const kontra = new THREE.DirectionalLight(0x9fd8ff, 1.6);
  kontra.position.set(-2, 1.4, -1.5);
  scena.add(kontra);

  // cień pod stopami
  const cien = new THREE.Mesh(
    new THREE.CircleGeometry(0.28, 48),
    new THREE.MeshBasicMaterial({ color: 0x1d1b3a, transparent: true, opacity: 0.18 })
  );
  cien.rotation.x = -Math.PI / 2;
  cien.position.y = 0.002;
  scena.add(cien);

  const edek = new THREE.Group();
  scena.add(edek);
  const wezly = {};
  const start = {};

  new GLTFLoader().load('3d/edek.glb', (g) => {
    edek.add(g.scene);
    g.scene.traverse((o) => {
      if (o.name) { wezly[o.name] = o; start[o.name] = o.quaternion.clone(); }
      if (o.isMesh && o.material) o.material.envMapIntensity = 1;
    });
    pudlo.classList.add('gotowy');
    if (zapas) zapas.classList.add('ukryj');
    machanie = performance.now() / 1000 + 0.7;   // po rozjaśnieniu
  });

  const mysz = new THREE.Vector2(0, 0);
  addEventListener('pointermove', (e) => {
    mysz.x = (e.clientX / innerWidth) * 2 - 1;
    mysz.y = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  let machanie = -10;
  function pomachaj() { machanie = performance.now() / 1000; }
  pudlo.addEventListener('click', pomachaj);

  const osX = new THREE.Vector3(1, 0, 0), osY = new THREE.Vector3(0, 1, 0), osZ = new THREE.Vector3(0, 0, 1);
  const q = new THREE.Quaternion();
  function obroc(nazwa, os, kat) {
    const w = wezly[nazwa];
    if (!w) return;
    w.quaternion.copy(start[nazwa]).multiply(q.setFromAxisAngle(os, kat));
  }

  function rozmiar() {
    const r = pudlo.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    kamera.aspect = r.width / Math.max(r.height, 1);
    kamera.updateProjectionMatrix();
  }
  new ResizeObserver(rozmiar).observe(pudlo);
  rozmiar();

  let widoczny = true;
  new IntersectionObserver(([w]) => { widoczny = w.isIntersecting; }).observe(pudlo);

  const zegar = new THREE.Clock();
  let obrot = 0, kiwanie = 0;
  renderer.setAnimationLoop(() => {
    if (!widoczny) return;
    const t = zegar.getElapsedTime();
    const ruch = spokojnie ? 0 : 1;
    // oddech i lekkie bujanie
    edek.position.y = ruch * Math.sin(t * 2.1) * 0.012;
    obrot += ((mysz.x * 0.55) - obrot) * 0.06;
    kiwanie += ((mysz.y * 0.18) - kiwanie) * 0.06;
    edek.rotation.y = obrot + ruch * Math.sin(t * 0.7) * 0.08;
    obroc('e_glowa', osX, kiwanie);
    // machanie prawą ręką przez 2,4 s
    const m = performance.now() / 1000 - machanie;
    if (m >= 0 && m < 2.4 && !spokojnie) {
      const wejscie = Math.min(1, m / 0.35) * Math.min(1, (2.4 - m) / 0.35);
      obroc('e_ramie_P', osZ, -2.3 * wejscie);
      obroc('e_lokiec_P', osZ, (-0.5 + Math.sin(m * 11) * 0.45) * wejscie);
    } else {
      obroc('e_ramie_P', osZ, 0);
      obroc('e_lokiec_P', osZ, 0);
    }
    renderer.render(scena, kamera);
  });
}
