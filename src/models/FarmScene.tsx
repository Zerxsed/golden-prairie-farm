import * as THREE from 'three';
import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei';
import { Terrain, RicePaddy, IrrigationChannel, Road } from './Terrain';
import { CropField } from './CropField';
import { Building } from './Buildings';
import { Equipment } from './Equipment';
import type { FarmLocation, CropField as CropFieldType, Building as BuildingType, IrrigationChannel as IrrigationChannelType } from '../types/farm';
import {
  FARM_LOCATIONS,
  CROP_FIELDS,
  BUILDINGS,
  IRRIGATION_CHANNELS,
  TERRAIN_SIZE,
} from '../constants/farmData';
import { useFarmStore } from '../hooks/useFarmStore';

// Location marker for clickable areas
function LocationMarker({
  location,
  onClick,
  isSelected,
}: {
  location: FarmLocation;
  onClick: () => void;
  isSelected: boolean;
}) {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(new THREE.Group());

  useFrame(() => {
    // Billboard - always face camera
    if (groupRef.current) {
      groupRef.current.lookAt(camera.position);
    }
  });

  return (
    <group ref={groupRef} position={[location.position[0], 3, location.position[2]]}>
      <mesh onClick={(e) => { e.stopPropagation(); onClick(); }} onPointerOver={(e) => { e.stopPropagation(); }}>
        <sphereGeometry args={[isSelected ? 1.5 : 1, 16, 16]} />
        <meshStandardMaterial
          color={isSelected ? location.highlightColor : location.color}
          emissive={isSelected ? location.highlightColor : location.color}
          emissiveIntensity={isSelected ? 0.5 : 0.2}
          transparent
          opacity={0.8}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
      <Html
        position={[0, 2.5, 0]}
        fullscreen
        distanceFactor={10}
        zIndexRange={[100, 100]}
        occlude={false}
      >
        <div
          style={{
            background: 'rgba(0, 0, 0, 0.85)',
            color: 'white',
            padding: '4px 10px',
            borderRadius: '6px',
            fontSize: '13px',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            textShadow: '0 2px 4px rgba(0,0,0,0.7)',
            border: isSelected ? `2px solid ${location.highlightColor}` : 'none',
            backdropFilter: 'blur(4px)',
          }}
        >
          {location.name}
        </div>
      </Html>
    </group>
  );
}

// Sky and lighting setup - PROFESSIONAL LIGHTING
function SkyAndLighting() {
  const { scene } = useThree();

  useMemo(() => {
    // Atmospheric fog for depth
    scene.fog = new THREE.FogExp2('#A8D0E6', 0.0025);

    // Sky gradient background
    scene.background = new THREE.Color('#7EC8E8');
  }, [scene]);

  return (
    <>
      {/* MAIN SUN - Primary directional light */}
      <directionalLight
        position={[120, 180, 60]}
        intensity={3.0}
        color="#FFF8E7"
        castShadow
        shadow-mapSize-width={4096}
        shadow-mapSize-height={4096}
        shadow-camera-near={0.5}
        shadow-camera-far={350}
        shadow-camera-left={-130}
        shadow-camera-right={130}
        shadow-camera-top={130}
        shadow-camera-bottom={-130}
        shadow-bias={-0.0002}
        shadow-normalBias={3.0}
        shadow-radius={4}
      />

      {/* SUN FILL - Warm bounce light */}
      <directionalLight
        position={[-80, 100, -80]}
        intensity={0.8}
        color="#FFE8C0"
        castShadow={false}
      />

      {/* AMBIENT - Base ambient */}
      <ambientLight intensity={0.4} color="#FFF5E0" />

      {/* HEMISPHERE - Sky/ground bounce - using correct props */}
      <hemisphereLight
        intensity={1.2}
        color="#8FD3F4"
        groundColor="#4A3828"
      />

      {/* RIM LIGHT - Back lighting for depth */}
      <directionalLight
        position={[-50, 60, 100]}
        intensity={0.5}
        color="#E8F4FF"
        castShadow={false}
      />

      {/* Environment for reflections */}
      <Environment
        preset="sunset"
        background={false}
        ground={false}
      />

      {/* Sky atmosphere sphere */}
      <SkyAtmosphere />
    </>
  );
}

