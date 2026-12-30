import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, LineSegments, BoxGeometry, PlaneGeometry, ExtrudeGeometry, Shape,
  BufferGeometry, Float32BufferAttribute, MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, Color, Vector2, Vector3, Vector4, Matrix4, Quaternion,
  DirectionalLight, HemisphereLight, PointLight, SpotLight, TextureLoader, Fog, SRGBColorSpace, NoColorSpace, RepeatWrapping, DoubleSide, PCFShadowMap
} from 'three';
import { ROOMS, EXTRA } from './rooms.js';

const tour = document.getElementById('tour');
const canvas = document.getElementById('tourGl');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const V = '2';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = t => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;

function start() {
  const small = Math.min(innerWidth, innerHeight) < 620;
  let gl;
  try { gl = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch (e) { return false; }
  gl.setClearColor(0x15171c);
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap;
  gl.shadowMap.autoUpdate = false;
  const scene = new Scene();
  const cam = new PerspectiveCamera(40, 1, 0.05, 160);

  const INK = new Color(0x15171c), PLASTER = new Color(0xefe8dc), GOLD = new Color(0xdfa33a);
  const shared = { uMouse: { value: new Vector2(-9999, -9999) }, uLens: { value: 0 }, uPlan: { value: 0 } };

  /* ───── الشعار: بناء حقيقي مضاء من الباب ───── */
  const LZ = 80; // الشعار في مكان بعيد عن البيت
  const logo = new Group(); logo.position.set(0, 0, LZ); scene.add(logo);
  const S = 0.0082, cx = 450, by = 533.814;
  const pts = [[639.473, 142.825], [420.265, 280.844], [639.473, 280.844], [639.473, 533.814], [260.527, 533.814], [260.527, 489.113], [594.772, 489.113], [594.772, 325.546], [265.371, 325.546], [639.473, 90]];
  const sh = new Shape(pts.map(([x, y]) => new Vector2((x - cx) * S, (by - y) * S)));
  const DEPTH = 1.5;
  const logoMat = new MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.62, metalness: 0.02 });
  const lm = new Mesh(new ExtrudeGeometry(sh, { depth: DEPTH, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }), logoMat);
  lm.position.z = -DEPTH; lm.castShadow = lm.receiveShadow = true; logo.add(lm);
  const DOOR = { x: (379.392 + 54.861 / 2 - cx) * S, y0: (by - 489.113) * S, w: 54.861 * S, h: 117.849 * S };
  const doorMat = new MeshBasicMaterial({ color: 0xdfa33a });
  const door = new Mesh(new BoxGeometry(DOOR.w, DOOR.h, DEPTH * 0.96), doorMat);
  door.position.set(DOOR.x, DOOR.y0 + DOOR.h / 2, -DEPTH / 2); logo.add(door);
  const ground = new Mesh(new PlaneGeometry(90, 90), new MeshStandardMaterial({ color: 0x23262d, roughness: 0.55, metalness: 0.15 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; logo.add(ground);
  const doorLight = new PointLight(0xffb545, 3.4, 11, 1.7); doorLight.position.set(DOOR.x, 0.75, 0.75); logo.add(doorLight);
  const inLight = new PointLight(0xffb040, 1.5, 5, 1.8); inLight.position.set(DOOR.x + 0.75, 0.95, -0.5); logo.add(inLight);
  const key = new SpotLight(0xfff1dc, 95, 40, 0.5, 0.8, 1.7); key.position.set(-6.5, 8.5, 9); key.target.position.set(0, 1.4, 0);
  key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; logo.add(key, key.target);
  const rim = new SpotLight(0x8fa6d8, 22, 40, 0.7, 1, 1.7); rim.position.set(7, 5, -7); rim.target.position.set(0, 1.5, 0); logo.add(rim, rim.target);
  const hemi = new HemisphereLight(0xfff4e2, 0x4a4038, 0.55); scene.add(hemi);
  scene.fog = new Fog(0x15171c, 16, 46);

  /* ───── البيت ───── */
  const house = new Group(); scene.add(house);
  const sun = new DirectionalLight(0xfff0d8, 2.3); sun.position.set(-9, 15, 7); sun.target.position.set(0, 0, 0.5);
  sun.castShadow = true; sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03;
  house.add(sun, sun.target);

  const blank = new TextureLoader().load('data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7');
  const PHOTO_GLSL = `
    uniform sampler2D tPhoto; uniform mat4 uTo; uniform vec4 uK; uniform float uR; uniform vec2 uMouse; uniform float uLens; uniform vec4 uFix; uniform float uFixD;
    varying vec3 vW;
    vec2 reveal(out vec2 uv) {
      vec3 q = (uTo * vec4(vW, 1.)).xyz; float d = -q.z;
      uv = vec2(uK.z + uK.x * q.x / d, uK.w + uK.y * q.y / d);
      if (d > uFixD && uv.x > uFix.x && uv.x < uFix.y && uv.y > uFix.z && uv.y < uFix.w) uv.x = 2. * uFix.x - uv.x;
      float r = length(q);
      float m = smoothstep(uR, uR - .5, r) * step(.02, d);
      float edge = smoothstep(.55, 0., abs(r - uR + .22)) * step(.05, uR) * step(uR, 13.);
      float l = distance(gl_FragCoord.xy, uMouse);
      float lens = smoothstep(uLens, uLens - 2., l) * step(1., uLens);
      float ring = smoothstep(2.6, 0., abs(l - uLens)) * step(1., uLens) * m;
      return vec2(m * (1. - lens), max(edge, ring));
    }`;
  const mkUniforms = () => ({ tPhoto: { value: blank }, uTo: { value: new Matrix4() }, uK: { value: new Vector4(1, 1, .5, .5) }, uR: { value: 0 }, uFix: { value: new Vector4() }, uFixD: { value: 1e3 }, ...shared });
  const faceMat = (u, extra = {}) => {
    const m = new MeshStandardMaterial({ color: INK.clone(), roughness: 0.85, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...extra });
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + PHOTO_GLSL)
        .replace('#include <dithering_fragment>', `#include <dithering_fragment>
          vec2 pUv; vec2 rv = reveal(pUv);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, texture2D(tPhoto, clamp(pUv, .002, .998), -.6).rgb, rv.x);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.98, .74, .33), rv.y * .8);`);
    };
    m.customProgramCacheKey = () => 'kd-photo';
    return m;
  };
  const lineMat = u => new ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { ...u, uC: { value: new Color(0xf1dfba) }, uA: { value: 1 } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: PHOTO_GLSL + `
      uniform vec3 uC; uniform float uA; uniform float uPlan;
      void main(){ vec2 uv; vec2 rv = reveal(uv);
        float r = length(vW.xz * vec2(1., .72) - vec2(0., .4)); float drawn = smoothstep(uPlan, uPlan - .5, r);
        float tip = smoothstep(.7, 0., abs(r - uPlan + .35)) * step(uPlan, 9.5);
        gl_FragColor = vec4(mix(uC, vec3(1., .72, .27), tip), uA * drawn * (1. - rv.x)); }`
  });

  // خطوط الصندوق مع تقسيمات (أدراج، وسائد، أبواب خزائن)
  const boxLines = ([x0, x1, z0, z1, y0, y1, div = {}], out) => {
    const L = (...a) => out.push(...a);
    for (const y of [y0, y1]) { L(x0, y, z0, x1, y, z0, x1, y, z0, x1, y, z1, x1, y, z1, x0, y, z1, x0, y, z1, x0, y, z0); }
    for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) L(x, y0, z, x, y1, z);
    for (let i = 1; i < (div.x || 0); i++) { const x = mix(x0, x1, i / div.x); L(x, y0, z0, x, y1, z0, x, y0, z1, x, y1, z1, x, y1, z0, x, y1, z1); }
    for (let i = 1; i < (div.d || 0); i++) { const z = mix(z0, z1, i / div.d); L(x0, y0, z, x0, y1, z, x1, y0, z, x1, y1, z, x0, y1, z, x1, y1, z); }
    for (let i = 1; i < (div.y || 0); i++) { const y = mix(y0, y1, i / div.y); L(x0, y, z0, x1, y, z0, x1, y, z0, x1, y, z1, x1, y, z1, x0, y, z1, x0, y, z1, x0, y, z0); }
  };
  const lines = (arr, mat) => { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(arr, 3)); const l = new LineSegments(g, mat); l.frustumCulled = false; l.renderOrder = 2; return l; };
  const T = 0.16; // سماكة الجدار
  const allFaces = [], wallMats = [], lineMats = [], rise = [];
  const addBox = (grp, b, mat) => {
    const [x0, x1, z0, z1, y0, y1] = b;
    const m = new Mesh(new BoxGeometry(Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0)), mat);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.castShadow = m.receiveShadow = true; grp.add(m); return m;
  };

  const rooms = {};
  // نسخة 2K تظهر بسرعة، وبعدها 4K للشاشات الكبيرة (واحدة واحدة حتى لا يتقطع المشهد)
  const big = !small && gl.capabilities.maxTextureSize >= 8192 && !(navigator.connection && navigator.connection.saveData);
  const getPhoto = (name, size) => new Promise((ok, no) => new TextureLoader().load(`assets/tour/${name}-${size}.jpg?v=${V}`, t => (t.image.decode ? t.image.decode().catch(() => {}) : Promise.resolve()).then(() => ok(t)), undefined, no));
  const setPhoto = (t, u) => { t.colorSpace = NoColorSpace; t.anisotropy = gl.capabilities.getMaxAnisotropy(); gl.initTexture(t); const o = u.tPhoto.value; u.tPhoto.value = t; if (o !== blank) o.dispose(); dirty = true; };
  const first2k = [], hiRes = [];
  const loadPhoto = (name, u) => { first2k.push(getPhoto(name, '2k').then(t => setPhoto(t, u), () => {})); hiRes.push([name, u]); };
  Object.entries(ROOMS).forEach(([id, r], ri) => {
    const u = mkUniforms(), K = r.K, s = r.dir;
    const wx = x => r.at[0] + s * x, wz = d => r.at[1] - s * d;
    u.uTo.value.makeRotationY(s > 0 ? 0 : Math.PI).setPosition(r.at[0], r.h, r.at[1]).invert();
    u.uK.value.set(K.f / K.W, K.f / K.H, K.u / K.W, 1 - K.v / K.H);
    if (r.fix) { const [a, b, c, e, f] = r.fix; u.uFix.value.set(a / K.W, b / K.W, 1 - e / K.H, 1 - c / K.H); u.uFixD.value = f; }
    const g = new Group(); house.add(g);
    const fm = faceMat(u), wm = faceMat(u), fl = faceMat(u), lmt = lineMat(u);
    allFaces.push(fm); wallMats.push(wm); lineMats.push(lmt);
    const conv = b => { const xs = [wx(b[0]), wx(b[1])].sort((a, c) => a - c), zs = [wz(b[2]), wz(b[3])].sort((a, c) => a - c); return [xs[0], xs[1], zs[0], zs[1], b[4], b[5], b[6]]; };
    const seglist = [];
    r.boxes.forEach(b => { const c = conv(b); addBox(g, c, fm); boxLines(c, seglist); });
    (r.legs || []).forEach(([x, d]) => [[-.13, -.13], [.13, -.13], [.13, .13], [-.13, .13]].forEach(([a, c]) => addBox(g, conv([x + a - .012, x + a + .012, d + c - .012, d + c + .012, 0, 0.6]), fm)));
    // أرض الغرفة، السقف، الجدران
    const [x0, x1, d0, d1] = r.room;
    const flo = addBox(g, conv([x0, x1, d0, d1, -0.04, 0]), fl); flo.castShadow = false;
    const cm = faceMat(u, { transparent: true, opacity: 0, side: DoubleSide });
    const ceil = addBox(g, conv([x0 - .5, x1 + .5, d0, d1, r.H, r.H + 0.03]), cm); ceil.castShadow = false; ceil.visible = false;
    [[x0 - T, x0, d0, d1 + T], [x1, x1 + T, d0, d1 + T], [x0, x1, d1, d1 + T]].forEach(b => { const c = conv([...b, 0, r.H]); addBox(g, c, wm); boxLines(c, seglist); });
    // سجاد وأجهزة، شبابيك، أبواب: خطوط مسطحة تظهر في المخطط
    const y = 0.012, P = (x, d, h = y) => [wx(x), h, wz(d)], add = (...p) => p.forEach(a => seglist.push(...a));
    (r.flat || []).forEach(([a, b, c, d]) => { const h = b - a < 0.7 && id === 'kitchen' ? 0.89 : y; add(P(a, c, h), P(b, c, h), P(b, c, h), P(b, d, h), P(b, d, h), P(a, d, h), P(a, d, h), P(a, c, h)); });
    const top = r.H + 0.01;
    (r.windows || []).forEach(([w, a, b]) => { for (const k of [0.3, 0.7]) { if (w === 'b') add(P(a, d1 + T * k, top), P(b, d1 + T * k, top)); else add(P(x0 - T * k, a, top), P(x0 - T * k, b, top)); } if (w === 'b') add(P(a, d1, top), P(a, d1 + T, top), P(b, d1, top), P(b, d1 + T, top)); });
    (r.doors || []).forEach(([w, a, b]) => {
      const R = b - a; let prev;
      for (let i = 0; i <= 14; i++) { const t = i / 14 * Math.PI / 2; const q = w === 'b' ? P(a + R * Math.cos(t), d1 - R * Math.sin(t)) : P(x1 - R * Math.sin(t), a + R * Math.cos(t)); if (prev) add(prev, q); prev = q; }
      if (w === 'b') add(P(a, d1), P(a, d1 - R)); else add(P(x1, a), P(x1 - R, a));
    });
    const face = (w, a, b, y0, y1, nx, ny) => {
      const F = (t, yy) => w === 'b' ? P(t, d1 - .01, yy) : w === 'l' ? P(x0 + .01, t, yy) : P(x1 - .01, t, yy);
      for (const o of [0, .05]) add(F(a + o, y0 + o), F(b - o, y0 + o), F(b - o, y0 + o), F(b - o, y1 - o), F(b - o, y1 - o), F(a + o, y1 - o), F(a + o, y1 - o), F(a + o, y0 + o));
      for (let i = 1; i < nx; i++) add(F(mix(a, b, i / nx), y0), F(mix(a, b, i / nx), y1));
      for (let i = 1; i < ny; i++) add(F(a, mix(y0, y1, i / ny)), F(b, mix(y0, y1, i / ny)));
    };
    (r.windows || []).forEach(([w, a, b]) => w === 'b' ? face(w, a, b, .95, 2.35, 3, 2) : face(w, a, b, .05, 2.6, 4, 1));
    (r.doors || []).forEach(([w, a, b]) => { face(w, a, b, 0, 2.1, 1, 1); });
    const l = lines(seglist, lmt); g.add(l);
    g.scale.y = 0.002; rise.push({ g, i: ri });
    const fw = new Vector3(0, 0, -s);
    rooms[id] = { r, u, g, ceil, cm, fl, pos: new Vector3(r.at[0], r.h, r.at[1]), fw, wx, wz, label: P((x0 + x1) / 2, Math.max(d1 * .45, 1.6), 0.1) };
    loadPhoto(r.photo, u);
  });

  { // الغرف المكمّلة
    const u = mkUniforms(), g = new Group(), fm = faceMat(u), wm = faceMat(u), lmt = lineMat(u), sl = [];
    allFaces.push(fm); wallMats.push(wm); lineMats.push(lmt); house.add(g);
    EXTRA.boxes.forEach(b => { addBox(g, b, fm); boxLines(b, sl); });
    EXTRA.walls.forEach(([a, b, c, d]) => { const w = a === c ? [a, a + T, b, d + T, 0, 2.85] : [a, c + T, b, b + T, 0, 2.85]; addBox(g, w, wm); boxLines(w, sl); });
    EXTRA.windows.forEach(([a, b, c, d]) => [0.3, 0.7].forEach(k => sl.push(a, 2.86, b + T * k, c, 2.86, d + T * k)));
    g.add(lines(sl, lmt)); g.scale.y = 0.002; rise.push({ g, i: 2 });
  }
  if (big) Promise.all(first2k).then(async () => { for (const [n, u] of hiRes) { try { setPhoto(await getPhoto(n, '4k'), u); } catch (e) {} await new Promise(d => setTimeout(d, 150)); } tour.dataset.photos = '4k'; });
  // قاعدة المجسّم + شبكة المخطط
  const base = new Mesh(new BoxGeometry(12.6, 0.3, 18), new MeshStandardMaterial({ color: 0x1b1e24, roughness: 0.9 })); base.position.set(-0.05, -0.2, 0.45); base.receiveShadow = true; house.add(base);
  const grid = []; for (let i = -30; i <= 30; i++) grid.push(i, 0, -30, i, 0, 30, -30, 0, i, 30, 0, i);
  const gridMat = new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uA: { value: .1 } }, vertexShader: 'varying vec2 p; void main(){ p = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 p; uniform float uA; void main(){ gl_FragColor = vec4(.96, .9, .78, uA * smoothstep(17., 5., length(p))); }' });
  const gridL = lines(grid, gridMat); gridL.position.y = -0.045; gridL.renderOrder = 1; house.add(gridL);

  /* ───── شاشة التلفزيون: أعمالنا الجرافيكية تتحرك عليها ───── */
  const tv = rooms.tv, sc = tv.r.screen;
  const scrMat = new MeshBasicMaterial({ color: 0x000000, transparent: true, toneMapped: false });
  const scr = new Mesh(new PlaneGeometry(sc[1] - sc[0], sc[4] - sc[3]), scrMat);
  scr.position.set(tv.wx((sc[0] + sc[1]) / 2), (sc[3] + sc[4]) / 2, tv.wz(sc[2] - 0.004)); scr.rotation.y = Math.PI; tv.g.add(scr);
  scr.visible = false; let strip = null;
  new TextureLoader().load(`assets/tour/${big && gl.capabilities.maxTextureSize >= 16384 ? 'screen-hd' : 'screen'}.jpg?v=${V}`, t => { t.colorSpace = SRGBColorSpace; t.wrapS = RepeatWrapping; t.anisotropy = 8; const vis = (sc[1] - sc[0]) / (sc[4] - sc[3]) / (t.image.width / t.image.height); t.repeat.set(vis, 1); strip = t; scrMat.map = t; scrMat.color.set(0xffffff); scrMat.needsUpdate = true; dirty = true; });

  /* ───── مسار الكاميرا ───── */
  const Q = (pos, target, up = [0, 1, 0]) => { const m = new Matrix4().lookAt(pos, target, new Vector3(...up)); return new Quaternion().setFromRotationMatrix(m); };
  let keys = [], aspect = 1;
  const tmpA = new Vector3();
  const build = () => {
    const portrait = aspect < 1, sd = document.documentElement.dir === 'ltr' ? -1 : 1;
    const v3 = (...a) => new Vector3(...a);
    const K = (p, pos, q, fov, o = {}) => ({ p, pos, q, fov, ...o });
    const vf = (tH, tV) => { const tv_ = Math.min(tV, tH / aspect); return 2 * Math.atan(tv_) * 180 / Math.PI; };
    keys = [];
    // الشعار
    const lf = 32, fit = portrait ? 5.0 / aspect * .78 : 9.6;
    const l0 = v3(portrait ? -1.6 : sd > 0 ? -.6 : -1.6, 1.75, LZ + Math.max(portrait ? 9.6 : 8.5, fit * (portrait ? 1.9 : 0))), tgt = v3(portrait ? 0 : 1.9 * sd, portrait ? .95 : 1.55, LZ - .5);
    keys.push(K(0, l0, Q(l0, tgt), lf));
    const l1 = v3(DOOR.x - .35, .95, LZ + 3.6), dt = v3(DOOR.x, DOOR.y0 + DOOR.h * .5, LZ);
    keys.push(K(.07, l1, Q(l1, dt), 34));
    const l2 = v3(DOOR.x, DOOR.y0 + DOOR.h * .5, LZ + .06); keys.push(K(.105, l2, Q(l2, v3(l2.x, l2.y, LZ - 5)), 40, { cut: true }));
    // المخطط من فوق
    const c = v3(-.05, 0, .4), side = portrait ? [0, 0, -1] : [-1, 0, 0];
    const need = f => { const tv_ = Math.tan(f * Math.PI / 360); return portrait ? Math.max(18.5 / 2 / tv_ * 1.12, 11.6 / 2 / (tv_ * aspect)) : Math.max(12.4 / 2 / tv_, 24 / 2 / (tv_ * aspect)); };
    const f0 = 30, h0 = need(f0), sh = portrait ? v3(0, 0, 2.2) : v3(0, 0, -sd * h0 * Math.tan(f0 * Math.PI / 360) * aspect * .2);
    const t0 = c.clone().add(sh).setY(h0);
    keys.push(K(.1051, t0.clone().setY(h0 * .94), Q(t0, t0.clone().setY(0), side), f0));
    keys.push(K(.2, t0, Q(t0, t0.clone().setY(0), side), f0));
    // مجسّم مائل
    const isoD = portrait ? 25 / aspect : 27; const it = v3(-.05, 0, .4);
    const i0 = v3(-.42, .7, .62).normalize().multiplyScalar(isoD).add(it); const iso = (p, o) => { const q = Q(o, it), s = v3(portrait ? 0 : sd * isoD * .185, portrait ? -isoD * .13 : 0, 0).applyQuaternion(q); keys.push(K(p, o.clone().add(s), q, 34)); }; iso(.3, i0);
    const i1 = v3(-.2, .62, .75).normalize().multiplyScalar(isoD * .93).add(it); iso(.34, i1);
    // الغرف
    const room = (id, a, b, push = null) => {
      const R = rooms[id], f = vf(R.r.tan[0], R.r.tan[1]), q = Q(v3(0, 0, 0), R.fw), p0 = R.pos.clone().addScaledVector(R.fw, R.r.look[0]);
      keys.push(K(a, p0, q, f, { room: id }));
      const p1 = R.pos.clone().addScaledVector(R.fw, R.r.look[1]); keys.push(K(b, p1, q, f, { room: id, lin: true }));
    };
    const over = (p, x, y, z, tx, ty, tz) => { const o = v3(x, y, z); keys.push(K(p, o, Q(o, v3(tx, ty, tz)), portrait ? 52 : 44)); };
    room('majlis', .4, .49);
    over(.53, .3, 6.6, 7.4, .4, 0, -1.6);
    room('kitchen', .57, .65);
    over(.695, -.2, 8.6, -4.6, -1.4, 0, 3.2);
    room('bedroom', .74, .81);
    over(.845, 1.2, 6.2, -3.2, 1.4, 0, 3.2);
    room('tv', .885, .925);
    const R = tv, sx = tv.wx((sc[0] + sc[1]) / 2), sy = (sc[3] + sc[4]) / 2, ff = vf(R.r.tan[0], R.r.tan[1]);
    const th = Math.tan(ff * Math.PI / 360), dist = Math.min((sc[4] - sc[3]) / 2 / th, (sc[1] - sc[0]) / 2 / (th * aspect)) * .9;
    const e = v3(sx, sy, tv.wz(sc[2] - dist)); keys.push(K(.985, e, Q(v3(0, 0, 0), R.fw), ff, { room: 'tv' }));
    keys.push(K(1, e, Q(v3(0, 0, 0), R.fw), ff, { room: 'tv' }));
  };

  /* ───── النصوص والعناوين ───── */
  const caps = [...tour.querySelectorAll('.t-cap')].map(el => ({ el, a: +el.dataset.a, b: +el.dataset.b }));
  const navs = [...tour.querySelectorAll('.t-nav button')];
  const flash = tour.querySelector('.t-flash'), labels = [...tour.querySelectorAll('.t-lab')];
  const stage = tour.querySelector('.t-stage');
  const REV = { majlis: [.378, .415, .492, .515], kitchen: [.554, .585, .652, .68], bedroom: [.722, .756, .812, .834], tv: [.87, .9, 2, 3] };

  let cur = -1, target = 0, dirty = true, visible = true, forced = null, shadowAt = -1;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, px: -9999, py: -9999, lens: 0, on: false };
  const progress = () => { const r = tour.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };
  const qa = new Quaternion(), qb = new Quaternion(), eul = new Vector3();

  const apply = p => {
    const inLogo = p < .105;
    logo.visible = inLogo; house.visible = !inLogo;
    let i = 0; while (i < keys.length - 2 && p > keys[i + 1].p) i++;
    const A = keys[i], B = keys[i + 1]; let t = clamp((p - A.p) / Math.max(1e-6, B.p - A.p)); if (!B.lin) t = ease(t);
    cam.position.lerpVectors(A.pos, B.pos, t); cam.quaternion.slerpQuaternions(A.q, B.q, t); cam.fov = mix(A.fov, B.fov, t);
    // حركة الماوس: إزاحة حقيقية داخل الفراغ
    const inR = A.room && B.room; const amt = inR ? .13 * (p > .925 ? 1 - seg(p, .925, .97) : 1) : inLogo ? .9 * (1 - seg(p, .05, .1)) : p < .2 ? .25 : .5;
    eul.set(mouse.x * amt, -mouse.y * amt * .55, 0).applyQuaternion(cam.quaternion); cam.position.add(eul);
    const yaw = inR ? -mouse.x * amt * .22 : inLogo ? mouse.x * amt * .1 : 0; if (yaw) cam.quaternion.multiply(qa.setFromAxisAngle(tmpA.set(0, 1, 0), yaw));
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    scene.fog.near = inLogo ? 16 : 90; scene.fog.far = inLogo ? 46 : 220;

    // رسم المخطط ثم رفع الجدران
    shared.uPlan.value = seg(p, .112, .185) * 10.5 + (p > .185 ? 2 : 0);
    const up = seg(p, .205, .3); let rising = false;
    rise.forEach(({ g, i }) => { const k = ease(clamp(up * 1.6 - i * .17)); g.scale.y = mix(.002, 1, k); if (k > 0 && k < 1) rising = true; });
    const c = ease(seg(p, .2, .27)), wc = mix(.0, 1, c);
    allFaces.forEach(m => m.color.lerpColors(INK, PLASTER, wc * .92));
    wallMats.forEach(m => { m.color.lerpColors(GOLD, PLASTER, wc); m.emissive.copy(GOLD).multiplyScalar(.55 * (1 - wc) * seg(p, .14, .19)); if (p < .14) m.color.copy(INK); else if (p < .19) m.color.lerpColors(INK, GOLD, seg(p, .14, .19)); });
    Object.values(rooms).forEach(R => R.fl.color.lerpColors(INK, PLASTER, wc * .8));
    lineMats.forEach(m => { m.uniforms.uC.value.lerpColors(tmpC1, tmpC2, wc); m.uniforms.uA.value = mix(1, .5, wc); });
    gridMat.uniforms.uA.value = .13 * seg(p, .106, .13) * (1 - .55 * wc);
    sun.intensity = mix(.6, 3.3, c); hemi.intensity = inLogo ? .4 : mix(.55, 1.25, c);

    // كشف الصورة الحقيقية
    let live = null;
    Object.entries(rooms).forEach(([id, R]) => {
      const [a, b, x, y] = REV[id]; const k = ease(seg(p, a, b)) * (1 - ease(seg(p, x, y)));
      R.u.uR.value = k <= 0 ? 0 : k >= 1 ? 40 : k * 11;
      const cv = clamp((p < b ? seg(p, a + (b - a) * .35, b) : 1 - seg(p, x, x + (y - x) * .5)) * 1);
      R.ceil.visible = cv > .001; R.cm.opacity = cv; R.cm.depthWrite = cv > .98;
      if (k > .97) live = id;
    });
    const s = ease(seg(p, .905, .93)); scr.visible = s > 0; scrMat.opacity = s;
    tour.classList.toggle('in-room', !!live && p < .93); tour.classList.toggle('on-tv', p > .93);
    mouse.want = live && mouse.on && p < .93 ? 1 : 0;

    const fl = p < .105 ? Math.pow(seg(p, .078, .104), 1.6) : 1 - ease(seg(p, .1051, .135));
    flash.style.opacity = fl.toFixed(3);
    caps.forEach(({ el, a, b }) => { const o = Math.min(a <= 0 ? 1 : seg(p, a, a + .016), b >= 1 ? 1 : 1 - seg(p, b - .016, b)); el.style.opacity = o.toFixed(3); el.style.transform = `translate3d(0,${((1 - o) * (p < (a + b) / 2 ? 26 : -26)).toFixed(1)}px,0)`; el.style.visibility = o > .01 ? 'visible' : 'hidden'; el.classList.toggle('on', o > .6); });
    let n = 0; navs.forEach((b, i) => { if (p >= +b.dataset.p - .035) n = i; }); navs.forEach((b, i) => { const on = i === n; if (on !== b.classList.contains('on')) { b.classList.toggle('on', on); b.toggleAttribute('aria-current', on); } });
    tour.style.setProperty('--tp', p.toFixed(4));
    const lo = seg(p, .165, .185) * (1 - seg(p, .325, .345));
    labels.forEach(l => {
      if (lo <= 0) { l.style.opacity = 0; return; }
      const R = rooms[l.dataset.room]; tmpA.set(R.label[0], mix(.05, .6, up), R.label[2]).project(cam);
      l.style.opacity = lo; l.style.transform = `translate(-50%,-50%) translate(${((tmpA.x + 1) / 2 * W).toFixed(1)}px,${((1 - tmpA.y) / 2 * H).toFixed(1)}px)`;
    });
    const sk = inLogo ? 0 : rising ? 1 + up : 9;
    if (sk !== shadowAt) { shadowAt = sk; gl.shadowMap.needsUpdate = true; }
  };
  const tmpC1 = new Color(0xf1dfba), tmpC2 = new Color(0x6b5a44);

  let W = 1, H = 1, dpr = 1;
  const resize = () => {
    W = stage.clientWidth; H = stage.clientHeight; aspect = W / H; dpr = Math.min(devicePixelRatio || 1, small ? 2 : 2);
    gl.setPixelRatio(dpr); gl.setSize(W, H, false); cam.aspect = aspect; build(); dirty = true;
  };
  new ResizeObserver(resize).observe(stage); resize();

  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = e.clientY / innerHeight * 2 - 1; mouse.px = e.clientX; mouse.py = e.clientY;
    mouse.on = !(e.target.closest && e.target.closest('a,button,.hd')); dirty = true;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { mouse.on = false; dirty = true; });
  addEventListener('scroll', () => { dirty = true; }, { passive: true });
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; dirty = true; if (visible) tick(); }, { rootMargin: '10%' }).observe(stage);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); tour.classList.remove('on3d'); });

  let last = 0, queued = false, first = true;
  const frame = now => {
    queued = false; if (!visible && !first) return;
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    target = forced ?? (reduced ? 0 : progress());
    if (cur < 0 || forced !== null) cur = target;
    // لا نقفز عبر الباب: نلحق السكرول بنعومة
    const dc = target - cur; cur = Math.abs(dc) < 1e-5 ? target : cur + dc * (1 - Math.exp(-dt * (Math.abs(dc) > .25 ? 12 : 6.5)));
    const k = 1 - Math.exp(-dt * 5); mouse.x += (mouse.tx - mouse.x) * k; mouse.y += (mouse.ty - mouse.y) * k;
    const lw = (mouse.want || 0) * Math.min(W, H) * .15; mouse.lens += (lw - mouse.lens) * (1 - Math.exp(-dt * 7)); if (mouse.lens < .5 && !lw) mouse.lens = 0;
    shared.uLens.value = mouse.lens * dpr; shared.uMouse.value.set(mouse.px * dpr, (H - mouse.py + stage.getBoundingClientRect().top) * dpr);
    const tvOn = strip && cur > .9; if (tvOn) strip.offset.x = (strip.offset.x + dt * .022) % 1;
    const moving = cur !== target || Math.abs(mouse.tx - mouse.x) + Math.abs(mouse.ty - mouse.y) > .002 || Math.abs(lw - mouse.lens) > .4 || tvOn;
    if (moving || dirty) { dirty = false; apply(cur); gl.render(scene, cam); }
    if (first) { first = false; requestAnimationFrame(() => tour.classList.add('on3d')); }
    tick();
  };
  function tick() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
  tick();

  const go = p => { const r = tour.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + p * (r.height - innerHeight), behavior: 'smooth' }); };
  navs.forEach(b => b.addEventListener('click', () => go(+b.dataset.p)));
  window.__tour = { set: p => { forced = p; dirty = true; }, mouse, info: () => gl.info.render };
  return true;
}

if (tour && canvas) { if (reduced) tour.classList.add('still'); if (!start()) tour.classList.add('no3d'); }
