// The model car wash of "What does a car wash really leave you?" (Bottom Line): every number the film says or draws comes from here.
//   node model.mjs          prints the model (base case, stress tests, the version that works)
//   node model.mjs json     prints the numbers the scene draws (sync-model.mjs copies them into scene.js)
// Money is computed in forints and shown in euros at one rate. Each input names its source, or says ASSUMPTION.
// The sources are listed in full at the top of script.mjs.

// ---------- the rate ----------
export const EUR = 369.70; // Ft per €1: MNB official rate of 27 November 2026 (mnb.hu/arfolyamok)
export const RATE_DATE = '27 November 2026';

// ---------- the plan ----------
const PLAN = {
  bays: 4, // ASSUMPTION: four self-service bays under one canopy
  vacuums: 2, // ASSUMPTION: two vacuum points
  plot: 1500, // m²: Kärcher, "Opening a self-service wash system": about 1,500 m² is the minimum for three bays plus vacuuming
  landPerM2: 25000, // Ft/m², ASSUMPTION for a plot zoned for business on a main road at the edge of Kecskemét, between
  // big industrial plots (RE/MAX Kecskemét listing, €20/m² ≈ 7,400 Ft) and building plots in town (Duna House listings,
  // Nov 2026, about 48,000 Ft/m²); ingatlan.com could not be read.
};

// ---------- the investment (net of VAT: a VAT-registered company reclaims the VAT on the build) ----------
// Ranges: automosoepitese.hu (METE Online Kft.), indicative 2026 net prices, without the plot, the authorities' fees and the
// utility companies' connection fees; partly from Hungarian entry prices, partly Polish 2026 ranges converted to forints.
// `pick` is the model's figure inside the range (ASSUMPTION where the range is wide).
export function investment(p = {}) {
  const bays = p.bays ?? PLAN.bays, fx = p.fx ?? 1, landOwned = p.landOwned ?? false;
  const items = [
    { key: 'land', label: 'Land, 1,500 m²', lo: 1500 * 7400, hi: 1500 * 48000, pick: landOwned ? 0 : PLAN.plot * PLAN.landPerM2, src: 'listings; our pick 25,000 Ft/m²', dep: 0 },
    { key: 'ground', label: 'Groundworks, heated slabs', lo: 2.5e6 * bays, hi: 5.5e6 * bays, pick: 4.0e6 * bays, src: 'builder, per bay', dep: 25 },
    { key: 'canopy', label: 'Canopy and walls', lo: 2.0e6 * bays, hi: 3.8e6 * bays, pick: 2.9e6 * bays, src: 'builder, per bay', dep: 25 },
    { key: 'paving', label: 'Driveway and vacuum area', lo: 5e6, hi: 15e6, pick: 10e6, src: 'builder', dep: 25 },
    // the wash technology is imported: it moves with the forint (fx)
    { key: 'tech', label: 'Wash technology', lo: 25e6, hi: 58e6, pick: 9.5e6 * bays * fx, src: 'builder (4 bays)', dep: 10 },
    { key: 'extras', label: 'Vacuums, changer, cameras', lo: 4.0e6, hi: 6.7e6, pick: 5.4e6 * fx, src: 'builder', dep: 10 },
    { key: 'trap', label: 'Sludge and oil trap', lo: 1.2e6, hi: 4.5e6, pick: 3.0e6, src: 'builder', dep: 25 },
    { key: 'utility', label: 'Water, power, gas, sewer', lo: 3.3e6 + 0.5e6, hi: 12.4e6 + 3e6, pick: 7.9e6 + 1.5e6, src: 'builder + our guess at utility fees', dep: 25 },
    { key: 'pay', label: 'Payment: coins, cards, app', lo: 0, hi: 0, pick: 0, src: 'inside the technology price', dep: 0, incl: true },
    { key: 'permits', label: 'Permits and fees', lo: 0.1e6, hi: 1.0e6, pick: 0.3e6, src: 'ASSUMPTION; notifying the transport authority is free', dep: 25 },
    { key: 'design', label: 'Design and site supervision', lo: 1.3e6, hi: 8.5e6, pick: 4.6e6, src: 'builder', dep: 25 },
    { key: 'stock', label: 'Starting stock of chemicals', lo: 0.3e6, hi: 1.0e6, pick: 0.6e6, src: 'ASSUMPTION (about two months)', dep: 0, expense: true },
  ];
  const total = items.reduce((n, i) => n + i.pick, 0);
  const lo = items.reduce((n, i) => n + i.lo, 0), hi = items.reduce((n, i) => n + i.hi, 0);
  // depreciation: machines over 10 years, the build over 25 (ASSUMPTION); land is not depreciated
  const depreciation = items.reduce((n, i) => n + (i.dep ? i.pick / i.dep : 0), 0);
  return { items, total, lo, hi, depreciation, noLand: total - items[0].pick };
}

