"use client";

import { useMemo, useRef } from "react";

import { Float, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";

function Monolith() {
  const groupRef = useRef(null);
  const shellRef = useRef(null);
  const coreRef = useRef(null);

  const shards = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => {
        const angle = (index / 18) * Math.PI * 2;
        const radius = 2.15 + (index % 4) * 0.15;

        return {
          position: [
            Math.cos(angle) * radius,
            Math.sin(angle * 1.2) * 1.28,
            Math.sin(angle) * 1.45,
          ],
          scale: [0.08, 0.18 + (index % 3) * 0.06, 0.08],
          color: index % 5 === 0 ? "#d0d5db" : "#8f7656",
        };
      }),
    []
  );

  useFrame((state, delta) => {
    if (!groupRef.current || !shellRef.current || !coreRef.current) {
      return;
    }

    groupRef.current.rotation.y += delta * 0.14;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.08;
    shellRef.current.rotation.z -= delta * 0.08;
    coreRef.current.rotation.y += delta * 0.18;
  });

  return (
    <group ref={groupRef}>
      <Float floatIntensity={0.6} rotationIntensity={0.4} speed={1.2}>
        <mesh ref={shellRef} rotation={[0.48, 0.2, 0.1]}>
          <icosahedronGeometry args={[1.88, 1]} />
          <meshStandardMaterial
            color="#d7dbe0"
            emissive="#0a0c0e"
            emissiveIntensity={0.2}
            metalness={0.96}
            opacity={0.2}
            roughness={0.12}
            transparent
            wireframe
          />
        </mesh>
      </Float>

      <mesh ref={coreRef}>
        <octahedronGeometry args={[1.12, 0]} />
        <meshPhysicalMaterial
          clearcoat={1}
          clearcoatRoughness={0.06}
          color="#090a0c"
          emissive="#050607"
          emissiveIntensity={0.3}
          metalness={0.92}
          reflectivity={0.95}
          roughness={0.08}
        />
      </mesh>

      <mesh rotation={[1.12, 0.4, 0.4]}>
        <torusGeometry args={[2.02, 0.03, 18, 120]} />
        <meshStandardMaterial color="#d5d9de" emissive="#181c20" emissiveIntensity={0.2} metalness={1} roughness={0.08} />
      </mesh>

      <mesh rotation={[0.52, 1.4, 0.82]}>
        <torusGeometry args={[2.34, 0.02, 18, 120]} />
        <meshStandardMaterial color="#6a5642" emissive="#1a120d" emissiveIntensity={0.18} metalness={0.9} roughness={0.1} />
      </mesh>

      {shards.map((shard, index) => (
        <mesh key={index} position={shard.position} scale={shard.scale}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color={shard.color}
            emissive={shard.color === "#d0d5db" ? "#161a1e" : "#1a140f"}
            emissiveIntensity={0.18}
            metalness={0.88}
            roughness={0.16}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroCanvas() {
  return (
    <div className="hero-canvas">
      <Canvas dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <PerspectiveCamera makeDefault fov={30} position={[0, 0.15, 6.8]} />
        <color attach="background" args={["#000000"]} />
        <ambientLight intensity={0.4} />
        <pointLight color="#dce2e8" intensity={10} position={[4, 4, 4]} />
        <pointLight color="#6a5642" intensity={6} position={[-4, -3, 4]} />
        <spotLight angle={0.38} color="#ffffff" intensity={20} penumbra={1} position={[0, 7, 8]} />
        <Monolith />
      </Canvas>
    </div>
  );
}
