// "What does a car wash really leave you?", the first long film of Bottom Line, 16:9. One business worked through to the bottom
// line with real Hungarian numbers: a self-service car wash with four bays on the edge of Kecskemét, from the plot and the
// build, the loan, a year of takings, the running costs and the taxes, to what the owner keeps per hour of their own work,
// set against putting the same money into a government bond; then a stress test, and the version that works.
// One narrator (af_heart). Every number is computed in model.mjs, which this file and the scene both read.
//
// Sources, and what each supports (read 28 November 2026 unless dated; res/ holds the pages and PDFs read):
// - MNB, official exchange rates (mnb.hu/arfolyamok): €1 = 369.70 Ft on 27 November 2026. MNB home page: base rate 5.50%
//   (shown with 26 August 2026; the November 2026 meeting left it unchanged, OTP Global Markets commentary).
// - automosoepitese.hu (METE Online Kft., a builders' price guide), "Önkiszolgáló autómosó építése … árak 2026" and its pages
//   on wash technology and payment, permits, water recycling and oil traps: indicative 2026 net prices without the plot,
//   authority fees or utility companies' connection fees: 2 bays turnkey 30–60 million Ft; 4 bays with vacuums 55–115 million;
//   technology for 4 bays 25–58 million (Polish 2026 range converted), for 2 bays 17.5–30 million (pumps, softening, water
//   heating, control, payment); extras for 4 bays (vacuum, changer, compressor, cameras, signs) 4.0–6.7 million;
//   substructure 2.5–5.5 million a bay (earthworks, slab, floor heating, drains); steel canopy 2.0–3.8 million a bay;
//   coalescing oil trap with sludge trap 1.2–4.5 million; paved driveway, queue and vacuum places 5–15 million; utility lines
//   on the plot 3.3–12.4 million; design and permit documents 0.5–6 million; site supervision and surveys 0.8–2.5 million;
//   payment, receipt and data link 40,000–170,000 Ft a month on top of card fees (Polish 2026 data); notifying the
//   transport authority of vehicle maintenance activity (Kkt. 27. § (2)) is free.
// - onkiszolgaloautomoso.hu (KVANT Kft., EHRLE Hungária), news of 10 March 2026: the EHRLE WashTerminal shown for the first
//   time in Hungary at this year's Construma fair; a complete two-bay set at an exhibition price of 19.9 million Ft (net or
//   gross not stated).
// - Elektronikus Értékesítési Rendszer (eer.sztfh.hu, P4773350), liquidation of Kézimosó Centrum Kft. (Miskolc), tender
//   16–26 October 2026: a 4+1-bay Istobal self-service wash plant with vacuums, carpet cleaner and fragrance unit,
//   valued at net 20 million Ft, minimum price 16.5 million, under an MFB mortgage.
// - Kärcher, "Opening a self-service wash system" (about 30 m² a bay; 1,500 m² the minimum for three bays plus vacuuming;
//   a catchment of 5–10 km; a busy industrial park near a DIY store or supermarket) and "Water reclamation in wash systems"
//   (a self-service wash uses about 80 litres on average).
// - Land: Duna House listings for Kecskemét (November 2026): building plots in town at about 48,000 Ft/m² (e.g. 875 m² for
//   42 million Ft); RE/MAX Kecskemét, an industrial plot of 240,000 m² at €20/m². Our 25,000 Ft/m² is an assumption.
// - KAVOSZ, "Széchenyi Mikrohitel MAX+" (kavosz.hu): micro and small firms, start-ups too; 1–150 million Ft; 13–120 months;
//   grace up to 24 months; fixed net interest 3% a year for the whole term thanks to state support; handling cost 0%;
//   collateral and a personal guarantee required. "Széchenyi Beruházási Hitel MAX+" needs a closed business year.
// - Prices: Arlexikon, "Önkiszolgáló autómosás mennyibe kerül?" (3 November 2025): 100–300 Ft a minute; a simple wash 5–10
//   minutes; a typical wash 1,500–2,000 Ft; vacuuming 3 minutes for 300 Ft. Bence Tóth (Executive MBA thesis, MATE, Gödöllő, 2023) on a
//   self-service wash for SHICK-R Kft. in Gyöngyös: market prices 300 Ft a minute nationally, 270 in county seats, 250 in
//   the country; 3 bays and 2 vacuums for 45 million Ft; a plan of 28,000–28,400 washes a year; one employee for cleaning
//   and refilling, about 4 hours a day.
// - Water: 25/2023. (XII. 13.) EM rendelet as amended by 2/2026. (VI. 30.) ÉKFM rendelet (njt.jog.gov.hu), the nationwide
//   uniform non-household tariff from 1 July 2026: 623 Ft/m³ water, 954 Ft/m³ sewage, base fees by meter (30 mm: 4,849 +
//   9,579 Ft a month); Világgazdaság, 1 July 2026 (a 4.4% rise). BÁCSVÍZ Zrt. (Kecskemét): water-load fee 6 Ft/m³.
// - Energy: Eurostat nrg_pc_205 and nrg_pc_203, Hungary, non-household, first half of 2026, excluding VAT and recoverable
//   taxes: electricity 92.40 Ft/kWh (20–499 MWh); gas 8,867 Ft/GJ (< 1,000 GJ).
// - Taxes: VAT 27% (Áfa tv.); Kecskemét's local business tax, 54/2003. (XII. 1.) önk. rendelet, 2% (4. §), exempt only if the
//   base is at most 1 million Ft (3. §); corporate tax 9%; KIVA 10% from 2026 (WTS Klient, 15 April 2026; NAV 26KIVA):
//   its base is personnel payments plus dividends; dividends: 15% personal income tax and 13% social contribution tax
//   (2018. évi LII. tv. 2. §), the latter only until the year's income reaches 24 × the minimum wage (2. § (2)), 7,747,200 Ft
//   in 2026 (MKIK, adozona.hu); minimum wage 322,800 Ft (426/2025. (XII. 23.) Korm. rendelet), net 214,662 Ft (HVG);
//   a company's working member without a 36-hour job elsewhere owes contributions on at least the minimum wage
//   (adozona.hu; Szocho tv. 8. §, 100% of the minimum wage from 2026, NAV); social security contribution 18.5%.
// - Bond: ÁKK, allampapir.hu: Magyar Állampapír Plusz 2031/M6, 5 years, 5.00% rising to 6.00%, valid from 1 October 2026,
//   yield to maturity (EHM) 5.47%; its interest is free of income tax and of social contribution tax.
// - Professional Carwashing & Detailing (carwash.com): chemicals about $0.40–1.25 a car (US); a cross-check for our 120 Ft.
// - Autonavigator, 4 August 2026: OMV suspended all its company-run car washes indefinitely, 130 (73 automatic and 57
//   manual), amid the water shortage.
// - Assumptions (labelled in the film and in model.mjs): the land price, 4 bays and 2 vacuums, the picks inside each range,
//   utility fees, 6 minutes a wash, 12 washes a bay a day and the seasons, vacuum use, electricity and gas use, chemicals
//   120 Ft a wash, card share and fees, 3% upkeep, insurance, cleaning, security, accountant, other, 14 hours a week,
//   30% own money, depreciation over 10 and 25 years, a typical loan year (average interest).
// Left out as uncertain: local building and land taxes (whether Kecskemét's building tax applies to an open canopy, and
// its rate, could not be confirmed); the loan's one-off fees and guarantee fee (set by each lender); prices from named
// Kecskemét washes (none published); the frost-day count (no station table found).
import { base as R, STRESS, WORKS, ONLY_JOB, SZOCHO_CAP, EUR, eur, year, TAX, HOURS, BOND } from './model.mjs';

