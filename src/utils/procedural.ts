import * as THREE from 'three';
import type { CropType, GrowthStage } from '../types/farm';
import { CROP_COLORS, GROWTH_STAGES } from '../constants/farmData';

export function createRicePlant(stage: GrowthStage, index: number): THREE.Group {
  const group = new THREE.Group();
  const colors = CROP_COLORS.rice;

  const heightMap: Record<GrowthStage, number> = {
    seedling: 0.15,
    growing: 0.4,
    mature: 0.7,
    harvest: 0.75,
  };

  const height = heightMap[stage];
  const baseColor = colors[stage];

  // Create multiple stalks per plant (rice grows in clumps)
  const stalkCount = stage === 'seedling' ? 2 : stage === 'growing' ? 4 : 6;

  for (let i = 0; i < stalkCount; i++) {
    const angle = (i / stalkCount) * Math.PI * 2;
    const radius = 0.02 + (stage === 'mature' ? 0.015 : 0);

    const stalkGeometry = new THREE.ConeGeometry(0.008, height, 4);
    const stalkMaterial = new THREE.MeshStandardMaterial({
      color: baseColor,
      roughness: 0.8,
      metalness: 0.1,
    });

    const stalk = new THREE.Mesh(stalkGeometry, stalkMaterial);
    stalk.position.set(
      Math.cos(angle) * radius,
      height / 2,
      Math.sin(angle) * radius
    );
    stalk.rotation.x = (Math.random() - 0.5) * 0.1;
    stalk.rotation.z = (Math.random() - 0.5) * 0.1;
    stalk.castShadow = true;
    stalk.receiveShadow = true;
    group.add(stalk);

    // Add rice panicles (seed heads) for mature/harvest
    if (stage === 'mature' || stage === 'harvest') {
      const panicleGeometry = new THREE.ConeGeometry(0.015, 0.12, 4);
      const panicleColor = stage === 'harvest' ? colors.harvest : '#D4A574';
      const panicleMaterial = new THREE.MeshStandardMaterial({
        color: panicleColor,
        roughness: 0.7,
        metalness: 0.1,
      });

      const panicle = new THREE.Mesh(panicleGeometry, panicleMaterial);
      panicle.position.set(
        Math.cos(angle) * radius,
        height + 0.06,
        Math.sin(angle) * radius
      );
      panicle.rotation.x = (Math.random() - 0.5) * 0.2;
      panicle.castShadow = true;
      group.add(panicle);
    }

    // Add leaves for growing stages
    if (stage === 'growing' || stage === 'mature' || stage === 'harvest') {
      const leafCount = stage === 'growing' ? 3 : 5;
      for (let l = 0; l < leafCount; l++) {
        const leafGeometry = new THREE.PlaneGeometry(0.02, height * 0.6);
        const leafMaterial = new THREE.MeshStandardMaterial({
          color: baseColor,
          roughness: 0.9,
          metalness: 0,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
        });
        const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
        leaf.position.set(
          Math.cos(angle + 0.3) * (radius + 0.01),
          height * (0.3 + l * 0.15),
          Math.sin(angle + 0.3) * (radius + 0.01)
        );
        leaf.rotation.y = angle + Math.PI / 2;
        leaf.rotation.x = -Math.PI / 4;
        group.add(leaf);
      }
    }
  }

  // Add slight random rotation for variety
  group.rotation.y = (index * 137.508) * (Math.PI / 180); // Golden angle

  return group;
}

