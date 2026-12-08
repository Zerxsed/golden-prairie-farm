import * as THREE from 'three';
import { useMemo, useRef, useEffect, useState } from 'react';
import { InstancedMesh, Mesh, BufferGeometry, Object3D } from 'three';
import { createCropPlant } from '../utils/procedural';
import { CROP_COLORS } from '../constants/farmData';
import type { CropField as CropFieldType, CropType, GrowthStage } from '../types/farm';

interface CropFieldProps {
  field: CropFieldType;
  highlighted?: boolean;
  onClick?: () => void;
}

export function CropField({ field, highlighted = false, onClick }: CropFieldProps) {
  const { cropType, position, rotation, scale, growthStage, rows, cols } = field;
  const instancedMeshRef = useRef<InstancedMesh<BufferGeometry, THREE.Material, THREE.Object3DEventMap> | null>(null);
  const [meshReady, setMeshReady] = useState(false);

  // Create the instanced mesh once
  useEffect(() => {
    // Create a sample plant to get geometry
    const samplePlant = createCropPlant(cropType, growthStage, 0);

    let geometry: BufferGeometry | null = null;
    let material: THREE.Material | null = null;

    samplePlant.traverse((child) => {
      if (child instanceof Mesh && !geometry) {
        geometry = child.geometry.clone();
        material = child.material.clone();
      }
    });

    if (!geometry || !material) {
      geometry = new THREE.BoxGeometry(0.1, 0.1, 0.1);
      material = new THREE.MeshStandardMaterial({ color: CROP_COLORS[cropType][growthStage] });
    }

    // Enhance material for crops
    if (material instanceof THREE.MeshStandardMaterial) {
      material.roughness = 0.8;
      material.metalness = 0.1;
    }

    const count = rows * cols;
    const mesh = new InstancedMesh(geometry, material, count);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false; // Ensure all instances render

    const dummy = new Object3D();
    const spacingX = scale[0] / cols;
    const spacingZ = scale[2] / rows;

    let i = 0;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = (col - cols / 2 + 0.5) * spacingX + (Math.random() - 0.5) * spacingX * 0.1;
        const z = (row - rows / 2 + 0.5) * spacingZ + (Math.random() - 0.5) * spacingZ * 0.1;
        const y = 0;

        dummy.position.set(x, y, z);
        dummy.rotation.y = Math.random() * Math.PI * 2;
        dummy.scale.setScalar(0.9 + Math.random() * 0.2);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        i++;
      }
    }

    mesh.instanceMatrix.needsUpdate = true;
    mesh.count = count;

    instancedMeshRef.current = mesh;
    setMeshReady(true);
  }, [cropType, growthStage, rows, cols, scale]);

  return (
    <group
      position={position}
      rotation={rotation}
      scale={scale}
      onClick={onClick}
      onPointerOver={(e) => { e.stopPropagation(); }}
      name={`crop-field-${cropType}-${field.id}`}
    >
      {meshReady && instancedMeshRef.current && (
        <primitive
          object={instancedMeshRef.current}
          dispose={null}
        />
      )}
      {highlighted && (
        <mesh
          geometry={new THREE.BoxGeometry(scale[0] * 1.02, 0.1, scale[2] * 1.02)}
          material={new THREE.MeshBasicMaterial({
            color: 0xffff00,
            transparent: true,
            opacity: 0.2,
            wireframe: true,
            depthTest: false,
          })}
          position={[0, 0.5, 0]}
        />
      )}
    </group>
  );
}

export function CropFieldSimple({ field, highlighted = false, onClick }: CropFieldProps) {
  const { cropType, position, rotation, scale, growthStage, rows, cols } = field;

  const colors = CROP_COLORS[cropType];
  const baseColor = colors[growthStage];

  // Simple plane-based field for better performance
  const geometry = useMemo(() => new THREE.PlaneGeometry(scale[0], scale[2], 10, 10), [scale]);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: baseColor,
        roughness: 0.9,
        metalness: 0.05,
        side: THREE.DoubleSide,
      }),
    [baseColor]
  );

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={onClick}
      name={`crop-field-simple-${cropType}-${field.id}`}
    >
      <mesh
        geometry={geometry}
        material={material}
        position={[0, 0.05, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      />
      {highlighted && (
        <mesh
          geometry={new THREE.PlaneGeometry(scale[0] * 1.05, scale[2] * 1.05)}
          material={new THREE.MeshBasicMaterial({
            color: 0xffff00,
            transparent: true,
            opacity: 0.15,
            wireframe: true,
            depthTest: false,
          })}
          position={[0, 0.06, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      )}
    </group>
  );
}