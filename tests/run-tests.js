/* ============================================================================
 * INDEPENDENT CALCULATION TEST SUITE — Growseous Tax Strategist (Beta 2.0)
 * All expected values are derived independently from FY 2026–27 statutory rules
 * (Income-tax Act, 2025, Sec 516 rounding to nearest ₹10).
 * Run: node tests/run-tests.js
 * ============================================================================ */
'use strict';

const assert = require('assert');
const {
  TAX_CONFIG,
  roundNearest10,
  taxOnTotalIncome,
  computeFullTax,
  computeWithSimulations,
  getUpcomingTaxDates
} = require('../tax-engine.js');

let passed = 0;
let failed = 0;

function check(name, actual, expected) {
  try {
    assert.strictEqual(actual, expected);
    passed++;
  } catch (err) {
    failed++;
    console.error(`FAIL: ${name}\n  actual:   ${JSON.stringify(actual)}\n  expected: ${JSON.stringify(expected)}`);
  }
}

function checkBool(name, cond, detail = '') {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error(`FAIL: ${name} ${detail}`);
  }
}

function baseSal(overrides = {}) {
  return {
    fy: '2026-27',
    profile: 'salaried',
    residentStatus: 'resident',
    age: 'u60',
    grossSalary: 0,
    bonusIncome: 0,
    basicDA: 0,
    employerType: 'private',
    employerEPF: 0,
    employerSuperannuation: 0,
    employerNPS: 0,
    profTax: 0,
    hraReceived: 0,
    rentPaid: 0,
    isMetro: true,
    homeLoanSelf: 0,
    homeLoanLetOut: 0,
    sec123: 0,
    sec124_3: 0,
    sec126Self: 0,
    sec126Parents: 0,
    parentsSenior: false,
    preventiveCheckup: 0,
    eduLoan80E: 0,
    donations80G: 0,
    savingsInterest: 0,
    fdInterest: 0,
    dividendIncome: 0,
    otherOrdinaryIncome: 0,
    stcg196: 0,
    ltcg198: 0,
    depDisability: 'none',
    selfDisability: 'none',
    grossReceipts: 0,
    profession: 'software',
    confirmedSpecifiedProf: true,
    bizMode: '44ada',
    bizCashPct: 0,
    bizDigital: true,
    exp: {},
    simulatedIds: [],
    ...overrides
  };
}

// 1. Sec 516 Rounding to nearest ₹10
check('roundNearest10(0)', roundNearest10(0), 0);
check('roundNearest10(14)', roundNearest10(14), 10);
check('roundNearest10(15)', roundNearest10(15), 20);
check('roundNearest10(199)', roundNearest10(199), 200);
check('roundNearest10(-50)', roundNearest10(-50), 0);

// 2. Core income sweep — New Regime (ordinary taxable income, resident u60)
// Independently computed: slab tax + surcharge (if >50L) + 4% cess -> Sec 516 round to nearest ₹10
const newCases = [
  ['₹0', 0, 0],
  ['₹3L', 300000, 0],
  ['₹5L', 500000, 0],
  ['₹7L', 700000, 0],
  ['₹10L', 1000000, 0],
  ['₹12L - ₹1 (rounds to 12L)', 1199999, 0],
  ['₹12L exact', 1200000, 0],
  ['₹12L + ₹1 (rounds to 12L)', 1200001, 0],
  ['₹12L + ₹10 (marginal relief: 10*1.04=10.4->10)', 1200010, 10],
  ['₹12.10L (marginal relief: 10000*1.04=10400)', 1210000, 10400],
  ['₹12.75L taxable (normal slab: 60k+11,250=71,250*1.04=74,100)', 1275000, 74100],
  ['₹15L taxable (20k+40k+45k=1,05,000*1.04=1,09,200)', 1500000, 109200],
  ['₹18L taxable (20k+40k+60k+40k=1,60,000*1.04=1,66,400)', 1800000, 166400],
  ['₹24L taxable (3,00,000*1.04=3,12,000)', 2400000, 312000],
  ['₹36L taxable (3,00,000+3,60,000=6,60,000*1.04=6,86,400)', 3600000, 686400],
  ['₹42L taxable (3,00,000+5,40,000=8,40,000*1.04=8,73,600)', 4200000, 873600],
  ['₹50L exact (3,00,000+7,80,000=10,80,000*1.04=11,23,200)', 5000000, 1123200],
  ['₹50L + ₹1 (rounds to 50L)', 5000001, 1123200],
  ['₹50.10L (marginal relief: 10,90,000*1.04=11,33,600)', 5010000, 1133600],
  ['₹65L (15,30,000*1.10*1.04=17,50,320)', 6500000, 1750320],
  ['₹75L (18,30,000*1.10*1.04=20,93,520)', 7500000, 2093520],
  ['₹1Cr exact (25,80,000*1.10*1.04=29,51,520)', 10000000, 2951520],
  ['₹1Cr + ₹10 (relief: 28,38,000+10=28,38,010*1.04=29,51,530)', 10000010, 2951530],
  ['₹2Cr exact (55,80,000*1.15*1.04=66,73,680)', 20000000, 6673680],
  ['₹2Cr + ₹10 (relief: 64,17,010*1.04=66,73,690)', 20000010, 6673690],
  ['₹5Cr exact (1,45,80,000*1.25*1.04=1,89,54,000)', 50000000, 18954000],
  ['₹6Cr (capped 25%: 1,75,80,000*1.25*1.04=2,28,54,000)', 60000000, 22854000]
];
for (const [label, ti, exp] of newCases) {
  check(`New TI ${label}`, taxOnTotalIncome(ti, true, 'u60').total, exp);
}