export function createMaizePlant(stage: GrowthStage, index: number): THREE.Group {
  const group = new THREE.Group();
  const colors = CROP_COLORS.maize;

  const heightMap: Record<GrowthStage, number> = {
    seedling: 0.25,
    growing: 1.2,
    mature: 2.5,
    harvest: 2.5,
  };

  const height = heightMap[stage];
  const baseColor = colors[stage];

  // Main stalk
  const stalkGeometry = new THREE.CylinderGeometry(0.025, 0.04, height, 6);
  const stalkMaterial = new THREE.MeshStandardMaterial({
    color: colors.stalk,
    roughness: 0.7,
    metalness: 0.1,
  });
  const stalk = new THREE.Mesh(stalkGeometry, stalkMaterial);
  stalk.position.y = height / 2;
  stalk.castShadow = true;
  stalk.receiveShadow = true;
  group.add(stalk);

  // Leaves
  const leafCount = Math.min(Math.floor(height * 3), 12);
  for (let i = 0; i < leafCount; i++) {
    const leafHeight = (i / leafCount) * height * 0.9;
    const leafLength = height * 0.4;
    const leafWidth = 0.08;

    const leafGeometry = new THREE.PlaneGeometry(leafWidth, leafLength);
    const leafMaterial = new THREE.MeshStandardMaterial({
      color: colors.stalk,
      roughness: 0.8,
      metalness: 0,
      side: THREE.DoubleSide,
    });

    const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
    leaf.position.set(0, leafHeight + leafLength * 0.3, 0);
    leaf.rotation.x = -Math.PI / 3;
    leaf.rotation.y = (i * 2.5) % (Math.PI * 2);
    leaf.castShadow = true;
    group.add(leaf);
  }

  // Ears of corn (mature/harvest)
  if (stage === 'mature' || stage === 'harvest') {
    const earCount = stage === 'mature' ? 2 : 1;
    for (let e = 0; e < earCount; e++) {
      const earHeight = height * 0.45 + e * 0.3;
      const earGeometry = new THREE.CylinderGeometry(0.035, 0.025, 0.25, 8);
      const earMaterial = new THREE.MeshStandardMaterial({
        color: colors.ear,
        roughness: 0.6,
        metalness: 0.1,
      });
      const ear = new THREE.Mesh(earGeometry, earMaterial);
      ear.position.set(0.05, earHeight, 0);
      ear.rotation.z = Math.PI / 2;
      ear.castShadow = true;
      group.add(ear);

      // Silk (tassel)
      if (stage === 'mature') {
        const silkGeometry = new THREE.ConeGeometry(0.01, 0.15, 4);
        const silkMaterial = new THREE.MeshStandardMaterial({
          color: '#FFEB3B',
          roughness: 0.5,
          metalness: 0.2,
        });
        const silk = new THREE.Mesh(silkGeometry, silkMaterial);
        silk.position.set(0.05, earHeight + 0.15, 0);
        silk.rotation.z = -Math.PI / 2;
        group.add(silk);
      }
    }
  }

  // Tassel at top (mature/harvest)
  if (stage === 'mature' || stage === 'harvest') {
    const tasselGeometry = new THREE.ConeGeometry(0.04, 0.3, 6);
    const tasselMaterial = new THREE.MeshStandardMaterial({
      color: '#FFD54F',
      roughness: 0.7,
      metalness: 0.1,
    });
    const tassel = new THREE.Mesh(tasselGeometry, tasselMaterial);
    tassel.position.y = height + 0.15;
    tassel.castShadow = true;
    group.add(tassel);
  }

  group.rotation.y = (index * 137.508) * (Math.PI / 180);

  return group;
}

