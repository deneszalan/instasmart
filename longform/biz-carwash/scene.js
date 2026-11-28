// "What does a car wash really leave you?" (Bottom Line), 16:9, 1920x1080: a self-service car wash in Kecskemét worked
// through to the bottom line. Down the right of the screen a till receipt prints one line for every cost, tax and result,
// and scrolls as it grows; the left of the screen shows the business itself (a drawn wash, a site plan, a schematic map)
// and the charts: ranges for each item of the build, the loan split, a year month by month, the costs, a waterfall down to
// what the owner keeps, the bond side by side, the stress test and the cars-a-day curve.
// Look: a deep blue-black ground with a faint graph-paper grid, a cream receipt, one warm accent (amber); water in cyan,
// costs and taxes in coral, what is left in green, the bond in periwinkle. Rubik for words, IBM Plex Mono for the receipt
// and the big numbers. Every number comes from model.mjs (the M block below, written by sync-model.mjs).
// Drawings are diagrams: the wash, the plan and the map are simplified and labelled so.
const W = 1920, H = 1080;
const { seg, lerp, span, fmt } = Kit;
const { inOut: eio, out: eout } = Kit.ease;
const { T, chapters: CH, duration: DURATION } = window.TL;
const s = (key, d = 0) => T[key][0] + d;
const e = (key, d = 0) => T[key][1] + d;
/** A moment a fraction f of the way through a line. */
const at = (key, f) => T[key][0] + (T[key][1] - T[key][0]) * f;
const TAU = Math.PI * 2;

// MODEL-BEGIN (written by sync-model.mjs from model.mjs; do not edit by hand)
const M = {"eur":369.7,"rateDate":"27 November 2026","inv":{"land":{"v":101434,"lo":30024,"hi":194753,"loFt":11100000,"hiFt":72000000,"ft":37500000},"ground":{"v":43278,"lo":27049,"hi":59508,"loFt":10000000,"hiFt":22000000,"ft":16000000},"canopy":{"v":31377,"lo":21639,"hi":41114,"loFt":8000000,"hiFt":15200000,"ft":11600000},"paving":{"v":27049,"lo":13524,"hi":40573,"loFt":5000000,"hiFt":15000000,"ft":10000000},"tech":{"v":102786,"lo":67622,"hi":156884,"loFt":25000000,"hiFt":58000000,"ft":38000000},"extras":{"v":14606,"lo":10820,"hi":18123,"loFt":4000000,"hiFt":6700000,"ft":5400000},"trap":{"v":8115,"lo":3246,"hi":12172,"loFt":1200000,"hiFt":4500000,"ft":3000000},"utility":{"v":25426,"lo":10279,"hi":41655,"loFt":3800000,"hiFt":15400000,"ft":9400000},"pay":{"v":0,"lo":0,"hi":0,"loFt":0,"hiFt":0,"ft":0},"permits":{"v":811,"lo":270,"hi":2705,"loFt":100000,"hiFt":1000000,"ft":300000},"design":{"v":12443,"lo":3516,"hi":22992,"loFt":1300000,"hiFt":8500000,"ft":4600000},"stock":{"v":1623,"lo":811,"hi":2705,"loFt":300000,"hiFt":1000000,"ft":600000}},"invTotal":368948,"noLand":267514,"guideLo":148769,"guideHi":311063,"own":110684,"loan":258263,"yearly":29926,"monthlyFt":922000,"totalInterest":40994,"sched":[{"i":7440,"p":22485},{"i":6756,"p":23169},{"i":6052,"p":23874},{"i":5326,"p":24600},{"i":4577,"p":25348},{"i":3806,"p":26119},{"i":3012,"p":26914},{"i":2193,"p":27732},{"i":1350,"p":28576},{"i":481,"p":29445}],"months":[{"m":"Jan","perBay":7.2,"gross":4778},{"m":"Feb","perBay":8.7,"gross":5179},{"m":"Mar","perBay":13.5,"gross":8920},{"m":"Apr","perBay":15.5,"gross":9865},{"m":"May","perBay":14.2,"gross":9398},{"m":"Jun","perBay":12.7,"gross":8092},{"m":"Jul","perBay":12.3,"gross":8123},{"m":"Aug","perBay":11.6,"gross":7645},{"m":"Sep","perBay":13,"gross":8324},{"m":"Oct","perBay":12.8,"gross":8442},{"m":"Nov","perBay":10.4,"gross":6628},{"m":"Dec","perBay":11.8,"gross":7805}],"washes":17520,"perWashFt":1800,"perMinFt":300,"minutes":6,"perDay":12,"gross":93200,"vat":19814,"net":73386,"costs":{"water":6470,"power":5096,"gas":3780,"chem":5687,"card":2786,"maint":3522,"ins":1082,"clean":1217,"sec":649,"acct":1623,"other":811,"you":0},"running":32723,"ebitda":40662,"hipa":1129,"dep":17679,"interest":4099,"pbt":17754,"tao":1598,"kiva":1614,"after":16157,"pit":2423,"szocho":2100,"yours":11633,"hours":728,"hourly":15.98,"hourlyFt":5900,"bond":6054,"bondRate":0.0547,"extra":5578,"extraHourly":7.66,"minNetHour":3.34,"cash":8009,"onlyJob":3300,"capFt":7747200,"stress":{"rate":9703,"takings":4525,"fx":10182,"energy":8783},"curve":[[6,-9367],[6.5,-7107],[7,-4847],[7.5,-2586],[8,-326],[8.5,1267],[9,2748],[9.5,4229],[10,5709],[10.5,7190],[11,8671],[11.5,10152],[12,11633],[12.5,13114],[13,14594],[13.5,16253],[14,18002],[14.5,19750],[15,21498],[15.5,23246],[16,24994],[16.5,26743],[17,28491],[17.5,30239],[18,31987],[18.5,33735],[19,35484],[19.5,37232],[20,38980]],"evenProfit":8.07,"evenBond":10.12,"slope":2962,"busy":{"yours":24994,"hourly":34.33}};
// MODEL-END

const C = {
  ink: '#f3ecdf', soft: 'rgba(243,236,223,0.74)', faint: 'rgba(243,236,223,0.24)', ghost: 'rgba(243,236,223,0.08)',
  amber: '#f2a33a', amberDim: 'rgba(242,163,58,0.28)', amberDk: '#b86f12',
  water: '#5cc6dc', waterDim: 'rgba(92,198,220,0.28)', cost: '#ee7a62', costDim: 'rgba(238,122,98,0.3)',
  green: '#8fd18a', greenDim: 'rgba(143,209,138,0.3)', bond: '#a7b6ff', bondDim: 'rgba(167,182,255,0.3)',
  paper: '#f4ecd9', paper2: '#e6d9bd', pInk: '#2a2520', pSoft: 'rgba(42,37,32,0.6)', pRule: 'rgba(42,37,32,0.32)',
  pCost: '#a8432f', pGreen: '#2f6b33', pBond: '#3f4c99',
  card: 'rgba(9,20,30,0.92)', panel: 'rgba(16,32,46,0.88)',
  steel: '#8aa0b4', steelDk: '#2f4152', steelMid: '#4d6378', concrete: '#6a7884', soil: '#2b2622', soil2: '#3a332c',
  foam: '#eef8fb', road: '#1d2b37', roadLine: 'rgba(243,236,223,0.5)', land: '#1a3326', landLine: 'rgba(143,209,138,0.55)',
  carA: '#d9824f', carB: '#7fa7c9', carC: '#c9c2b4', carD: '#9a6fb0',
};
const HEAD = 'Rubik', MONO = 'IBM Plex Mono';

let k, ctx;
const A = (a, fn) => k.alpha(a, fn);
const fin = (t, a, d = 0.6) => eout(seg(t, a, a + d));
const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function txt(str, x, y, { size = 36, weight = 500, family = HEAD, color = C.ink, align = 'left', spacing = '0px', base = 'middle' } = {}) {
  k.font(weight, size, family);
  k.text(str, x, y, { color, align, base, spacing });
}
function textW(str, { size = 36, weight = 500, family = HEAD, spacing = '0px' } = {}) {
  k.font(weight, size, family); ctx.letterSpacing = spacing; const w = ctx.measureText(str).width; ctx.letterSpacing = '0px'; return w;
}
function fit(str, maxW, size, o = {}) { let z = size; while (z > 26 && textW(str, { ...o, size: z }) > maxW) z -= 1; return z; }
function txtFit(str, x, y, maxW, o = {}) { txt(str, x, y, { ...o, size: fit(str, maxW, o.size ?? 36, o) }); }
function rrect(x, y, w, h, r, fill, line, lw = 3) {
  k.rrect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (line) { ctx.lineWidth = lw; ctx.strokeStyle = line; ctx.stroke(); }
}
/** A rounded label as wide as its text. */
function chip(str, cx, cy, { color = C.ink, bg = C.card, size = 34, weight = 600, a = 1, align = 'center', line = true, family = HEAD } = {}) {
  const w = textW(str, { size, weight, family }), pad = size * 0.6, h = size * 1.55;
  const x0 = align === 'left' ? cx : align === 'right' ? cx - w - pad * 2 : cx - w / 2 - pad;
  A(a, () => {
    rrect(x0, cy - h / 2, w + pad * 2, h, h / 2, bg, line ? color : null);
    txt(str, x0 + pad + w / 2, cy + 1, { size, weight, color, align: 'center', family });
  });
  return w + pad * 2;
}
function arrowHead(x, y, ang, col, size = 18) {
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x + Math.cos(ang) * size, y + Math.sin(ang) * size);
  ctx.lineTo(x + Math.cos(ang + 2.5) * size, y + Math.sin(ang + 2.5) * size);
  ctx.lineTo(x + Math.cos(ang - 2.5) * size, y + Math.sin(ang - 2.5) * size);
  ctx.closePath(); ctx.fill();
}
function arrow(x0, y0, x1, y1, col, { w = 4, head = 18, u = 1, dash = null } = {}) {
  if (u <= 0) return;
  const x = lerp(x0, x1, u), y = lerp(y0, y1, u);
  ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = 'butt';
  arrowHead(x, y, Math.atan2(y1 - y0, x1 - x0), col, head);
}
/** Euros, rounded to the nearest hundred: €101,400 (negative: −€6,500). */
const eu = (v) => (v < 0 ? '−' : '') + '€' + fmt(Math.round(Math.abs(v) / 100) * 100);
/** Euros, rounded to the nearest thousand, short: €101k. */
const ek = (v) => '€' + fmt(Math.round(v / 1000)) + 'k';
const dec = (x, d = 2) => x.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
/** A label for a simplified drawing. */
function diagramTag(x, y, str = 'diagram', align = 'left') { txt(str, x, y, { size: 32, weight: 500, color: C.faint, align }); }

// ---------- the background, painted once: deep blue-black with a faint graph-paper grid ----------
let BG = null;
function paintBackground() {
  BG = document.createElement('canvas'); BG.width = W; BG.height = H;
  const g = BG.getContext('2d');
  const gr = g.createLinearGradient(0, 0, W * 0.3, H); gr.addColorStop(0, '#11222f'); gr.addColorStop(1, '#0a141d');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const v = g.createRadialGradient(W * 0.36, H * 0.42, 120, W * 0.45, H * 0.5, 1300);
  v.addColorStop(0, 'rgba(242,163,58,0.045)'); v.addColorStop(1, 'rgba(0,0,0,0.25)');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
  g.lineWidth = 1;
  for (let x = 0; x <= W; x += 48) { g.strokeStyle = x % 240 === 0 ? 'rgba(243,236,223,0.045)' : 'rgba(243,236,223,0.022)'; g.beginPath(); g.moveTo(x + 0.5, 0); g.lineTo(x + 0.5, H); g.stroke(); }
  for (let y = 0; y <= H; y += 48) { g.strokeStyle = y % 240 === 0 ? 'rgba(243,236,223,0.045)' : 'rgba(243,236,223,0.022)'; g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(W, y + 0.5); g.stroke(); }
  for (let i = 0; i < 16000; i++) {
    const x = rnd(i) * W, y = rnd(i + 99991) * H, l = rnd(i + 7777);
    g.fillStyle = l > 0.6 ? `rgba(243,236,223,${(0.012 + 0.03 * (l - 0.6)).toFixed(3)})` : `rgba(0,0,0,${(0.05 * l).toFixed(3)})`;
    g.fillRect(x, y, 1.5, 1.5);
  }
}

