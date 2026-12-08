import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { EquipmentType } from '../types/farm';

interface EquipmentMaterials {
  body: THREE.MeshStandardMaterial;
  bodyDark: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  rubber: THREE.MeshStandardMaterial;
  rim: THREE.MeshStandardMaterial;
  metal: THREE.MeshStandardMaterial;
  accent: THREE.MeshStandardMaterial;
  light: THREE.MeshStandardMaterial;
}

function createMaterials(color: string): EquipmentMaterials {
  return {
    body: new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.32 }),
    bodyDark: new THREE.MeshStandardMaterial({ color: '#273238', roughness: 0.48, metalness: 0.38 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: '#8DBFD2',
      roughness: 0.08,
      metalness: 0.08,
      transmission: 0.28,
      transparent: true,
      opacity: 0.86,
    }),
    rubber: new THREE.MeshStandardMaterial({ color: '#17191A', roughness: 0.9, metalness: 0.02 }),
    rim: new THREE.MeshStandardMaterial({ color: '#B7B3A8', roughness: 0.35, metalness: 0.68 }),
    metal: new THREE.MeshStandardMaterial({ color: '#7A8588', roughness: 0.38, metalness: 0.72 }),
    accent: new THREE.MeshStandardMaterial({ color: '#D7A83F', roughness: 0.46, metalness: 0.38 }),
    light: new THREE.MeshStandardMaterial({
      color: '#FFF1B8',
      emissive: '#F6D77A',
      emissiveIntensity: 0.55,
      roughness: 0.25,
    }),
  };
}

function addMesh(
  group: THREE.Group,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  position: [number, number, number],
  rotation: [number, number, number] = [0, 0, 0]
) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function addWheel(
  group: THREE.Group,
  materials: EquipmentMaterials,
  position: [number, number, number],
  radius: number,
  width: number
) {
  const tire = addMesh(
    group,
    new THREE.CylinderGeometry(radius, radius, width, 18),
    materials.rubber,
    position,
    [0, 0, Math.PI / 2]
  );
  tire.receiveShadow = true;

  addMesh(
    group,
    new THREE.CylinderGeometry(radius * 0.48, radius * 0.48, width + 0.035, 14),
    materials.rim,
    position,
    [0, 0, Math.PI / 2]
  );
  addMesh(
    group,
    new THREE.CylinderGeometry(radius * 0.17, radius * 0.17, width + 0.07, 10),
    materials.bodyDark,
    position,
    [0, 0, Math.PI / 2]
  );
}

function createTractor(group: THREE.Group, materials: EquipmentMaterials) {
  addMesh(group, new RoundedBoxGeometry(3.5, 0.62, 1.65, 2, 0.12), materials.bodyDark, [0, 1.05, 0.1]);
  addMesh(group, new RoundedBoxGeometry(2.25, 1.05, 1.35, 2, 0.14), materials.body, [0, 1.62, -0.95]);
  addMesh(group, new RoundedBoxGeometry(1.1, 0.72, 0.16, 2, 0.05), materials.bodyDark, [0, 1.48, -1.67]);

  for (let index = 0; index < 5; index += 1) {
    addMesh(
      group,
      new THREE.BoxGeometry(0.82, 0.055, 0.06),
      materials.metal,
      [0, 1.25 + index * 0.13, -1.77]
    );
  }

  const cabCenter: [number, number, number] = [0, 2.55, 0.65];
  addMesh(group, new RoundedBoxGeometry(1.65, 0.16, 1.65, 2, 0.08), materials.body, [cabCenter[0], cabCenter[1] + 1.05, cabCenter[2]]);
  [-0.68, 0.68].forEach((x) => {
    [-0.68, 0.68].forEach((zOffset) => {
      addMesh(
        group,
        new THREE.BoxGeometry(0.11, 2.05, 0.11),
        materials.bodyDark,
        [cabCenter[0] + x, cabCenter[1], cabCenter[2] + zOffset]
      );
    });
  });
  addMesh(group, new THREE.BoxGeometry(1.42, 1.62, 0.06), materials.glass, [0, 2.58, -0.06]);
  addMesh(group, new THREE.BoxGeometry(0.06, 1.62, 1.4), materials.glass, [-0.75, 2.58, 0.65]);
  addMesh(group, new THREE.BoxGeometry(0.06, 1.62, 1.4), materials.glass, [0.75, 2.58, 0.65]);

  [-1.42, 1.42].forEach((x) => {
    addMesh(group, new RoundedBoxGeometry(0.72, 0.16, 2.15, 2, 0.07), materials.body, [x, 2.18, 0.55]);
    addWheel(group, materials, [x, 1.2, 0.55], 1.18, 0.58);
    addWheel(group, materials, [x, 0.67, -1.22], 0.67, 0.42);
  });

  addMesh(group, new THREE.CylinderGeometry(0.075, 0.095, 1.8, 9), materials.metal, [0.62, 3.25, 0.4]);
  addMesh(group, new RoundedBoxGeometry(1.25, 0.62, 0.42, 2, 0.08), materials.bodyDark, [0, 1.04, -1.95]);
  addMesh(group, new THREE.BoxGeometry(0.22, 0.18, 1.35), materials.metal, [0, 0.82, 2.0]);
  [-0.62, 0.62].forEach((x) => {
    addMesh(group, new THREE.SphereGeometry(0.16, 12, 8), materials.light, [x, 1.72, -1.67]);
  });
}

