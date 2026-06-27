"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function SubtleOrbs() {
  const groupRef = useRef<THREE.Group>(null);

  const orbs = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        position: [
          (Math.random() - 0.5) * 16,
          (Math.random() - 0.5) * 8,
          -4 - i * 2,
        ] as [number, number, number],
        scale: 0.3 + Math.random() * 0.5,
        speed: 0.2 + Math.random() * 0.3,
      })),
    []
  );

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {orbs.map((orb, i) => (
        <Orb key={i} {...orb} index={i} />
      ))}
    </group>
  );
}

function Orb({
  position,
  scale,
  speed,
  index,
}: {
  position: [number, number, number];
  scale: number;
  speed: number;
  index: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const colors = ["#22d3ee", "#6366f1", "#a855f7"];

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * speed + index) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial
        color={colors[index % colors.length]}
        emissive={colors[index % colors.length]}
        emissiveIntensity={0.2}
        transparent
        opacity={0.15}
        wireframe
      />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.1} />
      <SubtleOrbs />
    </>
  );
}

export function PageScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
