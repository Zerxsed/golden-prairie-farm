import * as THREE from 'three';
import { BoxGeometry, CylinderGeometry, ConeGeometry, MeshStandardMaterial, Group, Mesh } from 'three';

// Common props for individual building components
interface BuildingComponentProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
}

// Farmhouse - Two-story with porch
export function Farmhouse({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }: BuildingComponentProps) {
  return (
    <group position={position} rotation={rotation} scale={scale} name="farmhouse" castShadow receiveShadow>
      {/* Main house body */}
      <mesh
        geometry={new BoxGeometry(12, 8, 10)}
        material={new MeshStandardMaterial({ color: '#D7CCC8', roughness: 0.8, metalness: 0.05 })}
        position={[0, 4, 0]}
        castShadow
        receiveShadow
      />

      {/* Roof */}
      <mesh
        geometry={new ConeGeometry(8.5, 4, 4)}
        material={new MeshStandardMaterial({ color: '#4E342E', roughness: 0.7, metalness: 0.1 })}
        position={[0, 10, 0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
        receiveShadow
      />

      {/* Porch roof */}
      <mesh
        geometry={new BoxGeometry(13, 0.3, 4)}
        material={new MeshStandardMaterial({ color: '#4E342E', roughness: 0.7, metalness: 0.1 })}
        position={[0, 3.5, 7]}
        castShadow
        receiveShadow
      />

      {/* Porch columns */}
      <mesh
        geometry={new CylinderGeometry(0.3, 0.3, 3.5, 8)}
        material={new MeshStandardMaterial({ color: '#FFF8E1', roughness: 0.6, metalness: 0.1 })}
        position={[-5, 1.75, 7]}
        castShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.3, 0.3, 3.5, 8)}
        material={new MeshStandardMaterial({ color: '#FFF8E1', roughness: 0.6, metalness: 0.1 })}
        position={[5, 1.75, 7]}
        castShadow
      />

      {/* Porch floor */}
      <mesh
        geometry={new BoxGeometry(11, 0.2, 3.5)}
        material={new MeshStandardMaterial({ color: '#D7CCC8', roughness: 0.7, metalness: 0.05 })}
        position={[0, 0.1, 7]}
        receiveShadow
      />

      {/* Windows - front */}
      <mesh
        geometry={new BoxGeometry(1.5, 2, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.7 })}
        position={[-3.5, 4.5, 5.05]}
      />
      <mesh
        geometry={new BoxGeometry(1.5, 2, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.7 })}
        position={[3.5, 4.5, 5.05]}
      />
      <mesh
        geometry={new BoxGeometry(1.5, 2, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.7 })}
        position={[-3.5, 7.5, 5.05]}
      />
      <mesh
        geometry={new BoxGeometry(1.5, 2, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.7 })}
        position={[3.5, 7.5, 5.05]}
      />

      {/* Door */}
      <mesh
        geometry={new BoxGeometry(1.2, 2.5, 0.1)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.8, metalness: 0.1 })}
        position={[0, 1.25, 5.05]}
      />

      {/* Chimney */}
      <mesh
        geometry={new BoxGeometry(1, 3, 1)}
        material={new MeshStandardMaterial({ color: '#5D4037', roughness: 0.9, metalness: 0.05 })}
        position={[4.5, 11.5, 2]}
        castShadow
      />
    </group>
  );
}

