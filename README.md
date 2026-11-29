You're right. Here is the raw Markdown content only:

# 2027 丁未火羊年八字生肖运程馆
## 2027 Fire Goat Fortune Pavilion

A culturally respectful, festive, mobile-first **bilingual** web app for a single Chinese New Year 2027 gathering. Guests interact with an animated digital Feng Shui master through a guided wizard to receive a transparent, warm, personalized 2027 annual forecast combining BaZi (八字 / Four Pillars of Destiny), 10-Year Luck Pillars (大运), Chinese Zodiac (生肖), Five-Element associations, Personal Wish Guidance, and a Master's Blessing (大师祝语).

**Architecture:** Zero backend. Zero live AI/LLM API calls. 100% client-side computation and modular narrative assembly, backed by a verified Service Worker offline cache.

**Deployment:** GitHub Pages — static, HTTPS, global CDN edge caching.

---

## Build Progress

| Phase | Description | Status |
|-------|-------------|--------|
| 1 | Engine & Astronomical Validation Harness | In progress |
| 2 | Interpretation Mapping & Conflict-Resolution Verification | Not started |
| 3 | Offline Datasets & Bilingual Content (`cities.js`, `forecasts.js`) | Not started |
| 4 | AI Character Art & Mobile-First UI (`index.html`, `styles.css`, `app.js`) | Not started |
| 5 | Service Worker, PWA & Load Testing (`sw.js`, `manifest.json`) | Not started |
| 6 | Production Deployment & Event Rehearsal | Not started |

---

## Repository Structure

```
cny2027-fortune/
├── phase1-test-harness.html
├── index.html
├── styles.css
├── app.js
├── sw.js
├── manifest.json
├── lib/
│   ├── lunar.min.js
│   └── html2canvas.min.js
├── data/
│   ├── cities.js
│   └── forecasts.js
└── assets/
    ├── master-idle.webp
    └── master-divining.webp
```

---

## Local Development

The app is pure static HTML/CSS/JS — no build step, no `node_modules`, no bundler.

```bash
git clone https://github.com/<your-username>/cny2027-fortune.git
cd cny2027-fortune
npx serve .
# open http://localhost:3000/phase1-test-harness.html
```

Live test harness: `https://<your-username>.github.io/cny2027-fortune/phase1-test-harness.html`

---

## Core Design Principles

- **Honesty Over False Precision:** Where birth data is incomplete or a heuristic model is inconclusive, the app explicitly quantifies and discloses the uncertainty — never silently guessing.
- **Festive Storytelling (吉利话):** Accurate BaZi terminology is paired with warm, encouraging, celebratory Chinese New Year phrasing. Every Fortune Card ends with a 4-character Master's Blessing (大师祝语).
- **Transparent Heuristics:** Day Master strength uses a documented 100-point (4-pillar) / 81-point (3-pillar) scoring model. It is not presented as classical seasonal-phase doctrine or a full structural verdict.
- **No Forced Recommendations:** When a chart is balanced or inconclusive, the app explicitly withholds a balancing-element recommendation rather than guessing.
- **Full Bilingual Parity:** Identical meaning, calibrated certainty, and underlying chart data in both English and Simplified Chinese (简体中文).
- **Privacy by Architecture:** All birth data is processed entirely on-device in volatile `sessionStorage` — never transmitted to any backend, analytics tracker, or database.

---

## Astronomical & Calendar Precision

- **BaZi Year Boundary:** Changes at the exact astronomical **Li Chun (立春)** timestamp in February 2027 — not at Chinese Lunar New Year.
- **Popular Zodiac Year Boundary:** Changes at **Chinese Lunar New Year** (February 6, 2027, 00:00).
- Guests born between those two moments transparently see a comparison note explaining that their BaZi Year Pillar is already Ding-Wei (未) while their Lunar New Year Zodiac sign remains Horse (丙午马).

All 24 Solar Term timestamps produced by the pinned `lunar-javascript v1.6.12` must be independently verified against an authoritative astronomical ephemeris (Hong Kong Observatory or Purple Mountain Observatory) before UI development proceeds.

---

## Privacy

**100% local processing.** All birth dates, birth times, gender selections, and birth cities are processed strictly in client-side JavaScript. Nothing is ever transmitted to any application backend API, database, analytics tracker, or third-party service.

**Volatile session storage only.** No cookies. No `localStorage`. Wizard inputs are held in browser memory and `sessionStorage`, surviving accidental page refreshes during a busy gathering but automatically clearing when the browser tab closes.

**Static hosting access metadata.** While personal birth details never leave the device, the static hosting provider (GitHub Pages) automatically logs routine technical HTTP access metadata when serving static files.

---

## Accessibility

- Minimum body font size of **16px (1rem)**
- WCAG AA contrast ratios (at least **4.5:1**)
- Touch targets at least **44×44px**
- `prefers-reduced-motion` compliance: ceremonial animation is bypassed when enabled
- Non-color-dependent status indicators
- Visible **Skip** button on all ceremonial animations

---

## Tech Stack

- **HTML5** + **CSS3** (critical CSS inlined for instant first paint)
- **Vanilla JavaScript** (ES6+) — zero framework, zero runtime CDN requests
- **[lunar-javascript](https://github.com/6tail/lunar-javascript)** `v1.6.12` — pinned for Chinese calendar conversion and Solar Term precision
- **[html2canvas](https://html2canvas.hertzen.com/)** — Fortune Card PNG export
- **Service Worker** — verified offline cache with staging-cache isolation and atomic promotion
- **Web App Manifest** — PWA "Add to Home Screen" support

---

## Known Limitations (v1.0)

1. **Standard Local Clock Time vs. True Solar Time:** v1.0 uses the birth city's exact historical local clock time rather than True Solar Time (真太阳时). An educational tooltip lets knowledgeable guests manually adjust their birth hour if needed.
2. **Simplified Day Master Strength Model:** Uses a documented point-scoring heuristic (100-point 4-pillar / 81-point 3-pillar scale) rather than full classical structural analysis. Intentionally withholds specific balancing-element recommendations when a chart is balanced or inconclusive.
3. **Single Zi Hour Convention:** v1.0 applies the standard 23:00 Day Pillar rollover convention (子时) consistently rather than offering a mid-session school toggle.

---

## Future Enhancements (v1.1+)

- Automatic True Solar Time (真太阳时) calculation combining city longitude with the astronomical Equation of Time
- Interactive full-lifetime 10-Year Luck Pillar (大运) timeline explorer
- Optional Zi Hour Convention toggle (23:00 vs. 00:00 Day Pillar rollover) for advanced BaZi enthusiasts

---

## Disclaimer

**English:** Chinese metaphysical interpretations are based on traditional cultural systems and are intended for entertainment and personal reflection. They should not be treated as guaranteed predictions or professional medical, financial, or legal advice.

**简体中文：** 中华传统命理与生肖解析源于传统文化体系，仅供娱乐与个人参考启发，不构成任何确定性预言，亦不可替代专业医疗、财务或法律建议。

---

## License

Released for personal, non-commercial use for the 2027 CNY gathering. See repository owner for details.
