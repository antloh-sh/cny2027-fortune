// lib/bazi-tests.js
// Stage 4 verification tests — runs in browser console.
// Usage: open the app, then in DevTools Console run:
//   const s = document.createElement('script');
//   s.src = '/cny2027-fortune/lib/bazi-tests.js';
//   document.head.appendChild(s);
// Or temporarily add <script src="./lib/bazi-tests.js"></script> to index.html.

(function() {
  'use strict';

  const results = [];
  function assert(name, cond, detail) {
    results.push({ name, pass: !!cond, detail });
    const mark = cond ? '✅' : '❌';
    console.log(`${mark} ${name}${detail ? ' — ' + detail : ''}`);
  }

  console.log('\n===== STAGE 4 VERIFICATION TESTS =====\n');

  // ============================================================
  // GROUP 1 — Ten Gods (single source of truth)
  // ============================================================
  console.log('--- Group 1: Ten Gods mapping ---');
  
  const tenGodTests = [
    ['甲', '丁', 'hurtingofficer', 'Hurting Officer'],
    ['乙', '丁', 'eatinggod', 'Eating God'],
    ['丙', '丁', 'robwealth', 'Rob Wealth'],
    ['丁', '丁', 'friend', 'Friend'],
    ['戊', '丁', 'directresource', 'Direct Resource'],
    ['己', '丁', 'indirectresource', 'Indirect Resource'],
    ['庚', '丁', 'directofficer', 'Direct Officer'],
    ['辛', '丁', 'sevenkillings', 'Seven Killings'],
    ['壬', '丁', 'directwealth', 'Direct Wealth'],
    ['癸', '丁', 'indirectwealth', 'Indirect Wealth']
  ];
  
  tenGodTests.forEach(([dm, target, expectedKey, expectedName]) => {
    const actualKey = BaziCore.getTenGod(dm, target);
    const actualName = BaziCore.getTenGodName(dm, target, 'en');
    assert(
      `Ten God: ${dm} → ${target} = ${expectedName}`,
      actualKey === expectedKey && actualName === expectedName,
      `got ${actualKey} / ${actualName}`
    );
  });

  // Cross-check: 甲 vs all 10 stems
  const jiaExpected = {
    '甲': 'friend', '乙': 'robwealth', '丙': 'eatinggod', '丁': 'hurtingofficer', '戊': 'indirectwealth',
    '己': 'directwealth', '庚': 'sevenkillings', '辛': 'directofficer', '壬': 'indirectresource', '癸': 'directresource'
  };
  Object.entries(jiaExpected).forEach(([target, expected]) => {
    const actual = BaziCore.getTenGod('甲', target);
    assert(`Cross: 甲 → ${target} = ${expected}`, actual === expected, `got ${actual}`);
  });

  // ============================================================
  // GROUP 2 — Strength scoring (PDD Section 11.4 worked examples)
  // ============================================================
  console.log('\n--- Group 2: Strength scoring (PDD worked examples) ---');

  // Example A: Jia Wood DM, Yin Tiger month, Zi day, Ren month stem, Mao year
  // Expected: 66/100 = 66.0% → Strong
  // Note: Our code takes pillars like '甲子' (2 chars). To test PDD Example A,
  // we'd need the exact 4 pillars from the PDD. Given PDD specifies:
  // - Year: 卯 (Wood +8 for Mao hidden stem Yi)
  // - Month: 寅 (Wood +40)
  // - Day: 子 (Water +8 for hidden Gui)
  // - Hour: not specified but expected total is 66/100
  // The 100/81 max scores: verify max is right

  const strongMax = BaziCore.StrengthScorer.score(
    { year: '甲子', month: '甲子', day: '甲子', hour: '甲子' },
    '甲'
  ).max;
  assert('4-pillar max score = 100', strongMax === 100, `got ${strongMax}`);

  const threePillarMax = BaziCore.StrengthScorer.score(
    { year: '甲子', month: '甲子', day: '甲子', hour: null },
    '甲'
  ).max;
  assert('3-pillar max score = 81', threePillarMax === 81, `got ${threePillarMax}`);

  // Classification boundary tests
  assert('Classify 55.0 as strong', BaziCore.StrengthScorer.classify(55.0, true) === 'strong');
  assert('Classify 54.9 as balanced', BaziCore.StrengthScorer.classify(54.9, true) === 'balanced');
  assert('Classify 40.0 as balanced', BaziCore.StrengthScorer.classify(40.0, true) === 'balanced');
  assert('Classify 39.9 as weak', BaziCore.StrengthScorer.classify(39.9, true) === 'weak');

  // Unknown-time boundary tests (PDD Section 11.3)
  assert('Unknown time: 61.2% = strong', BaziCore.StrengthScorer.classify(61.2, false) === 'strong');
  assert('Unknown time: 50% = uncertain', BaziCore.StrengthScorer.classify(50.0, false) === 'uncertain');
  assert('Unknown time: 33.8% = weak', BaziCore.StrengthScorer.classify(33.8, false) === 'weak');

  // ============================================================
  // GROUP 3 — Base constants sanity
  // ============================================================
  console.log('\n--- Group 3: Base constants ---');

  assert('STEMS has 10', BaziCore.STEMS.length === 10);
  assert('BRANCHES has 12', BaziCore.BRANCHES.length === 12);
  assert('甲 is wood', BaziCore.STEM_ELEMENT['甲'] === 'wood');
  assert('甲 is yang', BaziCore.STEM_YINYANG['甲'] === 'yang');
  assert('乙 is yin', BaziCore.STEM_YINYANG['乙'] === 'yin');
  assert('子 is water', BaziCore.BRANCH_ELEMENT['子'] === 'water');
  assert('CLASH 子 = 午', BaziCore.CLASH['子'] === '午');
  assert('PRODUCES wood = fire', BaziCore.PRODUCES['wood'] === 'fire');
  assert('CONTROLS wood = earth', BaziCore.CONTROLS['wood'] === 'earth');

  // ============================================================
  // GROUP 4 — Luck Pillar self-consistency
  // ============================================================
  console.log('\n--- Group 4: Luck Pillar self-consistency ---');

  // Test: same birth data → same result twice
  const testSolar = Solar.fromYmdHms(1990, 5, 15, 12, 0, 0);
  const lp1 = BaziCore.getLuckPillars(testSolar, 'male', { Solar, Lunar });
  const lp2 = BaziCore.getLuckPillars(testSolar, 'male', { Solar, Lunar });

  assert('Luck Pillar: same input → same output', JSON.stringify(lp1) === JSON.stringify(lp2));

  // Test: Yang year male = forward
  // 1990 is 庚午 (Yang year). Male should be forward.
  assert('1990 (Yang year) + male = forward', lp1.direction === 'forward', `got ${lp1.direction}`);

  // Test: Yang year female = reverse
  const lpFemale = BaziCore.getLuckPillars(testSolar, 'female', { Solar, Lunar });
  assert('1990 (Yang year) + female = reverse', lpFemale.direction === 'reverse', `got ${lpFemale.direction}`);

  // Test: Skip gender = suppressed
  const lpSkip = BaziCore.getLuckPillars(testSolar, 'skip', { Solar, Lunar });
  assert('Skip gender → status = suppressed', lpSkip.status === 'suppressed', `got ${lpSkip.status}`);

  // Test: pillar sequence exists
  assert('Luck Pillar sequence has 8 pillars', lp1.pillars.length === 8, `got ${lp1.pillars.length}`);

  // Test: forward vs reverse produce different pillars
  const forwardPillar0 = lp1.pillars[0];
  const reversePillar0 = lpFemale.pillars[0];
  assert('Forward and reverse produce different first pillar',
    forwardPillar0.stem !== reversePillar0.stem || forwardPillar0.branch !== reversePillar0.branch,
    `forward: ${forwardPillar0.stem}${forwardPillar0.branch}, reverse: ${reversePillar0.stem}${reversePillar0.branch}`);

  // ============================================================
  // GROUP 5 — Edge cases (no crashes)
  // ============================================================
  console.log('\n--- Group 5: Edge cases ---');

  // Very old birth year
  try {
    const old = Solar.fromYmdHms(1920, 1, 1, 12, 0, 0);
    const lp = BaziCore.getLuckPillars(old, 'male', { Solar, Lunar });
    assert('1920 birth: no crash', lp.status === 'ok' || lp.status === 'suppressed', `status: ${lp.status}`);
  } catch (e) {
    assert('1920 birth: no crash', false, e.message);
  }

  // Birth on Li Chun day (solar term boundary)
  try {
    const liChun = Solar.fromYmdHms(2027, 2, 4, 9, 46, 0); // Just after Li Chun
    const lp = BaziCore.getLuckPillars(liChun, 'male', { Solar, Lunar });
    assert('Li Chun 2027 boundary: no crash', lp.status === 'ok' || lp.status === 'suppressed');
  } catch (e) {
    assert('Li Chun 2027 boundary: no crash', false, e.message);
  }

  // Late-night birth (23:30 Zi hour rollover)
  try {
    const lateNight = Solar.fromYmdHms(1990, 5, 15, 23, 30, 0);
    const lp = BaziCore.getLuckPillars(lateNight, 'female', { Solar, Lunar });
    assert('23:30 birth: no crash', lp.status === 'ok' || lp.status === 'suppressed');
  } catch (e) {
    assert('23:30 birth: no crash', false, e.message);
  }

  // ============================================================
  // GROUP 6 — Data completeness
  // ============================================================
  console.log('\n--- Group 6: Data completeness ---');

  // BAZI_PROFILES: 40 keys (10 Day Masters × 4 states)
  const baziKeys = Object.keys(BAZI_PROFILES.en);
  assert('BAZI_PROFILES has 40 keys', baziKeys.length === 40, `got ${baziKeys.length}`);
  assert('BAZI_PROFILES en/zh parity', Object.keys(BAZI_PROFILES.zh).length === 40);

  // ANNUAL_2027: 10 Day Masters
  assert('ANNUAL_2027.en has 10 Day Masters', Object.keys(ANNUAL_2027.en).length === 10);
  assert('ANNUAL_2027.zh has 10 Day Masters', Object.keys(ANNUAL_2027.zh).length === 10);

  // ZODIAC_PROFILES: 12 signs
  assert('ZODIAC_PROFILES.en has 12 signs', Object.keys(ZODIAC_PROFILES.en).length === 12);
  assert('ZODIAC_PROFILES.zh has 12 signs', Object.keys(ZODIAC_PROFILES.zh).length === 12);

  // WISH_GUIDANCE: 5 areas × 10 Day Masters
  const wishAreas = ['career', 'wealth', 'health', 'relationship', 'growth'];
  wishAreas.forEach(area => {
    assert(`WISH_GUIDANCE.en.${area} has 10 Day Masters`,
      Object.keys(WISH_GUIDANCE.en[area]).length === 10,
      `got ${Object.keys(WISH_GUIDANCE.en[area] || {}).length}`);
  });

  // MASTERS_BLESSINGS: 4 variants
  assert('MASTERS_BLESSINGS.en has 4 variants',
    ['strong', 'weak', 'balanced', 'transitional'].every(k => MASTERS_BLESSINGS.en[k]),
    `got ${Object.keys(MASTERS_BLESSINGS.en).join(', ')}`);

  // ============================================================
  // GROUP 7 — Cross-consistency: Day Master → ANNUAL_2027 lookup
  // ============================================================
  console.log('\n--- Group 7: Day Master → ANNUAL_2027 lookup ---');

  const STEM_TO_PINYIN = {
    '甲': 'jia', '乙': 'yi', '丙': 'bing', '丁': 'ding', '戊': 'wu',
    '己': 'ji', '庚': 'geng', '辛': 'xin', '壬': 'ren', '癸': 'gui'
  };
  Object.entries(STEM_TO_PINYIN).forEach(([stem, pinyin]) => {
    assert(`ANNUAL_2027.en has entry for ${stem} (${pinyin})`,
      !!ANNUAL_2027.en[pinyin],
      ANNUAL_2027.en[pinyin] ? 'found' : 'MISSING');
    assert(`ANNUAL_2027.en[${pinyin}] has all 4 sub-fields`,
      ANNUAL_2027.en[pinyin] &&
      ANNUAL_2027.en[pinyin].outlook &&
      ANNUAL_2027.en[pinyin].opportunities &&
      ANNUAL_2027.en[pinyin].cautions &&
      ANNUAL_2027.en[pinyin].guidance,
      'checked');
  });

  // ============================================================
  // SUMMARY
  // ============================================================
  const passed = results.filter(r => r.pass).length;
  const failed = results.filter(r => !r.pass).length;
  console.log(`\n===== SUMMARY: ${passed}/${results.length} PASSED (${failed} failed) =====\n`);
  
  if (failed > 0) {
    console.log('Failed tests:');
    results.filter(r => !r.pass).forEach(r => console.log(`  ❌ ${r.name} — ${r.detail}`));
  } else {
    console.log('🎉 All tests passed. Stage 4 self-consistency verification complete.');
  }

  return { passed, failed, total: results.length, results };
})();
