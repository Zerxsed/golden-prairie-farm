import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { CropType, GrowthStage } from '../types/farm';
import { CROP_COLORS } from '../constants/farmData';

type ColorSource = THREE.ColorRepresentation;

function prepareColoredGeometry(
  source: THREE.BufferGeometry,
  color: ColorSource,
  position: THREE.Vector3Tuple = [0, 0, 0],
  rotation: THREE.EulerTuple = [0, 0, 0],
  scale: THREE.Vector3Tuple = [1, 1, 1]
) {
  const geometry = source.index ? source.toNonIndexed() : source.clone();
  source.dispose();

  const matrix = new THREE.Matrix4();
  matrix.compose(
    new THREE.Vector3(...position),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
    new THREE.Vector3(...scale)
  );
  geometry.applyMatrix4(matrix);

  const colorAttribute = new Float32Array(geometry.attributes.position.count * 3);
  const tint = new THREE.Color(color);
  for (let i = 0; i < geometry.attributes.position.count; i += 1) {
    colorAttribute[i * 3] = tint.r;
    colorAttribute[i * 3 + 1] = tint.g;
    colorAttribute[i * 3 + 2] = tint.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colorAttribute, 3));
  return geometry;
}

function mergeParts(parts: THREE.BufferGeometry[]) {
  const merged = mergeGeometries(parts, false);
  parts.forEach((part) => part.dispose());
  if (!merged) {
    return new THREE.BoxGeometry(0.08, 0.08, 0.08);
  }
  merged.computeBoundingSphere();
  return merged;
}

function createLeafGeometry(length: number, width: number, bend: number) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        0, 0, 0,
        width * 0.5, length * 0.43, bend * 0.45,
        0, length, bend,
        -width * 0.5, length * 0.43, bend * 0.45,
      ],
      3
    )
  );
  geometry.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, 1, 0.45, 0.5, 1, 0, 0.45], 2)
  );
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.computeVertexNormals();
  return geometry;
}

function addLeaf(
  parts: THREE.BufferGeometry[],
  color: ColorSource,
  position: THREE.Vector3Tuple,
  direction: THREE.Vector3Tuple,
  length: number,
  width: number
) {
  const leaf = createLeafGeometry(length, width, length * 0.18);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    new THREE.Vector3(...direction).normalize()
  );
  const matrix = new THREE.Matrix4().compose(
    new THREE.Vector3(...position),
    quaternion,
    new THREE.Vector3(1, 1, 1)
  );
  leaf.applyMatrix4(matrix);
  const colorAttribute = new Float32Array(leaf.attributes.position.count * 3);
  const tint = new THREE.Color(color);
  for (let i = 0; i < leaf.attributes.position.count; i += 1) {
    colorAttribute[i * 3] = tint.r;
    colorAttribute[i * 3 + 1] = tint.g;
    colorAttribute[i * 3 + 2] = tint.b;
  }
  leaf.setAttribute('color', new THREE.BufferAttribute(colorAttribute, 3));
  parts.push(leaf);
}

function riceGeometry(stage: GrowthStage) {
  const parts: THREE.BufferGeometry[] = [];
  const heights: Record<GrowthStage, number> = {
    seedling: 0.16,
    growing: 0.46,
    mature: 0.9,
    harvest: 0.82,
  };
  const height = heights[stage];
  const stalkColor = stage === 'harvest' ? '#A99B43' : CROP_COLORS.rice[stage];

  for (let i = 0; i < 7; i += 1) {
    const angle = (i / 7) * Math.PI * 2 + 0.35;
    const radius = 0.035 + (i % 2) * 0.018;
    const stalkHeight = height * (0.82 + (i % 3) * 0.08);
    parts.push(
      prepareColoredGeometry(
        new THREE.CylinderGeometry(0.009, 0.014, stalkHeight, 4),
        stalkColor,
        [Math.cos(angle) * radius, stalkHeight / 2, Math.sin(angle) * radius],
        [0.05 * Math.sin(i), angle, 0.04 * Math.cos(i)]
      )
    );

    if (stage !== 'seedling') {
      addLeaf(
        parts,
        stalkColor,
        [Math.cos(angle) * radius, stalkHeight * 0.38, Math.sin(angle) * radius],
        [Math.cos(angle) * 0.9, 0.7, Math.sin(angle) * 0.9],
        stalkHeight * 0.56,
        0.045
      );
    }

    if (stage === 'mature' || stage === 'harvest') {
      for (let grain = 0; grain < 4; grain += 1) {
        parts.push(
          prepareColoredGeometry(
            new THREE.SphereGeometry(0.038, 5, 4),
            stage === 'harvest' ? '#D8BE68' : '#C4B75B',
            [
              Math.cos(angle) * radius + Math.sin(grain * 1.7) * 0.025,
              stalkHeight + 0.035 + grain * 0.055,
              Math.sin(angle) * radius + Math.cos(grain * 1.7) * 0.025,
            ],
            [0, 0, 0],
            [0.65, 1.5, 0.65]
          )
        );
      }
    }
  }
  return mergeParts(parts);
}