// ---------- small icons ----------
function coin(x, y, r, col = C.amber) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = Math.max(1.5, r * 0.12); ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0, TAU); ctx.stroke();
}
function cardIcon(x, y, w, col = C.water) {
  const h = w * 0.63; rrect(x - w / 2, y - h / 2, w, h, w * 0.08, col);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - w / 2, y - h * 0.22, w, h * 0.16);
  ctx.fillStyle = C.amber; ctx.fillRect(x - w * 0.36, y + h * 0.08, w * 0.18, h * 0.16);
}
function phoneIcon(x, y, h, col = C.ink) {
  const w = h * 0.52; rrect(x - w / 2, y - h / 2, w, h, w * 0.18, null, col, 4);
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y + h * 0.38, h * 0.04, 0, TAU); ctx.fill();
}
function drop(x, y, r, col = C.water) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - r * 1.6);
  ctx.bezierCurveTo(x + r * 0.2, y - r, x + r, y - r * 0.3, x + r, y + r * 0.2); ctx.arc(x, y + r * 0.2, r, 0, Math.PI);
  ctx.bezierCurveTo(x - r, y - r * 0.3, x - r * 0.2, y - r, x, y - r * 1.6); ctx.fill();
}
function bolt(x, y, s, col = C.amber) {
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x + s * 0.15, y - s); ctx.lineTo(x - s * 0.45, y + s * 0.12); ctx.lineTo(x - s * 0.02, y + s * 0.12);
  ctx.lineTo(x - s * 0.18, y + s); ctx.lineTo(x + s * 0.45, y - s * 0.15); ctx.lineTo(x + s * 0.02, y - s * 0.15); ctx.closePath(); ctx.fill();
}
function flame(x, y, s, col = C.cost) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - s);
  ctx.bezierCurveTo(x + s * 0.7, y - s * 0.3, x + s * 0.6, y + s * 0.7, x, y + s * 0.7);
  ctx.bezierCurveTo(x - s * 0.6, y + s * 0.7, x - s * 0.7, y - s * 0.1, x - s * 0.15, y - s * 0.45);
  ctx.bezierCurveTo(x - s * 0.1, y - s * 0.1, x + s * 0.05, y - s * 0.2, x, y - s); ctx.fill();
}
function snowflake(x, y, r, col = C.ink) {
  ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3, cx = x + Math.cos(a) * r, cy = y + Math.sin(a) * r;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(cx, cy); ctx.stroke();
    for (const s2 of [-0.5, 0.5]) { ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6); ctx.lineTo(x + Math.cos(a) * r * 0.6 + Math.cos(a + s2 * 1.6) * r * 0.32, y + Math.sin(a) * r * 0.6 + Math.sin(a + s2 * 1.6) * r * 0.32); ctx.stroke(); }
  }
  ctx.lineCap = 'butt';
}
function sun(x, y, r, col = C.amber) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, TAU); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke(); }
  ctx.lineCap = 'butt';
}
function cloud(x, y, r, col = C.steel, rain = true) {
  ctx.fillStyle = col; ctx.beginPath();
  ctx.arc(x - r * 0.5, y, r * 0.45, 0, TAU); ctx.arc(x, y - r * 0.2, r * 0.55, 0, TAU); ctx.arc(x + r * 0.55, y, r * 0.42, 0, TAU); ctx.fill();
  ctx.fillRect(x - r * 0.5, y, r * 1.05, r * 0.42);
  if (rain) { ctx.strokeStyle = C.water; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { const xx = x - r * 0.45 + i * r * 0.45; ctx.beginPath(); ctx.moveTo(xx, y + r * 0.6); ctx.lineTo(xx - r * 0.12, y + r * 0.95); ctx.stroke(); } }
}
function flower(x, y, r, col = C.green) {
  ctx.fillStyle = col; for (let i = 0; i < 5; i++) { const a = i * TAU / 5; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5, r * 0.36, 0, TAU); ctx.fill(); }
  ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x, y, r * 0.3, 0, TAU); ctx.fill();
}
function clockIcon(x, y, r, col = C.ink, hand = 0) {
  ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(hand) * r * 0.7, y - Math.cos(hand) * r * 0.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + r * 0.45, y); ctx.stroke(); ctx.lineCap = 'butt';
}
function bankIcon(x, y, s, col = C.bond) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - s, y - s * 0.45); ctx.lineTo(x, y - s); ctx.lineTo(x + s, y - s * 0.45); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 4; i++) ctx.fillRect(x - s * 0.8 + i * s * 0.5, y - s * 0.35, s * 0.18, s * 0.95);
  ctx.fillRect(x - s, y + s * 0.62, s * 2, s * 0.2);
}
function bondSheet(x, y, w, h, a = 1) {
  A(a, () => {
    rrect(x, y, w, h, 10, '#e9ecff', C.bond, 4);
    ctx.strokeStyle = 'rgba(63,76,153,0.5)'; ctx.lineWidth = 2; rrect(x + 12, y + 12, w - 24, h - 24, 6, null, 'rgba(63,76,153,0.45)', 2);
    txt('BOND', x + w / 2, y + h * 0.3, { size: Math.min(44, w * 0.2), weight: 800, family: HEAD, color: C.pBond, align: 'center' });
    for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(63,76,153,0.35)'; ctx.fillRect(x + w * 0.18, y + h * (0.52 + i * 0.12), w * (0.64 - i * 0.1), 5); }
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x + w * 0.78, y + h * 0.82, Math.min(w, h) * 0.09, 0, TAU); ctx.fill();
  });
}

// ---------- a car, front view ----------
function car(x, y, w, col) {
  const h = w * 0.62;
  ctx.fillStyle = '#151a20'; ctx.fillRect(x - w * 0.42, y - h * 0.12, w * 0.16, h * 0.2); ctx.fillRect(x + w * 0.26, y - h * 0.12, w * 0.16, h * 0.2);
  ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w * 0.3, y - h * 0.55); ctx.lineTo(x + w * 0.3, y - h * 0.55); ctx.lineTo(x + w * 0.42, y - h * 0.3);
  ctx.lineTo(x + w * 0.5, y - h * 0.28); ctx.lineTo(x + w * 0.5, y - h * 0.02); ctx.lineTo(x - w * 0.5, y - h * 0.02); ctx.lineTo(x - w * 0.5, y - h * 0.28); ctx.lineTo(x - w * 0.42, y - h * 0.3); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(200,225,240,0.55)'; ctx.beginPath();
  ctx.moveTo(x - w * 0.26, y - h * 0.5); ctx.lineTo(x + w * 0.26, y - h * 0.5); ctx.lineTo(x + w * 0.35, y - h * 0.32); ctx.lineTo(x - w * 0.35, y - h * 0.32); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff5d6'; ctx.beginPath(); ctx.arc(x - w * 0.36, y - h * 0.17, w * 0.045, 0, TAU); ctx.arc(x + w * 0.36, y - h * 0.17, w * 0.045, 0, TAU); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x - w * 0.16, y - h * 0.2, w * 0.32, h * 0.08);
}
function bubbles(x, y, w, n, a, seed = 1) {
  if (a <= 0) return;
  A(a, () => {
    for (let i = 0; i < n; i++) {
      const bx = x + (rnd(seed * 31 + i) - 0.5) * w, by = y - rnd(seed * 17 + i * 3) * w * 0.5, r = 6 + rnd(seed + i * 7) * 12;
      ctx.fillStyle = 'rgba(238,248,251,0.9)'; ctx.beginPath(); ctx.arc(bx, by, r, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(92,198,220,0.8)'; ctx.lineWidth = 2; ctx.stroke();
    }
  });
}

// ---------- the car wash, front elevation (diagram) ----------
// p: progress of each part, 0..1: ground, slab, canopy, walls, terminals, tech, vacuums, trap, pipes, cars, foam, glow
function washFront(cx, gy, { bays = 4, bw = 190, hh = 290, p = {}, a = 1, t = 0 } = {}) {
  const P = (key) => (p[key] ?? 0);
  const w = bays * bw, x0 = cx - w / 2;
  A(a, () => {
    // underground: soil, trap, pipes
    const under = Math.max(P('trap'), P('pipes'));
    if (under > 0) A(under, () => {
      ctx.fillStyle = C.soil; ctx.fillRect(x0 - 150, gy, w + 330, 150);
      for (let i = 0; i < 60; i++) { ctx.fillStyle = C.soil2; ctx.fillRect(x0 - 150 + rnd(i) * (w + 330), gy + 10 + rnd(i + 5) * 130, 4, 4); }
    });
    if (P('pipes') > 0) A(P('pipes'), () => {
      ctx.lineWidth = 6;
      [[C.water, 44], [C.cost, 70], [C.amber, 96]].forEach(([col, d], i) => {
        ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(x0 - 150, gy + d); ctx.lineTo(x0 - 150 + (w + 140) * P('pipes'), gy + d); ctx.stroke();
      });
    });
    if (P('trap') > 0) A(P('trap'), () => {
      const tx = x0 + w + 30, ty = gy + 30;
      rrect(tx, ty, 140, 100, 10, '#3a4652', C.water, 3);
      ctx.fillStyle = 'rgba(92,198,220,0.45)'; ctx.fillRect(tx + 6, ty + 40, 128, 54);
      ctx.fillStyle = 'rgba(30,20,10,0.8)'; ctx.fillRect(tx + 6, ty + 78, 128, 16);
      ctx.fillStyle = 'rgba(242,163,58,0.7)'; ctx.fillRect(tx + 6, ty + 40, 128, 8);
    });
    // the ground line and the slab
    ctx.fillStyle = C.faint; ctx.fillRect(x0 - 160, gy, w + 340, 3);
    if (P('slab') > 0) A(P('slab'), () => {
      ctx.fillStyle = C.concrete; ctx.fillRect(x0, gy - 16, w * P('slab'), 16);
      ctx.strokeStyle = 'rgba(242,163,58,0.55)'; ctx.lineWidth = 2; ctx.beginPath();
      for (let x = x0 + 6; x < x0 + w * P('slab') - 6; x += 4) ctx.lineTo(x, gy - 8 + Math.sin(x / 9) * 4); ctx.stroke();
      for (let i = 0; i < bays; i++) { ctx.fillStyle = '#20282f'; ctx.fillRect(x0 + i * bw + bw / 2 - 30, gy - 4, 60, 4); }
    });
    // cars, then foam
    if (P('cars') > 0) {
      const cols = [C.carA, C.carB, C.carC, C.carD, C.carB, C.carA];
      for (let i = 0; i < bays; i++) {
        const ci = P('cars') * bays - i;
        const u = Math.max(0, Math.min(1, ci));
        if (u <= 0 || (i === 2 && bays === 4)) continue;
        A(u, () => car(x0 + i * bw + bw / 2, gy - 18, bw * 0.66, cols[i]));
        bubbles(x0 + i * bw + bw / 2, gy - 50, bw * 0.6, 14, P('foam') * u, i + 3);
      }
    }
    // canopy: columns, roof, fascia
    if (P('canopy') > 0) A(P('canopy'), () => {
      const top = gy - hh;
      for (let i = 0; i <= bays; i++) { ctx.fillStyle = C.steelMid; ctx.fillRect(x0 + i * bw - 7, top + 30, 14, hh - 46); }
      ctx.fillStyle = C.steelDk; ctx.fillRect(x0 - 26, top, w + 52, 40);
      ctx.fillStyle = C.amber; ctx.fillRect(x0 - 26, top + 40, w + 52, 10);
      if (P('glow') > 0) A(P('glow'), () => { for (let i = 0; i < bays; i++) { const g = ctx.createLinearGradient(0, top + 50, 0, gy); g.addColorStop(0, 'rgba(255,236,190,0.22)'); g.addColorStop(1, 'rgba(255,236,190,0)'); ctx.fillStyle = g; ctx.fillRect(x0 + i * bw + 10, top + 50, bw - 20, hh - 66); } });
      // a boom and lance in each bay
      for (let i = 0; i < bays; i++) {
        const bx = x0 + i * bw + bw * 0.78;
        ctx.strokeStyle = C.steel; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx, top + 50); ctx.lineTo(bx, top + 92); ctx.stroke();
        ctx.strokeStyle = '#26313b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, top + 92); ctx.quadraticCurveTo(bx + 10, gy - hh * 0.35, bx - 4, gy - hh * 0.42); ctx.stroke();
      }
    });
    if (P('walls') > 0) A(P('walls') * 0.8, () => {
      for (let i = 0; i <= bays; i++) { ctx.fillStyle = 'rgba(138,160,180,0.22)'; ctx.fillRect(x0 + i * bw - 7, gy - hh + 50, 14, hh - 66); }
      ctx.fillStyle = 'rgba(138,160,180,0.16)'; ctx.fillRect(x0 - 7, gy - hh + 50, 14, hh - 66); ctx.fillRect(x0 + w - 7, gy - hh + 50, 14, hh - 66);
    });
    // a pay terminal with a coin slot on each column
    if (P('terminals') > 0) A(P('terminals'), () => {
      for (let i = 0; i < bays; i++) {
        const tx = x0 + i * bw + 12, ty = gy - hh * 0.62;
        rrect(tx, ty, 34, 62, 5, '#cfd6dc', null);
        ctx.fillStyle = '#20282f'; ctx.fillRect(tx + 6, ty + 8, 22, 12);
        ctx.fillStyle = C.amber; ctx.fillRect(tx + 13, ty + 28, 8, 3);
        ctx.fillStyle = C.water; ctx.fillRect(tx + 8, ty + 40, 18, 10);
      }
    });
    // the plant room, left
    if (P('tech') > 0) A(P('tech'), () => {
      const px = x0 - 150, py = gy - 200;
      rrect(px, py, 120, 200, 6, '#33424f', C.steel, 3);
      ctx.fillStyle = C.water; ctx.beginPath(); ctx.arc(px + 40, py + 60, 20, 0, TAU); ctx.fill();
      ctx.fillStyle = '#20282f'; ctx.beginPath(); ctx.arc(px + 40, py + 60, 8, 0, TAU); ctx.fill();
      rrect(px + 70, py + 30, 34, 120, 8, C.steelMid, null); ctx.fillStyle = C.cost; ctx.fillRect(px + 78, py + 120, 18, 12);
      for (let j = 0; j < 3; j++) { ctx.fillStyle = [C.amber, C.water, C.green][j]; ctx.fillRect(px + 18 + j * 24, py + 120, 16, 52); }
    });
    // two vacuum pillars, right
    if (P('vacuums') > 0) A(P('vacuums'), () => {
      for (let j = 0; j < 2; j++) {
        const vx = x0 + w + 60 + j * 70;
        rrect(vx, gy - 150, 36, 150, 8, '#b9c4cc', null);
        ctx.fillStyle = C.amber; ctx.fillRect(vx + 6, gy - 130, 24, 10);
        ctx.strokeStyle = '#26313b'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(vx + 18, gy - 150); ctx.quadraticCurveTo(vx + 60, gy - 210, vx + 46, gy - 60); ctx.stroke();
      }
    });
  });
}

