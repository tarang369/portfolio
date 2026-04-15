"use client";

import { useMemo, useRef } from "react";

import { Float, PerspectiveCamera } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";

function OrbitalCluster() {
  const clusterRef = useRef(null);
  const coreRef = useRef(null);
  const shellRef = useRef(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => {
        const angle = (index / 16) * Math.PI * 2;
        const radius = 1.9 + (index % 3) * 0.24;

        return {
          position: [
            Math.cos(angle) * radius,
            Math.sin(angle * 1.35) * 1.1,
            Math.sin(angle) * 1.3,
          ],
          scale: 0.045 + (index % 4) * 0.018,
        };
      }),
    []
  );

  useFrame((state, delta) => {
    if (!clusterRef.current || !coreRef.current || !shellRef.current) {
      return;
    }

    clusterRef.current.rotation.y += delta * 0.18;
    clusterRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.24) * 0.12;
    coreRef.current.rotation.x += delta * 0.2;
    coreRef.current.rotation.y -= delta * 0.28;
    shellRef.current.rotation.z += delta * 0.12;
  });

  return (
    <group ref={clusterRef}>
      <Float floatIntensity={0.8} rotationIntensity={0.5} speed={1.4}>
        <mesh ref={shellRef}>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color="#8ed6ff"
            emissive="#16344b"
            emissiveIntensity={1}
            metalness={0.35}
            roughness={0.18}
            transparent
            opacity={0.18}
            wireframe
          />
        </mesh>
      </Float>

      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.95, 3]} />
        <meshPhysicalMaterial
          clearcoat={1}
          clearcoatRoughness={0.1}
          color="#87dbff"
          emissive="#102131"
          emissiveIntensity={0.65}
          metalness={0.3}
          roughness={0.24}
          transparent
          opacity={0.88}
        />
      </mesh>

      <mesh rotation={[1.1, 0.24, 0.18]}>
        <torusGeometry args={[1.9, 0.04, 22, 120]} />
        <meshStandardMaterial color="#f7d9a6" emissive="#5d4122" emissiveIntensity={0.55} />
      </mesh>

      <mesh rotation={[0.4, 1.12, 0.8]}>
        <torusGeometry args={[2.2, 0.025, 18, 120]} />
        <meshStandardMaterial color="#7acfff" emissive="#163f61" emissiveIntensity={0.85} />
      </mesh>

      {particles.map((particle, index) => (
        <mesh key={index} position={particle.position} scale={particle.scale}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            color={index % 5 === 0 ? "#ffd4a8" : "#b8f2ff"}
            emissive={index % 5 === 0 ? "#5c311c" : "#17384f"}
            emissiveIntensity={0.95}
            metalness={0.25}
            roughness={0.22}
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
        <PerspectiveCamera makeDefault fov={30} position={[0, 0.2, 6.2]} />
        <color attach="background" args={["#000000"]} />
        <ambientLight intensity={0.85} />
        <pointLight color="#7bd7ff" intensity={12} position={[4, 3, 4]} />
        <pointLight color="#ffcc8e" intensity={8} position={[-4, -2, 3]} />
        <spotLight angle={0.45} color="#84ddff" intensity={22} penumbra={1} position={[0, 6, 7]} />
        <OrbitalCluster />
      </Canvas>
    </div>
  );
}
