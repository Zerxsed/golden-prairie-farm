import * as THREE from 'three';
import { useEffect, useMemo } from 'react';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

interface BuildingProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
}

interface BuildingFactoryProps extends BuildingProps {
  type: 'farmhouse' | 'barn' | 'silo' | 'waterPump' | 'storage';
}

function createGableGeometry(width: number, depth: number, height: number) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array([
    -width / 2, 0, -depth / 2,
    width / 2, 0, -depth / 2,
    0, height, -depth / 2,
    -width / 2, 0, depth / 2,
    width / 2, 0, depth / 2,
    0, height, depth / 2,
  ]);
  const indices = [
    0, 2, 1,
    3, 4, 5,
    0, 3, 5, 0, 5, 2,
    1, 2, 5, 1, 5, 4,
    0, 1, 4, 0, 4, 3,
  ];
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createGambrelGeometry(width: number, depth: number, height: number) {
  const half = width / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-half, 0);
  shape.lineTo(half, 0);
  shape.lineTo(half, height * 0.32);
  shape.lineTo(width * 0.25, height * 0.68);
  shape.lineTo(0, height);
  shape.lineTo(-width * 0.25, height * 0.68);
  shape.lineTo(-half, height * 0.32);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 1,
  });
  geometry.translate(0, 0, -depth / 2);
  geometry.computeVertexNormals();
  return geometry;
}

function Window({
  position,
  rotation = [0, 0, 0],
  scale = [1.35, 1.55, 0.12],
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[scale[0] + 0.18, scale[1] + 0.18, scale[2]]} />
        <meshStandardMaterial color="#F5F0E6" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0, scale[2] * 0.58]}>
        <boxGeometry args={[scale[0], scale[1], scale[2] * 0.35]} />
        <meshPhysicalMaterial
          color="#8BBBD4"
          roughness={0.08}
          metalness={0.05}
          transmission={0.22}
          transparent
          opacity={0.88}
        />
      </mesh>
      <mesh position={[0, 0, scale[2] * 0.78]}>
        <boxGeometry args={[0.07, scale[1], scale[2] * 0.22]} />
        <meshStandardMaterial color="#EDE6D8" roughness={0.7} />
      </mesh>
    </group>
  );
}

