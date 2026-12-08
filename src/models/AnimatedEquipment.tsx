import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import { useFarmStore } from '../hooks/useFarmStore';
import { createEquipmentModel } from './equipmentModels';
import { MACHINERY_ROUTES } from '../constants/machineryRoutes';
import type { MachineryRoute } from '../constants/machineryRoutes';

interface AnimatedEquipmentProps {
  route: MachineryRoute;
  isActive: boolean;
  onComplete?: () => void;
}

export function AnimatedEquipment({ route, isActive, onComplete }: AnimatedEquipmentProps) {
  const groupRef = useRef<THREE.Group>(null);
  const progressRef = useRef(0);
  const segmentIndexRef = useRef(0);
  const waitTimerRef = useRef(0);
  const isWaitingRef = useRef(false);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const model = createEquipmentModel(route.equipmentType, route.color);
    if (route.equipmentType === 'grainCart') model.rotation.y = Math.PI / 2;
    group.add(model);

    const first = route.path[0].position;
    const second = route.path[1]?.position ?? first;
    const direction = new THREE.Vector3(...second).sub(new THREE.Vector3(...first)).normalize();
    group.position.set(...first);
    group.rotation.y = Math.atan2(-direction.x, -direction.z);

    return () => {
      group.remove(model);
      model.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => material.dispose());
      });
    };
  }, [route]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group || !isActive || route.path.length < 2) return;

    if (isWaitingRef.current) {
      waitTimerRef.current -= delta * 1000;
      if (waitTimerRef.current <= 0) {
        isWaitingRef.current = false;
        segmentIndexRef.current = (segmentIndexRef.current + 1) % route.path.length;
        if (segmentIndexRef.current === 0 && !route.loop) {
          onComplete?.();
          return;
        }
        progressRef.current = 0;
        const nextWait = route.path[segmentIndexRef.current].waitTime;
        if (nextWait) {
          isWaitingRef.current = true;
          waitTimerRef.current = nextWait;
        }
      }
      return;
    }

    const currentSegment = segmentIndexRef.current;
    const nextSegment = (currentSegment + 1) % route.path.length;
    const start = new THREE.Vector3(...route.path[currentSegment].position);
    const end = new THREE.Vector3(...route.path[nextSegment].position);
    const distance = start.distanceTo(end);
    const duration = Math.max(distance / route.speed, 0.001);

    progressRef.current += delta / duration;

    if (progressRef.current >= 1) {
      group.position.copy(end);
      progressRef.current = 0;
      segmentIndexRef.current = nextSegment;
      if (segmentIndexRef.current === 0 && !route.loop) onComplete?.();
      const wait = route.path[nextSegment].waitTime;
      if (wait) {
        isWaitingRef.current = true;
        waitTimerRef.current = wait;
      }
      return;
    }

    group.position.lerpVectors(start, end, progressRef.current);
    const direction = end.clone().sub(start);
    if (direction.lengthSq() > 0.0001) {
      direction.normalize();
      const targetRotation = Math.atan2(-direction.x, -direction.z);
      const difference = Math.atan2(
        Math.sin(targetRotation - group.rotation.y),
        Math.cos(targetRotation - group.rotation.y)
      );
      group.rotation.y += difference * Math.min(1, delta * 5);
    }
  });

  return <group ref={groupRef} name={`animated-equipment-${route.id}`} />;
}

export function MachineryDemo() {
  const { isAnimating, viewMode } = useFarmStore();
  if (!isAnimating || viewMode !== 'presentation') return null;

  return (
    <group name="machinery-demo">
      {MACHINERY_ROUTES.map((route) => (
        <AnimatedEquipment key={route.id} route={route} isActive={isAnimating} />
      ))}
    </group>
  );
}
