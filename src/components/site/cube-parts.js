import {
  AdditiveBlending, BoxGeometry, BufferGeometry, CanvasTexture, CylinderGeometry,
  ExtrudeGeometry, Group, IcosahedronGeometry, LineBasicMaterial,
  LineSegments, Mesh, MeshBasicMaterial, MeshMatcapMaterial, Shape, Sprite,
  SpriteMaterial, SRGBColorSpace, TorusGeometry, Vector3,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const cyan = "#49f7ff";

export function texture(width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"));
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  return map;
}

// Studio strips reflected by the bevels, without an external HDR or a bloom pass.
export function studio() {
  return texture(256, 256, ctx => {
    const light = ctx.createLinearGradient(50, 0, 206, 256);
    ["#2b3943", "#fcffff", "#8b9da9", "#3b4957", "#cad9df", "#536475",
      "#1a2028", "#627887", "#ecffff", "#294457", "#a6eff8"].forEach((color, i) => {
      light.addColorStop(i / 10, color);
    });
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 256, 256);
    const rim = ctx.createRadialGradient(128, 128, 88, 128, 128, 129);
    rim.addColorStop(0, "rgba(180,226,241,0)");
    rim.addColorStop(.92, "#d5edf5");
    rim.addColorStop(1, "white");
    ctx.fillStyle = rim;
    ctx.fillRect(0, 0, 256, 256);
  });
}

export function lines(points, material) {
  return new LineSegments(new BufferGeometry().setFromPoints(points.map(p => new Vector3(...p))), material);
}

function plate(points, z, depth, bevel) {
  const shape = new Shape();
  points.forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y));
  shape.closePath();
  return new ExtrudeGeometry(shape, {
    depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 1,
  }).translate(0, 0, z);
}

export function join(parts) {
  const flat = parts.map(part => part.index ? part.toNonIndexed() : part);
  const result = mergeGeometries(flat);
  for (const part of new Set([...parts, ...flat])) part.dispose();
  return result;
}

// Build one positive octant and reflect it through the three principal planes.
function corner({ metal, shell, trim, dark, light, wire }) {
  const part = new Group();
  const base = plate([[.07,1.36],[.07,.94],[.94,.07],[1.36,.07],[1.36,1.36]], 1.23, .15, .035);
  const armor = plate([[.11,1.33],[.11,1.01],[1.01,.11],[1.33,.11],[1.33,1.33]], 1.413, .045, .017);
  const inset = plate([[.21,1.27],[.21,1.09],[1.09,.21],[1.27,.21],[1.27,1.27]], 1.474, .012, .008);
  const bar = (x, y, z, length, width, angle = 0) =>
    new BoxGeometry(length, width, .012).rotateZ(angle).translate(x, y, z);
  const slots = join([
    bar(.62,.62,1.497,1.06,.038,-Math.PI/4),
    ...Array.from({ length: 6 }, (_, i) => bar(.74+i*.064,1.14,1.497,.145,.028,1.12)),
    ...[[.32,1.17],[1.17,.32],[1.17,1.17]].map(([x,y]) =>
      new CylinderGeometry(.033,.033,.012,8).rotateX(Math.PI/2).translate(x,y,1.498)),
  ]);
  const seams = join([
    bar(.569,.569,1.49,.95,.017,-Math.PI/4),
    bar(.058,1.17,1.418,.38,.032,Math.PI/2),
    bar(1.17,.058,1.418,.38,.032),
    bar(1.216,.67,1.497,.31,.028,Math.PI/2),
  ]);
  // Rotate the same face onto the top and side, batching matching finishes.
  for (const [geometry, material] of [[base, metal], [armor, shell], [inset, trim], [slots, dark], [seams, light]]) {
    const batch = join([geometry, geometry.clone().rotateX(-Math.PI/2).rotateY(-Math.PI/2),
      geometry.clone().rotateY(Math.PI/2).rotateX(Math.PI/2)]);
    part.add(new Mesh(batch, material));
  }
  const edge = [[.07,1.39,1.42],[.07,.94,1.42],[.94,.07,1.42],[1.39,.07,1.42],[1.39,1.39,1.42]];
  const contour = edge.flatMap((a,i) => [a, edge[(i+1)%edge.length]]);
  part.add(lines([...contour, ...contour.map(([x,y,z]) => [y,z,x]), ...contour.map(([x,y,z]) => [z,x,y])],wire));
  return part;
}

function drafting(ink, guide) {
  const drawing = new Group();
  const main = [], grid = [];
  for (const s of [-1,1]) {
    for (const t of [-1,1]) {
      const a = s*1.47, b = t*1.47;
      main.push([a,b,-1.65],[a,b,1.65], [a,-1.65,b],[a,1.65,b], [-1.65,a,b],[1.65,a,b]);
      main.push([a,1.55,b],[a,1.96,b], [1.55,a,b],[1.96,a,b]);
      for (const offset of [-.06,.06]) {
        main.push([a,1.88,1.47],[a-s*.13,1.88+offset,1.47],
          [1.88,a,1.47],[1.88+offset,a-s*.13,1.47]);
      }
    }
    for (let i = -5; i <= 5; i++) {
      const n = i*1.47/5;
      grid.push([-1.47,n,1.47*s],[1.47,n,1.47*s], [n,-1.47,1.47*s],[n,1.47,1.47*s]);
    }
    main.push([-1.47,1.88,s*1.47],[1.47,1.88,s*1.47], [1.88,-1.47,s*1.47],[1.88,1.47,s*1.47]);
  }
  for (let i = 0; i < 80; i++) {
    const angle = i * Math.PI / 40;
    const at = r => [Math.cos(angle)*r,Math.sin(angle)*r,1.52];
    main.push(at(.8), at(i % 5 ? .84 : .91));
  }
  drawing.add(lines(main, ink), lines(grid, guide));
  return drawing;
}