// Large Agricultural Barn
export function Barn({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }: BuildingComponentProps) {
  return (
    <group position={position} rotation={rotation} scale={scale} name="barn" castShadow receiveShadow>
      {/* Main barn body */}
      <mesh
        geometry={new BoxGeometry(20, 12, 16)}
        material={new MeshStandardMaterial({ color: '#4E342E', roughness: 0.85, metalness: 0.05 })}
        position={[0, 6, 0]}
        castShadow
        receiveShadow
      />

      {/* Gambrel roof - lower slope */}
      <mesh
        geometry={new BoxGeometry(22, 5, 18)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.7, metalness: 0.1 })}
        position={[0, 13, 0]}
        castShadow
        receiveShadow
      />

      {/* Gambrel roof - upper slope */}
      <mesh
        geometry={new BoxGeometry(18, 4, 16)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.7, metalness: 0.1 })}
        position={[0, 17, 0]}
        castShadow
        receiveShadow
      />

      {/* Roof ridge cap */}
      <mesh
        geometry={new BoxGeometry(1, 1, 18)}
        material={new MeshStandardMaterial({ color: '#2E1E1E', roughness: 0.6, metalness: 0.2 })}
        position={[0, 19.5, 0]}
        castShadow
      />

      {/* Large sliding doors - front */}
      <mesh
        geometry={new BoxGeometry(6, 8, 0.2)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.8, metalness: 0.1 })}
        position={[-7, 4, 8.1]}
      />
      <mesh
        geometry={new BoxGeometry(6, 8, 0.2)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.8, metalness: 0.1 })}
        position={[7, 4, 8.1]}
      />

      {/* Hayloft door */}
      <mesh
        geometry={new BoxGeometry(3, 3, 0.15)}
        material={new MeshStandardMaterial({ color: '#4E342E', roughness: 0.8, metalness: 0.1 })}
        position={[0, 14, 8.1]}
      />

      {/* Windows */}
      <mesh
        geometry={new BoxGeometry(1.5, 1.5, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.6 })}
        position={[-9, 6, 8.05]}
      />
      <mesh
        geometry={new BoxGeometry(1.5, 1.5, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.6 })}
        position={[9, 6, 8.05]}
      />
      <mesh
        geometry={new BoxGeometry(1.5, 1.5, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.6 })}
        position={[-9, 6, -8.05]}
      />
      <mesh
        geometry={new BoxGeometry(1.5, 1.5, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.6 })}
        position={[9, 6, -8.05]}
      />

      {/* Cupola (ventilator) */}
      <mesh
        geometry={new BoxGeometry(3, 2, 3)}
        material={new MeshStandardMaterial({ color: '#4E342E', roughness: 0.8, metalness: 0.1 })}
        position={[0, 20.5, 0]}
        castShadow
      />
      <mesh
        geometry={new ConeGeometry(2, 2, 8)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.7, metalness: 0.1 })}
        position={[0, 22, 0]}
        castShadow
      />

      {/* Weather vane */}
      <mesh
        geometry={new CylinderGeometry(0.05, 0.05, 1, 4)}
        material={new MeshStandardMaterial({ color: '#BDBDBD', roughness: 0.3, metalness: 0.8 })}
        position={[0, 23.5, 0]}
      />
    </group>
  );
}