function maizeGeometry(stage: GrowthStage) {
  const parts: THREE.BufferGeometry[] = [];
  const heights: Record<GrowthStage, number> = {
    seedling: 0.28,
    growing: 1.25,
    mature: 2.35,
    harvest: 2.2,
  };
  const height = heights[stage];
  const stalk = stage === 'harvest' ? '#A48735' : CROP_COLORS.maize.stalk;

  parts.push(
    prepareColoredGeometry(
      new THREE.CylinderGeometry(0.035, 0.055, height, 7),
      stalk,
      [0, height / 2, 0]
    )
  );

  const leafCount = stage === 'seedling' ? 4 : stage === 'growing' ? 8 : 11;
  for (let i = 0; i < leafCount; i += 1) {
    const angle = i * 2.38;
    const y = height * (0.18 + (i / leafCount) * 0.67);
    const length = Math.min(height * 0.42, 0.92);
    addLeaf(
      parts,
      stage === 'harvest' ? '#9D8737' : stalk,
      [0, y, 0],
      [Math.cos(angle) * 0.88, 0.52, Math.sin(angle) * 0.88],
      length,
      0.16
    );
  }

  if (stage === 'mature' || stage === 'harvest') {
    for (let ear = 0; ear < 2; ear += 1) {
      const y = height * (0.45 + ear * 0.2);
      const side = ear === 0 ? 1 : -1;
      parts.push(
        prepareColoredGeometry(
          new THREE.CylinderGeometry(0.075, 0.055, 0.42, 8),
          CROP_COLORS.maize.ear,
          [side * 0.09, y, 0],
          [0, 0, side * Math.PI / 2.1]
        )
      );
      addLeaf(
        parts,
        '#6A8F3D',
        [side * 0.06, y - 0.06, 0],
        [side * 0.5, 0.9, 0.1],
        0.38,
        0.11
      );
    }

    for (let tassel = 0; tassel < 5; tassel += 1) {
      const angle = (tassel / 5) * Math.PI * 2;
      parts.push(
        prepareColoredGeometry(
          new THREE.CylinderGeometry(0.008, 0.016, 0.34, 4),
          '#D6B85C',
          [Math.cos(angle) * 0.05, height + 0.15, Math.sin(angle) * 0.05],
          [Math.cos(angle) * 0.25, 0, Math.sin(angle) * 0.25]
        )
      );
    }
  }
  return mergeParts(parts);
}

function wheatGeometry(stage: GrowthStage) {
  const parts: THREE.BufferGeometry[] = [];
  const heights: Record<GrowthStage, number> = {
    seedling: 0.14,
    growing: 0.42,
    mature: 0.82,
    harvest: 0.76,
  };
  const height = heights[stage];
  const stalkColor = stage === 'harvest' ? '#C8A74D' : CROP_COLORS.wheat.stalk;

  for (let i = 0; i < 10; i += 1) {
    const angle = (i / 10) * Math.PI * 2 + 0.25;
    const radius = 0.018 + (i % 3) * 0.008;
    const stalkHeight = height * (0.8 + (i % 4) * 0.055);
    parts.push(
      prepareColoredGeometry(
        new THREE.CylinderGeometry(0.004, 0.007, stalkHeight, 4),
        stalkColor,
        [Math.cos(angle) * radius, stalkHeight / 2, Math.sin(angle) * radius],
        [0.035 * Math.sin(i), angle, 0.04 * Math.cos(i)]
      )
    );

    if (stage === 'growing' || stage === 'mature' || stage === 'harvest') {
      addLeaf(
        parts,
        stalkColor,
        [Math.cos(angle) * radius, stalkHeight * 0.38, Math.sin(angle) * radius],
        [Math.cos(angle) * 0.75, 0.65, Math.sin(angle) * 0.75],
        stalkHeight * 0.42,
        0.035
      );
    }

    if (stage === 'mature' || stage === 'harvest') {
      for (let grain = 0; grain < 5; grain += 1) {
        parts.push(
          prepareColoredGeometry(
            new THREE.SphereGeometry(0.025, 5, 4),
            stage === 'harvest' ? '#E1C36D' : CROP_COLORS.wheat.head,
            [
              Math.cos(angle) * radius,
              stalkHeight + grain * 0.047,
              Math.sin(angle) * radius,
            ],
            [0, angle, 0],
            [0.7, 1.6, 0.7]
          )
        );
      }
    }
  }
  return mergeParts(parts);
}

export function createCropPlantGeometry(cropType: CropType, stage: GrowthStage) {
  if (cropType === 'rice') return riceGeometry(stage);
  if (cropType === 'maize') return maizeGeometry(stage);
  return wheatGeometry(stage);
}

export function createCropMaterial() {
  return new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.82,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
}

export function createCropPlant(cropType: CropType, stage: GrowthStage, index: number) {
  const group = new THREE.Group();
  const plant = new THREE.Mesh(createCropPlantGeometry(cropType, stage), createCropMaterial());
  plant.castShadow = true;
  plant.receiveShadow = true;
  plant.rotation.y = (index * 137.508) * (Math.PI / 180);
  group.add(plant);
  return group;
}

