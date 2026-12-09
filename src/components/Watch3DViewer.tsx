import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useLanguage } from '../context/LanguageContext';
import { Watch } from '../types';
import { playLuxuryChime } from '../utils/audio';
import {
  X,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  Check,
  Sparkles,
  Layers,
} from 'lucide-react';

interface Watch3DViewerProps {
  onClose?: () => void;
  initialWatch?: Watch;
}

type CameraPreset = 'angle' | 'front' | 'profile' | 'caseback';

const CAMERA_PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number]; label: string }> = {
  angle: { pos: [2.4, 2.2, 4.4], target: [0, 0, 0], label: '3D 45°' },
  front: { pos: [0, 0.05, 5.2], target: [0, 0, 0], label: 'Esfera' },
  profile: { pos: [5.1, 0.45, 0.8], target: [0, 0, 0], label: 'Perfil' },
  caseback: { pos: [-0.8, -0.4, -5.0], target: [0, 0, 0], label: 'Fons Safir' },
};

// Reusable math scratch objects (zero GC in loop)
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function detectMaterialTheme(watch: Watch) {
  const mat = watch.case.material.toLowerCase();
  const bezel = watch.case.bezel.toLowerCase();
  const dialColor = watch.dial.color.toLowerCase();
  const isRoseGold = mat.includes('rosa') || mat.includes('rose');
  const isPlatinum = mat.includes('platí') || mat.includes('platin');
  const isWhiteGold = mat.includes('blanc') || mat.includes('white');
  const isTitanium = mat.includes('titani') || mat.includes('titan');
  const isSapphireBezel =
    bezel.includes('safirs') ||
    bezel.includes('zafir') ||
    bezel.includes('sapphir') ||
    bezel.includes('saphir');
  const isDiamondBezel = mat.includes('diamant') || bezel.includes('diamant') || mat.includes('diamond') || bezel.includes('diamond');

  let metalHex = 0xd9a76a; // 18k Rose Gold default
  let roughness = 0.14;
  let accentHex = 0xe8c488;
  let dialBg = '#12151f';
  let dialSecondary = '#1b2030';
  let strapHex = 0x2a1d17;

  if (isPlatinum || isWhiteGold) {
    metalHex = 0xe6eaf0;
    roughness = 0.1;
    accentHex = 0xffffff;
    dialBg = watch.isWomen ? '#101524' : '#0d1018';
    dialSecondary = '#1c243b';
    strapHex = watch.isWomen ? 0x162244 : 0x12141a;
  } else if (isTitanium) {
    metalHex = 0x7a828e;
    roughness = 0.28;
    accentHex = 0xaeb7c4;
    dialBg = '#0b0e15';
    dialSecondary = '#151b28';
    strapHex = 0x1a1e26;
  } else if (isRoseGold && watch.isWomen) {
    metalHex = 0xdfb182;
    roughness = 0.11;
    dialBg = '#ece6de'; // Australian mother-of-pearl tone
    dialSecondary = '#d9cfc2';
    strapHex = 0xe8e2d8; // White silk satin
  } else if (
    isRoseGold &&
    (dialColor.includes('blau') || dialColor.includes('azul') || dialColor.includes('blue') || dialColor.includes('bleu'))
  ) {
    dialBg = '#0c1c3d';
    dialSecondary = '#132c5e';
    strapHex = 0x1a1c26;
  }

  return {
    metalHex,
    roughness,
    accentHex,
    dialBg,
    dialSecondary,
    strapHex,
    isRoseGold,
    isTitanium,
    isSapphireBezel,
    isDiamondBezel,
    isPearlDial: Boolean(watch.isWomen && !isSapphireBezel),
    isSmart: Boolean(watch.isSmart),
  };
}