function createCombine(group: THREE.Group, materials: EquipmentMaterials) {
  addMesh(group, new RoundedBoxGeometry(5.8, 2.5, 3.05, 3, 0.2), materials.body, [0.25, 2.15, 0.25]);
  addMesh(group, new RoundedBoxGeometry(3.8, 1.85, 2.6, 3, 0.18), materials.accent, [0.55, 4, 0.35]);
  addMesh(group, new RoundedBoxGeometry(2.25, 2.25, 2.45, 3, 0.18), materials.bodyDark, [-1.75, 4.15, -0.05]);
  addMesh(group, new THREE.BoxGeometry(1.95, 1.72, 0.07), materials.glass, [-1.75, 4.25, -1.3]);
  addMesh(group, new THREE.BoxGeometry(0.07, 1.72, 2.12), materials.glass, [-2.92, 4.25, -0.05]);

  const header = new THREE.Group();
  header.position.set(0, 0, -4.75);
  group.add(header);
  addMesh(header, new RoundedBoxGeometry(8.4, 0.42, 1.2, 2, 0.08), materials.metal, [0, 1.15, 0]);
  addMesh(header, new THREE.BoxGeometry(8.6, 0.18, 0.28), materials.bodyDark, [0, 0.82, -0.35]);
  for (let index = 0; index < 18; index += 1) {
    addMesh(
      header,
      new THREE.ConeGeometry(0.12, 0.72, 5),
      materials.accent,
      [-4 + index * 0.47, 1.1, 0.5],
      [Math.PI / 2, 0, 0]
    );
  }
  addMesh(header, new THREE.CylinderGeometry(0.18, 0.18, 8.1, 10), materials.bodyDark, [0, 2.05, -0.08], [0, 0, Math.PI / 2]);
  [-3.8, 3.8].forEach((x) => {
    addMesh(header, new THREE.CylinderGeometry(0.11, 0.11, 2.15, 8), materials.bodyDark, [x, 1.5, 0.25]);
  });

  addMesh(group, new THREE.CylinderGeometry(0.16, 0.16, 5.2, 10), materials.metal, [3.25, 5.35, 0.35], [0, 0, Math.PI / 2]);
  addMesh(group, new THREE.CylinderGeometry(0.25, 0.25, 1.25, 10), materials.metal, [5.65, 4.8, 0.35]);
  addMesh(group, new RoundedBoxGeometry(2.2, 0.8, 1.8, 2, 0.1), materials.bodyDark, [0.15, 2.2, 2.05]);

  [-2.25, 2.25].forEach((x) => addWheel(group, materials, [x, 1.45, -1.55], 1.42, 0.72));
  [-2.35, 2.35].forEach((x) => addWheel(group, materials, [x, 0.82, 2.05], 0.78, 0.5));
}

