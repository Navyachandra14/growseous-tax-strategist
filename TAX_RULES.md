# Growseous Tax Strategist — Verified Tax Rules (`TAX_RULES.md`)

- **Version:** `2026.2.0-beta`
- **Applicable Tax Year / Financial Year:** `FY 2026–27` (Tax Year 2026–27: 1 April 2026 – 31 March 2027)
- **Governing Law:** Income-tax Act, 2025 (as amended by Finance Act, 2026) & Income-tax Rules, 2026 (notified G.S.R. 198(E), 20 March 2026)
- **Last Verified:** 1 January 2027
- **Primary Reference:** [Income Tax Department of India](https://www.incometaxindia.gov.in/) · [Income-tax Act, 2025 PDF (amended by FA 2026)](https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf) · [ITD Presumptive Taxation FAQs](https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-tax-on-presumptive-taxation-scheme)

---

## 1. Tax Slabs & Statutory Rates (TY 2026–27)

### Default New Tax Regime — Section 202(1) *(legacy Sec 115BAC)*
Applies uniformly to all age groups and resident/non-resident individuals unless the optional Old Regime is validly elected under **Sec 202(4)**:

| Taxable Income | Rate |
|---|---|
| Up to ₹4,00,000 | Nil |
| ₹4,00,001 – ₹8,00,000 | 5% |
| ₹8,00,001 – ₹12,00,000 | 10% |
| ₹12,00,001 – ₹16,00,000 | 15% |
| ₹16,00,001 – ₹20,00,000 | 20% |
| ₹20,00,001 – ₹24,00,000 | 25% |
| Above ₹24,00,000 | 30% |

### Optional Old Tax Regime — Section 202(4) Opt-Out
| Age Group (Resident) | Nil Slab | 5% | 20% | 30% |
|---|---|---|---|---|
| Under 60 *(and all Non-Residents)* | Up to ₹2,50,000 | ₹2.5L–₹5L | ₹5L–₹10L | Above ₹10L |
| 60–79 (Senior, Resident only) | Up to ₹3,00,000 | ₹3L–₹5L | ₹5L–₹10L | Above ₹10L |
| 80+ (Super Senior, Resident only) | Up to ₹5,00,000 | — | ₹5L–₹10L | Above ₹10L |

### Rebate & Marginal Relief — Section 156 *(legacy Sec 87A)*
- **Eligibility:** **Resident individuals only.** Non-residents do not receive rebate under either regime.
- **New Regime:** Rebate up to **₹60,000** if ordinary taxable income (total income check) ≤ **₹12,00,000**. Just above ₹12,00,000, marginal relief caps slab tax on ordinary income so it does not exceed `(taxableIncome - ₹12,00,000)`. *(Note: rebate does **not** cover special-rate income such as equity STCG/LTCG u/s 196/198.)*
- **Old Regime:** Rebate up to **₹12,500** if taxable income ≤ **₹5,00,000** (no marginal relief cliff).

### Surcharge, Marginal Relief & Cess
| Taxable Income Threshold | New Regime (Sec 202) | Old Regime |
|---|---|---|
| Above ₹50,00,000 | 10% | 10% |
| Above ₹1,00,00,000 | 15% | 15% |
| Above ₹2,00,00,000 | 25% | 25% |
| Above ₹5,00,00,000 | **25% (capped)** | 37% |

- **Marginal relief** applies at every surcharge threshold so tax + surcharge never exceeds `(tax + surcharge at threshold) + (income - threshold)`.
- **Special-rate cap:** Surcharge on dividends and equity capital gains (Sec 196/198) is capped at **15%** in both regimes.
- **Health & Education Cess:** **4%** on `(tax after rebate + surcharge)`.
- **Rounding Off — Section 516 *(legacy Sec 288A/288B)*:** Total income is rounded to the nearest multiple of **₹10** before applying rates, and final tax payable (after cess) is rounded to the nearest multiple of **₹10** (`5+` rounds up).

---

## 2. Deductions, Exemptions & Limits

| Provision | IT Act 2025 | Legacy 1961 | Regime | Cap / Rule |
|---|---|---|---|---|
| Standard Deduction (Salary/Pension) | **Sec 19(1)** | Sec 16(ia) | Both | ₹75,000 (New) / ₹50,000 (Old) — capped at gross salary; **not** for business income |
| Professional Tax | **Sec 19(2)** | Sec 16(iii) | Old only | Max ₹2,500/yr |
| House Rent Allowance (HRA) | **Rule 279** | Sec 10(13A) | Old only | Least of: HRA received; `rent - 10% Basic+DA`; `50%` (**8 metros**: Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune, Ahmedabad) or `40%` (others) |
| Employer NPS Contribution | **Sec 124(1)/(2)** | Sec 80CCD(2) | Both | **14%** of Basic+DA (New, all employers; Govt both regimes); **10%** (Old, private). Combined employer EPF + NPS + superannuation cap **₹7,50,000/yr** |
| Specified Investments & Payments | **Sec 123 (Sch XV)** | Sec 80C/CCC/CCD(1) | Old only | Combined cap **₹1,50,000** |
| Voluntary NPS Self-Contribution | **Sec 124(3)** | Sec 80CCD(1B) | Old only | Additional **₹50,000** above Sec 123 |
| Health Insurance / Medical / Checkup | **Sec 126** | Sec 80D | Old only | Self/family ₹25k (₹50k if 60+); Parents ₹25k (₹50k if 60+); **₹5,000** preventive checkup sub-limit within combined caps; uninsured senior medical expenses allowed within ₹50k cap |
| Dependent Disability | **Sec 127** | Sec 80DD | Old only | ₹75,000 (40%+) / ₹1,25,000 (80%+ severe) |
| Higher Education Loan Interest | **Sec 129** | Sec 80E | Old only | Actual eligible interest (up to 8 years) |
| Eligible Donations | **Sec 133** | Sec 80G | Old only | Claimable eligible amount (50%/100% as applicable) |
| Savings / Deposit Interest | **Sec 153** | Sec 80TTA / 80TTB | Old only | Resident non-senior: **₹10,000** (savings interest only); Resident senior (60+): **₹50,000** (bank/post office savings & FD interest). *(Note: some secondary blogs misquote ₹1L; verified at ₹50,000 per banking & IT Act 2025 references.)* |
| Self Disability | **Sec 154** | Sec 80U | Old only | ₹75,000 (40%+) / ₹1,25,000 (80%+ severe) |
| House Property Interest / Loss | **Sec 22–24** | Sec 24(b) | Old only | Self-occupied interest capped at **₹2,00,000**; overall HP loss set-off capped at **₹2,00,000** in Old Regime (excess carries forward). Let-out **loss cannot be set off** against other heads in New Regime |

---

## 3. Presumptive Taxation — Section 58 *(legacy Sec 44AD / 44ADA)*

- **Professionals — Sec 58(2) Table Sl. No. 3 *(legacy 44ADA)*:**
  - Open **only** to **specified professions under Sec 62(4)** (legal, medical, engineering, architectural, accountancy, technical consultancy, interior decoration, authorised representative, film artist, company secretary, information technology).
  - Deemed profit: **50%** of gross receipts (no line-by-line expense deduction).
  - Statutory cap: **₹50,00,000** (or **₹75,00,000** if non-digital/cash receipts ≤ 5%).
  - **Enforced in engine:** Exceeding the statutory cap or choosing a non-specified profession prevents presumptive 50% calculation and switches/flags actual expenses or business presumptive rules.
- **Small Businesses — Sec 58(2) Table Sl. No. 1 *(legacy 44AD)*:**
  - Deemed profit: **6%** of digital receipts + **8%** of non-digital/cash receipts (simplified toggle in app).
  - Statutory cap: **₹2,00,00,000** (or **₹3,00,00,000** if cash receipts ≤ 5%).
  - **Not** available to specified professions u/s 62(4).
- **Regime Switch Lock-In:** Taxpayers with business/professional income opting out of the New Regime (**Sec 202(4)** / **Rule 136**, legacy Form 10-IEA) can switch back to the New Regime only once.

---

## 4. Special-Rate Income (Verified Support)

| Income Type | IT Act 2025 | Rate | Notes |
|---|---|---|---|
| Listed Equity / Equity MF STCG | **Sec 196** *(old 111A)* | **20%** | Excluded from Sec 156 rebate; surcharge capped at 15% |
| Listed Equity / Equity MF LTCG | **Sec 198** *(old 112A)* | **12.5%** above **₹1,25,000** | Excluded from Sec 156 rebate; surcharge capped at 15% |
| Dividends | Slab rate | Slab | Included in ordinary income; surcharge capped at **15%** |

---

## 5. Unsupported / Out-of-Scope Scenarios (Excluded Explicitly)

The calculator clearly notifies users rather than approximating these unsupported provisions:
- Non-equity capital gains (property/gold/unlisted shares/grandfathering/CII 384 indexation, Sec 54 exemptions)
- Virtual digital assets (crypto u/s 194 / legacy 115BBH) & lottery/gaming winnings
- Foreign income, DTAA / Form 44 (legacy Form 67) tax credits, ESOP/RSU perquisite deferrals
- Detailed Section 128 (80DDB specified diseases), Section 130–132 (80EE/EEA/EEB), Section 134 (80GG rent without HRA)
- Multiple-property municipal-value / deemed let-out computation
- Business loss carry-forwards, AMT (Alternate Minimum Tax), partnership firm remuneration

---

## 6. Key Calculation Fixes vs. v1 Baseline

1. **Sec 516 statutory rounding to nearest ₹10** added on both total income and final tax payable (v1 rounded to ₹1).
2. **Residential status added:** Non-residents no longer incorrectly receive Sec 156 (87A) rebate or Old Regime senior/super-senior basic exemption slabs.
3. **Presumptive taxation enforced in engine:** Exceeding ₹50L/₹75L (44ADA) or ₹2Cr/₹3Cr (44AD), or selecting a non-specified profession, can no longer produce an invalid eligible 50% result.
4. **Separate Current / Selected / Potential simulation states:** Removed the v1 report bug where unselected simulations silently fell back to showing all potential opportunities as "After Optimization".
5. **Added Income heads:** Savings interest, FD interest (with Sec 153 ₹10k/₹50k Old Regime deduction), dividends (15% surcharge cap), other ordinary income, and optional Sec 196/198 equity STCG/LTCG (special rates excluded from rebate, 15% surcharge cap).
6. **Added tax-increase transparency:** If a user selects a simulation that raises tax, the UI displays the exact negative delta rather than clamping it to zero.
7. **Dynamic FY planning dates:** Removed hardcoded Feb/Mar 2027 constants from `getUpcomingTaxDates()`.
8. **Storage honesty & opt-in:** `saveState()` no longer silently swallows errors and only shows "Saved locally" when `localStorage` write succeeds.

---

## 7. Authoritative Sources

- Income Tax Department of India: https://www.incometaxindia.gov.in/
- Income-tax Act, 2025 (amended by Finance Act, 2026): https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf
- Income Tax Department Presumptive Taxation FAQs: https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-tax-on-presumptive-taxation-scheme
- CBDT Income-tax Rules, 2026 (Rule 279 HRA 8 metros): G.S.R. 198(E), 20 March 2026
