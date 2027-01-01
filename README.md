# Growseous Tax Strategist — Beta 2.0 (FY 2026–27)

A free, browser-based Indian income-tax estimation and financial-planning calculator for **FY 2026–27 (Tax Year 2026–27)** under the **Income-tax Act, 2025** and **Income-tax Rules, 2026**.

**Live Site (v1 currently published):** https://navyachandra14.github.io/growseous-tax-strategist/  
*(Beta 2.0 updates are prepared locally on branch `beta-2.0`; tag `v1-baseline` preserves the original release.)*

## What’s New in Beta 2.0

- **Central Versioned Tax Engine ([`tax-engine.js`](tax-engine.js)) & Docs ([`TAX_RULES.md`](TAX_RULES.md)):**
  - Separated from UI logic and shared directly with the automated test suite (`tests/run-tests.js`).
  - Added **Sec 516 statutory rounding** (nearest ₹10 on Total Income and final tax payable).
  - Added **Residential Status** (`Resident` vs `Non-Resident` — NRIs excluded from Sec 156 rebate and Old Regime senior slabs).
  - Enforced **Sec 58 presumptive eligibility & caps in the engine** (`44ADA` specified professions u/s 62(4) up to ₹50L / ₹75L digital; `44AD` business 6%/8% up to ₹2Cr / ₹3Cr digital; invalid combinations fall back to Actual Expenses automatically).
  - Added **Sec 153** (80TTA ₹10k / 80TTB ₹50k), **Sec 127 / 154** (80DD / 80U), **dividends** (15% surcharge cap), and optional **Sec 196/198** equity STCG (20%) & LTCG (12.5% above ₹1.25L).
- **Quick Mode (default) & Detailed Mode:** Progressive disclosure preserving all values across switches.
- **8 Isolated Sample Profiles:** Demo state never overwrites personal numbers; visible banner with **Use My Own Numbers** & **Change Sample**.
- **Strict Current / Selected / Potential States:** Eliminated the v1 fallback where unselected simulations showed potential savings as "After Optimization".
- **Explore Tax Savings:** Categorized into `AVAILABLE`, `CONDITIONAL`, and `EXPLORE`, showing required outlay, monthly equivalent, cash-flow impact, lock-in, and eligibility.
- **What-If Playground (`What happens if…?`):** Isolated temporary sandbox with explicit **Apply to My Profile**.
- **Optional My Tax Action Plan (WOOP):** Dynamic FY dates separating personal reminders from statutory Advance Tax dates + editable **Employer NPS Email Draft**.
- **My Tax Planning Report:** Print / Save as PDF, Copy Summary, **Download CSV**, **Export/Import JSON** (validated & safe), light/dark theme toggle, opt-in `localStorage` with honest status (`Session only` / `Saved locally`), and **Beta Feedback** modal.

## Project Structure

- `index.html` — Semantic HTML5 shell & accessibility landmarks
- `styles.css` — Light/Dark design system, mobile-first layout, sticky bottom mobile summary, print A4 rules
- `tax-engine.js` — Versioned `TAX_CONFIG` & pure calculation engine (zero DOM deps)
- `app.js` — Local-first UI controller, isolated demo/What-If state, report & CSV/JSON exporters
- `TAX_RULES.md` — Verified rules, section mappings, authoritative sources, unsupported scenarios & v1→2.0 deltas
- `tests/run-tests.js` — Independent Node.js calculation test suite (`node tests/run-tests.js`)
- `promo/` — Landscape & vertical launch promo videos, posters, and social copy

## Running Tests & Local Preview

```bash
# Run independent calculation tests (77 assertions)
node tests/run-tests.js

# Serve locally for preview (relative paths match GitHub Pages /growseous-tax-strategist/)
python3 -m http.server 8080
```

## Privacy & Disclaimer

Your calculations run in your browser with zero external requests, zero logins, zero analytics, and zero backend storage. Saving calculations on this device is opt-in (migrates v1 saved data safely).

- [Privacy Policy](./privacy.html)
- [Terms of Use & Disclaimer](./terms.html)
- [Modelled Tax Rules (TAX_RULES.md)](./TAX_RULES.md)

Educational estimates only — verify eligibility and applicable law before making financial decisions or filing returns.
