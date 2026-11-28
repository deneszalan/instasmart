// "What does a car wash really leave you?" (Bottom Line), 16:9, 1920x1080: a self-service car wash in Kecskemét worked
// through to the bottom line, in a hand-made paper-cutout look.
// Ground: cream recycled paper with fibres and specks, brown kraft card for the charts, torn edges and curled corners,
// painted once offscreen; a light grain over every frame. Scenes are layered cut paper with soft shadows and a slow
// parallax pan: the wash on the edge of a town of red roofs with a church tower (by day, by night, in frost, at dusk),
// a kitchen table at night, the plant room. The owner (the narration's "you") is a simple flat character; drivers and
// cars are flat too. Labels are paper strips stuck on with tape: amounts red, descriptions cream, good results green,
// names and places navy, notes handwritten. A cream card top left gives the part (3 / 9), its title and a month strip;
// a note top right gives the figure that matters at that moment. Charts are red paper bars on kraft.
// Fonts: Bitter (labels, numbers, titles) and Caveat (handwritten notes). Every number comes from model.mjs (the M block,
// written by sync-model.mjs). Maps and technical drawings are labelled as diagrams.
// window.drawThumbnail() paints the 1280x720 YouTube thumbnail (thumb.mjs saves it); the film never calls it.
const W = 1920, H = 1080;
const { seg, lerp, span, fmt } = Kit;
const { inOut: eio, out: eout, back: eback } = Kit.ease;
const { T, chapters: CH, duration: DURATION } = window.TL;
const s = (key, d = 0) => T[key][0] + d;
const e = (key, d = 0) => T[key][1] + d;
/** A moment a fraction f of the way through a line. */
const at = (key, f) => T[key][0] + (T[key][1] - T[key][0]) * f;
const TAU = Math.PI * 2;

// MODEL-BEGIN (written by sync-model.mjs from model.mjs; do not edit by hand)
const M = {"eur":369.7,"rateDate":"27 November 2026","inv":{"land":{"v":101434,"lo":30024,"hi":194753,"loFt":11100000,"hiFt":72000000,"ft":37500000},"ground":{"v":43278,"lo":27049,"hi":59508,"loFt":10000000,"hiFt":22000000,"ft":16000000},"canopy":{"v":31377,"lo":21639,"hi":41114,"loFt":8000000,"hiFt":15200000,"ft":11600000},"paving":{"v":27049,"lo":13524,"hi":40573,"loFt":5000000,"hiFt":15000000,"ft":10000000},"tech":{"v":102786,"lo":67622,"hi":156884,"loFt":25000000,"hiFt":58000000,"ft":38000000},"extras":{"v":14606,"lo":10820,"hi":18123,"loFt":4000000,"hiFt":6700000,"ft":5400000},"trap":{"v":8115,"lo":3246,"hi":12172,"loFt":1200000,"hiFt":4500000,"ft":3000000},"utility":{"v":25426,"lo":10279,"hi":41655,"loFt":3800000,"hiFt":15400000,"ft":9400000},"pay":{"v":0,"lo":0,"hi":0,"loFt":0,"hiFt":0,"ft":0},"permits":{"v":811,"lo":270,"hi":2705,"loFt":100000,"hiFt":1000000,"ft":300000},"design":{"v":12443,"lo":3516,"hi":22992,"loFt":1300000,"hiFt":8500000,"ft":4600000},"stock":{"v":1623,"lo":811,"hi":2705,"loFt":300000,"hiFt":1000000,"ft":600000}},"invTotal":368948,"noLand":267514,"guideLo":148769,"guideHi":311063,"own":110684,"loan":258263,"yearly":29926,"monthlyFt":922000,"totalInterest":40994,"sched":[{"i":7440,"p":22485},{"i":6756,"p":23169},{"i":6052,"p":23874},{"i":5326,"p":24600},{"i":4577,"p":25348},{"i":3806,"p":26119},{"i":3012,"p":26914},{"i":2193,"p":27732},{"i":1350,"p":28576},{"i":481,"p":29445}],"months":[{"m":"Jan","perBay":7.2,"gross":4778},{"m":"Feb","perBay":8.7,"gross":5179},{"m":"Mar","perBay":13.5,"gross":8920},{"m":"Apr","perBay":15.5,"gross":9865},{"m":"May","perBay":14.2,"gross":9398},{"m":"Jun","perBay":12.7,"gross":8092},{"m":"Jul","perBay":12.3,"gross":8123},{"m":"Aug","perBay":11.6,"gross":7645},{"m":"Sep","perBay":13,"gross":8324},{"m":"Oct","perBay":12.8,"gross":8442},{"m":"Nov","perBay":10.4,"gross":6628},{"m":"Dec","perBay":11.8,"gross":7805}],"washes":17520,"perWashFt":1800,"perMinFt":300,"minutes":6,"perDay":12,"gross":93200,"vat":19814,"net":73386,"costs":{"water":6470,"power":5096,"gas":3780,"chem":5687,"card":2786,"maint":3522,"ins":1082,"clean":1217,"sec":649,"acct":1623,"other":811,"you":0},"running":32723,"ebitda":40662,"hipa":1129,"dep":17679,"interest":4099,"pbt":17754,"tao":1598,"kiva":1614,"after":16157,"pit":2423,"szocho":2100,"yours":11633,"hours":728,"hourly":15.98,"hourlyFt":5900,"bond":6054,"bondRate":0.0547,"extra":5578,"extraHourly":7.66,"minNetHour":3.34,"cash":8009,"onlyJob":3300,"capFt":7747200,"stress":{"rate":9703,"takings":4525,"fx":10182,"energy":8783},"curve":[[6,-9367],[6.5,-7107],[7,-4847],[7.5,-2586],[8,-326],[8.5,1267],[9,2748],[9.5,4229],[10,5709],[10.5,7190],[11,8671],[11.5,10152],[12,11633],[12.5,13114],[13,14594],[13.5,16253],[14,18002],[14.5,19750],[15,21498],[15.5,23246],[16,24994],[16.5,26743],[17,28491],[17.5,30239],[18,31987],[18.5,33735],[19,35484],[19.5,37232],[20,38980]],"evenProfit":8.07,"evenBond":10.12,"slope":2962,"busy":{"yours":24994,"hourly":34.33}};
// MODEL-END

const P = {
  paper: '#efe6d2', cream: '#f6eedb', cream2: '#e8dcc0', kraft: '#b8895b', kraftDk: '#8f6640', ink: '#2c2520', inkSoft: 'rgba(44,37,32,0.72)',
  red: '#c43a2f', redDk: '#952a22', green: '#3d8b4f', greenDk: '#2c6a3b', navy: '#243a63', yellow: '#f3c63a', tape: 'rgba(238,228,196,0.72)',
  sky: '#c9dde3', sky2: '#e9efe6', roof: '#c4553a', roof2: '#b3482f', roof3: '#d2694a', wall1: '#efe0c2', wall2: '#f1d3b7', wall3: '#e6c98f', wall4: '#e9b9a4',
  hill1: '#8fae7a', hill2: '#a9c08e', tree: '#6f9a5c', tree2: '#83ad6a', trunk: '#7a5a3a', ground: '#cfc7b8', road: '#7d7f82', roadDk: '#6a6c70',
  steel: '#9fb0bd', steelDk: '#5d7182', slab: '#a9a49b', canopy: '#2f4f6e', water: '#4fb0cc', foam: '#ffffff',
  skin: '#f1c9a5', skinSh: '#e0b089', hair: '#4a3427', hoodie: '#3f8191', hoodieDk: '#336a77', trousers: '#36415c', shoe: '#2b2b2b',
};
const LBL = 'Bitter', NOTE = 'Caveat';

let k, ctx;
const A = (a, fn) => k.alpha(a, fn);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fin = (t, a, d = 0.6) => eout(seg(t, a, a + d));
/** Paper placed: 0..1 with a little overshoot. */
const drop = (t, a, d = 0.7) => { const u = seg(t, a, a + d); return u >= 1 ? 1 : eback(u); };
function hash(str) { let h = 2166136261; for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let x = (seed >>> 0) || 1; return () => { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; return x / 4294967296; }; }
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const eu = (v) => (v < 0 ? '−' : '') + '€' + fmt(Math.round(Math.abs(v) / 100) * 100);
const ek = (v) => '€' + fmt(Math.round(v / 1000)) + 'k';
const dec = (x, d = 2) => x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function txt(str, x, y, { size = 40, weight = 700, family = LBL, color = P.ink, align = 'left', base = 'middle', spacing = '0px' } = {}) {
  k.font(weight, size, family); k.text(str, x, y, { color, align, base, spacing });
}
function textW(str, { size = 40, weight = 700, family = LBL, spacing = '0px' } = {}) {
  k.font(weight, size, family); ctx.letterSpacing = spacing; const w = ctx.measureText(str).width; ctx.letterSpacing = '0px'; return w;
}
function fit(str, maxW, size, o = {}) { let z = size; while (z > 32 && textW(str, { ...o, size: z }) > maxW) z -= 1; return z; }
/** A torn-edged rectangle path (on context g); sides: which sides are torn. */
function tornPath(g, x, y, w, h, seed, { jag = 5, step = 13, sides = 'tlbr' } = {}) {
  const r = rng(seed); g.beginPath();
  const j = (side) => (sides.includes(side) ? (r() - 0.5) * 2 * jag : 0);
  g.moveTo(x, y);
  for (let xx = x + step; xx < x + w; xx += step) g.lineTo(xx, y + j('t'));
  g.lineTo(x + w, y);
  for (let yy = y + step; yy < y + h; yy += step) g.lineTo(x + w + j('r'), yy);
  g.lineTo(x + w, y + h);
  for (let xx = x + w - step; xx > x; xx -= step) g.lineTo(xx, y + h + j('b'));
  g.lineTo(x, y + h);
  for (let yy = y + h - step; yy > y; yy -= step) g.lineTo(x + j('l'), yy);
  g.closePath();
}
function withShadow(g, fn, { blur = 14, oy = 6, ox = 2, col = 'rgba(60,40,20,0.32)' } = {}) {
  g.save(); g.shadowColor = col; g.shadowBlur = blur; g.shadowOffsetY = oy; g.shadowOffsetX = ox; fn(); g.restore();
}
/** Fibres and specks on a paper area of context g. */
function fibres(g, x, y, w, h, seed, { n = 900, dark = 'rgba(90,70,40,', light = 'rgba(255,252,240,', a = 0.12 } = {}) {
  const r = rng(seed); g.lineWidth = 1;
  for (let i = 0; i < n; i++) {
    const px = x + r() * w, py = y + r() * h, l = 4 + r() * 16, an = r() * TAU, dk = r() < 0.6;
    g.strokeStyle = (dk ? dark : light) + (a * (0.3 + r())).toFixed(3) + ')';
    g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + Math.cos(an) * l * 0.5 + (r() - 0.5) * 4, py + Math.sin(an) * l * 0.5 + (r() - 0.5) * 4, px + Math.cos(an) * l, py + Math.sin(an) * l); g.stroke();
  }
  for (let i = 0; i < n / 3; i++) { g.fillStyle = `rgba(70,50,30,${(0.08 + r() * 0.25).toFixed(2)})`; const z = 0.8 + r() * 1.8; g.fillRect(x + r() * w, y + r() * h, z, z); }
}