// ---------- the loan ----------
// Széchenyi Mikrohitel MAX+ (KAVOSZ product page, read November 2026): micro and small firms, start-ups too; 1 to 150 million
// Ft; 13 to 120 months; fixed net interest 3% a year for the whole term; handling cost 0%; collateral and a personal guarantee
// required. One-off fees are set by each lender's price list and are left out here.
export const LOAN = { rate: 0.03, years: 10, ownShare: 0.30 }; // ownShare: ASSUMPTION (30% own money)
export function annuity(principal, rate, years) {
  const r = rate / 12, n = years * 12, m = principal * r / (1 - (1 + r) ** -n);
  return { monthly: m, yearly: m * 12, totalInterest: m * n - principal, avgInterest: (m * n - principal) / years };
}

// ---------- the takings ----------
export const PRICE = {
  perMinute: 300, // Ft, gross: Arlexikon (Nov 2025) 100–300 Ft a minute; Tóth (MATE thesis, 2023): 300 national average, 270 county seats
  minutes: 6, // ASSUMPTION; Arlexikon: a simple wash 5–10 minutes, a typical wash 1,500–2,000 Ft
  vacuumShare: 1 / 3, vacuumSpend: 500, // ASSUMPTION: one wash in three also vacuums, 500 Ft (Arlexikon: 3 minutes for 300 Ft)
  washesPerBayDay: 12, // ASSUMPTION, a year's average; the 2023 Gyöngyös business plan (3 bays) counted on 28,000 a year, ~26 a bay a day
  vat: 0.27, // ÁFA, the standard rate (Áfa tv. 82. §)
};
// The seasons (ASSUMPTION): frost and short days in winter, spring cleaning (salt, pollen) in March–May, rainy weeks and
// holidays in summer. Relative to the year's average; normalised below.
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const SEASON = [0.60, 0.72, 1.12, 1.28, 1.18, 1.05, 1.02, 0.96, 1.08, 1.06, 0.86, 0.98];

// ---------- running costs (net of VAT) ----------
export const TARIFF = {
  water: 623, sewer: 954, // Ft/m³, non-household, nationwide uniform: 25/2023. (XII. 13.) EM r., as amended by 2/2026. (VI. 30.) ÉKFM r., from 1 July 2026
  load: 6, // Ft/m³, BÁCSVÍZ Zrt. non-household water-load fee (vízterhelési díj), Kecskemét
  meterBase: (4849 + 9579) * 12, // Ft/year, base fees for a 30 mm meter (same decree)
  litresPerWash: 80, // Kärcher, "Water reclamation in wash systems": about 80 litres per self-service wash
  elec: 92.40, // Ft/kWh: Eurostat nrg_pc_205, Hungary, non-household 20–499 MWh, 2026-S1, excluding VAT and recoverable taxes
  gasPerGJ: 8867, // Ft/GJ (GCV): Eurostat nrg_pc_203, Hungary, non-household < 1,000 GJ, 2026-S1, excluding VAT
  kWhPerWash: 0.6, kWhPerVac: 0.15, kWhBase: 9000, // ASSUMPTION: pump ~4 kW for the minutes it runs; lights, controls, frost protection
  gasKWhPerWash: 1.7, gasFloor: 14000, // ASSUMPTION: half the water heated to ~45 °C (90% boiler); floor heating on frosty days
  chemPerWash: 120, // Ft, ASSUMPTION (US trade press puts chemicals at $0.40–1.25 a car)
  cardShare: 0.6, cardFee: 0.015, // ASSUMPTION: 60% paid by card or app, 1.5% fees
  payService: 60000 * 12, // Ft/year: builder (Polish 2026 data) 40,000–170,000 Ft a month for payment, receipts and data link
  maintenance: 0.03, // of the machines' price a year, ASSUMPTION
  insurance: 400000, cleaning: 450000, security: 240000, accountant: 600000, other: 300000, // Ft/year, ASSUMPTIONS
};
export const HOURS = 14; // a week, ASSUMPTION: two hours a day (coins, cleaning, refilling, small repairs, call-outs)