function createGrainCart(group: THREE.Group, materials: EquipmentMaterials) {
  const hopper = addMesh(
    group,
    new THREE.CylinderGeometry(2.05, 1.05, 2.45, 4),
    materials.body,
    [0, 3.15, 0],
    [0, Math.PI / 4, 0]
  );
  hopper.scale.set(1, 1, 1.35);
  addMesh(group, new RoundedBoxGeometry(3.25, 0.24, 4.15, 2, 0.08), materials.metal, [0, 4.45, 0]);
  addMesh(group, new RoundedBoxGeometry(2.15, 0.28, 2.7, 2, 0.08), materials.bodyDark, [0, 1.75, 0]);
  addMesh(group, new THREE.CylinderGeometry(0.18, 0.18, 4.3, 10), materials.metal, [2.35, 4.15, 0], [0, 0, Math.PI / 2]);
  addMesh(group, new THREE.CylinderGeometry(0.26, 0.26, 1.2, 10), materials.metal, [4.25, 3.55, 0]);
  addMesh(group, new THREE.CylinderGeometry(0.13, 0.13, 2.1, 8), materials.metal, [-2.45, 1.35, 0], [0, 0, Math.PI / 2]);
  [-1.45, 1.45].forEach((x) => {
    [-1.45, 1.45].forEach((z) => addWheel(group, materials, [x, 0.92, z], 0.9, 0.52));
  });
}

function createSprayer(group: THREE.Group, materials: EquipmentMaterials) {
  addMesh(group, new RoundedBoxGeometry(4.4, 0.62, 2.35, 2, 0.1), materials.bodyDark, [0, 1.15, 0]);
  addMesh(group, new THREE.CylinderGeometry(1.35, 1.35, 3.2, 20), materials.body, [0.25, 3.25, 0.1]);
  addMesh(group, new THREE.CylinderGeometry(1.38, 1.38, 0.16, 20), materials.metal, [0.25, 4.92, 0.1]);
  addMesh(group, new RoundedBoxGeometry(1.8, 2, 1.75, 2, 0.14), materials.bodyDark, [-2.05, 2.85, 0]);
  addMesh(group, new THREE.BoxGeometry(1.5, 1.48, 0.06), materials.glass, [-2.05, 2.95, -0.9]);

  [-0.65, 0.65].forEach((z) => {
    addMesh(group, new THREE.BoxGeometry(8.5, 0.22, 0.22), materials.metal, [0.2, 2.65, z]);
    addMesh(group, new THREE.BoxGeometry(7.8, 0.12, 0.12), materials.bodyDark, [0.2, 2.35, z]);
  });
  addMesh(group, new THREE.BoxGeometry(0.18, 2.5, 0.18), materials.metal, [0.25, 2.3, 0]);
  [-1.55, 1.55].forEach((x) => {
    [-1.02, 1.02].forEach((z) => addWheel(group, materials, [x, 0.78, z], 0.78, 0.42));
  });
}

function createPlanter(group: THREE.Group, materials: EquipmentMaterials) {
  addMesh(group, new RoundedBoxGeometry(9.5, 0.38, 0.45, 2, 0.06), materials.bodyDark, [0, 1.62, 0]);
  addMesh(group, new THREE.BoxGeometry(0.32, 0.32, 4.4), materials.metal, [0, 1.62, 0]);

  for (let index = 0; index < 8; index += 1) {
    const x = -4.2 + index * 1.2;
    addMesh(group, new RoundedBoxGeometry(0.78, 1.05, 0.92, 2, 0.08), materials.body, [x, 2.35, 0]);
    addMesh(group, new THREE.CylinderGeometry(0.1, 0.1, 1.2, 8), materials.accent, [x, 1.15, 0.58], [Math.PI / 2, 0, 0]);
    addMesh(group, new RoundedBoxGeometry(0.28, 0.42, 1.3, 2, 0.05), materials.metal, [x, 0.88, -0.15]);
  }

  [-4.65, 4.65].forEach((x) => {
    [-1.15, 1.15].forEach((z) => addWheel(group, materials, [x, 0.55, z], 0.52, 0.3));
  });
}

export function createEquipmentModel(type: EquipmentType, color: string) {
  const group = new THREE.Group();
  group.name = `equipment-${type}`;
  const materials = createMaterials(color);

  if (type === 'tractor') createTractor(group, materials);
  if (type === 'combine') createCombine(group, materials);
  if (type === 'grainCart') createGrainCart(group, materials);
  if (type === 'sprayer') createSprayer(group, materials);
  if (type === 'planter') createPlanter(group, materials);

  group.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  return group;
}
