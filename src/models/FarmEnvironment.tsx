import * as THREE from 'three';
import { useLayoutEffect, useMemo, useRef } from 'react';

function seededRandom(seed: number) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

interface TreeTransform {
  position: THREE.Vector3;
  scale: number;
  rotation: number;
}

function createTreeLine(): TreeTransform[] {
  const random = seededRandom(32917);
  const trees: TreeTransform[] = [];

  const addTree = (x: number, z: number, minimumScale = 0.78, maximumScale = 1.34) => {
    trees.push({
      position: new THREE.Vector3(x + (random() - 0.5) * 2.4, 0, z + (random() - 0.5) * 2.4),
      scale: minimumScale + random() * (maximumScale - minimumScale),
      rotation: random() * Math.PI * 2,
    });
  };

  // A broken perimeter shelterbelt frames the property without making it feel boxed in.
  for (let x = -104; x <= 102; x += 13) addTree(x, -117, 0.92, 1.5);
  for (let x = -100; x <= 76; x += 14) addTree(x, 116, 0.8, 1.28);
  for (let z = -104; z <= 103; z += 14) addTree(-117, z, 0.82, 1.32);
  for (let z = -98; z <= 104; z += 14) addTree(117, z, 0.86, 1.38);

  // Twin rows shelter the relocated central wheat block from east-ridge winds.
  for (let z = -4; z <= 36; z += 8.5) {
    addTree(34.1, z, 0.78, 1.12);
    addTree(36.1, z + 2.2, 0.72, 1.08);
  }

  // Informal farmstead windbreak and a small orchard edge.
  for (let index = 0; index < 18; index += 1) {
    const angle = (index / 18) * Math.PI * 2;
    addTree(-76 + Math.cos(angle) * 17, 70 + Math.sin(angle) * 13, 0.62, 1.02);
  }

  return trees;
}

function PrairieTrees() {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const crownRef = useRef<THREE.InstancedMesh>(null);
  const lowerCrownRef = useRef<THREE.InstancedMesh>(null);
  const transforms = useMemo(() => createTreeLine(), []);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    transforms.forEach((transform, index) => {
      dummy.position.set(transform.position.x, 1.45 * transform.scale, transform.position.z);
      dummy.rotation.set(0, transform.rotation, 0);
      dummy.scale.set(transform.scale, transform.scale, transform.scale);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(index, dummy.matrix);

      dummy.position.set(transform.position.x, 4.15 * transform.scale, transform.position.z);
      dummy.rotation.set(0.06 * Math.sin(transform.rotation), transform.rotation, 0.04 * Math.cos(transform.rotation));
      dummy.scale.set(1.55 * transform.scale, 1.42 * transform.scale, 1.5 * transform.scale);
      dummy.updateMatrix();
      crownRef.current?.setMatrixAt(index, dummy.matrix);

      dummy.position.set(
        transform.position.x + Math.cos(transform.rotation) * 0.7,
        2.72 * transform.scale,
        transform.position.z + Math.sin(transform.rotation) * 0.7
      );
      dummy.rotation.set(0, transform.rotation + 0.5, 0);
      dummy.scale.set(1.18 * transform.scale, 1.05 * transform.scale, 1.14 * transform.scale);
      dummy.updateMatrix();
      lowerCrownRef.current?.setMatrixAt(index, dummy.matrix);
    });

    if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true;
    if (crownRef.current) crownRef.current.instanceMatrix.needsUpdate = true;
    if (lowerCrownRef.current) lowerCrownRef.current.instanceMatrix.needsUpdate = true;
  }, [transforms]);

  return (
    <group name="prairie-shelterbelts">
      <instancedMesh ref={trunkRef} args={[undefined, undefined, transforms.length]} castShadow receiveShadow>
        <cylinderGeometry args={[0.25, 0.43, 3.25, 8]} />
        <meshStandardMaterial color="#6C4E36" roughness={0.96} />
      </instancedMesh>
      <instancedMesh ref={crownRef} args={[undefined, undefined, transforms.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[2.12, 1]} />
        <meshStandardMaterial color="#3F6C38" roughness={0.94} flatShading />
      </instancedMesh>
      <instancedMesh ref={lowerCrownRef} args={[undefined, undefined, transforms.length]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.72, 1]} />
        <meshStandardMaterial color="#557B42" roughness={0.96} flatShading />
      </instancedMesh>
    </group>
  );
}