function probe({metal, dark, light, trim}) {
  const tool = new Group();
  // Nested collars, ceramic tip and a fine calibration beam. Local +Y points outward.
  const sleeve = (start, end, a, b, mat) => {
    const part = new Mesh(new CylinderGeometry(b, a, end-start, 16), mat);
    part.position.y = (start+end)/2;
    tool.add(part);
  };
  sleeve(1.04,1.74,.012,.012,light);
  sleeve(1.74,2.04,.026,.13,metal);
  sleeve(2.04,2.46,.135,.135,dark);
  sleeve(2.08,2.13,.14,.14,light);
  sleeve(2.24,2.49,.16,.25,metal);
  sleeve(2.49,2.86,.25,.25,trim);
  sleeve(2.64,2.68,.253,.253,light);
  sleeve(2.86,3.06,.25,.17,metal);
  return tool;
}

export function createAssembly() {
  const matcap = studio();
  const finish = color => new MeshMatcapMaterial({ matcap, color, transparent: true });
  const metal = finish("#e2edf4"), trim = finish("#828e9c"), shell = finish("#364352");
  const dark = new MeshBasicMaterial({color:"#050b12", transparent:true});
  const light = new MeshBasicMaterial({ color: cyan, transparent: true, toneMapped: false });
  const line = color => new LineBasicMaterial({ color, transparent:true, depthWrite:false });
  const wire = line("#81eaff"), ink = line("#6af6ff"), guide = line("#758eaa");
  const materials = { metal, trim, shell, dark, light, wire };
  const root = new Group();
  const frame = new Group();
  const master = corner(materials);
  const outlines = [];
  const panels = Array.from({length:8}, (_,i) => {
    const panel = i === 0 ? master : master.clone();
    panel.scale.set(i&1 ? 1 : -1, i&2 ? 1 : -1, i&4 ? 1 : -1);
    const outline = panel.children.find(child => child.isLineSegments);
    if (i) outline.geometry = outline.geometry.clone();
    outlines.push(outline);
    frame.add(panel);
    return panel;
  });
  const drawing = drafting(ink, guide);
  const scanner = new Group();
  const scanLine = line("#afffff");
  const corners = [[-1.6,0,-1.6],[1.6,0,-1.6],[1.6,0,1.6],[-1.6,0,1.6]];
  scanner.add(lines(corners.flatMap((point,i) => [point,corners[(i+1)%4]]),scanLine));
  const scanSurface = new Mesh(new BoxGeometry(3.2,.014,3.2), new MeshBasicMaterial({
    color:cyan, blending:AdditiveBlending, transparent:true, depthWrite:false,
  }));
  scanner.add(scanSurface);
  frame.add(drawing, scanner);
  const rotor = new Group();
  const rings = [1.07,.88,.68].map((radius, i) => {
    const ring = new Group();
    ring.add(new Mesh(new TorusGeometry(radius, .064, 10, 80), i === 1 ? trim : metal));
    ring.add(new Mesh(new TorusGeometry(radius-.073, .014, 6, 80), light));
    const pins = new Mesh(new CylinderGeometry(.105,.105,.17,16),shell);
    pins.position.y = radius;
    const twin = pins.clone();
    twin.position.y *= -1;
    ring.add(pins,twin);
    rotor.add(ring);
    return ring;
  });
  const heart = new Mesh(new IcosahedronGeometry(.34,1), new MeshBasicMaterial({color:"#dfffff", transparent:true}));
  const halo = new Sprite(new SpriteMaterial({
    map:texture(128,128,ctx => {
      const glow = ctx.createRadialGradient(64,64,0,64,64,64);
      glow.addColorStop(0,"#ffffff");
      glow.addColorStop(.28,"#28faffcc");
      glow.addColorStop(.6,"#00dfff38");
      glow.addColorStop(1,"#00aaff00");
      ctx.fillStyle = glow;
      ctx.fillRect(0,0,128,128);
    }), blending:AdditiveBlending, transparent:true, depthWrite:false,
  }));
  halo.position.z = .38;
  rotor.add(heart,halo);
  const left = probe(materials);
  const right = left.clone();
  root.add(frame,rotor,left,right);

  return { root, frame, panels, outlines, materials, drawing, scanner, scanLine, scanSurface,
    ink, guide, rotor, rings, heart, halo, left, right };
}

export function disposeAssembly({root}) {
  const resources = new Set();
  root.traverse(({ geometry, material }) => {
    if (geometry) resources.add(geometry);
    if (material) {
      resources.add(material);
      if (material.matcap) resources.add(material.matcap);
      if (material.map) resources.add(material.map);
    }
  });
  resources.forEach(resource => resource.dispose());
}