// ---------- schematic map of Hungary (outline from the series' explainers) ----------
const OUTLINE = [[16.11, 46.87], [16.28, 47.0], [16.45, 47.15], [16.48, 47.4], [16.43, 47.56], [16.64, 47.75], [16.9, 47.7], [17.05, 47.82], [17.16, 48.01],
  [17.6, 47.83], [18.13, 47.76], [18.74, 47.8], [18.87, 47.82], [19.05, 48.05], [19.48, 48.1], [19.75, 48.2], [20.05, 48.17], [20.3, 48.27], [20.55, 48.53],
  [21.12, 48.5], [21.45, 48.57], [21.72, 48.35], [22.15, 48.41], [22.4, 48.25], [22.9, 47.95], [22.7, 47.82], [22.3, 47.7], [22.02, 47.53], [21.95, 47.12],
  [21.65, 46.95], [21.4, 46.62], [21.05, 46.28], [20.7, 46.18], [20.26, 46.12], [19.85, 46.17], [19.4, 46.05], [18.95, 45.95], [18.8, 45.88], [18.45, 45.77],
  [18.15, 45.78], [17.7, 45.9], [17.4, 45.95], [17.15, 46.15], [16.88, 46.36], [16.6, 46.47], [16.38, 46.63]];
const DANUBE = [[17.16, 48.0], [17.6, 47.83], [18.13, 47.76], [18.74, 47.8], [18.95, 47.75], [19.06, 47.6], [19.05, 47.45], [18.95, 47.2], [18.93, 46.95], [18.92, 46.6], [18.85, 46.2], [18.8, 45.88]];
const MAPP = (lon, lat) => [150 + (lon - 16.0) * 150, 250 + (48.6 - lat) * 222];
function hungaryMap(a) {
  A(a, () => {
    ctx.beginPath(); OUTLINE.forEach(([lo, la], i) => (i ? ctx.lineTo(...MAPP(lo, la)) : ctx.moveTo(...MAPP(lo, la)))); ctx.closePath();
    ctx.fillStyle = C.land; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.landLine; ctx.stroke();
    ctx.beginPath(); DANUBE.forEach(([lo, la], i) => (i ? ctx.lineTo(...MAPP(lo, la)) : ctx.moveTo(...MAPP(lo, la)))); ctx.strokeStyle = C.water; ctx.lineWidth = 4; ctx.stroke();
    diagramTag(150, 900, 'schematic map');
  });
}

// ---------- the receipt (right) ----------
const RX = 1352, RW = 472, RTOP = 92, RBOT = 986, RPAD = 24, LH = 46;
const WIN0 = 322, WIN1 = 956; // the window the lines scroll in
// lines: [kind, label, value, time, opts]; kinds: sec (section heading), item, rule, total, big
function receiptLines() {
  const L = [];
  const add = (kind, label, v, time, o = {}) => L.push({ kind, label, v, time, ...o });
  add('sec', 'TO OPEN', null, s('b1', 0.4));
  add('item', 'Land*', M.inv.land.v, at('b3', 0.55));
  add('item', 'Slabs', M.inv.ground.v, at('b4', 0.42));
  add('item', 'Canopy', M.inv.canopy.v, at('b4', 0.85));
  add('item', 'Wash tech', M.inv.tech.v, at('b7', 0.3));
  add('item', 'Payment', 'incl.', at('b7', 0.45));
  add('item', 'Vacuums etc.', M.inv.extras.v, at('b7', 0.8));
  add('item', 'Oil trap', M.inv.trap.v, at('b8', 0.7));
  add('item', 'Driveway', M.inv.paving.v, at('b9', 0.15));
  add('item', 'Utilities*', M.inv.utility.v, at('b9', 0.32));
  add('item', 'Plans', M.inv.design.v, at('b9', 0.5));
  add('item', 'Permits*', M.inv.permits.v, at('b9', 0.62));
  add('item', 'Chemicals*', M.inv.stock.v, at('b9', 0.82));
  add('rule', '', null, at('b10', 0.15));
  add('total', 'TOTAL', M.invTotal, at('b10', 0.25));
  add('sec', 'THE MONEY', null, s('m1', 0.2));
  add('item', 'Own 30%*', M.own, at('m1', 0.7));
  add('item', 'Loan, 3%', M.loan, at('m3', 0.3));
  add('item', 'Repay/year', -M.yearly, at('m5', 0.6), { tone: 'cost' });
  add('sec', 'A YEAR', null, s('y6', 0.0));
  add('item', 'Takings', M.gross, at('y6', 0.7));
  add('item', 'VAT 27%', -M.vat, at('y7', 0.6), { tone: 'cost' });
  add('total', 'Net', M.net, at('y8', 0.4));
  add('item', 'Water', -M.costs.water, at('r3', 0.5), { tone: 'cost' });
  add('item', 'Power', -M.costs.power, at('r4', 0.3), { tone: 'cost' });
  add('item', 'Gas', -M.costs.gas, at('r4', 0.8), { tone: 'cost' });
  add('item', 'Chemicals*', -M.costs.chem, at('r5', 0.75), { tone: 'cost' });
  add('item', 'Cards, data', -M.costs.card, at('r6', 0.35), { tone: 'cost' });
  add('item', 'Repairs*', -M.costs.maint, at('r6', 0.85), { tone: 'cost' });
  add('item', 'Other*', -(M.costs.ins + M.costs.clean + M.costs.sec + M.costs.acct + M.costs.other), at('r7', 0.7), { tone: 'cost' });
  add('item', 'Your time', 0, at('r8', 0.45));
  add('item', 'Local tax 2%', -M.hipa, at('t1', 0.75), { tone: 'cost' });
  add('item', 'Wear*', -M.dep, at('t2', 0.75), { tone: 'cost' });
  add('item', 'Interest', -M.interest, at('t3', 0.35), { tone: 'cost' });
  add('total', 'Profit', M.pbt, at('t3', 0.8));
  add('item', 'Corp. tax 9%', -M.tao, at('t5', 0.4), { tone: 'cost' });
  add('item', 'Income tax 15%', -M.pit, at('t6', 0.3), { tone: 'cost' });
  add('item', 'Soc. tax 13%', -M.szocho, at('t6', 0.55), { tone: 'cost' });
  add('rule', '', null, at('t8', 0.2), { double: true });
  add('big', 'YOURS/YEAR', M.yours, at('t8', 0.6));
  add('item', `Per hour`, '€' + dec(M.hourly, 2), at('t10', 0.6), { tone: 'green' });
  add('sec', 'VS THE BOND', null, s('g4', 0.0));
  add('item', 'Bond, 0 h', -M.bond, at('g4', 0.5), { tone: 'bond' });
  add('total', 'Work earns', M.extra, at('g5', 0.35));
  add('item', 'Per hour', '€' + dec(M.extraHourly, 2), at('g5', 0.8), { tone: 'green' });
  return L;
}
let RL = null;
const rowH = (l) => (l.kind === 'sec' ? 60 : l.kind === 'rule' ? 20 : l.kind === 'big' ? 62 : LH);
function receipt(t, a) {
  if (a <= 0) return;
  if (!RL) RL = receiptLines();
  A(a, () => {
    // paper with torn edges and a shadow
    const edge = (y, dir) => { for (let x = RX, i = 0; x <= RX + RW; x += 12, i++) ctx.lineTo(x, y + (i % 2 ? dir * 8 : 0)); };
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    ctx.beginPath(); ctx.moveTo(RX, RTOP); edge(RTOP, -1); ctx.lineTo(RX + RW, RBOT);
    for (let x = RX + RW, i = 0; x >= RX; x -= 12, i++) ctx.lineTo(x, RBOT + (i % 2 ? 8 : 0)); ctx.closePath();
    ctx.fillStyle = C.paper; ctx.fill(); ctx.restore();
    // header
    txt('MODEL CAR WASH', RX + RW / 2, RTOP + 44, { size: 34, weight: 800, family: HEAD, color: C.pInk, align: 'center', spacing: '1px' });
    txt('KECSKEMÉT · 4 BAYS', RX + RW / 2, RTOP + 92, { size: 32, weight: 500, family: MONO, color: C.pSoft, align: 'center' });
    txt('€1 = 369.70 Ft', RX + RW / 2, RTOP + 136, { size: 32, weight: 500, family: MONO, color: C.pSoft, align: 'center' });
    txt('* our assumption', RX + RW / 2, RTOP + 180, { size: 32, weight: 500, family: MONO, color: C.pSoft, align: 'center' });
    ctx.strokeStyle = C.pRule; ctx.lineWidth = 2; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(RX + RPAD, WIN0 - 12); ctx.lineTo(RX + RW - RPAD, WIN0 - 12); ctx.stroke(); ctx.setLineDash([]);
    // the lines: each slides in when printed; the list scrolls so the newest stays in the window
    let content = 0;
    const shown = RL.map((l) => { const u = eout(seg(t, l.time, l.time + 0.5)); content += rowH(l) * u; return u; });
    const scroll = Math.max(0, content - (WIN1 - WIN0 - 10));
    ctx.save(); ctx.beginPath(); ctx.rect(RX, WIN0 - 6, RW, WIN1 - WIN0 + 12); ctx.clip();
    let y = WIN0 - scroll;
    RL.forEach((l, i) => {
      const u = shown[i]; if (u <= 0) return;
      const h = rowH(l), yc = y + h / 2;
      y += h * u;
      if (yc < WIN0 - 40 || yc > WIN1 + 40) return;
      const fresh = span(t, l.time, l.time + 2.2, 0.2, 1.2);
      A(u, () => {
        if (fresh > 0) A(fresh * 0.55, () => { ctx.fillStyle = 'rgba(242,163,58,0.35)'; ctx.fillRect(RX + 8, yc - h / 2 + 2, RW - 16, h - 4); });
        const col = l.tone === 'cost' ? C.pCost : l.tone === 'green' ? C.pGreen : l.tone === 'bond' ? C.pBond : C.pInk;
        const xo = (1 - u) * 30;
        if (l.kind === 'sec') {
          txt(l.label, RX + RPAD + xo, yc + 6, { size: 32, weight: 800, family: HEAD, color: C.amberDk, spacing: '2px' });
        } else if (l.kind === 'rule') {
          ctx.strokeStyle = C.pInk; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(RX + RPAD, yc - (l.double ? 3 : 0)); ctx.lineTo(RX + RPAD + (RW - 2 * RPAD) * u, yc - (l.double ? 3 : 0)); ctx.stroke();
          if (l.double) { ctx.beginPath(); ctx.moveTo(RX + RPAD, yc + 3); ctx.lineTo(RX + RPAD + (RW - 2 * RPAD) * u, yc + 3); ctx.stroke(); }
        } else {
          const big = l.kind === 'big', bold = l.kind !== 'item';
          const val = typeof l.v === 'string' ? l.v : eu(l.v);
          const vs = big ? 38 : 32, ls = big ? 34 : 32;
          txtFit(l.label, RX + RPAD + xo, yc, RW - 2 * RPAD - textW(val, { size: vs, weight: 700, family: MONO }) - 16, { size: ls, weight: bold ? 700 : 500, family: MONO, color: bold ? C.pInk : C.pInk });
          txt(val, RX + RW - RPAD + xo, yc, { size: vs, weight: bold ? 700 : 600, family: MONO, color: big ? C.pGreen : col, align: 'right' });
        }
      });
    });
    ctx.restore();
    // fade lines out under the header and at the foot
    const fadeTop = ctx.createLinearGradient(0, WIN0 - 8, 0, WIN0 + 30); fadeTop.addColorStop(0, C.paper); fadeTop.addColorStop(1, 'rgba(244,236,217,0)');
    ctx.fillStyle = fadeTop; ctx.fillRect(RX, WIN0 - 8, RW, 38);
    const g = ctx.createLinearGradient(RX, 0, RX + RW, 0); g.addColorStop(0, 'rgba(0,0,0,0.05)'); g.addColorStop(0.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.06)');
    ctx.fillStyle = g; ctx.fillRect(RX, RTOP, RW, RBOT - RTOP);
  });
}