function FenceLine({
  start,
  end,
  spacing = 4,
}: {
  start: [number, number, number];
  end: [number, number, number];
  spacing?: number;
}) {
  const postRef = useRef<THREE.InstancedMesh>(null);
  const railRef = useRef<THREE.InstancedMesh>(null);

  const transforms = useMemo(() => {
    const startVector = new THREE.Vector3(...start);
    const endVector = new THREE.Vector3(...end);
    const distance = startVector.distanceTo(endVector);
    const count = Math.max(2, Math.floor(distance / spacing));
    const points = Array.from({ length: count + 1 }, (_, index) =>
      startVector.clone().lerp(endVector, index / count)
    );
    const angle = Math.atan2(endVector.x - startVector.x, endVector.z - startVector.z);
    return { points, angle };
  }, [end, start, spacing]);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    transforms.points.forEach((point, index) => {
      dummy.position.set(point.x, 0.74, point.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      postRef.current?.setMatrixAt(index, dummy.matrix);

      if (index < transforms.points.length - 1) {
        const next = transforms.points[index + 1];
        const length = point.distanceTo(next);
        dummy.position.set((point.x + next.x) / 2, 0.52, (point.z + next.z) / 2);
        dummy.rotation.set(0, transforms.angle, 0);
        dummy.scale.set(length, 1, 1);
        dummy.updateMatrix();
        railRef.current?.setMatrixAt(index, dummy.matrix);
      }
    });

    if (postRef.current) postRef.current.instanceMatrix.needsUpdate = true;
    if (railRef.current) railRef.current.instanceMatrix.needsUpdate = true;
  }, [transforms]);

  return (
    <group name="post-and-rail-fence">
      <instancedMesh ref={postRef} args={[undefined, undefined, transforms.points.length]} castShadow>
        <boxGeometry args={[0.18, 1.5, 0.18]} />
        <meshStandardMaterial color="#7A5A3B" roughness={0.92} />
      </instancedMesh>
      <instancedMesh ref={railRef} args={[undefined, undefined, transforms.points.length - 1]} castShadow>
        <boxGeometry args={[1, 0.12, 0.12]} />
        <meshStandardMaterial color="#8A6945" roughness={0.9} />
      </instancedMesh>
    </group>
  );
}

function RockCluster() {
  const rockRef = useRef<THREE.InstancedMesh>(null);
  const rocks = useMemo(() => {
    const random = seededRandom(8841);
    const positions: Array<{ position: THREE.Vector3; scale: number; rotation: number }> = [];

    for (let index = 0; index < 46; index += 1) {
      const angle = (index / 46) * Math.PI * 2 + random() * 0.18;
      const radius = 9.3 + random() * 3.2;
      positions.push({
        position: new THREE.Vector3(
          -106 + Math.cos(angle) * radius,
          0.12 + random() * 0.18,
          1 + Math.sin(angle) * radius * 1.34
        ),
        scale: 0.22 + random() * 0.58,
        rotation: random() * Math.PI,
      });
    }

    [
      [-114, 0.2, 83],
      [-110, 0.18, 88],
      [111, 0.2, -104],
      [106, 0.18, -108],
      [107, 0.16, 99],
    ].forEach(([x, y, z], index) => {
      positions.push({
        position: new THREE.Vector3(x, y, z),
        scale: 0.55 + index * 0.08,
        rotation: random() * Math.PI,
      });
    });

    return positions;
  }, []);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    rocks.forEach((rock, index) => {
      dummy.position.copy(rock.position);
      dummy.rotation.set(rock.rotation * 0.3, rock.rotation, rock.rotation * 0.18);
      dummy.scale.set(rock.scale * 1.45, rock.scale * 0.72, rock.scale);
      dummy.updateMatrix();
      rockRef.current?.setMatrixAt(index, dummy.matrix);
    });
    if (rockRef.current) rockRef.current.instanceMatrix.needsUpdate = true;
  }, [rocks]);

  return (
    <instancedMesh ref={rockRef} args={[undefined, undefined, rocks.length]} castShadow receiveShadow>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#77786F" roughness={0.98} flatShading />
    </instancedMesh>
  );
}

