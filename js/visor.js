// Visor 3D del biplà muntat (peça 1 + peça 2 girada), amb three.js.
import * as THREE from 'three';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let renderer, scene, camera, controls, host;
const loader = new STLLoader();
const geoms = Promise.all([
  loader.loadAsync('models/bipla-peca1-cos.stl'),
  loader.loadAsync('models/bipla-peca2-ala-superior.stl'),
]);

function build(g1, g2) {
  scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8899aa, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(120, -160, 260); scene.add(sun);

  const plane = new THREE.Group();
  const m1 = new THREE.Mesh(g1, new THREE.MeshStandardMaterial({ color: 0xf08a24, roughness: .55 }));
  const m2 = new THREE.Mesh(g2, new THREE.MeshStandardMaterial({ color: 0x1f6fd1, roughness: .55 }));
  // l'ala superior s'imprimeix amb els muntants cap amunt: la girem i el bloc de la cabana entra al túnel del fuselatge
  m2.rotation.x = Math.PI; m2.position.set(-25.91, -118.4, 24.8);
  plane.add(m1, m2);
  plane.position.set(-7.5, 50, 0);          // centra l'avió
  scene.add(plane);

  const grid = new THREE.GridHelper(260, 26, 0x9fb6cc, 0xd5e1ec); grid.rotation.x = Math.PI / 2; grid.position.z = -0.1;
  scene.add(grid);

  camera = new THREE.PerspectiveCamera(35, 1.6, 1, 3000);
  camera.up.set(0, 0, 1); camera.position.set(-190, -260, 170);
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 0, 10); controls.enableDamping = true; controls.autoRotate = true; controls.autoRotateSpeed = 1.2;
  controls.addEventListener('start', () => (controls.autoRotate = false));
  renderer.setAnimationLoop(() => {
    if (!host || !host.isConnected) return;
    controls.update(); renderer.render(scene, camera);
  });
}

window.mostraVisor = async (el) => {
  host = el;
  const [g1, g2] = await geoms.catch(() => [null, null]);
  if (!g1) { el.insertAdjacentHTML('beforeend', '<p style="padding:16px">No s\'ha pogut carregar el model 3D.</p>'); return; }
  if (!renderer) build(g1, g2);
  el.prepend(renderer.domElement);
  const fit = () => {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  fit(); new ResizeObserver(fit).observe(el);
};

// si el pas amb el visor ja s'ha pintat abans que es carregués aquest mòdul, l'activem ara
const pendent = document.getElementById('viewer');
if (pendent && !pendent.querySelector('canvas')) window.mostraVisor(pendent);