// Procedural sky atmosphere - using primitive for custom shader
function SkyAtmosphere() {
  const meshRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    if (!meshRef.current) return;

    const material = meshRef.current.material as THREE.MeshBasicMaterial;
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uSunPosition = { value: new THREE.Vector3(0.3, 0.6, 0.2).normalize() };

      shader.vertexShader = `
        varying vec3 vWorldPosition;
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `;

      shader.fragmentShader = `
        uniform vec3 uSunPosition;
        varying vec3 vWorldPosition;
        varying vec3 vNormal;

        void main() {
          vec3 viewDir = normalize(-vWorldPosition);
          float sunDot = max(dot(viewDir, uSunPosition), 0.0);

          // Sky gradient
          float horizon = smoothstep(-0.1, 0.3, viewDir.y);
          vec3 skyColor = mix(
            vec3(0.45, 0.65, 0.85),  // Horizon
            vec3(0.25, 0.45, 0.75),  // Zenith
            horizon
          );

          // Sun glow
          float sunGlow = pow(sunDot, 32.0) * 0.8;
          skyColor += vec3(1.0, 0.85, 0.5) * sunGlow;

          // Horizon glow
          float horizonGlow = pow(1.0 - horizon, 3.0) * 0.3;
          skyColor += vec3(1.0, 0.7, 0.4) * horizonGlow;

          // Atmospheric haze
          float haze = smoothstep(0.0, 0.4, viewDir.y + 0.2);
          skyColor = mix(skyColor, vec3(0.85, 0.9, 0.95), haze * 0.5);

          gl_FragColor = vec4(skyColor, 1.0);
        }
      `;
    };
    material.needsUpdate = true;
  }, []);

  return (
    <mesh
      ref={meshRef}
      geometry={new THREE.SphereGeometry(500, 32, 16)}
      material={new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 1,
        side: THREE.BackSide,
        depthWrite: false,
      })}
    />
  );
}

// Contact shadows for all objects
function FarmContactShadows() {
  return (
    <>
      <ContactShadows
        position={[0, 0.015, 0]}
        opacity={0.4}
        scale={TERRAIN_SIZE}
        blur={3}
        far={60}
        resolution={512}
        color="#1A1510"
      />
    </>
  );
}

// Camera Controller Component
function CameraController() {
  const { controls } = useThree();

  useFrame(() => {
    // Type cast controls to OrbitControls
    const orbitControls = controls as unknown as {
      enableDamping: boolean;
      dampingFactor: number;
      enablePan: boolean;
      minZoom: number;
      maxZoom: number;
      maxPolarAngle: number;
      minPolarAngle: number;
    };

    if (orbitControls) {
      orbitControls.enableDamping = true;
      orbitControls.dampingFactor = 0.05;
      orbitControls.enablePan = true;
      orbitControls.minZoom = 15;
      orbitControls.maxZoom = 250;
      orbitControls.maxPolarAngle = Math.PI / 2 - 0.03;
      orbitControls.minPolarAngle = 0.12;
    }
  });

  return null;
}