// Rounding for speech and captions: hundreds of thousands to the nearest 1,000, the rest to the nearest 100.
const r100 = (x) => Math.round(x / 100) * 100;
const E = (ft) => { const x = eur(ft); return '€' + (Math.abs(x) >= 100000 ? Math.round(x / 1000) * 1000 : r100(x)).toLocaleString('en-US'); };
const Ek = (ft) => '€' + (Math.round(eur(ft) / 1000) * 1000).toLocaleString('en-US');
const F = (ft) => Math.round(ft / 1000) * 1000;
const n = (x) => Math.round(x).toLocaleString('en-US');
const inv = (k) => R.inv.items.find((i) => i.key === k).pick;
const cost = (k) => R.costs.find((c) => c.key === k).v;
const st = (k) => STRESS.find((s) => s.key === k).r;
const busy = WORKS.find((w) => w.key === 'busy').r;
const hourlyE = (ft) => '€' + Math.round(eur(ft)).toLocaleString('en-US');
const cents = (ft) => '€' + eur(ft).toFixed(2);
// what one more car a bay a day adds to the owner's year, and where the wash breaks even
const slope = year({ washesPerBayDay: 13 }).yours - R.yours;
const solve = (fn) => { let lo = 4, hi = 20; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (fn(year({ washesPerBayDay: m }))) hi = m; else lo = m; } return (lo + hi) / 2; };
const evenProfit = Math.round(solve((y) => y.pbt >= 0));
const evenBond = Math.round(solve((y) => y.yours >= y.bond));
const minNetHour = 214662 / 174; // the minimum wage after tax, per hour of a full-time month
const times = (R.extraHourly / minNetHour);
const other = ['ins', 'clean', 'sec', 'acct', 'other'].reduce((s, k) => s + cost(k), 0);
const design = inv('design'), stock = inv('stock'), trap = inv('trap');

