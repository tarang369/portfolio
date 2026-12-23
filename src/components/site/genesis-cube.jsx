"use client";

import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import { createAssembly, disposeAssembly } from "./cube-parts";

export default function GenesisCube({ progress, still }) {
  const assembly = useMemo(createAssembly, []);
  useEffect(() => () => disposeAssembly(assembly), [assembly]);

  useFrame(({ viewport, pointer, clock }) => {
    const { root, frame, panels, outlines, materials, drawing, scanner, scanLine, scanSurface,
      ink, guide, rotor, rings, heart, halo, left, right } = assembly;
    const { metal, shell, trim, dark, light, wire } = materials;
    const t = still ? 0 : clock.elapsedTime;
    const p = still ? 0 : progress.current;
    const ease = (start, end) => MathUtils.smoothstep(p, start, end);
    // The three text transitions center around progress 1, 2 and 3.
    const draft = ease(.15,.97) - ease(1.66,2.14);
    const open = ease(1.65,2.2) - ease(2.99,3.62);
    const inspect = ease(1.97,2.43) - ease(2.8,3.1);
    const delivered = ease(3.15,3.68);
    const flash = ease(3.48,3.63) - ease(3.63,3.88);
    const ignition = ease(3.58,3.78) - ease(3.78,4);
    const size = Math.min(viewport.width, viewport.height) / (5.24 + .93*draft + 2.46*open);
    root.scale.setScalar(size);
    root.position.y = Math.sin(t*.8)*size*.045;
    const tilt = still ? 0 : pointer.y*.06;
    const turn = still ? 0 : pointer.x*.08;
    frame.rotation.set(
      .225 + .19*draft + .035*Math.sin(t*.55) + tilt,
      -.32 - .16*draft + .07*Math.sin(t*.38) + turn,
      -.14 + .14*draft + .24*delivered, "YXZ"
    );
    root.rotation.y = .59*open + .64*delivered;
    root.rotation.x = -.12*open;

    // Retract the tools before each opposed pair of corners seats.
    panels.forEach((panel, index) => {
      const pair = Math.min(index, 7-index);
      const spread = ease(1.67+.04*pair,2.1+.04*pair) - ease(3.03+.075*pair,3.35+.075*pair);
      panel.position.copy(panel.scale).multiplyScalar(.055 + spread*.81);
      const pen = index & 2 ? .49 : 1.06;
      const outline = outlines[index];
      outline.visible = draft > .001;
      outline.geometry.setDrawRange(0, 2 * Math.ceil(15 * ease(pen, pen+.62)));
    });

    const opacity = 1 - .945*draft;
    for (const surface of [metal, shell, trim, dark, light]) {
      surface.opacity = opacity;
      surface.depthWrite = draft < .2;
    }
    wire.opacity = .92*draft;
    ink.opacity = draft;
    guide.opacity = .32*draft;
    drawing.visible = scanner.visible = draft > .001;
    scanner.position.y = 1.66 - 3.32 * ease(.55,1.86);
    scanLine.opacity = draft;
    scanSurface.material.opacity = draft*.22;
    light.color.setRGB(.04 + ignition*.72, .85 + ignition*.15, 1);
    shell.color.setRGB(.035 + ignition*.04, .055 + ignition*.24, .082 + ignition*.29);

    rotor.scale.setScalar(1 + .12*open);
    rings[0].rotation.set(.4,t*.47+p*1.65,.25);
    rings[1].rotation.set(t*.63-p*2,.6,.9);
    rings[2].rotation.set(.8,1.1,t*.75+p*2.35);
    heart.material.opacity = 1 - draft;
    heart.scale.setScalar(1 + .05*Math.sin(2*t) + .56*flash);
    halo.scale.setScalar(2.3 + .1*Math.sin(t*2) + 1.95*flash);
    halo.material.opacity = (.73 + .24*flash) * (1-draft);
    left.visible = right.visible = inspect > .001;
    // Counter-rotate into camera space to keep the tools and the center unobstructed.
    rotor.quaternion.copy(root.quaternion).invert();
    for (const tool of [left,right]) {
      const side = tool === left ? 1 : -1;
      const angle = side*Math.PI/2 - .1 + .18*ease(2.38,2.84);
      tool.quaternion.copy(rotor.quaternion);
      tool.rotateZ(angle);
      tool.position.set(0, (1-inspect)*2.7, .2).applyQuaternion(tool.quaternion);
    }
  });

  return <primitive object={assembly.root} />;
}
