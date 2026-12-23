"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Color, MathUtils, Object3D } from "three";

const count = 80;

function Sculpture({ progress, still }) {
  const rings = useRef();
  const pose = useMemo(() => new Object3D(), []);
  useLayoutEffect(() => {
    const accent = new Color("#28e4ee");
    const silver = new Color("#b8c4cc");
    for (let i = 0; i < count; i++) {
      rings.current.setColorAt(i, i % 20 === 0 ? accent : silver);
    }
    rings.current.instanceColor.needsUpdate = true;
  }, []);

  useFrame(({ pointer, clock, viewport }, dt) => {
    const mesh = rings.current;
    const time = still ? 0 : clock.elapsedTime;
    const phase = still ? 0 : progress.current;
    const tilt = still ? 0 : pointer.y * .16;
    const turn = still ? 0 : pointer.x * .18;
    mesh.rotation.x = MathUtils.damp(mesh.rotation.x, -.5 + tilt + Math.sin(phase * 5) * .48, 5, dt);
    mesh.rotation.y = MathUtils.damp(mesh.rotation.y, .38 + turn - phase * .9, 5, dt);
    mesh.rotation.z = .24 + phase * 2 + time * .043;
    mesh.scale.setScalar(Math.min(viewport.width, viewport.height) / 5.35);

    // Rotate the oval cross-sections around a single, continuously twisting loop.
    for (let i = 0; i < count; i++) {
      const angle = i * Math.PI * 2 / count;
      const twist = angle * 1.5 + time * .19 + phase * 4;
      const radius = 1.48 + .1 * Math.cos(3 * angle + phase * 4);
      pose.position.set(radius * Math.cos(angle), radius * Math.sin(angle), .32 * Math.sin(2 * angle + phase * 5));
      pose.rotation.set(Math.PI / 2, 0, angle, "ZXY");
      pose.rotateZ(twist);
      pose.scale.set(.94, .4 + .14 * Math.sin(twist * 2), 1);
      pose.updateMatrix();
      mesh.setMatrixAt(i, pose.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={rings} args={[undefined, undefined, count]} frustumCulled={false} rotation={[-.5, .38, .24]}>
      <torusGeometry args={[1, .039, 7, 64]} />
      <meshStandardMaterial metalness={.58} roughness={.28} />
    </instancedMesh>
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
          <ambientLight intensity={.7} />
          <directionalLight intensity={3} position={[-4, -3, -1]} color="#27cdd9" />
          <directionalLight intensity={4} position={[-3, 4, 2]} />
          <directionalLight intensity={5} position={[4, 2, -4]} color="#edffff" />
          <pointLight intensity={28} position={[-2, 2, 2]} color="#c5f8ff" />
          <Sculpture progress={progress} still={still} />
        </Canvas>
      )}
    </div>
  );
}