// ---------- a range bar: low to high, with our pick ----------
function rangeBar(x, y, w, lo, hi, pick, { a = 1, title = '', source = '', ftLo = null, ftHi = null, max = null, col = C.amber, u = 1 } = {}) {
  A(a, () => {
    const mx = max ?? hi * 1.15, X = (v) => x + (v / mx) * w;
    txt(title, x, y - 150, { size: 44, weight: 700, color: C.ink });
    ctx.fillStyle = C.ghost; rrect(x, y - 14, w, 28, 14, C.ghost);
    rrect(X(lo), y - 14, Math.max(8, (X(hi) - X(lo)) * u), 28, 14, C.amberDim, col, 2);
    txt(eu(lo), X(lo), y + 50, { size: 32, weight: 500, family: MONO, color: C.soft, align: 'center' });
    txt(eu(hi), X(hi), y + 50, { size: 32, weight: 500, family: MONO, color: C.soft, align: 'center' });
    const pu = eout(seg(u, 0.5, 1));
    if (pu > 0) A(pu, () => {
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(X(pick), y - 22); ctx.lineTo(X(pick) - 12, y - 42); ctx.lineTo(X(pick) + 12, y - 42); ctx.closePath(); ctx.fill();
      chip(eu(pick), X(pick), y - 74, { size: 36, family: MONO, weight: 700, color: col, bg: C.card });
    });
    if (source) txt(source, x, y + 104, { size: 32, weight: 500, color: C.soft });
  });
}

// ---------- cold open ----------
function partOpen(t) {
  const out = 1 - seg(t, e('o5', 0.3), e('o5', 1.3));
  A(out, () => {
    const up = eout(seg(t, s('o1', 0.0), s('o1', 1.6)));
    const p = { ground: 1, slab: up, canopy: fin(t, at('o1', 0.2), 0.8), walls: fin(t, at('o1', 0.3), 0.8), terminals: fin(t, at('o1', 0.55), 0.6),
      tech: fin(t, at('o1', 0.4), 0.8), vacuums: fin(t, at('o1', 0.5), 0.8), cars: eio(seg(t, at('o1', 0.3), at('o2', 0.5))), foam: span(t, at('o2', 0.2), e('o5', 1.0), 1.0, 0.6) };
    // o2: day into night and back: a dark veil
    const night = Math.sin(Math.PI * seg(t, s('o2', 0.2), e('o2', 0.3)));
    p.glow = night;
    if (night > 0) A(night * 0.55, () => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#03070c'); g.addColorStop(1, 'rgba(3,7,12,0.4)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); });
    washFront(900, 820, { bays: 4, bw: 240, hh: 360, p, t });
    if (night > 0) A(night, () => { ctx.fillStyle = '#e9e4d0'; ctx.beginPath(); ctx.arc(1560, 200, 46, 0, TAU); ctx.fill(); ctx.fillStyle = '#0b141c'; ctx.beginPath(); ctx.arc(1580, 186, 42, 0, TAU); ctx.fill(); });
    A(fin(t, at('o2', 0.4), 0.6) * (1 - seg(t, s('o3', 0), s('o3', 0.6))), () => chip('open day and night', 900, 330, { size: 38, color: C.amber }));
    A(up, () => diagramTag(120, 960));
    // o3: the bank, the bills, the taxes take their share
    const bites = [['the bank', C.bond, 0.35], ['the bills', C.water, 0.55], ['the taxes', C.cost, 0.75]];
    bites.forEach(([w, col, f], i) => {
      const u = fin(t, at('o3', f), 0.5) * (1 - seg(t, s('o4', 0.0), s('o4', 0.6)));
      if (u > 0) chip(w, 470 + i * 350, 250, { size: 38, color: col, a: u });
    });
    // o4: the teaser number
    const big = fin(t, at('o4', 0.55), 0.7);
    if (big > 0) A(big, () => {
      rrect(510, 190, 620, 190, 22, C.card, C.amber, 3);
      txt('€' + Math.round(M.hourly), 680, 290, { size: 120, weight: 700, family: MONO, color: C.amber, align: 'center' });
      txt('an hour', 900, 300, { size: 48, weight: 600, color: C.ink, align: 'left' });
      clockIcon(560, 285, 0, C.ink);
    });
    // o5: a bond, earning without you
    const bd = fin(t, at('o5', 0.35), 0.7);
    if (bd > 0) { bondSheet(1260, 220, 220, 160, bd); A(bd, () => txt('?', 1500, 300, { size: 110, weight: 800, color: C.bond })); }
  });
  // the title, until the first chapter card
  const ti = eout(seg(t, e('o5', 0.6), e('o5', 1.8)));
  A(ti, () => {
    txt('BOTTOM LINE', W / 2, 330, { size: 40, weight: 700, color: C.amber, align: 'center', spacing: '8px' });
    const l1 = 'What does a car wash', l2 = 'really leave you?';
    txt(l1, W / 2, 470 + (1 - ti) * 14, { size: 112, weight: 800, family: HEAD, align: 'center' });
    txt(l2, W / 2, 600 + (1 - ti) * 14, { size: 112, weight: 800, family: HEAD, align: 'center', color: C.amber });
    zigzag(W / 2 - 260, 690, 520, C.amber);
    txt('A self-service wash in Hungary, worked through to the bottom line', W / 2, 770, { size: 38, weight: 500, color: C.soft, align: 'center' });
  });
}
function zigzag(x, y, w, col, u = 1) {
  ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath();
  for (let i = 0, xx = x; xx <= x + w * u; xx += 14, i++) (i ? ctx.lineTo(xx, y + (i % 2 ? 7 : 0)) : ctx.moveTo(xx, y));
  ctx.stroke();
}

// ---------- 1: the plan ----------
function sitePlan(t, a) {
  A(a, () => {
    const sc = 17, px = 160, py = 210, pw = 50 * sc, ph = 30 * sc;
    // road along the bottom, with traffic
    ctx.fillStyle = C.road; ctx.fillRect(100, py + ph + 20, 1150, 110);
    ctx.strokeStyle = C.roadLine; ctx.lineWidth = 3; ctx.setLineDash([30, 24]); ctx.beginPath(); ctx.moveTo(100, py + ph + 75); ctx.lineTo(1250, py + ph + 75); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < 5; i++) {
      const xx = 100 + ((t * 120 + i * 260) % 1150), yy = py + ph + 48 + (i % 2) * 54;
      rrect(xx - 34, yy - 15, 68, 30, 8, [C.carA, C.carB, C.carC, C.carD, C.carB][i], null);
    }
    // the plot
    rrect(px, py, pw, ph, 4, 'rgba(26,51,38,0.55)', C.landLine, 3);
    // canopy with four bays (5 m x 6 m each) and the plant room
    const bx = px + 6 * sc, by = py + 4 * sc;
    rrect(bx - 8, by - 8, 4 * 5 * sc + 16, 6 * sc + 16, 6, null, C.amber, 3);
    for (let i = 0; i < 4; i++) { rrect(bx + i * 5 * sc + 4, by + 4, 5 * sc - 8, 6 * sc - 8, 4, 'rgba(106,120,132,0.7)', null); }
    rrect(bx - 4 * sc, by, 3 * sc, 6 * sc, 4, '#33424f', C.steel, 2);
    // two vacuum places, the trap, the in and out arrows
    for (let j = 0; j < 2; j++) rrect(px + 36 * sc + j * 6 * sc, py + 17 * sc, 5 * sc - 6, 8 * sc, 4, 'rgba(242,163,58,0.25)', C.amber, 2);
    rrect(bx + 8 * sc, by + 7.5 * sc, 4 * sc, 2 * sc, 6, 'rgba(92,198,220,0.35)', C.water, 2);
    arrow(px + 4 * sc, py + ph + 10, px + 4 * sc, py + ph - 3 * sc, C.ink, { w: 4 });
    arrow(px + 46 * sc, py + ph - 3 * sc, px + 46 * sc, py + ph + 10, C.ink, { w: 4 });
    txt('50 m', px + pw / 2, py - 28, { size: 32, weight: 600, family: MONO, color: C.soft, align: 'center' });
    txt('30 m', px + pw + 50, py + ph / 2, { size: 32, weight: 600, family: MONO, color: C.soft, align: 'center' });
    chip(fmt(1500) + ' m²', px + pw / 2, py + ph * 0.74, { size: 40, family: MONO, weight: 700, color: C.green });
    txt('4 bays', bx + 10 * sc, by + 6 * sc + 44, { size: 32, weight: 600, color: C.ink, align: 'center' });
    txt('vacuums', px + 41.5 * sc, py + 17 * sc - 28, { size: 32, weight: 600, color: C.amber, align: 'center' });
    diagramTag(px, py + ph + 170, 'site plan, diagram');
  });
}
function partPlan(t) {
  // p1: the map
  const mp = span(t, s('p1', -0.6), s('p2', 0.4), 0.8, 0.8);
  if (mp > 0) {
    hungaryMap(mp);
    A(mp, () => {
      const bp = MAPP(19.04, 47.5), kp = MAPP(19.69, 46.91);
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(...bp, 9, 0, TAU); ctx.fill();
      txt('Budapest', bp[0] - 18, bp[1] - 30, { size: 34, weight: 600, color: C.soft, align: 'right' });
      const kk = fin(t, at('p1', 0.3), 0.8);
      A(kk, () => {
        ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(...kp, 13 + 4 * Math.sin(t * 3), 0, TAU); ctx.fill();
        txt('Kecskemét', kp[0] + 24, kp[1] + 6, { size: 44, weight: 700, color: C.amber });
      });
    });
  }
  // p2: the site plan
  const sp = span(t, s('p2', 0.0), s('p3', 0.6), 0.8, 0.8);
  if (sp > 0) sitePlan(t, sp);
  // p3, p4: the wash itself, then how people pay
  const wf = span(t, s('p3', 0.0), e('p5', 0.6) + 1.2, 0.8, 0.8);
  if (wf > 0) A(wf, () => {
    const p = { ground: 1, slab: 1, canopy: fin(t, at('p3', 0.1), 0.6), walls: 1, terminals: fin(t, at('p4', 0.05), 0.6), tech: 1, vacuums: fin(t, at('p3', 0.65), 0.6), cars: eio(seg(t, at('p3', 0.2), at('p4', 0.4))), foam: span(t, at('p4', 0.3), e('p4', 0.4), 0.6, 0.6) };
    washFront(700, 640, { bays: 4, bw: 180, hh: 280, p, t });
    A(fin(t, at('p3', 0.3), 0.6) * (1 - seg(t, s('p4', 0.0), s('p4', 0.5))), () => { chip('4 bays', 520, 760, { size: 40, color: C.amber }); chip('2 vacuums', 1060, 760, { size: 40, color: C.amber }); });
    const pay = fin(t, at('p4', 0.05), 0.6) * (1 - seg(t, at('p4', 0.62), at('p4', 0.75)));
    if (pay > 0) A(pay, () => {
      coin(430, 800, 30); cardIcon(560, 800, 84); phoneIcon(680, 800, 70, C.ink);
      txt('coin, card or phone', 740, 800, { size: 38, weight: 600, color: C.ink });
    });
    const co = fin(t, at('p4', 0.62), 0.6) * (1 - seg(t, s('p5', 0.0), s('p5', 0.5)));
    if (co > 0) A(co, () => { chip('your small company', 470, 800, { size: 38, color: C.ink }); chip('+ your day job', 900, 800, { size: 38, color: C.soft }); });
    diagramTag(150, 900);
  });
  // p5: the rate and the rule
  const rt = fin(t, at('p5', 0.0), 0.6) * (1 - seg(t, e('p5', 0.2), e('p5', 1.0)));
  if (rt > 0) A(rt, () => {
    rrect(270, 740, 840, 150, 18, C.card, C.amber, 3);
    txt('€1 = 369.70 Ft', 690, 790, { size: 54, weight: 700, family: MONO, color: C.amber, align: 'center' });
    txt('MNB official rate, 27 November 2026', 690, 850, { size: 32, weight: 500, color: C.soft, align: 'center' });
  });
}