// 3. Salaried ₹12.75L gross -> ₹0 tax under New Regime
check('New Gross Salary ₹12.75L -> ₹0', computeFullTax(baseSal({ grossSalary: 1275000 })).newRes.total, 0);
check('New Gross Salary ₹12.75L + ₹10 -> ₹10', computeFullTax(baseSal({ grossSalary: 1275010 })).newRes.total, 10);

// 4. Old Regime thresholds & age groups (resident)
check('Old u60 TI ₹5L exact -> ₹0', taxOnTotalIncome(500000, false, 'u60').total, 0);
check('Old u60 TI ₹5L + ₹10 (no marginal relief: 12,502*1.04=13,002->13,000)', taxOnTotalIncome(5000010 - 4500000, false, 'u60').total, 13000);
check('Old u60 TI ₹10L -> ₹1,17,000', taxOnTotalIncome(1000000, false, 'u60').total, 117000);
check('Old 60–79 TI ₹10L -> ₹1,14,400', taxOnTotalIncome(1000000, false, '60to79').total, 114400);
check('Old 80+ TI ₹10L -> ₹1,04,000', taxOnTotalIncome(1000000, false, '80plus').total, 104000);
check('Old u60 TI ₹6Cr (37% surcharge: 1,78,12,500*1.37*1.04=2,53,79,250)', taxOnTotalIncome(60000000, false, 'u60').total, 25379250);
check('Old u60 TI ₹5Cr+10 (marginal relief check)',
  taxOnTotalIncome(50000010, false, 'u60').total <= Math.ceil((14812500 * 1.25 + 10) * 1.04 / 10) * 10, true);
// Dividend 15% surcharge cap at ₹6Cr New Regime: 1,75,80,000 base tax; dividend share 1/6 (₹1Cr/₹6Cr) capped at 15% instead of 25%
const div6Cr = taxOnTotalIncome(60000000, true, 'u60', { dividendPortion: 10000000 });
const noDiv6Cr = taxOnTotalIncome(60000000, true, 'u60');
checkBool('Dividend 15% surcharge cap lowers tax vs ordinary 25%', div6Cr.total < noDiv6Cr.total, `div=${div6Cr.total} noDiv=${noDiv6Cr.total}`);

// 5. Non-resident rules: NO rebate & NO senior slab
check('NRI New TI ₹10L (NO rebate: 40k*1.04=41,600)', taxOnTotalIncome(1000000, true, 'u60', { residentStatus: 'nri' }).total, 41600);
check('NRI Old 80+ TI ₹10L (gets u60 slab -> 1,17,000)', taxOnTotalIncome(1000000, false, '80plus', { residentStatus: 'nri' }).total, 117000);
check('NRI Old u60 TI ₹5L (NO rebate: 12,500*1.04=13,000)', taxOnTotalIncome(500000, false, 'u60', { residentStatus: 'nri' }).total, 13000);

// 6. Special-rate income (Sec 196 STCG 20%, Sec 198 LTCG 12.5% above ₹1.25L)
check('New: ₹10L salary + ₹2L STCG 196 (rebate lost on total? Total=12L<=12L => salary tax 0, STCG=40k*1.04=41,600)',
  taxOnTotalIncome(1000000, true, 'u60', { stcg196: 200000 }).total, 41600);