function Reservoir() {
  const reedRef = useRef<THREE.InstancedMesh>(null);
  const reeds = useMemo(() => {
    const random = seededRandom(7781);
    return Array.from({ length: 42 }, (_, index) => {
      const angle = (index / 42) * Math.PI * 2;
      return {
        position: new THREE.Vector3(
          -106 + Math.cos(angle) * (8.2 + random() * 1.4),
          0.65 + random() * 0.35,
          1 + Math.sin(angle) * (11.1 + random() * 1.5)
        ),
        scale: 0.72 + random() * 0.55,
        rotation: random() * Math.PI,
      };
    });
  }, []);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    reeds.forEach((reed, index) => {
      dummy.position.copy(reed.position);
      dummy.rotation.set(0.12 * Math.sin(reed.rotation), reed.rotation, 0.12 * Math.cos(reed.rotation));
      dummy.scale.set(reed.scale, reed.scale, reed.scale);
      dummy.updateMatrix();
      reedRef.current?.setMatrixAt(index, dummy.matrix);
    });
    if (reedRef.current) reedRef.current.instanceMatrix.needsUpdate = true;
  }, [reeds]);

  return (
    <group name="west-reservoir">
      <mesh position={[-106, 0.035, 1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[9.6, 64]} />
        <meshStandardMaterial color="#66523A" roughness={0.98} />
      </mesh>
      <mesh position={[-106, 0.085, 1]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 1.38, 1]} receiveShadow name="reservoir-water">
        <circleGeometry args={[8.4, 64]} />
        <meshPhysicalMaterial
          color="#276F87"
          transparent
          opacity={0.88}
          roughness={0.05}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.05}
          transmission={0.22}
          thickness={1.2}
          ior={1.333}
          side={THREE.DoubleSide}
        />
      </mesh>
      <instancedMesh ref={reedRef} args={[undefined, undefined, reeds.length]} castShadow>
        <coneGeometry args={[0.12, 1.7, 5]} />
        <meshStandardMaterial color="#7D8C45" roughness={0.92} flatShading />
      </instancedMesh>
    </group>
  );
}

function SurfaceApron({
  position,
  size,
  color,
}: {
  position: [number, number, number];
  size: [number, number];
  color: string;
}) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} receiveShadow name="service-apron">
      <planeGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.93} />
    </mesh>
  );
}

function IrrigationGate({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} name="irrigation-gate">
      {[-1.35, 1.35].map((x) => (
        <mesh key={x} position={[x, 1.1, 0]} castShadow>
          <boxGeometry args={[0.2, 2.2, 0.2]} />
          <meshStandardMaterial color="#59676A" roughness={0.58} metalness={0.48} />
        </mesh>
      ))}
      <mesh position={[0, 1.65, 0]} castShadow>
        <boxGeometry args={[2.9, 0.16, 0.16]} />
        <meshStandardMaterial color="#7A8687" roughness={0.52} metalness={0.55} />
      </mesh>
      <mesh position={[0, 1.55, 0.16]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[0.38, 0.07, 7, 18]} />
        <meshStandardMaterial color="#A84B3C" roughness={0.48} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.34, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.3, 0.68, 10]} />
        <meshStandardMaterial color="#46585B" roughness={0.6} metalness={0.38} />
      </mesh>
    </group>
  );
}

function ParkingBay({ position, width = 8, length = 13 }: { position: [number, number, number]; width?: number; length?: number }) {
  return (
    <group position={position} name="marked-equipment-bay">
      {[-width / 2, width / 2].map((x) => (
        <mesh key={x} position={[x, 0.095, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.12, length]} />
          <meshBasicMaterial color="#E4D8B8" />
        </mesh>
      ))}
      <mesh position={[0, 0.096, length / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, 0.12]} />
        <meshBasicMaterial color="#E4D8B8" />
      </mesh>
    </group>
  );
}