function createDialTexture(watch: Watch, theme: ReturnType<typeof detectMaterialTheme>, maxAniso: number): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  // Radial sunburst / guilloché base gradient
  const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, size * 0.48);
  grad.addColorStop(0, theme.dialSecondary);
  grad.addColorStop(0.65, theme.dialBg);
  grad.addColorStop(1, theme.isPearlDial ? '#cfc5b7' : '#05070b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric guilloché grooves
  ctx.strokeStyle = theme.isPearlDial ? 'rgba(180,145,95,0.14)' : 'rgba(202,161,101,0.1)';
  ctx.lineWidth = 1.2;
  for (let r = 80; r < 460; r += 9) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Sunburst rays
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 120; i++) {
    ctx.rotate((Math.PI * 2) / 120);
    ctx.strokeStyle = theme.isPearlDial ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.03)';
    ctx.beginPath();
    ctx.moveTo(90, 0);
    ctx.lineTo(440, 0);
    ctx.stroke();
  }
  ctx.restore();

  // Outer minute track
  ctx.strokeStyle = theme.isPearlDial ? '#705836' : '#caa165';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 442, 0, Math.PI * 2);
  ctx.stroke();

  for (let m = 0; m < 60; m++) {
    const angle = (m / 60) * Math.PI * 2 - Math.PI / 2;
    const isMajor = m % 5 === 0;
    const r1 = isMajor ? 416 : 426;
    const r2 = 438;
    ctx.strokeStyle = theme.isPearlDial ? '#6e5635' : isMajor ? '#e8c488' : 'rgba(202,161,101,0.55)';
    ctx.lineWidth = isMajor ? 4 : 1.8;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
    ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
    ctx.stroke();
  }

  // Brand Signatures at 12 o'clock
  ctx.fillStyle = theme.isPearlDial ? '#3c2e1c' : '#f3e3c3';
  ctx.font = '600 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('VAUCHER & GENÈVE', cx, cy - 170);

  ctx.fillStyle = theme.isPearlDial ? '#7e623a' : '#caa165';
  ctx.font = '500 18px monospace';
  ctx.fillText(watch.isSmart ? 'SWISS CONNECTED · EAL6+' : 'POINÇON DE GENÈVE', cx, cy - 135);

  if (theme.isSmart) {
    // Smart OLED telemetry arcs
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx - 145, cy, 74, -Math.PI * 0.7, Math.PI * 0.65);
    ctx.stroke();

    ctx.fillStyle = '#e0f2fe';
    ctx.font = '600 22px monospace';
    ctx.fillText('68 BPM', cx - 145, cy + 8);

    ctx.strokeStyle = '#caa165';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx + 145, cy, 74, -Math.PI * 0.5, Math.PI * 1.1);
    ctx.stroke();

    ctx.fillStyle = '#f3d89c';
    ctx.font = '600 22px monospace';
    ctx.fillText('98% EAL6+', cx + 145, cy + 8);
  } else {
    // Moonphase / Subdial ring at 6 o'clock backdrop
    ctx.fillStyle = '#0c1836';
    ctx.beginPath();
    ctx.arc(cx, cy + 160, 96, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#caa165';
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  // Swiss Made at 6
  ctx.fillStyle = theme.isPearlDial ? '#4d3b24' : '#9ca5b8';
  ctx.font = '500 16px Georgia, serif';
  ctx.fillText('SWISS MADE', cx, cy + 402);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;
  texture.needsUpdate = true;
  return texture;
}

function createLeatherTexture(baseHex: number, maxAniso: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const c = new THREE.Color(baseHex);
  ctx.fillStyle = `rgb(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)})`;
  ctx.fillRect(0, 0, size, size);

  // Alligator scale pattern
  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = 3;
  const stepX = 64;
  const stepY = 56;
  for (let y = 0; y < size; y += stepY) {
    for (let x = 0; x < size; x += stepX) {
      ctx.strokeRect(x + 4, y + 4, stepX - 8, stepY - 8);
    }
  }

  // Hand-sewn edge stitching
  ctx.strokeStyle = '#d4b47c';
  ctx.lineWidth = 3.5;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.moveTo(30, 0);
  ctx.lineTo(30, size);
  ctx.moveTo(size - 30, 0);
  ctx.lineTo(size - 30, size);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

export const Watch3DViewer: React.FC<Watch3DViewerProps> = ({ onClose, initialWatch }) => {
  const { active3DWatch, is3DModalOpen, setIs3DModalOpen, addToCart } = useCart();
  const { formatPrice } = useCurrency();
  const { t } = useLanguage();

  const currentWatch = initialWatch || active3DWatch;
  const canvasMountRef = useRef<HTMLDivElement | null>(null);

  const [explodeTarget, setExplodeTarget] = useState(0);
  const [activePreset, setActivePreset] = useState<CameraPreset>('angle');
  const [autoRotate, setAutoRotate] = useState(true);
  const [isHudCollapsed, setIsHudCollapsed] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Refs synced cleanly into the WebGL loop without re-creating renderer
  const explodeTargetRef = useRef(0);
  const autoRotateRef = useRef(true);
  const presetTriggerRef = useRef<{ preset: CameraPreset; active: boolean }>({
    preset: 'angle',
    active: false,
  });

  useEffect(() => {
    explodeTargetRef.current = explodeTarget;
  }, [explodeTarget]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  const handleSelectPreset = (preset: CameraPreset) => {
    setActivePreset(preset);
    presetTriggerRef.current = { preset, active: true };
  };

  const handleClose = () => {
    setIs3DModalOpen(false);
    if (onClose) onClose();
  };

  const handleAdd = () => {
    addToCart(currentWatch);
    playLuxuryChime();
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1300);
  };

  useEffect(() => {
    if (!is3DModalOpen && !initialWatch) return;
    const container = canvasMountRef.current;
    if (!container) return;

    // Software-WebGL probe per skill directive
    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 640;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0a09);
    scene.fog = new THREE.FogExp2(0x0b0a09, 0.045);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(...CAMERA_PRESETS.angle.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio environment reflections (critical for metals and crystal)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    scene.environment = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Three-point horological studio lighting
    const hemiLight = new THREE.HemisphereLight(0xdce6f7, 0x161210, 0.65);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(4.5, 6.0, 5.5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9fc2ff, 1.4);
    rimLight.position.set(-5.0, -3.0, -4.5);
    scene.add(rimLight);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.6;
    controls.maxDistance = 9.0;
    controls.addEventListener('start', () => {
      presetTriggerRef.current.active = false;
    });

    // Build Composite 3D Watch Group
    const watchGroup = new THREE.Group();
    scene.add(watchGroup);

    const theme = detectMaterialTheme(currentWatch);
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const caseMetalMat = new THREE.MeshPhysicalMaterial({
      color: theme.metalHex,
      metalness: 0.96,
      roughness: theme.roughness,
      clearcoat: 0.35,
      clearcoatRoughness: 0.1,
    });

    const accentMetalMat = new THREE.MeshStandardMaterial({
      color: theme.accentHex,
      metalness: 0.94,
      roughness: 0.12,
    });

    const bluedSteelMat = new THREE.MeshStandardMaterial({
      color: 0x1a4ca8,
      metalness: 0.9,
      roughness: 0.18,
    });

    const rubyMat = new THREE.MeshPhysicalMaterial({
      color: 0xb91c4a,
      metalness: 0.1,
      roughness: 0.08,
      clearcoat: 1.0,
    });

    // Layer Groups for Smooth Exploded View
    const layerCrystal = new THREE.Group();
    const layerBezel = new THREE.Group();
    const layerHands = new THREE.Group();
    const layerDial = new THREE.Group();
    const layerTourbillon = new THREE.Group();
    const layerCase = new THREE.Group();
    const layerCaseback = new THREE.Group();
    const layerStraps = new THREE.Group();

    watchGroup.add(
      layerCase,
      layerStraps,
      layerCaseback,
      layerDial,
      layerTourbillon,
      layerHands,
      layerBezel,
      layerCrystal
    );

    // 1. Main Sculpted Watch Case & Lugs
    const caseBodyGeo = new THREE.CylinderGeometry(1.42, 1.38, 0.42, 72);
    caseBodyGeo.rotateX(Math.PI / 2);
    const caseBody = new THREE.Mesh(caseBodyGeo, caseMetalMat);
    caseBody.castShadow = true;
    layerCase.add(caseBody);

    // Inner dark movement housing wall
    const innerRingGeo = new THREE.CylinderGeometry(1.26, 1.26, 0.38, 64, 1, true);
    innerRingGeo.rotateX(Math.PI / 2);
    const innerRing = new THREE.Mesh(
      innerRingGeo,
      new THREE.MeshStandardMaterial({ color: 0x161922, metalness: 0.85, roughness: 0.3, side: THREE.DoubleSide })
    );
    layerCase.add(innerRing);

    // 4 Sculpted Lugs
    const lugPositions: [number, number][] = [
      [-0.78, 1.35],
      [0.78, 1.35],
      [-0.78, -1.35],
      [0.78, -1.35],
    ];
    const lugGeo = new THREE.BoxGeometry(0.24, 0.62, 0.28);
    lugPositions.forEach(([lx, ly]) => {
      const lug = new THREE.Mesh(lugGeo, caseMetalMat);
      lug.position.set(lx, ly, -0.02);
      lug.rotation.x = ly > 0 ? 0.22 : -0.22;
      layerCase.add(lug);
    });

    // Fluted Crown at 3 o'clock
    const crownGroup = new THREE.Group();
    const crownTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 0.2, 24),
      caseMetalMat
    );
    crownTube.rotation.z = Math.PI / 2;
    const crownCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.17, 0.16, 0.18, 28),
      caseMetalMat
    );
    crownCap.rotation.z = Math.PI / 2;
    crownCap.position.x = 0.12;
    crownGroup.add(crownTube, crownCap);
    crownGroup.position.set(1.46, 0, 0);
    layerCase.add(crownGroup);

    // Chrono Pushers if chronograph
    if (currentWatch.id.includes('chrono')) {
      [0.48, -0.48].forEach((py) => {
        const pusher = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.22, 20),
          caseMetalMat
        );
        pusher.rotation.z = Math.PI / 2;
        pusher.position.set(1.44, py, 0);
        pusher.rotation.y = py > 0 ? -0.32 : 0.32;
        layerCase.add(pusher);
      });
    }

    // 2. Stepped Bezel + Gem Setting (Diamonds or Sapphires if Ladies)
    const bezelGeo = new THREE.TorusGeometry(1.31, 0.12, 28, 72);
    const bezelMesh = new THREE.Mesh(bezelGeo, caseMetalMat);
    bezelMesh.position.z = 0.2;
    layerBezel.add(bezelMesh);

    if (theme.isDiamondBezel || theme.isSapphireBezel) {
      const gemCount = 44;
      const gemGeo = theme.isSapphireBezel
        ? new THREE.BoxGeometry(0.09, 0.14, 0.06)
        : new THREE.OctahedronGeometry(0.065, 1);
      const gemMat = theme.isSapphireBezel
        ? new THREE.MeshPhysicalMaterial({ color: 0x1642b8, metalness: 0.1, roughness: 0.05, clearcoat: 1.0 })
        : new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0.05, roughness: 0.02, clearcoat: 1.0 });

      const gemInstanced = new THREE.InstancedMesh(gemGeo, gemMat, gemCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < gemCount; i++) {
        const angle = (i / gemCount) * Math.PI * 2;
        dummy.position.set(Math.cos(angle) * 1.31, Math.sin(angle) * 1.31, 0.31);
        dummy.rotation.set(0, 0, angle);
        dummy.updateMatrix();
        gemInstanced.setMatrixAt(i, dummy.matrix);
      }
      gemInstanced.computeBoundingSphere();
      layerBezel.add(gemInstanced);
    }

    // 3. Textured Guilloché Dial & 12 Applied Indices
    const dialTexture = createDialTexture(currentWatch, theme, maxAniso);
    const dialGeo = new THREE.CircleGeometry(1.24, 72);
    const dialMat = new THREE.MeshStandardMaterial({
      map: dialTexture,
      roughness: theme.isPearlDial ? 0.25 : 0.4,
      metalness: theme.isPearlDial ? 0.15 : 0.45,
    });
    const dialMesh = new THREE.Mesh(dialGeo, dialMat);
    dialMesh.position.z = 0.09;
    layerDial.add(dialMesh);

    // 12 Real 3D Faceted Indices
    const indexGeo = new THREE.BoxGeometry(0.045, 0.14, 0.03);
    const indexInstanced = new THREE.InstancedMesh(indexGeo, accentMetalMat, 12);
    const idxDummy = new THREE.Object3D();
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      idxDummy.position.set(Math.sin(angle) * 1.02, Math.cos(angle) * 1.02, 0.115);
      idxDummy.rotation.set(0, 0, -angle);
      idxDummy.scale.set(i % 3 === 0 ? 1.45 : 1.0, i % 3 === 0 ? 1.25 : 1.0, 1);
      idxDummy.updateMatrix();
      indexInstanced.setMatrixAt(i, idxDummy.matrix);
    }
    indexInstanced.computeBoundingSphere();
    layerDial.add(indexInstanced);

    // 4. Flying Tourbillon Mechanism at 6 o'clock (or Balance/Aperture)
    const tourbillonCage = new THREE.Group();
    tourbillonCage.position.set(0, -0.45, 0.115);

    const cageRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 16, 48), accentMetalMat);
    const bridgeBar = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.038, 0.026), accentMetalMat);
    const balanceWheel = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.015, 12, 36), caseMetalMat);
    const centerRuby = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 16), rubyMat);
    centerRuby.rotation.x = Math.PI / 2;

    tourbillonCage.add(cageRing, bridgeBar, balanceWheel, centerRuby);
    layerTourbillon.add(tourbillonCage);

    // 5. Real 3D Faceted Hands tracking local time
    const hourHandGroup = new THREE.Group();
    const hourShape = new THREE.BoxGeometry(0.055, 0.62, 0.02);
    hourShape.translate(0, 0.25, 0);
    const hourMesh = new THREE.Mesh(hourShape, accentMetalMat);
    hourHandGroup.add(hourMesh);
    hourHandGroup.position.z = 0.145;

    const minHandGroup = new THREE.Group();
    const minShape = new THREE.BoxGeometry(0.04, 0.92, 0.02);
    minShape.translate(0, 0.4, 0);
    const minMesh = new THREE.Mesh(minShape, accentMetalMat);
    minHandGroup.add(minMesh);
    minHandGroup.position.z = 0.17;

    const secHandGroup = new THREE.Group();
    const secShape = new THREE.BoxGeometry(0.016, 1.05, 0.014);
    secShape.translate(0, 0.42, 0);
    const secMesh = new THREE.Mesh(secShape, bluedSteelMat);
    const secCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.03, 20), accentMetalMat);
    secCap.rotation.x = Math.PI / 2;
    secHandGroup.add(secMesh, secCap);
    secHandGroup.position.z = 0.195;

    layerHands.add(hourHandGroup, minHandGroup, secHandGroup);

    // 6. Anti-Reflective Domed Sapphire Crystal
    const crystalGeo = new THREE.CylinderGeometry(1.24, 1.24, 0.05, 64);
    crystalGeo.rotateX(Math.PI / 2);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xeaf4ff,
      metalness: 0.0,
      roughness: 0.04,
      clearcoat: 1.0,
      ior: 1.77,
      transmission: isSoftwareGl ? 0 : 0.92,
      transparent: true,
      opacity: isSoftwareGl ? 0.22 : 1.0,
      depthWrite: false,
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    crystalMesh.position.z = 0.26;
    crystalMesh.renderOrder = 10;
    layerCrystal.add(crystalMesh);

    // 7. Exhibition Caseback & Oscillating 22k Gold Rotor
    const casebackRing = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.11, 20, 64), caseMetalMat);
    casebackRing.position.z = -0.21;
    const rotorGroup = new THREE.Group();
    rotorGroup.position.z = -0.15;
    const rotorFan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.035, 36, 1, false, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xdfb259, metalness: 0.96, roughness: 0.16 })
    );
    rotorFan.rotation.x = Math.PI / 2;
    rotorGroup.add(rotorFan);
    layerCaseback.add(casebackRing, rotorGroup);

    // 8. Ergonomic Stitched Straps
    const leatherTex = createLeatherTexture(theme.strapHex, maxAniso);
    const strapMat = new THREE.MeshStandardMaterial({
      map: leatherTex,
      roughness: 0.72,
      metalness: 0.05,
    });

    const topStrap = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.85, 0.14), strapMat);
    topStrap.position.set(0, 2.25, -0.18);
    topStrap.rotation.x = 0.26;

    const bottomStrap = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.85, 0.14), strapMat);
    bottomStrap.position.set(0, -2.25, -0.18);
    bottomStrap.rotation.x = -0.26;

    const claspMesh = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.35, 0.18), caseMetalMat);
    claspMesh.position.set(0, -3.12, -0.45);
    claspMesh.rotation.x = -0.26;

    layerStraps.add(topStrap, bottomStrap, claspMesh);

    // Compile shader cache upfront when hardware GPU is available
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Resize listener
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 640;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop with software WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let currentExplode = 0;

    function afterDraw(cb: () => void) {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Real-time horological kinematics
      const d = new Date();
      const secs = d.getSeconds() + d.getMilliseconds() / 1000;
      const mins = d.getMinutes() + secs / 60;
      const hrs = (d.getHours() % 12) + mins / 60;

      secHandGroup.rotation.z = -(secs / 60) * Math.PI * 2;
      minHandGroup.rotation.z = -(mins / 60) * Math.PI * 2;
      hourHandGroup.rotation.z = -(hrs / 12) * Math.PI * 2;

      tourbillonCage.rotation.z -= dt * 0.95;
      balanceWheel.rotation.z = Math.sin(now * 0.015) * 0.45;
      rotorGroup.rotation.z += dt * 0.35;

      // Damped Exploded View separation
      currentExplode = THREE.MathUtils.damp(currentExplode, explodeTargetRef.current, 6, dt);
      layerCrystal.position.z = currentExplode * 1.15;
      layerBezel.position.z = currentExplode * 0.72;
      layerHands.position.z = currentExplode * 0.45;
      layerTourbillon.position.z = currentExplode * 0.25;
      layerDial.position.z = currentExplode * 0.08;
      layerCaseback.position.z = -currentExplode * 0.75;
      layerStraps.position.z = -currentExplode * 0.35;

      // Gentle auto-orbit showcase
      if (autoRotateRef.current && !presetTriggerRef.current.active) {
        watchGroup.rotation.y += dt * 0.24;
      }

      // Smooth damped camera preset transition
      if (presetTriggerRef.current.active) {
        const targetPreset = CAMERA_PRESETS[presetTriggerRef.current.preset];
        _targetPos.set(...targetPreset.pos);
        _targetLook.set(...targetPreset.target);

        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 5.5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 5.5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 5.5, dt);

        controls.target.lerp(_targetLook, 1 - Math.exp(-5.5 * dt));
        watchGroup.rotation.y = THREE.MathUtils.damp(watchGroup.rotation.y, 0, 5.5, dt);

        if (camera.position.distanceTo(_targetPos) < 0.04) {
          presetTriggerRef.current.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      controls.dispose();
      dialTexture.dispose();
      leatherTex.dispose();
      renderer.dispose();
    };
  }, [currentWatch.id, is3DModalOpen, initialWatch]);

  if (!is3DModalOpen && !initialWatch) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0b0a09] flex flex-col overflow-hidden select-none"
      onClick={handleClose}
    >
      {/* Top Minimal Floating Title Bar (Zero Viewport Occlusion) */}
      <div
        className="absolute top-4 inset-x-4 sm:inset-x-6 z-20 flex items-center justify-between pointer-events-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-auto px-4 py-2.5 rounded-xl bg-[#141210]/94 border border-[#2f2821] shadow-xl">
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#caa165] block">
            {t.viewer3D.atelierPrefix} · {currentWatch.reference}
          </span>
          <h2 className="font-serif text-base sm:text-lg text-[#fbf7ef] font-medium">
            {currentWatch.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleClose}
          className="pointer-events-auto p-2.5 rounded-full bg-[#141210]/94 hover:bg-[#221d18] text-[#d6cdc0] hover:text-[#fbf7ef] border border-[#342c24] transition-colors cursor-pointer shadow-xl"
          title={t.viewer3D.closeTitle}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Unobstructed Central WebGL Canvas Container */}
      <div
        ref={canvasMountRef}
        className="w-full h-full flex-1 cursor-grab active:cursor-grabbing"
        onClick={(e) => e.stopPropagation()}
      />

      {/* Unified Collapsible Bottom Control Dock */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-[94vw] max-w-4xl flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsHudCollapsed(!isHudCollapsed)}
          className="mb-1.5 px-3.5 py-1 rounded-t-lg bg-[#141210]/95 border border-b-0 border-[#2f2821] text-[11px] font-mono text-[#caa165] hover:text-[#fbf7ef] flex items-center gap-1.5 cursor-pointer"
        >
          {isHudCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>{t.viewer3D.showControls}</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>{t.viewer3D.hideControls}</span>
            </>
          )}
        </button>

        {!isHudCollapsed && (
          <div className="w-full bg-[#141210]/95 border border-[#2f2821] rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Exploded View Slider */}
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#caa165] shrink-0">
                <Layers className="w-3.5 h-3.5" />
                <span>{t.viewer3D.explodedLabel}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={explodeTarget}
                onChange={(e) => setExplodeTarget(parseFloat(e.target.value))}
                className="w-full md:w-32 accent-[#caa165] cursor-pointer"
                aria-label={t.viewer3D.explodedLabel}
              />
            </div>

            {/* Camera Angle Presets */}
            <div className="flex items-center gap-1 p-1 bg-[#0e0c0a] rounded-xl border border-[#27211b] overflow-x-auto max-w-full">
              {(Object.keys(CAMERA_PRESETS) as CameraPreset[]).map((presetKey) => (
                <button
                  key={presetKey}
                  type="button"
                  onClick={() => handleSelectPreset(presetKey)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-sans font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    activePreset === presetKey
                      ? 'bg-[#caa165] text-[#0b0a09] font-semibold'
                      : 'text-[#b2a898] hover:text-[#fbf7ef]'
                  }`}
                >
                  {t.viewer3D.presets[presetKey]}
                </button>
              ))}
            </div>

            {/* Rotation Toggle + Price & Bag CTA */}
            <div className="flex items-center gap-2.5 w-full md:w-auto justify-between md:justify-end">
              <button
                type="button"
                onClick={() => setAutoRotate(!autoRotate)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer flex items-center gap-1.5 ${
                  autoRotate
                    ? 'bg-[#211c17] border-[#caa165]/55 text-[#caa165]'
                    : 'bg-[#181512] border-[#322b23] text-[#a3998b]'
                }`}
                title={t.viewer3D.rotateTitle}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>360°</span>
              </button>

              <div className="text-right hidden sm:block">
                <span className="font-mono text-sm font-bold text-[#fbf7ef] tabular-nums block">
                  {formatPrice(currentWatch.priceUSD)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-[#b48332] via-[#caa165] to-[#d8ab5b] text-[#0b0a09] font-semibold text-xs rounded-lg shadow-lg transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
              >
                {justAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{t.viewer3D.added}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>{t.viewer3D.addToBag}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Subtle corner badge hint */}
      <div className="hidden lg:flex items-center gap-1.5 absolute bottom-4 right-5 text-[10px] font-mono text-[#918677] pointer-events-none">
        <Sparkles className="w-3 h-3 text-[#caa165]" />
        <span>{t.viewer3D.hint}</span>
      </div>
    </div>
  );
};
