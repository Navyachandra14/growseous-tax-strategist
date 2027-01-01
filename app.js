/* ============================================================================
 * GROWSEOUS TAX STRATEGIST — BETA 2.0 APPLICATION CONTROLLER
 * Local-first · Zero external calls · Strict Current / Selected / Potential
 * ============================================================================ */
(function () {
  'use strict';

  const E = window.GrowseousTaxEngine;
  const STORAGE_KEY_V2 = 'growseous_tax_strategist_v2';
  const STORAGE_KEY_V1 = 'growseous_woop_tax_fy2627_v1';
  const THEME_KEY = 'growseous_theme_v2';
  const OPT_IN_KEY = 'growseous_save_optin_v2';

  const FULL_DISCLAIMER =
    'Growseous Tax Strategist is a free beta calculator designed for educational, informational and personal tax-planning purposes. ' +
    'It provides illustrative estimates based on the information entered and the tax provisions modelled within the application. ' +
    'The calculations, comparisons and suggestions do not constitute professional tax, financial, investment or legal advice. ' +
    'Actual tax liability and eligibility for deductions, exemptions and other benefits may vary depending on individual circumstances, ' +
    'applicable laws, amendments and supporting documentation. Users should independently verify the applicability of any provision ' +
    'before making financial decisions or filing their income-tax returns. As this application is currently in beta, calculation errors, ' +
    'omissions or outdated information may occur. No specific tax savings or outcomes are guaranteed.';

  const SAMPLES = {
    entry6: {
      name: '₹6L Entry-Level Employee',
      data: {
        profile: 'salaried', age: 'u60', residentStatus: 'resident',
        grossSalary: 600000, bonusIncome: 0, basicDA: 240000, employerType: 'private',
        employerEPF: 21600, employerSuperannuation: 0, employerNPS: 0, profTax: 2400,
        hraReceived: 120000, rentPaid: 0, isMetro: true, homeLoanSelf: 0, homeLoanLetOut: 0,
        sec123: 50000, sec124_3: 0, sec126Self: 0, sec126Parents: 0, parentsSenior: false, preventiveCheckup: 0,
        eduLoan80E: 0, donations80G: 0, savingsInterest: 4000, fdInterest: 0, dividendIncome: 0, otherOrdinaryIncome: 0,
        stcg196: 0, ltcg198: 0, depDisability: 'none', selfDisability: 'none',
        grossReceipts: 0, profession: 'software', confirmedSpecifiedProf: true, bizMode: 'actual', bizCashPct: 0,
        exp: { software: 0, internet: 0, homeOffice: 0, laptop: 0, travel: 0, subcontractors: 0, books: 0 }
      }
    },
    sal12: {
      name: '₹12L Salaried Professional',
      data: {
        profile: 'salaried', age: 'u60', residentStatus: 'resident',
        grossSalary: 1200000, bonusIncome: 0, basicDA: 480000, employerType: 'private',
        employerEPF: 57600, employerSuperannuation: 0, employerNPS: 0, profTax: 2400,
        hraReceived: 240000, rentPaid: 180000, isMetro: true, homeLoanSelf: 0, homeLoanLetOut: 0,
        sec123: 100000, sec124_3: 0, sec126Self: 15000, sec126Parents: 0, parentsSenior: false, preventiveCheckup: 0,
        eduLoan80E: 0, donations80G: 0, savingsInterest: 8000, fdInterest: 0, dividendIncome: 0, otherOrdinaryIncome: 0,
        stcg196: 0, ltcg198: 0, depDisability: 'none', selfDisability: 'none',
        grossReceipts: 0, profession: 'software', confirmedSpecifiedProf: true, bizMode: 'actual', bizCashPct: 0,
        exp: { software: 0, internet: 0, homeOffice: 0, laptop: 0, travel: 0, subcontractors: 0, books: 0 }
      }
    },
    sal18: {
      name: '₹18L Salaried Professional',
      data: {
        profile: 'salaried', age: 'u60', residentStatus: 'resident',
        grossSalary: 1800000, bonusIncome: 0, basicDA: 720000, employerType: 'private',
        employerEPF: 86400, employerSuperannuation: 0, employerNPS: 0, profTax: 2400,
        hraReceived: 360000, rentPaid: 0, isMetro: true, homeLoanSelf: 0, homeLoanLetOut: 0,
        sec123: 110000, sec124_3: 0, sec126Self: 18000, sec126Parents: 0, parentsSenior: true, preventiveCheckup: 0,
        eduLoan80E: 0, donations80G: 0, savingsInterest: 0, fdInterest: 0, dividendIncome: 0, otherOrdinaryIncome: 0,
        stcg196: 0, ltcg198: 0, depDisability: 'none', selfDisability: 'none',
        grossReceipts: 0, profession: 'software', confirmedSpecifiedProf: true, bizMode: 'actual', bizCashPct: 0,
        exp: { software: 0, internet: 0, homeOffice: 0, laptop: 0, travel: 0, subcontractors: 0, books: 0 }
      }
    },
    home24: {
      name: '₹24L Salaried With Home Loan',
      data: {
        profile: 'salaried', age: 'u60', residentStatus: 'resident',
        grossSalary: 2400000, bonusIncome: 0, basicDA: 960000, employerType: 'private',
        employerEPF: 115200, employerSuperannuation: 0, employerNPS: 0, profTax: 2500,
        hraReceived: 0, rentPaid: 0, isMetro: true, homeLoanSelf: 200000, homeLoanLetOut: 0,
        sec123: 150000, sec124_3: 50000, sec126Self: 25000, sec126Parents: 45000, parentsSenior: true, preventiveCheckup: 0,
        eduLoan80E: 0, donations80G: 0, savingsInterest: 10000, fdInterest: 0, dividendIncome: 0, otherOrdinaryIncome: 0,
        stcg196: 0, ltcg198: 0, depDisability: 'none', selfDisability: 'none',
        grossReceipts: 0, profession: 'software', confirmedSpecifiedProf: true, bizMode: 'actual', bizCashPct: 0,
        exp: { software: 0, internet: 0, homeOffice: 0, laptop: 0, travel: 0, subcontractors: 0, books: 0 }
      }
    },
    sal36: {
      name: '₹36L Senior Professional With Rent',
      data: {
        profile: 'salaried', age: 'u60', residentStatus: 'resident',
        grossSalary: 3600000, bonusIncome: 0, basicDA: 1440000, employerType: 'private',
        employerEPF: 172800, employerSuperannuation: 0, employerNPS: 0, profTax: 2500,
        hraReceived: 720000, rentPaid: 540000, isMetro: true, homeLoanSelf: 0, homeLoanLetOut: 0,
        sec123: 150000, sec124_3: 25000, sec126Self: 25000, sec126Parents: 30000, parentsSenior: true, preventiveCheckup: 0,
        eduLoan80E: 0, donations80G: 0, savingsInterest: 0, fdInterest: 0, dividendIncome: 0, otherOrdinaryIncome: 0,
        stcg196: 0, ltcg198: 0, depDisability: 'none', selfDisability: 'none',
        grossReceipts: 0, profession: 'software', confirmedSpecifiedProf: true, bizMode: 'actual', bizCashPct: 0,
        exp: { software: 0, internet: 0, homeOffice: 0, laptop: 0, travel: 0, subcontractors: 0, books: 0 }
      }
    },
    free42: {
      name: '₹42L Independent Professional',
      data: {
        profile: 'business', age: 'u60', residentStatus: 'resident',
        grossSalary: 0, bonusIncome: 0, basicDA: 0, employerType: 'private',
        employerEPF: 0, employerSuperannuation: 0, employerNPS: 0, profTax: 0,
        hraReceived: 0, rentPaid: 0, isMetro: true, homeLoanSelf: 0, homeLoanLetOut: 0,
        sec123: 120000, sec124_3: 0, sec126Self: 22000, sec126Parents: 0, parentsSenior: true, preventiveCheckup: 0,
        eduLoan80E: 0, donations80G: 0, savingsInterest: 0, fdInterest: 0, dividendIncome: 0, otherOrdinaryIncome: 0,
        stcg196: 0, ltcg198: 0, depDisability: 'none', selfDisability: 'none',
        grossReceipts: 4200000, profession: 'software', confirmedSpecifiedProf: true, bizMode: 'actual', bizCashPct: 0,
        exp: { software: 140000, internet: 42000, homeOffice: 240000, laptop: 60000, travel: 95000, subcontractors: 380000, books: 45000 }
      }
    },
    hybrid65: {
      name: '₹65L Salary Plus Side Income',
      data: {
        profile: 'both', age: 'u60', residentStatus: 'resident',
        grossSalary: 5200000, bonusIncome: 0, basicDA: 2080000, employerType: 'private',
        employerEPF: 249600, employerSuperannuation: 0, employerNPS: 0, profTax: 2500,
        hraReceived: 840000, rentPaid: 660000, isMetro: true, homeLoanSelf: 180000, homeLoanLetOut: 0,
        sec123: 150000, sec124_3: 0, sec126Self: 25000, sec126Parents: 40000, parentsSenior: true, preventiveCheckup: 0,
        eduLoan80E: 0, donations80G: 20000, savingsInterest: 0, fdInterest: 0, dividendIncome: 0, otherOrdinaryIncome: 0,
        stcg196: 0, ltcg198: 0, depDisability: 'none', selfDisability: 'none',
        grossReceipts: 1300000, profession: 'tech_consultant', confirmedSpecifiedProf: true, bizMode: '44ada', bizCashPct: 0,
        exp: { software: 85000, internet: 30000, homeOffice: 120000, laptop: 40000, travel: 60000, subcontractors: 150000, books: 35000 }
      }
    },
    seniorFD: {
      name: 'Senior Citizen With Interest Income',
      data: {
        profile: 'salaried', age: '60to79', residentStatus: 'resident',
        grossSalary: 480000, bonusIncome: 0, basicDA: 480000, employerType: 'private',
        employerEPF: 0, employerSuperannuation: 0, employerNPS: 0, profTax: 0,
        hraReceived: 0, rentPaid: 0, isMetro: true, homeLoanSelf: 0, homeLoanLetOut: 0,
        sec123: 50000, sec124_3: 0, sec126Self: 42000, sec126Parents: 0, parentsSenior: false, preventiveCheckup: 0,
        eduLoan80E: 0, donations80G: 0, savingsInterest: 24000, fdInterest: 540000, dividendIncome: 0, otherOrdinaryIncome: 0,
        stcg196: 0, ltcg198: 0, depDisability: 'none', selfDisability: 'none',
        grossReceipts: 0, profession: 'not_sure', confirmedSpecifiedProf: false, bizMode: 'actual', bizCashPct: 0,
        exp: { software: 0, internet: 0, homeOffice: 0, laptop: 0, travel: 0, subcontractors: 0, books: 0 }
      }
    }
  };

  const DEFAULT_USER_STATE = {
    schemaVersion: 2,
    fy: '2026-27',
    mode: 'quick',
    profile: 'salaried',
    age: 'u60',
    residentStatus: 'resident',
    grossSalary: 1200000,
    bonusIncome: 0,
    basicDA: 480000,
    basicDACustom: false,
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
    profession: 'not_sure',
    confirmedSpecifiedProf: false,
    bizMode: 'actual',
    bizCashPct: 0,
    exp: { software: 0, internet: 0, homeOffice: 0, laptop: 0, travel: 0, subcontractors: 0, books: 0 },
    simulatedIds: [],
    woop: { wish: '', outcome: '', obstacles: [], customRules: ['', '', ''] },
    checkedDocs: {}
  };

  // Strict isolated states
  let storageAvailable = true;
  let saveOptIn = false;
  let personalState = clone(DEFAULT_USER_STATE);
  let activeSampleKey = null; // null => personal mode
  let state = personalState;
  let opFilter = 'all';
  let lastResult = null;
  let resetArmedTimer = null;
  let liveAnnounceTimer = null;
  let whatIf = { salaryDelta: 0, sideIncome: 0, npsAdd: 0, rentAdd: 0, hlAdd: 0, sec123Add: 0 };

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function inr(n) {
    const val = Math.round(Number.isFinite(Number(n)) ? Number(n) : 0);
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  }
  function parseMoney(raw, allowNeg = false) {
    const cleaned = String(raw ?? '').replace(/[₹,\s]/g, '');
    if (cleaned === '' || cleaned === '-') return 0;
    const n = Number(cleaned);
    if (!Number.isFinite(n)) return 0;
    return allowNeg ? Math.trunc(n) : Math.max(0, Math.trunc(n));
  }
  function fmtPlainIndian(n) {
    const val = Math.trunc(Number.isFinite(Number(n)) ? Number(n) : 0);
    return val.toLocaleString('en-IN');
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ============================================================================
   * STORAGE: HONEST OPT-IN + SAFE V1 MIGRATION + ERROR REPORTING
   * ============================================================================ */
  function probeStorage() {
    try {
      const k = '__growseous_probe__';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      return true;
    } catch (e) {
      return false;
    }
  }

  function setStorageChip(mode, text) {
    const chip = document.getElementById('storageStatusChip');
    if (!chip) return;
    chip.className = 'status-chip hide-sm' + (mode === 'saved' ? ' saved' : mode === 'warn' ? ' warn' : '');
    chip.textContent = text;
  }

  function normalizeState(raw) {
    const base = clone(DEFAULT_USER_STATE);
    if (!raw || typeof raw !== 'object') return base;
    const merged = { ...base, ...raw };
    merged.exp = { ...base.exp, ...(raw.exp && typeof raw.exp === 'object' ? raw.exp : {}) };
    merged.basicDACustom = Boolean(raw.basicDACustom);
    merged.woop = {
      wish: typeof raw.woop?.wish === 'string' ? raw.woop.wish : '',
      outcome: typeof raw.woop?.outcome === 'string' ? raw.woop.outcome : '',
      obstacles: Array.isArray(raw.woop?.obstacles) ? raw.woop.obstacles : [],
      customRules: Array.isArray(raw.woop?.customRules)
        ? [0, 1, 2].map(i => typeof raw.woop.customRules[i] === 'string' ? raw.woop.customRules[i] : '')
        : ['', '', '']
    };
    merged.checkedDocs = raw.checkedDocs && typeof raw.checkedDocs === 'object' ? raw.checkedDocs : {};
    merged.simulatedIds = Array.isArray(raw.simulatedIds) ? raw.simulatedIds : [];
    merged.schemaVersion = 2;
    return merged;
  }

  function loadInitialState() {
    storageAvailable = probeStorage();
    if (!storageAvailable) {
      saveOptIn = false;
      setStorageChip('warn', 'Session only');
      return;
    }
    // Check existing v2 opt-in or existing v2/v1 saved data
    try {
      const optFlag = localStorage.getItem(OPT_IN_KEY);
      const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
      const rawV1 = localStorage.getItem(STORAGE_KEY_V1);

      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        personalState = normalizeState(parsed);
        saveOptIn = optFlag !== 'false';
      } else if (rawV1) {
        // Safe migration from v1 — preserve user's previous inputs without overwriting
        const v1 = JSON.parse(rawV1);
        personalState = normalizeState({
          ...v1,
          confirmedSpecifiedProf: v1.profile !== 'salaried' && v1.bizMode === '44ada',
          profession: v1.profile !== 'salaried' ? 'software' : 'not_sure',
          bizCashPct: v1.bizDigital === false ? 10 : 0,
          checkedDocs: v1.checkedProofs || {}
        });
        saveOptIn = true;
        savePersonalState();
      } else {
        // Brand-new visitor: explicit opt-in default false!
        saveOptIn = optFlag === 'true';
      }
      state = personalState;
      setStorageChip(saveOptIn && rawV2 ? 'saved' : 'session', saveOptIn ? 'Saved locally' : 'Session only');
    } catch (e) {
      setStorageChip('warn', 'Session only');
      personalState = clone(DEFAULT_USER_STATE);
      state = personalState;
    }
  }

  function savePersonalState() {
    // NEVER save sample profile into personal localStorage!
    if (activeSampleKey !== null) return;
    if (!storageAvailable || !saveOptIn) {
      setStorageChip(storageAvailable ? 'session' : 'warn', 'Session only');
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(personalState));
      localStorage.setItem(OPT_IN_KEY, 'true');
      setStorageChip('saved', 'Saved locally');
    } catch (e) {
      storageAvailable = false;
      setStorageChip('warn', 'Session only');
    }
  }

  function onStateChanged(silentForScreenReader = false) {
    savePersonalState();
    renderAll(silentForScreenReader);
  }

  /* ============================================================================
   * SYNC INPUTS & UI CONTROLS
   * ============================================================================ */
  function populateProfessions() {
    const sel = document.getElementById('professionSelect');
    sel.innerHTML = E.PROFESSIONS.map(p => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join('');
  }

  function updateSliderFill(el) {
    if (!el) return;
    const min = Number(el.min) || 0, max = Number(el.max) || 100, val = Number(el.value) || 0;
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    el.style.setProperty('--fill', `${Math.max(0, Math.min(100, pct))}%`);
  }

  function syncFormFromState() {
    document.getElementById('fySelect').value = state.fy || '2026-27';
    document.getElementById('optInSaveCheck').checked = saveOptIn;

    // Mode toggle
    const isDet = state.mode === 'detailed';
    document.getElementById('btnModeQuick').setAttribute('aria-pressed', String(!isDet));
    document.getElementById('btnModeDetailed').setAttribute('aria-pressed', String(isDet));
    document.getElementById('quickDeductionsWrap').classList.toggle('hidden', isDet);
    document.getElementById('detailedSectionsWrap').classList.toggle('hidden', !isDet);
    document.getElementById('modeDesc').textContent = isDet
      ? 'Detailed Mode: all entered sections are included in the live estimate.'
      : 'Quick Mode: enter essentials for an instant FY 2026–27 estimate.';

    // Profile / age / resident / emp / metro
    document.querySelectorAll('[data-profile]').forEach(b => b.setAttribute('aria-pressed', b.dataset.profile === state.profile));
    document.querySelectorAll('[data-age]').forEach(b => b.setAttribute('aria-pressed', b.dataset.age === state.age));
    document.querySelectorAll('[data-resident]').forEach(b => b.setAttribute('aria-pressed', b.dataset.resident === state.residentStatus));
    document.querySelectorAll('[data-emptype]').forEach(b => b.setAttribute('aria-pressed', b.dataset.emptype === state.employerType));
    document.querySelectorAll('[data-metro]').forEach(b => b.setAttribute('aria-pressed', String(state.isMetro !== false) === b.dataset.metro));

    const hasSal = state.profile !== 'business';
    const hasBiz = state.profile !== 'salaried';
    document.getElementById('coreSalaryWrap').classList.toggle('hidden', !hasSal);
    document.getElementById('accSalary').classList.toggle('hidden', !hasSal);
    document.getElementById('hraDetailWrap').classList.toggle('hidden', !hasSal);
    document.getElementById('coreBizWrap').classList.toggle('hidden', !hasBiz);
    document.getElementById('accBusiness').classList.toggle('hidden', !hasBiz);

    // Sample banner
    const sBanner = document.getElementById('sampleBanner');
    if (activeSampleKey && SAMPLES[activeSampleKey]) {
      sBanner.classList.remove('hidden');
      document.getElementById('sampleBannerName').textContent = SAMPLES[activeSampleKey].name;
    } else {
      sBanner.classList.add('hidden');
    }
    document.querySelectorAll('[data-sample]').forEach(c => c.setAttribute('aria-pressed', c.dataset.sample === activeSampleKey));

    // Sync sliders & money inputs (skip focused field so typing is never interrupted!)
    const gSalR = document.getElementById('grossSalaryRange');
    gSalR.value = Math.min(Number(gSalR.max), Math.max(0, state.grossSalary));
    updateSliderFill(gSalR);
    const gRecR = document.getElementById('grossReceiptsRange');
    gRecR.value = Math.min(Number(gRecR.max), Math.max(0, state.grossReceipts));
    updateSliderFill(gRecR);

    document.querySelectorAll('.money-input').forEach(inp => {
      if (document.activeElement === inp) return;
      const k = inp.dataset.key;
      inp.value = fmtPlainIndian(state[k] || 0);
    });
    document.querySelectorAll('.money-input-signed').forEach(inp => {
      if (document.activeElement === inp) return;
      inp.value = fmtPlainIndian(state[inp.dataset.key] || 0);
    });
    document.querySelectorAll('.exp-input').forEach(inp => {
      if (document.activeElement === inp) return;
      inp.value = fmtPlainIndian(state.exp[inp.dataset.exp] || 0);
    });

    document.getElementById('bizCashPct').value = state.bizCashPct ?? 0;
    document.getElementById('professionSelect').value = state.profession || 'not_sure';
    document.getElementById('bizModeSelect').value = state.bizMode || 'actual';
    document.getElementById('confirmSpecCheck').checked = !!state.confirmedSpecifiedProf;
    document.getElementById('parentsSeniorCheck').checked = !!state.parentsSenior;
    document.getElementById('depDisSelect').value = state.depDisability || 'none';
    document.getElementById('selfDisSelect').value = state.selfDisability || 'none';

    const pInfo = E.getProfessionInfo(state.profession || 'not_sure');
    document.getElementById('professionNote').textContent = pInfo.note;
    document.getElementById('confirmSpecWrap').classList.toggle('hidden', !(hasBiz && state.bizMode === '44ada' && (pInfo.category === 'conditional' || pInfo.category === 'uncertain')));

    // WOOP textareas & obstacles
    const wishEl = document.getElementById('woopWish');
    if (document.activeElement !== wishEl) wishEl.value = state.woop.wish || '';
    const outEl = document.getElementById('woopOutcome');
    if (document.activeElement !== outEl) outEl.value = state.woop.outcome || '';
    document.querySelectorAll('#obstacleGrid input').forEach(cb => {
      cb.checked = (state.woop.obstacles || []).includes(cb.value);
    });
  }

  /* ============================================================================
   * MAIN RENDER PIPELINE
   * ============================================================================ */
  function renderAll(deferLive = false) {
    const res = E.computeWithSimulations(state);
    lastResult = res;
    const { current: cur, selected: sel, potential: pot, selectedTaxDelta, activeSimIds, potentialAdditionalSavings, opportunities } = res;

    // Helper hints
    document.getElementById('grossSalaryHint').textContent = `${inr(Math.round(cur.grossSalary / 12))}/mo`;
    document.getElementById('grossReceiptsHint').textContent = `${inr(Math.round(cur.grossReceipts / 12))}/mo`;
    document.getElementById('empNPSLimitText').textContent = `Max: ${inr(cur.empNPSNewMax)} (New ${Math.round(cur.empNPSNewRate * 100)}%) · ${inr(cur.empNPSOldMax)} (Old ${Math.round(cur.empNPSOldRate * 100)}%)`;
    document.getElementById('bizProfitReadout').textContent = inr(cur.bizProfit);
    document.getElementById('bizTotalExpReadout').textContent = `Total expenses: ${inr(cur.totalBizExp)}${cur.bizLoss > 0 ? ` (Loss: ${inr(cur.bizLoss)})` : ''}`;
    document.getElementById('hraExemptReadout').textContent = inr(cur.hraExempt);
    document.getElementById('self126Hint').textContent = `Max ${inr(cur.capSelf126)}`;
    document.getElementById('par126Hint').textContent = `Max ${inr(cur.capPar126)}`;

    // Forced presumptive fallback notice
    const bf = document.getElementById('bizForcedNote');
    if (cur.forcedActualReason) {
      bf.classList.remove('hidden');
      bf.textContent = `Presumptive mode disabled: ${cur.forcedActualReason} Calculated using Actual Expenses instead.`;
    } else {
      bf.classList.add('hidden');
    }

    // Transparent notice in Quick Mode if Detailed Mode fields are non-zero
    const qdn = document.getElementById('quickDetailNotice');
    if (qdn && state.mode === 'quick') {
      const extras = [];
      if (state.basicDACustom) extras.push('Custom Basic+DA');
      if (state.hraReceived > 0 || state.rentPaid > 0) extras.push('HRA/Rent');
      if (state.employerNPS > 0 || state.sec124_3 > 0) extras.push('NPS');
      if (state.homeLoanSelf > 0 || state.homeLoanLetOut !== 0) extras.push('Home Loan');
      if (state.sec126Parents > 0 || state.preventiveCheckup > 0) extras.push('Parents Sec 126');
      if (state.bonusIncome > 0 || state.profTax > 0) extras.push('Bonus/Prof Tax');
      if (cur.totalBizExp > 0) extras.push('Business Expenses');
      if (cur.otherIncomeTotal > 0 || cur.stcg196 > 0 || cur.ltcg198 > 0) extras.push('Other Income/Gains');
      if (state.eduLoan80E > 0 || state.donations80G > 0 || state.depDisability !== 'none' || state.selfDisability !== 'none') extras.push('Other Deductions');
      if (extras.length > 0) {
        qdn.classList.remove('hidden');
        qdn.innerHTML = `<span><strong>Included from Detailed Mode:</strong> ${esc(extras.join(', '))}. Switch to Detailed Mode to review or edit them.</span>`;
      } else {
        qdn.classList.add('hidden');
      }
    } else if (qdn) {
      qdn.classList.add('hidden');
    }

    // Inline validation messages
    const vWrap = document.getElementById('validationWrap');
    const msgs = [
      ...cur.validation.errors.map(e => `<div class="note err" role="alert">${esc(e.message)}</div>`),
      ...cur.validation.warnings.map(w => `<div class="note warn" role="note">${esc(w.message)}</div>`)
    ];
    vWrap.innerHTML = msgs.join('');

    // Primary 4 KPI Metrics (debounced aria-live when dragging slider)
    const lowerLabel = cur.winner === 'tie' ? 'Equal' : (cur.winner === 'new' ? 'New Regime' : 'Old Regime');
    const setKPIs = () => {
      document.getElementById('kpiEstTax').textContent = inr(cur.bestTax);
      document.getElementById('kpiMonthlyTax').textContent = `${inr(Math.round(cur.bestTax / 12))} / month eq.`;
      document.getElementById('kpiLowerRegime').textContent = lowerLabel;
      document.getElementById('kpiEffRate').textContent = `${cur.effectiveRate.toFixed(1)}% effective rate`;
      document.getElementById('kpiRegimeDiff').textContent = cur.winner === 'tie' ? '₹0' : inr(cur.diff);
      document.getElementById('kpiPotentialSave').textContent = inr(potentialAdditionalSavings);
      document.getElementById('kpiPotentialSub').textContent = res.potentialOps.length > 0
        ? `${res.potentialOps.length} eligible/conditional option(s)`
        : 'None flagged automatically';
      document.getElementById('mbTax').textContent = inr(cur.bestTax);
      document.getElementById('mbRegime').textContent = cur.winner === 'tie' ? 'Both regimes equal' : `Lower: ${lowerLabel}`;
    };
    if (deferLive) {
      clearTimeout(liveAnnounceTimer);
      setKPIs();
    } else {
      setKPIs();
    }

    // Regime Comparison Cards
    const newWin = cur.winner === 'new';
    const oldWin = cur.winner === 'old';
    document.getElementById('cardNew').classList.toggle('winner', newWin);
    document.getElementById('cardOld').classList.toggle('winner', oldWin);
    document.getElementById('badgeNew').textContent = cur.winner === 'tie' ? 'Equal' : (newWin ? 'Lower Tax' : 'Default');
    document.getElementById('badgeOld').textContent = cur.winner === 'tie' ? 'Equal' : (oldWin ? 'Lower Tax' : 'Optional');

    const grossDisp = cur.grossSalary + cur.bizProfit + Math.max(0, state.homeLoanLetOut || 0) + cur.otherIncomeTotal + cur.stcg196 + cur.ltcg198;
    const newEff = grossDisp > 0 ? ((cur.newRes.total / grossDisp) * 100).toFixed(1) : '0.0';
    const oldEff = grossDisp > 0 ? ((cur.oldRes.total / grossDisp) * 100).toFixed(1) : '0.0';

    document.getElementById('newTotal').textContent = inr(cur.newRes.total);
    document.getElementById('newMonthly').textContent = `${inr(Math.round(cur.newRes.total / 12))}/mo · Sec 202`;
    document.getElementById('newGross').textContent = inr(grossDisp);
    document.getElementById('newDed').textContent = inr(cur.stdDedNew + cur.dedEmpNPSNew);
    document.getElementById('newTI').textContent = inr(cur.newRes.totalIncomeIncludingSpecial);
    document.getElementById('newSlab').textContent = inr(cur.newRes.slabTax + cur.newRes.specialTaxTotal);
    document.getElementById('newRebate').textContent = cur.newRes.rebate > 0 ? `-${inr(cur.newRes.rebate)}` : '₹0';
    document.getElementById('newSur').textContent = inr(cur.newRes.surcharge);
    document.getElementById('newCess').textContent = inr(cur.newRes.cess);
    document.getElementById('newEff').textContent = `${newEff}%`;

    document.getElementById('oldTotal').textContent = inr(cur.oldRes.total);
    document.getElementById('oldMonthly').textContent = `${inr(Math.round(cur.oldRes.total / 12))}/mo · Opt-Out`;
    document.getElementById('oldGross').textContent = inr(grossDisp);
    document.getElementById('oldDed').textContent = inr(cur.stdDedOld + cur.totalOldDeductions);
    document.getElementById('oldTI').textContent = inr(cur.oldRes.totalIncomeIncludingSpecial);
    document.getElementById('oldSlab').textContent = inr(cur.oldRes.slabTax + cur.oldRes.specialTaxTotal);
    document.getElementById('oldRebate').textContent = cur.oldRes.rebate > 0 ? `-${inr(cur.oldRes.rebate)}` : '₹0';
    document.getElementById('oldSur').textContent = inr(cur.oldRes.surcharge);
    document.getElementById('oldCess').textContent = inr(cur.oldRes.cess);
    document.getElementById('oldEff').textContent = `${oldEff}%`;

    // "Why this result?" plain-English dynamic explanation
    const whyEl = document.getElementById('whyResultText');
    if (cur.winner === 'tie') {
      whyEl.textContent = 'Both regimes give the same estimated tax based on your current inputs.';
    } else if (cur.winner === 'new') {
      whyEl.textContent = `Based on your current inputs, the New Regime (Sec 202) produces an estimated tax that is ${inr(cur.diff)} lower than the Old Regime because your eligible Old Regime deductions (${inr(cur.totalOldDeductions)}) are below the ${inr(cur.breakEvenDed)} break-even point. Remember: deductions like Sec 123 (80C) and HRA apply only in the Old Regime.`;
    } else {
      whyEl.textContent = `Based on your current inputs, the Old Regime produces an estimated tax that is ${inr(cur.diff)} lower than the New Regime because your eligible Old Regime deductions (${inr(cur.totalOldDeductions)}) exceed the ${inr(cur.breakEvenDed)} break-even threshold.` + (cur.hasBiz ? ' Note: With business/professional income, opting out of the New Regime carries Rule 136 one-way re-entry limits.' : '');
    }

    // Break-Even Analysis
    renderBreakEven(cur);

    // Charts & Slab Breakdown
    renderChartsAndSlabs(cur, sel);

    // Step 2: Explore Tax Savings
    renderOpportunities(res);

    // What-If Sandbox
    renderWhatIf(cur);

    // Step 3: Optional WOOP Action Plan
    renderWOOP(res);

    // Step 4: My Tax Planning Report
    renderReport(res);
  }

  function renderBreakEven(cur) {
    const badge = document.getElementById('beBadge');
    const fill = document.getElementById('beFill');
    const prog = document.getElementById('beProg');
    const desc = document.getElementById('beDesc');
    document.getElementById('beCurrLbl').textContent = `Current: ${inr(cur.totalOldDeductions)}`;
    document.getElementById('beTargetLbl').textContent = cur.breakEvenPossible ? `Break-even: ${inr(cur.breakEvenDed)}` : 'No practical break-even';

    if (cur.breakEvenStatus === 'tie') {
      badge.textContent = 'Regimes equal';
      badge.className = 'be-gap';
      fill.className = 'bar-fill';
      fill.style.width = '100%';
      prog.setAttribute('aria-valuenow', '100');
      desc.textContent = 'Both regimes give the same estimated tax. Extra Old Regime deductions beyond this point could tilt Old lower.';
    } else if (cur.breakEvenStatus === 'already_better') {
      const cushion = Math.max(0, cur.totalOldDeductions - cur.breakEvenDed);
      badge.textContent = `Ahead by ${inr(cushion)}`;
      badge.className = 'be-gap';
      fill.className = 'bar-fill';
      fill.style.width = '100%';
      prog.setAttribute('aria-valuenow', '100');
      desc.textContent = `Old Regime is already lower. You have ${inr(cushion)} of deduction cushion above break-even (${inr(cur.breakEvenDed)}).`;
    } else if (cur.breakEvenStatus === 'new_zero') {
      badge.textContent = 'New tax is ₹0';
      badge.className = 'be-gap';
      fill.className = 'bar-fill';
      fill.style.width = '100%';
      prog.setAttribute('aria-valuenow', '100');
      desc.textContent = 'Your estimated New Regime tax is already ₹0 (via Sec 156 rebate or nil slab). Additional deductions are not needed to lower tax.';
    } else if (!cur.breakEvenPossible) {
      badge.textContent = 'Not reachable';
      badge.className = 'be-gap warn';
      fill.className = 'bar-fill amber';
      fill.style.width = '0%';
      prog.setAttribute('aria-valuenow', '0');
      desc.textContent = 'Deductions alone cannot beat the New Regime on this income profile.';
    } else {
      const gap = Math.max(0, cur.breakEvenDed - cur.totalOldDeductions);
      const pct = cur.breakEvenDed > 0 ? Math.min(100, Math.round((cur.totalOldDeductions / cur.breakEvenDed) * 100)) : 0;
      badge.textContent = `Need +${inr(gap)}`;
      badge.className = 'be-gap warn';
      fill.className = 'bar-fill amber';
      fill.style.width = `${pct}%`;
      prog.setAttribute('aria-valuenow', String(pct));
      desc.textContent = `You would need ${inr(gap)} more in eligible Old Regime deductions for Old Regime to match New Regime. Spending money solely to chase a tax deduction rarely improves net cash flow.`;
    }
  }

  function renderChartsAndSlabs(cur, sel) {
    const maxTax = Math.max(cur.newRes.total, cur.oldRes.total, sel.bestTax, 1);
    document.getElementById('cNewVal').textContent = inr(cur.newRes.total);
    document.getElementById('cOldVal').textContent = inr(cur.oldRes.total);
    document.getElementById('cSelVal').textContent = inr(sel.bestTax);
    document.getElementById('cNewBar').style.width = `${(cur.newRes.total / maxTax) * 100}%`;
    document.getElementById('cOldBar').style.width = `${(cur.oldRes.total / maxTax) * 100}%`;
    document.getElementById('cSelBar').style.width = `${(sel.bestTax / maxTax) * 100}%`;

    const isOld = cur.winner === 'old';
    const r = isOld ? cur.oldRes : cur.newRes;
    const ded = isOld ? cur.stdDedOld + cur.totalOldDeductions : cur.stdDedNew + cur.dedEmpNPSNew;
    const maxInc = Math.max(cur.netEconomicIncome, r.totalIncomeIncludingSpecial, ded, 1);
    document.getElementById('incomeChartWrap').innerHTML = `
      <div class="chart-row"><div class="chart-meta"><span>Net Economic Income</span><strong>${inr(cur.netEconomicIncome)}</strong></div><div class="bar-track"><div class="bar-fill indigo" style="width:${(cur.netEconomicIncome / maxInc) * 100}%"></div></div></div>
      <div class="chart-row"><div class="chart-meta"><span>Eligible Deductions (${isOld ? 'Old' : 'New'})</span><strong>${inr(ded)}</strong></div><div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, (ded / maxInc) * 100)}%"></div></div></div>
      <div class="chart-row"><div class="chart-meta"><span>Taxable Income</span><strong>${inr(r.totalIncomeIncludingSpecial)}</strong></div><div class="bar-track"><div class="bar-fill navy" style="width:${(r.totalIncomeIncludingSpecial / maxInc) * 100}%"></div></div></div>
    `;

    const makeTbl = (label, resObj) => `
      <div style="font-size:11.5px;font-weight:750;color:var(--indigo);margin:8px 0 4px;">${esc(label)}</div>
      <table class="slab-table">
        <thead><tr><th>Slab</th><th>Rate</th><th>Income</th><th>Tax</th></tr></thead>
        <tbody>
          ${resObj.slabRows.map(s => `<tr><td>${esc(s.label)}</td><td>${Math.round(s.rate * 100)}%</td><td>${inr(s.taxable)}</td><td>${inr(s.tax)}</td></tr>`).join('')}
          ${resObj.specialTaxTotal > 0 ? `<tr><td colspan="3">Special-Rate Equity Gains (Sec 196/198)</td><td>${inr(resObj.specialTaxTotal)}</td></tr>` : ''}
          ${resObj.rebate > 0 ? `<tr><td colspan="3">${esc(resObj.reliefLabel)}</td><td>-${inr(resObj.rebate)}</td></tr>` : ''}
          ${resObj.surcharge > 0 ? `<tr><td colspan="3">Surcharge (${Math.round(resObj.surchargeRate * 100)}%${resObj.surchargeRelief > 0 ? ' w/ relief' : ''})</td><td>${inr(resObj.surcharge)}</td></tr>` : ''}
          <tr><td colspan="3">Health &amp; Education Cess (4%)</td><td>${inr(resObj.cess)}</td></tr>
          <tr><td colspan="3">Final Tax (Sec 516 rounded to ₹10)</td><td>${inr(resObj.total)}</td></tr>
        </tbody>
      </table>`;
    document.getElementById('slabTablesWrap').innerHTML =
      makeTbl('New Regime (Sec 202)', cur.newRes) + makeTbl('Old Regime', cur.oldRes);
  }

  function renderOpportunities(res) {
    const { current: cur, selected: sel, selectedTaxDelta, activeSimIds, potential: pot, potentialAdditionalSavings, opportunities } = res;

    document.getElementById('trioCurrent').textContent = inr(cur.bestTax);
    document.getElementById('trioSelected').textContent = inr(sel.bestTax);
    const selCard = document.getElementById('trioSelCard');
    selCard.classList.toggle('increase', selectedTaxDelta < 0);
    selCard.classList.toggle('selected', selectedTaxDelta >= 0 && activeSimIds.length > 0);
    document.getElementById('trioSelSub').textContent = activeSimIds.length === 0
      ? 'No simulations selected (₹0 change)'
      : selectedTaxDelta > 0
        ? `${activeSimIds.length} selected · ${inr(selectedTaxDelta)} estimated reduction`
        : selectedTaxDelta < 0
          ? `${activeSimIds.length} selected · +${inr(Math.abs(selectedTaxDelta))} tax INCREASE`
          : `${activeSimIds.length} selected · ₹0 net change`;

    document.getElementById('trioPotential').textContent = inr(pot.bestTax);
    document.getElementById('trioPotSub').textContent = potentialAdditionalSavings > 0
      ? `Up to ${inr(potentialAdditionalSavings)} potential (excludes Explore)`
      : 'No unconfirmed eligible reductions';

    document.querySelectorAll('[data-opfilter]').forEach(c => c.setAttribute('aria-pressed', c.dataset.opfilter === opFilter));
    const filtered = opFilter === 'all' ? opportunities : opportunities.filter(o => o.status === opFilter);
    const grid = document.getElementById('opportunitiesGrid');

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="op-card" style="grid-column:1/-1;"><p class="op-desc">No opportunities match this filter for your current inputs. Try switching to <strong>Detailed Mode</strong> or another filter tab.</p></div>`;
      return;
    }

    grid.innerHTML = filtered.map(op => {
      const isSim = activeSimIds.includes(op.id);
      const badgeText = op.status === 'available' ? 'Available' : op.status === 'conditional' ? 'Conditional' : 'Explore';
      const saveText = op.savings > 0 ? `-${inr(op.savings)}` : op.advisoryOldSavings > 0 ? `${inr(op.advisoryOldSavings)} (Old only)` : '₹0 net';
      return `
        <article class="op-card ${isSim ? 'sim' : ''}">
          <div class="op-top">
            <div>
              <span class="op-badge ${op.status}">${badgeText}</span>
              <h3 class="op-title">${esc(op.title)}</h3>
            </div>
            <div class="op-save ${op.savings > 0 ? '' : 'zero'}">${esc(saveText)}<div style="font-size:10px;font-weight:600;color:var(--text-subtle);">Est. tax change</div></div>
          </div>
          <p class="op-desc">${esc(op.summary)}</p>
          <div class="op-meta-grid">
            <div><span>Required Contribution / Spend</span><strong>${op.requiredAnnualContribution > 0 ? inr(op.requiredAnnualContribution) + '/yr' : '₹0 extra outlay'}</strong></div>
            <div><span>Monthly Equivalent</span><strong>${op.requiredMonthlyContribution > 0 ? inr(op.requiredMonthlyContribution) + '/mo' : '—'}</strong></div>
          </div>
          <details style="font-size:12px;color:var(--text-muted);">
            <summary style="cursor:pointer;font-weight:650;color:var(--indigo);padding:4px 0;">See calculation, eligibility &amp; cash-flow impact</summary>
            <div style="padding-top:6px;line-height:1.5;">
              <div><strong>Cash flow:</strong> ${esc(op.cashFlowNote)}</div>
              <div><strong>Eligibility:</strong> ${esc(op.eligibility)}</div>
              <div><strong>Lock-in:</strong> ${esc(op.lockIn)}</div>
              <div><strong>Relevant docs:</strong> ${esc((op.docs || []).join(' · '))}</div>
            </div>
          </details>
          <div class="op-foot">
            <span style="font-size:11.5px;color:var(--text-subtle);font-weight:600;">${esc(op.section)}</span>
            ${op.actionable
              ? `<button type="button" class="btn btn-sm ${isSim ? 'btn-emerald' : 'btn-secondary'}" data-sim="${esc(op.id)}" aria-pressed="${isSim}">${isSim ? 'Undo' : 'Simulate'}</button>`
              : `<span style="font-size:11.5px;color:var(--text-subtle);">Advisory comparison</span>`
            }
          </div>
        </article>`;
    }).join('');
  }

  function renderWhatIf(cur) {
    const temp = clone(state);
    temp.grossSalary = Math.max(0, (temp.grossSalary || 0) + whatIf.salaryDelta);
    if (whatIf.sideIncome > 0) {
      temp.profile = temp.profile === 'salaried' ? 'both' : temp.profile;
      temp.grossReceipts = Math.max(0, (temp.grossReceipts || 0) + whatIf.sideIncome);
    }
    temp.employerNPS = Math.max(0, (temp.employerNPS || 0) + whatIf.npsAdd);
    temp.rentPaid = Math.max(0, (temp.rentPaid || 0) + whatIf.rentAdd);
    temp.homeLoanSelf = Math.max(0, (temp.homeLoanSelf || 0) + whatIf.hlAdd);
    temp.sec123 = Math.max(0, (temp.sec123 || 0) + whatIf.sec123Add);
    const w = E.computeFullTax(temp);
    const delta = w.bestTax - cur.bestTax; // positive = more tax, negative = less tax

    document.getElementById('wiTaxOut').textContent = inr(w.bestTax);
    document.getElementById('wiRegimeOut').textContent = w.winner === 'tie' ? 'Both regimes equal' : `Lower: ${w.winner === 'new' ? 'New' : 'Old'} Regime`;
    const dCard = document.getElementById('wiDeltaCard');
    dCard.classList.toggle('increase', delta > 0);
    dCard.classList.toggle('selected', delta < 0);
    document.getElementById('wiDeltaOut').textContent = delta === 0 ? '₹0' : (delta > 0 ? `+${inr(delta)}` : `-${inr(Math.abs(delta))}`);
    document.getElementById('wiEffOut').textContent = `${cur.effectiveRate.toFixed(1)}% → ${w.effectiveRate.toFixed(1)}%`;
    const ti = w.winner === 'old' ? w.oldRes.totalIncomeIncludingSpecial : w.newRes.totalIncomeIncludingSpecial;
    document.getElementById('wiTIOut').textContent = inr(ti);
    document.getElementById('wiMonthlyOut').textContent = `${delta >= 0 ? '+' : '-'}${inr(Math.round(Math.abs(delta) / 12))}/mo tax`;
  }

  function buildActionRules(res) {
    const dates = E.getUpcomingTaxDates(state.fy);
    const obs = new Set(state.woop.obstacles || []);
    const selectedOps = res.opportunities.filter(o => res.activeSimIds.includes(o.id));
    const custom = Array.isArray(state.woop.customRules) ? state.woop.customRules : [];
    const rules = [];

    if (selectedOps.length > 0) {
      const first = selectedOps[0];
      const impactText = first.savings > 0
        ? `estimated tax reduction: ${inr(first.savings)}`
        : 'check eligibility & impact';
      rules.push({
        kind: 'Personal Reminder',
        date: dates.personalMonthlyDate,
        text: custom[0] || `If my monthly review arrives on ${dates.personalMonthlyDate}, then I will review eligibility and steps for "${first.title}" (${impactText}).`
      });
    } else {
      rules.push({
        kind: 'Personal Reminder',
        date: dates.personalReminderSoon,
        text: custom[0] || `If I have 15 minutes on ${dates.personalReminderSoon}, then I will reconcile my current inputs against my payslips or receipts for ${state.fy}.`
      });
    }

    rules.push({
      kind: 'Personal Reminder',
      date: dates.personalReminderSoon,
      text: custom[1] || (obs.has('docs') || obs.has('organising')
        ? `If I receive a new rent, insurance, or investment receipt, then I will save it into one FY ${state.fy} folder the same day.`
        : `If I switch regimes or test a new option, then I will export a JSON backup and verify supporting records before filing.`)
    });

    rules.push({
      kind: 'Statutory Date',
      date: dates.nextStatutoryDate,
      text: custom[2] || `${dates.nextStatutoryLabel}: If my estimated tax liability after TDS exceeds ₹10,000, then I will check whether Advance Tax applies before ${dates.nextStatutoryDate}.`
    });
    return rules;
  }

  function renderWOOP(res) {
    const rules = buildActionRules(res);
    const wrap = document.getElementById('woopRulesWrap');
    if (document.activeElement && wrap.contains(document.activeElement)) return;
    wrap.innerHTML = rules.map((r, idx) => `
      <div class="rule-card">
        <span class="rule-kind ${r.kind === 'Statutory Date' ? 'statutory' : ''}">${esc(r.kind)} · ${esc(r.date)}</span>
        <textarea class="rule-edit" data-rule-idx="${idx}" aria-label="Edit action rule ${idx + 1}">${esc(r.text)}</textarea>
      </div>
    `).join('');
  }

  function buildDocsList(res) {
    const docs = [];
    if (res.current.hasSalary) docs.push('Form 130 (legacy Form 16) and AIS / Form 168 reconciliation');
    if (res.current.hasBiz) docs.push('Client invoices, bank statements, and expense bills (if using actual P&L)');
    if (state.rentPaid > 0 || res.activeSimIds.includes('hra_scenario')) docs.push('Signed rent agreement, bank/UPI transfer trail, receipts, and landlord PAN (>₹1L/yr)');
    if (state.employerNPS > 0 || res.activeSimIds.includes('corp_nps')) docs.push('Employer NPS annexure / payroll letter and active PRAN Tier-I statement');
    if (state.sec123 > 0 || res.activeSimIds.includes('old_core_headroom')) docs.push('Sec 123 (80C) investment / contribution receipts dated within the FY');
    if (state.sec126Self > 0 || state.sec126Parents > 0 || state.preventiveCheckup > 0) docs.push('Sec 126 (80D) health policy receipts / diagnostic invoices');
    if (state.homeLoanSelf > 0 || state.homeLoanLetOut !== 0) docs.push('Lender home loan interest & principal certificate');
    if (state.eduLoan80E > 0) docs.push('Education loan interest certificate (Sec 129 / 80E)');
    if (state.donations80G > 0) docs.push('Eligible donation receipts (Sec 133 / 80G)');
    if (docs.length === 0) docs.push('AIS / Form 168 & bank interest certificates');
    return docs;
  }

  function renderReport(res) {
    const { current: cur, selected: sel, selectedTaxDelta, activeSimIds, potentialAdditionalSavings, opportunities } = res;
    const dates = E.getUpcomingTaxDates(state.fy);
    const profNames = { salaried: 'Salaried', business: 'Freelance / Business', both: 'Salary + Side Income' };

    document.getElementById('repFY').textContent = E.getConfig(state.fy).label;
    document.getElementById('repDate').textContent = dates.today;
    document.getElementById('repProfile').textContent = `${profNames[state.profile]}${activeSampleKey ? ' (Sample)' : ''}`;
    document.getElementById('repMode').textContent = state.mode === 'detailed' ? 'Detailed Mode' : 'Quick Mode';

    document.getElementById('repCurrTax').textContent = inr(cur.bestTax);
    document.getElementById('repCurrRegime').textContent = cur.winner === 'tie' ? 'Equal regimes' : `${cur.winner === 'new' ? 'New' : 'Old'} Regime lower`;
    document.getElementById('repSelTax').textContent = inr(sel.bestTax);
    document.getElementById('repSelDelta').textContent = activeSimIds.length === 0
      ? 'No simulations selected'
      : selectedTaxDelta >= 0 ? `-${inr(selectedTaxDelta)} change` : `+${inr(Math.abs(selectedTaxDelta))} increase`;
    document.getElementById('repPotSave').textContent = inr(potentialAdditionalSavings);
    document.getElementById('repEffRate').textContent = `${cur.effectiveRate.toFixed(1)}%`;

    const grossDisp = cur.grossSalary + cur.bizProfit + Math.max(0, state.homeLoanLetOut || 0) + cur.otherIncomeTotal + cur.stcg196 + cur.ltcg198;
    document.getElementById('repCompareBody').innerHTML = [
      ['Gross / Combined Income', inr(grossDisp), inr(grossDisp)],
      ['Deductions & Exemptions', inr(cur.stdDedNew + cur.dedEmpNPSNew), inr(cur.stdDedOld + cur.totalOldDeductions)],
      ['Taxable Income (incl. Special Rate)', inr(cur.newRes.totalIncomeIncludingSpecial), inr(cur.oldRes.totalIncomeIncludingSpecial)],
      ['Slab + Special-Rate Tax', inr(cur.newRes.slabTax + cur.newRes.specialTaxTotal), inr(cur.oldRes.slabTax + cur.oldRes.specialTaxTotal)],
      ['Rebate / Marginal Relief', cur.newRes.rebate > 0 ? '-' + inr(cur.newRes.rebate) : '₹0', cur.oldRes.rebate > 0 ? '-' + inr(cur.oldRes.rebate) : '₹0'],
      ['Surcharge', inr(cur.newRes.surcharge), inr(cur.oldRes.surcharge)],
      ['Health & Education Cess (4%)', inr(cur.newRes.cess), inr(cur.oldRes.cess)],
      ['Estimated Total Tax (rounded ₹10)', `<strong>${inr(cur.newRes.total)}</strong>`, `<strong>${inr(cur.oldRes.total)}</strong>`]
    ].map(r => `<tr><td>${r[0]}</td><td class="tabular">${r[1]}</td><td class="tabular">${r[2]}</td></tr>`).join('');

    // Selected simulations — STRICTLY NO fallback to potential!
    const selOps = opportunities.filter(o => activeSimIds.includes(o.id));
    document.getElementById('repSelectedBody').innerHTML = selOps.length === 0
      ? `<tr><td colspan="3" style="color:var(--text-muted);">No simulations selected. Selected scenario equals Current Estimate (${inr(cur.bestTax)}).</td></tr>`
      : selOps.map(o => `<tr><td><strong>${esc(o.title)}</strong></td><td>${esc(o.section)}</td><td class="tabular">${o.savings > 0 ? '-' + inr(o.savings) : '₹0'}</td></tr>`).join('');

    // Unselected potential opportunities shown separately
    const unsel = opportunities.filter(o => !activeSimIds.includes(o.id));
    document.getElementById('repUnselectedWrap').innerHTML = unsel.length === 0
      ? 'No unselected opportunities for the current profile.'
      : `<ul style="margin:0;padding-left:18px;line-height:1.6;">${unsel.map(o => `<li><strong>[${esc(o.status.toUpperCase())}]</strong> ${esc(o.title)} — ${o.savings > 0 ? `estimated ${inr(o.savings)} reduction if eligible` : 'reference only'}</li>`).join('')}</ul>`;

    const docs = buildDocsList(res);
    document.getElementById('repDocsWrap').innerHTML = `<strong>Reference Documentation:</strong> ${docs.map(d => esc(d)).join(' · ')}`;
    const rules = buildActionRules(res);
    document.getElementById('repWoopWrap').innerHTML =
      (state.woop.wish || state.woop.outcome ? `<strong>Wish:</strong> ${esc(state.woop.wish || '—')} &nbsp;·&nbsp; <strong>Outcome:</strong> ${esc(state.woop.outcome || '—')}<br>` : '') +
      rules.map((r, i) => `<div><strong>${i + 1}. [${esc(r.kind)} · ${esc(r.date)}]</strong> ${esc(r.text)}</div>`).join('');

    const screenStamp = document.getElementById('repDisclaimerScreen');
    if (screenStamp) {
      screenStamp.textContent = `Illustrative estimate generated locally on ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} • Not professional tax advice. See the full disclaimer in the footer below.`;
    }
    document.getElementById('repDisclaimer').textContent = FULL_DISCLAIMER;
    document.getElementById('footerDisclaimer').textContent = FULL_DISCLAIMER;
  }

  /* ============================================================================
   * EXPORTERS (Summary Text, CSV, JSON Backup, Validated Import, HR Email)
   * ============================================================================ */
  function buildSummaryText() {
    const res = lastResult || E.computeWithSimulations(state);
    const { current: cur, selected: sel, selectedTaxDelta, activeSimIds, potentialAdditionalSavings } = res;
    return [
      `GROWSEOUS TAX STRATEGIST (BETA) — ${E.getConfig(state.fy).label}`,
      'My Tax Planning Report (Estimates Only)',
      '--------------------------------------------------',
      `Current Estimate: ${inr(cur.bestTax)} (${cur.winner === 'tie' ? 'Both regimes equal' : (cur.winner === 'new' ? 'New Regime lower' : 'Old Regime lower')})`,
      `New Regime (Sec 202): ${inr(cur.newRes.total)}`,
      `Old Regime: ${inr(cur.oldRes.total)}`,
      `Break-Even Deductions (Old): ${inr(cur.breakEvenDed)}`,
      `Selected Scenario (${activeSimIds.length} active): ${inr(sel.bestTax)} (Delta: ${selectedTaxDelta >= 0 ? '-' + inr(selectedTaxDelta) : '+' + inr(Math.abs(selectedTaxDelta))})`,
      `Potential Addl. Savings (separate): ${inr(potentialAdditionalSavings)}`,
      '',
      'Educational estimates only. Verify before filing.'
    ].join('\n');
  }

  function downloadFile(name, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function copyText(txt, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast(msg)).catch(() => toast('Select and copy manually'));
    } else {
      toast('Select and copy manually');
    }
  }

  function buildHREmailText() {
    const cur = (lastResult && lastResult.current) || E.computeFullTax(state);
    const extraNPS = Math.max(0, cur.empNPSNewMax - (state.employerNPS || 0));
    const mo = Math.round(extraNPS / 12);
    return [
      `Subject: Request for Employer NPS Contribution under Sec 124(2) (${state.fy})`,
      '',
      'Hi Payroll / HR Team,',
      '',
      `I would like to enquire about enrolling in or adjusting Employer/Corporate NPS Tier-I contribution within my compensation structure for FY ${state.fy} under Section 124(2) of the Income-tax Act, 2025 (legacy Section 80CCD(2)).`,
      '',
      `• Target annual Employer NPS contribution: ${inr(cur.empNPSNewMax)} (${extraNPS > 0 ? '+' + inr(extraNPS) + ' / ~' + inr(mo) + ' per month incremental' : 'currently within limit'})`,
      `• Existing Employer EPF + Superannuation: ${inr((state.employerEPF || 0) + (state.employerSuperannuation || 0))}/yr (combined cap ₹7,50,000)`,
      '',
      'Please let me know whether this option is supported and share the required process/dates.',
      '',
      'Regards,',
      '[Your Name]',
      '[Employee ID]'
    ].join('\n');
  }

  /* ============================================================================
   * EVENTS
   * ============================================================================ */
  function updateThemeIcon() {
    const btn = document.getElementById('btnTheme');
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  function initTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') {
        document.documentElement.setAttribute('data-theme', saved);
      } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
      }
    } catch (e) {}
    updateThemeIcon();
  }

  function initEvents() {
    // Theme toggle
    document.getElementById('btnTheme').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', cur);
      updateThemeIcon();
      try { localStorage.setItem(THEME_KEY, cur); } catch (e) {}
    });

    // Editable WOOP rules
    document.getElementById('woopRulesWrap').addEventListener('input', (e) => {
      const idx = e.target.dataset?.ruleIdx;
      if (idx === undefined) return;
      if (!Array.isArray(state.woop.customRules)) state.woop.customRules = ['', '', ''];
      state.woop.customRules[Number(idx)] = e.target.value;
      savePersonalState();
      if (lastResult) renderReport(lastResult);
    });

    // Beta banner dismiss
    document.getElementById('btnDismissBeta').addEventListener('click', () => {
      document.getElementById('betaBanner').classList.add('hidden');
    });

    // Mode switch
    document.querySelectorAll('[data-mode]').forEach(btn => btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      syncFormFromState();
      onStateChanged();
    }));

    // Segmented profile/age/resident/emp/metro
    document.querySelectorAll('[data-profile]').forEach(btn => btn.addEventListener('click', () => {
      state.profile = btn.dataset.profile;
      if (state.profile === 'business' && state.grossReceipts === 0) state.grossReceipts = 2400000;
      if (state.profile !== 'business' && state.grossSalary === 0) { state.grossSalary = 1200000; state.basicDA = 480000; }
      syncFormFromState(); onStateChanged();
    }));
    document.querySelectorAll('[data-age]').forEach(btn => btn.addEventListener('click', () => {
      state.age = btn.dataset.age; syncFormFromState(); onStateChanged();
    }));
    document.querySelectorAll('[data-resident]').forEach(btn => btn.addEventListener('click', () => {
      state.residentStatus = btn.dataset.resident; syncFormFromState(); onStateChanged();
    }));
    document.querySelectorAll('[data-emptype]').forEach(btn => btn.addEventListener('click', () => {
      state.employerType = btn.dataset.emptype; syncFormFromState(); onStateChanged();
    }));
    document.querySelectorAll('[data-metro]').forEach(btn => btn.addEventListener('click', () => {
      state.isMetro = btn.dataset.metro === 'true'; syncFormFromState(); onStateChanged();
    }));

    // Quick Basic % buttons
    const setBasicPct = (pct) => {
      state.basicDA = Math.round(((state.grossSalary || 0) + (state.bonusIncome || 0)) * pct);
      state.basicDACustom = true;
      syncFormFromState(); onStateChanged();
    };
    document.getElementById('btnBasic40').addEventListener('click', () => setBasicPct(0.4));
    document.getElementById('btnBasic50').addEventListener('click', () => setBasicPct(0.5));

    // Sliders
    document.getElementById('grossSalaryRange').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      state.grossSalary = v;
      if (state.mode === 'quick' && !state.basicDACustom) state.basicDA = Math.round((v + (state.bonusIncome || 0)) * 0.4);
      updateSliderFill(e.target);
      document.getElementById('grossSalaryNum').value = fmtPlainIndian(v);
      onStateChanged(true);
    });
    document.getElementById('grossReceiptsRange').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      state.grossReceipts = v;
      updateSliderFill(e.target);
      document.getElementById('grossReceiptsNum').value = fmtPlainIndian(v);
      onStateChanged(true);
    });

    // Money inputs (never interrupt typing; format on blur!)
    document.querySelectorAll('.money-input, .money-input-signed').forEach(inp => {
      const allowNeg = inp.classList.contains('money-input-signed');
      inp.addEventListener('input', () => {
        const k = inp.dataset.key;
        const val = parseMoney(inp.value, allowNeg);
        state[k] = val;
        if (k === 'basicDA') state.basicDACustom = true;
        if (k === 'grossSalary' && state.mode === 'quick' && !state.basicDACustom) {
          state.basicDA = Math.round((val + (state.bonusIncome || 0)) * 0.4);
        }
        if (k === 'grossSalary') {
          const r = document.getElementById('grossSalaryRange');
          r.value = Math.min(Number(r.max), Math.max(0, val)); updateSliderFill(r);
        }
        if (k === 'grossReceipts') {
          const r = document.getElementById('grossReceiptsRange');
          r.value = Math.min(Number(r.max), Math.max(0, val)); updateSliderFill(r);
        }
        // Keep duplicate Quick/Detailed fields synced
        document.querySelectorAll(`[data-key="${k}"]`).forEach(other => {
          if (other !== inp) other.value = fmtPlainIndian(val);
        });
        onStateChanged();
      });
      inp.addEventListener('blur', () => {
        inp.value = fmtPlainIndian(state[inp.dataset.key] || 0);
      });
    });

    document.querySelectorAll('.exp-input').forEach(inp => {
      inp.addEventListener('input', () => {
        state.exp[inp.dataset.exp] = parseMoney(inp.value, false);
        onStateChanged();
      });
      inp.addEventListener('blur', () => {
        inp.value = fmtPlainIndian(state.exp[inp.dataset.exp] || 0);
      });
    });

    document.getElementById('bizCashPct').addEventListener('input', (e) => {
      state.bizCashPct = Math.max(0, Math.min(100, Number(e.target.value) || 0));
      onStateChanged();
    });
    document.getElementById('professionSelect').addEventListener('change', (e) => {
      state.profession = e.target.value;
      state.confirmedSpecifiedProf = E.getProfessionInfo(state.profession).category === 'specified_profession';
      syncFormFromState(); onStateChanged();
    });
    document.getElementById('bizModeSelect').addEventListener('change', (e) => {
      state.bizMode = e.target.value; syncFormFromState(); onStateChanged();
    });
    document.getElementById('confirmSpecCheck').addEventListener('change', (e) => {
      state.confirmedSpecifiedProf = e.target.checked; onStateChanged();
    });
    document.getElementById('parentsSeniorCheck').addEventListener('change', (e) => {
      state.parentsSenior = e.target.checked; onStateChanged();
    });
    document.getElementById('depDisSelect').addEventListener('change', (e) => {
      state.depDisability = e.target.value; onStateChanged();
    });
    document.getElementById('selfDisSelect').addEventListener('change', (e) => {
      state.selfDisability = e.target.value; onStateChanged();
    });

    // Sample Profile Isolation (NEVER overwrites personalState!)
    const loadSample = (key) => {
      if (!SAMPLES[key]) return;
      activeSampleKey = key;
      state = {
        ...clone(DEFAULT_USER_STATE),
        ...clone(SAMPLES[key].data),
        mode: personalState.mode,
        simulatedIds: []
      };
      syncFormFromState();
      renderAll();
      toast(`Exploring sample: ${SAMPLES[key].name}`);
    };
    document.querySelectorAll('[data-sample]').forEach(btn => btn.addEventListener('click', () => loadSample(btn.dataset.sample)));
    document.getElementById('btnTrySample').addEventListener('click', () => {
      loadSample('sal36');
      document.getElementById('sec-calculator').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('btnChangeSample').addEventListener('click', () => {
      document.getElementById('samplePickerBar').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    document.getElementById('btnRestorePersonal').addEventListener('click', () => {
      activeSampleKey = null;
      state = personalState;
      syncFormFromState();
      renderAll();
      toast('Returned to your personal profile');
    });

    // Opportunities filter & simulate
    document.querySelectorAll('[data-opfilter]').forEach(ch => ch.addEventListener('click', () => {
      opFilter = ch.dataset.opfilter;
      renderOpportunities(lastResult);
    }));
    document.getElementById('opportunitiesGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sim]');
      if (!btn) return;
      const id = btn.dataset.sim;
      if (state.simulatedIds.includes(id)) state.simulatedIds = state.simulatedIds.filter(x => x !== id);
      else state.simulatedIds = [...state.simulatedIds, id];
      onStateChanged();
    });
    document.getElementById('btnSimEligible').addEventListener('click', () => {
      const elig = (lastResult?.potentialOps || []).map(o => o.id);
      if (elig.length === 0) { toast('No eligible unconfirmed options to simulate'); return; }
      state.simulatedIds = elig;
      onStateChanged();
      toast(`Simulating ${elig.length} eligible/conditional option(s)`);
    });
    document.getElementById('btnClearSims').addEventListener('click', () => {
      state.simulatedIds = []; onStateChanged(); toast('Simulations cleared');
    });

    // What-If Sandbox
    const wiMap = { wiSalaryDelta: 'salaryDelta', wiSideIncome: 'sideIncome', wiNPSAdd: 'npsAdd', wiRentAdd: 'rentAdd', wiHLAdd: 'hlAdd', wi123Add: 'sec123Add' };
    Object.entries(wiMap).forEach(([id, k]) => {
      document.getElementById(id).addEventListener('input', (e) => {
        whatIf[k] = parseMoney(e.target.value, k === 'salaryDelta');
        renderWhatIf(lastResult.current);
      });
    });
    document.getElementById('btnResetWhatIf').addEventListener('click', () => {
      whatIf = { salaryDelta: 0, sideIncome: 0, npsAdd: 0, rentAdd: 0, hlAdd: 0, sec123Add: 0 };
      Object.keys(wiMap).forEach(id => { document.getElementById(id).value = '0'; });
      renderWhatIf(lastResult.current);
    });
    document.getElementById('btnApplyWhatIf').addEventListener('click', () => {
      state.grossSalary = Math.max(0, (state.grossSalary || 0) + whatIf.salaryDelta);
      if (whatIf.sideIncome > 0) {
        state.profile = state.profile === 'salaried' ? 'both' : state.profile;
        state.grossReceipts = Math.max(0, (state.grossReceipts || 0) + whatIf.sideIncome);
      }
      state.employerNPS = Math.max(0, (state.employerNPS || 0) + whatIf.npsAdd);
      state.rentPaid = Math.max(0, (state.rentPaid || 0) + whatIf.rentAdd);
      state.homeLoanSelf = Math.max(0, (state.homeLoanSelf || 0) + whatIf.hlAdd);
      state.sec123 = Math.max(0, (state.sec123 || 0) + whatIf.sec123Add);
      whatIf = { salaryDelta: 0, sideIncome: 0, npsAdd: 0, rentAdd: 0, hlAdd: 0, sec123Add: 0 };
      Object.keys(wiMap).forEach(id => { document.getElementById(id).value = '0'; });
      syncFormFromState(); onStateChanged();
      toast('What-If changes applied to active profile');
    });

    // WOOP
    document.querySelectorAll('#wishChips [data-wish]').forEach(c => c.addEventListener('click', () => {
      state.woop.wish = c.dataset.wish;
      document.getElementById('woopWish').value = state.woop.wish;
      onStateChanged();
    }));
    document.querySelectorAll('#outcomeChips [data-outcome]').forEach(c => c.addEventListener('click', () => {
      state.woop.outcome = c.dataset.outcome;
      document.getElementById('woopOutcome').value = state.woop.outcome;
      onStateChanged();
    }));
    document.getElementById('woopWish').addEventListener('input', (e) => { state.woop.wish = e.target.value; savePersonalState(); renderReport(lastResult); });
    document.getElementById('woopOutcome').addEventListener('input', (e) => { state.woop.outcome = e.target.value; savePersonalState(); renderReport(lastResult); });
    document.getElementById('obstacleGrid').addEventListener('change', () => {
      state.woop.obstacles = Array.from(document.querySelectorAll('#obstacleGrid input:checked')).map(c => c.value);
      onStateChanged();
    });
    document.getElementById('btnCopyPlan').addEventListener('click', () => {
      const txt = buildActionRules(lastResult).map((r, i) => `${i + 1}. [${r.kind} · ${r.date}] ${r.text}`).join('\n');
      copyText(`My Tax Action Plan (FY ${state.fy}):\n${txt}`, 'Action plan copied');
    });

    // Opt-in storage & data portability
    document.getElementById('optInSaveCheck').addEventListener('change', (e) => {
      saveOptIn = e.target.checked;
      if (!storageAvailable) {
        toast('Browser storage unavailable — session only');
        e.target.checked = false; saveOptIn = false; return;
      }
      try {
        localStorage.setItem(OPT_IN_KEY, String(saveOptIn));
        if (saveOptIn) savePersonalState();
        else { localStorage.removeItem(STORAGE_KEY_V2); setStorageChip('session', 'Session only'); }
      } catch (err) { setStorageChip('warn', 'Session only'); }
    });
    document.getElementById('btnClearStorage').addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY_V2);
        localStorage.removeItem(STORAGE_KEY_V1);
        localStorage.removeItem(OPT_IN_KEY);
      } catch (e) {}
      saveOptIn = false; activeSampleKey = null;
      personalState = clone(DEFAULT_USER_STATE); state = personalState;
      setStorageChip('session', 'Session only');
      syncFormFromState(); renderAll();
      toast('Saved calculations cleared');
    });
    document.getElementById('btnExportJSON').addEventListener('click', () => {
      downloadFile('growseous-tax-strategist-data.json', JSON.stringify({ app: 'Growseous Tax Strategist', schemaVersion: 2, exportedAt: new Date().toISOString(), data: personalState }, null, 2), 'application/json');
      toast('JSON backup exported');
    });
    document.getElementById('importFileInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const candidate = parsed && typeof parsed.data === 'object' ? parsed.data : parsed;
          if (!candidate || typeof candidate !== 'object') throw new Error('Invalid');
          personalState = normalizeState(candidate);
          activeSampleKey = null; state = personalState;
          syncFormFromState(); onStateChanged();
          toast('Calculation data imported safely');
        } catch (err) {
          toast('Invalid JSON file — import cancelled');
        }
        e.target.value = '';
      };
      reader.readAsText(file);
    });

    // Report exports
    document.getElementById('btnCopySummary').addEventListener('click', () => copyText(buildSummaryText(), 'Summary copied'));
    document.getElementById('btnPrintReport').addEventListener('click', () => window.print());
    document.getElementById('btnDownloadCSV').addEventListener('click', () => {
      const { current: cur, selected: sel, selectedTaxDelta, potentialAdditionalSavings } = lastResult;
      const rows = [
        ['Metric', 'New Regime', 'Old Regime'],
        ['Gross/Combined Income', cur.netEconomicIncome, cur.netEconomicIncome],
        ['Deductions', cur.stdDedNew + cur.dedEmpNPSNew, cur.stdDedOld + cur.totalOldDeductions],
        ['Taxable Income', cur.newRes.totalIncomeIncludingSpecial, cur.oldRes.totalIncomeIncludingSpecial],
        ['Slab + Special Tax', cur.newRes.slabTax + cur.newRes.specialTaxTotal, cur.oldRes.slabTax + cur.oldRes.specialTaxTotal],
        ['Rebate / Relief', cur.newRes.rebate, cur.oldRes.rebate],
        ['Surcharge', cur.newRes.surcharge, cur.oldRes.surcharge],
        ['Cess (4%)', cur.newRes.cess, cur.oldRes.cess],
        ['Total Tax (Sec 516 rounded)', cur.newRes.total, cur.oldRes.total],
        ['', '', ''],
        ['Summary', 'Value', 'Notes'],
        ['Lower-Tax Regime (Current)', cur.winner === 'tie' ? 'Equal' : cur.winner, `FY ${state.fy}`],
        ['Effective Tax Rate (%)', cur.effectiveRate.toFixed(1), 'Current lower estimate'],
        ['Old Regime Break-Even Deductions', cur.breakEvenDed, cur.breakEvenStatus],
        ['Selected Scenario Tax', sel.bestTax, `Delta: ${selectedTaxDelta >= 0 ? '-' + selectedTaxDelta : '+' + Math.abs(selectedTaxDelta)}`],
        ['Potential Additional Savings', potentialAdditionalSavings, 'Excludes speculative Explore options']
      ];
      downloadFile('growseous-tax-report-fy2627.csv', rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n'), 'text/csv');
      toast('CSV report downloaded');
    });

    // Reset (2-click inline)
    const rBtn = document.getElementById('btnReset');
    rBtn.addEventListener('click', () => {
      if (rBtn.dataset.armed === '1') {
        clearTimeout(resetArmedTimer); rBtn.dataset.armed = '0'; rBtn.textContent = 'Reset'; rBtn.classList.remove('btn-danger');
        activeSampleKey = null;
        personalState = clone(DEFAULT_USER_STATE); state = personalState;
        syncFormFromState(); onStateChanged(); toast('Profile reset to defaults');
      } else {
        rBtn.dataset.armed = '1'; rBtn.textContent = 'Confirm Reset'; rBtn.classList.add('btn-danger');
        resetArmedTimer = setTimeout(() => { rBtn.dataset.armed = '0'; rBtn.textContent = 'Reset'; rBtn.classList.remove('btn-danger'); }, 3500);
      }
    });

    // Modals (HR NPS & Beta Feedback)
    const bindModal = (openBtnId, modalId, closeIds) => {
      const m = document.getElementById(modalId);
      document.getElementById(openBtnId).addEventListener('click', () => {
        if (modalId === 'hrModal') document.getElementById('hrEmailText').value = buildHREmailText();
        m.classList.add('open');
      });
      closeIds.forEach(id => document.getElementById(id).addEventListener('click', () => m.classList.remove('open')));
      m.addEventListener('click', (e) => { if (e.target === m) m.classList.remove('open'); });
    };
    bindModal('btnOpenHRModal', 'hrModal', ['btnCloseHR', 'btnCloseHR2']);
    bindModal('btnOpenFeedback', 'fbModal', ['btnCloseFB']);
    document.getElementById('btnCopyHR').addEventListener('click', () => copyText(document.getElementById('hrEmailText').value, 'Email draft copied'));
    document.getElementById('btnCopyFB').addEventListener('click', () => {
      const cat = document.getElementById('fbCategory').value;
      const msg = document.getElementById('fbMessage').value.trim();
      copyText(`[Growseous Tax Strategist Beta]\nCategory: ${cat}\n\n${msg}`, 'Feedback copied (no financial data included)');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
        document.getElementById('infoTip').classList.remove('show');
      }
    });

    // Accessible info tooltips
    const tip = document.getElementById('infoTip');
    const showTip = (el) => {
      tip.textContent = el.dataset.tip;
      tip.classList.add('show');
      const rect = el.getBoundingClientRect();
      tip.style.left = `${Math.max(12, Math.min(window.innerWidth - 312, rect.left))}px`;
      tip.style.top = `${Math.min(window.innerHeight - 120, rect.bottom + 8)}px`;
    };
    const hideTip = () => tip.classList.remove('show');
    document.querySelectorAll('.info-btn').forEach(b => {
      b.addEventListener('mouseenter', () => showTip(b));
      b.addEventListener('mouseleave', hideTip);
      b.addEventListener('focus', () => showTip(b));
      b.addEventListener('blur', hideTip);
      b.addEventListener('click', (e) => { e.preventDefault(); showTip(b); });
    });

    // Scroll spy for nav pills
    if ('IntersectionObserver' in window) {
      const pills = document.querySelectorAll('.nav-pill');
      const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (en.isIntersecting) pills.forEach(p => p.classList.toggle('active', p.dataset.nav === en.target.id));
        });
      }, { rootMargin: '-25% 0px -60% 0px' });
      ['sec-calculator', 'sec-explorer', 'sec-whatif', 'sec-woop', 'sec-report'].forEach(id => {
        const el = document.getElementById(id); if (el) io.observe(el);
      });
    }
  }

  /* BOOT */
  initTheme();
  populateProfessions();
  loadInitialState();
  syncFormFromState();
  renderAll();
  initEvents();
})();
