## Verification Status (v1.0)

The BaZi calculation engine has been verified through automated tests (165 total entries: 162 passed, 0 failed, 3 observational/skipped) covering:

- ✅ **Ten Gods mapping** — all 10 Day Masters against the 2027 丁 Fire stem
- ✅ **Strength scoring arithmetic** — 100-point (4-pillar) and 81-point (3-pillar) max scores, all classification boundaries
- ✅ **Base constants** — element mappings, yin/yang polarity, branch clashes, five-element production/control cycles
- ✅ **Luck Pillar direction rule** — Yang year male/female forward/reverse/skip
- ✅ **Luck Pillar edge cases** — 1920 birth year, Li Chun solar-term boundary, 23:30 late-night Zi hour
- ✅ **Data completeness** — all 40 Day Master profiles, 12 Zodiac signs, 50 wish guidance entries, 10 annual outlook entries
- ✅ **Cross-consistency** — every Day Master pinyin maps to an existing `ANNUAL_2027` entry

### Known limitation: Luck Pillar is provisional

The **10-Year Luck Pillar (大运)** calculation in `lib/bazi-core.js` is **internally consistent** (same input → same output, no crashes on edge cases) but has **not been independently verified against an external BaZi reference calculator**. Different BaZi schools use different conventions for:

- Whether starting age rounds up or down at Jie boundaries
- Whether to use the nearest Jie or the next Jie for the starting age calculation
- Whether the "3 days = 1 year" ratio should account for leap years

Our implementation uses the **nearest Jie** convention with the traditional **3 days = 1 year** ratio. Guests should treat the Luck Pillar reading as **traditional illustration** rather than authoritative calculation.

### Strength classification is a heuristic

The **Day Master strength score** (PDD Section 11) is a documented 100-point / 81-point heuristic based on visible stems and hidden branches. It is **not** a full classical structural analysis (格局 / 调候) and should not be used to determine a person's Useful God (用神) or Favourable God (喜神). When a chart falls into the "Balanced" or "Uncertain" range, the app explicitly withholds a specific balancing-element recommendation rather than guessing.

### How to re-run the verification tests

On the live app, open DevTools Console and run:

```javascript
const s = document.createElement('script');
s.src = '/cny2027-fortune/lib/bazi-tests.js';
document.head.appendChild(s);