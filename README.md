# Imperial BaZi Pavilion — Verification & Limitations

## Automated verification status

The current BaZi regression suite contains **191 entries: 188 passed, 0 failed, and 3 observational/skipped** in the latest reported run. Observational entries record behaviour for review; they are not counted as assertion failures.

Coverage includes:

- **Ten Gods mapping** — all 10 Day Masters against the 2027 丁 Fire stem.
- **Strength scoring** — 100-point four-pillar and 81-point three-pillar score limits, classification boundaries, and focused scoring checks.
- **Core BaZi constants** — stems, branches, elements, yin-yang polarity, clashes, and five-element production/control relationships.
- **Luck Pillars (大运)** — direction rules, starting-age outputs, 12-pillar sequence, historical and solar-term edge cases, TST effects, Sect 1/Sect 2 handling, and unknown-time suppression.
- **Branch interactions** — natal and 2027 annual interactions, including Six Harmonies (六合), Six Clashes (六冲), Six Harms (六害), punishments (刑), Three Meetings (三会, including partial meetings), and Six Destructions (六破). Tests also cover overlapping relationships, repeated-branch aggregation, and unknown-time candidate-chart isolation.
- **Forecast data completeness** — 40 Day Master profiles, 12 Zodiac profiles, 50 wish-guidance entries, and 10 annual outlooks.
- **Cross-consistency** — Day Master keys map to the corresponding `ANNUAL_2027` forecast entries.

The test suite is a regression and consistency check. Passing tests do **not** establish that every BaZi interpretation is universally accepted or scientifically validated.

## Forecast design

The Fortune Card presents all five life areas. Annual and life-area base guidance is selected by Day Master. Additional strength-aware guidance is provided for Wealth, Health, and Relationships & Family for Strong, Weak, and Balanced classifications; Uncertain charts do not receive an extra strength note. These notes are interpretive prompts, not predictions of guaranteed outcomes.

Natal and annual branch relationships are reported as traditional relationship categories. A reported combination or meeting does not, by itself, claim that the branches have transformed into another element.

## Known limitation: Luck Pillar calculation is provisional

The **10-Year Luck Pillar (大运)** calculation in `lib/bazi-core.js` uses the bundled `lunar-javascript` library. It is internally consistent in the app's regression tests, but has **not been independently validated against a separate BaZi reference calculator**. Different BaZi schools and calculators may apply different conventions, including boundary handling and the conversion of the interval to a starting age.

The library's direction-based solar-term selection is the **next Jie for forward movement** and the **previous Jie for reverse movement**; it is not a generic nearest-Jie selection.

- **Sect 1** uses the traditional three-days-to-one-year conversion.
- **Sect 2** uses the library's finer-grained starting interval, represented in years, months, days, and hours and converted by the app into decimal years.
- The app uses **Sect 1 as its default**. Sect 2 is retained in the calculation and test coverage; guests are not asked to choose a sect.

Guests should treat the Luck Pillar result as a traditional illustration rather than an authoritative or universally agreed calculation.

## Known limitation: Day Master strength is a heuristic

The **Day Master strength score** is a documented 100-point (four-pillar) / 81-point (three-pillar) heuristic based on visible stems and hidden branches. It is **not** a full classical structural analysis (格局 / 调候), and it should not be used on its own to determine a person's Useful God (用神) or Favourable God (喜神). The Strong, Balanced, Weak, and Uncertain labels are classifications within this app's scoring model, not universal BaZi diagnoses.

When a chart is classified as Balanced or Uncertain, the app withholds a specific balancing-element recommendation rather than guessing.

## How to re-run the verification tests

1. Open the deployed app and wait for it to finish loading.
2. Open the browser's Developer Tools Console.
3. Run this snippet:

```javascript
{
  const testScript = document.createElement('script');
  testScript.src = './lib/bazi-tests.js?run=' + Date.now();
  testScript.onload = () => {
    console.log('TEST RESULTS:', window.BaziTestResults);
  };
  testScript.onerror = () => {
    console.error('Could not load lib/bazi-tests.js');
  };
  document.head.appendChild(testScript);
}
```

The test file runs when loaded and prints a summary to the console. The result object is also available as `window.BaziTestResults`. Run the snippet again to execute a fresh copy of the test file.

## Result language switching

After the Fortune reading is revealed, guests can switch the displayed result between English and Simplified Chinese. Switching language re-renders the existing reading; it does **not** recalculate the chart or repeat the reveal ceremony. The selected birth details and fortune result are preserved.

The result screen uses semantic section anchors to restore the reader to the corresponding part of the reading after a language switch. Because translated content can have a different length, the exact screen position may shift slightly. If a matching section is unavailable, the app falls back to a broader section or the top of the result.

**Save Image** exports the result in the language currently displayed. The welcome-screen language selection remains separate and unchanged.

Language switching and Save Image have been manually tested. Scroll restoration has also been manually tested, but these browser interactions are not included in the automated BaZi regression-suite count above.