// ---------- taxes ----------
export const TAX = {
  hipa: 0.02, // Kecskemét local business tax (54/2003. (XII. 1.) önk. r. 4. §), the legal maximum; exempt only if the base ≤ 1 million Ft
  tao: 0.09, // corporate tax
  kiva: 0.10, // small business tax from 2026: 10% of personnel payments plus dividends
  pit: 0.15, // personal income tax on dividends
  szocho: 0.13, // social contribution tax (2018. évi LII. tv. 2. §), on dividends until income reaches 24 × minimum wage
  minWage: 322800, // Ft a month, 2026: 426/2025. (XII. 23.) Korm. r.
  tbj: 0.185, // social security contribution (Tbj.)
};
export const SZOCHO_CAP = 24 * TAX.minWage; // 7,747,200 Ft in 2026

// ---------- the bond ----------
// ÁKK, allampapir.hu (read 28 November 2026): Magyar Állampapír Plusz 2031/M6, 5 years, 5.00% rising to 6.00%, valid from
// 1 October 2026, yield to maturity (EHM) 5.47%; interest free of income tax and of social contribution tax.
export const BOND = { name: 'MÁP Plusz', series: '2031/M6', ehm: 0.0547, lo: 0.05, hi: 0.06 };

// ---------- the year ----------
export function year(p = {}) {
  const bays = p.bays ?? PLAN.bays, fx = p.fx ?? 1, energy = p.energy ?? 1, takings = p.takings ?? 1;
  const rate = p.rate ?? LOAN.rate, perDay = (p.washesPerBayDay ?? PRICE.washesPerBayDay) * takings;
  const inv = investment({ bays, fx, landOwned: p.landOwned });
  // the owner's stake: own money, plus the land if it was already theirs (it could be sold and put in bonds instead)
  const own = inv.total * LOAN.ownShare;
  const loan = inv.total - own;
  const ann = annuity(loan, rate, LOAN.years);
  // months
  const wsum = SEASON.reduce((n, f, i) => n + f * DAYS[i], 0) / 365;
  const months = MONTHS.map((m, i) => {
    const perBay = perDay * SEASON[i] / wsum;
    const washes = perBay * bays * DAYS[i];
    const gross = washes * PRICE.perMinute * PRICE.minutes + washes * PRICE.vacuumShare * PRICE.vacuumSpend;
    return { m, perBay, washes, gross };
  });
  const washes = months.reduce((n, x) => n + x.washes, 0);
  const vacs = washes * PRICE.vacuumShare;
  const gross = months.reduce((n, x) => n + x.gross, 0);
  const vat = gross * PRICE.vat / (1 + PRICE.vat);
  const net = gross - vat;
  // running costs
  const m3 = washes * TARIFF.litresPerWash / 1000;
  const waterOnly = m3 * TARIFF.water;
  const water = m3 * (TARIFF.water + TARIFF.sewer + TARIFF.load) + TARIFF.meterBase;
  const kWh = washes * TARIFF.kWhPerWash + vacs * TARIFF.kWhPerVac + TARIFF.kWhBase;
  const elec = kWh * TARIFF.elec * energy;
  const gasKWh = (washes * TARIFF.gasKWhPerWash + TARIFF.gasFloor);
  const gas = gasKWh * 0.0036 * TARIFF.gasPerGJ * energy;
  const chem = washes * TARIFF.chemPerWash * fx;
  const card = gross * TARIFF.cardShare * TARIFF.cardFee + TARIFF.payService;
  const machines = inv.items.filter((i) => i.key === 'tech' || i.key === 'extras').reduce((n, i) => n + i.pick, 0);
  const maint = machines * TARIFF.maintenance; // parts are imported: the price already moves with fx
  const costs = [
    { key: 'water', label: 'Water and sewage', v: water },
    { key: 'power', label: 'Electricity', v: elec },
    { key: 'gas', label: 'Gas for hot water', v: gas },
    { key: 'chem', label: 'Chemicals', v: chem },
    { key: 'card', label: 'Card and app fees', v: card },
    { key: 'maint', label: 'Maintenance, repairs', v: maint },
    { key: 'ins', label: 'Insurance', v: TARIFF.insurance },
    { key: 'clean', label: 'Cleaning, sludge', v: TARIFF.cleaning },
    { key: 'sec', label: 'Security', v: TARIFF.security },
    { key: 'acct', label: 'Accountant', v: TARIFF.accountant },
    { key: 'other', label: 'Bank, phone, waste', v: TARIFF.other },
    { key: 'you', label: 'Your time', v: 0 },
  ];
  const running = costs.reduce((n, c) => n + c.v, 0);
  const ebitda = net - running;
  // local business tax: net takings minus materials and energy bought (chemicals, electricity, gas, water)
  const hipaBase = net - (chem + elec + gas + waterOnly);
  const hipa = hipaBase > 1e6 ? hipaBase * TAX.hipa : 0;
  const interest = ann.avgInterest; // a typical year of the ten-year loan
  const dep = inv.depreciation;
  const pbt = ebitda - hipa - dep - interest - (p.firstYear ? inv.items.find((i) => i.key === 'stock').pick : 0);
  const tao = Math.max(0, pbt) * TAX.tao;
  const after = pbt - tao;
  // KIVA instead: 10% of the dividend paid, so dividend + KIVA = profit before tax
  const kivaDividend = Math.max(0, pbt) / (1 + TAX.kiva), kiva = kivaDividend * TAX.kiva;
  const dividend = Math.max(0, after);
  const pit = dividend * TAX.pit, szocho = Math.min(dividend, SZOCHO_CAP) * TAX.szocho;
  const yours = dividend - pit - szocho;
  const hours = HOURS * 52;
  const bond = own * BOND.ehm;
  // cash: what is left after the bank's yearly payment (principal and interest), in a typical loan year
  const cash = ebitda - hipa - tao - ann.yearly;
  return {
    inv, own, loan, ann, months, washes, vacs, gross, vat, net, m3, kWh, gasKWh, costs, running, ebitda, hipaBase, hipa,
    interest, dep, pbt, tao, after, kiva, kivaDividend, dividend, pit, szocho, yours, hours, hourly: yours / hours, bond,
    extra: yours - bond, extraHourly: (yours - bond) / hours, cash, perWash: PRICE.perMinute * PRICE.minutes,
  };
}