function HayBale({ position, rotation = 0 }: { position: [number, number, number]; rotation?: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]} name="rolled-hay-bale">
      <mesh position={[0, 1.05, 0]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[1.05, 1.05, 1.65, 20]} />
        <meshStandardMaterial color="#C8A45A" roughness={0.94} />
      </mesh>
      <mesh position={[0, 1.05, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.92, 0.035, 5, 24]} />
        <meshStandardMaterial color="#8E743B" roughness={0.9} />
      </mesh>
    </group>
  );
}

function WaterTower({ position }: { position: [number, number, number] }) {
  const legs = [
    [-2.1, -2.1],
    [2.1, -2.1],
    [-2.1, 2.1],
    [2.1, 2.1],
  ];

  return (
    <group position={position} name="farm-water-tower">
      {legs.map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 4.6, z]} rotation={[0, 0, x * z > 0 ? -0.055 : 0.055]} castShadow>
          <cylinderGeometry args={[0.18, 0.24, 9.2, 10]} />
          <meshStandardMaterial color="#687477" roughness={0.5} metalness={0.58} />
        </mesh>
      ))}
      {[-2.1, 2.1].map((z) => (
        <mesh key={z} position={[0, 4.2, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 4.2, 8]} />
          <meshStandardMaterial color="#687477" roughness={0.5} metalness={0.58} />
        </mesh>
      ))}
      <mesh position={[0, 10.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.75, 2.75, 3.3, 24]} />
        <meshStandardMaterial color="#C5CBCB" roughness={0.46} metalness={0.42} />
      </mesh>
      <mesh position={[0, 12.28, 0]} castShadow>
        <coneGeometry args={[2.85, 1.2, 24]} />
        <meshStandardMaterial color="#7E898B" roughness={0.5} metalness={0.44} />
      </mesh>
      <mesh position={[0, 1.2, 2.35]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.18, 4.5, 10]} />
        <meshStandardMaterial color="#52686C" roughness={0.44} metalness={0.55} />
      </mesh>
    </group>
  );
}

function EntranceSign({ position }: { position: [number, number, number] }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 160;
    const context = canvas.getContext('2d')!;
    context.fillStyle = '#513326';
    context.fillRect(0, 0, 512, 160);
    context.strokeStyle = '#E5C887';
    context.lineWidth = 8;
    context.strokeRect(10, 10, 492, 140);
    context.fillStyle = '#F7E8C7';
    context.font = '700 48px Georgia';
    context.textAlign = 'center';
    context.fillText('GOLDEN PRAIRIE', 256, 72);
    context.font = '600 24px Arial';
    context.fillText('WORKING FARM • EST. 2026', 256, 118);
    const canvasTexture = new THREE.CanvasTexture(canvas);
    canvasTexture.colorSpace = THREE.SRGBColorSpace;
    canvasTexture.anisotropy = 4;
    return canvasTexture;
  }, []);

  return (
    <group position={position} name="entrance-sign">
      {[-3.2, 3.2].map((x) => (
        <mesh key={x} position={[x, 2.1, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.22, 4.2, 10]} />
          <meshStandardMaterial color="#6A4932" roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 3.4, 0]} castShadow>
        <boxGeometry args={[8.4, 2.6, 0.24]} />
        <meshStandardMaterial map={texture} roughness={0.76} />
      </mesh>
      <mesh position={[0, 3.4, -0.15]} castShadow>
        <boxGeometry args={[8.7, 2.9, 0.18]} />
        <meshStandardMaterial color="#3A281F" roughness={0.86} />
      </mesh>
    </group>
  );
}

function FuelStation({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} name="fuel-containment-station">
      <mesh position={[0, 0.16, 0]} receiveShadow>
        <boxGeometry args={[8.5, 0.32, 5.2]} />
        <meshStandardMaterial color="#7F8987" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.65, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[1.25, 1.25, 4.8, 20]} />
        <meshStandardMaterial color="#D6D0B9" roughness={0.56} metalness={0.28} />
      </mesh>
      {[-2.5, 2.5].map((x) => (
        <mesh key={x} position={[x, 0.9, 0]} castShadow>
          <boxGeometry args={[0.35, 1.5, 3.7]} />
          <meshStandardMaterial color="#465154" roughness={0.72} metalness={0.26} />
        </mesh>
      ))}
      <mesh position={[0, 2.55, 2.4]} castShadow>
        <boxGeometry args={[1.7, 0.28, 0.2]} />
        <meshStandardMaterial color="#A84232" roughness={0.5} metalness={0.34} />
      </mesh>
    </group>
  );
}