export function createWheatPlant(stage: GrowthStage, index: number): THREE.Group {
  const group = new THREE.Group();
  const colors = CROP_COLORS.wheat;

  const heightMap: Record<GrowthStage, number> = {
    seedling: 0.12,
    growing: 0.45,
    mature: 0.85,
    harvest: 0.85,
  };

  const height = heightMap[stage];
  const baseColor = colors[stage];

  // Create dense cluster of stalks
  const stalkCount = stage === 'seedling' ? 5 : stage === 'growing' ? 12 : 20;

  for (let i = 0; i < stalkCount; i++) {
    const angle = (i / stalkCount) * Math.PI * 2;
    const radius = 0.015;

    const stalkGeometry = new THREE.CylinderGeometry(0.003, 0.005, height, 4);
    const stalkMaterial = new THREE.MeshStandardMaterial({
      color: colors.stalk,
      roughness: 0.8,
      metalness: 0.1,
    });

    const stalk = new THREE.Mesh(stalkGeometry, stalkMaterial);
    stalk.position.set(
      Math.cos(angle) * radius,
      height / 2,
      Math.sin(angle) * radius
    );
    stalk.castShadow = true;
    stalk.receiveShadow = true;
    group.add(stalk);

    // Wheat head (spike)
    if (stage === 'growing' || stage === 'mature' || stage === 'harvest') {
      const headGeometry = new THREE.ConeGeometry(0.008, 0.08, 4);
      const headColor = stage === 'harvest' ? colors.harvest : colors.head;
      const headMaterial = new THREE.MeshStandardMaterial({
        color: headColor,
        roughness: 0.7,
        metalness: 0.1,
      });

      const head = new THREE.Mesh(headGeometry, headMaterial);
      head.position.set(
        Math.cos(angle) * radius,
        height + 0.04,
        Math.sin(angle) * radius
      );
      head.castShadow = true;
      group.add(head);

      // Awns (bristles) for mature wheat
      if (stage === 'mature' || stage === 'harvest') {
        for (let a = 0; a < 4; a++) {
          const awnGeometry = new THREE.CylinderGeometry(0.0005, 0.0005, 0.05, 3);
          const awnMaterial = new THREE.MeshStandardMaterial({
            color: colors.head,
            roughness: 0.9,
            metalness: 0,
          });
          const awn = new THREE.Mesh(awnGeometry, awnMaterial);
          awn.position.set(
            Math.cos(angle) * radius + (Math.random() - 0.5) * 0.01,
            height + 0.09,
            Math.sin(angle) * radius + (Math.random() - 0.5) * 0.01
          );
          awn.rotation.x = (Math.random() - 0.5) * 0.5;
          awn.rotation.z = (Math.random() - 0.5) * 0.5;
          group.add(awn);
        }
      }
    }
  }

  group.rotation.y = (index * 137.508) * (Math.PI / 180);

  return group;
}

export function createCropPlant(cropType: CropType, stage: GrowthStage, index: number): THREE.Group {
  switch (cropType) {
    case 'rice':
      return createRicePlant(stage, index);
    case 'maize':
      return createMaizePlant(stage, index);
    case 'wheat':
      return createWheatPlant(stage, index);
    default:
      return createRicePlant(stage, index);
  }
}

export function createCropFieldMesh(
  cropType: CropType,
  stage: GrowthStage,
  rows: number,
  cols: number,
  spacing: number = 0.5
): THREE.InstancedMesh {
  const dummy = new THREE.Object3D();
  const plant = createCropPlant(cropType, stage, 0);

  // Get geometry and material from the first plant
  let geometry: THREE.BufferGeometry | null = null;
  let materials: THREE.Material[] = [];

  plant.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      if (!geometry) geometry = child.geometry.clone();
      materials.push(child.material);
    }
  });

  if (!geometry) {
    geometry = new THREE.BoxGeometry(0.1, 0.1, 0.1);
    materials = [new THREE.MeshStandardMaterial({ color: 0x2E7D32 })];
  }

  const count = rows * cols;
  const mesh = new THREE.InstancedMesh(geometry, materials[0], count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  let i = 0;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = (col - cols / 2) * spacing + (Math.random() - 0.5) * 0.05;
      const z = (row - rows / 2) * spacing + (Math.random() - 0.5) * 0.05;
      const y = 0;

      dummy.position.set(x, y, z);
      dummy.rotation.y = Math.random() * Math.PI * 2;
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      i++;
    }
  }

  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

export function createTerrainGeometry(
  width: number,
  depth: number,
  segments: number
): THREE.PlaneGeometry {
  const geometry = new THREE.PlaneGeometry(width, depth, segments, segments);
  geometry.rotateX(-Math.PI / 2);

  // Add subtle height variation
  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const z = positions.getZ(i);
    // Subtle rolling hills
    const noise =
      Math.sin(x * 0.05) * Math.cos(z * 0.05) * 0.5 +
      Math.sin(x * 0.1) * 0.3 +
      Math.cos(z * 0.08) * 0.2;
    positions.setY(i, noise);
  }

  geometry.computeVertexNormals();
  return geometry;
}

