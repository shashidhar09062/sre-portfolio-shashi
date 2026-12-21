import * as THREE from 'three';

export const PALETTE = {
  bg: '#17191C',
  panel: '#202428',
  panelInset: '#1B1F22',
  elevated: '#292E32',
  steel: '#3D454A',
  steelLight: '#556067',
  metallic: '#C4C8C8',
  ivory: '#F2F0E9',
  silver: '#B5BBC0',
  orange: '#E97845',
  accentBright: '#FF8655',
  copper: '#A56B4D',
  ok: '#8FB7A0',
} as const;

type Materials = {
  hull: THREE.MeshStandardMaterial;
  hullDark: THREE.MeshStandardMaterial;
  panel: THREE.MeshStandardMaterial;
  elevated: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  steelLight: THREE.MeshStandardMaterial;
  silver: THREE.MeshStandardMaterial;
  ivory: THREE.MeshStandardMaterial;
  ivoryLit: THREE.MeshStandardMaterial;
  darkGlass: THREE.MeshStandardMaterial;
  orange: THREE.MeshStandardMaterial;
  orangeGlow: THREE.MeshBasicMaterial;
  copper: THREE.MeshStandardMaterial;
  ground: THREE.MeshStandardMaterial;
};

let cache: Materials | null = null;

function mat(color: string, metalness: number, roughness: number, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) {
  return new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
}

export function getMaterials(): Materials {
  if (cache) return cache;
  cache = {
    hull: mat('#30373C', 0.4, 0.6),
    hullDark: mat('#22282C', 0.3, 0.72),
    panel: mat('#202428', 0.3, 0.72),
    elevated: mat('#292E32', 0.35, 0.65),
    steel: mat('#3D454A', 0.5, 0.52),
    steelLight: mat('#556067', 0.55, 0.46),
    silver: mat('#8F979C', 0.6, 0.45),
    ivory: mat('#DAD6CB', 0.15, 0.68),
    ivoryLit: mat('#EBE7DC', 0.1, 0.52, { emissive: '#4A463C', emissiveIntensity: 0.4 }),
    darkGlass: mat('#111518', 0.7, 0.22),
    orange: mat('#E97845', 0.25, 0.38, { emissive: '#E97845', emissiveIntensity: 0.75 }),
    orangeGlow: new THREE.MeshBasicMaterial({ color: '#FF8655', toneMapped: false }),
    copper: mat('#A56B4D', 0.45, 0.48),
    ground: mat('#1B1F22', 0.1, 0.95),
  };
  return cache;
}

const boxCache = new Map<string, THREE.BoxGeometry>();
export function boxGeo(w: number, h: number, d: number) {
  const key = `${w}|${h}|${d}`;
  let g = boxCache.get(key);
  if (!g) {
    g = new THREE.BoxGeometry(w, h, d);
    boxCache.set(key, g);
  }
  return g;
}

const cylCache = new Map<string, THREE.CylinderGeometry>();
export function cylGeo(rTop: number, rBottom: number, h: number, seg = 16) {
  const key = `${rTop}|${rBottom}|${h}|${seg}`;
  let g = cylCache.get(key);
  if (!g) {
    g = new THREE.CylinderGeometry(rTop, rBottom, h, seg);
    cylCache.set(key, g);
  }
  return g;
}

const sphereCache = new Map<string, THREE.SphereGeometry>();
export function sphereGeo(r = 0.1, seg = 12) {
  const key = `${r}|${seg}`;
  let g = sphereCache.get(key);
  if (!g) {
    g = new THREE.SphereGeometry(r, seg, seg);
    sphereCache.set(key, g);
  }
  return g;
}

const coneCache = new Map<string, THREE.ConeGeometry>();
export function coneGeo(r: number, h: number, seg = 8) {
  const key = `${r}|${h}|${seg}`;
  let g = coneCache.get(key);
  if (!g) {
    g = new THREE.ConeGeometry(r, h, seg);
    coneCache.set(key, g);
  }
  return g;
}

const planeCache = new Map<string, THREE.PlaneGeometry>();
export function planeGeo(w: number, h: number) {
  const key = `${w}|${h}`;
  let g = planeCache.get(key);
  if (!g) {
    g = new THREE.PlaneGeometry(w, h);
    planeCache.set(key, g);
  }
  return g;
}

export type { Materials };
