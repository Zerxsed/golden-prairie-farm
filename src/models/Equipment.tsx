import * as THREE from 'three';
import { useEffect, useMemo } from 'react';
import { createEquipmentModel } from './equipmentModels';
import type { EquipmentType } from '../types/farm';

interface EquipmentProps {
  type: EquipmentType;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

const EQUIPMENT_COLORS: Record<EquipmentType, string> = {
  tractor: '#3F7F3A',
  combine: '#C85B24',
  grainCart: '#6C4A32',
  sprayer: '#2C7F96',
  planter: '#557A34',
};

export function Equipment({ type, position = [0, 0, 0], rotation = [0, 0, 0] }: EquipmentProps) {
  const model = useMemo(() => createEquipmentModel(type, EQUIPMENT_COLORS[type]), [type]);

  useEffect(() => {
    return () => {
      model.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      });
    };
  }, [model]);

  return (
    <group position={position} rotation={rotation} name={`equipment-${type}`}>
      <primitive object={model} dispose={null} />
    </group>
  );
}
