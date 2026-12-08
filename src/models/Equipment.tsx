import * as THREE from 'three';
import { Mesh, Group, BoxGeometry, CylinderGeometry, SphereGeometry, ConeGeometry, MeshStandardMaterial, TorusGeometry } from 'three';

// Tractor
export function Tractor({ position = [0, 0, 0], rotation = [0, 0, 0], color = '#006400' }: { position?: [number, number, number]; rotation?: [number, number, number]; color?: string }) {
  return (
    <group position={position} rotation={rotation} name="tractor" castShadow receiveShadow>
      {/* Main chassis */}
      <mesh
        geometry={new BoxGeometry(3.5, 1.8, 2)}
        material={new MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.3 })}
        position={[0, 1.2, 0]}
        castShadow
        receiveShadow
      />

      {/* Cab */}
      <mesh
        geometry={new BoxGeometry(2, 2, 1.8)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.3, metalness: 0.7 })}
        position={[0, 2.8, 0]}
        castShadow
        receiveShadow
      />

      {/* Cab windows */}
      <mesh
        geometry={new BoxGeometry(1.8, 1.5, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.6 })}
        position={[0, 2.8, 0.95]}
      />
      <mesh
        geometry={new BoxGeometry(1.8, 1.5, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.6 })}
        position={[0, 2.8, -0.95]}
      />
      <mesh
        geometry={new BoxGeometry(0.1, 1.5, 1.6)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.6 })}
        position={[0.95, 2.8, 0]}
      />
      <mesh
        geometry={new BoxGeometry(0.1, 1.5, 1.6)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.6 })}
        position={[-0.95, 2.8, 0]}
      />

      {/* Rear wheels (large) */}
      <mesh
        geometry={new CylinderGeometry(1.3, 1.3, 0.6, 16)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[-1.5, 1.3, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(1.3, 1.3, 0.6, 16)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[1.5, 1.3, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />

      {/* Front wheels (small) */}
      <mesh
        geometry={new CylinderGeometry(0.6, 0.6, 0.4, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[-1.5, 0.6, -1.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.6, 0.6, 0.4, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[1.5, 0.6, -1.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />

      {/* Exhaust stack */}
      <mesh
        geometry={new CylinderGeometry(0.1, 0.1, 1.5, 8)}
        material={new MeshStandardMaterial({ color: '#424242', roughness: 0.4, metalness: 0.6 })}
        position={[0, 3.8, -0.8]}
      />

      {/* Front weight */}
      <mesh
        geometry={new BoxGeometry(1.5, 0.8, 0.5)}
        material={new MeshStandardMaterial({ color: '#424242', roughness: 0.6, metalness: 0.4 })}
        position={[0, 1.2, -2.25]}
      />

      {/* Drawbar */}
      <mesh
        geometry={new BoxGeometry(0.3, 0.2, 1)}
        material={new MeshStandardMaterial({ color: '#424242', roughness: 0.6, metalness: 0.4 })}
        position={[0, 1, 2.5]}
      />
    </group>
  );
}

// Combine Harvester
export function Combine({ position = [0, 0, 0], rotation = [0, 0, 0], color = '#E65100' }: { position?: [number, number, number]; rotation?: [number, number, number]; color?: string }) {
  return (
    <group position={position} rotation={rotation} name="combine" castShadow receiveShadow>
      {/* Main body */}
      <mesh
        geometry={new BoxGeometry(6, 3, 3.5)}
        material={new MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.3 })}
        position={[0, 2, 0]}
        castShadow
        receiveShadow
      />

      {/* Cab */}
      <mesh
        geometry={new BoxGeometry(2.5, 2.5, 2.5)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.3, metalness: 0.7 })}
        position={[-2, 4.2, 0]}
        castShadow
        receiveShadow
      />

      {/* Cab windows */}
      <mesh
        geometry={new BoxGeometry(2.2, 2, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.6 })}
        position={[-2, 4.2, 1.3]}
      />
      <mesh
        geometry={new BoxGeometry(2.2, 2, 0.1)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.6 })}
        position={[-2, 4.2, -1.3]}
      />
      <mesh
        geometry={new BoxGeometry(0.1, 2, 2.4)}
        material={new MeshStandardMaterial({ color: '#1565C0', roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.6 })}
        position={[-3.25, 4.2, 0]}
      />

      {/* Grain tank */}
      <mesh
        geometry={new BoxGeometry(4, 2.5, 3)}
        material={new MeshStandardMaterial({ color: '#FFD54F', roughness: 0.6, metalness: 0.2 })}
        position={[1, 4.2, 0]}
        castShadow
        receiveShadow
      />

      {/* Unloading auger */}
      <mesh
        geometry={new CylinderGeometry(0.2, 0.2, 5, 8)}
        material={new MeshStandardMaterial({ color: '#757575', roughness: 0.5, metalness: 0.5 })}
        position={[3.5, 5.5, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      />

      {/* Header (front cutting unit) */}
      <mesh
        geometry={new BoxGeometry(8, 1.5, 2)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.7, metalness: 0.1 })}
        position={[0, 1.5, -4.5]}
        castShadow
        receiveShadow
      />

      {/* Reel on header */}
      <mesh
        geometry={new CylinderGeometry(0.3, 0.3, 7.5, 8)}
        material={new MeshStandardMaterial({ color: '#424242', roughness: 0.5, metalness: 0.5 })}
        position={[0, 2.5, -4.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      />

      {/* Rear wheels */}
      <mesh
        geometry={new CylinderGeometry(0.8, 0.8, 0.5, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[-2.5, 0.8, 2.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.8, 0.8, 0.5, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[2.5, 0.8, 2.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />

      {/* Front wheels (large drive) */}
      <mesh
        geometry={new CylinderGeometry(1.4, 1.4, 0.7, 16)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[-2.5, 1.4, -3]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(1.4, 1.4, 0.7, 16)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[2.5, 1.4, -3]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />

      {/* Straw chopper/spreader at rear */}
      <mesh
        geometry={new BoxGeometry(2, 1, 2)}
        material={new MeshStandardMaterial({ color: '#424242', roughness: 0.6, metalness: 0.4 })}
        position={[0, 2.5, 3.5]}
        castShadow
      />
    </group>
  );
}

// Grain Cart
export function GrainCart({ position = [0, 0, 0], rotation = [0, 0, 0], color = '#4E342E' }: { position?: [number, number, number]; rotation?: [number, number, number]; color?: string }) {
  return (
    <group position={position} rotation={rotation} name="grain-cart" castShadow receiveShadow>
      {/* Hopper */}
      <mesh
        geometry={new BoxGeometry(4, 3, 3)}
        material={new MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.2 })}
        position={[0, 3, 0]}
        castShadow
        receiveShadow
      />

      {/* Auger */}
      <mesh
        geometry={new CylinderGeometry(0.25, 0.25, 4, 8)}
        material={new MeshStandardMaterial({ color: '#757575', roughness: 0.5, metalness: 0.5 })}
        position={[2.5, 4, 0]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      />

      {/* Wheels */}
      <mesh
        geometry={new CylinderGeometry(0.9, 0.9, 0.5, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[-1.5, 0.9, -1.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.9, 0.9, 0.5, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[1.5, 0.9, -1.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.9, 0.9, 0.5, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[-1.5, 0.9, 1.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.9, 0.9, 0.5, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[1.5, 0.9, 1.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />

      {/* Hitch */}
      <mesh
        geometry={new CylinderGeometry(0.15, 0.15, 1.5, 8)}
        material={new MeshStandardMaterial({ color: '#424242', roughness: 0.5, metalness: 0.5 })}
        position={[-2.75, 1.5, 0]}
        rotation={[0, 0, Math.PI / 2]}
      />
    </group>
  );
}

// Sprayer
export function Sprayer({ position = [0, 0, 0], rotation = [0, 0, 0], color = '#0277BD' }: { position?: [number, number, number]; rotation?: [number, number, number]; color?: string }) {
  return (
    <group position={position} rotation={rotation} name="sprayer" castShadow receiveShadow>
      {/* Chassis */}
      <mesh
        geometry={new BoxGeometry(4, 1.5, 2.5)}
        material={new MeshStandardMaterial({ color: '#37474F', roughness: 0.5, metalness: 0.3 })}
        position={[0, 1.5, 0]}
        castShadow
        receiveShadow
      />

      {/* Tank */}
      <mesh
        geometry={new CylinderGeometry(1.5, 1.5, 3.5, 16)}
        material={new MeshStandardMaterial({ color, roughness: 0.3, metalness: 0.2, transparent: true, opacity: 0.8 })}
        position={[0, 4, 0]}
        castShadow
        receiveShadow
      />

      {/* Cab */}
      <mesh
        geometry={new BoxGeometry(2, 2, 2)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.3, metalness: 0.7 })}
        position={[-2.5, 3, 0]}
        castShadow
        receiveShadow
      />

      {/* Boom arms (folded) */}
      <mesh
        geometry={new BoxGeometry(8, 0.3, 0.3)}
        material={new MeshStandardMaterial({ color: '#424242', roughness: 0.5, metalness: 0.5 })}
        position={[0, 2.5, -3]}
        castShadow
      />
      <mesh
        geometry={new BoxGeometry(8, 0.3, 0.3)}
        material={new MeshStandardMaterial({ color: '#424242', roughness: 0.5, metalness: 0.5 })}
        position={[0, 2.5, 3]}
        castShadow
      />

      {/* Wheels */}
      <mesh
        geometry={new CylinderGeometry(0.8, 0.8, 0.4, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[-1.5, 0.8, -1.2]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.8, 0.8, 0.4, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[1.5, 0.8, -1.2]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.8, 0.8, 0.4, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[-1.5, 0.8, 1.2]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.8, 0.8, 0.4, 12)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[1.5, 0.8, 1.2]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
    </group>
  );
}

// Planter
export function Planter({ position = [0, 0, 0], rotation = [0, 0, 0], color = '#2E7D32' }: { position?: [number, number, number]; rotation?: [number, number, number]; color?: string }) {
  return (
    <group position={position} rotation={rotation} name="planter" castShadow receiveShadow>
      {/* Main frame */}
      <mesh
        geometry={new BoxGeometry(12, 1, 3)}
        material={new MeshStandardMaterial({ color: '#3E2723', roughness: 0.7, metalness: 0.1 })}
        position={[0, 1.5, 0]}
        castShadow
        receiveShadow
      />

      {/* Seed boxes */}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh
          key={`seed-box-${i}`}
          geometry={new BoxGeometry(0.8, 1.2, 0.8)}
          material={new MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.3 })}
          position={[-5.5 + i, 2.6, 0]}
          castShadow
          receiveShadow
        />
      ))}

      {/* Gauge wheels */}
      <mesh
        geometry={new CylinderGeometry(0.5, 0.5, 0.3, 10)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[-5.5, 0.5, 1.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.5, 0.5, 0.3, 10)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[5.5, 0.5, 1.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.5, 0.5, 0.3, 10)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[-5.5, 0.5, -1.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />
      <mesh
        geometry={new CylinderGeometry(0.5, 0.5, 0.3, 10)}
        material={new MeshStandardMaterial({ color: '#212121', roughness: 0.7, metalness: 0.2 })}
        position={[5.5, 0.5, -1.5]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
        receiveShadow
      />

      {/* Row units */}
      {Array.from({ length: 12 }, (_, i) => (
        <group key={`row-unit-${i}`} position={[-5.5 + i, 1, 0]}>
          <mesh
            geometry={new BoxGeometry(0.4, 0.5, 1.5)}
            material={new MeshStandardMaterial({ color: '#424242', roughness: 0.6, metalness: 0.4 })}
            position={[0, 0.25, 0]}
            castShadow
          />
          <mesh
            geometry={new CylinderGeometry(0.1, 0.1, 1, 8)}
            material={new MeshStandardMaterial({ color: '#FFD54F', roughness: 0.4, metalness: 0.3 })}
            position={[0, 0, 0.5]}
            rotation={[0, 0, Math.PI / 2]}
          />
        </group>
      ))}
    </group>
  );
}

// Utility function to create equipment based on type
export function Equipment({
  type,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}: {
  type: 'tractor' | 'combine' | 'grainCart' | 'sprayer' | 'planter';
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  switch (type) {
    case 'tractor':
      return <Tractor position={position} rotation={rotation} />;
    case 'combine':
      return <Combine position={position} rotation={rotation} />;
    case 'grainCart':
      return <GrainCart position={position} rotation={rotation} />;
    case 'sprayer':
      return <Sprayer position={position} rotation={rotation} />;
    case 'planter':
      return <Planter position={position} rotation={rotation} />;
    default:
      return <Tractor position={position} rotation={rotation} />;
  }
}