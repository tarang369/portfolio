"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import GyroscopicCore from "./gyroscopic-core";
import GenesisCube from "./genesis-cube";

export default function HeroCanvas({ progress, onReady, cube }) {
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
        const observer = new IntersectionObserver(([entry]) =>
            setVisible(entry.isIntersecting),
        );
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
                        gl.domElement.addEventListener("webglcontextlost", () =>
                            onReady(false),
                        );
                        gl.domElement.addEventListener(
                            "webglcontextrestored",
                            () => onReady(true),
                        );
                        onReady(true);
                    }}
                >
                    {cube ? <GenesisCube progress={progress} still={still} />
                        : <GyroscopicCore progress={progress} still={still} />}
                </Canvas>
            )}
        </div>
    );
}