// ---------- 2: the build ----------
// Each item: [line key, fraction, inv key, title, source note, build-progress parts]
const BUILD = [
  ['b2', 0.25, 'land', 'Land, 1,500 m²', 'listings: 7,400–48,000 Ft/m²; we assume 25,000', ['ground']],
  ['b4', 0.05, 'ground', 'Slabs with floor heating, 4 bays', 'builders’ guide 2026: 2.5–5.5 M Ft a bay', ['slab']],
  ['b4', 0.55, 'canopy', 'Steel canopy and walls, 4 bays', 'builders’ guide 2026: 2.0–3.8 M Ft a bay', ['canopy', 'walls']],
  ['b5', 0.1, 'tech', 'Wash technology, 4 bays', 'builders’ guide: 25–58 M Ft; a dealer: 2 bays 19.9 M Ft', ['tech', 'terminals']],
  ['b7', 0.62, 'extras', 'Vacuums, changer, cameras', 'builders’ guide 2026: 4.0–6.7 M Ft', ['vacuums']],
  ['b8', 0.1, 'trap', 'Sludge and oil trap', 'builders’ guide 2026: 1.2–4.5 M Ft', ['trap']],
  ['b9', 0.05, 'paving', 'Driveway and vacuum area', 'builders’ guide 2026: 5–15 M Ft', []],
  ['b9', 0.3, 'utility', 'Water, power, gas, sewer', 'builders’ guide 3.3–12.4 M Ft, plus utility fees*', ['pipes']],
  ['b9', 0.5, 'design', 'Plans and site supervision', 'builders’ guide 2026: 1.3–8.5 M Ft', []],
  ['b9', 0.78, 'stock', 'Starting stock of chemicals*', 'our assumption: about two months', []],
];
function partBuild(t) {
  // b1: VAT note
  const v = span(t, s('b1', 0.0), at('b2', 0.25), 0.6, 0.5);
  if (v > 0) A(v, () => {
    chip('prices without VAT', 470, 300, { size: 40, color: C.amber });
    chip('the company reclaims it', 900, 400, { size: 36, color: C.soft });
    chip('builders’ guide · dealers · listings', 690, 520, { size: 36, color: C.ink });
  });
  // the wash assembles as the items are added
  const asm = span(t, s('b2', 0.0), e('b10', 2.0), 0.8, 0.8);
  if (asm > 0) {
    const p = { ground: 1 };
    BUILD.forEach(([key, f, , , , parts]) => parts.forEach((q) => { p[q] = Math.max(p[q] ?? 0, fin(t, at(key, f), 1.0)); }));
    p.glow = fin(t, at('b10', 0.2), 1.0);
    A(asm, () => {
      washFront(700, 870, { bays: 4, bw: 160, hh: 250, p, t });
      diagramTag(110, 965, 'diagram');
    });
  }
  // the range for the current item, above the wash
  BUILD.forEach(([key, f, ik, title, src], i) => {
    const t0 = at(key, f), next = BUILD[i + 1] ? at(BUILD[i + 1][0], BUILD[i + 1][1]) : s('b10', 0.0);
    const a = span(t, t0, next + 0.3, 0.5, 0.5);
    if (a <= 0) return;
    const it = M.inv[ik];
    rangeBar(150, 390, 1080, it.lo, it.hi, it.v, { a, title, source: src, u: eio(seg(t, t0, t0 + 1.2)), max: it.hi * 1.2 });
  });
  // b10: the total
  const tot = span(t, s('b10', 0.0), e('b10', 2.2), 0.6, 0.6);
  if (tot > 0) A(tot, () => {
    txt('TO OPEN', 690, 210, { size: 40, weight: 700, color: C.amber, align: 'center', spacing: '4px' });
    txt(eu(M.invTotal), 690, 310, { size: 110, weight: 700, family: MONO, color: C.ink, align: 'center' });
    const u = fin(t, at('b10', 0.45), 0.6);
    A(u, () => {
      txt('without the land ' + eu(M.noLand), 690, 410, { size: 38, weight: 600, color: C.soft, align: 'center' });
      txt('guide, 4 bays: ' + ek(M.guideLo) + '–' + ek(M.guideHi), 690, 466, { size: 34, weight: 500, color: C.faint, align: 'center' });
    });
  });
}

// ---------- 3: the money ----------
function partMoney(t) {
  const X0 = 150, X1 = 1240, BY = 300, BH = 110;
  const own = M.own / M.invTotal;
  const bar = span(t, s('m1', 0.0), e('m5', 1.4), 0.6, 0.8);
  if (bar > 0) A(bar, () => {
    txt('Opening cost ' + eu(M.invTotal), X0, BY - 60, { size: 40, weight: 700, color: C.ink });
    const sp = eio(seg(t, at('m1', 0.4), at('m1', 0.9)));
    rrect(X0, BY, (X1 - X0), BH, 14, C.ghost, C.faint, 2);
    rrect(X0, BY, (X1 - X0) * own, BH, 14, C.amber, null);
    A(sp, () => {
      rrect(X0 + (X1 - X0) * own + 6, BY, (X1 - X0) * (1 - own) - 6, BH, 14, C.steelMid, C.bond, 2);
      txt('loan 70%', X0 + (X1 - X0) * (own + (1 - own) / 2), BY + BH / 2, { size: 40, weight: 700, color: C.ink, align: 'center' });
      txt(eu(M.loan), X0 + (X1 - X0) * (own + (1 - own) / 2), BY + BH + 40, { size: 36, weight: 600, family: MONO, color: C.bond, align: 'center' });
    });
    txt('own 30%*', X0 + (X1 - X0) * own / 2, BY + BH / 2, { size: 40, weight: 700, color: '#20160a', align: 'center' });
    txt(eu(M.own), X0 + (X1 - X0) * own / 2, BY + BH + 40, { size: 36, weight: 600, family: MONO, color: C.amber, align: 'center' });
  });
  // m2-m3: the loan's card
  const ln = span(t, s('m2', 0.0), s('m5', 0.4), 0.6, 0.6);
  if (ln > 0) A(ln, () => {
    rrect(150, 520, 1090, 370, 20, C.card, C.bond, 3);
    bankIcon(240, 610, 46);
    txt('Széchenyi Mikrohitel MAX+', 320, 600, { size: 46, weight: 700, color: C.ink });
    txt('state-backed · start-ups can apply', 320, 656, { size: 34, weight: 500, color: C.soft });
    const r = fin(t, at('m3', 0.1), 0.6);
    A(r, () => {
      chip('fixed 3% a year', 370, 750, { size: 40, color: C.amber, weight: 700 });
      chip('up to 10 years', 760, 750, { size: 40, color: C.ink });
    });
    A(fin(t, at('m3', 0.5), 0.6), () => txt('MNB base rate 5.5%', 260, 828, { size: 34, weight: 600, color: C.soft }));
    A(fin(t, at('m3', 0.78), 0.6), () => txt('security: a mortgage on the site', 1200, 828, { size: 34, weight: 500, color: C.soft, align: 'right' }));
  });
  // m5: ten years of repayments, interest and principal
  const rp = span(t, s('m5', 0.0), e('m5', 1.6), 0.6, 0.8);
  if (rp > 0) A(rp, () => {
    const bx = 200, bw = 86, gap = 24, base = 920, sc = 240 / M.yearly;
    txt(eu(M.yearly) + ' a year', 690, 530, { size: 56, weight: 700, family: MONO, color: C.ink, align: 'center' });
    txt(fmt(M.monthlyFt) + ' Ft a month · 10 years', 690, 588, { size: 34, weight: 500, color: C.soft, align: 'center' });
    M.sched.forEach((y, i) => {
      const u = eout(seg(t, at('m5', 0.35) + i * 0.12, at('m5', 0.35) + i * 0.12 + 0.5));
      if (u <= 0) return;
      const x = bx + i * (bw + gap), hp = y.p * sc * u, hi = y.i * sc * u;
      ctx.fillStyle = C.bond; ctx.fillRect(x, base - hp, bw, hp);
      ctx.fillStyle = C.cost; ctx.fillRect(x, base - hp - hi, bw, hi);
      txt(String(i + 1), x + bw / 2, base + 32, { size: 32, weight: 500, family: MONO, color: C.soft, align: 'center' });
    });
    A(fin(t, at('m5', 0.8), 0.6), () => {
      ctx.fillStyle = C.cost; ctx.fillRect(330, 636, 26, 26); txt('interest', 370, 650, { size: 32, color: C.ink });
      ctx.fillStyle = C.bond; ctx.fillRect(620, 636, 26, 26); txt('paying off the loan', 660, 650, { size: 32, color: C.ink });
    });
  });
}