check('New: ₹12L ord + ₹2L LTCG 198 (75k taxable * 12.5% = 9,375; total=12.75L > 12L => full ord tax 60k + 9,375 = 69,375 * 1.04 = 72,150)',
  taxOnTotalIncome(1200000, true, 'u60', { ltcg198: 200000 }).total, 72150);

// 7. Employer NPS cap + ₹7.5L combined pool + 10% Old private vs 14% New
const npsTest = computeFullTax(baseSal({ grossSalary: 9000000, basicDA: 4500000, employerEPF: 540000, employerNPS: 400000 }));
check('Combined ₹7.5L pool caps NPS at ₹2.10L', npsTest.empNPSNewMax, 210000);
check('Excess perquisite flagged accurately', npsTest.perquisiteExcess, 190000);
const npsOldPriv = computeFullTax(baseSal({ grossSalary: 3000000, basicDA: 1000000, employerType: 'private', employerNPS: 140000 }));
check('Private employer NPS New max 14% (₹1.40L)', npsOldPriv.dedEmpNPSNew, 140000);
check('Private employer NPS Old max 10% (₹1.00L)', npsOldPriv.dedEmpNPSOld, 100000);
const npsOldGovt = computeFullTax(baseSal({ grossSalary: 3000000, basicDA: 1000000, employerType: 'govt', employerNPS: 140000 }));
check('Govt employer NPS Old max 14% (₹1.40L)', npsOldGovt.dedEmpNPSOld, 140000);

// 8. HRA 8-metro (50%) vs non-metro (40%)
const hraMetro = computeFullTax(baseSal({ grossSalary: 2000000, basicDA: 1000000, hraReceived: 500000, rentPaid: 600000, isMetro: true }));
const hraNonMetro = computeFullTax(baseSal({ grossSalary: 2000000, basicDA: 1000000, hraReceived: 500000, rentPaid: 600000, isMetro: false }));
check('HRA Metro (50% = 5L)', hraMetro.hraExempt, 500000);
check('HRA Non-Metro (40% = 4L)', hraNonMetro.hraExempt, 400000);

// 9. Presumptive Taxation eligibility & cap enforcement IN ENGINE
const trader44ADA = computeFullTax(baseSal({ profile: 'business', grossReceipts: 3000000, profession: 'trader', bizMode: '44ada', exp: { software: 200000 } }));
check('Trader CANNOT use 44ADA (forced actual)', trader44ADA.effectiveBizMode, 'actual');
check('Trader profit equals actual ₹28L', trader44ADA.bizProfit, 2800000);

const over75L = computeFullTax(baseSal({ profile: 'business', grossReceipts: 8000000, profession: 'software', bizMode: '44ada', bizCashPct: 0, exp: { software: 1000000 } }));
check('Software > ₹75L CANNOT use 44ADA (forced actual)', over75L.effectiveBizMode, 'actual');
check('Software > ₹75L profit equals ₹70L', over75L.bizProfit, 7000000);

const cashOver50L = computeFullTax(baseSal({ profile: 'business', grossReceipts: 5500000, profession: 'software', bizMode: '44ada', bizCashPct: 10, exp: { software: 500000 } }));
check('Software > ₹50L with >5% cash CANNOT use 44ADA', cashOver50L.effectiveBizMode, 'actual');

const lossBiz = computeFullTax(baseSal({ profile: 'business', grossReceipts: 500000, profession: 'trader', bizMode: 'actual', exp: { software: 800000 } }));
check('Expenses > receipts gives ₹0 profit & ₹3L loss', lossBiz.bizProfit, 0);
check('Expenses > receipts tracks loss', lossBiz.bizLoss, 300000);
check('Expenses > receipts gives ₹0 tax', lossBiz.newRes.total, 0);

// 10. Salary + Freelance (no duplicate standard deduction)
const hybrid = computeFullTax(baseSal({ profile: 'both', grossSalary: 1500000, basicDA: 600000, grossReceipts: 1000000, profession: 'software', bizMode: '44ada' }));
check('Hybrid New Std Ded only once (₹75k)', hybrid.stdDedNew, 75000);
check('Hybrid New TI = (15L-75k) + 5L = 19.25L', hybrid.newRes.taxableIncome, 1925000);