// ---------- painted once: paper, kraft, grain ----------
const CV = {};
function paintAll() {
  // cream recycled paper
  CV.paper = canvas(W, H); let g = CV.paper.getContext('2d');
  g.fillStyle = P.paper; g.fillRect(0, 0, W, H);
  let r = rng(7);
  for (let i = 0; i < 40; i++) { const x = r() * W, y = r() * H, rr = 80 + r() * 260, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(${r() < 0.5 ? '255,250,235' : '200,180,140'},0.12)`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  fibres(g, 0, 0, W, H, 11, { n: 5200, a: 0.1 });
  const v = g.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(90,60,30,0.16)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  // kraft card with torn cream pieces and a curled corner
  CV.kraft = canvas(W, H); g = CV.kraft.getContext('2d');
  g.fillStyle = P.kraft; g.fillRect(0, 0, W, H);
  r = rng(17);
  for (let i = 0; i < 30; i++) { const x = r() * W, y = r() * H, rr = 100 + r() * 300, gr = g.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, `rgba(${r() < 0.5 ? '230,190,140' : '110,75,40'},0.14)`); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
  fibres(g, 0, 0, W, H, 19, { n: 6000, dark: 'rgba(70,45,20,', light: 'rgba(240,210,170,', a: 0.16 });
  withShadow(g, () => { g.fillStyle = P.cream; tornPath(g, -20, 900, 360, 220, 23, { jag: 9 }); g.fill(); tornPath(g, 1640, -30, 320, 150, 29, { jag: 9 }); g.fill(); });
  fibres(g, 0, 900, 340, 180, 31, { n: 300 }); fibres(g, 1640, 0, 280, 120, 37, { n: 260 });
  const v2 = g.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1200); v2.addColorStop(0, 'rgba(0,0,0,0)'); v2.addColorStop(1, 'rgba(60,35,10,0.25)'); g.fillStyle = v2; g.fillRect(0, 0, W, H);
  // grain over everything
  CV.grain = canvas(W, H); g = CV.grain.getContext('2d');
  r = rng(41);
  for (let i = 0; i < 90000; i++) { const dk = r() < 0.55; g.fillStyle = dk ? `rgba(60,40,20,${(r() * 0.07).toFixed(3)})` : `rgba(255,250,235,${(r() * 0.07).toFixed(3)})`; g.fillRect(r() * W, r() * H, 1.6, 1.6); }
  paintTown(); paintKitchen(); paintPlant();
}
/** A curled paper corner at the bottom right of a w x h sheet at (x, y). */
function curl(g, x, y, w, h, size = 60, col = P.cream) {
  g.save(); g.beginPath(); g.moveTo(x + w - size, y + h); g.lineTo(x + w, y + h - size); g.lineTo(x + w - size * 0.85, y + h - size * 0.85); g.closePath();
  const gr = g.createLinearGradient(x + w - size, y + h - size, x + w - size * 0.4, y + h - size * 0.4); gr.addColorStop(0, '#d9cba9'); gr.addColorStop(1, '#fbf5e6');
  g.shadowColor = 'rgba(60,40,20,0.35)'; g.shadowBlur = 10; g.shadowOffsetX = -3; g.shadowOffsetY = -3; g.fillStyle = gr; g.fill(); g.restore();
}

// ---------- the town: layered cut paper (sky, hills, red roofs and a church, trees, forecourt and road) ----------
const TW = W + 200; // layers are wider than the frame, for the pan
function house(g, x, by, w, h, wall, roof, r, snow) {
  withShadow(g, () => { g.fillStyle = wall; g.fillRect(x, by - h, w, h); }, { blur: 8, oy: 3 });
  const rh = w * (0.45 + r() * 0.2);
  withShadow(g, () => { g.fillStyle = roof; g.beginPath(); g.moveTo(x - 8, by - h); g.lineTo(x + w / 2, by - h - rh); g.lineTo(x + w + 8, by - h); g.closePath(); g.fill(); }, { blur: 8, oy: 3 });
  if (snow) { g.fillStyle = '#fbfbf7'; g.beginPath(); g.moveTo(x - 8, by - h); g.lineTo(x + w / 2, by - h - rh); g.lineTo(x + w + 8, by - h); g.lineTo(x + w - 6, by - h + 6); g.lineTo(x + w / 2, by - h - rh + 12); g.lineTo(x + 6, by - h + 6); g.closePath(); g.fill(); }
  if (r() < 0.6) { g.fillStyle = roof; g.fillRect(x + w * 0.68, by - h - rh * 0.75, 12, rh * 0.4); }
  const cols = Math.max(1, Math.floor(w / 34)), rows = Math.max(1, Math.floor(h / 40));
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { g.fillStyle = 'rgba(60,70,80,0.55)'; g.fillRect(x + 10 + i * ((w - 20) / cols) + 4, by - h + 12 + j * 38, Math.min(16, (w - 20) / cols - 8), 20); }
}
function church(g, x, by, snow) {
  withShadow(g, () => {
    g.fillStyle = P.wall1; g.fillRect(x, by - 150, 150, 150);
    g.fillStyle = P.roof2; g.beginPath(); g.moveTo(x - 10, by - 150); g.lineTo(x + 75, by - 215); g.lineTo(x + 160, by - 150); g.closePath(); g.fill();
    g.fillStyle = '#f4ead2'; g.fillRect(x + 150, by - 300, 64, 300);
    g.fillStyle = P.roof; g.beginPath(); g.moveTo(x + 142, by - 300); g.lineTo(x + 182, by - 410); g.lineTo(x + 222, by - 300); g.closePath(); g.fill();
  });
  if (snow) { g.fillStyle = '#fbfbf7'; g.beginPath(); g.moveTo(x + 172, by - 384); g.lineTo(x + 182, by - 410); g.lineTo(x + 192, by - 384); g.closePath(); g.fill(); g.fillRect(x - 10, by - 152, 170, 6); }
  g.fillStyle = '#d9b44a'; g.beginPath(); g.arc(x + 182, by - 255, 14, 0, TAU); g.fill();
  g.fillStyle = 'rgba(60,70,80,0.55)'; g.fillRect(x + 172, by - 200, 20, 34); g.fillRect(x + 30, by - 110, 22, 40); g.fillRect(x + 90, by - 110, 22, 40);
  g.strokeStyle = '#7a6a4a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + 182, by - 410); g.lineTo(x + 182, by - 436); g.moveTo(x + 172, by - 426); g.lineTo(x + 192, by - 426); g.stroke();
}
function tree(g, x, by, s, col, r, snow) {
  withShadow(g, () => {
    g.fillStyle = P.trunk; g.fillRect(x - 6 * s, by - 60 * s, 12 * s, 60 * s);
    g.fillStyle = col; g.beginPath();
    for (let i = 0; i < 5; i++) g.arc(x + (r() - 0.5) * 50 * s, by - 80 * s - r() * 50 * s, (26 + r() * 18) * s, 0, TAU);
    g.fill();
  }, { blur: 8, oy: 3 });
  if (snow) { g.fillStyle = 'rgba(252,252,248,0.85)'; g.beginPath(); g.ellipse(x, by - 128 * s, 34 * s, 12 * s, 0, 0, TAU); g.fill(); }
}
function paintTownSet(snow) {
  const L = {};
  // sky
  L.sky = canvas(TW, H); let g = L.sky.getContext('2d');
  const sk = g.createLinearGradient(0, 0, 0, 640); sk.addColorStop(0, snow ? '#d8e2e6' : P.sky); sk.addColorStop(1, snow ? '#f1f2ee' : P.sky2); g.fillStyle = sk; g.fillRect(0, 0, TW, 700);
  let r = rng(snow ? 101 : 100);
  for (let i = 0; i < 6; i++) withShadow(g, () => { g.fillStyle = '#fbf8f0'; const cx = 150 + i * 360 + r() * 120, cy = 110 + r() * 150; g.beginPath(); g.ellipse(cx, cy, 120 + r() * 60, 26 + r() * 10, 0, 0, TAU); g.ellipse(cx + 40, cy - 18, 60, 26, 0, 0, TAU); g.fill(); }, { blur: 10, oy: 4, col: 'rgba(80,90,100,0.18)' });
  fibres(g, 0, 0, TW, 700, 103, { n: 1500, a: 0.06 });
  // hills
  L.hills = canvas(TW, H); g = L.hills.getContext('2d');
  [[P.hill2, 470, 211], [P.hill1, 520, 223]].forEach(([col, y0, sd]) => {
    r = rng(sd);
    withShadow(g, () => { g.fillStyle = snow ? (col === P.hill2 ? '#e9ede6' : '#dde4da') : col; g.beginPath(); g.moveTo(0, H); g.lineTo(0, y0);
      for (let x = 0; x <= TW; x += 40) g.lineTo(x, y0 - 40 * Math.sin(x / 300 + sd) - 20 * Math.sin(x / 113) + (r() - 0.5) * 6);
      g.lineTo(TW, H); g.closePath(); g.fill(); }, { blur: 12, oy: 4 });
  });
  fibres(g, 0, 420, TW, 400, 229, { n: 1200, a: 0.08 });
  // town: houses with red roofs and the church
  L.town = canvas(TW, H); g = L.town.getContext('2d');
  r = rng(301);
  const walls = [P.wall1, P.wall2, P.wall3, P.wall4], roofs = [P.roof, P.roof2, P.roof3];
  let x = -20;
  while (x < TW) {
    if (x > 1180 && x < 1260) { church(g, x, 640, snow); x += 250; continue; }
    const w = 80 + r() * 90, h = 70 + r() * 70;
    house(g, x, 640 - r() * 20, w, h, walls[Math.floor(r() * 4)], roofs[Math.floor(r() * 3)], r, snow);
    x += w + 6 + r() * 20;
  }
  r = rng(331); for (let i = 0; i < 14; i++) tree(g, 40 + i * 160 + r() * 80, 660, 0.9 + r() * 0.4, r() < 0.5 ? P.tree : P.tree2, r, snow);
  fibres(g, 0, 380, TW, 320, 307, { n: 1500, a: 0.07 });
  // forecourt and road
  L.ground = canvas(TW, H); g = L.ground.getContext('2d');
  withShadow(g, () => { g.fillStyle = snow ? '#eceeea' : P.ground; tornPath(g, -20, 640, TW + 40, 460, 401, { jag: 4, sides: 't' }); g.fill(); }, { blur: 16, oy: -2 });
  withShadow(g, () => { g.fillStyle = snow ? '#9a9da0' : P.road; g.fillRect(0, 925, TW, 160); }, { blur: 10, oy: -3 });
  g.fillStyle = 'rgba(255,255,250,0.8)'; for (let xx = 30; xx < TW; xx += 140) g.fillRect(xx, 1000, 80, 8);
  if (snow) { r = rng(409); for (let i = 0; i < 160; i++) { g.fillStyle = 'rgba(255,255,255,0.8)'; g.beginPath(); g.ellipse(r() * TW, 650 + r() * 270, 10 + r() * 40, 3 + r() * 5, 0, 0, TAU); g.fill(); } }
  fibres(g, 0, 640, TW, 440, 403, { n: 2200, a: 0.09 });
  return L;
}
function paintTown() {
  CV.town = paintTownSet(false); CV.winter = paintTownSet(true);
  // lit windows for the night: the same houses as the town layer
  CV.lights = canvas(TW, H); const g = CV.lights.getContext('2d');
  const r = rng(301); let x = -20;
  while (x < TW) {
    if (x > 1180 && x < 1260) { g.fillStyle = 'rgba(255,214,120,0.9)'; g.fillRect(x + 172, 640 - 200, 20, 34); x += 250; continue; }
    const w = 80 + r() * 90, h = 70 + r() * 70, by = 640 - r() * 20; r(); r(); r(); r();
    const cols = Math.max(1, Math.floor(w / 34)), rows = Math.max(1, Math.floor(h / 40));
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if (rnd(i * 7 + j * 13 + x) < 0.45) { g.fillStyle = 'rgba(255,214,120,0.85)'; g.fillRect(x + 10 + i * ((w - 20) / cols) + 4, by - h + 12 + j * 38, Math.min(16, (w - 20) / cols - 8), 20); }
    x += w + 6 + r() * 20;
  }
}
/** The town behind a scene: pan -1..1 moves the layers at their own speeds. */
function bgTown(t, { pan = 0, winter = 0, night = 0, dusk = 0 } = {}) {
  const sets = [[CV.town, 1 - winter], [CV.winter, winter]];
  for (const [L, a] of sets) {
    if (a <= 0) continue;
    A(a, () => {
      ctx.drawImage(L.sky, -100 - pan * 20, 0);
      ctx.drawImage(L.hills, -100 - pan * 40, 0);
      ctx.drawImage(L.town, -100 - pan * 70, 0);
      ctx.drawImage(L.ground, -100 - pan * 100, 0);
    });
  }
  if (dusk > 0) A(dusk * 0.4, () => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f08a4b'); g.addColorStop(0.6, 'rgba(240,138,75,0.3)'); g.addColorStop(1, 'rgba(240,138,75,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); });
  if (night > 0) {
    A(night * 0.62, () => { ctx.fillStyle = '#16243f'; ctx.fillRect(0, 0, W, H); });
    A(night, () => {
      ctx.drawImage(CV.lights, -100 - pan * 70, 0);
      ctx.fillStyle = '#f7f1d6'; ctx.beginPath(); ctx.arc(1560, 170, 42, 0, TAU); ctx.fill();
      ctx.fillStyle = '#22314f'; ctx.beginPath(); ctx.arc(1578, 158, 38, 0, TAU); ctx.fill();
      for (let i = 0; i < 30; i++) { ctx.fillStyle = 'rgba(255,250,230,0.8)'; ctx.fillRect(rnd(i) * W, rnd(i + 50) * 380, 3, 3); }
    });
  }
}

// ---------- the kitchen at night ----------
function paintKitchen() {
  CV.kitchen = canvas(TW, H); const g = CV.kitchen.getContext('2d');
  g.fillStyle = '#d9b77c'; g.fillRect(0, 0, TW, H);
  fibres(g, 0, 0, TW, H, 501, { n: 3000, a: 0.08 });
  for (let x = 0; x < TW; x += 120) { g.fillStyle = 'rgba(120,80,30,0.06)'; g.fillRect(x, 0, 60, 760); }
  // window with blinds onto the night town
  withShadow(g, () => { g.fillStyle = '#f4ecd8'; g.fillRect(250, 130, 560, 470); }, { blur: 18, oy: 8 });
  g.fillStyle = '#1d2c4a'; g.fillRect(278, 158, 504, 414);
  const r = rng(503);
  for (let i = 0; i < 9; i++) { const bx = 278 + i * 58, bh = 80 + r() * 140; g.fillStyle = '#2c3d5e'; g.fillRect(bx, 572 - bh, 52, bh); for (let j = 0; j < 6; j++) if (r() < 0.5) { g.fillStyle = 'rgba(255,214,120,0.85)'; g.fillRect(bx + 8 + (j % 2) * 22, 572 - bh + 14 + Math.floor(j / 2) * 26, 12, 14); } }
  g.fillStyle = '#f7f1d6'; g.beginPath(); g.arc(700, 230, 34, 0, TAU); g.fill(); g.fillStyle = '#1d2c4a'; g.beginPath(); g.arc(716, 220, 30, 0, TAU); g.fill();
  g.fillStyle = '#f4ecd8'; g.fillRect(526, 158, 10, 414); g.fillRect(278, 360, 504, 10);
  for (let i = 0; i < 6; i++) { withShadow(g, () => { g.fillStyle = '#efe3c6'; g.fillRect(262, 140 + i * 22, 536, 16); }, { blur: 4, oy: 2 }); }
  // shelf with jars, a calendar
  withShadow(g, () => { g.fillStyle = '#8f6640'; g.fillRect(1180, 330, 560, 22); });
  ['#c43a2f', '#3d8b4f', '#f3c63a', '#4fb0cc', '#e9dcc0'].forEach((c, i) => withShadow(g, () => { g.fillStyle = c; g.fillRect(1210 + i * 100, 250, 64, 80); g.fillStyle = '#efe6d2'; g.fillRect(1210 + i * 100, 240, 64, 14); }, { blur: 6, oy: 3 }));
  withShadow(g, () => { g.fillStyle = '#fbf6ea'; g.fillRect(1500, 420, 180, 210); g.fillStyle = P.red; g.fillRect(1500, 420, 180, 46); });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { g.fillStyle = 'rgba(44,37,32,0.3)'; g.fillRect(1514 + j * 33, 486 + i * 34, 20, 18); }
  // the table
  withShadow(g, () => { g.fillStyle = '#9b6b3d'; g.fillRect(-20, 760, TW + 40, 340); }, { blur: 20, oy: -6 });
  g.fillStyle = '#b07c48'; g.fillRect(-20, 760, TW + 40, 26);
  for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(70,40,15,0.18)'; g.lineWidth = 2; g.beginPath(); const y = 800 + r() * 280; g.moveTo(0, y); g.bezierCurveTo(600, y + (r() - 0.5) * 20, 1200, y + (r() - 0.5) * 20, TW, y); g.stroke(); }
  fibres(g, 0, 760, TW, 320, 509, { n: 1200, a: 0.08 });
}
function bgKitchen(t, pan = 0) {
  ctx.drawImage(CV.kitchen, -100 - pan * 60, 0);
  // the lamp: a green-shaded desk lamp with a warm pool of light
  const lx = 1250 - pan * 60, ly = 760;
  const gl = ctx.createRadialGradient(lx, ly + 10, 20, lx, ly + 10, 620); gl.addColorStop(0, 'rgba(255,220,140,0.42)'); gl.addColorStop(1, 'rgba(255,220,140,0)');
  ctx.fillStyle = gl; ctx.fillRect(lx - 700, ly - 600, 1400, 1000);
  withShadow(ctx, () => {
    ctx.fillStyle = '#7d6a3c'; ctx.beginPath(); ctx.ellipse(lx + 150, ly - 6, 70, 14, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#7d6a3c'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx + 150, ly - 10); ctx.lineTo(lx + 110, ly - 150); ctx.lineTo(lx + 40, ly - 210); ctx.stroke(); ctx.lineCap = 'butt';
    ctx.fillStyle = '#2f6b48'; ctx.beginPath(); ctx.ellipse(lx + 10, ly - 200, 90, 70, -0.5, Math.PI * 0.95, Math.PI * 1.95); ctx.closePath(); ctx.fill();
  });
  const gb = ctx.createRadialGradient(lx - 20, ly - 160, 4, lx - 20, ly - 160, 60); gb.addColorStop(0, 'rgba(255,240,190,0.95)'); gb.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = gb; ctx.beginPath(); ctx.arc(lx - 20, ly - 160, 60, 0, TAU); ctx.fill();
}

// ---------- the plant room ----------
function paintPlant() {
  CV.plant = canvas(TW, H); const g = CV.plant.getContext('2d');
  g.fillStyle = '#c9cfd0'; g.fillRect(0, 0, TW, H);
  for (let x = 0; x < TW; x += 160) for (let y = 0; y < 820; y += 80) { g.strokeStyle = 'rgba(80,90,95,0.18)'; g.lineWidth = 2; g.strokeRect(x + ((y / 80) % 2) * 80, y, 160, 80); }
  fibres(g, 0, 0, TW, H, 601, { n: 2600, a: 0.07 });
  withShadow(g, () => { g.fillStyle = '#9aa1a3'; g.fillRect(-20, 820, TW + 40, 300); }, { blur: 16, oy: -4 });
  // pipes: water (blue), hot (red), gas (yellow)
  [[P.water, 190], ['#c8553f', 224], ['#e2b33c', 258]].forEach(([c, y]) => withShadow(g, () => { g.fillStyle = c; g.fillRect(-20, y, TW + 40, 22); }, { blur: 6, oy: 4 }));
  // softener tanks
  [[170, '#3f8191'], [290, '#3f8191']].forEach(([x, c]) => withShadow(g, () => { g.fillStyle = c; g.beginPath(); g.roundRect(x, 430, 100, 390, 50); g.fill(); g.fillStyle = '#f6eedb'; g.fillRect(x + 20, 520, 60, 60); }));
  // pump units
  for (let i = 0; i < 4; i++) withShadow(g, () => { const x = 450 + i * 120; g.fillStyle = '#5d7182'; g.beginPath(); g.roundRect(x, 640, 96, 180, 10); g.fill(); g.fillStyle = '#9fb0bd'; g.beginPath(); g.arc(x + 48, 700, 30, 0, TAU); g.fill(); g.fillStyle = '#f6eedb'; g.fillRect(x + 18, 760, 60, 30); });
  // boiler
  withShadow(g, () => { g.fillStyle = '#f2efe6'; g.beginPath(); g.roundRect(950, 420, 170, 260, 14); g.fill(); g.fillStyle = '#2c2520'; g.fillRect(1000, 520, 70, 50); });
  g.fillStyle = '#e2b33c'; g.fillRect(1030, 280, 12, 140);
  // electric panel
  withShadow(g, () => { g.fillStyle = '#7f8c93'; g.beginPath(); g.roundRect(1160, 380, 150, 200, 8); g.fill(); });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { g.fillStyle = j === 0 && i === 1 ? P.red : '#2c2520'; g.fillRect(1180 + i * 44, 400 + j * 44, 26, 30); }
  // shelf of chemical cans
  withShadow(g, () => { g.fillStyle = '#8f6640'; g.fillRect(150, 400, 260, 0); });
  fibres(g, 0, 820, TW, 260, 607, { n: 900, a: 0.08 });
}
function bgPlant(t, pan = 0) {
  ctx.drawImage(CV.plant, -100 - pan * 60, 0);
  const x0 = -100 - pan * 60 + 100;
  // the boiler's flame flickers
  ctx.fillStyle = '#f3a73a'; const fl = 14 + 6 * Math.sin(t * 9) + 3 * Math.sin(t * 23);
  ctx.beginPath(); ctx.ellipse(x0 + 1035, 556, 18, fl, 0, 0, TAU); ctx.fill();
  // pump fans turn
  for (let i = 0; i < 4; i++) { const cx = x0 + 450 + i * 120 + 48, cy = 700; ctx.strokeStyle = '#2c2520'; ctx.lineWidth = 4; for (let j = 0; j < 3; j++) { const a = t * 6 + i + j * TAU / 3; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24); ctx.stroke(); } }
}

// ---------- labels: paper strips taped on ----------
const KIND = { red: [P.red, '#fff8ee'], cream: [P.cream, P.ink], green: [P.green, '#fff8ee'], navy: [P.navy, '#fff8ee'], yellow: [P.yellow, P.ink] };
/** A strip of paper with a word or number on it. u: 0..1 placing (with overshoot). Returns its width. */
function strip(str, x, y, { kind = 'cream', size = 44, weight = 800, u = 1, align = 'center', rot = null, tape = true, family = LBL, maxW = 1500 } = {}) {
  const [bg, fg] = KIND[kind];
  const z = fit(str, maxW, size, { weight, family });
  const w = textW(str, { size: z, weight, family }), pad = z * 0.5, h = z * 1.5, sw = w + pad * 2;
  if (u <= 0) return sw;
  const sd = hash(str + kind), rr = rot ?? ((rnd(sd % 997) - 0.5) * 0.07);
  const cx = align === 'left' ? x + sw / 2 : align === 'right' ? x - sw / 2 : x;
  const oy = (1 - u) * -50;
  A(clamp(u * 2.5), () => {
    ctx.save(); ctx.translate(cx, y + oy); ctx.rotate(rr);
    withShadow(ctx, () => { ctx.fillStyle = bg; tornPath(ctx, -sw / 2, -h / 2, sw, h, sd, { jag: 3, step: 9, sides: 'lr' }); ctx.fill(); }, { blur: 10, oy: 5, col: 'rgba(50,30,15,0.35)' });
    txt(str, 0, 2, { size: z, weight, family, color: fg, align: 'center' });
    if (tape) { ctx.fillStyle = P.tape; ctx.save(); ctx.translate(-sw / 2 + 8, -h / 2 + 4); ctx.rotate(-0.6); ctx.fillRect(-22, -10, 44, 20); ctx.restore(); }
    ctx.restore();
  });
  return sw;
}
/** A handwritten note. */
function note(str, x, y, { size = 44, color = P.inkSoft, align = 'left', u = 1, rot = -0.02, weight = 600, paper = false } = {}) {
  if (u <= 0) return;
  A(clamp(u * 2), () => {
    ctx.save(); ctx.translate(x, y + (1 - Math.min(1, u)) * -20); ctx.rotate(rot);
    if (paper) { const w = textW(str, { size, family: NOTE, weight }) + size * 0.9, h = size * 1.35, x0 = align === 'left' ? -size * 0.45 : align === 'right' ? -w + size * 0.45 : -w / 2; withShadow(ctx, () => { ctx.fillStyle = '#fbf6e8'; tornPath(ctx, x0, -h / 2, w, h, hash(str), { jag: 4, step: 10 }); ctx.fill(); }, { blur: 8, oy: 4 }); }
    txt(str, 0, 0, { size, family: NOTE, weight, color: paper ? P.ink : color, align }); ctx.restore();
  });
}
/** A cream sheet of paper with torn edges and a shadow, placed with u. */
function sheet(x, y, w, h, { u = 1, seed = 1, col = P.cream, rot = 0, curlSize = 0, pins = false } = {}) {
  if (u <= 0) return;
  const oy = (1 - u) * -60;
  A(clamp(u * 2.5), () => {
    ctx.save(); ctx.translate(x + w / 2, y + h / 2 + oy); ctx.rotate(rot);
    withShadow(ctx, () => { ctx.fillStyle = col; tornPath(ctx, -w / 2, -h / 2, w, h, seed, { jag: 4 }); ctx.fill(); }, { blur: 16, oy: 7 });
    if (curlSize) curl(ctx, -w / 2, -h / 2, w, h, curlSize, col);
    if (pins) { for (const px of [-w / 2 + 26, w / 2 - 26]) { ctx.fillStyle = P.red; ctx.beginPath(); ctx.arc(px, -h / 2 + 22, 9, 0, TAU); ctx.fill(); } }
    ctx.restore();
  });
}
/** A strip of tape drawn as a dashed line (for reference lines on charts). */
function tapeLine(x0, y0, x1, y1, col = P.navy) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.setLineDash([26, 14]); ctx.lineCap = 'butt';
  ctx.globalAlpha *= 0.85; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
}

// ---------- people and cars ----------
const STK = canvas(900, 1000), stk = STK.getContext('2d');
/** A simple flat person; y is the ground under the feet (or the table top for 'sit'). The owner by default. */
function person(x, y, sc, o = {}) {
  const pose = o.pose ?? 'stand', t = o.t ?? 0;
  const C = { skin: o.skin ?? P.skin, hair: o.hair ?? P.hair, top: o.top ?? P.hoodie, topDk: o.topDk ?? P.hoodieDk, legs: o.legs ?? P.trousers };
  const blink = (Math.sin(t * 1.3 + (o.seed ?? 0)) > 0.985) ? 0.15 : 1;
  const breathe = Math.sin(t * 2) * 2;
  // parts in local coordinates (feet at 0,0, up is negative), sc applied by transform
  const sit = pose === 'sit';
  const headY = -360 + breathe * 0.5;
  const parts = [];
  const add = (fill, path) => parts.push({ fill, path });
  if (!sit) {
    add(C.legs, (g) => { g.beginPath(); g.roundRect(-52, -180, 46, 176, 14); g.roundRect(6, -180, 46, 176, 14); });
    add(P.shoe, (g) => { g.beginPath(); g.ellipse(-30, -4, 34, 14, 0, 0, TAU); g.ellipse(30, -4, 34, 14, 0, 0, TAU); });
  }
  add(C.top, (g) => { g.beginPath(); g.roundRect(-74, -316 + breathe, 148, sit ? 320 : 150, 46); });
  // arms: an upper arm and a forearm as capsules; the hand goes where the forearm ends
  const capsule = (g, x0, y0, x1, y1, r) => { const an = Math.atan2(y1 - y0, x1 - x0); g.moveTo(x0 + Math.cos(an + Math.PI / 2) * r, y0 + Math.sin(an + Math.PI / 2) * r); g.arc(x0, y0, r, an + Math.PI / 2, an + 1.5 * Math.PI); g.arc(x1, y1, r, an - Math.PI / 2, an + Math.PI / 2); g.closePath(); };
  const arm = (side, ang, len = 150, bend = 0) => {
    const sx = side * 60, sy = -292 + breathe, d1 = [-Math.sin(ang), Math.cos(ang)], d2 = [-Math.sin(ang + bend), Math.cos(ang + bend)];
    const ex = sx + d1[0] * len * 0.5, ey = sy + d1[1] * len * 0.5, hx = ex + d2[0] * len * 0.5, hy = ey + d2[1] * len * 0.5;
    add(C.topDk, (g) => { g.beginPath(); capsule(g, sx, sy, ex, ey, 19); capsule(g, ex, ey, hx, hy, 17); });
    add(C.skin, (g) => { g.beginPath(); g.arc(hx, hy, 17, 0, TAU); });
    return [hx, hy];
  };
  let tool = null;
  if (pose === 'think') { arm(-1, 0.12); arm(1, -0.25, 150, 2.75); }
  else if (pose === 'sit') { arm(-1, 0.25, 150, -1.2); arm(1, -0.25, 150, 1.2); }
  else if (pose === 'carry') { arm(-1, 0.0, 150, -1.1); arm(1, 0.0, 150, 1.1); }
  else if (pose === 'clean') { arm(-1, 0.12); tool = arm(1, -0.9 + 0.12 * Math.sin(t * 4), 150, -0.4); }
  else if (pose === 'point') { arm(-1, 0.12); arm(1, -2.2, 160, 0.2); }
  else if (pose === 'happy') { arm(-1, 2.5, 150, 0.4); arm(1, -2.5, 150, -0.4); }
  else { arm(-1, 0.12); arm(1, -0.12); }
  // head
  add(C.skin, (g) => { g.beginPath(); g.rect(-16, headY + 40, 32, 30); });
  add(C.skin, (g) => { g.beginPath(); g.arc(-50, headY + 6, 12, 0, TAU); g.arc(50, headY + 6, 12, 0, TAU); });
  add(C.skin, (g) => { g.beginPath(); g.ellipse(0, headY, 50, 56, 0, 0, TAU); });
  add(C.hair, (g) => { g.beginPath(); g.ellipse(0, headY - 26, 54, 36, 0, Math.PI, TAU); g.lineTo(52, headY - 10); g.quadraticCurveTo(20, headY - 30, -10, headY - 22); g.quadraticCurveTo(-36, headY - 14, -52, headY - 8); g.closePath(); });
  // the white cut-out edge with one shadow, then the colours
  stk.clearRect(0, 0, 900, 1000); stk.save(); stk.translate(450, 920);
  stk.fillStyle = '#fffaf0'; stk.strokeStyle = '#fffaf0'; stk.lineWidth = 12; stk.lineJoin = 'round';
  for (const p of parts) { p.path(stk); stk.fill(); stk.stroke(); }
  stk.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale((o.flip ? -1 : 1) * sc, sc);
  withShadow(ctx, () => ctx.drawImage(STK, -450, -920), { blur: 14, oy: 8, ox: 3, col: 'rgba(40,25,10,0.35)' });
  for (const p of parts) { ctx.fillStyle = p.fill; p.path(ctx); ctx.fill(); }
  // face
  ctx.fillStyle = 'rgba(232,140,120,0.35)'; ctx.beginPath(); ctx.arc(-26, headY + 18, 9, 0, TAU); ctx.arc(26, headY + 18, 9, 0, TAU); ctx.fill();
  ctx.fillStyle = '#2c2520';
  ctx.beginPath(); ctx.ellipse(-18, headY + 2, 5, 6.5 * blink, 0, 0, TAU); ctx.ellipse(18, headY + 2, 5, 6.5 * blink, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3a2a20'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
  const brow = o.face === 'worried' ? 4 : 0;
  ctx.beginPath(); ctx.moveTo(-28, headY - 12 + brow); ctx.lineTo(-10, headY - 14 - brow); ctx.moveTo(10, headY - 14 - brow); ctx.lineTo(28, headY - 12 + brow); ctx.stroke();
  ctx.beginPath();
  if (o.face === 'worried') { ctx.moveTo(-12, headY + 30); ctx.quadraticCurveTo(0, headY + 24, 12, headY + 30); }
  else if (o.face === 'neutral') { ctx.moveTo(-10, headY + 28); ctx.lineTo(10, headY + 28); }
  else { ctx.moveTo(-14, headY + 24); ctx.quadraticCurveTo(0, headY + 36, 14, headY + 24); }
  ctx.stroke(); ctx.lineCap = 'butt';
  if (pose === 'carry') { // a cloth coin bag
    withShadow(ctx, () => { ctx.fillStyle = '#d9c9a0'; ctx.beginPath(); ctx.moveTo(-40, -200); ctx.quadraticCurveTo(-56, -120, -30, -110); ctx.lineTo(30, -110); ctx.quadraticCurveTo(56, -120, 40, -200); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#b89a4a'; ctx.fillRect(-26, -212, 52, 14); }, { blur: 6, oy: 3 });
    txt('€', 0, -150, { size: 40, weight: 800, color: '#8f6640', align: 'center' });
  }
  if (tool) { const [hx, hy] = tool; ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(hx - 20, hy - 30); ctx.lineTo(hx + 60, -30); ctx.stroke(); withShadow(ctx, () => { ctx.fillStyle = P.yellow; ctx.fillRect(hx + 20, -40, 90, 28); }, { blur: 6, oy: 3 }); }
  ctx.restore();
}
const owner = (x, y, sc, o = {}) => person(x, y, sc, o);
const DRIVERS = [{ top: '#c45a3a', topDk: '#a8492e', hair: '#2a2a2a', skin: '#e8b48d', legs: '#3a3f4a' }, { top: '#e0b13c', topDk: '#c49a2f', hair: '#7a4a2a', skin: '#f1c9a5', legs: '#4a5a7a' }, { top: '#6a5a9a', topDk: '#574a80', hair: '#c9a46a', skin: '#d9a07a', legs: '#2f3340' }];
/** A flat car, side view; x is the centre, y the ground. */
function carSide(x, y, len, col, flip = false) {
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  const h = len * 0.36;
  withShadow(ctx, () => {
    ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(-len / 2, -h * 0.25); ctx.quadraticCurveTo(-len / 2, -h * 0.62, -len * 0.38, -h * 0.62); ctx.lineTo(-len * 0.24, -h * 0.62);
    ctx.lineTo(-len * 0.12, -h); ctx.lineTo(len * 0.2, -h); ctx.lineTo(len * 0.34, -h * 0.62); ctx.lineTo(len * 0.46, -h * 0.58); ctx.quadraticCurveTo(len / 2, -h * 0.5, len / 2, -h * 0.25);
    ctx.lineTo(len / 2, -h * 0.12); ctx.lineTo(-len / 2, -h * 0.12); ctx.closePath(); ctx.fill();
  }, { blur: 10, oy: 5 });
  ctx.fillStyle = '#d6e8ef'; ctx.beginPath(); ctx.moveTo(-len * 0.1, -h * 0.94); ctx.lineTo(len * 0.04, -h * 0.94); ctx.lineTo(len * 0.04, -h * 0.66); ctx.lineTo(-len * 0.2, -h * 0.66); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(len * 0.08, -h * 0.94); ctx.lineTo(len * 0.18, -h * 0.94); ctx.lineTo(len * 0.29, -h * 0.66); ctx.lineTo(len * 0.08, -h * 0.66); ctx.closePath(); ctx.fill();
  for (const wx of [-len * 0.3, len * 0.3]) { ctx.fillStyle = '#2b2b2b'; ctx.beginPath(); ctx.arc(wx, -h * 0.12, h * 0.26, 0, TAU); ctx.fill(); ctx.fillStyle = '#b9bfc3'; ctx.beginPath(); ctx.arc(wx, -h * 0.12, h * 0.11, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#ffe9a8'; ctx.fillRect(len * 0.46, -h * 0.5, 10, 10);
  ctx.restore();
}
/** A flat car seen from the front, inside a bay. */
function carFront(x, y, w, col) {
  const h = w * 0.62;
  withShadow(ctx, () => {
    ctx.fillStyle = '#2b2b2b'; ctx.fillRect(x - w * 0.44, y - h * 0.14, w * 0.18, h * 0.22); ctx.fillRect(x + w * 0.26, y - h * 0.14, w * 0.18, h * 0.22);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - w * 0.3, y - h * 0.58); ctx.lineTo(x + w * 0.3, y - h * 0.58); ctx.lineTo(x + w * 0.44, y - h * 0.32); ctx.lineTo(x + w * 0.5, y - h * 0.3);
    ctx.lineTo(x + w * 0.5, y - h * 0.04); ctx.lineTo(x - w * 0.5, y - h * 0.04); ctx.lineTo(x - w * 0.5, y - h * 0.3); ctx.lineTo(x - w * 0.44, y - h * 0.32); ctx.closePath(); ctx.fill();
  }, { blur: 8, oy: 4 });
  ctx.fillStyle = '#d6e8ef'; ctx.beginPath(); ctx.moveTo(x - w * 0.26, y - h * 0.53); ctx.lineTo(x + w * 0.26, y - h * 0.53); ctx.lineTo(x + w * 0.36, y - h * 0.34); ctx.lineTo(x - w * 0.36, y - h * 0.34); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff4c8'; ctx.beginPath(); ctx.arc(x - w * 0.36, y - h * 0.19, w * 0.05, 0, TAU); ctx.arc(x + w * 0.36, y - h * 0.19, w * 0.05, 0, TAU); ctx.fill();
}
function foam(x, y, w, a, seed) {
  if (a <= 0) return;
  A(a, () => withShadow(ctx, () => { ctx.fillStyle = '#ffffff'; ctx.beginPath(); for (let i = 0; i < 12; i++) { const r = 10 + rnd(seed + i) * 18; ctx.moveTo(x + (rnd(seed * 3 + i) - 0.5) * w + r, y - rnd(seed * 7 + i) * w * 0.45); ctx.arc(x + (rnd(seed * 3 + i) - 0.5) * w, y - rnd(seed * 7 + i) * w * 0.45, r, 0, TAU); } ctx.fill(); }, { blur: 6, oy: 2, col: 'rgba(60,110,140,0.35)' }));
}

// ---------- the car wash, front view, cut paper; p: progress of each part ----------
const CARCOL = ['#c45a3a', '#4f7fb0', '#e0b13c', '#6aa06a', '#8a6aa8', '#d0d4d6'];
function wash(cx, gy, { bays = 4, bw = 200, hh = 330, p = {}, t = 0, pan = 0, night = 0, frost = 0, closed = 0, label = true } = {}) {
  const Pp = (key) => p[key] ?? 1;
  cx -= pan * 100;
  const w = bays * bw, x0 = cx - w / 2, top = gy - hh;
  // underground: trap and pipes, shown in cut-away while building
  const cut = Math.max(p.trapShow ?? 0, p.pipeShow ?? 0);
  if (cut > 0) A(cut, () => {
    withShadow(ctx, () => { ctx.fillStyle = '#8a6a4a'; tornPath(ctx, x0 - 200, gy + 4, w + 400, 120, 707, { jag: 6, sides: 'b' }); ctx.fill(); });
    if ((p.pipeShow ?? 0) > 0) [[P.water, 30], ['#c8553f', 56], ['#e2b33c', 82]].forEach(([c, d]) => { ctx.fillStyle = c; ctx.fillRect(x0 - 200, gy + d, (w + 330) * (p.pipes ?? 1), 14); });
    if ((p.trapShow ?? 0) > 0) A(p.trap ?? 1, () => withShadow(ctx, () => { ctx.fillStyle = '#5d7182'; ctx.beginPath(); ctx.roundRect(x0 + w + 40, gy + 16, 150, 90, 12); ctx.fill(); ctx.fillStyle = P.water; ctx.fillRect(x0 + w + 52, gy + 50, 126, 44); ctx.fillStyle = '#4a3a2a'; ctx.fillRect(x0 + w + 52, gy + 84, 126, 10); }));
  });
  // the slab
  if (Pp('slab') > 0) A(Pp('slab'), () => withShadow(ctx, () => { ctx.fillStyle = P.slab; ctx.fillRect(x0 - 10, gy - 14, (w + 20) * Pp('slab'), 20); }, { blur: 8, oy: 3 }));
  // back walls of the bays
  if (Pp('walls') > 0) A(Pp('walls'), () => { for (let i = 0; i < bays; i++) { ctx.fillStyle = i % 2 ? '#dfe7ea' : '#d5e0e4'; ctx.fillRect(x0 + i * bw, top + 60, bw, hh - 74); } });
  // cars and foam
  if (Pp('cars') > 0) for (let i = 0; i < bays; i++) {
    if (i === 2 && bays === 4 && !p.full) continue;
    const u = clamp(Pp('cars') * bays - i); if (u <= 0) continue;
    A(u, () => carFront(x0 + i * bw + bw / 2, gy - 12, bw * 0.66, CARCOL[(i + (p.colShift ?? 0)) % CARCOL.length]));
    foam(x0 + i * bw + bw / 2, gy - 50, bw * 0.6, (p.foam ?? 0) * u, i + 3);
  }
  // columns, the roof and its red fascia with the sign
  if (Pp('canopy') > 0) A(Pp('canopy'), () => {
    const dy = (1 - Pp('canopy')) * -80;
    withShadow(ctx, () => {
      for (let i = 0; i <= bays; i++) { ctx.fillStyle = '#e8e2d2'; ctx.fillRect(x0 + i * bw - 9, top + 50 + dy, 18, hh - 62); }
      ctx.fillStyle = P.canopy; ctx.fillRect(x0 - 30, top + dy, w + 60, 46);
      ctx.fillStyle = P.red; ctx.fillRect(x0 - 30, top + 46 + dy, w + 60, 22);
    });
    if (frost > 0) A(frost, () => { ctx.fillStyle = '#fbfbf7'; ctx.beginPath(); ctx.roundRect(x0 - 34, top - 10 + dy, w + 68, 16, 8); ctx.fill(); });
    if (label) { withShadow(ctx, () => { ctx.fillStyle = P.cream; ctx.fillRect(cx - 150, top - 64 + dy, 300, 62); }, { blur: 8, oy: 4 }); txt('SELF WASH', cx, top - 32 + dy, { size: 40, weight: 800, color: P.red, align: 'center' }); }
    if (night > 0) A(night, () => { for (let i = 0; i < bays; i++) { const g = ctx.createLinearGradient(0, top + 68, 0, gy); g.addColorStop(0, 'rgba(255,236,170,0.5)'); g.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = g; ctx.fillRect(x0 + i * bw + 10, top + 68, bw - 20, hh - 80); } });
    // a lance on a boom in each bay
    for (let i = 0; i < bays; i++) { const bx = x0 + i * bw + bw * 0.8; ctx.strokeStyle = '#4a5a66'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx, top + 68 + dy); ctx.lineTo(bx, top + 110 + dy); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, top + 110 + dy); ctx.quadraticCurveTo(bx + 12, gy - hh * 0.35, bx - 6, gy - hh * 0.42); ctx.stroke(); }
  });
  // pay terminals with a coin slot
  if (Pp('terminals') > 0) A(Pp('terminals'), () => { for (let i = 0; i < bays; i++) { const tx = x0 + i * bw + 14, ty = gy - hh * 0.6; withShadow(ctx, () => { ctx.fillStyle = '#f2ecdc'; ctx.beginPath(); ctx.roundRect(tx, ty, 40, 74, 6); ctx.fill(); }, { blur: 6, oy: 3 }); ctx.fillStyle = '#2c2520'; ctx.fillRect(tx + 7, ty + 9, 26, 14); ctx.fillStyle = P.red; ctx.fillRect(tx + 15, ty + 34, 10, 4); ctx.fillStyle = P.water; ctx.fillRect(tx + 9, ty + 48, 22, 12); } });
  // the plant room on the left
  if (Pp('tech') > 0) A(Pp('tech'), () => { const px = x0 - 190, py = gy - 230; withShadow(ctx, () => { ctx.fillStyle = '#efe0c2'; ctx.fillRect(px, py, 160, 230); ctx.fillStyle = P.roof2; ctx.fillRect(px - 10, py - 18, 180, 22); }); ctx.fillStyle = '#7f8c93'; ctx.fillRect(px + 30, py + 70, 60, 160); ctx.fillStyle = '#5d7182'; for (let j = 0; j < 4; j++) ctx.fillRect(px + 104, py + 40 + j * 22, 40, 10); });
  // two vacuum pillars on the right
  if (Pp('vacuums') > 0) A(Pp('vacuums'), () => { for (let j = 0; j < 2; j++) { const vx = x0 + w + 70 + j * 90; withShadow(ctx, () => { ctx.fillStyle = P.yellow; ctx.beginPath(); ctx.roundRect(vx, gy - 170, 44, 170, 10); ctx.fill(); }); ctx.fillStyle = '#2c2520'; ctx.fillRect(vx + 10, gy - 150, 24, 12); ctx.strokeStyle = '#2c2520'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(vx + 22, gy - 170); ctx.quadraticCurveTo(vx + 80, gy - 240, vx + 60, gy - 70); ctx.stroke(); } });
  if (closed > 0) A(closed, () => { strip('CLOSED', cx, gy - hh * 0.5, { kind: 'red', size: 64, u: 1, rot: -0.05 }); });
}

// ---------- the persistent frame: the part card (top left) and the figure note (top right) ----------
const MONTH_KEYS = [];
function partCard(t, n, title, a, months = 0) {
  if (a <= 0) return;
  A(a, () => {
    const x = 100, y = 68, w = 470, h = 132;
    withShadow(ctx, () => { ctx.fillStyle = P.cream; tornPath(ctx, x, y, w, h, 901 + n, { jag: 4 }); ctx.fill(); }, { blur: 12, oy: 6 });
    txt(String(n), x + 26, y + 58, { size: 76, weight: 800, color: P.red });
    txt('/ 9', x + 26 + textW(String(n), { size: 76, weight: 800 }) + 8, y + 76, { size: 34, weight: 700, color: P.inkSoft });
    txt(title, x + 150, y + 50, { size: fit(title, w - 170, 40, { weight: 800 }), weight: 800, color: P.ink });
    for (let i = 0; i < 12; i++) { const on = clamp(months - i); ctx.fillStyle = on > 0 ? (i < 2 || i === 11 ? '#5f9fc0' : P.red) : 'rgba(44,37,32,0.18)'; ctx.globalAlpha *= 1; ctx.fillRect(x + 150 + i * 24, y + 92, 18, 18); }
  });
}
let figPrev = null;
/** The figure that matters now, top right: [label, value string, kind]. */
function figureNote(t, items, a) {
  if (a <= 0) return;
  // the current item: the last one whose time has come; it flips in
  let cur = null, prev = null, u = 1;
  for (const it of items) if (t >= it[0]) { prev = cur; cur = it; u = drop(t, it[0], 0.6); }
  if (!cur) return;
  const val = (it) => (typeof it[2] === 'function' ? it[2](t) : it[2]);
  const colOf = (it) => (it[3] === 'green' ? P.green : it[3] === 'navy' ? P.navy : P.red);
  A(a, () => {
    const w = 440, h = 132, x = 1824 - w, y = 68;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate(0.012);
    withShadow(ctx, () => { ctx.fillStyle = P.cream; tornPath(ctx, -w / 2, -h / 2, w, h, 977, { jag: 4 }); ctx.fill(); }, { blur: 12, oy: 6 });
    ctx.fillStyle = P.tape; ctx.save(); ctx.translate(-w / 2 + 30, -h / 2 + 2); ctx.rotate(-0.5); ctx.fillRect(-30, -12, 60, 24); ctx.restore();
    const show = (it, a, dy) => A(a, () => {
      txt(it[1], 0, -h / 2 + 34, { size: 40, family: NOTE, weight: 700, color: P.inkSoft, align: 'center' });
      const v = val(it);
      txt(v, 0, 24 + dy, { size: fit(v, w - 40, 60, { weight: 800 }), weight: 800, color: colOf(it), align: 'center' });
    });
    if (prev && u < 1) show(prev, 1 - clamp(u * 2), 0);
    show(cur, clamp(u * 2 - 0.4), (1 - Math.min(1, u)) * -16);
    ctx.restore();
  });
}
/** A number that counts from a to b while t goes from t0 to t1. */
const count = (t, t0, t1, a, b, f = eu) => f(lerp(a, b, eio(seg(t, t0, t1))));

// ---------- charts on kraft ----------
function redBar(x, y, w, h, { col = P.red, u = 1, seed = 1, from = 'bottom' } = {}) {
  if (u <= 0 || Math.abs(h) < 1) return;
  const hh = h * u;
  withShadow(ctx, () => { ctx.fillStyle = col; if (from === 'bottom') tornPath(ctx, x, y - hh, w, hh, seed, { jag: 2.5, step: 10, sides: 't' }); else tornPath(ctx, x, y, w, hh, seed, { jag: 2.5, step: 10, sides: 'b' }); ctx.fill(); }, { blur: 10, oy: 5, col: 'rgba(40,20,5,0.4)' });
}

// ======================================================= parts =======================================================
// cold open: the wash on the edge of town, by day and night; the teaser; the title
function partOpen(t) {
  const out = 1 - seg(t, CH[0].at, CH[0].at + 0.8);
  const pan = lerp(-0.6, 0.6, seg(t, 0, CH[0].at));
  const night = Math.sin(Math.PI * seg(t, s('o2', 0.1), e('o2', 0.2)));
  A(out, () => {
    bgTown(t, { pan, night });
    const p = { slab: 1, walls: 1, canopy: drop(t, s('o1', 0.2), 0.9), terminals: fin(t, at('o1', 0.5), 0.5), tech: 1, vacuums: fin(t, at('o1', 0.6), 0.6), cars: eio(seg(t, at('o1', 0.4), at('o2', 0.4))), foam: span(t, at('o2', 0.3), e('o5', 2), 1, 0.6) };
    wash(1000, 900, { p, t, pan, night, bw: 225, hh: 380 });
    // a driver walks to a bay; the owner arrives in o3
    person(lerp(1820, 1640, eio(seg(t, s('o1', 0.5), e('o2', 0)))) - pan * 100, 975, 0.52, { ...DRIVERS[0], t, seed: 3 });
    carSide(lerp(-200, 2200, seg(t, 3, 14)), 1010, 230, '#4f7fb0');
    carSide(lerp(2300, -300, seg(t, 9, 22)), 1060, 240, '#c45a3a', true);
    const ow = drop(t, s('o3', 0.0), 0.8);
    if (ow > 0) A(clamp(ow * 2), () => owner(250 - pan * 100, 990 + (1 - ow) * 30, 0.78, { pose: t > s('o4', 0.5) ? 'think' : 'stand', t, face: t > s('o3', 0.6) && t < s('o4', 0.3) ? 'worried' : 'smile' }));
    A(fin(t, at('o2', 0.35), 0.5) * (1 - seg(t, s('o3', 0), s('o3', 0.5))), () => strip('open day and night', 1000, 400, { kind: 'navy', size: 50 }));
    // o3: the bank, the bills, the taxes
    [['the bank', 0.35], ['the bills', 0.55], ['the taxes', 0.75]].forEach(([w, f], i) => {
      const u = drop(t, at('o3', f), 0.7) * (1 - seg(t, s('o4', 0), s('o4', 0.5)));
      strip(w, 640 + i * 340, 300 + (i % 2) * 40, { kind: 'cream', size: 52, u });
    });
    // o4: the teaser: about €16 an hour
    const tOut = 1 - seg(t, e('o5', 0.3), e('o5', 1.0));
    const tz = drop(t, at('o4', 0.55), 0.8) * tOut;
    strip('≈ €' + Math.round(M.hourly) + ' an hour', 760, 290, { kind: 'red', size: 88, u: tz });
    note('of your own time', 780, 400, { size: 52, u: fin(t, at('o4', 0.8), 0.5) * tOut, paper: true });
    // o5: the bond, earning while you do nothing
    const bd = drop(t, at('o5', 0.3), 0.8) * tOut;
    if (bd > 0) bondPaper(1450, 290, 360, 230, bd, 0.05);
    note('…and your money, on its own?', 1450, 470, { size: 50, u: fin(t, at('o5', 0.6), 0.6) * tOut, paper: true, align: 'center' });
  });
  // the title, over the town, until the first card
  const ti = drop(t, e('o5', 0.4), 1.0);
  if (ti > 0) A(out, () => {
    A(clamp(ti * 2) * 0.35, () => { ctx.fillStyle = P.paper; ctx.fillRect(0, 0, W, H); });
    strip('BOTTOM LINE', W / 2, 250, { kind: 'navy', size: 46, u: ti, rot: -0.02 });
    banner(['What does a car wash', 'really leave you?'], W / 2, 450, { u: ti });
    strip('A self-service wash in Hungary, worked through to the bottom line', W / 2, 700, { kind: 'cream', size: 40, u: drop(t, e('o5', 0.9), 0.8), rot: 0.01 });
  });
}
/** A big yellow paper banner with one or two lines. */
function banner(lines, cx, cy, { u = 1, size = 104, col = P.yellow, fg = P.ink, rot = -0.02, w = null } = {}) {
  if (u <= 0) return;
  const lw = Math.max(...lines.map((l) => textW(l, { size, weight: 800 })));
  const bw = w ?? lw + 120, bh = size * 1.25 * lines.length + 50;
  A(clamp(u * 2.5), () => {
    ctx.save(); ctx.translate(cx, cy + (1 - u) * -70); ctx.rotate(rot);
    withShadow(ctx, () => { ctx.fillStyle = col; tornPath(ctx, -bw / 2, -bh / 2, bw, bh, hash(lines[0]), { jag: 8, step: 16 }); ctx.fill(); }, { blur: 18, oy: 9, col: 'rgba(40,25,10,0.4)' });
    lines.forEach((l, i) => txt(l, 0, -bh / 2 + 25 + size * 0.68 + i * size * 1.25, { size, weight: 800, color: fg, align: 'center' }));
    ctx.fillStyle = P.tape; ctx.save(); ctx.translate(-bw / 2 + 10, -bh / 2 + 6); ctx.rotate(-0.7); ctx.fillRect(-34, -14, 68, 28); ctx.restore();
    ctx.save(); ctx.translate(bw / 2 - 10, -bh / 2 + 6); ctx.rotate(0.7); ctx.fillRect(-34, -14, 68, 28); ctx.restore();
    ctx.restore();
  });
}
/** The state's bond: a paper certificate with a seal. */
function bondPaper(cx, cy, w, h, u = 1, rot = 0.04) {
  if (u <= 0) return;
  A(clamp(u * 2.5), () => {
    ctx.save(); ctx.translate(cx, cy + (1 - u) * -60); ctx.rotate(rot);
    withShadow(ctx, () => { ctx.fillStyle = '#eef0fb'; tornPath(ctx, -w / 2, -h / 2, w, h, 611, { jag: 3 }); ctx.fill(); }, { blur: 16, oy: 8 });
    ctx.strokeStyle = P.navy; ctx.lineWidth = 4; ctx.strokeRect(-w / 2 + 16, -h / 2 + 16, w - 32, h - 32);
    txt('BOND', 0, -h / 2 + 62, { size: 52, weight: 800, color: P.navy, align: 'center', spacing: '4px' });
    for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(36,58,99,0.35)'; ctx.fillRect(-w * 0.32, -h / 2 + 110 + i * 22, w * (0.64 - i * 0.12), 7); }
    ctx.fillStyle = P.red; ctx.beginPath(); ctx.arc(w * 0.3, h * 0.28, Math.min(w, h) * 0.12, 0, TAU); ctx.fill();
    ctx.fillStyle = '#e8b9b2'; ctx.beginPath(); ctx.arc(w * 0.3, h * 0.28, Math.min(w, h) * 0.06, 0, TAU); ctx.fill();
    ctx.restore();
  });
}

// ---------- 1: the plan ----------
const MAPP = (lon, lat) => [300 + (lon - 16.0) * 170, 300 + (48.6 - lat) * 250];
const OUTLINE = [[16.11, 46.87], [16.28, 47.0], [16.45, 47.15], [16.48, 47.4], [16.43, 47.56], [16.64, 47.75], [16.9, 47.7], [17.05, 47.82], [17.16, 48.01],
  [17.6, 47.83], [18.13, 47.76], [18.74, 47.8], [18.87, 47.82], [19.05, 48.05], [19.48, 48.1], [19.75, 48.2], [20.05, 48.17], [20.3, 48.27], [20.55, 48.53],
  [21.12, 48.5], [21.45, 48.57], [21.72, 48.35], [22.15, 48.41], [22.4, 48.25], [22.9, 47.95], [22.7, 47.82], [22.3, 47.7], [22.02, 47.53], [21.95, 47.12],
  [21.65, 46.95], [21.4, 46.62], [21.05, 46.28], [20.7, 46.18], [20.26, 46.12], [19.85, 46.17], [19.4, 46.05], [18.95, 45.95], [18.8, 45.88], [18.45, 45.77],
  [18.15, 45.78], [17.7, 45.9], [17.4, 45.95], [17.15, 46.15], [16.88, 46.36], [16.6, 46.47], [16.38, 46.63]];
const DANUBE = [[17.16, 48.0], [17.6, 47.83], [18.13, 47.76], [18.74, 47.8], [18.95, 47.75], [19.06, 47.6], [19.05, 47.45], [18.95, 47.2], [18.93, 46.95], [18.92, 46.6], [18.85, 46.2], [18.8, 45.88]];
function pin(x, y, col = P.red) { withShadow(ctx, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y - 30, 18, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 10, y - 22); ctx.lineTo(x, y); ctx.lineTo(x + 10, y - 22); ctx.fill(); }, { blur: 8, oy: 5 }); ctx.fillStyle = '#fff3e0'; ctx.beginPath(); ctx.arc(x - 5, y - 35, 5, 0, TAU); ctx.fill(); }
function partPlan(t) {
  // p1: a cut-paper map on cream
  const mp = span(t, s('p1', -1.2), s('p2', 0.6), 0.8, 0.8);
  if (mp > 0) A(mp, () => {
    ctx.drawImage(CV.paper, 0, 0);
    const u = drop(t, s('p1', -0.6), 0.9);
    A(clamp(u * 2), () => {
      ctx.save(); ctx.translate(0, (1 - u) * -50);
      withShadow(ctx, () => { ctx.beginPath(); OUTLINE.forEach(([lo, la], i) => (i ? ctx.lineTo(...MAPP(lo, la)) : ctx.moveTo(...MAPP(lo, la)))); ctx.closePath(); ctx.fillStyle = P.hill1; ctx.fill(); }, { blur: 18, oy: 9 });
      ctx.beginPath(); DANUBE.forEach(([lo, la], i) => (i ? ctx.lineTo(...MAPP(lo, la)) : ctx.moveTo(...MAPP(lo, la)))); ctx.strokeStyle = P.water; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.stroke();
      const bp = MAPP(19.04, 47.5), kp = MAPP(19.69, 46.91);
      pin(bp[0], bp[1], P.navy);
      strip('Budapest', bp[0] - 40, bp[1] - 90, { kind: 'navy', size: 40, align: 'right', u: fin(t, at('p1', 0.1), 0.5) });
      const kk = drop(t, at('p1', 0.3), 0.8);
      if (kk > 0) { A(clamp(kk * 2), () => pin(kp[0], kp[1] + (1 - kk) * -40, P.red)); strip('Kecskemét', kp[0] + 40, kp[1] - 30, { kind: 'navy', size: 52, align: 'left', u: kk }); }
      note('county town on the Great Plain', kp[0] + 40, kp[1] + 50, { size: 44, u: fin(t, at('p1', 0.6), 0.6) });
      ctx.restore();
    });
    note('schematic map', 300, 930, { size: 40 });
  });
  // p2: the site plan, a sheet pinned on kraft
  const sp = span(t, s('p2', 0.0), s('p3', 0.6), 0.8, 0.8);
  if (sp > 0) A(sp, () => {
    ctx.drawImage(CV.kraft, 0, 0);
    const u = drop(t, s('p2', 0.1), 0.9);
    sheet(300, 230, 1080, 640, { u, seed: 31, pins: true, curlSize: 50 });
    if (u > 0) A(clamp(u * 2), () => {
      ctx.save(); ctx.translate(0, (1 - u) * -60);
      const sc = 18, px = 380, py = 320, pw = 50 * sc, ph = 26 * sc;
      ctx.strokeStyle = P.ink; ctx.lineWidth = 3; ctx.setLineDash([12, 8]); ctx.strokeRect(px, py, pw, ph); ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(125,127,130,0.5)'; ctx.fillRect(px - 20, py + ph + 20, pw + 40, 70);
      ctx.fillStyle = '#fff'; for (let xx = px; xx < px + pw; xx += 70) ctx.fillRect(xx, py + ph + 52, 36, 6);
      const bx = px + 8 * sc, by = py + 3 * sc;
      for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(47,79,110,0.25)'; ctx.fillRect(bx + i * 5 * sc + 3, by, 5 * sc - 6, 6 * sc); ctx.strokeStyle = P.canopy; ctx.lineWidth = 3; ctx.strokeRect(bx + i * 5 * sc + 3, by, 5 * sc - 6, 6 * sc); }
      ctx.fillStyle = 'rgba(126,140,147,0.5)'; ctx.fillRect(bx - 4 * sc, by, 3 * sc, 6 * sc);
      for (let j = 0; j < 2; j++) { ctx.strokeStyle = '#c99a2a'; ctx.strokeRect(px + 36 * sc + j * 6 * sc, py + 14 * sc, 5 * sc - 6, 8 * sc); }
      txt('4 bays', bx + 10 * sc, by + 6 * sc + 40, { size: 40, family: NOTE, weight: 700, color: P.ink, align: 'center' });
      txt('vacuums', px + 41.5 * sc, py + 14 * sc - 30, { size: 40, family: NOTE, weight: 700, color: P.ink, align: 'center' });
      txt('50 m', px + pw / 2, py - 30, { size: 40, family: NOTE, weight: 700, color: P.inkSoft, align: 'center' });
      txt('30 m', px + pw + 50, py + ph / 2, { size: 40, family: NOTE, weight: 700, color: P.inkSoft, align: 'center' });
      txt('road', px + pw + 60, py + ph + 56, { size: 40, family: NOTE, weight: 700, color: P.inkSoft });
      note('site plan, diagram', 340, 830, { size: 40 });
      ctx.restore();
    });
    strip(fmt(1500) + ' m²', 1560, 420, { kind: 'red', size: 60, u: drop(t, at('p2', 0.3), 0.7) });
    strip('busy road, edge of town', 1560, 540, { kind: 'cream', size: 40, u: drop(t, at('p2', 0.45), 0.7), maxW: 480 });
    note('Kärcher: at least this much', 1440, 650, { size: 40, u: fin(t, at('p2', 0.75), 0.6), color: P.ink });
    note('for 3 bays with vacuums', 1450, 700, { size: 40, u: fin(t, at('p2', 0.8), 0.6), color: P.ink });
  });
  // p3-p5: the wash in town
  const wt = span(t, s('p3', 0.0), CH[1].at + 1.2, 0.8, 0.8);
  if (wt > 0) A(wt, () => {
    const pan = lerp(-0.5, 0.5, seg(t, s('p3', 0), CH[1].at));
    bgTown(t, { pan });
    const p = { slab: 1, walls: 1, canopy: drop(t, at('p3', 0.05), 0.9), terminals: 1, tech: 1, vacuums: drop(t, at('p3', 0.6), 0.7), cars: eio(seg(t, at('p3', 0.2), at('p4', 0.3))), foam: span(t, at('p4', 0.25), e('p5', 1), 0.6, 0.6), colShift: 1 };
    wash(1000, 900, { p, t, pan, bw: 225, hh: 380 });
    strip('4 bays', 760, 330, { kind: 'navy', size: 52, u: drop(t, at('p3', 0.3), 0.7) * (1 - seg(t, s('p4', 0), s('p4', 0.5))) });
    strip('2 vacuums', 1560, 470, { kind: 'navy', size: 48, u: drop(t, at('p3', 0.7), 0.7) * (1 - seg(t, s('p4', 0), s('p4', 0.5))) });
    strip('we buy the land', 330, 420, { kind: 'cream', size: 44, u: drop(t, at('p3', 0.1), 0.7) * (1 - seg(t, s('p4', 0), s('p4', 0.5))) });
    // p4: paying, and you
    const pay = drop(t, at('p4', 0.0), 0.7) * (1 - seg(t, at('p4', 0.62), at('p4', 0.72)));
    if (pay > 0) { strip('coin', 700, 330, { kind: 'cream', size: 52, u: pay }); strip('card', 930, 310, { kind: 'cream', size: 52, u: pay }); strip('phone', 1170, 335, { kind: 'cream', size: 52, u: pay }); }
    person(lerp(1840, 1660, eio(seg(t, s('p4', 0), at('p4', 0.4)))), 975, 0.52, { ...DRIVERS[1], t, seed: 5 });
    const ow = drop(t, at('p4', 0.55), 0.8);
    if (ow > 0) A(clamp(ow * 2), () => owner(250, 990, 0.78, { pose: 'point', t }));
    strip('your small company', 760, 330, { kind: 'navy', size: 46, u: drop(t, at('p4', 0.65), 0.7) * (1 - seg(t, s('p5', 0), s('p5', 0.4))) });
    strip('+ your day job', 1080, 420, { kind: 'cream', size: 44, u: drop(t, at('p4', 0.8), 0.7) * (1 - seg(t, s('p5', 0), s('p5', 0.4))) });
    // p5: the rate, on a note
    const rt = drop(t, at('p5', 0.0), 0.8);
    if (rt > 0) { sheet(620, 300, 700, 260, { u: rt, seed: 51, rot: -0.015 }); A(clamp(rt * 2), () => { txt('€1 = 369.70 Ft', 970, 380 + (1 - rt) * -60, { size: 72, weight: 800, color: P.red, align: 'center' }); }); note('MNB official rate, 27 November 2026', 700, 480 + (1 - rt) * -60, { size: 44, u: rt, color: P.ink }); }
    note('* = our assumption', 1130, 610, { size: 48, u: fin(t, at('p5', 0.7), 0.6), paper: true });
  });
}

// ---------- 2: the build ----------
const BUILD = [
  ['b2', 0.25, 'land', 'land, 1,500 m²*', 'listings: 7,400–48,000 Ft/m²; we take 25,000', []],
  ['b4', 0.05, 'ground', 'slabs with floor heating', 'builders’ guide: 2.5–5.5 M Ft a bay', ['slab']],
  ['b4', 0.55, 'canopy', 'steel canopy and walls', 'guide: 2.0–3.8 M Ft a bay', ['canopy', 'walls']],
  ['b5', 0.1, 'tech', 'wash technology, 4 bays', 'guide: 25–58 M Ft · a dealer: 2 bays 19.9 M Ft', ['tech', 'terminals']],
  ['b7', 0.62, 'extras', 'vacuums, changer, cameras', 'guide: 4.0–6.7 M Ft', ['vacuums']],
  ['b8', 0.1, 'trap', 'sludge and oil trap', 'guide: 1.2–4.5 M Ft', ['trap']],
  ['b9', 0.05, 'paving', 'driveway and vacuum area', 'guide: 5–15 M Ft', []],
  ['b9', 0.3, 'utility', 'water, power, gas, sewer*', 'guide 3.3–12.4 M Ft + utility fees*', ['pipes']],
  ['b9', 0.5, 'design', 'plans and site supervision', 'guide: 1.3–8.5 M Ft', []],
  ['b9', 0.78, 'stock', 'first stock of chemicals*', 'about two months', []],
];
const buildTime = (i) => at(BUILD[i][0], BUILD[i][1]);
function partBuild(t) {
  const pan = lerp(-0.4, 0.4, seg(t, CH[1].at, CH[2].at));
  bgTown(t, { pan });
  const p = { slab: 0, walls: 0, canopy: 0, terminals: 0, tech: 0, vacuums: 0, cars: 0, trapShow: 0, pipeShow: 0, trap: 0, pipes: 0 };
  BUILD.forEach(([key, f, , , , parts]) => parts.forEach((q) => { p[q] = Math.max(p[q] ?? 0, drop(t, at(key, f), 1.0)); }));
  p.trapShow = span(t, at('b8', 0.1), at('b10', 0.4), 0.6, 0.8); p.pipeShow = span(t, at('b9', 0.3), at('b10', 0.4), 0.6, 0.8);
  p.cars = eio(seg(t, at('b10', 0.4), at('b10', 0.9))); p.foam = 0;
  wash(1000, 900, { p, t, pan, label: p.canopy > 0.5, bw: 225, hh: 380 });
  // a stake with a sign on the empty plot at first
  const plot = 1 - seg(t, at('b4', 0.0), at('b4', 0.3));
  if (plot > 0) A(plot, () => { withShadow(ctx, () => { ctx.fillStyle = '#8f6640'; ctx.fillRect(1500, 700, 14, 220); ctx.fillStyle = P.cream; ctx.fillRect(1410, 640, 200, 90); }); txt('FOR SALE', 1510, 685, { size: 34, weight: 800, color: P.red, align: 'center' }); });
  // b1: what the prices are
  const v = span(t, s('b1', 0.0), at('b2', 0.25), 0.6, 0.5);
  if (v > 0) A(v, () => {
    strip('prices without VAT', 700, 290, { kind: 'cream', size: 54, u: drop(t, at('b1', 0.05), 0.7) });
    strip('the company gets it back', 1120, 380, { kind: 'green', size: 46, u: drop(t, at('b1', 0.3), 0.7) });
    note('builders’ guide 2026 · dealers · listings', 640, 470, { size: 48, u: fin(t, at('b1', 0.6), 0.6), paper: true });
  });
  // the current item: what, how much, the range and its source
  BUILD.forEach(([key, f, ik, title, src], i) => {
    const t0 = buildTime(i), t1 = i + 1 < BUILD.length ? buildTime(i + 1) : s('b10', 0.0);
    const a = span(t, t0, t1 + 0.2, 0.3, 0.4);
    if (a <= 0) return;
    const it = M.inv[ik];
    A(a, () => {
      strip(title, 640, 270, { kind: 'cream', size: 50, u: drop(t, t0, 0.6), align: 'left' });
      strip(eu(it.v), 660, 370, { kind: 'red', size: 70, u: drop(t, t0 + 0.25, 0.6), align: 'left' });
      note(src, 1120, 365, { size: 42, u: fin(t, t0 + 0.4, 0.5), paper: true, rot: 0.015 });
      note('range ' + eu(it.lo) + ' – ' + eu(it.hi), 1120, 440, { size: 42, u: fin(t, t0 + 0.55, 0.5), paper: true, rot: -0.01 });
    });
  });
  // b10: the total
  const tot = span(t, s('b10', 0.0), CH[2].at + 1.0, 0.5, 0.6);
  if (tot > 0) A(tot, () => {
    strip('to open', 980, 240, { kind: 'cream', size: 50, u: drop(t, s('b10', 0.0), 0.6) });
    strip(eu(M.invTotal), 980, 350, { kind: 'red', size: 104, u: drop(t, s('b10', 0.2), 0.8), rot: -0.02 });
    strip('without the land ' + eu(M.noLand), 980, 480, { kind: 'cream', size: 44, u: drop(t, at('b10', 0.45), 0.6) });
    note('guide, 4 bays: ' + ek(M.guideLo) + ' – ' + ek(M.guideHi), 980, 560, { size: 46, u: fin(t, at('b10', 0.6), 0.6), paper: true, align: 'center' });
  });
  note('diagram', 130, 1000, { size: 40 });
}

// ---------- 3: the money: the kitchen table at night ----------
function loanPapers(x, y, u) {
  sheet(x, y, 300, 200, { u, seed: 81, rot: -0.08 });
  sheet(x + 120, y + 30, 300, 200, { u, seed: 83, rot: 0.05 });
  if (u > 0) A(clamp(u * 2), () => { for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(44,37,32,0.3)'; ctx.fillRect(x + 160, y + 70 + i * 26 + (1 - u) * -60, 220 - i * 20, 7); } });
}
function partMoney(t) {
  const pan = lerp(-0.4, 0.4, seg(t, CH[2].at, CH[3].at));
  bgKitchen(t, pan);
  owner(540 - pan * 60, 1006, 1.4, { pose: t < at('m3', 0.5) ? 'think' : 'sit', t, face: t < s('m3') ? 'worried' : 'smile' });
  // the table edge in front of the owner
  ctx.drawImage(CV.kitchen, 0, 760, TW, 320, -100 - pan * 60, 760, TW, 320);
  loanPapers(760 - pan * 60, 800, drop(t, s('m1', 0.2), 0.8));
  // a mug and a calculator
  withShadow(ctx, () => { ctx.fillStyle = '#f2ece0'; ctx.beginPath(); ctx.roundRect(240 - pan * 60, 800, 90, 100, 12); ctx.fill(); ctx.strokeStyle = '#f2ece0'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(334 - pan * 60, 850, 24, -1.2, 1.2); ctx.stroke(); ctx.fillStyle = '#3a3a3a'; ctx.beginPath(); ctx.roundRect(1500 - pan * 60, 840, 130, 170, 12); ctx.fill(); });
  ctx.fillStyle = '#6b4226'; ctx.beginPath(); ctx.ellipse(285 - pan * 60, 808, 38, 8, 0, 0, TAU); ctx.fill(); ctx.fillStyle = P.red; ctx.fillRect(240 - pan * 60, 840, 90, 16);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { ctx.fillStyle = '#d8d0bc'; ctx.fillRect(1516 - pan * 60 + i * 38, 900 + j * 34, 26, 24); }
  ctx.fillStyle = '#b9d7a2'; ctx.fillRect(1516 - pan * 60, 852, 98, 34);
  // m1: own money and the loan
  const m1 = span(t, s('m1', 0.0), s('m5', 0.2), 0.5, 0.6);
  if (m1 > 0) A(m1, () => {
    strip('own money, 30%*', 1050, 260, { kind: 'cream', size: 46, u: drop(t, at('m1', 0.4), 0.7), align: 'left' });
    strip(eu(M.own), 1500, 330, { kind: 'red', size: 60, u: drop(t, at('m1', 0.5), 0.7) });
    strip('borrowed, 70%', 1050, 430, { kind: 'cream', size: 46, u: drop(t, at('m1', 0.8), 0.7), align: 'left' });
    strip(eu(M.loan), 1500, 500, { kind: 'red', size: 60, u: drop(t, at('m1', 0.9), 0.7) });
  });
  // m2-m3: the loan itself
  const ln = span(t, s('m2', 0.0), s('m5', 0.2), 0.5, 0.6);
  if (ln > 0) A(ln, () => {
    strip('Széchenyi Mikrohitel MAX+', 1060, 610, { kind: 'navy', size: 46, u: drop(t, at('m2', 0.4), 0.7), align: 'left' });
    note('state-backed · start-ups can apply', 1080, 690, { size: 44, u: fin(t, at('m2', 0.7), 0.6), color: P.ink });
    strip('fixed 3% a year', 1250, 760, { kind: 'green', size: 50, u: drop(t, at('m3', 0.1), 0.7) });
    strip('up to 10 years', 1610, 790, { kind: 'cream', size: 42, u: drop(t, at('m3', 0.3), 0.7) });
    note('central bank base rate: 5.5%', 1090, 870, { size: 44, u: fin(t, at('m3', 0.55), 0.6), color: P.ink });
    note('security: a mortgage on the site', 1090, 925, { size: 44, u: fin(t, at('m3', 0.8), 0.6), color: P.ink });
  });
  // m5: the repayment plan pinned to the wall
  const rp = span(t, s('m5', 0.0), CH[3].at + 1.0, 0.5, 0.6);
  if (rp > 0) A(rp, () => {
    const u = drop(t, s('m5', 0.1), 0.8);
    sheet(1000, 220, 760, 500, { u, seed: 91, pins: true, rot: 0.01 });
    if (u > 0) A(clamp(u * 2), () => {
      ctx.save(); ctx.translate(0, (1 - u) * -60);
      txt('repayments, year by year', 1380, 280, { size: 40, family: NOTE, weight: 700, color: P.ink, align: 'center' });
      const sc = 300 / M.yearly, base = 660;
      M.sched.forEach((y, i) => {
        const uu = eout(seg(t, at('m5', 0.3) + i * 0.12, at('m5', 0.3) + i * 0.12 + 0.5));
        const x = 1050 + i * 66;
        redBar(x, base, 48, y.p * sc, { col: P.navy, u: uu, seed: 100 + i });
        redBar(x, base - y.p * sc * uu, 48, y.i * sc, { col: P.red, u: uu, seed: 120 + i });
      });
      note('red: interest · blue: paying off', 1380, 700, { size: 40, u: fin(t, at('m5', 0.8), 0.6), color: P.ink, align: 'center' });
      ctx.restore();
    });
    strip(eu(M.yearly) + ' a year', 1380, 800, { kind: 'red', size: 60, u: drop(t, at('m5', 0.35), 0.7) });
    note(fmt(M.monthlyFt) + ' Ft a month, for 10 years', 1380, 890, { size: 46, u: fin(t, at('m5', 0.6), 0.6), color: P.ink, align: 'center' });
  });
}

// ---------- 4: a year of washes ----------
function payTerminal(cx, cy, s2, t, u) {
  A(clamp(u * 2), () => {
    ctx.save(); ctx.translate(cx, cy + (1 - u) * -60); ctx.scale(s2, s2);
    withShadow(ctx, () => { ctx.fillStyle = '#e9e3d3'; ctx.beginPath(); ctx.roundRect(-200, -300, 400, 600, 30); ctx.fill(); }, { blur: 20, oy: 10 });
    ctx.fillStyle = '#1e2a22'; ctx.beginPath(); ctx.roundRect(-160, -250, 320, 130, 14); ctx.fill();
    txt('300', 20, -185, { size: 90, weight: 800, color: '#9be07a', align: 'right' });
    txt('Ft/min', 34, -178, { size: 40, weight: 700, color: '#9be07a' });
    ctx.fillStyle = '#2c2520'; ctx.beginPath(); ctx.roundRect(-30, -70, 60, 12, 6); ctx.fill();
    txt('€ · Ft', 0, -24, { size: 34, weight: 700, color: P.inkSoft, align: 'center' });
    ctx.fillStyle = P.water; ctx.beginPath(); ctx.roundRect(-120, 30, 240, 90, 12); ctx.fill();
    txt('CARD', 0, 76, { size: 40, weight: 800, color: '#fff', align: 'center' });
    [P.red, P.green, P.yellow].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(-90 + i * 90, 200, 34, 0, TAU); ctx.fill(); });
    ctx.restore();
  });
}
function coinFall(x, y0, y1, t0, t, n = 5) {
  for (let i = 0; i < n; i++) { const u = seg(t, t0 + i * 0.35, t0 + i * 0.35 + 0.5); if (u <= 0 || u >= 1) continue; const y = lerp(y0, y1, u * u); withShadow(ctx, () => { ctx.fillStyle = '#d9b44a'; ctx.beginPath(); ctx.ellipse(x, y, 26, 26 * Math.abs(Math.cos(u * 8)), 0, 0, TAU); ctx.fill(); }, { blur: 6, oy: 3 }); }
}
const MONTH_ICON = ['frost', 'frost', 'flower', 'flower', 'flower', 'rain', 'sun', 'sun', null, null, null, 'frost'];
function monthIcon(kind, x, y) {
  if (kind === 'frost') { ctx.strokeStyle = '#4f8fb0'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 22, y - Math.sin(a) * 22); ctx.lineTo(x + Math.cos(a) * 22, y + Math.sin(a) * 22); ctx.stroke(); } ctx.lineCap = 'butt'; }
  else if (kind === 'flower') withShadow(ctx, () => { ctx.fillStyle = '#e78aa0'; for (let i = 0; i < 5; i++) { const a = i * TAU / 5; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 12, y + Math.sin(a) * 12, 10, 0, TAU); ctx.fill(); } ctx.fillStyle = P.yellow; ctx.beginPath(); ctx.arc(x, y, 8, 0, TAU); ctx.fill(); }, { blur: 4, oy: 2 });
  else if (kind === 'rain') withShadow(ctx, () => { ctx.fillStyle = '#dfe6ea'; ctx.beginPath(); ctx.arc(x - 14, y, 16, 0, TAU); ctx.arc(x + 8, y - 8, 20, 0, TAU); ctx.arc(x + 26, y, 14, 0, TAU); ctx.fill(); ctx.fillStyle = P.water; for (let i = 0; i < 3; i++) ctx.fillRect(x - 16 + i * 16, y + 20, 5, 14); }, { blur: 4, oy: 2 });
  else if (kind === 'sun') withShadow(ctx, () => { ctx.fillStyle = P.yellow; ctx.beginPath(); ctx.arc(x, y, 20, 0, TAU); ctx.fill(); }, { blur: 4, oy: 2 });
}
function monthsLit(t) { return 12 * eio(seg(t, s('y5', -0.3), s('y5', -0.3) + 12 * 0.33)); }
function partYear(t) {
  // y1-y2: at the pay terminal
  const pt = span(t, CH[3].at + 2.0, e('y2', 0.6), 0.6, 0.6);
  if (pt > 0) A(pt, () => {
    bgTown(t, { pan: lerp(-0.3, 0.3, seg(t, CH[3].at, e('y2'))) });
    A(0.5, () => { ctx.fillStyle = P.paper; ctx.fillRect(0, 0, W, H); });
    payTerminal(520, 600, 1.0, t, drop(t, s('y1', -0.4), 0.8));
    coinFall(520, 140, 520, at('y2', 0.2), t, 6);
    note('usual range: 100–300 Ft a minute', 900, 330, { size: 48, u: fin(t, at('y1', 0.55), 0.6), color: P.ink });
    strip(M.minutes + ' minutes*', 1060, 470, { kind: 'cream', size: 54, u: drop(t, at('y2', 0.25), 0.7) });
    strip('= ' + fmt(M.perWashFt) + ' Ft a wash', 1300, 580, { kind: 'red', size: 60, u: drop(t, at('y2', 0.5), 0.7) });
    strip('1 in 3 also vacuums: +500 Ft*', 1180, 720, { kind: 'cream', size: 44, u: drop(t, at('y2', 0.8), 0.7) });
  });
  // y3: the plan's 26 against our 12, on kraft
  const hm = span(t, s('y3', -0.2), e('y3', 0.4), 0.6, 0.6);
  if (hm > 0) A(hm, () => {
    ctx.drawImage(CV.kraft, 0, 0);
    strip('cars a bay a day', 960, 260, { kind: 'cream', size: 54, u: drop(t, s('y3', 0), 0.6) });
    const base = 900, sc = 19;
    [[26, 'Gyöngyös plan, 2023', 'navy', 0.2, 600, P.navy], [12, 'our model*', 'red', 0.65, 1320, P.red]].forEach(([v, l, kind, f, x, col]) => {
      const u = eout(seg(t, at('y3', f), at('y3', f) + 0.8));
      redBar(x - 110, base, 220, v * sc, { col, u, seed: v });
      strip(String(v), x, base - v * sc * u - 60, { kind, size: 64, u: drop(t, at('y3', f) + 0.4, 0.6) });
      strip(l, x, base + 60, { kind: 'cream', size: 42, u: drop(t, at('y3', f), 0.6) });
    });
  });
  // y4: a January morning in frost
  const fr = span(t, s('y4', -0.2), e('y4', 0.5), 0.6, 0.6);
  if (fr > 0) A(fr, () => {
    const pan = lerp(-0.3, 0.3, seg(t, s('y4'), e('y4')));
    bgTown(t, { pan, winter: 1 });
    wash(1000, 900, { p: { cars: 0.25, full: true, foam: 0 }, t, pan, frost: 1, bw: 225, hh: 380 });
    for (let i = 0; i < 40; i++) { const x = (rnd(i) * W + t * 20) % W, y = (rnd(i + 9) * H + t * 60 * (0.5 + rnd(i))) % H; ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(x, y, 3 + rnd(i) * 3, 0, TAU); ctx.fill(); }
    strip('January', 640, 290, { kind: 'navy', size: 56, u: drop(t, at('y4', 0.2), 0.7) });
    strip('≈ ' + Math.round(M.months[0].perBay) + ' cars a bay a day', 1000, 380, { kind: 'red', size: 60, u: drop(t, at('y4', 0.4), 0.7) });
  });
  // y5-y6: the months on kraft, left to right
  const mc = span(t, s('y5', -0.4), s('y7', 0.6), 0.6, 0.6);
  if (mc > 0) A(mc, () => {
    ctx.drawImage(CV.kraft, 0, 0);
    const X0 = 170, X1 = 1750, base = 880, cw = (X1 - X0) / 12, sc = 30;
    const toE = fin(t, at('y6', 0.15), 0.8);
    strip(toE < 0.5 ? 'cars a bay a day*' : 'takings a month, with VAT', X0, 250, { kind: 'cream', size: 48, u: drop(t, s('y5', -0.3), 0.6), align: 'left' });
    M.months.forEach((m, i) => {
      const t0 = s('y5', -0.3) + i * 0.33, u = eout(seg(t, t0, t0 + 0.7));
      const x = X0 + i * cw + 16, bw = cw - 32, h = m.perBay * sc;
      redBar(x, base, bw, h, { col: i < 2 || i === 11 ? '#5f9fc0' : P.red, u, seed: 200 + i });
      if (u > 0) A(clamp(u * 2), () => {
        txt(m.m, x + bw / 2, base + 40, { size: 38, weight: 700, color: '#3a2615', align: 'center' });
        A(1 - toE, () => txt(m.perBay.toFixed(0), x + bw / 2, base - h * u - 32, { size: 40, weight: 800, color: '#fff7e6', align: 'center' }));
        A(toE, () => txt(ek(m.gross), x + bw / 2, base - h * u - 32, { size: 36, weight: 800, color: '#fff7e6', align: 'center' }));
        if (MONTH_ICON[i]) A(fin(t, t0 + 0.3, 0.4), () => monthIcon(MONTH_ICON[i], x + bw / 2, base - h - 100));
      });
    });
    strip(fmt(Math.round(M.washes / 100) * 100) + ' washes', 1080, 250, { kind: 'cream', size: 46, u: drop(t, at('y6', 0.45), 0.6) });
    strip(eu(M.gross), 1500, 250, { kind: 'red', size: 60, u: drop(t, at('y6', 0.6), 0.7) });
  });
  // y7-y8: the VAT inside the price: the takings torn in two
  const vt = span(t, s('y7', 0.0), CH[4].at + 1.0, 0.6, 0.6);
  if (vt > 0) A(vt, () => {
    ctx.drawImage(CV.paper, 0, 0);
    const X = 200, Wd = 1500, Y = 420, Hh = 220, f = M.net / M.gross, u = eio(seg(t, at('y7', 0.2), at('y7', 0.6)));
    strip('takings ' + eu(M.gross), X, 280, { kind: 'cream', size: 48, u: drop(t, s('y7', 0.0), 0.6), align: 'left' });
    withShadow(ctx, () => { ctx.fillStyle = P.green; tornPath(ctx, X, Y, Wd * f, Hh, 301, { jag: 3, sides: 'tbr' }); ctx.fill(); }, { blur: 16, oy: 8 });
    const off = u * 90;
    withShadow(ctx, () => { ctx.fillStyle = P.red; tornPath(ctx, X + Wd * f + 10 + off, Y + off * 0.6, Wd * (1 - f), Hh, 303, { jag: 3, sides: 'tbl' }); ctx.fill(); }, { blur: 16, oy: 8 });
    txt('VAT 27%', X + Wd * f + 10 + off + Wd * (1 - f) / 2, Y + Hh / 2 + off * 0.6 - 26, { size: 48, weight: 800, color: '#fff7e6', align: 'center' });
    txt(eu(-M.vat), X + Wd * f + 10 + off + Wd * (1 - f) / 2, Y + Hh / 2 + off * 0.6 + 30, { size: 48, weight: 800, color: '#fff7e6', align: 'center' });
    strip('to the tax office', X + Wd * f + 40 + off + Wd * (1 - f) / 2, Y + Hh + 110, { kind: 'navy', size: 42, u: drop(t, at('y7', 0.65), 0.6) });
    const n = fin(t, at('y8', 0.1), 0.6);
    A(n, () => { txt(eu(M.net), X + Wd * f / 2, Y + Hh / 2 - 10, { size: 96, weight: 800, color: '#fff7e6', align: 'center' }); });
    strip('real takings', X + Wd * f / 2, Y + Hh + 70, { kind: 'green', size: 48, u: drop(t, at('y8', 0.3), 0.6) });
  });
}

// ---------- 5: running costs, in the plant room ----------
const COSTS = [['water', 'water and sewage', 'r3', 0.3], ['power', 'electricity', 'r4', 0.15], ['gas', 'gas, hot water', 'r4', 0.7], ['chem', 'chemicals*', 'r5', 0.6], ['card', 'cards, data link', 'r6', 0.2], ['maint', 'repairs*', 'r6', 0.7], ['other', 'insurance, cleaning…*', 'r7', 0.5], ['you', 'your time', 'r8', 0.35]];
const otherCosts = () => M.costs.ins + M.costs.clean + M.costs.sec + M.costs.acct + M.costs.other;
function partCosts(t) {
  const pan = lerp(-0.4, 0.4, seg(t, CH[4].at, CH[5].at));
  bgPlant(t, pan);
  // the owner refills a can, then cleans
  const cleaning = t > at('r8', 0.0);
  owner(cleaning ? 900 - pan * 60 : 760 - pan * 60, 1010, 0.82, { pose: cleaning ? 'clean' : 'carry', t, face: 'smile' });
  // r1-r2: water and its tariff
  const wa = span(t, s('r1', -0.3), s('r3', 0.6), 0.6, 0.6);
  if (wa > 0) A(wa, () => {
    const u = drop(t, s('r1', 0.1), 0.8);
    A(clamp(u * 2), () => withShadow(ctx, () => { ctx.save(); ctx.translate(1400, 380 + (1 - u) * -60); ctx.fillStyle = P.water; ctx.beginPath(); ctx.moveTo(0, -150); ctx.bezierCurveTo(20, -90, 100, -30, 100, 30); ctx.arc(0, 30, 100, 0, Math.PI); ctx.bezierCurveTo(-100, -30, -20, -90, 0, -150); ctx.fill(); txt('80 L', 0, 40, { size: 72, weight: 800, color: '#fff7e6', align: 'center' }); ctx.restore(); }));
    note('a wash (Kärcher)', 1400, 560, { size: 48, u: fin(t, at('r1', 0.5), 0.6), color: P.ink, align: 'center' });
    const tf = drop(t, at('r2', 0.1), 0.8);
    sheet(1180, 620, 600, 290, { u: tf, seed: 113, rot: -0.01 });
    if (tf > 0) A(clamp(tf * 2), () => {
      ctx.save(); ctx.translate(0, (1 - tf) * -60);
      txt('non-household tariff, from July', 1480, 670, { size: 40, family: NOTE, weight: 700, color: P.ink, align: 'center' });
      txt('water', 1220, 750, { size: 44, weight: 700 }); txt('623 Ft/m³', 1750, 750, { size: 48, weight: 800, color: P.red, align: 'right' });
      txt('sewage', 1220, 830, { size: 44, weight: 700 }); txt('954 Ft/m³', 1750, 830, { size: 48, weight: 800, color: P.red, align: 'right' });
      ctx.restore();
    });
  });
  // r3-r8: the list of costs, stuck on one by one
  const ls = span(t, s('r3', 0.2), at('r9', 0.45), 0.4, 0.6);
  if (ls > 0) A(ls, () => {
    const X = 1290, Y0 = 250, row = 92;
    COSTS.forEach(([key, label, line, f], i) => {
      const t0 = at(line, f), u = drop(t, t0, 0.6);
      if (u <= 0) return;
      const v = key === 'other' ? otherCosts() : M.costs[key];
      strip(label, X, Y0 + i * row, { kind: 'cream', size: 40, u, align: 'right', maxW: 520 });
      strip(key === 'you' ? '€0' : eu(-v), X + 24, Y0 + i * row, { kind: key === 'you' ? 'green' : 'red', size: 44, u: drop(t, t0 + 0.2, 0.6), align: 'left' });
    });
  });
  // r9: what is left
  const lf = span(t, at('r9', 0.4), CH[5].at + 1.0, 0.5, 0.6);
  if (lf > 0) A(lf, () => {
    strip('running costs', 1380, 330, { kind: 'cream', size: 50, u: drop(t, at('r9', 0.4), 0.6) });
    strip(eu(-M.running) + ' a year', 1380, 430, { kind: 'red', size: 66, u: drop(t, at('r9', 0.5), 0.6) });
    strip('left: ' + eu(M.ebitda), 1380, 590, { kind: 'green', size: 66, u: drop(t, at('r9', 0.7), 0.6) });
    note('before the loan, the wear and the taxes', 1380, 690, { size: 46, u: fin(t, at('r9', 0.85), 0.6), color: P.ink, align: 'center' });
  });
}

// ---------- 6: the bottom line ----------
function pinnedReceipt(t, x, y, lines, u) {
  if (u <= 0) return;
  const w = 500, h = 100 + lines.length * 56;
  A(clamp(u * 2.5), () => {
    ctx.save(); ctx.translate(x + w / 2, y + h / 2 + (1 - u) * -60); ctx.rotate(0.02);
    withShadow(ctx, () => { ctx.fillStyle = '#fbf6ea'; tornPath(ctx, -w / 2, -h / 2, w, h, 777, { jag: 6, step: 12, sides: 'tb' }); ctx.fill(); }, { blur: 14, oy: 7 });
    ctx.fillStyle = P.red; ctx.beginPath(); ctx.arc(0, -h / 2 + 20, 10, 0, TAU); ctx.fill();
    txt('A TYPICAL YEAR', 0, -h / 2 + 62, { size: 34, weight: 800, color: P.inkSoft, align: 'center', spacing: '2px' });
    lines.forEach(([l, v, col, t0], i) => {
      const uu = fin(t, t0, 0.4); if (uu <= 0) return;
      A(uu, () => { const yy = -h / 2 + 118 + i * 56, vw = textW(v, { size: 36, weight: 800 }); txt(l, -w / 2 + 24, yy, { size: fit(l, w - 64 - vw, 34, { weight: 600 }), weight: 600 }); txt(v, w / 2 - 24, yy, { size: 36, weight: 800, color: col, align: 'right' }); if (i === lines.length - 1) { ctx.fillStyle = P.ink; ctx.fillRect(-w / 2 + 24, yy - 34, w - 48, 3); } });
    });
    ctx.restore();
  });
}
function partBottom(t) {
  // t1-t8: the waterfall on kraft, with a pinned receipt
  const wfA = span(t, CH[5].at + 2.0, at('t9', 0.05), 0.6, 0.6);
  if (wfA > 0) A(wfA, () => {
    ctx.drawImage(CV.kraft, 0, 0);
    const X0 = 150, BW = 128, GAP = 34, BASE = 900, SC = 520 / 42000;
    const steps = [['left', M.ebitda, 'start', 't1', 0.0], ['local tax', -M.hipa, 'down', 't1', 0.6], ['wear*', -M.dep, 'down', 't2', 0.5], ['interest', -M.interest, 'down', 't3', 0.25], ['corp. tax', -M.tao, 'down', 't5', 0.3], ['div. taxes', -(M.pit + M.szocho), 'down', 't6', 0.5], ['yours', M.yours, 'end', 't8', 0.45]];
    let level = 0;
    steps.forEach(([label, v, kind, key, f], i) => {
      const u = eio(seg(t, at(key, f), at(key, f) + 0.8)), x = X0 + i * (BW + GAP);
      let top, bot;
      if (kind === 'start') { top = v; bot = 0; level = v; } else if (kind === 'end') { top = v; bot = 0; } else { top = level; bot = level + v; level = bot; }
      if (u <= 0) return;
      const yT = BASE - top * SC, yB = BASE - bot * SC;
      if (kind === 'down') redBar(x, yT, BW, yB - yT, { u, seed: 300 + i, from: 'top' });
      else redBar(x, BASE, BW, yB - yT, { col: P.green, u, seed: 300 + i });
      A(clamp(u * 2), () => {
        txt(label, x + BW / 2, BASE + 42, { size: fit(label, BW + GAP - 6, 34, { weight: 700 }), weight: 700, color: '#3a2615', align: 'center' });
        const vy = kind === 'down' ? yT + (yB - yT) * u + 40 : yT - 40;
        strip(eu(v), x + BW / 2, Math.min(vy, BASE - 30), { kind: kind === 'down' ? 'red' : 'green', size: 34, u: 1, tape: false, maxW: BW + GAP + 20 });
      });
    });
    const pf = drop(t, at('t3', 0.75), 0.6);
    strip('profit ' + eu(M.pbt), X0 + 4 * (BW + GAP) + BW / 2, BASE - M.pbt * SC - 120, { kind: 'cream', size: 40, u: pf });
    // the corporate tax or KIVA, the dividend taxes
    const kv = span(t, s('t4', 0.0), e('t5', 0.3), 0.5, 0.5);
    if (kv > 0) A(kv, () => {
      strip('corporate tax: 9% of profit → ' + eu(M.tao), 560, 250, { kind: 'cream', size: 38, u: drop(t, at('t4', 0.05), 0.6), align: 'left' });
      strip('KIVA: 10% of the payout → ' + eu(M.kiva), 560, 340, { kind: 'cream', size: 38, u: drop(t, at('t4', 0.45), 0.6), align: 'left' });
      note('no staff: about the same', 700, 420, { size: 46, u: fin(t, at('t4', 0.75), 0.5), color: '#2a1a0a' });
    });
    const dv = span(t, s('t6', 0.0), e('t7', 0.4), 0.5, 0.5);
    if (dv > 0) A(dv, () => {
      strip('on the dividend', 640, 230, { kind: 'cream', size: 44, u: drop(t, at('t6', 0.05), 0.6), align: 'left' });
      strip('15% income tax', 640, 320, { kind: 'red', size: 44, u: drop(t, at('t6', 0.2), 0.6), align: 'left' });
      strip('13% social contribution tax', 640, 410, { kind: 'red', size: 44, u: drop(t, at('t6', 0.4), 0.6), align: 'left' });
      note('until your income reaches 7.7 M Ft', 660, 490, { size: 44, u: fin(t, at('t6', 0.7), 0.5), color: '#2a1a0a' });
      strip('wash your only job? +' + eu(M.onlyJob) + ' a year', 880, 570, { kind: 'yellow', size: 40, u: drop(t, at('t7', 0.4), 0.6) });
    });
    pinnedReceipt(t, 1300, 240, [
      ['takings', eu(M.gross), P.ink, at('t1', 0.1)], ['VAT', eu(-M.vat), P.red, at('t1', 0.2)], ['running costs', eu(-M.running), P.red, at('t1', 0.3)],
      ['wear, interest, tax', eu(-(M.hipa + M.dep + M.interest)), P.red, at('t3', 0.5)], ['company tax', eu(-M.tao), P.red, at('t5', 0.4)],
      ['dividend taxes', eu(-(M.pit + M.szocho)), P.red, at('t6', 0.6)], ['YOURS', eu(M.yours), P.green, at('t8', 0.5)],
    ], drop(t, at('t1', 0.0), 0.8));
  });
  // t8: the bottom line, big
  strip(eu(M.yours) + ' a year', 960, 160, { kind: 'green', size: 72, u: drop(t, at('t8', 0.55), 0.7) * (1 - seg(t, at('t9', 0.0), at('t9', 0.1))) });
  // t9-t11: the owner's hours, at dusk
  const hr = span(t, at('t9', 0.0), CH[6].at + 1.0, 0.6, 0.6);
  if (hr > 0) A(hr, () => {
    const pan = lerp(-0.3, 0.3, seg(t, s('t9'), CH[6].at));
    bgTown(t, { pan, dusk: 1 });
    wash(1380, 900, { p: { cars: 0.5, foam: 0.6, colShift: 2 }, t, pan, night: 0.3, bw: 170, hh: 320 });
    owner(250 - pan * 100, 1000, 0.8, { pose: t < s('t10') ? 'carry' : 'happy', t });
    sheet(470, 210, 640, 520, { u: drop(t, at('t9', 0.0), 0.7), seed: 131, rot: -0.012, pins: true });
    strip(eu(M.yours) + ' a year', 790, 270, { kind: 'green', size: 56, u: drop(t, at('t9', 0.05), 0.6) });
    ['coins', 'cleaning', 'refilling', 'jams'].forEach((w, i) => strip(w, 600 + (i % 2) * 260, 380 + Math.floor(i / 2) * 80, { kind: 'cream', size: 44, u: drop(t, at('t9', 0.3 + i * 0.12), 0.6) }));
    note('2 hours a day* = ' + fmt(M.hours) + ' h a year', 520, 560, { size: 46, u: fin(t, at('t9', 0.2), 0.6), color: P.ink });
    strip('€' + dec(M.hourly, 2) + ' an hour', 790, 650, { kind: 'green', size: 66, u: drop(t, at('t10', 0.4), 0.8) });
    note(fmt(M.hourlyFt) + ' Ft', 1060, 720, { size: 46, u: fin(t, at('t10', 0.7), 0.6), paper: true });
    const cs = fin(t, at('t11', 0.15), 0.6);
    if (cs > 0) {
      sheet(470, 760, 900, 200, { u: drop(t, at('t11', 0.1), 0.7), seed: 141, rot: -0.01 });
      A(cs, () => {
        txt('while the loan runs', 510, 805, { size: 44, family: NOTE, weight: 700, color: P.ink });
        const f = Math.max(0.05, M.cash / M.after), bw = 820;
        redBar(510, 840, bw * f, 50, { col: P.green, u: 1, seed: 151, from: 'top' }); redBar(510 + bw * f + 6, 840, bw * (1 - f) - 6, 50, { col: P.navy, u: 1, seed: 153, from: 'top' });
        txt('cash ' + eu(M.cash), 520, 925, { size: 40, weight: 800, color: P.green });
        txt('pays off the loan', 510 + bw, 925, { size: 40, weight: 800, color: P.navy, align: 'right' });
      });
    }
  });
}

// ---------- 7: against the bond ----------
function partBond(t) {
  ctx.drawImage(CV.kraft, 0, 0);
  const cardW = 600, cardH = 640, LX = 180, RX = 1140, TOP = 250;
  const lu = drop(t, s('g1', 0.2), 0.8), ru = drop(t, s('g1', 0.5), 0.8);
  sheet(LX, TOP, cardW, cardH, { u: lu, seed: 171, rot: -0.015, curlSize: 50 });
  sheet(RX, TOP, cardW, cardH, { u: ru, seed: 173, rot: 0.015, col: '#eef0fb', curlSize: 50 });
  if (lu > 0) A(clamp(lu * 2), () => {
    ctx.save(); ctx.translate(0, (1 - lu) * -60);
    strip('CAR WASH', LX + cardW / 2, TOP + 60, { kind: 'navy', size: 50 });
    // a small wash on the card
    ctx.save(); ctx.translate(LX + cardW / 2, TOP + 330); ctx.scale(0.36, 0.36); ctx.translate(-980, -900);
    wash(980, 900, { p: { cars: 1, foam: 0.6 }, t, label: false }); ctx.restore();
    txt('your money ' + eu(M.own), LX + cardW / 2, TOP + 400, { size: 38, weight: 700, color: P.inkSoft, align: 'center' });
    txt('loan, risk, your time', LX + cardW / 2, TOP + 450, { size: 40, family: NOTE, weight: 700, color: P.ink, align: 'center' });
    ctx.restore();
  });
  if (ru > 0) A(clamp(ru * 2), () => {
    ctx.save(); ctx.translate(0, (1 - ru) * -60);
    strip('BOND', RX + cardW / 2, TOP + 60, { kind: 'navy', size: 50 });
    bondPaper(RX + cardW / 2, TOP + 220, 280, 170, 1, -0.03);
    txt('your money ' + eu(M.own), RX + cardW / 2, TOP + 400, { size: 38, weight: 700, color: P.inkSoft, align: 'center' });
    A(fin(t, at('g2', 0.1), 0.6), () => { txt('MÁP Plusz 2031/M6', RX + cardW / 2, TOP + 452, { size: 40, weight: 800, color: P.navy, align: 'center' }); txt('5 years, 5.00% rising to 6.00%', RX + cardW / 2, TOP + 500, { size: 40, family: NOTE, weight: 700, color: P.ink, align: 'center' }); });
    A(fin(t, at('g3', 0.1), 0.6), () => txt('yield 5.47% · tax-free · ÁKK', RX + cardW / 2, TOP + 548, { size: 40, family: NOTE, weight: 700, color: P.ink, align: 'center' }));
    ctx.restore();
  });
  // g4-g5: their years, on strips
  strip(eu(M.bond) + ' a year', RX + cardW / 2, TOP + cardH + 10, { kind: 'green', size: 56, u: drop(t, at('g4', 0.3), 0.7) });
  strip('0 hours', RX + cardW / 2 + 190, TOP + cardH + 100, { kind: 'cream', size: 42, u: drop(t, at('g4', 0.6), 0.7) });
  strip(eu(M.yours) + ' a year', LX + cardW / 2, TOP + cardH + 10, { kind: 'green', size: 56, u: drop(t, at('g5', 0.05), 0.7) });
  strip(fmt(M.hours) + ' hours', LX + cardW / 2 - 190, TOP + cardH + 100, { kind: 'red', size: 42, u: drop(t, at('g5', 0.2), 0.7) });
  // the owner between the two, weighing them up
  const ow = drop(t, s('g1', 0.8), 0.8);
  if (ow > 0) A(clamp(ow * 2), () => owner(960, 1000, 0.7, { pose: t > at('g5', 0.6) ? 'point' : 'think', t, face: t > at('g5', 0.6) ? 'smile' : 'neutral' }));
  // what the work earns
  const wk = drop(t, at('g5', 0.55), 0.8);
  if (wk > 0) {
    strip('your work earns +' + eu(M.extra), 960, 160, { kind: 'cream', size: 46, u: wk });
    strip('€' + dec(M.extraHourly, 2) + ' an hour', 960, 245, { kind: 'green', size: 60, u: drop(t, at('g5', 0.75), 0.7) });
  }
  note('minimum wage after tax:', 650, 945, { size: 42, u: fin(t, at('g6', 0.1), 0.6), color: '#2a1a0a', align: 'center' });
  note('€' + dec(M.minNetHour, 2) + ' an hour', 650, 988, { size: 42, u: fin(t, at('g6', 0.1), 0.6), color: '#2a1a0a', align: 'center' });
}

// ---------- 8: stress test ----------
function partStress(t) {
  ctx.drawImage(CV.kraft, 0, 0);
  const X0 = 620, sc = 900 / 13000, Y0 = 280, row = 120;
  strip('what you keep a year', 960, 180, { kind: 'cream', size: 48, u: drop(t, s('x1', -0.6), 0.7) });
  const rows = [['our model', M.yours, null, 0], ['loan +2 points', M.stress.rate, 'x1', 0.5], ['takings −20%', M.stress.takings, 'x2', 0.6], ['forint −10%', M.stress.fx, 'x3', 0.6], ['energy +50%', M.stress.energy, 'x4', 0.5]];
  rows.forEach(([label, v, key, f], i) => {
    const u = key ? eout(seg(t, at(key, f), at(key, f) + 0.8)) : fin(t, s('x1', -0.4), 0.6);
    if (u <= 0) return;
    const y = Y0 + i * row, low = v < M.bond;
    strip(label, X0 - 30, y, { kind: i === 0 ? 'green' : 'cream', size: 42, u: drop(t, key ? at(key, f) : s('x1', -0.4), 0.6), align: 'right' });
    withShadow(ctx, () => { ctx.fillStyle = i === 0 ? P.green : P.red; tornPath(ctx, X0, y - 34, v * sc * u, 68, 400 + i, { jag: 2.5, step: 10, sides: 'r' }); ctx.fill(); }, { blur: 10, oy: 5, col: 'rgba(40,20,5,0.4)' });
    const lx = low ? X0 + M.bond * sc + 24 : X0 + v * sc * u + 20;
    A(u, () => txt(eu(v), lx, y, { size: 46, weight: 800, color: '#fff7e6' }));
    if (low && u > 0.9) note('less than the bond', lx + 210, y + 4, { size: 44, color: '#2a1a0a', u: fin(t, at(key, f) + 0.8, 0.5) });
  });
  const bx = X0 + M.bond * sc;
  A(fin(t, s('x1', -0.2), 0.6), () => { tapeLine(bx, Y0 - 70, bx, Y0 + 4 * row + 60); strip('bond ' + eu(M.bond), bx, Y0 + 4 * row + 110, { kind: 'navy', size: 40, u: 1 }); });
  // x5: drought
  const dg = span(t, s('x5', 0.0), CH[8].at + 1.0, 0.5, 0.6);
  if (dg > 0) A(dg, () => {
    ctx.drawImage(CV.paper, 0, 0);
    const pan = lerp(-0.3, 0.3, seg(t, s('x5'), CH[8].at));
    bgTown(t, { pan, dusk: 0.6 });
    wash(1000, 900, { p: { cars: 0 }, t, pan, closed: fin(t, at('x5', 0.4), 0.6), bw: 225, hh: 380 });
    withShadow(ctx, () => { ctx.fillStyle = '#f3a73a'; ctx.beginPath(); ctx.arc(1600, 200, 70, 0, TAU); ctx.fill(); });
    strip('August 2026', 560, 250, { kind: 'navy', size: 48, u: drop(t, at('x5', 0.2), 0.6) });
    strip('OMV shut its 130 washes', 760, 340, { kind: 'cream', size: 48, u: drop(t, at('x5', 0.45), 0.6) });
    note('amid a water shortage (Autonavigator)', 540, 420, { size: 46, u: fin(t, at('x5', 0.7), 0.6), paper: true });
    // x6: it all comes down to the cars
    const cq = seg(t, s('x6', 0.0), e('x6', 1.5));
    for (let i = 0; i < 6; i++) carSide(lerp(-300 - i * 300, 2300 - i * 300, cq), 1010, 230, CARCOL[i % CARCOL.length]);
    strip('the number of cars', 1400, 300, { kind: 'red', size: 64, u: drop(t, at('x6', 0.3), 0.7) });
  });
}

// ---------- 9: what would work ----------
function partWorks(t) {
  // w1-w3: the cars-a-day curve as a red thread on kraft
  const ch = span(t, CH[8].at + 2.0, at('w4', 0.1), 0.6, 0.6);
  if (ch > 0) A(ch, () => {
    ctx.drawImage(CV.kraft, 0, 0);
    const X0 = 260, X1 = 1700, Y0 = 880, Y1 = 300, xmin = 6, xmax = 20, ymin = -10000, ymax = 40000;
    const PX = (x) => lerp(X0, X1, (x - xmin) / (xmax - xmin)), PY = (y) => lerp(Y0, Y1, (y - ymin) / (ymax - ymin));
    strip('what you keep a year', 960, 240, { kind: 'cream', size: 46, u: drop(t, s('w1', -0.4), 0.6) });
    ctx.fillStyle = 'rgba(40,20,5,0.4)'; ctx.fillRect(X0, PY(0), X1 - X0, 4);
    for (let x = 6; x <= 20; x += 2) txt(String(x), PX(x), Y0 + 44, { size: 38, weight: 700, color: '#3a2615', align: 'center' });
    txt('cars a bay a day', (X0 + X1) / 2, Y0 + 96, { size: 40, family: NOTE, weight: 700, color: '#2a1a0a', align: 'center' });
    for (const y of [0, 20000, 40000]) txt(y ? ek(y) : '€0', X0 - 20, PY(y), { size: 36, weight: 700, color: '#3a2615', align: 'right' });
    // the loss zone, torn red paper; the bond as navy tape
    const lz = fin(t, at('w2', 0.0), 0.6);
    A(lz * 0.55, () => { ctx.fillStyle = P.red; tornPath(ctx, PX(6), Y1, PX(M.evenProfit) - PX(6), Y0 - Y1, 501, { jag: 4, sides: 'r' }); ctx.fill(); });
    strip('loss', (PX(6) + PX(M.evenProfit)) / 2, Y1 + 50, { kind: 'red', size: 40, u: drop(t, at('w2', 0.1), 0.6) });
    A(fin(t, at('w2', 0.45), 0.6), () => { tapeLine(X0, PY(M.bond), X1, PY(M.bond)); });
    strip('bond ' + eu(M.bond), X1 - 120, PY(M.bond) + 56, { kind: 'navy', size: 38, u: drop(t, at('w2', 0.5), 0.6) });
    // the thread
    const u = eio(seg(t, s('w1', 0.0), e('w1', 0.4)));
    const pts = M.curve.filter(([x]) => x <= xmin + (xmax - xmin) * u);
    withShadow(ctx, () => { ctx.strokeStyle = P.red; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(PX(x), PY(y)) : ctx.moveTo(PX(x), PY(y)))); ctx.stroke(); }, { blur: 6, oy: 4 });
    const pinAt = (x, y, col, a) => A(a, () => { withShadow(ctx, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(PX(x), PY(y), 15, 0, TAU); ctx.fill(); }, { blur: 6, oy: 3 }); });
    pinAt(12, M.yours, P.cream, fin(t, at('w1', 0.5), 0.4));
    strip('our model ' + eu(M.yours), PX(12) - 40, PY(M.yours) - 70, { kind: 'cream', size: 40, u: drop(t, at('w1', 0.55), 0.6), align: 'right' });
    pinAt(16, M.busy.yours, P.green, fin(t, at('w3', 0.2), 0.4));
    strip('16 a day: ' + eu(M.busy.yours) + ' · €' + Math.round(M.busy.hourly) + '/h', PX(16) - 30, PY(M.busy.yours) - 70, { kind: 'green', size: 42, u: drop(t, at('w3', 0.3), 0.6), align: 'right' });
    strip('+1 car a bay a day = +' + eu(M.slope) + ' a year', 1150, 820, { kind: 'yellow', size: 40, u: drop(t, at('w1', 0.65), 0.6) });
  });
  // w4-w6: the version that works: a busy site
  const lv = span(t, at('w4', 0.0), e('w6', 0.6), 0.6, 0.6);
  if (lv > 0) A(lv, () => {
    const pan = lerp(-0.4, 0.4, seg(t, s('w4'), e('w6')));
    bgTown(t, { pan });
    // a supermarket next door
    withShadow(ctx, () => { ctx.fillStyle = '#efe0c2'; ctx.fillRect(1460 - pan * 100, 640, 420, 260); ctx.fillStyle = P.green; ctx.fillRect(1440 - pan * 100, 610, 460, 50); });
    txt('MARKET', 1670 - pan * 100, 636, { size: 40, weight: 800, color: '#fff7e6', align: 'center' });
    ctx.fillStyle = '#d6e8ef'; ctx.fillRect(1500 - pan * 100, 720, 340, 120);
    wash(840, 900, { p: { cars: 1, full: true, foam: 0.8, colShift: 3 }, t, pan });
    for (let i = 0; i < 4; i++) carSide(lerp(-250, 120 + i * 260, eout(seg(t, s('w4', 0.2) + i * 0.3, s('w4', 1.4) + i * 0.3))) - pan * 100, 1040, 220, CARCOL[(i + 2) % CARCOL.length]);
    strip('a busy spot, near a supermarket', 760, 300, { kind: 'green', size: 46, u: drop(t, at('w4', 0.15), 0.7) });
    strip('no rival close by', 1100, 390, { kind: 'cream', size: 42, u: drop(t, at('w4', 0.6), 0.7) });
    // w5: a prepaid card
    const w5o = 1 - seg(t, at('w6', 0.0), at('w6', 0.15));
    const pc = drop(t, at('w5', 0.05), 0.7);
    if (pc > 0) A(clamp(pc * 2) * w5o, () => { ctx.save(); ctx.translate(380, 500 + (1 - pc) * -60); ctx.rotate(-0.08); withShadow(ctx, () => { ctx.fillStyle = P.water; ctx.beginPath(); ctx.roundRect(-140, -88, 280, 176, 16); ctx.fill(); }); txt('WASH CARD', 0, -20, { size: 40, weight: 800, color: '#fff7e6', align: 'center' }); ctx.fillStyle = P.yellow; ctx.fillRect(-110, 30, 60, 34); ctx.restore(); });
    A(w5o, () => { strip('prepaid cards, loyalty deals', 760, 470, { kind: 'cream', size: 44, u: drop(t, at('w5', 0.2), 0.7), align: 'left' }); note('regulars in the quiet months', 790, 550, { size: 46, u: fin(t, at('w5', 0.5), 0.6), paper: true }); });
    // w6: a lean build: a price tag on used kit
    const lt = drop(t, at('w6', 0.15), 0.7);
    if (lt > 0) { strip('a lean build', 760, 470, { kind: 'green', size: 46, u: lt, align: 'left' }); strip('used kit: 20 M Ft', 1180, 560, { kind: 'red', size: 52, u: drop(t, at('w6', 0.45), 0.7) }); note('a Miskolc firm in liquidation, Oct 2026', 900, 650, { size: 46, u: fin(t, at('w6', 0.65), 0.6), paper: true }); }
  });
  // w7-w8: the takeaway
  const tk = span(t, s('w7', -0.2), e('w8', 2.6), 0.6, 1.0);
  if (tk > 0) A(tk, () => {
    const pan = lerp(-0.3, 0.3, seg(t, s('w7'), e('w8')));
    bgTown(t, { pan, dusk: 0.5 });
    wash(1350, 900, { p: { cars: 1, foam: 0.5 }, t, pan, bw: 160, hh: 280 });
    owner(380 - pan * 100, 990, 0.66, { pose: 'happy', t });
    const u = drop(t, s('w7', 0.0), 0.8);
    sheet(560, 190, 760, 560, { u, seed: 191, rot: -0.012, pins: true });
    if (u > 0) A(clamp(u * 2), () => {
      ctx.save(); ctx.translate(0, (1 - u) * -60);
      txt('Not passive income.', 940, 290, { size: 56, weight: 800, align: 'center' });
      txt('A part-time job that pays fairly,', 940, 370, { size: 44, weight: 700, color: P.inkSoft, align: 'center' });
      ctx.restore();
    });
    strip('if the cars come.', 940, 450, { kind: 'green', size: 56, u: drop(t, at('w7', 0.6), 0.7) });
    [['count the cars that pass', 0.15], ['check your prices and tariffs', 0.4], ['set it against the bond', 0.7]].forEach(([w, f], i) => {
      const uu = fin(t, at('w8', f), 0.5); if (uu <= 0) return;
      A(uu, () => { const y = 545 + i * 64; ctx.strokeStyle = P.green; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(640, y); ctx.lineTo(654, y + 14); ctx.lineTo(680, y - 16); ctx.stroke(); ctx.lineCap = 'butt'; txt(w, 700, y, { size: 50, family: NOTE, weight: 700, color: P.ink }); });
    });
  });
}

// ---------- chapter cards and credits ----------
function titleCards(t) {
  CH.forEach((ch) => {
    const a = span(t, ch.at, ch.at + 3.9, 0.6, 0.7);
    if (a <= 0) return;
    A(a, () => ctx.drawImage(CV.kraft, 0, 0));
    const u = drop(t, ch.at + 0.15, 0.9) * (1 - seg(t, ch.at + 3.2, ch.at + 3.9));
    if (u <= 0) return;
    A(a, () => {
      sheet(W / 2 - 640, 330, 1280, 420, { u, seed: 1000 + ch.n, rot: -0.01, curlSize: 56 });
      A(clamp(u * 2), () => {
        ctx.save(); ctx.translate(0, (1 - u) * -60);
        const title = ch.title;
        txt(title, W / 2, 560, { size: fit(title, 1150, 120, { weight: 800 }), weight: 800, align: 'center' });
        ctx.restore();
      });
      strip(`PART ${ch.n} / 9`, W / 2, 400, { kind: 'navy', size: 46, u: drop(t, ch.at + 0.5, 0.7) });
      note(['where and how big', 'what it costs to open', 'own money and a loan', 'month by month', 'water, power, the rest', 'taxes, and what is left', 'the same money, no work', 'what if…?', 'and what to check'][ch.n - 1], W / 2, 680, { size: 52, u: fin(t, ch.at + 1.0, 0.6), color: P.ink, align: 'center' });
    });
  });
}
const MUSIC = ['“Vibing Over Venus” Kevin MacLeod (incompetech.com) · CC BY 4.0', '“Verano Sensual” Kevin MacLeod (incompetech.com) · CC BY 4.0'];
const SOURCES = [
  'MNB; ÁKK (allampapir.hu); KAVOSZ; NAV; Eurostat; Magyar Közlöny (water tariff);',
  'Kecskemét local tax decree; BÁCSVÍZ; automosoepitese.hu builders’ guide; EHRLE dealer;',
  'Kärcher; Arlexikon; B. Tóth, MATE thesis (2023); Duna House and RE/MAX listings;',
  'EÉR liquidation sale (Miskolc); Autonavigator; adozona.hu; HVG; WTS Klient.',
];
function credits(t, a) {
  if (a <= 0) return;
  A(a, () => {
    ctx.drawImage(CV.paper, 0, 0);
    strip('BOTTOM LINE', W / 2, 120, { kind: 'navy', size: 40 });
    txt('What does a car wash really leave you?', W / 2, 215, { size: 64, weight: 800, align: 'center' });
    txt('Bottom Line · original animation', W / 2, 290, { size: 40, weight: 700, color: P.inkSoft, align: 'center' });
    strip('A model calculation from public figures. Check them for your own case.', W / 2, 375, { kind: 'green', size: 38, tape: false, rot: 0 });
    strip('MUSIC', W / 2, 470, { kind: 'cream', size: 36, rot: 0.01 });
    MUSIC.forEach((m, j) => txt(m, W / 2, 530 + j * 48, { size: 34, weight: 600, align: 'center' }));
    const sy = 530 + MUSIC.length * 48 + 60;
    strip('SOURCES', W / 2, sy, { kind: 'cream', size: 36, rot: -0.01 });
    SOURCES.forEach((m, j) => txt(m, W / 2, sy + 62 + j * 46, { size: fit(m, 1720, 34, { weight: 600 }), weight: 600, align: 'center' }));
    txt('Drawings are diagrams. Amounts in euros at €1 = 369.70 Ft (MNB, 27 November 2026).', W / 2, sy + 62 + SOURCES.length * 46 + 26, { size: 34, weight: 600, color: P.inkSoft, align: 'center' });
  });
}

// ---------- the persistent frame's contents, by part ----------
const FIG = () => [
  [CH[0].at + 2, 'the plot', fmt(1500) + ' m²', 'navy'], [at('p5', 0.1), 'all amounts at', '€1 = 369.70 Ft', 'navy'],
  [CH[1].at + 2, 'to open, so far', (t) => { let v = 0; BUILD.forEach(([, , ik], i) => { v += M.inv[ik].v * eio(seg(t, buildTime(i) + 0.25, buildTime(i) + 1.0)); }); return eu(v); }],
  [CH[2].at + 2, 'to open', eu(M.invTotal)], [at('m1', 0.9), 'you borrow', eu(M.loan)], [at('m5', 0.4), 'repayments a year', eu(M.yearly)],
  [CH[3].at + 2, 'a wash brings', fmt(M.perWashFt) + ' Ft'],
  [s('y5', -0.3), 'takings so far', (t) => { let v = 0; M.months.forEach((m, i) => { const t0 = s('y5', -0.3) + i * 0.33; v += m.gross * eio(seg(t, t0, t0 + 0.7)); }); return eu(v); }],
  [at('y8', 0.2), 'real takings', eu(M.net), 'green'],
  [CH[4].at + 2, 'left after costs', (t) => { let v = M.net; COSTS.forEach(([key, , line, f]) => { const c = key === 'you' ? 0 : key === 'other' ? otherCosts() : M.costs[key]; v -= c * eio(seg(t, at(line, f) + 0.2, at(line, f) + 0.9)); }); return eu(v); }, 'green'],
  [CH[5].at + 2, 'left for you', (t) => { const st = [[M.hipa, 't1', 0.6], [M.dep, 't2', 0.5], [M.interest, 't3', 0.25], [M.tao, 't5', 0.3], [M.pit + M.szocho, 't6', 0.5]]; let v = M.ebitda; st.forEach(([c, key, f]) => { v -= c * eio(seg(t, at(key, f), at(key, f) + 0.8)); }); return eu(v); }, 'green'],
  [at('t10', 0.5), 'your pay an hour', '€' + dec(M.hourly, 2), 'green'],
  [CH[6].at + 2, 'the bond pays, no work', eu(M.bond) + ' a year', 'navy'], [at('g5', 0.8), 'your work earns an hour', '€' + dec(M.extraHourly, 2), 'green'],
  [CH[7].at + 2, 'our model', eu(M.yours) + ' a year', 'green'], [at('x2', 0.7), 'worst case here', eu(M.stress.takings)],
  [CH[8].at + 2, 'at 12 cars a bay a day', eu(M.yours), 'green'], [at('w3', 0.4), 'at 16 cars a bay a day', eu(M.busy.yours), 'green'],
];
let FIGS = null;

Kit.scene({
  width: W, height: H, duration: DURATION, pace: 1, fonts: [LBL, NOTE],
  draw(t, tools) {
    k = tools; ctx = tools.ctx;
    if (!CV.paper) paintAll();
    if (!FIGS) FIGS = FIG();
    ctx.drawImage(CV.paper, 0, 0);
    const parts = [partOpen, partPlan, partBuild, partMoney, partYear, partCosts, partBottom, partBond, partStress, partWorks];
    const bounds = [0, ...CH.map((c) => c.at), DURATION + 1];
    parts.forEach((fn, i) => {
      const a = i === 0 ? 0 : bounds[i] + 2.8, b = i + 1 < bounds.length - 1 ? bounds[i + 1] + 1.2 : DURATION + 1;
      if (t < a - 0.6 || t > b) return;
      const pa = i === 0 ? 1 : span(t, a - 0.6, b, 0.6, 1.0);
      A(pa, () => fn(t));
    });
    // the persistent frame, from the first part to the takeaway
    const fa = span(t, CH[0].at + 2.6, e('w8', 1.6), 0.6, 0.8);
    if (fa > 0) {
      let ci = 0; CH.forEach((c, i) => { if (t >= c.at + 2.0) ci = i; });
      partCard(t, CH[ci].n, CH[ci].title, fa * drop(t, CH[ci].at + 2.4, 0.7), ci === 3 ? monthsLit(t) : ci > 3 ? 12 : 0);
      figureNote(t, FIGS, fa);
    }
    titleCards(t);
    credits(t, seg(t, e('w8', 1.4), e('w8', 2.4)));
    // the paper grain over everything
    ctx.drawImage(CV.grain, 0, 0);
  },
});

// The YouTube thumbnail (1280x720, drawn at 1920x1080 and scaled by thumb.mjs): the scene, a yellow question, a red number.
window.drawThumbnail = () => {
  const c = document.getElementById('c');
  window.render(T.o4[0] + 1); // sets k and ctx
  ctx.drawImage(CV.paper, 0, 0);
  bgTown(0, { pan: 0.2 });
  wash(1080, 900, { p: { cars: 1, foam: 0.8 }, t: 2, pan: 0.2, bw: 215, hh: 370 });
  owner(1640, 1240, 1.7, { pose: 'carry', t: 1, face: 'worried' });
  banner(['WHAT DOES A CAR WASH', 'REALLY LEAVE YOU?'], 680, 270, { size: 100, rot: -0.025 });
  strip('≈ €' + Math.round(M.hourly) + ' AN HOUR', 620, 590, { kind: 'red', size: 124, rot: 0.02 });
  ctx.drawImage(CV.grain, 0, 0);
  return c;
};