// ---------- 4: a year of washes ----------
function priceBoard(x, y, a, t) {
  A(a, () => {
    rrect(x, y, 560, 230, 18, '#0b0f14', C.amber, 3);
    txt('300', x + 250, y + 105, { size: 110, weight: 700, family: MONO, color: C.amber, align: 'right' });
    txt('Ft / min', x + 270, y + 105, { size: 46, weight: 600, family: MONO, color: C.amber });
    txt('usual range 100–300 Ft', x + 280, y + 190, { size: 32, weight: 500, color: C.soft, align: 'center' });
  });
}
function partYear(t) {
  // y1-y2: the price board and the wash timer
  const pb = span(t, s('y1', 0.0), e('y2', 0.6), 0.6, 0.6);
  if (pb > 0) priceBoard(150, 220, pb, t);
  const tm = span(t, s('y2', 0.0), e('y2', 0.8), 0.6, 0.6);
  if (tm > 0) A(tm, () => {
    const u = eio(seg(t, at('y2', 0.2), at('y2', 0.6)));
    clockIcon(860, 330, 70, C.ink, u * TAU * 6 / 60 * 10);
    txt(`${M.minutes} min*`, 960, 300, { size: 54, weight: 700, family: MONO, color: C.ink });
    txt('= ' + fmt(M.perWashFt) + ' Ft', 960, 368, { size: 54, weight: 700, family: MONO, color: C.amber });
    const v = fin(t, at('y2', 0.75), 0.5);
    A(v, () => { chip('1 in 3 also vacuums: +500 Ft*', 690, 560, { size: 38, color: C.ink }); });
    for (let i = 0; i < 6; i++) { const cu = fin(t, at('y2', 0.25) + i * 0.25, 0.3); if (cu > 0) A(cu, () => coin(250 + i * 70, 520 - i * 4, 26)); }
  });
  // y3: how many cars: the plan's 26 against our 12
  const hm = span(t, s('y3', 0.0), e('y3', 0.4), 0.6, 0.6);
  if (hm > 0) A(hm, () => {
    const sc = 19, base = 860;
    [[26, 'Gyöngyös plan, 2023', C.soft, 0.2, 420], [12, 'our model*', C.amber, 0.65, 900]].forEach(([v, l, col, f, x]) => {
      const u = eio(seg(t, at('y3', f), at('y3', f) + 0.8));
      rrect(x - 90, base - v * sc * u, 180, v * sc * u, 10, col === C.amber ? C.amber : C.steelMid, null);
      A(u, () => { txt(String(v), x, base - v * sc * u - 40, { size: 60, weight: 700, family: MONO, color: col, align: 'center' }); txt(l, x, base + 40, { size: 34, weight: 600, color: col, align: 'center' }); });
    });
    txt('cars a bay a day', 660, 220, { size: 40, weight: 700, color: C.ink, align: 'center' });
  });
  // y4-y6: the months, left to right
  const X0 = 150, X1 = 1250, base = 760, mh = 26;
  const mc = span(t, s('y4', 0.0), s('y7', 1.0), 0.6, 0.8);
  if (mc > 0) A(mc * (1 - seg(t, s('y7', 0.0), s('y7', 0.8))), () => {
    const cw = (X1 - X0) / 12;
    const toE = fin(t, at('y6', 0.2), 1.0);
    A(1 - toE, () => txt('cars a bay a day, our assumption', X0, 190, { size: 38, weight: 700, color: C.ink }));
    A(toE, () => txt('takings a month, with VAT', X0, 190, { size: 38, weight: 700, color: C.green }));
    M.months.forEach((m, i) => {
      const u = eout(seg(t, s('y4', 0.2) + i * 0.35, s('y4', 0.2) + i * 0.35 + 0.7));
      const x = X0 + i * cw + 10, bw = cw - 20, h = m.perBay * mh * u;
      const cold = m.perBay < 10;
      rrect(x, base - h, bw, h, 8, cold ? C.water : C.amber, null);
      txt(m.m, x + bw / 2, base + 34, { size: 32, weight: 600, color: C.soft, align: 'center' });
      A(u * (1 - toE), () => txt(m.perBay.toFixed(0), x + bw / 2, base - h - 30, { size: 32, weight: 600, family: MONO, color: C.ink, align: 'center' }));
      A(u * toE, () => txt(ek(m.gross), x + bw / 2, base - h - 30, { size: 32, weight: 600, family: MONO, color: C.green, align: 'center' }));
    });
    // weather: frost in winter, spring cleaning, rain and holidays in summer
    const w1 = fin(t, at('y4', 0.4), 0.6), w2 = fin(t, at('y5', 0.1), 0.6), w3 = fin(t, at('y5', 0.6), 0.6);
    A(w1, () => { [0, 1, 11].forEach((i) => snowflake(X0 + i * cw + cw / 2, 290, 22, C.water)); });
    A(w2, () => { [2, 3, 4].forEach((i) => flower(X0 + i * cw + cw / 2, 270, 28)); });
    A(w3, () => { cloud(X0 + 5 * cw + cw / 2, 260, 40); sun(X0 + 6.5 * cw + cw / 2, 260, 36); });
    const sum = fin(t, at('y6', 0.55), 0.6);
    A(sum, () => {
      rrect(X0 + 330, 840, 770, 110, 16, C.card, C.green, 3);
      txt(fmt(Math.round(M.washes / 100) * 100) + ' washes', X0 + 380, 895, { size: 40, weight: 600, color: C.ink });
      txt(eu(M.gross), X0 + 1060, 895, { size: 52, weight: 700, family: MONO, color: C.green, align: 'right' });
    });
  });
  // y7-y8: the VAT inside the price
  const vt = span(t, s('y7', 0.0), e('y8', 1.4), 0.6, 0.8);
  if (vt > 0) A(vt, () => {
    const X = 150, Wd = 1090, Y = 430, Hh = 120, f = M.net / M.gross, u = eio(seg(t, at('y7', 0.15), at('y7', 0.6)));
    txt('every euro taken', X, Y - 50, { size: 38, weight: 700, color: C.ink });
    rrect(X, Y, Wd * f, Hh, 14, C.green, null);
    const off = u * 70;
    rrect(X + Wd * f + 8 + off, Y + off * 0.4, Wd * (1 - f) - 8, Hh, 14, C.cost, null);
    txt('VAT 27%', X + Wd * f + 8 + off + Wd * (1 - f) / 2, Y + Hh / 2 + off * 0.4, { size: 36, weight: 700, color: '#2a0f08', align: 'center' });
    A(u, () => { txt(eu(-M.vat), X + Wd * f + off + Wd * (1 - f) / 2, Y + Hh + 50 + off * 0.4, { size: 40, weight: 700, family: MONO, color: C.cost, align: 'center' }); txt('to the tax office', X + Wd * f + off + Wd * (1 - f) / 2, Y + Hh + 100 + off * 0.4, { size: 32, color: C.soft, align: 'center' }); });
    const n = fin(t, at('y8', 0.2), 0.6);
    A(n, () => { txt(eu(M.net), X + Wd * f / 2, Y + Hh / 2, { size: 60, weight: 700, family: MONO, color: '#0c2410', align: 'center' }); txt('real takings', X + Wd * f / 2, Y + Hh + 50, { size: 36, weight: 600, color: C.green, align: 'center' }); });
  });
}

// ---------- 5: running costs ----------
const COSTS = [
  ['water', 'Water and sewage', C.water, 'r3', 0.3], ['power', 'Electricity', C.amber, 'r4', 0.15], ['gas', 'Gas', C.cost, 'r4', 0.7],
  ['chem', 'Chemicals*', C.green, 'r5', 0.6], ['card', 'Cards, data link', C.bond, 'r6', 0.2], ['maint', 'Repairs*', C.steel, 'r6', 0.7],
  ['other', 'Insurance, cleaning, etc.*', C.soft, 'r7', 0.5], ['you', 'Your time', C.ink, 'r8', 0.35],
];
function partCosts(t) {
  // r1-r2: a drop and the tariff
  const dr = span(t, s('r1', 0.0), s('r3', 0.4), 0.6, 0.6);
  if (dr > 0) A(dr, () => {
    drop(330, 420, 90);
    txt('80 L', 330, 450, { size: 60, weight: 700, family: MONO, color: '#062a33', align: 'center' });
    txt('a wash (Kärcher)', 330, 600, { size: 36, weight: 600, color: C.water, align: 'center' });
    const tf = fin(t, at('r2', 0.1), 0.6);
    A(tf, () => {
      rrect(560, 290, 680, 260, 18, C.card, C.water, 3);
      txt('non-household tariff, from July 2026', 900, 340, { size: 32, weight: 500, color: C.soft, align: 'center' });
      txt('water', 620, 420, { size: 40, weight: 600, color: C.ink }); txt('623 Ft/m³', 1200, 420, { size: 44, weight: 700, family: MONO, color: C.water, align: 'right' });
      txt('sewage', 620, 490, { size: 40, weight: 600, color: C.ink }); txt('954 Ft/m³', 1200, 490, { size: 44, weight: 700, family: MONO, color: C.water, align: 'right' });
    });
  });
  // the cost bars, one by one
  const cb = span(t, s('r3', 0.0), e('r9', 1.0), 0.6, 0.8);
  if (cb > 0) A(cb * (1 - seg(t, at('r9', 0.35), at('r9', 0.6))), () => {
    const X = 560, Y0 = 250, rowh = 82, sc = 600 / 7000;
    COSTS.forEach(([key, label, col, line, f], i) => {
      const u = eio(seg(t, at(line, f), at(line, f) + 0.8));
      if (u <= 0) return;
      const v = key === 'other' ? M.costs.ins + M.costs.clean + M.costs.sec + M.costs.acct + M.costs.other : M.costs[key];
      const y = Y0 + i * rowh;
      A(Math.min(1, u * 2), () => txtFit(label, X - 24, y, 420, { size: 36, weight: 600, color: C.ink, align: 'right' }));
      rrect(X, y - 22, Math.max(6, v * sc * u), 44, 10, col, null);
      A(u, () => txt(key === 'you' ? '€0' : eu(v), X + v * sc * u + 18, y, { size: 36, weight: 700, family: MONO, color: col }));
    });
    A(fin(t, at('r8', 0.45), 0.6), () => clockIcon(X + 160, Y0 + 7 * rowh, 26, C.ink, t));
  });
  // r9: what is left before the loan, the wear and the taxes
  const lf = span(t, at('r9', 0.5), e('r9', 1.8), 0.6, 0.8);
  if (lf > 0) A(lf, () => {
    const X = 150, Wd = 1090, Y = 430, Hh = 130, f = M.running / M.net;
    txt('real takings ' + eu(M.net), X, Y - 50, { size: 40, weight: 700, color: C.ink });
    rrect(X, Y, Wd * f, Hh, 14, C.cost, null);
    rrect(X + Wd * f + 8, Y, Wd * (1 - f) - 8, Hh, 14, C.green, null);
    txt(eu(-M.running), X + Wd * f / 2, Y + Hh / 2, { size: 52, weight: 700, family: MONO, color: '#2a0f08', align: 'center' });
    txt(eu(M.ebitda), X + Wd * f + Wd * (1 - f) / 2, Y + Hh / 2, { size: 52, weight: 700, family: MONO, color: '#0c2410', align: 'center' });
    txt('running costs', X + Wd * f / 2, Y + Hh + 46, { size: 34, weight: 600, color: C.cost, align: 'center' });
    txt('left, before loan, wear, taxes', X + Wd * f + Wd * (1 - f) / 2, Y + Hh + 46, { size: 34, weight: 600, color: C.green, align: 'center' });
  });
}