export const base = year();
export const STRESS = [
  { key: 'rate', label: 'Loan rate +2 points', r: year({ rate: LOAN.rate + 0.02 }) },
  { key: 'takings', label: 'Takings −20%', r: year({ takings: 0.8 }) },
  { key: 'fx', label: 'Forint 10% weaker', r: year({ fx: 1.1 }) },
  { key: 'energy', label: 'Energy +50%', r: year({ energy: 1.5 }) },
];
// The version that works: a busier site (16 washes a bay a day, still far below the Gyöngyös plan's 26; ASSUMPTION), the
// one the film shows; six bays and both together are printed for reference only. Everything else as in the base case.
export const WORKS = [
  { key: 'busy', label: 'Busier site: 16 a day', r: year({ washesPerBayDay: 16 }) },
  { key: 'six', label: 'Six bays, same plot', r: year({ bays: 6 }) },
  { key: 'both', label: 'Both', r: year({ washesPerBayDay: 16, bays: 6 }) },
];
// If the wash were your only job: the company owes social insurance on at least the minimum wage for its working member.
export const ONLY_JOB = TAX.minWage * 12 * (TAX.tbj + TAX.szocho);

export const eur = (ft) => ft / EUR;

// ---------- printing ----------
if (import.meta.url === `file://${process.argv[1]}`) {
  const f = (ft) => `${Math.round(ft).toLocaleString('en-US').padStart(13)} Ft  €${Math.round(eur(ft)).toLocaleString('en-US').padStart(8)}`;
  if (process.argv[2] === 'json') {
    console.log(JSON.stringify(sceneData(), null, 1));
  } else {
    const r = base;
    console.log('INVESTMENT'); for (const i of r.inv.items) console.log(`  ${i.label.padEnd(30)} ${f(i.pick)}   range ${f(i.lo)} – ${f(i.hi)}`);
    console.log(`  ${'TOTAL'.padEnd(30)} ${f(r.inv.total)}   range ${f(r.inv.lo)} – ${f(r.inv.hi)}   without land ${f(r.inv.noLand)}`);
    console.log(`  own ${f(r.own)}  loan ${f(r.loan)}  yearly payment ${f(r.ann.yearly)}  avg interest ${f(r.ann.avgInterest)}  total interest ${f(r.ann.totalInterest)}`);
    console.log('YEAR'); for (const m of r.months) console.log(`  ${m.m} ${m.perBay.toFixed(1)} a bay a day, ${Math.round(m.washes)} washes, ${f(m.gross)}`);
    console.log(`  washes ${Math.round(r.washes)}  per wash ${r.perWash} Ft  gross ${f(r.gross)}  VAT ${f(r.vat)}  net ${f(r.net)}`);
    console.log(`  water ${Math.round(r.m3)} m³  electricity ${Math.round(r.kWh)} kWh  gas ${Math.round(r.gasKWh)} kWh`);
    for (const c of r.costs) console.log(`  ${c.label.padEnd(30)} ${f(c.v)}`);
    console.log(`  running ${f(r.running)}  EBITDA ${f(r.ebitda)}  HIPA base ${f(r.hipaBase)}  HIPA ${f(r.hipa)}`);
    console.log(`  depreciation ${f(r.dep)}  interest ${f(r.interest)}  PBT ${f(r.pbt)}  TAO ${f(r.tao)} (KIVA would be ${f(r.kiva)}, dividend ${f(r.kivaDividend)})`);
    console.log(`  dividend ${f(r.dividend)}  PIT ${f(r.pit)}  szocho ${f(r.szocho)}  YOURS ${f(r.yours)}`);
    console.log(`  hours ${r.hours}  hourly ${f(r.hourly)}  bond ${f(r.bond)}  extra ${f(r.extra)}  extra/h ${f(r.extraHourly)}  cash after loan ${f(r.cash)}`);
    console.log(`  only job: ${f(ONLY_JOB)}  szocho cap ${f(SZOCHO_CAP)}`);
    for (const s of [...STRESS, ...WORKS]) console.log(`${s.label.padEnd(26)} yours ${f(s.r.yours)}  hourly ${f(s.r.hourly)}  extra/h ${f(s.r.extraHourly)}  own ${f(s.r.own)} bond ${f(s.r.bond)} inv ${f(s.r.inv.total)} cash ${f(s.r.cash)}`);
  }
}