export function createWaterGeometry(
  width: number,
  depth: number,
  segments: number = 50
): THREE.PlaneGeometry {
  const geometry = new THREE.PlaneGeometry(width, depth, segments, segments);
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

export function createIrrigationChannelGeometry(
  start: THREE.Vector3,
  end: THREE.Vector3,
  width: number = 1.5,
  depth: number = 0.8
): THREE.BufferGeometry {
  const direction = new THREE.Vector3().subVectors(end, start);
  const length = direction.length();
  direction.normalize();

  const perpendicular = new THREE.Vector3(-direction.z, 0, direction.x).multiplyScalar(width / 2);

  const positions = [];
  const indices = [];
  const normals = [];
  const uvs = [];

  const segments = Math.max(4, Math.floor(length / 2));

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const center = new THREE.Vector3().lerpVectors(start, end, t);

    const left = new THREE.Vector3().subVectors(center, perpendicular);
    const right = new THREE.Vector3().addVectors(center, perpendicular);

    // Bottom of channel
    const bottomLeft = new THREE.Vector3(left.x, -depth, left.z);
    const bottomRight = new THREE.Vector3(right.x, -depth, right.z);
    // Top edges
    const topLeft = new THREE.Vector3(left.x, 0, left.z);
    const topRight = new THREE.Vector3(right.x, 0, right.z);

    const baseIndex = i * 4;
    positions.push(
      bottomLeft.x, bottomLeft.y, bottomLeft.z,
      bottomRight.x, bottomRight.y, bottomRight.z,
      topLeft.x, topLeft.y, topLeft.z,
      topRight.x, topRight.y, topRight.z
    );

    normals.push(
      0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0
    );

    uvs.push(t, 0, t, 1, t, 0, t, 1);

    if (i < segments) {
      // Bottom face
      indices.push(baseIndex, baseIndex + 4, baseIndex + 1);
      indices.push(baseIndex + 1, baseIndex + 4, baseIndex + 5);
      // Left wall
      indices.push(baseIndex, baseIndex + 2, baseIndex + 4);
      indices.push(baseIndex + 2, baseIndex + 6, baseIndex + 4);
      // Right wall
      indices.push(baseIndex + 3, baseIndex + 5, baseIndex + 1);
      indices.push(baseIndex + 3, baseIndex + 7, baseIndex + 5);
      // Top edges (grass)
      indices.push(baseIndex + 2, baseIndex + 6, baseIndex + 3);
      indices.push(baseIndex + 3, baseIndex + 6, baseIndex + 7);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

export function createRoadGeometry(
  points: THREE.Vector3[],
  width: number = 4
): THREE.BufferGeometry {
  const positions = [];
  const indices = [];
  const normals = [];
  const uvs = [];

  for (let i = 0; i < points.length; i++) {
    const point = points[i];
    let direction: THREE.Vector3;

    if (i === 0) {
      direction = new THREE.Vector3().subVectors(points[i + 1], point).normalize();
    } else if (i === points.length - 1) {
      direction = new THREE.Vector3().subVectors(point, points[i - 1]).normalize();
    } else {
      direction = new THREE.Vector3().subVectors(points[i + 1], points[i - 1]).normalize();
    }

    const perpendicular = new THREE.Vector3(-direction.z, 0, direction.x).multiplyScalar(width / 2);

    const left = new THREE.Vector3().subVectors(point, perpendicular);
    const right = new THREE.Vector3().addVectors(point, perpendicular);

    positions.push(left.x, 0.02, left.z, right.x, 0.02, right.z);
    normals.push(0, 1, 0, 0, 1, 0);
    uvs.push(i / (points.length - 1), 0, i / (points.length - 1), 1);

    if (i > 0) {
      const base = i * 2;
      indices.push(base - 2, base, base - 1);
      indices.push(base - 1, base, base + 1);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}