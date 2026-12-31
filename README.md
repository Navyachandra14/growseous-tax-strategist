# Growseous WOOP Tax Strategist (India Edition — FY 2026–27)

A private, 100% client-side tax optimization console modeled on how a top 1% Indian Chartered Accountant advises salaried employees, freelancers, and business owners—legally, ethically, and with **zero data leaving the browser**.

**Live Demo (GitHub Pages):** https://navyachandra14.github.io/growseous-tax-strategist/

## Features

- **Dual-Regime Comparison (FY 2026–27 / Income-tax Act, 2025):**
  - Default New Regime (**Sec 202** / old 115BAC): ₹0–₹4L Nil, 5% (₹4–8L), 10% (₹8–12L), 15% (₹12–16L), 20% (₹16–20L), 25% (₹20–24L), 30% (>₹24L), ₹75,000 standard deduction (salaried/pensioners only), **Sec 156 (87A)** rebate up to ₹60,000 + marginal relief.
  - Optional Old Regime: `<60` (₹2.5L), `60–79` (₹3L), `80+` (₹5L), ₹50,000 standard deduction, rebate up to ₹12,500 (≤₹5L).
  - Exact threshold marginal relief on Surcharge (capped at 25% in New Regime, up to 37% in Old Regime) + 4% Health & Education Cess + binary-search **Break-Even Deduction Gap**.
- **Module 1 — "The 60-Second Dump":** Profile switcher (`Salaried`, `Freelancer / Biz`, `Salaried + Side`), sample presets, synced range sliders + Indian-formatted (`₹`) number inputs, **8-metro HRA rule** (Income-tax Rules, 2026), Sec 123 (80C), Sec 124(1)/(2) Employer NPS (14% New / 10% Old private / 14% Govt with ₹7.5L combined cap), Sec 124(3) Voluntary NPS (80CCD(1B)), Sec 126 (80D) + preventive checkup & uninsured senior-parent medical expenses, Home Loan Interest, 80E/80G, and Sec 58 (44ADA) vs. itemized Actual Expenses.
- **Module 2 — "Top 1% Hidden Gems Finder":** Exact before-vs-after rupee savings (incl. surcharge & cess), compliance/proof badges on every card, **Simulate This** toggles, and Rule 136 / legacy Form 10-IEA lock-in reminders.
- **Module 3 — WOOP Behavioral Engine:** Wish, Outcome, Obstacle multi-select, 3 auto-generated date-stamped If–Then triggers, and a ready-to-send cost-neutral **HR Corporate NPS Email Draft**.
- **Module 4 — Exportable CA-Grade Strategy & WOOP Card:** Print / Save as PDF (`@media print` A4 layout), Copy Summary, Local JSON Backup, `localStorage` auto-save, and inline **Reset My Data**.

## Zero-Backend Privacy

This entire application ships as a single self-contained `index.html` file with zero external scripts, zero analytics, and zero backend calls. All state stays in the visitor's browser via `localStorage`.

## Launch Promo Media

- **Landscape (`16:9`, 1920×1080, 22s):** [`promo/growseous-woop-tax-strategist-landscape.mp4`](promo/growseous-woop-tax-strategist-landscape.mp4) ([poster](promo/growseous-woop-tax-strategist-landscape.jpg))
- **Vertical (`9:16`, 1080×1920, 22s, Reels/Shorts safe-zone verified):** [`promo/growseous-woop-tax-strategist-vertical.mp4`](promo/growseous-woop-tax-strategist-vertical.mp4) ([poster](promo/growseous-woop-tax-strategist-vertical.jpg))
- **Social Brag Copy (LinkedIn / X / Reels / WhatsApp):** [`promo/brag-posts.md`](promo/brag-posts.md)
- **Storyboard & Beat Sheet:** [`promo/brag-plan.md`](promo/brag-plan.md)

## Deploying Under `growseous.com`

- **Subpath (`growseous.com/tax-strategist`):** Drop `index.html` directly into your site's `tax-strategist/` directory.
- **Custom Subdomain on GitHub Pages (e.g., `tax.growseous.com`):** Add a `CNAME` record pointing to `navyachandra14.github.io`, then set the custom domain in **Settings → Pages**.

## Statutory Disclaimer

Calculations reflect FY 2026–27 (Tax Year 2026–27) provisions under the Income-tax Act, 2025 and Income-tax Rules, 2026, with legacy 1961 Act labels shown in brackets for familiarity. This tool is for educational planning only; consult a qualified Chartered Accountant before filing.

---

Built by **Growseous**