// ---------- 6: the bottom line ----------
function partBottom(t) {
  // the waterfall: from what is left after running costs down to what you keep
  const X0 = 170, BW = 122, GAP = 40, BASE = 900, SC = 430 / 42000;
  const steps = [
    ['left', M.ebitda, 'start', 't1', 0.0, C.green],
    ['local tax', -M.hipa, 'down', 't1', 0.6, C.cost],
    ['wear*', -M.dep, 'down', 't2', 0.5, C.cost],
    ['interest', -M.interest, 'down', 't3', 0.25, C.cost],
    ['corp. tax', -M.tao, 'down', 't5', 0.3, C.cost],
    ['div. taxes', -(M.pit + M.szocho), 'down', 't6', 0.5, C.cost],
    ['yours', M.yours, 'end', 't8', 0.45, C.green],
  ];
  const wf = span(t, s('t1', 0.0), at('t9', 0.1), 0.6, 0.8);
  if (wf > 0) A(wf, () => {
    let level = 0;
    steps.forEach(([label, v, kind, key, f, col], i) => {
      const u = eio(seg(t, at(key, f), at(key, f) + 0.8));
      const x = X0 + i * (BW + GAP);
      let top, bot;
      if (kind === 'start') { top = v; bot = 0; level = v; } else if (kind === 'end') { top = v; bot = 0; } else { top = level; bot = level + v; level = bot; }
      if (u <= 0) return;
      const yT = BASE - top * SC, yB = BASE - bot * SC, h = (yB - yT) * u;
      rrect(x, kind === 'down' ? yT : yB - h, BW, Math.max(4, h), 8, col, null);
      A(u, () => {
        txtFit(label, x + BW / 2, BASE + 34, BW + GAP - 6, { size: 32, weight: 600, color: C.soft, align: 'center' });
        const vy = kind === 'down' ? yB + 30 : yT - 30;
        txtFit(eu(v), x + BW / 2, Math.min(vy, BASE - 20), BW + GAP - 4, { size: 32, weight: 700, family: MONO, color: col, align: 'center' });
      });
      if (i > 0 && i < steps.length - 1) { ctx.strokeStyle = C.faint; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(x - GAP, yT); ctx.lineTo(x, yT); ctx.stroke(); ctx.setLineDash([]); }
    });
    // the profit before tax, marked after the interest
    A(fin(t, at('t3', 0.75), 0.5), () => chip('profit ' + eu(M.pbt), X0 + 4 * (BW + GAP) + BW / 2, BASE - M.pbt * SC - 120, { size: 32, family: MONO, color: C.ink }));
    ctx.fillStyle = C.faint; ctx.fillRect(X0 - 20, BASE, 7 * (BW + GAP), 2);
  });
  // t4: corporate tax or KIVA
  const kv = span(t, s('t4', 0.0), e('t5', 0.2), 0.6, 0.6);
  if (kv > 0) A(kv, () => {
    rrect(560, 170, 690, 200, 16, C.card, C.faint, 2);
    txt('corporate tax: 9% of profit', 590, 225, { size: 34, weight: 600, color: C.ink });
    txt(eu(M.tao), 1220, 225, { size: 34, weight: 700, family: MONO, color: C.amber, align: 'right' });
    txt('KIVA: 10% of the payout', 590, 290, { size: 34, weight: 600, color: C.soft });
    txt(eu(M.kiva), 1220, 290, { size: 34, weight: 700, family: MONO, color: C.soft, align: 'right' });
    txt('no staff: about the same', 905, 340, { size: 32, weight: 500, color: C.faint, align: 'center' });
  });
  // t6-t7: the dividend taxes
  const dv = span(t, s('t6', 0.0), e('t7', 0.4), 0.6, 0.6);
  if (dv > 0) A(dv, () => {
    rrect(560, 150, 690, 260, 16, C.card, C.faint, 2);
    txt('on the dividend', 590, 200, { size: 34, weight: 700, color: C.ink });
    txt('15% income tax', 590, 256, { size: 34, weight: 600, color: C.cost });
    txt('13% social contribution tax', 590, 310, { size: 34, weight: 600, color: C.cost });
    txt('until income reaches 7.7 M Ft', 590, 360, { size: 32, weight: 500, color: C.soft });
    A(fin(t, at('t7', 0.35), 0.6), () => chip('wash your only job? + ' + eu(M.onlyJob) + ' a year', 905, 450, { size: 32, color: C.amber }));
  });
  // t8-t10: the bottom line, hours, pay per hour
  const bl = span(t, at('t9', 0.0), e('t11', 1.4), 0.6, 0.8);
  if (bl > 0) A(bl, () => {
    txt('THE BOTTOM LINE', 690, 250, { size: 40, weight: 700, color: C.amber, align: 'center', spacing: '4px' });
    txt(eu(M.yours) + ' a year', 690, 350, { size: 84, weight: 700, family: MONO, color: C.green, align: 'center' });
    const tasks = ['coins', 'cleaning', 'refilling', 'jams'];
    tasks.forEach((w, i) => { const u = fin(t, at('t9', 0.35 + i * 0.12), 0.4); if (u > 0) chip(w, 300 + i * 260, 480, { size: 36, color: C.ink, a: u }); });
    A(fin(t, at('t9', 0.15), 0.6), () => { clockIcon(240, 600, 46, C.amber, t * 0.8); txt('2 h a day* = ' + fmt(M.hours) + ' h a year', 310, 600, { size: 44, weight: 600, color: C.ink }); });
    const ph = fin(t, at('t10', 0.4), 0.7);
    A(ph, () => {
      rrect(330, 670, 720, 150, 20, C.card, C.green, 3);
      txt('€' + dec(M.hourly, 2), 600, 745, { size: 80, weight: 700, family: MONO, color: C.green, align: 'center' });
      txt('an hour', 820, 730, { size: 40, weight: 600, color: C.ink });
      txt(fmt(M.hourlyFt) + ' Ft', 820, 778, { size: 34, weight: 500, family: MONO, color: C.soft });
    });
    const cs = fin(t, at('t11', 0.2), 0.6);
    A(cs, () => {
      const X = 170, Wd = 1050, f = Math.max(0.05, M.cash / M.after);
      txt('while the loan runs', X, 870, { size: 32, weight: 600, color: C.soft });
      rrect(X + 330, 848, Wd * 0.68 * f, 44, 8, C.green, null);
      rrect(X + 330 + Wd * 0.68 * f + 6, 848, Wd * 0.68 * (1 - f) - 6, 44, 8, C.bond, null);
      txt('cash ' + eu(M.cash), X + 340, 922, { size: 32, weight: 700, family: MONO, color: C.green });
      txt('pays off the loan', X + 330 + Wd * 0.68 - 4, 922, { size: 32, weight: 600, color: C.bond, align: 'right' });
    });
  });
}

// ---------- 7: against the bond ----------
function partBond(t) {
  const a0 = span(t, s('g1', 0.0), e('g6', 1.6), 0.6, 0.8);
  if (a0 <= 0) return;
  A(a0, () => {
    const LX = 190, RXc = 760, CW = 470, TOP = 190;
    // the two columns
    rrect(LX, TOP, CW, 700, 22, C.card, C.amber, 3);
    rrect(RXc, TOP, CW, 700, 22, C.card, C.bond, 3);
    txt('CAR WASH', LX + CW / 2, TOP + 56, { size: 42, weight: 800, color: C.amber, align: 'center', spacing: '2px' });
    txt('BOND', RXc + CW / 2, TOP + 56, { size: 42, weight: 800, color: C.bond, align: 'center', spacing: '2px' });
    txt('your money ' + eu(M.own), LX + CW / 2, TOP + 116, { size: 34, weight: 600, family: MONO, color: C.soft, align: 'center' });
    txt('your money ' + eu(M.own), RXc + CW / 2, TOP + 116, { size: 34, weight: 600, family: MONO, color: C.soft, align: 'center' });
    // g2-g3: which bond
    const bd = fin(t, at('g2', 0.05), 0.6);
    A(bd, () => {
      txt('MÁP Plusz 2031/M6', RXc + CW / 2, TOP + 180, { size: 36, weight: 700, color: C.ink, align: 'center' });
      txtFit('5 years, 5.00% rising to 6.00%', RXc + CW / 2, TOP + 228, CW - 40, { size: 32, weight: 500, color: C.soft, align: 'center' });
      A(fin(t, at('g3', 0.1), 0.6), () => { txt('yield 5.47% · tax-free', RXc + CW / 2, TOP + 276, { size: 34, weight: 700, color: C.bond, align: 'center' }); txt('ÁKK, from 1 October 2026', RXc + CW / 2, TOP + 320, { size: 32, weight: 500, color: C.soft, align: 'center' }); });
    });
    A(fin(t, at('g1', 0.5), 0.6), () => {
      txt('4 bays, Kecskemét', LX + CW / 2, TOP + 180, { size: 36, weight: 700, color: C.ink, align: 'center' });
      txt('loan, risk, your time', LX + CW / 2, TOP + 228, { size: 32, weight: 500, color: C.soft, align: 'center' });
    });
    // g4-g5: income bars and hours
    const sc = 290 / 12000, base = TOP + 610;
    const ub = eio(seg(t, at('g4', 0.3), at('g4', 0.9))), uw = eio(seg(t, at('g5', 0.0), at('g5', 0.4)));
    rrect(RXc + CW / 2 - 70, base - M.bond * sc * ub, 140, M.bond * sc * ub, 10, C.bond, null);
    A(ub, () => txt(eu(M.bond), RXc + CW / 2, base - M.bond * sc * ub - 34, { size: 40, weight: 700, family: MONO, color: C.bond, align: 'center' }));
    rrect(LX + CW / 2 - 70, base - M.yours * sc * uw, 140, M.yours * sc * uw, 10, C.green, null);
    A(uw, () => txt(eu(M.yours), LX + CW / 2, base - M.yours * sc * uw - 34, { size: 40, weight: 700, family: MONO, color: C.green, align: 'center' }));
    // the bond's level drawn across the wash bar: the part above it is what the work earns
    const ex = fin(t, at('g5', 0.35), 0.6);
    A(ex, () => {
      ctx.strokeStyle = C.bond; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(LX + CW / 2 - 110, base - M.bond * sc); ctx.lineTo(RXc + CW / 2 + 90, base - M.bond * sc); ctx.stroke(); ctx.setLineDash([]);
      txt('+' + eu(M.extra), LX + CW / 2 + 90, base - (M.bond + M.extra / 2) * sc, { size: 34, weight: 700, family: MONO, color: C.amber });
    });
    A(ub, () => txt('0 hours', RXc + CW / 2, base + 50, { size: 36, weight: 700, color: C.ink, align: 'center' }));
    A(uw, () => txt(fmt(M.hours) + ' hours', LX + CW / 2, base + 50, { size: 36, weight: 700, color: C.ink, align: 'center' }));
    // g5-g6: what the work earns an hour, against the minimum wage
    const wk = fin(t, at('g5', 0.7), 0.6);
    A(wk, () => {
      txt('your work: €' + dec(M.extraHourly, 2) + ' an hour', 690, 945 - 30, { size: 40, weight: 700, color: C.amber, align: 'center' });
    });
    const mw = fin(t, at('g6', 0.1), 0.6);
    A(mw, () => txt('minimum wage after tax: €' + dec(M.minNetHour, 2) + ' an hour', 690, 960, { size: 32, weight: 500, color: C.soft, align: 'center' }));
  });
}

