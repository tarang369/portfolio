"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { MathUtils } from "three";

const surfaces = [
  { color: "#333b40", edge: "#aabcc9", height: .21 },
  { color: "#12454e", edge: "#51eef5", height: .09 },
  { color: "#292e32", edge: "#d3e5f2", height: .13 },
];

function Layer({ index }) {
  const { color, edge, height } = surfaces[index];
  const pattern = index === 2
    ? [[-1.05, 0, .45, 2.38], [.28, -.8, 1.86, .75],
       [-.23, .44, .84, 1.45], [.77, .44, .85, 1.45]]
    : index === 1
      ? [[0, 0, 1.14, 1.14]]
      : Array.from({ length: 16 }, (_, i) => [(i % 4 - 1.5) * .64, (Math.floor(i / 4) - 1.5) * .64, .57, .57]);

  return (
    <group>
      <RoundedBox args={[3, height, 3]} radius={.055} smoothness={3}>
        <meshStandardMaterial color={color} metalness={.6} roughness={.3} />
      </RoundedBox>
      <RoundedBox args={[3.005, .022, 3.005]} position-y={height / 2 - .025} radius={.011}>
        <meshBasicMaterial color={edge} />
      </RoundedBox>
      <group position-y={height / 2}>
        {pattern.map(([x, z, w, d], i) => (
          <RoundedBox key={i} position={[x, .026, z]} args={[w, .055, d]} radius={.024}>
            <meshStandardMaterial color={index === 1 ? "#9df5fa" : "#667074"} metalness={.68} roughness={.28} />
          </RoundedBox>
        ))}
        {index === 1 && Array.from({ length: 4 }, (_, i) => (
          <group rotation-y={i * Math.PI / 2} key={i}>
            {Array.from({ length: 9 }, (_, j) => (
              <mesh position={[(j - 4) * .13, .008, .94]} key={j}>
                <boxGeometry args={[.02, .01, .72]} />
                <meshBasicMaterial color="#62eaf5" />
              </mesh>
            ))}
          </group>
        ))}
        {index === 2 && Array.from({ length: 14 }, (_, i) => (
          <mesh key={i} position={[-.5 + i * .12, .062, -.8]}>
            <boxGeometry args={[.065, .014, .31 + .16 * Math.sin(i * 1.44) + .075 * Math.cos(i)]} />
            <meshBasicMaterial color="#b5e7ff" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Assembly({ progress, still }) {
  const tilt = useRef();
  const stack = useRef();
  useFrame(({ pointer, clock, viewport }, dt) => {
    const time = still ? 0 : clock.elapsedTime;
    const scroll = still ? 0 : progress.current;
    const model = stack.current;
    const size = Math.min(viewport.width, viewport.height) / 5.3;
    tilt.current.scale.setScalar(size);
    tilt.current.rotation.x = MathUtils.damp(tilt.current.rotation.x, .57 + (still ? 0 : pointer.y * .11) + scroll * .22, 5, dt);
    model.rotation.y = MathUtils.damp(model.rotation.y, -.65 + Math.sin(time * .28) * .13 + (still ? 0 : pointer.x * .22) + scroll * .9, 5, dt);
    model.children.forEach((layer, i) => {
      layer.position.y = (i - 1) * (1.01 + scroll * 1.6 + .075 * Math.sin(time * 1.1));
    });
  });

  return (
    <group ref={tilt} rotation-x={.57}>
      <group ref={stack} rotation-y={-.65}>
        {surfaces.map((item, i) => <Layer key={item.color} index={i} />)}
      </group>
    </group>
  );
}

export default function HeroCanvas({ progress, onReady }) {
  const host = useRef(null);
  const [visible, setVisible] = useState(false);
  const [supported, setSupported] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(media.matches);
    update();
    media.addEventListener("change", update);
    const gl = document.createElement("canvas").getContext("webgl2");
    setSupported(Boolean(gl));
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(host.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="canvas" ref={host}>
      {supported && (
        <Canvas
          orthographic
          resize={{ offsetSize: true }}
          camera={{ position: [0, 0, 10], zoom: 100 }}
          dpr={[1, 1.5]}
          frameloop={visible && !still ? "always" : "demand"}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", () => onReady(false));
            gl.domElement.addEventListener("webglcontextrestored", () => onReady(true));
            onReady(true);
          }}
        >
          <ambientLight intensity={.95} />
          <directionalLight intensity={4} position={[-3, 4, 2]} />
          <directionalLight intensity={5} position={[4, 2, -4]} color="#edffff" />
          <pointLight intensity={28} position={[-2, 2, 2]} color="#c5f8ff" />
          <Assembly progress={progress} still={still} />
        </Canvas>
      )}
    </div>
  );
}