// Grain Silo
export function Silo({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }: BuildingComponentProps) {
  return (
    <group position={position} rotation={rotation} scale={scale} name="silo" castShadow receiveShadow>
      {/* Main cylinder */}
      <mesh
        geometry={new CylinderGeometry(4, 4, 24, 24)}
        material={new MeshStandardMaterial({ color: '#E0E0E0', roughness: 0.4, metalness: 0.3 })}
        position={[0, 12, 0]}
        castShadow
        receiveShadow
      />

      {/* Conical roof */}
      <mesh
        geometry={new ConeGeometry(4.2, 4, 16)}
        material={new MeshStandardMaterial({ color: '#757575', roughness: 0.5, metalness: 0.4 })}
        position={[0, 26, 0]}
        castShadow
        receiveShadow
      />

      {/* Roof cap */}
      <mesh
        geometry={new ConeGeometry(0.5, 1, 8)}
        material={new MeshStandardMaterial({ color: '#424242', roughness: 0.3, metalness: 0.7 })}
        position={[0, 28.5, 0]}
      />

      {/* Rings/bands on silo */}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh
          key={`band-${i}`}
          geometry={new CylinderGeometry(4.05, 4.05, 0.3, 24)}
          material={new MeshStandardMaterial({ color: '#9E9E9E', roughness: 0.5, metalness: 0.4 })}
          position={[0, 2 + i * 3, 0]}
        />
      ))}

      {/* Access door */}
      <mesh
        geometry={new BoxGeometry(1.5, 2, 0.2)}
        material={new MeshStandardMaterial({ color: '#424242', roughness: 0.7, metalness: 0.2 })}
        position={[0, 2.5, 4.1]}
      />

      {/* Ladder */}
      <group position={[0, 0, 4.2]}>
        {Array.from({ length: 24 }, (_, i) => (
          <mesh
            key={`ladder-rung-${i}`}
            geometry={new CylinderGeometry(0.05, 0.05, 1.2, 6)}
            material={new MeshStandardMaterial({ color: '#616161', roughness: 0.6, metalness: 0.5 })}
            position={[0, 1 + i, 0]}
            rotation={[0, 0, Math.PI / 2]}
          />
        ))}
        <mesh
          geometry={new CylinderGeometry(0.08, 0.08, 25, 6)}
          material={new MeshStandardMaterial({ color: '#616161', roughness: 0.6, metalness: 0.5 })}
          position={[-0.7, 12.5, 0]}
        />
        <mesh
          geometry={new CylinderGeometry(0.08, 0.08, 25, 6)}
          material={new MeshStandardMaterial({ color: '#616161', roughness: 0.6, metalness: 0.5 })}
          position={[0.7, 12.5, 0]}
        />
      </group>

      {/* Fill pipe */}
      <mesh
        geometry={new CylinderGeometry(0.3, 0.3, 6, 8)}
        material={new MeshStandardMaterial({ color: '#757575', roughness: 0.5, metalness: 0.4 })}
        position={[2, 27, 0]}
        rotation={[0, 0, -Math.PI / 6]}
      />

      {/* Unloading auger at base */}
      <mesh
        geometry={new CylinderGeometry(0.4, 0.4, 5, 8)}
        material={new MeshStandardMaterial({ color: '#616161', roughness: 0.5, metalness: 0.4 })}
        position={[-4.5, 2.5, 0]}
        rotation={[0, 0, Math.PI / 2]}
      />
    </group>
  );
}

// Water Pump Station
export function WaterPump({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }: BuildingComponentProps) {
  return (
    <group position={position} rotation={rotation} scale={scale} name="water-pump" castShadow receiveShadow>
      {/* Pump house base */}
      <mesh
        geometry={new BoxGeometry(5, 4, 4)}
        material={new MeshStandardMaterial({ color: '#5D4037', roughness: 0.8, metalness: 0.1 })}
        position={[0, 2, 0]}
        castShadow
        receiveShadow
      />

      {/* Pump house roof */}
      <mesh
        geometry={new BoxGeometry(5.5, 0.5, 4.5)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.7, metalness: 0.1 })}
        position={[0, 4.25, 0]}
        castShadow
        receiveShadow
      />

      {/* Electric motor */}
      <mesh
        geometry={new CylinderGeometry(0.8, 0.8, 1.5, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.3, metalness: 0.8 })}
        position={[0, 5.5, 0]}
        castShadow
      />

      {/* Pump unit */}
      <mesh
        geometry={new CylinderGeometry(0.6, 0.6, 2, 12)}
        material={new MeshStandardMaterial({ color: '#37474F', roughness: 0.4, metalness: 0.6 })}
        position={[0, 3.5, 0]}
        castShadow
      />

      {/* Discharge pipe */}
      <mesh
        geometry={new CylinderGeometry(0.25, 0.25, 6, 8)}
        material={new MeshStandardMaterial({ color: '#455A64', roughness: 0.4, metalness: 0.5 })}
        position={[0, 5, 2.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        castShadow
      />

      {/* Control panel */}
      <mesh
        geometry={new BoxGeometry(1.5, 2, 0.3)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.5, metalness: 0.3 })}
        position={[2.6, 3, 0]}
      />

      {/* Intake pipe going down */}
      <mesh
        geometry={new CylinderGeometry(0.3, 0.3, 10, 8)}
        material={new MeshStandardMaterial({ color: '#455A64', roughness: 0.4, metalness: 0.5 })}
        position={[0, -3, -2.5]}
      />

      {/* Intake screen */}
      <mesh
        geometry={new CylinderGeometry(0.5, 0.5, 0.5, 12)}
        material={new MeshStandardMaterial({ color: '#757575', roughness: 0.5, metalness: 0.6 })}
        position={[0, -8, -2.5]}
      />
    </group>
  );
}

