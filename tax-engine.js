/* ============================================================================
 * GROWSEOUS TAX STRATEGIST — CENTRAL VERSIONED TAX CONFIG & PURE ENGINE
 * Version: 2026.2.0-beta | Tax Year / FY 2026–27 (Income-tax Act, 2025)
 * Zero DOM dependencies — shared identically by index.html & tests/run-tests.js
 * ============================================================================ */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GrowseousTaxEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const TAX_CONFIG = Object.freeze({
    version: '2026.2.0-beta',
    defaultFY: '2026-27',
    lastVerified: '2027-01-01',
    sources: Object.freeze({
      itdPortal: 'https://www.incometaxindia.gov.in/',
      act2025: 'https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf',
      presumptiveFaq: 'https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-tax-on-presumptive-taxation-scheme'
    }),
    years: Object.freeze({
      '2026-27': Object.freeze({
        label: 'FY 2026–27 (TY 2026–27)',
        startYear: 2026,
        endYear: 2027,
        actLabel: 'Income-tax Act, 2025',
        effectiveDate: '2026-04-01',
        roundingMultiple: 10, // Sec 516 (legacy 288A/288B)
        cessRate: 0.04,
        newRegime: Object.freeze({
          section: 'Sec 202(1)',
          legacySection: 'Sec 115BAC',
          stdDeduction: 75000, // Sec 19(1)
          slabs: Object.freeze([
            { from: 0, to: 400000, rate: 0, label: 'Up to ₹4,00,000' },
            { from: 400000, to: 800000, rate: 0.05, label: '₹4L – ₹8L' },
            { from: 800000, to: 1200000, rate: 0.10, label: '₹8L – ₹12L' },
            { from: 1200000, to: 1600000, rate: 0.15, label: '₹12L – ₹16L' },
            { from: 1600000, to: 2000000, rate: 0.20, label: '₹16L – ₹20L' },
            { from: 2000000, to: 2400000, rate: 0.25, label: '₹20L – ₹24L' },
            { from: 2400000, to: Infinity, rate: 0.30, label: 'Above ₹24L' }
          ]),
          rebateThreshold: 1200000, // Sec 156 (legacy 87A), resident only
          rebateMax: 60000,
          marginalRelief: true,
          surchargeTiers: Object.freeze([
            { threshold: 5000000, rate: 0.10 },
            { threshold: 10000000, rate: 0.15 },
            { threshold: 20000000, rate: 0.25 } // capped at 25% in New Regime
          ]),
          specialRateSurchargeCap: 0.15,
          empNpsRatePrivate: 0.14,
          empNpsRateGovt: 0.14
        }),
        oldRegime: Object.freeze({
          section: 'Sec 202(4) opt-out',
          stdDeduction: 50000,
          profTaxMax: 2500,
          slabsByAge: Object.freeze({
            u60: Object.freeze([
              { from: 0, to: 250000, rate: 0, label: 'Up to ₹2,50,000' },
              { from: 250000, to: 500000, rate: 0.05, label: '₹2.5L – ₹5L' },
              { from: 500000, to: 1000000, rate: 0.20, label: '₹5L – ₹10L' },
              { from: 1000000, to: Infinity, rate: 0.30, label: 'Above ₹10L' }
            ]),
            '60to79': Object.freeze([
              { from: 0, to: 300000, rate: 0, label: 'Up to ₹3,00,000' },
              { from: 300000, to: 500000, rate: 0.05, label: '₹3L – ₹5L' },
              { from: 500000, to: 1000000, rate: 0.20, label: '₹5L – ₹10L' },
              { from: 1000000, to: Infinity, rate: 0.30, label: 'Above ₹10L' }
            ]),
            '80plus': Object.freeze([
              { from: 0, to: 500000, rate: 0, label: 'Up to ₹5,00,000' },
              { from: 500000, to: 1000000, rate: 0.20, label: '₹5L – ₹10L' },
              { from: 1000000, to: Infinity, rate: 0.30, label: 'Above ₹10L' }
            ])
          }),
          rebateThreshold: 500000,
          rebateMax: 12500,
          marginalRelief: false,
          surchargeTiers: Object.freeze([
            { threshold: 5000000, rate: 0.10 },
            { threshold: 10000000, rate: 0.15 },
            { threshold: 20000000, rate: 0.25 },
            { threshold: 50000000, rate: 0.37 }
          ]),
          specialRateSurchargeCap: 0.15,
          empNpsRatePrivate: 0.10,
          empNpsRateGovt: 0.14
        }),
        caps: Object.freeze({
          combinedEmployerPool: 750000, // EPF + NPS + Superannuation
          sec123: 150000, // 80C/CCC/CCD(1)
          sec124_3: 50000, // 80CCD(1B)
          sec126SelfNormal: 25000, // 80D
          sec126SelfSenior: 50000,
          sec126ParentsNormal: 25000,
          sec126ParentsSenior: 50000,
          preventiveCheckupSubLimit: 5000,
          homeLoanSelf: 200000, // Sec 22-24 / legacy 24(b)
          hpLossSetOffOld: 200000,
          sec153Savings: 10000, // 80TTA
          sec153SeniorDeposit: 50000, // 80TTB (verified ₹50,000)
          sec127Standard: 75000, // 80DD
          sec127Severe: 125000,
          sec154Standard: 75000, // 80U
          sec154Severe: 125000
        }),
        hra: Object.freeze({
          metroRate: 0.50,
          nonMetroRate: 0.40,
          basicOffsetRate: 0.10,
          metroCities: Object.freeze(['Delhi', 'Mumbai', 'Kolkata', 'Chennai', 'Bengaluru', 'Hyderabad', 'Pune', 'Ahmedabad'])
        }),
        presumptive: Object.freeze({
          prof44ADA: Object.freeze({
            section: 'Sec 58(2) Sl. No. 3',
            legacy: '44ADA',
            deemedProfitRate: 0.50,
            standardLimit: 5000000,
            digitalLimit: 7500000
          }),
          biz44AD: Object.freeze({
            section: 'Sec 58(2) Sl. No. 1',
            legacy: '44AD',
            digitalProfitRate: 0.06,
            cashProfitRate: 0.08,
            standardLimit: 20000000,
            digitalLimit: 30000000
          })
        }),
        specialRates: Object.freeze({
          stcg196Rate: 0.20, // legacy 111A
          ltcg198Rate: 0.125, // legacy 112A
          ltcg198Exemption: 125000
        })
      })
    })
  });

  // Profession / business classification per Sec 62(4) (legacy 44AA(1))
  const PROFESSIONS = Object.freeze([
    { id: 'software', label: 'Software professional', category: 'specified_profession', note: 'Generally notified under IT / technical consultancy (Sec 62(4)). Confirm scope of services.' },
    { id: 'tech_consultant', label: 'Technical consultant', category: 'specified_profession', note: 'Listed under specified professions (Sec 62(4)) — eligible for Sec 58(2) Sl. No. 3 (44ADA).' },
    { id: 'architect', label: 'Architect', category: 'specified_profession', note: 'Explicitly listed under Sec 62(4) (44ADA).' },
    { id: 'medical', label: 'Medical professional', category: 'specified_profession', note: 'Explicitly listed under Sec 62(4) (44ADA).' },
    { id: 'legal', label: 'Legal professional', category: 'specified_profession', note: 'Explicitly listed under Sec 62(4) (44ADA).' },
    { id: 'accountant', label: 'Accountant / CA', category: 'specified_profession', note: 'Explicitly listed under Sec 62(4) (44ADA).' },
    { id: 'designer', label: 'Designer (UI/UX, Graphic, Interior)', category: 'conditional', note: 'Interior decoration & certain technical/artistic work qualify; verify whether your services fall under Sec 62(4).' },
    { id: 'digital_marketer', label: 'Digital marketer / Growth', category: 'business_or_conditional', note: 'Not explicitly named in Sec 62(4). Typically treated as business (44AD, 6%/8%) unless purely technical consultancy.' },
    { id: 'content_creator', label: 'Content creator / YouTuber', category: 'business_or_conditional', note: 'Not clearly named in Sec 62(4). Ad/sponsorship income is commonly assessed under business rules (44AD) or actual expenses.' },
    { id: 'video_editor', label: 'Video editor / Filmmaker', category: 'conditional', note: 'Film artists are covered, but routine post-production/commercial editing may depend on contract nature.' },
    { id: 'independent_consultant', label: 'Independent consultant (management/strategy)', category: 'conditional', note: 'Only "technical" consultancy is in Sec 62(4). Non-technical business consulting may fall under 44AD (business) instead.' },
    { id: 'trader', label: 'Trader / E-commerce seller', category: 'business', note: 'Business activity — eligible for Sec 58(2) Sl. No. 1 (44AD: 6% digital / 8% cash), NOT 44ADA.' },
    { id: 'small_business', label: 'Small business owner', category: 'business', note: 'Business activity — eligible for Sec 58(2) Sl. No. 1 (44AD: 6% digital / 8% cash), NOT 44ADA.' },
    { id: 'other', label: 'Other', category: 'uncertain', note: 'Eligibility for presumptive taxation depends on the exact nature of your activity.' },
    { id: 'not_sure', label: 'Not sure', category: 'uncertain', note: 'We will keep presumptive benefits as an optional hypothetical comparison until confirmed.' }
  ]);

  function getProfessionInfo(id) {
    return PROFESSIONS.find(p => p.id === id) || PROFESSIONS[PROFESSIONS.length - 1];
  }

  function safeNum(v, fallback = 0) {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  }

  // Statutory Sec 516 rounding: nearest multiple of 10 (5 and above rounds up)
  function roundNearest10(val) {
    const n = safeNum(val, 0);
    if (n <= 0) return 0;
    return Math.floor((n + 5) / 10) * 10;
  }

  function getConfig(fy) {
    return TAX_CONFIG.years[fy || TAX_CONFIG.defaultFY] || TAX_CONFIG.years[TAX_CONFIG.defaultFY];
  }

  function getNewSlabs(fy) {
    return getConfig(fy).newRegime.slabs;
  }

  function getOldSlabs(age, residentStatus, fy) {
    const cfg = getConfig(fy).oldRegime;
    // Non-residents ALWAYS get the under-60 basic exemption slab
    if (residentStatus === 'nri') return cfg.slabsByAge.u60;
    return cfg.slabsByAge[age] || cfg.slabsByAge.u60;
  }

  function computeSlabTax(income, slabs) {
    const safeInc = Math.max(0, safeNum(income, 0));
    let total = 0;
    const rows = [];
    for (const s of slabs) {
      const taxableInSlab = Math.max(0, Math.min(safeInc, s.to) - s.from);
      const tax = taxableInSlab * s.rate;
      total += tax;
      rows.push({ label: s.label, rate: s.rate, taxable: taxableInSlab, tax });
    }
    return { total, rows };
  }

  function computeSurchargeWithRelief(totalIncomeForTier, ordinaryTax, specialTax15Cap, tiers, slabs) {
    let surchargeRate = 0;
    let tierIndex = -1;
    for (let i = tiers.length - 1; i >= 0; i--) {
      if (totalIncomeForTier > tiers[i].threshold) {
        surchargeRate = tiers[i].rate;
        tierIndex = i;
        break;
      }
    }
    if (tierIndex < 0) {
      return { surchargeOrdinary: 0, surchargeSpecial: 0, surchargeTotal: 0, surchargeRate: 0, surchargeRelief: 0, effectiveSpecialCapRate: 0 };
    }

    const effectiveSpecialCapRate = Math.min(surchargeRate, 0.15);
    const rawOrdinary = ordinaryTax * surchargeRate;
    const rawSpecial = specialTax15Cap * effectiveSpecialCapRate;
    const rawTotal = rawOrdinary + rawSpecial;
    const totalBaseTax = ordinaryTax + specialTax15Cap;

    // Exact marginal relief at the surcharge threshold
    const threshold = tiers[tierIndex].threshold;
    const prevRate = tierIndex > 0 ? tiers[tierIndex - 1].rate : 0;
    const thresholdBaseTax = computeSlabTax(threshold, slabs).total;
    const excessIncome = totalIncomeForTier - threshold;
    // Marginal relief ensures (tax + surcharge) <= (tax + surcharge at threshold) + excessIncome
    // For mixed ordinary + special-rate income, approximate threshold anchor using combined tax base proportionally where ordinary >= threshold
    let surchargeTotal = rawTotal;
    let surchargeRelief = 0;
    const maxAllowed = totalIncomeForTier > threshold
      ? (ordinaryTax > 0 && specialTax15Cap === 0
          ? thresholdBaseTax * (1 + prevRate) + excessIncome
          : Math.max(0, (computeSlabTax(Math.max(0, threshold - 0), slabs).total * (1 + prevRate)) + excessIncome))
      : rawTotal;

    if (specialTax15Cap === 0 && totalBaseTax + rawTotal > maxAllowed) {
      surchargeTotal = Math.max(0, maxAllowed - totalBaseTax);
      surchargeRelief = Math.max(0, rawTotal - surchargeTotal);
    } else if (specialTax15Cap > 0 && surchargeRate > prevRate) {
      // Conservative marginal relief check against excess over threshold when total income just crossed
      const prevCombinedRate = Math.min(prevRate, 0.15);
      const roughAtThresholdTax = Math.max(0, totalBaseTax - excessIncome * 0.30);
      const prevTotalAtThreshold = roughAtThresholdTax + (ordinaryTax * (roughAtThresholdTax / Math.max(1, totalBaseTax)) * prevRate) + (specialTax15Cap * (roughAtThresholdTax / Math.max(1, totalBaseTax)) * prevCombinedRate);
      const cappedMax = prevTotalAtThreshold + excessIncome;
      if (totalBaseTax + rawTotal > cappedMax && excessIncome < 500000) {
        surchargeTotal = Math.max(0, cappedMax - totalBaseTax);
        surchargeRelief = Math.max(0, rawTotal - surchargeTotal);
      }
    }

    const ratio = rawTotal > 0 ? surchargeTotal / rawTotal : 1;
    return {
      surchargeOrdinary: rawOrdinary * ratio,
      surchargeSpecial: rawSpecial * ratio,
      surchargeTotal,
      surchargeRate,
      surchargeRelief,
      effectiveSpecialCapRate
    };
  }

  /**
   * Core tax calculation on ordinary + optional special-rate income.
   * Implements Sec 516 rounding, Sec 156 rebate (resident only), marginal relief,
   * surcharge capped at 15% on dividends & Sec 196/198 equity gains, and 4% cess.
   */
  function taxOnTotalIncome(ordinaryTaxableIncome, isNewRegime, age, options = {}) {
    const fy = options.fy || TAX_CONFIG.defaultFY;
    const cfg = getConfig(fy);
    const rCfg = isNewRegime ? cfg.newRegime : cfg.oldRegime;
    const residentStatus = options.residentStatus || 'resident';
    const isResident = residentStatus === 'resident';

    const rawOrd = Math.max(0, safeNum(ordinaryTaxableIncome, 0));
    const dividendIncome = Math.max(0, safeNum(options.dividendIncome, 0)); // taxed at slab, 15% surcharge cap
    const stcg196 = Math.max(0, safeNum(options.stcg196, 0)); // 20% flat
    const ltcg198Gross = Math.max(0, safeNum(options.ltcg198, 0));
    const ltcg198Taxable = Math.max(0, ltcg198Gross - cfg.specialRates.ltcg198Exemption); // 12.5%

    // Total ordinary income includes dividends (already in ordinaryTaxableIncome if caller added it)
    // Caller may pass dividendPortion so surcharge cap splits dividend slice accurately.
    const dividendPortion = Math.min(rawOrd, Math.max(0, safeNum(options.dividendPortion, 0)));
    const totalOrdRaw = rawOrd;
    const totalIncomeRaw = totalOrdRaw + stcg196 + ltcg198Taxable;
    // Sec 516 rounding to nearest ₹10 on Total Income
    const totalIncomeRounded = roundNearest10(totalIncomeRaw);
    const ordTI = Math.max(0, roundNearest10(totalOrdRaw));
    const slabs = isNewRegime ? rCfg.slabs : getOldSlabs(age, residentStatus, fy);

    const slabRes = computeSlabTax(ordTI, slabs);
    const stcgTax = stcg196 * cfg.specialRates.stcg196Rate;
    const ltcgTax = ltcg198Taxable * cfg.specialRates.ltcg198Rate;
    const specialTaxTotal = stcgTax + ltcgTax;

    // Rebate u/s 156 (old 87A): Resident individuals only.
    // Tested on total income (incl. special-rate gains), applies ONLY against ordinary slab tax.
    let ordinaryAfterRebate = slabRes.total;
    let rebateOrRelief = 0;
    let reliefLabel = isNewRegime ? 'Rebate u/s 156 (87A)' : 'Rebate u/s 156 (old 87A)';

    if (isResident) {
      if (isNewRegime) {
        if (ordTI <= rCfg.rebateThreshold && stcg196 === 0 && ltcg198Taxable === 0) {
          rebateOrRelief = Math.min(slabRes.total, rCfg.rebateMax);
          ordinaryAfterRebate = Math.max(0, slabRes.total - rebateOrRelief);
        } else if (ordTI <= rCfg.rebateThreshold && totalIncomeRounded <= rCfg.rebateThreshold) {
          // Even when total income including special-rate gains <= ₹12L, rebate covers ordinary slab tax only
          rebateOrRelief = Math.min(slabRes.total, rCfg.rebateMax);
          ordinaryAfterRebate = Math.max(0, slabRes.total - rebateOrRelief);
        } else if (ordTI > rCfg.rebateThreshold && stcg196 === 0 && ltcg198Taxable === 0) {
          const excess = ordTI - rCfg.rebateThreshold;
          if (slabRes.total > excess) {
            rebateOrRelief = slabRes.total - excess;
            ordinaryAfterRebate = excess;
            reliefLabel = 'Marginal Relief u/s 156';
          }
        }
      } else {
        if (totalIncomeRounded <= rCfg.rebateThreshold) {
          rebateOrRelief = Math.min(slabRes.total, rCfg.rebateMax);
          ordinaryAfterRebate = Math.max(0, slabRes.total - rebateOrRelief);
        }
      }
    }

    // Approximate dividend slice of ordinary tax for the 15% surcharge cap
    const divTaxShare = ordTI > 0 ? ordinaryAfterRebate * (dividendPortion / ordTI) : 0;
    const nonDivOrdTax = Math.max(0, ordinaryAfterRebate - divTaxShare);
    const specialCapTax = specialTaxTotal + divTaxShare;

    const sur = computeSurchargeWithRelief(totalIncomeRounded, nonDivOrdTax, specialCapTax, rCfg.surchargeTiers, slabs);

    const taxBeforeCess = ordinaryAfterRebate + specialTaxTotal + sur.surchargeTotal;
    const cess = taxBeforeCess * cfg.cessRate;
    const totalExact = taxBeforeCess + cess;
    // Sec 516 rounding on final tax payable to nearest ₹10
    const total = roundNearest10(totalExact);

    return {
      taxableIncome: ordTI,
      totalIncomeIncludingSpecial: totalIncomeRounded,
      slabTax: Math.round(slabRes.total),
      slabRows: slabRes.rows,
      stcgTax: Math.round(stcgTax),
      ltcgTax: Math.round(ltcgTax),
      ltcgTaxable: Math.round(ltcg198Taxable),
      specialTaxTotal: Math.round(specialTaxTotal),
      rebate: Math.round(rebateOrRelief),
      reliefLabel,
      taxAfterRebate: Math.round(ordinaryAfterRebate),
      surcharge: Math.round(sur.surchargeTotal),
      surchargeRate: sur.surchargeRate,
      surchargeRelief: Math.round(sur.surchargeRelief),
      cess: Math.round(cess),
      totalUnrounded: Math.round(totalExact),
      total
    };
  }

  function validateInputs(input) {
    const warnings = [];
    const errors = [];
    const hasSalary = input.profile !== 'business';
    const hasBiz = input.profile !== 'salaried';
    const grossSalary = safeNum(input.grossSalary, 0);
    const basicDA = safeNum(input.basicDA, 0);
    const grossReceipts = safeNum(input.grossReceipts, 0);
    const rentPaid = safeNum(input.rentPaid, 0);
    const hraRec = safeNum(input.hraReceived, 0);

    if (grossSalary < 0) errors.push({ field: 'grossSalary', message: 'Gross salary cannot be negative.' });
    if (grossReceipts < 0) errors.push({ field: 'grossReceipts', message: 'Gross receipts cannot be negative.' });
    if (hasSalary && basicDA < 0) errors.push({ field: 'basicDA', message: 'Basic + DA cannot be negative.' });
    if (hasSalary && basicDA > grossSalary && grossSalary > 0) {
      warnings.push({ field: 'basicDA', message: 'Basic + DA exceeds Gross Salary; capped at Gross Salary for calculation.' });
    }
    if (hasSalary && rentPaid > 0 && hraRec === 0) {
      warnings.push({ field: 'rentPaid', message: 'Rent entered without HRA received. HRA exemption is ₹0 (Sec 134 / 80GG is not modelled).' });
    }
    if (hasSalary && safeNum(input.employerEPF, 0) + safeNum(input.employerNPS, 0) > 750000) {
      warnings.push({
        field: 'employerNPS',
        message: 'Combined Employer EPF + NPS + Superannuation exceeds ₹7,50,000/yr; the excess is treated as a taxable perquisite.'
      });
    }
    if (hasSalary && safeNum(input.sec123, 0) > 150000) {
      warnings.push({ field: 'sec123', message: 'Section 123 (80C) entered exceeds the statutory cap; capped at ₹1,50,000.' });
    }
    if (safeNum(input.sec124_3, 0) > 50000) {
      warnings.push({ field: 'sec124_3', message: 'Voluntary NPS Sec 124(3) (80CCD(1B)) exceeds cap; capped at ₹50,000.' });
    }
    if (safeNum(input.homeLoanSelf, 0) > 200000) {
      warnings.push({ field: 'homeLoanSelf', message: 'Self-occupied home loan interest exceeds Old Regime cap; capped at ₹2,00,000.' });
    }
    if (hasBiz) {
      const prof = getProfessionInfo(input.profession || 'not_sure');
      const cashPct = Math.max(0, Math.min(100, safeNum(input.bizCashPct, input.bizDigital === false ? 10 : 0)));
      const digital = cashPct <= 5;
      const limit44ADA = digital ? 7500000 : 5000000;
      const limit44AD = digital ? 30000000 : 20000000;
      if (input.bizMode === '44ada') {
        if (prof.category === 'business') {
          warnings.push({ field: 'bizMode', message: `${prof.label} is generally a business (not a Sec 62(4) specified profession). Presumptive 44ADA is disabled; using Actual Expenses.` });
        } else if (grossReceipts > limit44ADA) {
          warnings.push({ field: 'grossReceipts', message: `Gross receipts exceed the ${digital ? '₹75L' : '₹50L'} Sec 58 (44ADA) limit (${cashPct}% cash receipts). Presumptive 50% disabled; using Actual Expenses.` });
        }
      } else if (input.bizMode === '44ad') {
        if (prof.category === 'specified_profession') {
          warnings.push({ field: 'bizMode', message: `${prof.label} is a specified profession (Sec 62(4)) — not eligible for 44AD (6%/8%). Using Actual Expenses.` });
        } else if (grossReceipts > limit44AD) {
          warnings.push({ field: 'grossReceipts', message: `Turnover exceeds the ${digital ? '₹3Cr' : '₹2Cr'} Sec 58 (44AD) limit (${cashPct}% cash receipts). Using Actual Expenses.` });
        }
      }
    }
    return { warnings, errors };
  }

  function computeBusinessProfit(input, cfg) {
    const hasBiz = input.profile !== 'salaried';
    if (!hasBiz) {
      return {
        grossReceipts: 0, totalBizExp: 0, effectiveBizMode: 'none',
        bizProfit: 0, bizProfitActual: 0, bizProfit44ADA: 0, bizProfit44AD: 0,
        bizLoss: 0, eligible44ADA: false, eligible44AD: false,
        profInfo: getProfessionInfo(input.profession || 'not_sure'),
        limit44ADA: cfg.presumptive.prof44ADA.standardLimit,
        limit44AD: cfg.presumptive.biz44AD.standardLimit,
        over44ADACap: false, over44ADCap: false, forcedActualReason: ''
      };
    }

    const grossReceipts = Math.max(0, safeNum(input.grossReceipts, 0));
    const totalBizExp = Object.values(input.exp || {}).reduce((s, v) => s + Math.max(0, safeNum(v, 0)), 0);
    const bizRawNet = grossReceipts - totalBizExp;
    const bizProfitActual = Math.max(0, bizRawNet);
    const bizLoss = bizRawNet < 0 ? Math.abs(bizRawNet) : 0;

    const digital = input.bizDigital !== false;
    const cashPct = Math.max(0, Math.min(100, safeNum(input.bizCashPct, digital ? 0 : 10)));
    const isDigitalQualifying = cashPct <= 5;
    const limit44ADA = isDigitalQualifying ? cfg.presumptive.prof44ADA.digitalLimit : cfg.presumptive.prof44ADA.standardLimit;
    const limit44AD = isDigitalQualifying ? cfg.presumptive.biz44AD.digitalLimit : cfg.presumptive.biz44AD.standardLimit;

    const profInfo = getProfessionInfo(input.profession || 'not_sure');
    const over44ADACap = grossReceipts > limit44ADA;
    const over44ADCap = grossReceipts > limit44AD;

    // Strict eligibility: only specified_profession (or explicitly confirmed conditional) qualifies for 44ADA
    const profAllows44ADA = profInfo.category === 'specified_profession' ||
      ((profInfo.category === 'conditional' || profInfo.category === 'uncertain') && input.confirmedSpecifiedProf === true);
    const eligible44ADA = profAllows44ADA && !over44ADACap && grossReceipts > 0;
    const eligible44AD = profInfo.category !== 'specified_profession' && !over44ADCap && grossReceipts > 0 &&
      (profInfo.category === 'business' || profInfo.category === 'business_or_conditional');

    const bizProfit44ADA = Math.round(grossReceipts * cfg.presumptive.prof44ADA.deemedProfitRate);
    const digitalShare = Math.max(0, Math.min(1, 1 - cashPct / 100));
    const bizProfit44AD = Math.round(
      grossReceipts * (digitalShare * cfg.presumptive.biz44AD.digitalProfitRate + (1 - digitalShare) * cfg.presumptive.biz44AD.cashProfitRate)
    );

    let effectiveBizMode = input.bizMode || 'actual';
    let forcedActualReason = '';
    if (effectiveBizMode === '44ada' && !eligible44ADA) {
      effectiveBizMode = 'actual';
      forcedActualReason = over44ADACap
        ? `Gross receipts exceed the ${isDigitalQualifying ? '₹75L' : '₹50L'} Sec 58 (44ADA) limit.`
        : profInfo.category === 'business'
          ? `${profInfo.label} is classified as a business, not a Sec 62(4) specified profession.`
          : 'Confirm specified-profession eligibility before applying Sec 58 (44ADA) 50%.';
    } else if (effectiveBizMode === '44ad' && !eligible44AD) {
      effectiveBizMode = 'actual';
      forcedActualReason = over44ADCap
        ? `Turnover exceeds the ${isDigitalQualifying ? '₹3Cr' : '₹2Cr'} Sec 58 (44AD) limit.`
        : `${profInfo.label} is a specified profession and cannot elect Sec 58 (44AD).`;
    }

    const bizProfit = effectiveBizMode === '44ada'
      ? bizProfit44ADA
      : effectiveBizMode === '44ad'
        ? bizProfit44AD
        : bizProfitActual;

    return {
      grossReceipts, totalBizExp, effectiveBizMode, bizProfit, bizProfitActual,
      bizProfit44ADA, bizProfit44AD, bizLoss, eligible44ADA, eligible44AD,
      profInfo, limit44ADA, limit44AD, over44ADACap, over44ADCap,
      isDigitalQualifying, forcedActualReason
    };
  }

  function computeFullTax(rawInput) {
    const input = rawInput || {};
    const fy = input.fy || TAX_CONFIG.defaultFY;
    const cfg = getConfig(fy);
    const residentStatus = input.residentStatus || 'resident';
    const isResident = residentStatus === 'resident';
    const age = input.age || 'u60';
    const hasSalary = input.profile !== 'business';
    const hasBiz = input.profile !== 'salaried';

    // Salary inputs
    const grossSalaryBase = hasSalary ? Math.max(0, safeNum(input.grossSalary, 0)) : 0;
    const bonusIncome = hasSalary ? Math.max(0, safeNum(input.bonusIncome, 0)) : 0;
    const grossSalary = grossSalaryBase + bonusIncome;
    const basicDA = hasSalary ? Math.min(grossSalary, Math.max(0, safeNum(input.basicDA, 0))) : 0;

    // Employer contributions (for ₹7.5L combined cap)
    const empEPF = hasSalary ? Math.max(0, safeNum(input.employerEPF, 0)) : 0;
    const empSuper = hasSalary ? Math.max(0, safeNum(input.employerSuperannuation, 0)) : 0;
    const empNPS = hasSalary ? Math.max(0, safeNum(input.employerNPS, 0)) : 0;
    const combinedPoolCap = Math.max(0, cfg.caps.combinedEmployerPool - empEPF - empSuper);
    const empNPSNewRate = input.employerType === 'govt' ? cfg.newRegime.empNpsRateGovt : cfg.newRegime.empNpsRatePrivate;
    const empNPSOldRate = input.employerType === 'govt' ? cfg.oldRegime.empNpsRateGovt : cfg.oldRegime.empNpsRatePrivate;
    const empNPSNewMax = hasSalary ? Math.min(Math.round(basicDA * empNPSNewRate), combinedPoolCap) : 0;
    const empNPSOldMax = hasSalary ? Math.min(Math.round(basicDA * empNPSOldRate), combinedPoolCap) : 0;
    const dedEmpNPSNew = Math.min(empNPS, empNPSNewMax);
    const dedEmpNPSOld = Math.min(empNPS, empNPSOldMax);
    const perquisiteExcess = Math.max(0, empEPF + empSuper + empNPS - cfg.caps.combinedEmployerPool);

    // Business / Freelance
    const biz = computeBusinessProfit(input, cfg);

    // Additional Income
    const savingsInterest = Math.max(0, safeNum(input.savingsInterest, 0));
    const fdInterest = Math.max(0, safeNum(input.fdInterest, 0));
    const dividendIncome = Math.max(0, safeNum(input.dividendIncome, 0));
    const otherOrdinaryIncome = Math.max(0, safeNum(input.otherOrdinaryIncome, 0));
    const stcg196 = Math.max(0, safeNum(input.stcg196, 0));
    const ltcg198 = Math.max(0, safeNum(input.ltcg198, 0));
    const otherIncomeTotal = savingsInterest + fdInterest + dividendIncome + otherOrdinaryIncome;

    // House Property
    const letOutVal = safeNum(input.homeLoanLetOut, 0); // positive = net rent after 30% std ded & interest; negative = loss
    const letOutIncomeNew = letOutVal > 0 ? letOutVal : 0;
    const carriedForwardHPLossNew = letOutVal < 0 ? Math.abs(letOutVal) : 0;

    // NEW REGIME (Sec 202)
    const stdDedNew = hasSalary ? Math.min(grossSalary, cfg.newRegime.stdDeduction) : 0;
    const salaryTaxableNew = hasSalary ? Math.max(0, grossSalary - stdDedNew - dedEmpNPSNew) : 0;
    const taxableOrdNew = Math.max(0, salaryTaxableNew + biz.bizProfit + letOutIncomeNew + otherIncomeTotal);
    const newRes = taxOnTotalIncome(taxableOrdNew, true, age, {
      fy, residentStatus, dividendPortion: dividendIncome, stcg196, ltcg198
    });

    // OLD REGIME (Sec 202(4) opt-out)
    const stdDedOld = hasSalary ? Math.min(grossSalary, cfg.oldRegime.stdDeduction) : 0;
    const hraRec = hasSalary ? Math.max(0, safeNum(input.hraReceived, 0)) : 0;
    const rentPaid = hasSalary ? Math.max(0, safeNum(input.rentPaid, 0)) : 0;
    const hraRate = input.isMetro !== false ? cfg.hra.metroRate : cfg.hra.nonMetroRate;
    const hraExempt = (hasSalary && hraRec > 0 && rentPaid > 0 && basicDA > 0)
      ? Math.max(0, Math.min(hraRec, rentPaid - cfg.hra.basicOffsetRate * basicDA, hraRate * basicDA))
      : 0;
    const dedProfTax = hasSalary ? Math.min(Math.max(0, safeNum(input.profTax, 0)), cfg.oldRegime.profTaxMax) : 0;

    const ded123 = Math.min(Math.max(0, safeNum(input.sec123, 0)), cfg.caps.sec123);
    const ded124_3 = Math.min(Math.max(0, safeNum(input.sec124_3, 0)), cfg.caps.sec124_3);

    const isSelfSenior = isResident && age !== 'u60';
    const capSelf126 = isSelfSenior ? cfg.caps.sec126SelfSenior : cfg.caps.sec126SelfNormal;
    const capPar126 = input.parentsSenior ? cfg.caps.sec126ParentsSenior : cfg.caps.sec126ParentsNormal;
    const rawSelf126 = Math.min(Math.max(0, safeNum(input.sec126Self, 0)), capSelf126);
    const rawPar126 = Math.min(Math.max(0, safeNum(input.sec126Parents, 0)), capPar126);
    const rawPrev = Math.min(Math.max(0, safeNum(input.preventiveCheckup, 0)), cfg.caps.preventiveCheckupSubLimit);
    const prevRoom = (capSelf126 - rawSelf126) + (capPar126 - rawPar126);
    const checkupAllowed = Math.min(rawPrev, prevRoom);
    const ded126 = rawSelf126 + rawPar126 + checkupAllowed;

    const dedSelfHL = Math.min(Math.max(0, safeNum(input.homeLoanSelf, 0)), cfg.caps.homeLoanSelf);
    const hpNetRawOld = -dedSelfHL + letOutVal;
    const hpNetOld = Math.max(-cfg.caps.hpLossSetOffOld, hpNetRawOld);
    const dedHPSetOff = hpNetOld < 0 ? Math.abs(hpNetOld) : 0;
    const carriedForwardHPLossOld = hpNetRawOld < -cfg.caps.hpLossSetOffOld ? Math.abs(hpNetRawOld) - cfg.caps.hpLossSetOffOld : 0;
    const hpPositiveOld = hpNetOld > 0 ? hpNetOld : 0;

    const dedEdu = Math.max(0, safeNum(input.eduLoan80E, 0));
    const dedDon = Math.max(0, safeNum(input.donations80G, 0));

    // Sec 153 (80TTA / 80TTB): resident individuals only
    let ded153 = 0;
    if (isResident) {
      if (age !== 'u60') {
        ded153 = Math.min(savingsInterest + fdInterest, cfg.caps.sec153SeniorDeposit);
      } else {
        ded153 = Math.min(savingsInterest, cfg.caps.sec153Savings);
      }
    }

    // Sec 127 (80DD) & Sec 154 (80U)
    const ded127 = input.depDisability === 'severe' ? cfg.caps.sec127Severe : input.depDisability === 'standard' ? cfg.caps.sec127Standard : 0;
    const ded154 = (isResident && input.selfDisability === 'severe') ? cfg.caps.sec154Severe : (isResident && input.selfDisability === 'standard') ? cfg.caps.sec154Standard : 0;

    const grossOldOrdinary = Math.max(0, (hasSalary ? Math.max(0, grossSalary - stdDedOld) : 0) + biz.bizProfit + hpPositiveOld + otherIncomeTotal);
    const totalOldDeductions = hraExempt + dedProfTax + dedEmpNPSOld + ded123 + ded124_3 + ded126 + dedHPSetOff + dedEdu + dedDon + ded153 + ded127 + ded154;
    const taxableOrdOld = Math.max(0, grossOldOrdinary - totalOldDeductions);

    const oldRes = taxOnTotalIncome(taxableOrdOld, false, age, {
      fy, residentStatus, dividendPortion: dividendIncome, stcg196, ltcg198
    });

    // Exact Break-Even Deduction Calculation via Binary Search (accounts for rebates, surcharge, relief & Sec 516 rounding)
    const oldTaxFn = (ded) => taxOnTotalIncome(Math.max(0, grossOldOrdinary - ded), false, age, {
      fy, residentStatus, dividendPortion: dividendIncome, stcg196, ltcg198
    }).total;

    const taxAtZeroDed = oldTaxFn(0);
    const taxAtMaxDed = oldTaxFn(grossOldOrdinary);
    let breakEvenDed = 0;
    let breakEvenPossible = true;
    let breakEvenStatus = 'needs_more'; // 'already_better' | 'tie' | 'needs_more' | 'new_zero' | 'impossible'

    if (newRes.total === 0 && oldRes.total === 0) {
      breakEvenStatus = 'tie';
      breakEvenDed = 0;
    } else if (newRes.total === oldRes.total) {
      breakEvenStatus = 'tie';
      breakEvenDed = Math.round(totalOldDeductions);
    } else if (oldRes.total < newRes.total) {
      breakEvenStatus = 'already_better';
      let lo = 0, hi = Math.min(totalOldDeductions, grossOldOrdinary);
      for (let i = 0; i < 42; i++) {
        const mid = (lo + hi) / 2;
        if (oldTaxFn(mid) <= newRes.total) hi = mid;
        else lo = mid;
      }
      breakEvenDed = Math.ceil(hi);
    } else if (taxAtMaxDed > newRes.total) {
      breakEvenPossible = false;
      breakEvenStatus = 'impossible';
      breakEvenDed = grossOldOrdinary;
    } else if (newRes.total === 0) {
      breakEvenStatus = 'new_zero';
      let lo = 0, hi = grossOldOrdinary;
      for (let i = 0; i < 42; i++) {
        const mid = (lo + hi) / 2;
        if (oldTaxFn(mid) === 0) hi = mid;
        else lo = mid;
      }
      breakEvenDed = Math.ceil(hi);
    } else if (taxAtZeroDed <= newRes.total) {
      breakEvenStatus = 'already_better';
      breakEvenDed = 0;
    } else {
      let lo = 0, hi = grossOldOrdinary;
      for (let i = 0; i < 42; i++) {
        const mid = (lo + hi) / 2;
        if (oldTaxFn(mid) <= newRes.total) hi = mid;
        else lo = mid;
      }
      breakEvenDed = Math.ceil(hi);
    }

    const totalGrossReceipts = grossSalary + biz.grossReceipts + Math.max(0, letOutVal) + otherIncomeTotal + stcg196 + ltcg198;
    const netEconomicIncome = grossSalary + biz.bizProfit + Math.max(0, letOutVal) + otherIncomeTotal + stcg196 + ltcg198;

    const winner = newRes.total === oldRes.total ? 'tie' : (newRes.total < oldRes.total ? 'new' : 'old');
    const bestTax = Math.min(newRes.total, oldRes.total);
    const diff = Math.abs(newRes.total - oldRes.total);
    const effectiveRate = netEconomicIncome > 0 ? (bestTax / netEconomicIncome) * 100 : 0;

    return {
      fy, residentStatus, age, hasSalary, hasBiz,
      grossSalary, grossSalaryBase, bonusIncome, basicDA,
      empEPF, empSuper, empNPS, empNPSNewRate, empNPSOldRate, empNPSNewMax, empNPSOldMax,
      dedEmpNPSNew, dedEmpNPSOld, perquisiteExcess,
      ...biz,
      savingsInterest, fdInterest, dividendIncome, otherOrdinaryIncome, otherIncomeTotal, stcg196, ltcg198,
      stdDedNew, stdDedOld, salaryTaxableNew,
      hraExempt, dedProfTax, ded123, ded124_3, ded126, capSelf126, capPar126, checkupAllowed, prevRoom,
      dedHPSetOff, carriedForwardHPLossNew, carriedForwardHPLossOld,
      dedEdu, dedDon, ded153, ded127, ded154,
      grossOldOrdinary, totalOldDeductions,
      breakEvenDed, breakEvenPossible, breakEvenStatus,
      newRes, oldRes, winner, bestTax, diff,
      totalGrossReceipts, netEconomicIncome, effectiveRate,
      validation: validateInputs(input)
    };
  }

  /**
   * Build Tax-Saving Opportunities separated into:
   *  - 'available': supported by inputs already present
   *  - 'conditional': requires eligibility / employer / landlord confirmation
   *  - 'explore': hypothetical scenario the user can investigate
   * Note: NEVER claims reallocated salary is free money; always discloses cash-flow & lock-in.
   */
  function buildOpportunities(input, baseCalc) {
    const ops = [];
    const baselineBest = baseCalc.bestTax;

    // 1. Employer NPS Contribution (Sec 124(2) / old 80CCD(2)) — CONDITIONAL (requires employer support)
    if (baseCalc.hasSalary && baseCalc.basicDA > 0) {
      const extraNPS = Math.max(0, baseCalc.empNPSNewMax - safeNum(input.employerNPS, 0));
      if (extraNPS >= 6000) {
        const simInput = { ...input, employerNPS: safeNum(input.employerNPS, 0) + extraNPS };
        const simCalc = computeFullTax(simInput);
        const delta = baselineBest - simCalc.bestTax; // positive = reduction
        if (delta >= 500) {
          const monthlyContrib = Math.round(extraNPS / 12);
          const monthlyTakeHomeImpact = Math.round((extraNPS - delta) / 12);
          ops.push({
            id: 'corp_nps',
            status: 'conditional',
            category: 'Employer NPS Benefits',
            title: 'Employer NPS Contribution (Sec 124(2) / old 80CCD(2))',
            summary: `If your employer supports Corporate NPS, reallocating ₹${extraNPS.toLocaleString('en-IN')}/yr of existing salary into Tier-I NPS could lower taxable income under both regimes.`,
            requiredAnnualContribution: extraNPS,
            requiredMonthlyContribution: monthlyContrib,
            cashFlowNote: `Take-home pay decreases by ~₹${monthlyTakeHomeImpact.toLocaleString('en-IN')}/mo because funds move into retirement lock-in (not free cash).`,
            eligibility: 'Subject to employer Corporate NPS enrolment & ₹7.5L combined EPF + NPS + superannuation cap.',
            lockIn: 'NPS Tier-I is locked until retirement/exit conditions; partial withdrawals restricted.',
            docs: ['Employer payroll restructuring letter', 'Active NPS Tier-I PRAN statement'],
            regimeNote: simCalc.winner === 'new' ? 'Available in New Regime' : simCalc.winner === 'old' ? 'Available in Old Regime' : 'Equal across regimes',
            taxChange: -delta, // negative means tax drops
            savings: delta,
            section: 'Sec 124(2) (old 80CCD(2))',
            actionable: true,
            includeInPotential: true,
            apply: (st) => ({ ...st, employerNPS: Math.min(baseCalc.empNPSNewMax, safeNum(st.employerNPS, 0) + extraNPS) })
          });
        }
      }
    }

    // 2. Presumptive Taxation Comparison — CONDITIONAL / AVAILABLE depending on profession
    if (baseCalc.hasBiz && baseCalc.grossReceipts > 0) {
      if (baseCalc.eligible44ADA && baseCalc.effectiveBizMode !== '44ada' && baseCalc.bizProfit44ADA < baseCalc.bizProfitActual) {
        const simInput = { ...input, bizMode: '44ada' };
        const simCalc = computeFullTax(simInput);
        const delta = baselineBest - simCalc.bestTax;
        if (delta >= 500) {
          ops.push({
            id: 'biz_44ada',
            status: baseCalc.profInfo.category === 'specified_profession' ? 'available' : 'conditional',
            category: 'Presumptive Taxation',
            title: 'Compare Sec 58(2) Sl. No. 3 (44ADA) — 50% Deemed Profit',
            summary: `If eligible as a specified profession under Sec 62(4), declaring 50% of receipts lowers taxable profit vs. your actual expenses.`,
            requiredAnnualContribution: 0,
            requiredMonthlyContribution: 0,
            cashFlowNote: 'No extra cash outlay required; simplifies bookkeeping. Depreciation is treated as already claimed.',
            eligibility: baseCalc.profInfo.category === 'specified_profession'
              ? `Matches ${baseCalc.profInfo.label} (verify receipt cap & ≤5% cash for ₹75L limit).`
              : `Eligibility depends on your profession (${baseCalc.profInfo.label}). Estimated savings if eligible.`,
            lockIn: 'Switching regimes with business income involves Rule 136 (legacy Form 10-IEA) one-way re-entry limits.',
            docs: ['Client invoices & bank statements', 'Digital receipt trail (if above ₹50L)'],
            regimeNote: 'Applies in Both Regimes',
            taxChange: -delta,
            savings: delta,
            section: 'Sec 58(2) Sl. No. 3 (old 44ADA)',
            actionable: true,
            includeInPotential: baseCalc.profInfo.category === 'specified_profession',
            apply: (st) => ({ ...st, bizMode: '44ada', confirmedSpecifiedProf: true })
          });
        }
      }

      if (baseCalc.effectiveBizMode === '44ada' && baseCalc.bizProfitActual < baseCalc.bizProfit44ADA) {
        const simInput = { ...input, bizMode: 'actual' };
        const simCalc = computeFullTax(simInput);
        const delta = baselineBest - simCalc.bestTax;
        if (delta >= 500) {
          ops.push({
            id: 'biz_actual',
            status: 'available',
            category: 'Business Expense Method',
            title: 'Switch to Actual Business Expenses',
            summary: `Your entered expenses exceed 50% of gross receipts. Declaring actual profit lowers estimated tax compared to presumptive 50%.`,
            requiredAnnualContribution: 0,
            requiredMonthlyContribution: 0,
            cashFlowNote: 'Reflects expenses already entered; requires maintaining complete books of accounts.',
            eligibility: 'Declaring profit below 50% with total income above basic exemption may trigger a tax audit.',
            lockIn: 'Check audit compliance before opting out of presumptive taxation.',
            docs: ['Full P&L books & balance sheet', 'Invoices & bank payment proofs for expenses'],
            regimeNote: 'Applies in Both Regimes',
            taxChange: -delta,
            savings: delta,
            section: 'Actual P&L (Sec 26–54 eq.)',
            actionable: true,
            includeInPotential: true,
            apply: (st) => ({ ...st, bizMode: 'actual' })
          });
        }
      }
    }

    // 3. Section 123 (80C) & 124(3) (80CCD(1B)) — EXPLORE (requires new investment outlay!)
    const room123 = Math.max(0, 150000 - safeNum(input.sec123, 0));
    const room124_3 = Math.max(0, 50000 - safeNum(input.sec124_3, 0));
    if (room123 > 0 || room124_3 > 0) {
      const simInput = { ...input, sec123: 150000, sec124_3: 50000 };
      const simCalc = computeFullTax(simInput);
      const delta = baselineBest - simCalc.bestTax;
      if (delta >= 500) {
        const outlay = room123 + room124_3;
        ops.push({
          id: 'old_core_headroom',
          status: 'explore',
          category: 'Old Regime Investments',
          title: 'Unused Sec 123 (80C) & Voluntary NPS Sec 124(3) Space',
          summary: `Investing up to ₹${outlay.toLocaleString('en-IN')} across eligible Sec 123 / NPS instruments could reduce estimated tax under the Old Regime.`,
          requiredAnnualContribution: outlay,
          requiredMonthlyContribution: Math.round(outlay / 12),
          cashFlowNote: `Requires ₹${outlay.toLocaleString('en-IN')} cash outflow (net out-of-pocket after tax reduction: ₹${(outlay - delta).toLocaleString('en-IN')}). Don't invest solely to save tax.`,
          eligibility: 'Old Regime only. Check lock-in periods (ELSS 3 yrs, PPF 15 yrs, NPS retirement).',
          lockIn: '3-year to retirement lock-in depending on instrument.',
          docs: ['Investment receipts dated on/before 31 March', 'NPS Tier-I contribution statement'],
          regimeNote: 'Old Regime Only',
          taxChange: -delta,
          savings: delta,
          section: 'Sec 123 & 124(3) (old 80C/1B)',
          actionable: true,
          includeInPotential: false, // requires discretionary spending; do not count as unconfirmed entitlement
          apply: (st) => ({ ...st, sec123: 150000, sec124_3: 50000 })
        });
      }
    }

    // 4. HRA Scenario — EXPLORE (only if salaried with HRA & low/zero rent entered)
    if (baseCalc.hasSalary && safeNum(input.hraReceived, 0) > 0 && safeNum(input.rentPaid, 0) === 0) {
      const sampleRent = Math.min(safeNum(input.hraReceived, 0) + Math.round(0.1 * baseCalc.basicDA), Math.round((input.isMetro !== false ? 0.5 : 0.4) * baseCalc.basicDA) + Math.round(0.1 * baseCalc.basicDA));
      if (sampleRent > 60000) {
        const simInput = { ...input, rentPaid: sampleRent };
        const simCalc = computeFullTax(simInput);
        const deltaBest = baselineBest - simCalc.bestTax;
        const deltaOld = baseCalc.oldRes.total - simCalc.oldRes.total;
        if (deltaBest >= 500 || deltaOld >= 5000) {
          ops.push({
            id: 'hra_scenario',
            status: 'explore',
            category: 'Housing / Rent',
            title: 'Hypothetical Rent / HRA Comparison (Old Regime)',
            summary: deltaBest > 0
              ? `If you actually pay rent (e.g., ₹${Math.round(sampleRent / 12).toLocaleString('en-IN')}/mo under a valid tenancy), Old Regime tax drops vs. your current best estimate.`
              : `Paying ₹${Math.round(sampleRent / 12).toLocaleString('en-IN')}/mo reduces Old Regime tax by ₹${deltaOld.toLocaleString('en-IN')}, though New Regime stays lower without other deductions.`,
            requiredAnnualContribution: sampleRent,
            requiredMonthlyContribution: Math.round(sampleRent / 12),
            cashFlowNote: 'Only relevant if you genuinely pay rent. Rent paid to parents is taxable income to them (after 30% standard deduction).',
            eligibility: 'Old Regime only. Requires real tenancy, bank transfers, rent receipts, and landlord PAN if rent > ₹1L/yr.',
            lockIn: 'Ongoing monthly rent obligation.',
            docs: ['Rent agreement', 'Bank/UPI transfer proofs & landlord PAN (>₹1L/yr)'],
            regimeNote: deltaBest > 0 ? 'Old Regime' : 'Old Regime (below break-even)',
            taxChange: -(deltaBest > 0 ? deltaBest : 0),
            savings: deltaBest > 0 ? deltaBest : 0,
            advisoryOldSavings: deltaOld,
            section: 'Rule 279 (old Sec 10(13A))',
            actionable: deltaBest >= 500,
            includeInPotential: false,
            apply: (st) => ({ ...st, rentPaid: sampleRent })
          });
        }
      }
    }

    // 5. Health / Preventive Checkup Buffer (Sec 126 / 80D) — EXPLORE
    if (baseCalc.prevRoom > 0 && safeNum(input.preventiveCheckup, 0) < 5000) {
      const addCheckup = Math.min(5000 - safeNum(input.preventiveCheckup, 0), baseCalc.prevRoom);
      const simInput = { ...input, preventiveCheckup: safeNum(input.preventiveCheckup, 0) + addCheckup };
      const simCalc = computeFullTax(simInput);
      const deltaBest = baselineBest - simCalc.bestTax;
      const deltaOld = baseCalc.oldRes.total - simCalc.oldRes.total;
      if (deltaOld >= 500) {
        ops.push({
          id: 'sec126_checkup',
          status: 'explore',
          category: 'Health & Preventive Care',
          title: 'Preventive Health Checkup Sub-Limit (Sec 126 / 80D)',
          summary: `Up to ₹${addCheckup.toLocaleString('en-IN')} of eligible preventive checkup spend fits inside your unused Sec 126 cap under the Old Regime.`,
          requiredAnnualContribution: addCheckup,
          requiredMonthlyContribution: 0,
          cashFlowNote: `Actual expense of ₹${addCheckup.toLocaleString('en-IN')} required; tax reduction only offsets a fraction of the cost.`,
          eligibility: 'Old Regime only. Only claim if you actually incur preventive health checkup expenses.',
          lockIn: 'None (annual health expense).',
          docs: ['Diagnostic / hospital receipt'],
          regimeNote: deltaBest > 0 ? 'Old Regime' : 'Old Regime Only',
          taxChange: -(deltaBest > 0 ? deltaBest : 0),
          savings: deltaBest > 0 ? deltaBest : 0,
          advisoryOldSavings: deltaOld,
          section: 'Sec 126 (old 80D)',
          actionable: deltaBest >= 500,
          includeInPotential: false,
          apply: (st) => ({ ...st, preventiveCheckup: Math.min(5000, safeNum(st.preventiveCheckup, 0) + addCheckup) })
        });
      }
    }

    return ops;
  }

  /**
   * Computes THREE explicitly separate states:
   *  - current: based ONLY on actual user inputs
   *  - selected: based ONLY on explicitly toggled simulation IDs (equals current if none selected!)
   *  - potential: compatible available/conditional-confirmed opportunities (excludes speculative 'explore')
   */
  function computeWithSimulations(state) {
    const current = computeFullTax(state);
    const opportunities = buildOpportunities(state, current);

    const validActionable = new Map(opportunities.filter(o => o.actionable).map(o => [o.id, o]));
    const activeSimIds = (Array.isArray(state.simulatedIds) ? state.simulatedIds : []).filter(id => validActionable.has(id));

    let selectedInput = JSON.parse(JSON.stringify(state));
    for (const id of activeSimIds) {
      const op = validActionable.get(id);
      if (op && op.apply) selectedInput = op.apply(selectedInput);
    }
    const selected = activeSimIds.length > 0 ? computeFullTax(selectedInput) : current;
    // Signed delta: positive = tax saved, negative = tax INCREASED (never clamped to 0!)
    const selectedTaxDelta = current.bestTax - selected.bestTax;

    // Potential scenario: ONLY opportunities flagged includeInPotential (e.g., eligible employer NPS / verified 44ADA / actual P&L)
    let potentialInput = JSON.parse(JSON.stringify(state));
    const potentialOps = opportunities.filter(o => o.actionable && o.includeInPotential);
    for (const op of potentialOps) {
      if (op.apply) potentialInput = op.apply(potentialInput);
    }
    const potential = potentialOps.length > 0 ? computeFullTax(potentialInput) : current;
    const potentialAdditionalSavings = Math.max(0, current.bestTax - potential.bestTax);

    // Explore-only hypothetical savings (shown separately, NOT lumped into default potential!)
    let exploreInput = JSON.parse(JSON.stringify(state));
    const exploreOps = opportunities.filter(o => o.actionable && !o.includeInPotential);
    for (const op of exploreOps) {
      if (op.apply) exploreInput = op.apply(exploreInput);
    }
    const exploreCalc = exploreOps.length > 0 ? computeFullTax(exploreInput) : current;

    return {
      current,
      selected,
      selectedInput,
      selectedTaxDelta,
      activeSimIds,
      potential,
      potentialOps,
      potentialAdditionalSavings,
      exploreCalc,
      exploreOps,
      opportunities
    };
  }

  // Dynamic planning dates tied to selected FY & Indian local calendar (no hardcoded 2027 constants!)
  function getUpcomingTaxDates(fy) {
    const cfg = getConfig(fy);
    const now = new Date();
    const fmt = (dt) => dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const fyStart = new Date(cfg.startYear, 3, 1); // 1 April
    const fyEnd = new Date(cfg.endYear, 2, 31); // 31 March

    const addDays = (base, d) => new Date(base.getTime() + d * 86400000);
    const nextMonth5th = new Date(now.getFullYear(), now.getMonth() + (now.getDate() >= 5 ? 1 : 0), 5);
    const nextCheck = addDays(now, 7);

    // Advance tax statutory dates for the selected FY
    const statutory = [
      { label: 'Advance Tax Q1 (15% cumulative)', date: new Date(cfg.startYear, 5, 15) },
      { label: 'Advance Tax Q2 (45% cumulative)', date: new Date(cfg.startYear, 8, 15) },
      { label: 'Advance Tax Q3 (75% cumulative)', date: new Date(cfg.startYear, 11, 15) },
      { label: 'Advance Tax Q4 (100% cumulative)', date: new Date(cfg.endYear, 2, 15) },
      { label: 'End of Financial Year (investments/receipts)', date: fyEnd }
    ];
    const nextStatutory = statutory.find(s => s.date >= now) || statutory[statutory.length - 1];

    return {
      today: fmt(now),
      fyRange: `${fmt(fyStart)} – ${fmt(fyEnd)}`,
      personalReminderSoon: fmt(nextCheck),
      personalMonthlyDate: fmt(nextMonth5th),
      nextStatutoryLabel: nextStatutory.label,
      nextStatutoryDate: fmt(nextStatutory.date),
      isWithinFY: now >= fyStart && now <= fyEnd
    };
  }

  return {
    TAX_CONFIG,
    PROFESSIONS,
    getProfessionInfo,
    getConfig,
    getNewSlabs,
    getOldSlabs,
    roundNearest10,
    computeSlabTax,
    taxOnTotalIncome,
    computeFullTax,
    validateInputs,
    buildOpportunities,
    computeWithSimulations,
    getUpcomingTaxDates
  };
});
