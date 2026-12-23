import {
  AdditiveBlending, BoxGeometry, CylinderGeometry, EdgesGeometry, Group, IcosahedronGeometry,
  LatheGeometry, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshMatcapMaterial,
  RingGeometry, Sprite, SpriteMaterial, TorusGeometry, Vector2,
} from "three";
import { join, lines, studio, texture } from "./cube-parts";

const tau = Math.PI * 2;
const at = (r,a,z = 0) => [r*Math.cos(a),r*Math.sin(a),z];

function band(radius, profile, arc = tau, start = 0) {
  const vertices = profile.map(([dr,z]) => new Vector2(radius + dr,z));
  return new LatheGeometry(vertices, Math.ceil(128 * arc / tau), start, arc).rotateX(Math.PI/2);
}

function hoop(radius, { titanium, carbon, dark, glow, ink, fine }) {
  const rotor = new Group();
  const parts = new Group();
  const outline = new Group();
  const alloy = band(radius, [
    [-.13,-.1],[-.1,-.14],[.07,-.14],[.13,-.09],[.13,.09],[.07,.14],
    [-.1,.14],[-.13,.1],[-.13,-.1],
  ]);
  parts.add(new Mesh(alloy, titanium));
  const sections = [];
  const tracers = [];
  const dividers = [];
  const drawing = [];
  for (let j = 0; j < 12; j++) {
    const start = j*tau/12;
    sections.push(band(radius, [
      [.13,-.086],[.155,-.06],[.155,.06],[.13,.086],[.13,-.086],
    ],tau/12-.018,start));
    tracers.push(band(radius, [[.156,-.013],[.156,.013]],tau/12-.066,start+.026));
    dividers.push(new BoxGeometry(.17,.038,.018).translate(radius-.014,0,.144).rotateZ(start));
  }
  parts.add(new Mesh(join(sections),carbon),new Mesh(join(tracers),glow));
  for (let j = 0; j < 120; j++) {
    const a = j*tau/120;
    if (j%10) dividers.push(new BoxGeometry(j%5 ? .055 : .106,.015,.009)
      .translate(radius+.02,0,.142).rotateZ(a));
    for (const r of [radius-.13, radius+.13]) {
      drawing.push(at(r,a,.14),at(r,a+tau/120,.14));
    }
    if (j%5 === 0) drawing.push(at(radius-.1,a,.14),at(radius+.1,a,.14));
  }
  parts.add(new Mesh(join(dividers),dark));
  for (const z of [-.104,.104]) {
    const rib = new Mesh(new TorusGeometry(radius-.126,.023,6,112),glow);
    rib.position.z = z;
    parts.add(rib);
  }
  const studs = new Group();
  for (const side of [-1,1]) {
    const pin = new Group();
    for (const [r,h,pos,material] of [[.16,.38,0,carbon],[.136,.05,.21,titanium],[.084,.025,.24,dark],[.047,.02,.26,glow]]) {
      const bearing = new Mesh(new CylinderGeometry(r,r,h,32).rotateX(Math.PI/2),material);
      bearing.position.z = pos;
      pin.add(bearing);
    }
    pin.position.x = side * radius;
    studs.add(pin);
  }
  parts.add(studs);
  const sketch = lines(drawing,ink);
  const axis = lines([[-radius-.35,0,0],[radius+.35,0,0],[0,-radius-.35,0],[0,radius+.35,0]],fine);
  outline.add(axis,sketch);
  rotor.add(parts,outline);
  return { rotor, parts, outline, sketch, studs };
}