function Farmhouse({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }: BuildingProps) {
  const roofGeometry = useMemo(() => createGableGeometry(12.4, 10.4, 4.1), []);
  const bodyGeometry = useMemo(() => new RoundedBoxGeometry(11.2, 7, 9.2, 3, 0.16), []);

  useEffect(() => {
    return () => {
      roofGeometry.dispose();
      bodyGeometry.dispose();
    };
  }, [roofGeometry, bodyGeometry]);

  return (
    <group position={position} rotation={rotation} scale={scale} name="farmhouse">
      <mesh position={[0, 0.25, 0]} receiveShadow castShadow>
        <boxGeometry args={[12.2, 0.5, 10.2]} />
        <meshStandardMaterial color="#8E8173" roughness={0.94} />
      </mesh>
      <mesh position={[0, 3.75, 0]} geometry={bodyGeometry} castShadow receiveShadow>
        <meshStandardMaterial color="#D9D1C2" roughness={0.86} />
      </mesh>
      <mesh geometry={roofGeometry} position={[0, 7.2, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#4A3A34" roughness={0.78} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 8.85, -2.1]} rotation={[0, 0, 0]} castShadow>
        <boxGeometry args={[2.6, 2.2, 2.8]} />
        <meshStandardMaterial color="#CFC6B7" roughness={0.84} />
      </mesh>
      <mesh position={[0, 10.1, -2.1]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.05, 1.5, 4]} />
        <meshStandardMaterial color="#4A3A34" roughness={0.78} />
      </mesh>
      <Window position={[0, 9.15, -0.67]} scale={[1.1, 1.1, 0.12]} />

      <mesh position={[0, 0.45, 6.1]} receiveShadow>
        <boxGeometry args={[10.6, 0.35, 3.1]} />
        <meshStandardMaterial color="#A98F72" roughness={0.9} />
      </mesh>
      {[-4.5, -1.5, 1.5, 4.5].map((x) => (
        <mesh key={x} position={[x, 2.1, 7.25]} castShadow>
          <cylinderGeometry args={[0.17, 0.2, 3.3, 10]} />
          <meshStandardMaterial color="#F4EEE2" roughness={0.74} />
        </mesh>
      ))}
      <mesh position={[0, 3.85, 6.35]} castShadow>
        <boxGeometry args={[10.8, 0.28, 3.8]} />
        <meshStandardMaterial color="#5B4038" roughness={0.76} />
      </mesh>
      <mesh position={[0, 2.05, 5.7]} castShadow>
        <boxGeometry args={[1.55, 3.25, 0.22]} />
        <meshStandardMaterial color="#654338" roughness={0.8} />
      </mesh>
      <mesh position={[0.52, 2.05, 5.84]}>
        <sphereGeometry args={[0.09, 12, 8]} />
        <meshStandardMaterial color="#D7B56D" roughness={0.32} metalness={0.55} />
      </mesh>

      <Window position={[-3.35, 4.45, 4.68]} />
      <Window position={[3.35, 4.45, 4.68]} />
      <Window position={[-3.35, 6.55, 4.68]} scale={[1.2, 1.25, 0.12]} />
      <Window position={[3.35, 6.55, 4.68]} scale={[1.2, 1.25, 0.12]} />
      <Window position={[-5.67, 4.5, 0]} rotation={[0, -Math.PI / 2, 0]} />
      <Window position={[5.67, 4.5, 0]} rotation={[0, Math.PI / 2, 0]} />

      <mesh position={[4.35, 10.1, 1.5]} castShadow>
        <boxGeometry args={[0.9, 3.5, 0.9]} />
        <meshStandardMaterial color="#705248" roughness={0.9} />
      </mesh>
      <mesh position={[4.35, 11.95, 1.5]} castShadow>
        <boxGeometry args={[1.15, 0.25, 1.15]} />
        <meshStandardMaterial color="#4A3A34" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Barn({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }: BuildingProps) {
  const roofGeometry = useMemo(() => createGambrelGeometry(20.5, 15.5, 7.2), []);

  useEffect(() => () => roofGeometry.dispose(), [roofGeometry]);

  return (
    <group position={position} rotation={rotation} scale={scale} name="barn">
      <mesh position={[0, 0.3, 0]} receiveShadow>
        <boxGeometry args={[20, 0.6, 15]} />
        <meshStandardMaterial color="#756B60" roughness={0.95} />
      </mesh>
      <mesh position={[0, 5.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[18.5, 9.8, 14]} />
        <meshStandardMaterial color="#8E3F32" roughness={0.88} />
      </mesh>
      <mesh geometry={roofGeometry} position={[0, 10.1, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#3E332F" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>

      {[-9.25, 9.25].map((x) => (
        <mesh key={x} position={[x, 4.1, 7.06]} castShadow>
          <boxGeometry args={[0.34, 8.2, 0.3]} />
          <meshStandardMaterial color="#F0E2CF" roughness={0.78} />
        </mesh>
      ))}
      {[-5.8, 5.8].map((x) => (
        <group key={x} position={[x, 4.05, 7.12]}>
          <mesh castShadow>
            <boxGeometry args={[6.2, 7.6, 0.28]} />
            <meshStandardMaterial color="#5C2F29" roughness={0.84} />
          </mesh>
          <mesh position={[0, 0, 0.18]}>
            <boxGeometry args={[0.12, 7.2, 0.12]} />
            <meshStandardMaterial color="#C7B69E" roughness={0.75} />
          </mesh>
          {[-2.35, 0, 2.35].map((y) => (
            <mesh key={y} position={[0, y, 0.2]}>
              <boxGeometry args={[5.8, 0.12, 0.12]} />
              <meshStandardMaterial color="#C7B69E" roughness={0.75} />
            </mesh>
          ))}
        </group>
      ))}
      <Window position={[0, 12.9, 7.08]} scale={[2.2, 1.8, 0.16]} />
      <Window position={[-7.4, 6.3, 7.08]} scale={[1.15, 1.15, 0.12]} />
      <Window position={[7.4, 6.3, 7.08]} scale={[1.15, 1.15, 0.12]} />

      <group position={[0, 17.2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[3.2, 2.5, 3.2]} />
          <meshStandardMaterial color="#71352D" roughness={0.82} />
        </mesh>
        <mesh position={[0, 1.65, 0]} castShadow>
          <coneGeometry args={[2.35, 1.65, 4]} />
          <meshStandardMaterial color="#3E332F" roughness={0.78} />
        </mesh>
        <mesh position={[0, 2.95, 0]}>
          <sphereGeometry args={[0.2, 10, 8]} />
          <meshStandardMaterial color="#D2B05B" roughness={0.36} metalness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

function Silo({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }: BuildingProps) {
  return (
    <group position={position} rotation={rotation} scale={scale} name="silo">
      <mesh position={[0, 0.35, 0]} receiveShadow>
        <cylinderGeometry args={[4.8, 5, 0.7, 24]} />
        <meshStandardMaterial color="#8D877C" roughness={0.93} />
      </mesh>
      <mesh position={[0, 12.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[4.25, 4.25, 24, 28]} />
        <meshStandardMaterial color="#C5CBCB" roughness={0.46} metalness={0.42} />
      </mesh>
      {Array.from({ length: 8 }, (_, index) => (
        <mesh key={index} position={[0, 2 + index * 3, 0]} castShadow>
          <torusGeometry args={[4.28, 0.09, 6, 28]} />
          <meshStandardMaterial color="#8F9899" roughness={0.5} metalness={0.48} />
        </mesh>
      ))}
      <mesh position={[0, 26.2, 0]} castShadow>
        <coneGeometry args={[4.45, 4.3, 28]} />
        <meshStandardMaterial color="#7E898B" roughness={0.5} metalness={0.44} />
      </mesh>
      <mesh position={[0, 28.55, 0]} castShadow>
        <cylinderGeometry args={[0.55, 0.75, 0.75, 12]} />
        <meshStandardMaterial color="#626D6E" roughness={0.44} metalness={0.55} />
      </mesh>
      <group position={[0, 0, 4.35]}>
        {Array.from({ length: 18 }, (_, index) => (
          <mesh key={index} position={[0, 1.2 + index * 1.15, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.055, 1.05, 6]} />
            <meshStandardMaterial color="#555F60" roughness={0.52} metalness={0.55} />
          </mesh>
        ))}
        {[-0.52, 0.52].map((x) => (
          <mesh key={x} position={[x, 11.3, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 22.5, 6]} />
            <meshStandardMaterial color="#555F60" roughness={0.52} metalness={0.55} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 2.1, 4.38]} castShadow>
        <boxGeometry args={[1.55, 2.8, 0.24]} />
        <meshStandardMaterial color="#4C5657" roughness={0.66} metalness={0.32} />
      </mesh>
      <mesh position={[-5.1, 2.4, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 5.4, 10]} />
        <meshStandardMaterial color="#7D8889" roughness={0.48} metalness={0.48} />
      </mesh>
    </group>
  );
}

function WaterPump({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }: BuildingProps) {
  return (
    <group position={position} rotation={rotation} scale={scale} name="water-pump">
      <mesh position={[0, 0.2, 0]} receiveShadow>
        <boxGeometry args={[8, 0.4, 7]} />
        <meshStandardMaterial color="#A7A399" roughness={0.94} />
      </mesh>
      <mesh position={[-1.2, 2.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.4, 4.8, 5]} />
        <meshStandardMaterial color="#C9C2AE" roughness={0.86} />
      </mesh>
      <mesh position={[-1.2, 5.15, 0]} castShadow>
        <boxGeometry args={[6, 0.4, 5.6]} />
        <meshStandardMaterial color="#5C5148" roughness={0.8} />
      </mesh>
      <Window position={[-1.2, 3.05, 2.57]} scale={[1.25, 1.15, 0.12]} />

      <mesh position={[2.7, 1.7, 0]} castShadow>
        <cylinderGeometry args={[1.05, 1.05, 3, 18]} />
        <meshStandardMaterial color="#4E7D8C" roughness={0.38} metalness={0.5} />
      </mesh>
      <mesh position={[2.7, 3.45, 0]} castShadow>
        <sphereGeometry args={[1.05, 18, 10]} />
        <meshStandardMaterial color="#4E7D8C" roughness={0.38} metalness={0.5} />
      </mesh>
      <mesh position={[2.7, 4.65, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.18, 1.2, 10]} />
        <meshStandardMaterial color="#3E4C50" roughness={0.42} metalness={0.62} />
      </mesh>
      <mesh position={[2.7, 5.25, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.48, 0.07, 7, 18]} />
        <meshStandardMaterial color="#A94335" roughness={0.5} metalness={0.42} />
      </mesh>
      <mesh position={[2.7, 0.8, 2.2]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 4.4, 10]} />
        <meshStandardMaterial color="#52686C" roughness={0.44} metalness={0.55} />
      </mesh>
      <mesh position={[-3.6, 3.7, 1.6]} castShadow>
        <boxGeometry args={[1.35, 2.1, 0.4]} />
        <meshStandardMaterial color="#3F4A4C" roughness={0.52} metalness={0.38} />
      </mesh>
      <mesh position={[-3.6, 4.1, 1.84]}>
        <boxGeometry args={[0.8, 0.55, 0.08]} />
        <meshStandardMaterial color="#9FD4C4" emissive="#477A6A" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

function StorageBuilding({ position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1] }: BuildingProps) {
  const roofGeometry = useMemo(() => createGableGeometry(25.5, 16.5, 3.2), []);

  useEffect(() => () => roofGeometry.dispose(), [roofGeometry]);

  return (
    <group position={position} rotation={rotation} scale={scale} name="storage">
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <boxGeometry args={[25, 0.5, 16]} />
        <meshStandardMaterial color="#85837E" roughness={0.96} />
      </mesh>
      <mesh position={[0, 4.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[24, 8, 15]} />
        <meshStandardMaterial color="#7D8583" roughness={0.72} metalness={0.18} />
      </mesh>
      <mesh geometry={roofGeometry} position={[0, 8.25, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#505B5C" roughness={0.68} metalness={0.24} side={THREE.DoubleSide} />
      </mesh>

      {[-8.2, -2.8, 2.8, 8.2].map((x) => (
        <group key={x} position={[x, 3.25, 7.57]}>
          <mesh castShadow>
            <boxGeometry args={[4.7, 6.1, 0.22]} />
            <meshStandardMaterial color="#596563" roughness={0.65} metalness={0.24} />
          </mesh>
          {[-2.1, -0.7, 0.7, 2.1].map((y) => (
            <mesh key={y} position={[0, y, 0.14]}>
              <boxGeometry args={[4.35, 0.09, 0.08]} />
              <meshStandardMaterial color="#9CA5A0" roughness={0.55} metalness={0.3} />
            </mesh>
          ))}
        </group>
      ))}
      {[-9, -4.5, 0, 4.5, 9].map((x) => (
        <Window key={x} position={[x, 6.85, 7.59]} scale={[1.45, 0.85, 0.12]} />
      ))}
      <mesh position={[0, 9.55, -3.8]} castShadow>
        <boxGeometry args={[2.4, 1.1, 2.4]} />
        <meshStandardMaterial color="#606B6B" roughness={0.58} metalness={0.28} />
      </mesh>
      <mesh position={[0, 10.18, -3.8]} castShadow>
        <cylinderGeometry args={[0.55, 0.7, 0.45, 10]} />
        <meshStandardMaterial color="#414B4C" roughness={0.55} metalness={0.35} />
      </mesh>
      <mesh position={[0, 8.25, 8.05]}>
        <boxGeometry args={[24.6, 0.22, 0.22]} />
        <meshStandardMaterial color="#A8B0AA" roughness={0.62} metalness={0.25} />
      </mesh>
    </group>
  );
}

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