// 11. Retest Existing ₹18L Salaried & ₹42L Freelancer Presets
const sal18 = baseSal({
  grossSalary: 1800000, basicDA: 720000, employerEPF: 86400, profTax: 2400,
  hraReceived: 360000, rentPaid: 0, sec123: 110000, sec126Self: 18000, parentsSenior: true
});
const s18Res = computeWithSimulations(sal18);
console.log(`RETEST ₹18L Salaried => New: ₹${s18Res.current.newRes.total.toLocaleString('en-IN')}, Old: ₹${s18Res.current.oldRes.total.toLocaleString('en-IN')}, Selected (none): ₹${s18Res.selected.bestTax.toLocaleString('en-IN')}, Potential (NPS): ₹${s18Res.potentialAdditionalSavings.toLocaleString('en-IN')}`);
check('₹18L Salaried New Tax = 1,50,800 (17.25L TI: 1,45,000*1.04)', s18Res.current.newRes.total, 150800);
check('Unselected scenario equals current tax', s18Res.selected.bestTax, s18Res.current.bestTax);
check('Unselected scenario delta equals 0', s18Res.selectedTaxDelta, 0);

const free42 = baseSal({
  profile: 'business', grossReceipts: 4200000, profession: 'software', confirmedSpecifiedProf: true,
  bizMode: 'actual', bizCashPct: 0, sec123: 120000, sec126Self: 22000, parentsSenior: true,
  exp: { software: 140000, internet: 42000, homeOffice: 240000, laptop: 60000, travel: 95000, subcontractors: 380000, books: 45000 }
});
const f42Res = computeWithSimulations(free42);
console.log(`RETEST ₹42L Freelancer => Actual New: ₹${f42Res.current.newRes.total.toLocaleString('en-IN')}, Old: ₹${f42Res.current.oldRes.total.toLocaleString('en-IN')}, 44ADA Potential Savings: ₹${f42Res.potentialAdditionalSavings.toLocaleString('en-IN')}`);
check('₹42L Freelancer Actual New Tax = 5,60,980 (v1 was 5,60,976 before Sec 516 ₹10 rounding!)', f42Res.current.newRes.total, 560980);
check('₹42L Freelancer 44ADA Potential Savings = 3,26,980 (5,60,980 - 2,34,000)', f42Res.potentialAdditionalSavings, 326980);

// 12. Equal regimes -> winner = 'tie'
const tieCase = computeFullTax(baseSal({ grossSalary: 400000 }));
check('Equal regimes returns tie', tieCase.winner, 'tie');

// 13. Sec 153 (80TTA / 80TTB)
const seniorFD = computeFullTax(baseSal({ profile: 'business', age: '60to79', savingsInterest: 15000, fdInterest: 85000 }));
check('Senior Sec 153 (80TTB) capped at ₹50,000', seniorFD.ded153, 50000);
const youngFD = computeFullTax(baseSal({ profile: 'business', age: 'u60', savingsInterest: 15000, fdInterest: 85000 }));
check('Non-senior Sec 153 (80TTA) savings only capped at ₹10,000', youngFD.ded153, 10000);

// 14. Dynamic dates (no NaN / empty strings)
const dates = getUpcomingTaxDates('2026-27');
checkBool('Dynamic tax dates populated', Boolean(dates.today && dates.nextStatutoryDate && dates.fyRange));

// 15. Validate NaN / extreme / negative safety
const bad = computeFullTax(baseSal({ grossSalary: -50000, basicDA: 99999999, sec123: NaN, rentPaid: 50000 }));
checkBool('No NaN or negative tax on bad input', Number.isFinite(bad.bestTax) && bad.bestTax >= 0);
checkBool('Validation flags negative salary error', bad.validation.errors.length >= 1);

// 16. Audit regression checks (bizCashPct warning & Employer NPS rupee symbol)
const cashWarn = computeFullTax(baseSal({ profile: 'business', grossReceipts: 5500000, profession: 'software', bizMode: '44ada', bizCashPct: 10 }));
checkBool('Validation warns on 55L + 10% cash receipts', cashWarn.validation.warnings.some(w => w.message.includes('10% cash')), JSON.stringify(cashWarn.validation.warnings));
const npsCopy = computeWithSimulations(sal18).opportunities.find(o => o.id === 'corp_nps');
checkBool('Employer NPS summary includes ₹ symbol', Boolean(npsCopy && npsCopy.summary.includes('₹1,00,800')), npsCopy ? npsCopy.summary : 'missing');

console.log(`\n========================================\nTESTS PASSED: ${passed} | FAILED: ${failed}\nConfig version: ${TAX_CONFIG.version}\n========================================`);
if (failed > 0) process.exit(1);
