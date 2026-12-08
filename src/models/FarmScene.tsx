import * as THREE from 'three';
import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Html } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Terrain, RicePaddy, IrrigationChannel, Road } from './Terrain';
import { CropField } from './CropField';
import { Building } from './Buildings';
import { Equipment } from './Equipment';
import { MachineryDemo } from './AnimatedEquipment';
import { FarmEnvironment } from './FarmEnvironment';
import type { FarmLocation, CropField as CropFieldType } from '../types/farm';
import {
  DEFAULT_CAMERA,
  PARKED_EQUIPMENT,
  ROAD_PATHS,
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
  return (
    <>
      <color attach="background" args={['#8CCBE3']} />
      <fogExp2 attach="fog" args={['#B7D7E3', 0.0017]} />

      {/* MAIN SUN - Primary directional light */}
      <directionalLight
        position={[130, 190, 75]}
        intensity={2.65}
        color="#FFF8E7"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={420}
        shadow-camera-left={-138}
        shadow-camera-right={138}
        shadow-camera-top={138}
        shadow-camera-bottom={-138}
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
      <ambientLight intensity={0.32} color="#FFF5E0" />

      {/* HEMISPHERE - Sky/ground bounce - using correct props */}
      <hemisphereLight
        intensity={0.92}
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

      {/* Sky atmosphere sphere */}
      <SkyAtmosphere />
    </>
  );
}

// Procedural sky atmosphere - using primitive for custom shader
function SkyAtmosphere() {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const geometry = useMemo(() => new THREE.SphereGeometry(700, 36, 18), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 1,
        side: THREE.BackSide,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => {
    if (!meshRef.current) return;

    const atmosphereMaterial = meshRef.current.material as THREE.MeshBasicMaterial;
    atmosphereMaterial.onBeforeCompile = (shader) => {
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
    atmosphereMaterial.needsUpdate = true;

    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      material={material}
    />
  );
}

// Contact shadows for all objects
function FarmContactShadows() {
  return (
    <>
      <ContactShadows
        position={[0, 0.015, 0]}
        opacity={0.32}
        scale={TERRAIN_SIZE}
        blur={2.6}
        far={48}
        resolution={512}
        color="#1A1510"
      />
    </>
  );
}

// Camera Controller Component
function CameraController() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const cameraState = useFarmStore((state) => state.cameraState);

  useEffect(() => {
    camera.position.set(...cameraState.position);

    const controls = controlsRef.current;
    if (controls) {
      controls.target.set(...cameraState.target);
      controls.update();
    }
  }, [camera, cameraState]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.05}
      enablePan
      minDistance={15}
      maxDistance={340}
      maxPolarAngle={Math.PI / 2 - 0.03}
      minPolarAngle={0.12}
    />
  );
}

export function FarmScene() {
  const {
    locations,
    cropFields,
    buildings,
    irrigationChannels,
    selectedLocation,
    irrigationActive,
  } = useFarmStore();

  const handleLocationClick = (location: FarmLocation) => {
    useFarmStore.getState().openPanel(location);
    useFarmStore.getState().highlightLocation(location.id);
  };

  const handleFieldClick = (field: CropFieldType) => {
    const location = locations.find((l) => l.cropType === field.cropType);
    if (location) handleLocationClick(location);
  };

  return (
    <group name="farm-scene">
      {/* Terrain */}
      <Terrain />

      {/* Roads, aprons, fences, tree lines, and water-control details */}
      {ROAD_PATHS.map((road) => (
        <Road
          key={road.id}
          points={road.points}
          width={road.width}
          surface={road.surface}
        />
      ))}
      <FarmEnvironment />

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
              field={{ ...field, position: [0, 0, 0] as [number, number, number] }}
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

      {/* Equipment is staged in marked bays beside the workshop and shed. */}
      {PARKED_EQUIPMENT.map((machine) => (
        <Equipment
          key={machine.id}
          type={machine.type}
          position={machine.position}
          rotation={machine.rotation}
        />
      ))}

      {/* Location Markers */}
      {locations.map((location) => (
        <LocationMarker
          key={location.id}
          location={location}
          onClick={() => handleLocationClick(location)}
          isSelected={selectedLocation?.id === location.id}
        />
      ))}

      {/* Machinery Demo (animated equipment in presentation mode) */}
      <MachineryDemo />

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
        position: DEFAULT_CAMERA.position,
        fov: 50,
        near: 0.1,
        far: 1200,
      }}
      dpr={[1, 1.5]}
      shadows
      gl={{
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
        stencil: false,
        depth: true,
      }}
      onCreated={(state) => {
        state.gl.setClearColor('#8CCBE3', 1);
        state.gl.shadowMap.enabled = true;
        state.gl.shadowMap.type = THREE.PCFSoftShadowMap;
        state.gl.toneMapping = THREE.ACESFilmicToneMapping;
        state.gl.toneMappingExposure = 1.1;
        state.gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
    >
      <FarmScene />
      <CameraController />
    </Canvas>
  );
}
