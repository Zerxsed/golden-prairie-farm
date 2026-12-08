import * as THREE from 'three';
import { useEffect, useMemo } from 'react';
import { createTerrainGeometry, createIrrigationChannelGeometry, createRoadGeometry } from '../utils/procedural';
import { TERRAIN_SIZE, TERRAIN_SEGMENTS } from '../constants/farmData';

export function Terrain() {
  const geometry = useMemo(
    () => createTerrainGeometry(TERRAIN_SIZE, TERRAIN_SIZE, TERRAIN_SEGMENTS),
    []
  );
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const context = canvas.getContext('2d')!;
    const base = context.createLinearGradient(0, 0, 512, 512);
    base.addColorStop(0, '#637b43');
    base.addColorStop(0.46, '#718452');
    base.addColorStop(1, '#596f3e');
    context.fillStyle = base;
    context.fillRect(0, 0, 512, 512);

    for (let index = 0; index < 3400; index += 1) {
      const shade = index % 5 === 0 ? '#849159' : index % 5 === 1 ? '#4f6938' : index % 5 === 2 ? '#768951' : '#5d7440';
      context.globalAlpha = 0.12 + (index % 7) * 0.025;
      context.fillStyle = shade;
      const x = (index * 67) % 512;
      const y = (index * 113) % 512;
      context.fillRect(x, y, 1 + (index % 3), 2 + (index % 6));
    }

    context.globalAlpha = 0.08;
    context.strokeStyle = '#c1b778';
    context.lineWidth = 1;
    for (let index = 0; index < 420; index += 1) {
      const x = (index * 131) % 512;
      const y = (index * 73) % 512;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + 1.5, y - 4 - (index % 3));
      context.stroke();
    }

    const canvasTexture = new THREE.CanvasTexture(canvas);
    canvasTexture.colorSpace = THREE.SRGBColorSpace;
    canvasTexture.wrapS = THREE.RepeatWrapping;
    canvasTexture.wrapT = THREE.RepeatWrapping;
    canvasTexture.repeat.set(22, 22);
    canvasTexture.anisotropy = 8;
    return canvasTexture;
  }, []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#718353',
        map: texture,
        roughness: 0.96,
        metalness: 0,
      }),
    [texture]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
      texture.dispose();
    };
  }, [geometry, material, texture]);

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
  const [sx, , sz] = scale;
  const bermWidth = 1.2;

  return (
    <group position={position} name="rice-paddy">
      {/* Bottom mud layer - flooded paddy soil */}
      <mesh
        position={[0, 0.02, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[sx * 0.9, sz * 0.9]} />
        <meshStandardMaterial color="#2D2218" roughness={0.95} metalness={0} side={THREE.DoubleSide} />
      </mesh>

      {/* Raised levees surround the water instead of covering it. */}
      <mesh position={[0, 0.14, sz / 2 - bermWidth / 2]} castShadow receiveShadow>
        <boxGeometry args={[sx, 0.28, bermWidth]} />
        <meshStandardMaterial color="#4A3A2A" roughness={0.9} metalness={0.02} />
      </mesh>
      <mesh position={[0, 0.14, -sz / 2 + bermWidth / 2]} castShadow receiveShadow>
        <boxGeometry args={[sx, 0.28, bermWidth]} />
        <meshStandardMaterial color="#4A3A2A" roughness={0.9} metalness={0.02} />
      </mesh>
      <mesh position={[sx / 2 - bermWidth / 2, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[bermWidth, 0.28, Math.max(0.1, sz - bermWidth * 2)]} />
        <meshStandardMaterial color="#4A3A2A" roughness={0.9} metalness={0.02} />
      </mesh>
      <mesh position={[-sx / 2 + bermWidth / 2, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[bermWidth, 0.28, Math.max(0.1, sz - bermWidth * 2)]} />
        <meshStandardMaterial color="#4A3A2A" roughness={0.9} metalness={0.02} />
      </mesh>

      {/* Visible standing water */}
      <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow name="paddy-water">
        <planeGeometry args={[sx * 0.9, sz * 0.9, 32, 32]} />
        <meshPhysicalMaterial
          color={isActive ? '#0A2E4A' : '#1A3A5C'}
          transparent
          opacity={isActive ? 0.75 : 0.45}
          roughness={0.02}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.03}
          reflectivity={1}
          transmission={0.4}
          thickness={0.8}
          ior={1.333}
          envMapIntensity={1.8}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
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
  const center = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
  const direction = new THREE.Vector3().subVectors(endVec, startVec);
  const length = direction.length();
  direction.normalize();
  const localStart = new THREE.Vector3(0, 0, -length / 2);
  const localEnd = new THREE.Vector3(0, 0, length / 2);
  const geometry = createIrrigationChannelGeometry(localStart, localEnd, 1.8, 1.0);

  const waterGeometry = new THREE.PlaneGeometry(1.4, length, 1, 16);
  waterGeometry.rotateX(Math.PI / 2);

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
        position={[0, -0.12, 0]}
        receiveShadow
        name="channel-water"
      />
    </group>
  );
}

interface RoadProps {
  points: [number, number, number][];
  width?: number;
  surface?: 'dirt' | 'gravel' | 'concrete';
}

export function Road({ points, width = 4, surface = 'dirt' }: RoadProps) {
  const geometry = useMemo(
    () => createRoadGeometry(points.map((point) => new THREE.Vector3(...point)), width),
    [points, width]
  );
  const shoulderGeometry = useMemo(
    () => createRoadGeometry(points.map((point) => new THREE.Vector3(...point)), width + 2.2),
    [points, width]
  );
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: surface === 'concrete' ? '#969B97' : surface === 'gravel' ? '#A99B7E' : '#896746',
        roughness: surface === 'concrete' ? 0.88 : 0.98,
        metalness: 0.0,
      }),
    [surface]
  );
  const shoulderMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: surface === 'concrete' ? '#777D79' : surface === 'gravel' ? '#8A795E' : '#735238',
        roughness: 0.99,
        metalness: 0,
      }),
    [surface]
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      shoulderGeometry.dispose();
      material.dispose();
      shoulderMaterial.dispose();
    };
  }, [geometry, material, shoulderGeometry, shoulderMaterial]);

  return (
    <group name="farm-road">
      <mesh
        geometry={shoulderGeometry}
        material={shoulderMaterial}
        position={[0, -0.012, 0]}
        receiveShadow
      />
      <mesh
        geometry={geometry}
        material={material}
        receiveShadow
      />
    </group>
  );
}
