/**
 * The hero's 3D straight razor. Built from code (no model file) and loaded on demand by
 * <HeroRazor />, so three.js never weighs down the first paint.
 */
import {
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  SRGBColorSpace,
  Timer,
  WebGLRenderer,
  type BufferGeometry,
  type Material,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Handle angle when open (0 = folded over the blade). */
const OPEN_ANGLE = -2.05;
const FOV = 30;
/** World units that must always fit inside the canvas. */
const FRAME = 6.4;

function extrude(shape: Shape, depth: number, bevel: number) {
  const geometry = new ExtrudeGeometry(shape, {
    depth,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 4,
    curveSegments: 32,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

/* Every outline is drawn with the pivot pin at the origin and the blade pointing +x. */

function bladeShape() {
  const s = new Shape();
  s.moveTo(0.3, 0.12);
  s.bezierCurveTo(0.55, 0.14, 0.62, 0.36, 0.95, 0.38); // shoulder
  s.bezierCurveTo(1.8, 0.42, 2.6, 0.44, 3.2, 0.42); // spine
  s.bezierCurveTo(3.42, 0.3, 3.4, -0.12, 3.14, -0.36); // round point
  s.bezierCurveTo(2.4, -0.46, 1.6, -0.42, 0.9, -0.38); // cutting edge
  s.bezierCurveTo(0.72, -0.36, 0.72, -0.14, 0.3, -0.12); // heel
  s.closePath();
  return s;
}

function spineShape() {
  const s = new Shape();
  s.moveTo(0.85, 0.34);
  s.bezierCurveTo(1.8, 0.42, 2.6, 0.44, 3.2, 0.42);
  s.lineTo(3.24, 0.29);
  s.bezierCurveTo(2.6, 0.3, 1.8, 0.27, 0.95, 0.22);
  s.closePath();
  return s;
}

/** Tang, with the curled finger rest behind the pivot. */
function tangShape() {
  const s = new Shape();
  s.moveTo(0.4, 0.13);
  s.bezierCurveTo(0, 0.19, -0.45, 0.1, -0.75, 0.2);
  s.bezierCurveTo(-0.98, 0.3, -1.05, 0.55, -1.3, 0.58);
  s.bezierCurveTo(-1.45, 0.58, -1.45, 0.4, -1.3, 0.4);
  s.bezierCurveTo(-1.12, 0.36, -1.05, 0.02, -0.72, -0.04);
  s.bezierCurveTo(-0.4, -0.12, 0, -0.18, 0.4, -0.13);
  s.closePath();
  return s;
}

/** One side of the handle. */
function scaleShape() {
  const s = new Shape();
  s.moveTo(-0.22, 0);
  s.bezierCurveTo(-0.22, 0.24, 0.1, 0.24, 0.5, 0.2);
  s.bezierCurveTo(1.5, 0.08, 2.5, 0.16, 3.25, 0.34);
  s.bezierCurveTo(3.62, 0.4, 3.66, -0.2, 3.3, -0.24);
  s.bezierCurveTo(2.4, -0.34, 1.4, -0.3, 0.5, -0.22);
  s.bezierCurveTo(0.1, -0.2, -0.22, -0.22, -0.22, 0);
  return s;
}

/** The salon's name, etched into the blade. */
function engraving(fontFamily: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 160;
  const context = canvas.getContext("2d");
  if (context) {
    context.font = `italic 118px ${fontFamily}`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#4a3520";
    context.fillText("Hair Edge", 512, 84);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Renders into `host` and returns a disposer. Throws if WebGL is unavailable. */
export function createRazorScene(host: HTMLElement): () => void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Ask first: three.js logs loud errors of its own when it can't get a context.
  if (!document.createElement("canvas").getContext("webgl2")) {
    throw new Error("WebGL2 is not available");
  }
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, finePointer ? 2 : 1.5));
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.15;
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%";
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100);

  // Metal is only as good as what it reflects: a studio-like room, plus one warm key.
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();
  const key = new DirectionalLight(0xffdcae, 2.2);
  key.position.set(-3, 4, 5);
  scene.add(key);
  // A cool rim from the other side draws a bright line along the steel.
  const rim = new DirectionalLight(0xdfe8ff, 1.6);
  rim.position.set(4, -1, 2);
  scene.add(rim);

  const geometries: BufferGeometry[] = [];
  const materials: Material[] = [];

  const steel = new MeshPhysicalMaterial({ color: 0xf4f2ee, metalness: 1, roughness: 0.12 });
  const darkSteel = new MeshPhysicalMaterial({ color: 0xc4beb4, metalness: 1, roughness: 0.24 });
  const bronze = new MeshPhysicalMaterial({
    color: 0x7a4a22,
    metalness: 0.9,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
  });
  const brass = new MeshPhysicalMaterial({ color: 0xf0cb8c, metalness: 1, roughness: 0.18 });
  materials.push(steel, darkSteel, bronze, brass);

  const add = (parent: Group, geometry: BufferGeometry, material: Material) => {
    const mesh = new Mesh(geometry, material);
    geometries.push(geometry);
    parent.add(mesh);
    return mesh;
  };

  const razor = new Group();
  const blade = new Group();
  add(blade, extrude(bladeShape(), 0.03, 0.022), steel);
  add(blade, extrude(spineShape(), 0.09, 0.018), darkSteel);
  add(blade, extrude(tangShape(), 0.08, 0.025), darkSteel);

  const fontFamily =
    getComputedStyle(document.documentElement).getPropertyValue("--font-instrument").trim() ||
    "Georgia, serif";
  const etch = engraving(fontFamily);
  const etchMaterial = new MeshBasicMaterial({ map: etch, transparent: true, depthWrite: false });
  materials.push(etchMaterial);
  add(blade, new PlaneGeometry(1.7, 0.266), etchMaterial).position.set(1.95, -0.05, 0.042);
  razor.add(blade);

  const handle = new Group();
  const pin = new CylinderGeometry(0.085, 0.085, 0.36, 32);
  pin.rotateX(Math.PI / 2);
  const scaleGeometry = extrude(scaleShape(), 0.05, 0.035);
  for (const side of [1, -1]) {
    add(handle, scaleGeometry, bronze).position.z = side * 0.11;
  }
  add(handle, pin, brass);
  // The wedge and end pin that hold the two sides apart.
  add(handle, pin.clone(), brass).position.set(3.2, 0.04, 0);
  razor.add(handle);
  scene.add(razor);

  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  const onPointerMove = (event: PointerEvent) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
  };

  const timer = new Timer();
  let elapsed = 0;

  const draw = (delta: number) => {
    elapsed = reducedMotion ? 10 : elapsed + delta;
    // Entrance: swing in while the blade opens.
    const intro = 1 - Math.pow(1 - Math.min(1, elapsed / 2.2), 4);
    const idle = reducedMotion ? 0 : elapsed;
    const scroll = reducedMotion ? 0 : Math.min(1, window.scrollY / window.innerHeight);
    const ease = 1 - Math.exp(-delta * 5);
    eased.x += (pointer.x - eased.x) * ease;
    eased.y += (pointer.y - eased.y) * ease;

    handle.rotation.z = OPEN_ANGLE * intro;
    razor.rotation.set(
      0.12 + eased.y * 0.22 + Math.sin(idle * 0.7) * 0.05,
      -0.28 - (1 - intro) * 2.2 + eased.x * 0.4 + Math.sin(idle * 0.45) * 0.2 + scroll * 1.7,
      0.62 + scroll * 0.7,
    );
    razor.position.y = Math.sin(idle * 0.9) * 0.09 + scroll * 0.6;
    renderer.render(scene, camera);
  };

  // Centre the open razor on the origin so it turns about its own middle.
  handle.rotation.z = OPEN_ANGLE;
  const offset = { x: -0.55, y: 1.1 };
  blade.position.set(offset.x, offset.y, 0);
  handle.position.set(offset.x, offset.y, 0);

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = Math.max(FRAME, FRAME / camera.aspect) / (2 * Math.tan((FOV * Math.PI) / 360));
    camera.updateProjectionMatrix();
    draw(0);
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();

  let onScreen = true;
  const frame = () => {
    timer.update();
    draw(Math.min(timer.getDelta(), 0.1));
  };
  const sync = () => {
    if (reducedMotion) return;
    const running = onScreen && !document.hidden;
    if (running) timer.reset();
    renderer.setAnimationLoop(running ? frame : null);
  };
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    sync();
  });
  visibility.observe(host);
  document.addEventListener("visibilitychange", sync);
  if (finePointer && !reducedMotion) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }

  return () => {
    renderer.setAnimationLoop(null);
    resizeObserver.disconnect();
    visibility.disconnect();
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("pointermove", onPointerMove);
    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    etch.dispose();
    environment.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
