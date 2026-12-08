import * as THREE from 'three';
import { useMemo, useEffect } from 'react';
import { InstancedMesh, Object3D } from 'three';
import { createCropMaterial, createCropPlantGeometry } from '../utils/procedural';
import { CROP_COLORS } from '../constants/farmData';
import type { CropField as CropFieldType, CropType, GrowthStage } from '../types/farm';

interface CropFieldProps {
  field: CropFieldType;
  highlighted?: boolean;
  onClick?: () => void;
}

const PLANT_SCALE: Record<CropType, number> = {
  rice: 1.12,
  maize: 1.3,
  wheat: 1.18,
};

const STAGE_SCALE: Record<GrowthStage, number> = {
  seedling: 0.94,
  growing: 1,
  mature: 1,
  harvest: 0.98,
};

function createSoilTexture(cropType: CropFieldType['cropType']) {
  const canvas = document.createElement('canvas');
  canvas.width = 192;
  canvas.height = 192;
  const context = canvas.getContext('2d')!;

  const palette = {
    rice: ['#3b2a20', '#503b2b', '#684d38'],
    maize: ['#755039', '#896145', '#9b7252'],
    wheat: ['#8b673f', '#a0784b', '#b78d58'],
  }[cropType];

  const gradient = context.createLinearGradient(0, 0, 192, 0);
  gradient.addColorStop(0, palette[0]);
  gradient.addColorStop(0.48, palette[1]);
  gradient.addColorStop(1, palette[2]);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 192, 192);

  const rowSpacing = cropType === 'rice' ? 10 : cropType === 'maize' ? 14 : 12;
  context.globalAlpha = cropType === 'rice' ? 0.2 : 0.32;
  for (let x = 0; x < 192; x += rowSpacing) {
    context.fillStyle = x % (rowSpacing * 2) === 0 ? '#2d1d14' : '#c09063';
    context.fillRect(x, 0, Math.max(2, rowSpacing * 0.25), 192);
  }

  context.globalAlpha = 0.18;
  for (let i = 0; i < 900; i += 1) {
    const x = (i * 47) % 192;
    const y = (i * 83) % 192;
    const size = 1 + (i % 3);
    context.fillStyle = i % 2 === 0 ? '#f0c58a' : '#2a1810';
    context.fillRect(x, y, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 4;
  return texture;
}

function CropRowBeds({
  cropType,
  growthStage,
  rows,
  scaleX,
  scaleZ,
}: {
  cropType: CropType;
  growthStage: GrowthStage;
  rows: number;
  scaleX: number;
  scaleZ: number;
}) {
  const rowMesh = useMemo(() => {
    if (cropType === 'rice') return null;

    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const baseColor = new THREE.Color(CROP_COLORS[cropType][growthStage]);
    baseColor.multiplyScalar(cropType === 'maize' ? 0.68 : 0.74);
    const material = new THREE.MeshStandardMaterial({
      color: baseColor,
      roughness: 0.96,
      metalness: 0,
    });
    const mesh = new InstancedMesh(geometry, material, rows);
    mesh.receiveShadow = true;

    const dummy = new Object3D();
    const rowSpacing = scaleZ / rows;
    const rowWidth = cropType === 'maize' ? 0.38 : 0.24;

    for (let row = 0; row < rows; row += 1) {
      dummy.position.set(
        0,
        cropType === 'maize' ? 0.09 : 0.075,
        (row - (rows - 1) / 2) * rowSpacing
      );
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(scaleX * 0.96, 0.055, rowWidth);
      dummy.updateMatrix();
      mesh.setMatrixAt(row, dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    return mesh;
  }, [cropType, growthStage, rows, scaleX, scaleZ]);

  useEffect(() => {
    if (!rowMesh) return;
    return () => {
      rowMesh.geometry.dispose();
      const materials = Array.isArray(rowMesh.material)
        ? rowMesh.material
        : [rowMesh.material];
      materials.forEach((material) => material.dispose());
    };
  }, [rowMesh]);

  if (!rowMesh) return null;
  return <primitive object={rowMesh} dispose={null} />;
}

export function CropField({ field, highlighted = false, onClick }: CropFieldProps) {
  const { cropType, position, rotation, scale, growthStage, rows, cols } = field;
  const scaleX = scale[0];
  const scaleZ = scale[2];
  const cropColor = CROP_COLORS[cropType][growthStage];

  const soilTexture = useMemo(() => createSoilTexture(cropType), [cropType]);
  const soilMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: CROP_COLORS[cropType].soil,
        map: soilTexture,
        roughness: 0.94,
        metalness: 0,
      }),
    [cropType, soilTexture]
  );

  const instancedMesh = useMemo(() => {
    const geometry = createCropPlantGeometry(cropType, growthStage);
    const material = createCropMaterial();
    const mesh = new InstancedMesh(geometry, material, rows * cols);
    mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = true;

    const dummy = new Object3D();
    const spacingX = scaleX / cols;
    const spacingZ = scaleZ / rows;
    const stageOffset = growthStage.length * 17;
    const basePlantScale = PLANT_SCALE[cropType] * STAGE_SCALE[growthStage];
    let index = 0;

    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const jitterX = ((((index * 37 + stageOffset) % 19) - 9) / 180) * spacingX;
        const jitterZ = ((((index * 53 + stageOffset) % 17) - 8) / 150) * spacingZ;
        const x = (col - (cols - 1) / 2) * spacingX + jitterX;
        const z = (row - (rows - 1) / 2) * spacingZ + jitterZ;

        dummy.position.set(x, cropType === 'rice' ? 0.25 : 0.08, z);
        dummy.rotation.y = ((index * 29 + stageOffset) % 360) * (Math.PI / 180);
        dummy.scale.setScalar(
          basePlantScale * (0.94 + (((index * 23 + stageOffset) % 11) / 90))
        );
        dummy.updateMatrix();
        mesh.setMatrixAt(index, dummy.matrix);
        index += 1;
      }
    }

    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    return mesh;
  }, [cropType, growthStage, rows, cols, scaleX, scaleZ]);

  useEffect(() => {
    return () => {
      instancedMesh.geometry.dispose();
      const materials = Array.isArray(instancedMesh.material)
        ? instancedMesh.material
        : [instancedMesh.material];
      materials.forEach((material) => material.dispose());
      soilMaterial.dispose();
      soilTexture.dispose();
    };
  }, [instancedMesh, soilMaterial, soilTexture]);

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={onClick}
      onPointerOver={(event) => event.stopPropagation()}
      name={`crop-field-${cropType}-${field.id}`}
    >
      {cropType !== 'rice' && (
        <>
          <mesh
            material={soilMaterial}
            position={[0, 0.045, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            receiveShadow
          >
            <planeGeometry args={[scaleX, scaleZ]} />
          </mesh>
          <mesh
            position={[0, 0.061, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            receiveShadow
            name={`crop-canopy-${field.id}`}
          >
            <planeGeometry args={[scaleX * 0.96, scaleZ * 0.94]} />
            <meshStandardMaterial
              color={cropColor}
              transparent
              opacity={cropType === 'wheat' ? 0.28 : 0.2}
              roughness={0.98}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        </>
      )}
      <CropRowBeds
        cropType={cropType}
        growthStage={growthStage}
        rows={rows}
        scaleX={scaleX}
        scaleZ={scaleZ}
      />
      <primitive object={instancedMesh} dispose={null} />
      {highlighted && (
        <group position={[0, cropType === 'rice' ? 0.36 : 0.12, 0]}>
          {[
            { position: [0, 0, scaleZ / 2] as [number, number, number], size: [scaleX, 0.34] as [number, number] },
            { position: [0, 0, -scaleZ / 2] as [number, number, number], size: [scaleX, 0.34] as [number, number] },
            { position: [scaleX / 2, 0, 0] as [number, number, number], size: [0.34, scaleZ] as [number, number] },
            { position: [-scaleX / 2, 0, 0] as [number, number, number], size: [0.34, scaleZ] as [number, number] },
          ].map((edge) => (
            <mesh key={`${edge.position[0]}-${edge.position[2]}`} position={edge.position} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={edge.size} />
              <meshBasicMaterial color="#ffd866" transparent opacity={0.92} side={THREE.DoubleSide} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

export function CropFieldSimple({ field, highlighted = false, onClick }: CropFieldProps) {
  const { cropType, position, rotation, scale, growthStage } = field;
  const colors = CROP_COLORS[cropType];

  return (
    <group position={position} rotation={rotation} onClick={onClick} name={`crop-field-simple-${cropType}-${field.id}`}>
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[scale[0], scale[2]]} />
        <meshStandardMaterial color={colors[growthStage]} roughness={0.92} side={THREE.DoubleSide} />
      </mesh>
      {highlighted && (
        <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[scale[0] * 1.04, scale[2] * 1.04]} />
          <meshBasicMaterial color="#ffd866" transparent opacity={0.2} wireframe depthTest={false} />
        </mesh>
      )}
    </group>
  );
}
