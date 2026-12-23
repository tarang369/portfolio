"use client";

import { useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
import { disposeAssembly } from "./cube-parts";
import { createGyroscope } from "./gyro-parts";

const { lerp, smoothstep } = MathUtils;
const poses = [[.64,.34,-.45],[-.95,.6,.96],[.52,-1.02,-1.18]];

export default function GyroscopicCore({ progress, still }) {
  const assembly = useMemo(createGyroscope, []);
  useEffect(() => () => disposeAssembly(assembly), [assembly]);
  useFrame(({ viewport, pointer, clock }) => {
    const {root,axis,hoops,shaft,materials,guides,sweep,fan,crystal,halo,waves} = assembly;
    const {titanium,carbon,dark,glow,ink,fine} = materials;
    const p = still ? 0 : progress.current;
    const t = still ? 0 : clock.elapsedTime;
    const ease = (a,b) => smoothstep(p,a,b);
    const idle = Math.sin(t*.23);
    const drawing = ease(.12,.98) - ease(1.62,2.12);
    const exploded = ease(1.69,2.23) - ease(2.95,3.49);
    const launch = ease(3.34,3.59) - ease(3.6,3.94);
    const ready = ease(3.42,3.85);
    const size = Math.min(viewport.width,viewport.height) / (5.08 + .53*drawing + 2.35*exploded + .53*launch);
    root.scale.setScalar(size);
    root.position.y = Math.sin(.83*t) * .042*size;

    // Project the gimbals onto a drafting table, then expose the spindle diagonally.
    axis.rotation.set(.16 + .08*Math.sin(t*.5) + (still ? 0 : .1*pointer.y) - .18*drawing,
      .08*Math.sin(t*.31) + (still ? 0 : .13*pointer.x) + 1.05*exploded,
      -.22 + .21*drawing + .64*exploded + .34*ready,"ZXY");
    guides.visible = drawing > .001;
    sweep.rotation.z = Math.PI * (1.5 - 2.6*ease(.58,1.88));
    fan.material.opacity = .17*drawing;
    ink.opacity = .95*drawing;
    fine.opacity = .46*drawing;
    for (const mat of [titanium,carbon,dark,glow]) {
      mat.opacity = 1 - .97*drawing;
      mat.depthWrite = drawing < .2;
    }
    const shaftOpen = ease(1.95,2.37) - ease(2.84,3.15);
    shaft.visible = shaftOpen > .01;
    shaft.scale.z = shaftOpen;
    shaft.children[2].material.opacity = .46*shaftOpen;
    shaft.children[0].position.z = .48*(1-shaftOpen);
    shaft.children[1].position.z = -.48*(1-shaftOpen);

    hoops.forEach(({rotor,outline,sketch,studs},i) => {
      const [x,y,z] = poses[i];
      const sign = i === 1 ? -1 : 1;
      const seat = ease(2.89+i*.13,3.22+i*.13);
      const free = 1 - ease(.18,1);
      const spread = ease(1.65+i*.08,2.16+i*.06)*(1-seat);
      rotor.position.z = (i-1)*2.02*spread;
      const rotation = z + idle*sign*.9;
      const unwind = sign*ease(1.7,2.89)*1.9;
      rotor.rotation.set(
        (x + Math.sin(.56*t+i)*.31)*free + .1*drawing + (i-1)*.18*spread + x*.42*ready,
        (y + Math.cos(.48*t+i)*.35)*free + i*.065*drawing + y*.34*ready,
        lerp(lerp(rotation,z,ease(.05,1)) + unwind, 0, seat) + .22*Math.sin(.68*t)*ready,
      );
      outline.visible = drawing > .001;
      const traced = ease(.45+.29*i,1.12+.27*i);
      sketch.geometry.setDrawRange(0,2*Math.ceil(sketch.geometry.attributes.position.count*.5*traced));
      studs.children.forEach((pin,j) => { pin.position.z = (j ? 1 : -1)*.43*spread; });
    });
    crystal.rotation.set(.33*t+p,.67*t+3.6*ease(2.95,3.52),.23*t);
    crystal.scale.setScalar(1 - .42*drawing - .42*ease(3.09,3.4) + .68*ease(3.4,3.58));
    crystal.material.opacity = 1 - drawing;
    crystal.children[0].material.opacity = .6 + drawing*.36;
    halo.scale.setScalar(2.25 + .09*Math.sin(t*2) + 2.35*launch + ready*.55);
    halo.material.opacity = (1-drawing)*(.58 + .15*launch);
    glow.color.setRGB(.055 + launch*.84, .82 + launch*.18, 1);
    carbon.color.setRGB(.075, .11 + launch*.32, .15 + launch*.4);
    waves.forEach((wave,i) => {
      const advance = ease(3.42+i*.11,3.83+i*.11);
      wave.visible = advance > 0 && advance < 1;
      wave.position.z = .25;
      wave.scale.setScalar(.48 + advance*2.03);
      wave.material.opacity = Math.sin(Math.PI*advance) ** .42;
    });
  });
  return <primitive object={assembly.root} />;
}