export const NUMBERS = { slope, evenProfit, evenBond, times };

export const LINES = [
  // ---- cold open
  { key: 'o1', gap: 1.0, text: 'Four wash bays, a canopy, a coin slot, and nobody behind a counter.' },
  { key: 'o2', text: 'A self-service car wash looks like the perfect business, running by itself day and night.' },
  { key: 'o3', text: 'So what does one in Hungary really leave its owner, after the bank, the bills and the taxes?' },
  { key: 'o4', text: `We built one on paper, from real prices and tax rules. It comes to about *${hourlyE(R.hourly)} an hour* of your time.`, say: `We built one on paper, from real prices and tax rules. It comes to about ${Math.round(eur(R.hourly))} euros an hour of your time.` },
  { key: 'o5', text: 'But hold that number. Your money could also earn something while you do nothing at all.' },

  // ---- 1 the plan
  { key: 'p1', gap: 4.2, chapter: 'The plan', text: 'Here is our model car wash, in *Kecskemét*, a county town south-east of Budapest.', say: 'Here is our model car wash, in Kech-keh-mate, a county town south-east of Budapest.' },
  { key: 'p2', text: `The plot is ${n(1500)} square metres on a busy road at the edge of town. Kärcher suggests at least that much for three bays with vacuums.` },
  { key: 'p3', text: 'We buy the land, and put up *four wash bays* under one canopy, with *two vacuum points*.' },
  { key: 'p4', text: 'Drivers pay by coin, card or phone and wash their own cars. You run it through a small company, beside your day job.' },
  { key: 'p5', text: `We show money in euros, at the central bank’s rate of 27 November 2026, *${EUR.toFixed(2)} forints* to the euro. Where we guess, we say so.`, say: 'We show money in euros, at the central bank’s rate of the 27th of November 2026, which was 369 point 7 forints to the euro. Where we guess, we say so.' },

  // ---- 2 the build
  { key: 'b1', gap: 4.2, chapter: 'The build', text: 'First, what it costs to open, without VAT, which the company gets back, from a builders’ guide for 2026, dealers and listings.' },
  { key: 'b2', text: `The biggest item is the *land*. Kecskemét plots run from about ${n(7400)} forints a square metre for big industrial land to ${n(48000)} for building plots.`, say: `The biggest item is the land. Kech-keh-mate plots run from about ${n(7400)} forints a square metre for big industrial land, to ${n(48000)} for building plots.` },
  { key: 'b3', text: `We assume ${n(25000)} forints a square metre, which makes *${E(inv('land'))}* for the plot.` },
  { key: 'b4', text: 'Each bay needs a heated slab with drains, for 2.5 to 5.5 million forints, and a steel canopy, for 2 to 3.8 million more.', say: 'Each bay needs a heated slab with drains, for between 2.5 and 5.5 million forints, and a steel canopy, for 2 to 3.8 million more.' },
  { key: 'b5', text: 'The heart of it is the *wash technology*, the pumps, softener, water heater, controls, and terminals for coins, cards and an app.' },
  { key: 'b6', text: 'The guide gives 25 to 58 million forints for four bays, and this spring a dealer offered two bays at a fair price of 19.9 million.', say: 'The guide gives between 25 and 58 million forints for four bays, and this spring a dealer offered two bays at a trade-fair price of 19.9 million.' },
  { key: 'b7', text: `We take ${inv('tech') / 1e6} million, about *${E(inv('tech'))}*. Vacuums, a change machine and cameras add ${E(inv('extras'))}.` },
  { key: 'b8', text: `Dirty water must pass a *sludge and oil trap* before the sewer, for about ${E(trap)}.` },
  { key: 'b9', text: `The driveway, utility connections, plans, permits and first chemicals add about ${E(inv('paving') + inv('utility') + design + inv('permits') + stock)}.` },
  { key: 'b10', text: `Altogether, opening costs about *${E(R.inv.total)}*, or ${E(R.inv.noLand)} without the land, inside the guide’s range for four bays.` },

  // ---- 3 the money
  { key: 'm1', gap: 4.2, chapter: 'The money', text: `Few people have that to spare. So you put in *30 percent* of your own, about ${E(R.own)}, and borrow the rest.` },
  { key: 'm2', text: 'Hungary has a state-backed loan for this, the *Széchenyi Micro-loan MAX+*, which new firms can get too.', say: 'Hungary has a state-backed loan for this, the Say-chen-yee Micro-loan Max Plus, which new firms can get too.' },
  { key: 'm3', text: 'Thanks to a state subsidy, its interest is fixed at *3 percent* for up to ten years, against a central bank base rate of 5.5 percent. The lender will want security, such as a mortgage on the site.' },
  { key: 'm5', text: `Borrowing ${E(R.loan)} over ten years means paying back about *${E(R.ann.yearly)} a year*, or ${n(F(R.ann.monthly))} forints a month.` },

  // ---- 4 a year of washes
  { key: 'y1', gap: 4.2, chapter: 'A year of washes', text: 'Now the takings. Self-service washes here charge by the minute, usually 100 to 300 forints.', say: 'Now the takings. Self-service washes here charge by the minute, usually between 100 and 300 forints.' },
  { key: 'y2', text: `We charge *300 forints a minute*, and assume a ${R.perWash / 300}-minute wash, which brings in ${n(R.perWash)} forints. One driver in three also vacuums.` },
  { key: 'y3', text: 'How many cars? A 2023 business plan for a wash in Gyöngyös counted on about *26* a bay a day. We assume a more careful *12*.', say: 'How many cars? A 2023 business plan for a wash in Dyurn-dyursh counted on about 26 a bay a day. We assume a more careful 12.' },
  { key: 'y4', text: `But the year isn’t even. In January frost, a bay sees only about ${Math.round(R.months[0].perBay)} cars a day.` },
  { key: 'y5', text: `In spring, with road salt and pollen to wash off, it climbs to over ${Math.floor(R.months[3].perBay)}. Rainy weeks and summer holidays pull it back.` },
  { key: 'y6', text: `Over the year, that makes about ${n(Math.round(R.washes / 100) * 100)} washes, and takings of *${E(R.gross)}*.` },
  { key: 'y7', text: `But that includes 27 percent VAT, the EU’s highest standard rate, so ${E(R.vat)} goes to the tax office.`, say: `But that includes 27 percent VAT, the highest standard rate in the European Union, so ${E(R.vat)} goes to the tax office.` },
  { key: 'y8', text: `That leaves the company *${E(R.net)}* of real takings.` },

  // ---- 5 running costs
  { key: 'r1', gap: 4.2, chapter: 'Running costs', text: 'Each wash uses about *80 litres* of water, by Kärcher’s figure.' },
  { key: 'r2', text: 'Businesses pay one national tariff, since July 623 forints a cubic metre for water and 954 for sewage.' },
  { key: 'r3', text: `With the meter fees, water and sewage cost about *${E(cost('water'))}* a year.` },
  { key: 'r4', text: `Electricity for the pumps, lights and frost protection costs about ${E(cost('power'))} at 2026 business prices, and gas to heat the water and the floor ${E(cost('gas'))}.` },
  { key: 'r5', text: `Foam, shampoo, wax and softener salt cost about 120 forints a wash, our guess, so ${E(cost('chem'))}.` },
  { key: 'r6', text: `Card fees and the link that reports every sale cost about ${E(cost('card'))}, and we set aside 3 percent of the machines’ price for repairs, ${E(cost('maint'))}.` },
  { key: 'r7', text: `Insurance, cleaning, security, an accountant, the bank and a phone add about ${E(other)}.` },
  { key: 'r8', text: 'And your own time? We pay you nothing here. What’s left at the bottom is your pay.' },
  { key: 'r9', text: `Running costs come to about *${E(R.running)}* a year. That leaves ${E(R.ebitda)}, before the loan, the wear and the taxes.` },

  // ---- 6 the bottom line
  { key: 't1', gap: 4.2, chapter: 'The bottom line', text: `First, Kecskemét’s local business tax takes *2 percent* of the takings less materials and energy, about ${E(R.hipa)}.`, say: `First, Kech-keh-mate’s local business tax takes 2 percent of the takings less materials and energy, about ${E(R.hipa)}.` },
  { key: 't2', text: `The machines wear out over about ten years, and the build over 25. That wear costs ${E(R.dep)} a year.` },
  { key: 't3', text: `In a typical year of the loan, interest takes ${E(R.interest)}. That leaves a profit of *${E(R.pbt)}* before tax.` },
  { key: 't4', text: 'The company pays *9 percent* corporate tax. The small business tax, KIVA, would take 10 percent of what you pay out, almost the same here.', say: 'The company pays 9 percent corporate tax. The small business tax, called kee-vah, would take 10 percent of what you pay out, almost the same here.' },
  { key: 't5', text: `We pick corporate tax, ${E(R.tao)}, and pay the rest out to you as a *dividend*.` },
  { key: 't6', text: `On it you pay *15 percent* income tax, and *13 percent* social contribution tax, until your year’s income reaches ${(SZOCHO_CAP / 1e6).toFixed(1)} million forints.` },
  { key: 't7', text: `We count both in full. If the wash were your only job, you’d also owe social insurance, about ${E(ONLY_JOB)} a year.` },
  { key: 't8', text: `So here is the bottom line. In a typical year, the wash leaves you about *${E(R.yours)}*.` },
  { key: 't9', text: 'For that, you work about *two hours* a day, collecting coins, cleaning, refilling, and fixing jams.' },
  { key: 't10', text: `That’s ${n(R.hours)} hours a year, so you earn about *${hourlyE(R.hourly)} an hour*, or ${n(Math.round(R.hourly / 100) * 100)} forints.`, say: `That’s ${n(R.hours)} hours a year, so you earn about ${Math.round(eur(R.hourly))} euros an hour, or ${n(Math.round(R.hourly / 100) * 100)} forints.` },
  { key: 't11', text: `One catch. While the loan runs, repayments leave only about ${E(R.cash)} of cash a year, as the rest of your profit pays off the loan.` },

  // ---- 7 against the bond
  { key: 'g1', gap: 4.2, chapter: 'Against the bond', text: `Now the fair comparison. You could simply lend your ${E(R.own)} to the Hungarian state.` },
  { key: 'g2', text: 'Its retail bond *MÁP Plusz*, series 2031/M6, pays 5 percent rising to 6 over five years.', say: 'Its retail bond, the Hungarian Government Bond Plus, series 2031 M6, pays 5 percent, rising to 6, over five years.' },
  { key: 'g3', text: `That’s a yield of *${(BOND.ehm * 100).toFixed(2)} percent* a year, and the interest is free of tax.` },
  { key: 'g4', text: `So your money alone would earn about *${E(R.bond)}* a year, for zero hours of work.` },
  { key: 'g5', text: `The wash leaves you ${E(R.yours)}. The extra ${E(R.extra)} is what your ${n(R.hours)} hours earn, about *€${(Math.round(eur(R.extraHourly) * 10) / 10).toFixed(2)} an hour*.` },
  { key: 'g6', text: 'That’s a little over twice the minimum wage per hour after tax, with all the risks of a business on top.' },

  // ---- 8 stress test
  { key: 'x1', gap: 4.2, chapter: 'Stress test', text: `Now let’s push it. With a loan 2 points dearer, you’d keep ${E(st('rate').yours)} a year.` },
  { key: 'x2', text: `If a rival opens nearby, or it’s a rainy year, and takings fall by a fifth, you keep just *${E(st('takings').yours)}*, less than the bond.` },
  { key: 'x3', text: `If the forint weakens by 10 percent, imported machines, parts and chemicals cost more, and you keep ${E(st('fx').yours)}.` },
  { key: 'x4', text: `And if electricity and gas cost half as much again, you keep ${E(st('energy').yours)}.` },
  { key: 'x5', text: 'Drought is a risk too. In August 2026, amid a water shortage, OMV shut all 130 of its own car washes in Hungary until further notice.' },
  { key: 'x6', text: 'So the business stands or falls on one thing above all, the number of cars.' },

  // ---- 9 what works
  { key: 'w1', gap: 4.2, chapter: 'What would work', text: `Each extra car per bay per day adds about *${E(slope)}* a year to what you keep.` },
  { key: 'w2', text: `Below about ${evenProfit} cars a bay a day, the wash makes a loss. At about ${evenBond}, it only matches the bond.` },
  { key: 'w3', text: `At *16 a day*, still far below the Gyöngyös plan, it leaves you about ${E(busy.yours)}, or ${hourlyE(busy.hourly)} an hour.`, say: `At 16 a day, still far below the Dyurn-dyursh plan, it leaves you about ${E(busy.yours)}, or ${Math.round(eur(busy.hourly))} euros an hour.` },
  { key: 'w4', text: 'So the version that works starts with the site, a busy spot near a supermarket or DIY store, as Kärcher advises, with no rival close by.' },
  { key: 'w5', text: 'Prepaid cards and loyalty deals help keep regulars coming in winter.' },
  { key: 'w6', text: 'And keep the build lean. This October, a Miskolc car wash firm in liquidation had its used kit valued at 20 million forints, about half the price of new.' },
  { key: 'w7', text: 'The plain takeaway? A self-service wash isn’t passive income. It’s a part-time job that pays fairly, but only if the cars come.' },
  { key: 'w8', text: 'Before you build, count the cars that pass, check your own prices and tariffs, and set it against the bond.' },
];

export const HOLD = { o5: 3.2, p5: 0.4, b3: 0.4, b10: 1.8, m5: 1.4, y6: 0.6, y8: 1.4, r9: 1.8, t8: 0.8, t10: 1.0, t11: 1.4, g4: 0.4, g6: 1.4, x2: 0.4, x6: 1.4, w3: 0.6, w8: 9.0 };