export function createCropFieldMesh(
  cropType: CropType,
  stage: GrowthStage,
  rows: number,
  cols: number,
  spacing: number = 0.5
) {
  const dummy = new THREE.Object3D();
  const mesh = new THREE.InstancedMesh(
    createCropPlantGeometry(cropType, stage),
    createCropMaterial(),
    rows * cols
  );
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  let i = 0;
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const x = (col - (cols - 1) / 2) * spacing;
      const z = (row - (rows - 1) / 2) * spacing;
      dummy.position.set(x + Math.sin(i * 12.9898) * 0.04, 0, z + Math.cos(i * 7.233) * 0.04);
      dummy.rotation.y = (i * 2.399) % (Math.PI * 2);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      i += 1;
    }
  }
  mesh.instanceMatrix.needsUpdate = true;
  return mesh;
}

export function createTerrainGeometry(width: number, depth: number, segments: number) {
  const geometry = new THREE.PlaneGeometry(width, depth, segments, segments);
  geometry.rotateX(-Math.PI / 2);

  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i += 1) {
    const x = positions.getX(i);
    const z = positions.getZ(i);
    const edgeDistance = Math.min(width / 2 - Math.abs(x), depth / 2 - Math.abs(z));
    const edgeLift = edgeDistance < 16 ? (16 - edgeDistance) * 0.018 : 0;
    const workingAreaBlend = THREE.MathUtils.clamp((edgeDistance - 5) / 18, 0, 1);
    const gentleVariation =
      (Math.sin(x * 0.055) + Math.cos(z * 0.047)) * 0.06 +
      Math.sin((x + z) * 0.028) * 0.05;
    positions.setY(i, gentleVariation * 0.22 * workingAreaBlend + edgeLift);
  }
  geometry.computeVertexNormals();
  return geometry;
}

export function createWaterGeometry(width: number, depth: number, segments: number = 50) {
  const geometry = new THREE.PlaneGeometry(width, depth, segments, segments);
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

export function createIrrigationChannelGeometry(
  start: THREE.Vector3,
  end: THREE.Vector3,
  width: number = 1.8,
  depth: number = 0.8
) {
  const direction = new THREE.Vector3().subVectors(end, start);
  const length = direction.length();
  direction.normalize();
  const perpendicular = new THREE.Vector3(-direction.z, 0, direction.x).multiplyScalar(width / 2);
  const inner = new THREE.Vector3(-direction.z, 0, direction.x).multiplyScalar(width * 0.3);
  const positions: number[] = [];
  const indices: number[] = [];
  const uvs: number[] = [];
  const segments = Math.max(2, Math.floor(length / 4));

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const center = new THREE.Vector3().lerpVectors(start, end, t);
    const topLeft = new THREE.Vector3().subVectors(center, perpendicular);
    const topRight = new THREE.Vector3().addVectors(center, perpendicular);
    const bottomLeft = new THREE.Vector3().subVectors(center, inner);
    const bottomRight = new THREE.Vector3().addVectors(center, inner);
    positions.push(
      bottomLeft.x, bottomLeft.y - depth, bottomLeft.z,
      bottomRight.x, bottomRight.y - depth, bottomRight.z,
      topLeft.x, topLeft.y, topLeft.z,
      topRight.x, topRight.y, topRight.z
    );
    uvs.push(t * length * 0.1, 0, t * length * 0.1, 1, t * length * 0.1, 0, t * length * 0.1, 1);

    if (i < segments) {
      const base = i * 4;
      indices.push(base, base + 4, base + 1, base + 1, base + 4, base + 5);
      indices.push(base, base + 2, base + 4, base + 2, base + 6, base + 4);
      indices.push(base + 3, base + 5, base + 1, base + 3, base + 7, base + 5);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function createRoadGeometry(points: THREE.Vector3[], width: number = 4) {
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const uvs: number[] = [];
  const edge = new THREE.Color('#B18A5E');

  points.forEach((point, i) => {
    let direction: THREE.Vector3;
    if (i === 0) direction = new THREE.Vector3().subVectors(points[1], point).normalize();
    else if (i === points.length - 1) direction = new THREE.Vector3().subVectors(point, points[i - 1]).normalize();
    else direction = new THREE.Vector3().subVectors(points[i + 1], points[i - 1]).normalize();

    const perpendicular = new THREE.Vector3(-direction.z, 0, direction.x).multiplyScalar(width / 2);
    const left = new THREE.Vector3().subVectors(point, perpendicular);
    const right = new THREE.Vector3().addVectors(point, perpendicular);
    positions.push(left.x, 0.035, left.z, right.x, 0.035, right.z);
    colors.push(edge.r, edge.g, edge.b, edge.r, edge.g, edge.b);
    uvs.push(i / (points.length - 1), 0, i / (points.length - 1), 1);

    if (i > 0) {
      const base = i * 2;
      indices.push(base - 2, base, base - 1, base - 1, base, base + 1);
    }
  });

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}