// Equipment Storage / Workshop
export function StorageBuilding({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }: BuildingComponentProps) {
  return (
    <group position={position} rotation={rotation} scale={scale} name="storage" castShadow receiveShadow>
      {/* Main building */}
      <mesh
        geometry={new BoxGeometry(24, 8, 16)}
        material={new MeshStandardMaterial({ color: '#4E342E', roughness: 0.8, metalness: 0.05 })}
        position={[0, 4, 0]}
        castShadow
        receiveShadow
      />

      {/* Roof */}
      <mesh
        geometry={new BoxGeometry(25, 1, 17)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.7, metalness: 0.1 })}
        position={[0, 8.5, 0]}
        castShadow
        receiveShadow
      />

      {/* Large equipment doors */}
      <mesh
        geometry={new BoxGeometry(5, 6, 0.2)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.8, metalness: 0.1 })}
        position={[-9.5, 3, 8.1]}
      />
      <mesh
        geometry={new BoxGeometry(5, 6, 0.2)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.8, metalness: 0.1 })}
        position={[-3, 3, 8.1]}
      />
      <mesh
        geometry={new BoxGeometry(5, 6, 0.2)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.8, metalness: 0.1 })}
        position={[3.5, 3, 8.1]}
      />
      <mesh
        geometry={new BoxGeometry(5, 6, 0.2)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.8, metalness: 0.1 })}
        position={[10, 3, 8.1]}
      />

      {/* Windows */}
      {Array.from({ length: 6 }, (_, i) => (
        <mesh
          key={`window-${i}`}
          geometry={new BoxGeometry(1.5, 1.5, 0.1)}
          material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.8, transparent: true, opacity: 0.6 })}
          position={[-10 + i * 4, 5.5, 8.05]}
        />
      ))}

      {/* Side entry door */}
      <mesh
        geometry={new BoxGeometry(1.2, 2.5, 0.15)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.8, metalness: 0.1 })}
        position={[-12, 1.25, 0]}
      />

      {/* Roof vents */}
      {Array.from({ length: 4 }, (_, i) => (
        <mesh
          key={`vent-${i}`}
          geometry={new BoxGeometry(2, 1, 2)}
          material={new MeshStandardMaterial({ color: '#4E342E', roughness: 0.8, metalness: 0.1 })}
          position={[-7.5 + i * 5, 9.5, 0]}
        />
      ))}
    </group>
  );
}

// Props interface for the Building factory component
interface BuildingFactoryProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
  type: 'farmhouse' | 'barn' | 'silo' | 'waterPump' | 'storage';
}

// Factory function to create building based on type
export function Building({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1], type }: BuildingFactoryProps) {
  switch (type) {
    case 'farmhouse':
      return <Farmhouse position={position} rotation={rotation} scale={scale} />;
    case 'barn':
      return <Barn position={position} rotation={rotation} scale={scale} />;
    case 'silo':
      return <Silo position={position} rotation={rotation} scale={scale} />;
    case 'waterPump':
      return <WaterPump position={position} rotation={rotation} scale={scale} />;
    case 'storage':
      return <StorageBuilding position={position} rotation={rotation} scale={scale} />;
    default:
      return <Farmhouse position={position} rotation={rotation} scale={scale} />;
  }
}