function WildflowerPatches() {
  const flowerRef = useRef<THREE.InstancedMesh>(null);
  const flowers = useMemo(() => {
    const random = seededRandom(19937);
    const clusters = [
      [-103, 34],
      [-88, 94],
      [-15, 94],
      [18, 94],
      [98, 30],
      [107, -8],
      [-112, -82],
      [108, -105],
    ];
    return clusters.flatMap(([centerX, centerZ]) =>
      Array.from({ length: 22 }, () => ({
        position: new THREE.Vector3(
          centerX + (random() - 0.5) * 10,
          0.18 + random() * 0.18,
          centerZ + (random() - 0.5) * 8
        ),
        scale: 0.55 + random() * 0.7,
        rotation: random() * Math.PI,
        color: random() > 0.5 ? '#E3C85D' : '#D98A9B',
      }))
    );
  }, []);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    flowers.forEach((flower, index) => {
      dummy.position.copy(flower.position);
      dummy.rotation.set(0, flower.rotation, 0);
      dummy.scale.setScalar(flower.scale);
      dummy.updateMatrix();
      flowerRef.current?.setMatrixAt(index, dummy.matrix);
      color.set(flower.color);
      flowerRef.current?.setColorAt(index, color);
    });
    if (flowerRef.current) {
      flowerRef.current.instanceMatrix.needsUpdate = true;
      if (flowerRef.current.instanceColor) flowerRef.current.instanceColor.needsUpdate = true;
    }
  }, [flowers]);

  return (
    <instancedMesh ref={flowerRef} args={[undefined, undefined, flowers.length]} castShadow>
      <icosahedronGeometry args={[0.18, 0]} />
      <meshStandardMaterial vertexColors roughness={0.88} flatShading />
    </instancedMesh>
  );
}

export function FarmEnvironment() {
  return (
    <group name="redesigned-farm-environment">
      <SurfaceApron position={[-52, 0.015, 57]} size={[58, 40]} color="#A79E8E" />
      <SurfaceApron position={[35, 0.015, 55]} size={[60, 34]} color="#989C97" />
      <SurfaceApron position={[77, 0.015, 62]} size={[42, 62]} color="#929995" />
      <SurfaceApron position={[-106, 0.012, -15]} size={[24, 16]} color="#8C8D83" />

      <PrairieTrees />
      <RockCluster />
      <Reservoir />
      <WildflowerPatches />

      <FenceLine start={[-101, 0, 86]} end={[-25, 0, 86]} />
      <FenceLine start={[-101, 0, 86]} end={[-101, 0, 34]} />
      <FenceLine start={[-25, 0, 86]} end={[-25, 0, 34]} />
      <FenceLine start={[-119, 0, -18]} end={[-119, 0, 24]} />
      <FenceLine start={[-119, 0, 24]} end={[-93, 0, 24]} />

      <IrrigationGate position={[-82, 0, -13]} />
      <IrrigationGate position={[-47, 0, -13]} />
      <IrrigationGate position={[58, 0, -13]} />
      <IrrigationGate position={[98, 0, -13]} />
      <IrrigationGate position={[-5, 0, -13]} />
      <IrrigationGate position={[5, 0, -13]} />

      <ParkingBay position={[63, 0, 53]} />
      <ParkingBay position={[87, 0, 52]} />
      <ParkingBay position={[70, 0, 63]} />
      <ParkingBay position={[87, 0, 69]} />
      <ParkingBay position={[63, 0, 76]} />

      <HayBale position={[-22, 0, 72]} rotation={0.08} />
      <HayBale position={[-19.5, 0, 73]} rotation={0.02} />
      <HayBale position={[-20.8, 0, 75.5]} rotation={0.12} />
      <HayBale position={[-23.2, 0, 78]} rotation={0.04} />

      <WaterTower position={[59, 0, 43]} />
      <FuelStation position={[99, 0, 76]} />
      <EntranceSign position={[83, 0, 108]} />
    </group>
  );
}
