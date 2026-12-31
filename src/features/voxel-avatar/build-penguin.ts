import * as THREE from 'three';

export interface VoxelPenguinRig {
  root: THREE.Group;
  headGroup: THREE.Group;
  leftWing: THREE.Group;
  rightWing: THREE.Group;
  orbitCubes: THREE.Mesh[];
  hudBars: THREE.Mesh[];
  dispose: () => void;
}

const VOXEL = 0.16;

const addBlock = (
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  material: THREE.Material,
  geometries: THREE.BufferGeometry[],
  castShadow = true,
): THREE.Mesh => {
  const geo = new THREE.BoxGeometry(w * VOXEL, h * VOXEL, d * VOXEL);
  geometries.push(geo);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x * VOXEL, y * VOXEL, z * VOXEL);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};

const createContactShadowTexture = (): THREE.CanvasTexture => {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 8, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
    grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

export const buildVoxelPenguin = (isSoftwareGl: boolean): VoxelPenguinRig => {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const registerMat = <T extends THREE.Material>(mat: T): T => {
    materials.push(mat);
    return mat;
  };

  // Distinct PBR roughness/metalness contrast across adjacent voxel materials
  const navyMat = registerMat(
    new THREE.MeshStandardMaterial({ color: 0x1b2430, roughness: 0.72, metalness: 0.08 }),
  );
  const slateTrimMat = registerMat(
    new THREE.MeshStandardMaterial({ color: 0x223040, roughness: 0.58, metalness: 0.16 }),
  );
  const whiteMat = registerMat(
    new THREE.MeshStandardMaterial({ color: 0xe3e8ef, roughness: 0.9, metalness: 0.0 }),
  );
  const beakMat = registerMat(
    new THREE.MeshStandardMaterial({ color: 0xf5ba47, roughness: 0.48, metalness: 0.08 }),
  );
  const eyeMat = registerMat(
    new THREE.MeshStandardMaterial({ color: 0x06080d, roughness: 0.16, metalness: 0.3 }),
  );
  const eyeGlintMat = registerMat(
    new THREE.MeshBasicMaterial({ color: 0xe5ebf2 }),
  );
  const tealMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x26b9a6,
      emissive: 0x0d4f49,
      emissiveIntensity: 0.14,
      roughness: 0.35,
      metalness: 0.45,
    }),
  );
  const violetMat = registerMat(
    new THREE.MeshStandardMaterial({
      color: 0x6746dc,
      emissive: 0x2a1470,
      emissiveIntensity: 0.12,
      roughness: 0.38,
      metalness: 0.38,
    }),
  );
  const lensMat = registerMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x5ea2f5,
      emissive: 0x1e40af,
      emissiveIntensity: 0.2,
      roughness: 0.12,
      metalness: 0.05,
      clearcoat: 0.85,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: isSoftwareGl ? 0.58 : 0.68,
      depthWrite: false,
    }),
  );
  const hudMat = registerMat(
    new THREE.MeshBasicMaterial({ color: 0xf5f7fa }),
  );
  const pedestalTopMat = registerMat(
    new THREE.MeshStandardMaterial({ color: 0x16202b, roughness: 0.45, metalness: 0.35 }),
  );
  const pedestalBaseMat = registerMat(
    new THREE.MeshStandardMaterial({ color: 0x0f161f, roughness: 0.75, metalness: 0.15 }),
  );

  const root = new THREE.Group();

  // Floating Minecraft-inspired voxel island pedestal
  const pedestalGroup = new THREE.Group();
  pedestalGroup.position.set(0, -1.35, 0);
  addBlock(pedestalGroup, 14, 1.1, 14, 0, 0, 0, pedestalTopMat, geometries, false);
  addBlock(pedestalGroup, 11.2, 1.1, 11.2, 0, -1.1, 0, pedestalBaseMat, geometries, false);
  addBlock(pedestalGroup, 7.6, 0.9, 7.6, 0, -2.05, 0, slateTrimMat, geometries, false);
  // Subtle teal/violet/blue voxel edge accents
  addBlock(pedestalGroup, 1.4, 0.35, 0.35, -5.0, 0.6, 7.05, violetMat, geometries, false);
  addBlock(pedestalGroup, 1.4, 0.35, 0.35, 0, 0.6, 7.05, tealMat, geometries, false);
  addBlock(pedestalGroup, 1.4, 0.35, 0.35, 5.0, 0.6, 7.05, lensMat, geometries, false);
  root.add(pedestalGroup);

  // Soft radial contact shadow directly on the pedestal surface
  const shadowTex = createContactShadowTexture();
  textures.push(shadowTex);
  const shadowGeo = new THREE.PlaneGeometry(1.7, 1.7);
  geometries.push(shadowGeo);
  const shadowMat = registerMat(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    }),
  );
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.set(0, -1.255, 0);
  root.add(shadowPlane);

  // Torso (grounded right on top of pedestal via offset)
  const bodyGroup = new THREE.Group();
  bodyGroup.position.set(0, -0.58, 0);
  addBlock(bodyGroup, 7.2, 6.4, 5.6, 0, 0, 0, navyMat, geometries);
  addBlock(bodyGroup, 5.6, 5.0, 1.1, 0, -0.25, 2.55, whiteMat, geometries);
  addBlock(bodyGroup, 4.4, 1.0, 0.8, 0, 2.3, 2.5, whiteMat, geometries);

  // Little voxel tail in back
  addBlock(bodyGroup, 3.0, 1.4, 1.2, 0, -2.0, -3.1, navyMat, geometries);
  addBlock(bodyGroup, 2.2, 0.9, 0.9, 0, -2.1, -3.7, slateTrimMat, geometries);

  // Voxel feet resting flush on pedestal top
  addBlock(bodyGroup, 2.1, 0.9, 2.4, -1.9, -3.65, 1.2, beakMat, geometries);
  addBlock(bodyGroup, 2.1, 0.9, 2.4, 1.9, -3.65, 1.2, beakMat, geometries);

  // Articulated voxel wings / flippers (attached right at torso shoulders in VOXEL units)
  const flipperHighlightMat = registerMat(
    new THREE.MeshStandardMaterial({ color: 0x2c3e52, roughness: 0.55, metalness: 0.14 }),
  );

  const leftWing = new THREE.Group();
  leftWing.position.set(-3.65 * VOXEL, 1.75 * VOXEL, 0.15 * VOXEL);
  addBlock(leftWing, 1.35, 4.4, 3.2, -0.65, -1.9, 0, navyMat, geometries);
  addBlock(leftWing, 1.1, 1.2, 2.5, -0.75, -4.3, 0.15, navyMat, geometries);
  addBlock(leftWing, 0.45, 3.4, 2.0, -1.35, -2.1, 0.15, flipperHighlightMat, geometries);
  bodyGroup.add(leftWing);

  const rightWing = new THREE.Group();
  rightWing.position.set(3.65 * VOXEL, 1.75 * VOXEL, 0.15 * VOXEL);
  addBlock(rightWing, 1.35, 4.4, 3.2, 0.65, -1.9, 0, navyMat, geometries);
  addBlock(rightWing, 1.1, 1.2, 2.5, 0.75, -4.3, 0.15, navyMat, geometries);
  addBlock(rightWing, 0.45, 3.4, 2.0, 1.35, -2.1, 0.15, flipperHighlightMat, geometries);
  bodyGroup.add(rightWing);

  root.add(bodyGroup);

  // Head group (tracks cursor independently for lively character charm)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.52, 0.08);

  // Primary head silhouette
  addBlock(headGroup, 9.2, 7.6, 7.2, 0, 0, 0, navyMat, geometries);
  // Crown softening step
  addBlock(headGroup, 7.8, 1.0, 6.2, 0, 4.1, -0.1, navyMat, geometries);
  // Iconic spiky penguin tuft matching isotype
  addBlock(headGroup, 1.2, 1.5, 1.4, -0.35, 5.05, 0.3, navyMat, geometries);
  addBlock(headGroup, 1.0, 1.0, 1.2, 0.75, 4.8, 0.15, slateTrimMat, geometries);

  // Heart-shaped stepped white face mask matching isotype
  addBlock(headGroup, 7.8, 5.2, 0.9, 0, -0.65, 3.35, whiteMat, geometries);
  addBlock(headGroup, 3.1, 1.3, 0.9, -2.05, 2.15, 3.35, whiteMat, geometries);
  addBlock(headGroup, 3.1, 1.3, 0.9, 2.05, 2.15, 3.35, whiteMat, geometries);
  // Slight V notch at brow center
  addBlock(headGroup, 1.2, 0.75, 0.96, 0, 1.8, 3.4, navyMat, geometries);

  // Rounded voxel cheeks
  addBlock(headGroup, 0.85, 4.2, 4.6, -4.75, -0.5, 0.4, navyMat, geometries);
  addBlock(headGroup, 0.85, 4.2, 4.6, 4.75, -0.5, 0.4, navyMat, geometries);

  // Right eye (viewer's right, unobstructed)
  addBlock(headGroup, 1.35, 1.35, 0.55, 2.15, 0.35, 3.92, eyeMat, geometries, false);
  addBlock(headGroup, 0.42, 0.42, 0.25, 2.48, 0.68, 4.22, eyeGlintMat, geometries, false);

  // Left eye underneath the translucent scouter lens
  addBlock(headGroup, 1.25, 1.25, 0.5, -2.05, 0.35, 3.88, eyeMat, geometries, false);

  // Layered golden beak (matching isotype geometry)
  addBlock(headGroup, 2.6, 1.15, 1.45, 0, -0.75, 4.15, beakMat, geometries);
  addBlock(headGroup, 1.7, 0.72, 1.15, 0, -1.45, 4.02, beakMat, geometries);

  // Dragon Ball Z inspired Scouter on viewer's left side (-X)
  // Teal ear base cap
  addBlock(headGroup, 1.15, 2.65, 2.85, -5.25, 0.55, 1.1, tealMat, geometries);
  addBlock(headGroup, 0.65, 1.85, 2.05, -5.75, 0.55, 1.1, slateTrimMat, geometries);
  // Violet connecting bracket wrapping around temple to lens
  addBlock(headGroup, 1.15, 1.3, 4.05, -5.0, 0.55, 2.75, violetMat, geometries);
  addBlock(headGroup, 1.9, 1.2, 0.9, -4.3, 0.55, 4.45, violetMat, geometries);
  // Translucent blue scouter visor lens
  const visor = addBlock(headGroup, 4.35, 2.75, 0.42, -2.1, 0.55, 4.62, lensMat, geometries, false);
  visor.renderOrder = 2;

  // Pixel HUD glyphs inside scouter (matching the 3 top pixels + bottom bar in isotype!)
  const hudBars: THREE.Mesh[] = [];
  const bar1 = addBlock(headGroup, 0.55, 0.48, 0.18, -3.45, 1.12, 4.88, hudMat, geometries, false);
  const bar2 = addBlock(headGroup, 0.55, 0.48, 0.18, -2.65, 1.12, 4.88, hudMat, geometries, false);
  const bar3 = addBlock(headGroup, 0.55, 0.48, 0.18, -1.85, 1.12, 4.88, hudMat, geometries, false);
  const barWide = addBlock(headGroup, 1.95, 0.4, 0.18, -2.75, 0.42, 4.88, hudMat, geometries, false);
  bar1.renderOrder = 3;
  bar2.renderOrder = 3;
  bar3.renderOrder = 3;
  barWide.renderOrder = 3;
  hudBars.push(bar1, bar2, bar3, barWide);

  root.add(headGroup);

  // Orbiting mini Minecraft/voxel cubes around the penguin (subtle tech palette)
  const orbitCubes: THREE.Mesh[] = [];
  const cubeConfigs = [
    { size: 0.24, mat: tealMat, pos: [-1.42, 0.95, -0.35] },
    { size: 0.19, mat: violetMat, pos: [1.45, 0.65, -0.5] },
    { size: 0.16, mat: lensMat, pos: [1.28, -0.65, 0.7] },
    { size: 0.14, mat: beakMat, pos: [-1.25, -0.78, 0.55] },
    { size: 0.13, mat: tealMat, pos: [0.95, 1.48, -0.2] },
  ];

  cubeConfigs.forEach((cfg) => {
    const geo = new THREE.BoxGeometry(cfg.size, cfg.size, cfg.size);
    geometries.push(geo);
    const mesh = new THREE.Mesh(geo, cfg.mat);
    mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    mesh.rotation.set(0.4, 0.6, 0.2);
    mesh.userData = { baseY: cfg.pos[1], baseX: cfg.pos[0], baseZ: cfg.pos[2] };
    root.add(mesh);
    orbitCubes.push(mesh);
  });

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  return { root, headGroup, leftWing, rightWing, orbitCubes, hudBars, dispose };
};