function compass({ink, fine}) {
  const guides = new Group();
  const points = [], grid = [];
  for (let i = 0; i < 160; i++) {
    const a = tau*i/160;
    points.push(at(2.31,a), at(i%10 ? 2.37 : 2.46,a));
    if (i%2 === 0) grid.push(at(2.24,a),at(2.24,a+tau/160));
  }
  for (let i = -5; i <= 5; i++) {
    grid.push([i*.4,-2.1,0],[i*.4,2.1,0],[-2.1,i*.4,0],[2.1,i*.4,0]);
  }
  for (const x of [-2,2]) {
    points.push([x,0,0],[x,2.34,0],[x,2.18,0],[x*.91,2.1,0],[x,2.18,0],[x*.91,2.26,0]);
  }
  points.push([-2,2.18,0],[2,2.18,0]);
  guides.add(lines(points,ink),lines(grid,fine));
  const sweep = lines([[0,0,0],[2.32,0,0]],ink);
  const fan = new Mesh(new RingGeometry(.04,2.31,36,1,-.57,.57),
    new MeshBasicMaterial({ color:"#3af5ff",transparent:true,blending:AdditiveBlending,depthWrite:false }));
  sweep.add(fan);
  guides.add(sweep);
  return { guides,sweep,fan };
}

function bearingAxis({carbon, titanium, glow, ink}) {
  const shaft = new Group();
  for (const sign of [-1,1]) {
    const sleeve = new Group();
    for (const [from,to,r,mat] of [[.65,2.7,.055,glow],[1.14,1.41,.16,titanium],
      [1.41,1.48,.17,glow],[1.48,1.6,.16,carbon],[2.44,2.63,.19,carbon],
      [2.63,2.76,.18,titanium],[2.76,2.95,.1,carbon]]) {
      const tube = new Mesh(new CylinderGeometry(r,r,to-from,24).rotateX(Math.PI/2),mat);
      tube.position.z = sign*(from+to)/2;
      sleeve.add(tube);
    }
    shaft.add(sleeve);
  }
  const tracks = [];
  for (let i = 0; i < 4; i++) {
    for (let z = -2; z < 2; z+=.17) tracks.push(at(1.56,i*tau/4,z),at(1.56,i*tau/4,z+.08));
  }
  shaft.add(lines(tracks,ink.clone()));
  return shaft;
}

export function createGyroscope() {
  const matcap = studio();
  const metal = color => new MeshMatcapMaterial({ matcap, color, transparent:true });
  const stroke = color => new LineBasicMaterial({color,transparent:true,depthWrite:false});
  const materials = {
    titanium:metal("#e8eff7"), carbon:metal("#4b5c6b"), dark:metal("#070f16"),
    glow:new MeshBasicMaterial({color:"#48f6ff",transparent:true,toneMapped:false}),
    ink:stroke("#72efff"), fine:stroke("#6e96ad"),
  };
  const root = new Group(), axis = new Group();
  const hoops = [2,1.54,1.08].map(radius => hoop(radius,materials));
  const shaft = bearingAxis(materials);
  axis.add(...hoops.map(h => h.rotor),shaft);
  const drawing = compass(materials);
  const crystal = new Mesh(new IcosahedronGeometry(.55,0),metal("#62fbff"));
  crystal.add(new LineSegments(new EdgesGeometry(crystal.geometry),stroke("#e6ffff")));
  const halo = new Sprite(new SpriteMaterial({
    map:texture(128,128,ctx => {
      const gradient = ctx.createRadialGradient(64,64,0,64,64,64);
      gradient.addColorStop(0,"#ffffff");
      gradient.addColorStop(.18,"#a3ffffdf");
      gradient.addColorStop(.52,"#00dfff50");
      gradient.addColorStop(1,"#00cfff00");
      ctx.fillStyle = gradient;
      ctx.fillRect(0,0,128,128);
    }), transparent:true,depthWrite:false,blending:AdditiveBlending,
  }));
  halo.position.z = .55;
  const waves = [0,1].map(i => new Mesh(new RingGeometry(i ? .992 : .969,1,120),
    new MeshBasicMaterial({color:"#5cf7ff",transparent:true,depthWrite:false,blending:AdditiveBlending})));
  root.add(axis,drawing.guides,crystal,halo,...waves);
  return { root, axis, hoops, shaft, ...drawing, materials, crystal, halo, waves };
}