/** The numbers the scene draws, in euros unless named Ft. */
export function sceneData() {
  const r = base, E = (ft) => Math.round(eur(ft));
  // the loan year by year: interest and principal
  const sched = []; let bal = r.loan; const mr = LOAN.rate / 12;
  for (let y = 0; y < LOAN.years; y++) { let i = 0, pr = 0; for (let m = 0; m < 12; m++) { const ii = bal * mr; i += ii; pr += r.ann.monthly - ii; bal -= r.ann.monthly - ii; } sched.push({ i: E(i), p: E(pr) }); }
  const curve = []; for (let x = 6; x <= 20.001; x += 0.5) { const y = year({ washesPerBayDay: x }); curve.push([x, E(y.pbt >= 0 ? y.yours : y.pbt)]); }
  const solve = (fn) => { let lo = 4, hi = 20; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (fn(year({ washesPerBayDay: m }))) hi = m; else lo = m; } return +((lo + hi) / 2).toFixed(2); };
  const busy = WORKS.find((w) => w.key === 'busy').r;
  return {
    eur: EUR, rateDate: RATE_DATE,
    inv: Object.fromEntries(r.inv.items.map((i) => [i.key, { v: E(i.pick), lo: E(i.lo), hi: E(i.hi), loFt: i.lo, hiFt: i.hi, ft: i.pick }])),
    invTotal: E(r.inv.total), noLand: E(r.inv.noLand), guideLo: E(55e6), guideHi: E(115e6), own: E(r.own), loan: E(r.loan), yearly: E(r.ann.yearly),
    monthlyFt: Math.round(r.ann.monthly / 1000) * 1000, totalInterest: E(r.ann.totalInterest), sched,
    months: r.months.map((m) => ({ m: m.m, perBay: +m.perBay.toFixed(1), gross: E(m.gross) })),
    washes: Math.round(r.washes), perWashFt: r.perWash, perMinFt: PRICE.perMinute, minutes: PRICE.minutes, perDay: PRICE.washesPerBayDay,
    gross: E(r.gross), vat: E(r.vat), net: E(r.net),
    costs: Object.fromEntries(r.costs.map((c) => [c.key, E(c.v)])), running: E(r.running), ebitda: E(r.ebitda),
    hipa: E(r.hipa), dep: E(r.dep), interest: E(r.interest), pbt: E(r.pbt), tao: E(r.tao), kiva: E(r.kiva), after: E(r.after),
    pit: E(r.pit), szocho: E(r.szocho), yours: E(r.yours), hours: r.hours, hourly: +eur(r.hourly).toFixed(2), hourlyFt: Math.round(r.hourly / 100) * 100,
    bond: E(r.bond), bondRate: BOND.ehm, extra: E(r.extra), extraHourly: +eur(r.extraHourly).toFixed(2),
    minNetHour: +eur(214662 / 174).toFixed(2), cash: E(r.cash), onlyJob: E(ONLY_JOB), capFt: SZOCHO_CAP,
    stress: Object.fromEntries(STRESS.map((s) => [s.key, E(s.r.yours)])),
    curve, evenProfit: solve((y) => y.pbt >= 0), evenBond: solve((y) => y.yours >= y.bond), slope: E(year({ washesPerBayDay: 13 }).yours - r.yours),
    busy: { yours: E(busy.yours), hourly: +eur(busy.hourly).toFixed(2) },
  };
}