export function FarmScene() {
  const {
    locations,
    cropFields,
    buildings,
    irrigationChannels,
    selectedLocation,
    irrigationActive,
    viewMode,
  } = useFarmStore();

  const handleLocationClick = (location: FarmLocation) => {
    useFarmStore.getState().openPanel(location);
    useFarmStore.getState().highlightLocation(location.id);
  };

  const handleFieldClick = (field: CropFieldType) => {
    const location = locations.find((l) => l.cropType === field.cropType);
    if (location) handleLocationClick(location);
  };

  const handleBuildingClick = (building: BuildingType) => {
    const location = locations.find((l) => l.id === building.id.replace(/-?\d+$/, ''));
    if (location) handleLocationClick(location);
  };

  return (
    <group name="farm-scene">
      {/* Terrain */}
      <Terrain />

      {/* Rice Paddies - with water animation */}
      {cropFields
        .filter((f) => f.cropType === 'rice')
        .map((field) => (
          <group key={field.id} position={field.position}>
            <RicePaddy
              position={[0, 0, 0]}
              scale={field.scale}
              isActive={irrigationActive}
            />
            <CropField
              field={field}
              highlighted={selectedLocation?.cropType === 'rice'}
              onClick={() => handleFieldClick(field)}
            />
          </group>
        ))}

      {/* Maize Fields */}
      {cropFields
        .filter((f) => f.cropType === 'maize')
        .map((field) => (
          <CropField
            key={field.id}
            field={field}
            highlighted={selectedLocation?.cropType === 'maize'}
            onClick={() => handleFieldClick(field)}
          />
        ))}

      {/* Wheat Fields */}
      {cropFields
        .filter((f) => f.cropType === 'wheat')
        .map((field) => (
          <CropField
            key={field.id}
            field={field}
            highlighted={selectedLocation?.cropType === 'wheat'}
            onClick={() => handleFieldClick(field)}
          />
        ))}

      {/* Irrigation Channels */}
      {irrigationChannels.map((channel) => (
        <IrrigationChannel
          key={channel.id}
          start={channel.start}
          end={channel.end}
          isActive={channel.isActive && irrigationActive}
        />
      ))}

      {/* Roads */}
      <Road
        points={[
          [-60, 0, 60],
          [-30, 0, 30],
          [0, 0, 0],
          [30, 0, -30],
          [60, 0, -60],
          [60, 0, 60],
          [-60, 0, 60],
        ]}
        width={4.5}
      />
      <Road
        points={[
          [-60, 0, -60],
          [0, 0, -60],
          [60, 0, -60],
        ]}
        width={4.5}
      />
      <Road
        points={[
          [0, 0, -60],
          [0, 0, 60],
        ]}
        width={4.5}
      />

      {/* Buildings */}
      {buildings.map((building) => (
        <Building
          key={building.id}
          position={building.position}
          rotation={building.rotation}
          scale={building.scale}
          type={building.type}
        />
      ))}

      {/* Equipment - placed naturally around storage area */}
      <Equipment type="tractor" position={[32, 0, -52]} rotation={[0, Math.PI / 3.5, 0]} />
      <Equipment type="combine" position={[38, 0, -52]} rotation={[0, Math.PI / 3.5, 0]} />
      <Equipment type="grainCart" position={[44, 0, -52]} rotation={[0, Math.PI / 3.5, 0]} />
      <Equipment type="sprayer" position={[18, 0, -52]} rotation={[0, Math.PI / 3.5, 0]} />
      <Equipment type="planter" position={[12, 0, -52]} rotation={[0, Math.PI / 3.5, 0]} />
      <Equipment type="tractor" position={[-58, 0, 42]} rotation={[0, -Math.PI / 4, 0]} />
      <Equipment type="combine" position={[-52, 0, 42]} rotation={[0, -Math.PI / 4, 0]} />

      {/* Location Markers */}
      {locations.map((location) => (
        <LocationMarker
          key={location.id}
          location={location}
          onClick={() => handleLocationClick(location)}
          isSelected={selectedLocation?.id === location.id}
        />
      ))}

      {/* Lighting and Environment */}
      <SkyAndLighting />
      <FarmContactShadows />
    </group>
  );
}

// Main Canvas Wrapper with professional render settings
export function FarmCanvas() {
  return (
    <Canvas
      camera={{
        position: [0, 90, 110],
        fov: 45,
        near: 0.1,
        far: 600,
      }}
      shadows
      gl={{
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
        stencil: false,
        depth: true,
        logarithmicDepthBuffer: true,
      }}
      onCreated={(state) => {
        state.gl.setClearColor('#7EC8E8', 1);
        state.gl.shadowMap.enabled = true;
        state.gl.shadowMap.type = THREE.PCFSoftShadowMap;
        state.gl.toneMapping = THREE.ACESFilmicToneMapping;
        state.gl.toneMappingExposure = 1.15;
        state.gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
    >
      <FarmScene />
      <CameraController />
    </Canvas>
  );
}