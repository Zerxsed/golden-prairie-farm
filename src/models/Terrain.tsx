import * as THREE from 'three';
import { createTerrainGeometry, createIrrigationChannelGeometry, createRoadGeometry } from '../utils/procedural';
import { TERRAIN_SIZE, TERRAIN_SEGMENTS } from '../constants/farmData';
import type { IrrigationChannel as IrrigationChannelType } from '../types/farm';

export function Terrain() {
  const geometry = createTerrainGeometry(TERRAIN_SIZE, TERRAIN_SIZE, TERRAIN_SEGMENTS);

  // Create material with more realistic earth tones
  const material = new THREE.MeshStandardMaterial({
    color: '#3D2E1F',  // Rich dark soil
    roughness: 0.95,
    metalness: 0.0,
    flatShading: false,
  });

  return (
    <mesh
      geometry={geometry}
      material={material}
      receiveShadow
      name="terrain"
    />
  );
}

interface RicePaddyProps {
  position: [number, number, number];
  scale: [number, number, number];
  isActive?: boolean;
}

export function RicePaddy({ position, scale, isActive = true }: RicePaddyProps) {
  const [x, y, z] = position;
  const [sx, sy, sz] = scale;

  // Water plane with animated water
  const waterGeometry = new THREE.PlaneGeometry(sx * 0.92, sz * 0.92, 32, 32);

  // Create water material with more realistic properties
  const waterMaterial = new THREE.MeshPhysicalMaterial({
    color: isActive ? '#0A2E4A' : '#1A3A5C',  // Deep water blue
    transparent: true,
    opacity: isActive ? 0.75 : 0.45,
    roughness: 0.02,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    reflectivity: 1.0,
    transmission: 0.4,
    thickness: 0.8,
    ior: 1.333,
    envMapIntensity: 1.8,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // Paddy berms (raised edges) - more detailed
  const bermGeometry = new THREE.BoxGeometry(sx, 0.18, sz);
  const bermMaterial = new THREE.MeshStandardMaterial({
    color: '#4A3A2A',  // Wet mud color
    roughness: 0.9,
    metalness: 0.02,
  });

  // Inner berm edge
  const innerBermGeometry = new THREE.BoxGeometry(sx * 0.92, 0.12, sz * 0.92);

  // Water surface detail - subtle displacement
  const waterDetailGeometry = new THREE.PlaneGeometry(sx * 0.9, sz * 0.9, 24, 24);

  return (
    <group position={position} name="rice-paddy">
      {/* Bottom mud layer */}
      <mesh
        geometry={bermGeometry}
        material={new THREE.MeshStandardMaterial({ color: '#2D2218', roughness: 0.95, metalness: 0.0 })}
        position={[0, 0.02, 0]}
        receiveShadow
        castShadow
      />

      {/* Berm base */}
      <mesh
        geometry={bermGeometry}
        material={bermMaterial}
        position={[0, 0.09, 0]}
        receiveShadow
        castShadow
      />

      {/* Water with animated surface */}
      <mesh
        geometry={waterGeometry}
        material={waterMaterial}
        position={[0, 0.18, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        name="paddy-water"
      />

      {/* Inner berm edge - grass top */}
      <mesh
        geometry={innerBermGeometry}
        material={new THREE.MeshStandardMaterial({
          color: '#5D5D3A',
          roughness: 0.85,
          metalness: 0.0
        })}
        position={[0, 0.17, 0]}
        castShadow
        receiveShadow
      />
    </group>
  );
}

interface IrrigationChannelProps {
  start: [number, number, number];
  end: [number, number, number];
  isActive?: boolean;
}

export function IrrigationChannel({ start, end, isActive = true }: IrrigationChannelProps) {
  const startVec = new THREE.Vector3(...start);
  const endVec = new THREE.Vector3(...end);
  const geometry = createIrrigationChannelGeometry(startVec, endVec, 1.8, 1.0);

  const waterGeometry = new THREE.PlaneGeometry(
    startVec.distanceTo(endVec),
    1.4,
    16,
    1
  );

  const channelMaterial = new THREE.MeshStandardMaterial({
    color: '#3A2E1E',  // Dark wet earth
    roughness: 0.9,
    metalness: 0.02,
  });

  const waterMaterial = new THREE.MeshPhysicalMaterial({
    color: isActive ? '#1565C0' : '#0D2B4A',
    transparent: true,
    opacity: isActive ? 0.85 : 0.3,
    roughness: 0.05,
    metalness: 0.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // Calculate center and rotation
  const center = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
  const direction = new THREE.Vector3().subVectors(endVec, startVec).normalize();
  const angle = Math.atan2(direction.x, direction.z);

  return (
    <group position={[center.x, center.y, center.z]} rotation={[0, angle, 0]} name="irrigation-channel">
      <mesh
        geometry={geometry}
        material={channelMaterial}
        receiveShadow
        castShadow
      />
      <mesh
        geometry={waterGeometry}
        material={waterMaterial}
        position={[0, -0.25, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        name="channel-water"
      />
    </group>
  );
}

interface RoadProps {
  points: [number, number, number][];
  width?: number;
}

export function Road({ points, width = 4 }: RoadProps) {
  const vecPoints = points.map((p) => new THREE.Vector3(...p));
  const geometry = createRoadGeometry(vecPoints, width);

  // Road material with tire tracks
  const material = new THREE.MeshStandardMaterial({
    color: '#2A221A',  // Compacted dirt road
    roughness: 0.98,
    metalness: 0.0,
  });

  return (
    <group name="farm-road">
      <mesh
        geometry={geometry}
        material={material}
        receiveShadow
      />
      {/* Subtle tire track lines */}
      <mesh
        geometry={geometry.clone()}
        material={new THREE.MeshBasicMaterial({
          color: '#1E1814',
          transparent: true,
          opacity: 0.3,
          depthTest: true,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
        })}
        position={[0, 0.025, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      />
    </group>
  );
}