// ---------- 8: stress test ----------
function partStress(t) {
  const a0 = span(t, s('x1', -0.4), e('x6', 1.6), 0.6, 0.8);
  if (a0 <= 0) return;
  A(a0, () => {
    const X0 = 520, sc = 680 / 13000, Y0 = 250, row = 116;
    const rows = [
      ['our model', M.yours, null, 0],
      ['loan +2 points', M.stress.rate, 'x1', 0.5],
      ['takings −20%', M.stress.takings, 'x2', 0.6],
      ['forint −10%', M.stress.fx, 'x3', 0.6],
      ['energy +50%', M.stress.energy, 'x4', 0.5],
    ];
    txt('what you keep a year', X0, Y0 - 70, { size: 38, weight: 700, color: C.ink });
    rows.forEach(([label, v, key, f], i) => {
      const u = key ? eio(seg(t, at(key, f), at(key, f) + 0.8)) : fin(t, s('x1', 0.0), 0.6);
      if (u <= 0) return;
      const y = Y0 + i * row, low = v < M.bond;
      A(Math.min(1, u * 2), () => txt(label, X0 - 24, y, { size: 36, weight: 600, color: i ? C.ink : C.amber, align: 'right' }));
      rrect(X0, y - 28, v * sc * u, 56, 10, i === 0 ? C.green : low ? C.cost : C.steel, null);
      A(u, () => txt(eu(v), X0 + v * sc * u + 18, y, { size: 38, weight: 700, family: MONO, color: low ? C.cost : C.ink }));
    });
    // the bond's line
    const bx = X0 + M.bond * sc;
    ctx.strokeStyle = C.bond; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(bx, Y0 - 40); ctx.lineTo(bx, Y0 + 4 * row + 40); ctx.stroke(); ctx.setLineDash([]);
    txt('bond ' + eu(M.bond), bx, Y0 + 4 * row + 74, { size: 32, weight: 700, family: MONO, color: C.bond, align: 'center' });
    // x5: drought
    const dg = span(t, s('x5', 0.0), e('x6', 1.2), 0.6, 0.6);
    A(dg, () => {
      rrect(150, 830, 1080, 110, 16, C.card, C.cost, 3);
      sun(220, 885, 40, C.cost);
      txt('August 2026: OMV shuts its 130 washes', 290, 870, { size: 36, weight: 700, color: C.ink });
      txt('amid a water shortage (Autonavigator)', 290, 914, { size: 32, weight: 500, color: C.soft });
    });
  });
}

// ---------- 9: what would work ----------
function partWorks(t) {
  const a0 = span(t, s('w1', -0.4), e('w8', 1.6), 0.6, 0.8);
  if (a0 <= 0) return;
  const X0 = 230, X1 = 1220, Y0 = 820, Y1 = 230, xmin = 6, xmax = 20, ymin = -10000, ymax = 40000;
  const PX = (x) => lerp(X0, X1, (x - xmin) / (xmax - xmin)), PY = (y) => lerp(Y0, Y1, (y - ymin) / (ymax - ymin));
  const chart = span(t, s('w1', -0.4), at('w4', 0.2), 0.6, 0.8);
  if (chart > 0) A(a0 * chart, () => {
    // axes
    ctx.fillStyle = C.faint; ctx.fillRect(X0, PY(0), X1 - X0, 2); ctx.fillRect(X0, Y1, 2, Y0 - Y1);
    for (let x = 6; x <= 20; x += 2) txt(String(x), PX(x), PY(ymin) + 34, { size: 32, weight: 500, family: MONO, color: C.soft, align: 'center' });
    txt('cars a bay a day', (X0 + X1) / 2, PY(ymin) + 82, { size: 34, weight: 600, color: C.soft, align: 'center' });
    for (const y of [0, 20000, 40000]) txt(ek(y).replace('€0k', '€0'), X0 - 16, PY(y), { size: 32, weight: 500, family: MONO, color: C.soft, align: 'right' });
    txt('what you keep a year', X0, Y1 - 44, { size: 36, weight: 700, color: C.ink });
    // loss zone and the bond line
    const lz = fin(t, at('w2', 0.0), 0.6);
    A(lz * 0.5, () => { ctx.fillStyle = C.costDim; ctx.fillRect(PX(6), Y1, PX(M.evenProfit) - PX(6), PY(ymin) - Y1); });
    A(lz, () => txt('loss', (PX(6) + PX(M.evenProfit)) / 2, Y1 + 40, { size: 34, weight: 700, color: C.cost, align: 'center' }));
    const bl = fin(t, at('w2', 0.45), 0.6);
    A(bl, () => {
      ctx.strokeStyle = C.bond; ctx.lineWidth = 3; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(X0, PY(M.bond)); ctx.lineTo(X1, PY(M.bond)); ctx.stroke(); ctx.setLineDash([]);
      txt('bond ' + eu(M.bond), X1, PY(M.bond) + 30, { size: 32, weight: 700, family: MONO, color: C.bond, align: 'right' });
    });
    // the curve, left to right
    const u = eio(seg(t, s('w1', 0.0), e('w1', 0.4)));
    ctx.strokeStyle = C.amber; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath();
    const pts = M.curve.filter(([x]) => x <= xmin + (xmax - xmin) * u);
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(PX(x), PY(y)) : ctx.moveTo(PX(x), PY(y)))); ctx.stroke();
    // our model at 12, the busier site at 16
    const dot = (x, y, col, label, sub, a, dx = 0, dy = -50) => A(a, () => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(PX(x), PY(y), 12, 0, TAU); ctx.fill();
      chip(label, PX(x) + dx, PY(y) + dy, { size: 32, family: MONO, color: col });
      if (sub) txt(sub, PX(x) + dx, PY(y) + dy + (dy > 0 ? 52 : -52), { size: 32, weight: 600, color: C.soft, align: 'center' });
    });
    dot(12, M.yours, C.ink, eu(M.yours), 'our model', fin(t, at('w1', 0.5), 0.5) * (1 - 0.6 * fin(t, at('w3', 0.1), 0.5)), -150, -70);
    dot(16, M.busy.yours, C.green, eu(M.busy.yours) + ' · €' + Math.round(M.busy.hourly) + '/h', '16 a day', fin(t, at('w3', 0.2), 0.6));
    A(fin(t, at('w1', 0.6), 0.6), () => chip('+1 car a bay a day = +' + eu(M.slope) + ' a year', 720, 960, { size: 32, color: C.amber }));
  });
  // w4-w6: the levers
  const lv = span(t, at('w4', 0.0), e('w6', 1.0), 0.6, 0.8);
  if (lv > 0) A(a0 * lv, () => {
    const items = [
      ['w4', 0.1, 'a busy site, near a supermarket', 'no rival close by', C.green],
      ['w5', 0.1, 'prepaid cards, loyalty deals', 'regulars in the quiet months', C.amber],
      ['w6', 0.2, 'a lean build', 'used kit, Miskolc, Oct 2026: 20 M Ft', C.water],
    ];
    items.forEach(([key, f, h, sub, col], i) => {
      const u = fin(t, at(key, f), 0.6);
      if (u <= 0) return;
      A(u, () => {
        const y = 250 + i * 210;
        rrect(170, y, 1060, 170, 18, C.card, col, 3);
        txt(String(i + 1), 230, y + 85, { size: 72, weight: 800, family: MONO, color: col, align: 'center' });
        txt(h, 300, y + 62, { size: 42, weight: 700, color: C.ink });
        txt(sub, 300, y + 118, { size: 34, weight: 500, color: C.soft });
      });
    });
  });
  // w7-w8: the takeaway
  const tk = span(t, s('w7', 0.0), e('w8', 2.4), 0.6, 1.0);
  if (tk > 0) A(a0 * tk, () => {
    txt('THE TAKEAWAY', 690, 220, { size: 40, weight: 700, color: C.amber, align: 'center', spacing: '4px' });
    k.rich('Not passive income: a *part-time job* that pays fairly, ~if the cars come.~', 690, 360, { maxW: 1050, size: 58, weight: 700, family: HEAD, ink: C.ink, marks: { '*': C.amber, '~': C.green } });
    const ck = [['count the cars that pass', 'w8', 0.15], ['check your prices and tariffs', 'w8', 0.4], ['set it against the bond', 'w8', 0.7]];
    ck.forEach(([w, key, f], i) => {
      const u = fin(t, at(key, f), 0.5);
      if (u <= 0) return;
      A(u, () => {
        const y = 560 + i * 100;
        rrect(300, y - 26, 52, 52, 10, null, C.green, 4);
        ctx.strokeStyle = C.green; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(312, y); ctx.lineTo(324, y + 12); ctx.lineTo(344, y - 14); ctx.stroke(); ctx.lineCap = 'butt';
        txt(w, 380, y, { size: 44, weight: 600, color: C.ink });
      });
    });
  });
}

// ---------- chapter cards and credits ----------
function titleCards(t) {
  CH.forEach((ch) => {
    const a = span(t, ch.at, ch.at + 3.9, 0.6, 0.7);
    if (a <= 0) return;
    A(a * 0.93, () => { ctx.fillStyle = 'rgba(8,15,22,0.97)'; ctx.fillRect(0, 0, W, H); });
    A(a, () => {
      const p = eout(seg(t, ch.at, ch.at + 0.8)), y = 520 + (1 - p) * 18;
      txt(`PART ${ch.n}`, W / 2, y - 120, { size: 38, weight: 700, color: C.amber, align: 'center', spacing: '8px' });
      const title = ch.title.toUpperCase();
      txt(title, W / 2, y, { size: fit(title, 1500, 120, { weight: 800, family: HEAD, spacing: '2px' }), weight: 800, family: HEAD, align: 'center', spacing: '2px' });
      zigzag(W / 2 - 170, y + 92, 340 * p, C.amber);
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
function credits() {
  ctx.drawImage(BG, 0, 0);
  ctx.fillStyle = 'rgba(6,12,18,0.5)'; ctx.fillRect(0, 0, W, H);
  txt('BOTTOM LINE', W / 2, 120, { size: 34, weight: 700, color: C.amber, align: 'center', spacing: '8px' });
  txt('What does a car wash really leave you?', W / 2, 200, { size: 64, weight: 800, family: HEAD, align: 'center' });
  txt('Bottom Line · original animation', W / 2, 270, { size: 38, weight: 600, color: C.soft, align: 'center' });
  txt('A model calculation from public figures. Check them for your own case.', W / 2, 340, { size: 36, weight: 600, color: C.green, align: 'center' });
  txt('MUSIC', W / 2, 430, { size: 32, weight: 800, color: C.amber, align: 'center', spacing: '4px' });
  MUSIC.forEach((m, j) => txt(m, W / 2, 478 + j * 46, { size: 32, weight: 500, align: 'center' }));
  const sy = 478 + MUSIC.length * 46 + 64;
  txt('SOURCES', W / 2, sy, { size: 32, weight: 800, color: C.amber, align: 'center', spacing: '4px' });
  SOURCES.forEach((m, j) => txtFit(m, W / 2, sy + 50 + j * 46, 1720, { size: 32, weight: 500, align: 'center' }));
  txt('Drawings are diagrams. Amounts in euros at €1 = 369.70 Ft (MNB, 27 November 2026).', W / 2, sy + 50 + SOURCES.length * 46 + 20, { size: 32, weight: 500, color: C.soft, align: 'center' });
}

Kit.scene({
  width: W, height: H, duration: DURATION, pace: 1, fonts: [HEAD, MONO],
  draw(t, tools) {
    k = tools; ctx = tools.ctx;
    if (!BG) paintBackground();
    ctx.drawImage(BG, 0, 0);
    const parts = [partOpen, partPlan, partBuild, partMoney, partYear, partCosts, partBottom, partBond, partStress, partWorks];
    const bounds = [0, ...CH.map((c) => c.at), DURATION + 1];
    parts.forEach((fn, i) => {
      const a = i === 0 ? 0 : bounds[i] + 3.0, b = i + 1 < bounds.length - 1 ? bounds[i + 1] + 1.0 : DURATION + 1;
      if (t < a - 0.6 || t > b) return;
      const pa = i === 0 ? 1 - seg(t, b - 1.0, b) : span(t, a - 0.6, b, 0.6, 1.0);
      A(pa, () => fn(t));
    });
    // the receipt: from the rate (p5) to the credits
    receipt(t, span(t, s('p5', 0.2), e('w8', 2.4), 1.0, 1.0));
    titleCards(t);
    A(seg(t, e('w8', 1.4), e('w8', 2.4)), () => credits());
  },
});
