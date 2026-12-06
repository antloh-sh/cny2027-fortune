// lib/bazi-tests.js
// Stage 4+ verification tests — runs in browser console.

(function() {
  'use strict';

  const results = [];
  function assert(name, cond, detail) {
    results.push({ name, pass: !!cond, detail });
    const mark = cond ? '✅' : '❌';
    console.log(`${mark} ${name}${detail ? ' — ' + detail : ''}`);
  }

  console.log('\n===== STAGE 4+ VERIFICATION TESTS =====\n');

  // ============================================================
  // GROUP 1 — Ten Gods mapping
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
    assert(`Ten God: ${dm} → ${target} = ${expectedName}`, actualKey === expectedKey, `got ${actualKey}`);
  });

  // ============================================================
  // GROUP 2 — Known-answer four pillar tests
  // These check specific birth dates with known expected pillars.
  // ============================================================
  console.log('\n--- Group 2: Known-answer four pillars ---');

  // Test 1: 2000-01-01 12:00 Singapore → Year 己卯, Day 己丑
  (function() {
    const solar = Solar.fromYmdHms(2000, 1, 1, 12, 0, 0);
    const ec = solar.getLunar().getEightChar();
    assert('2000-01-01 12:00 → Year 己卯', ec.getYear() === '己卯', `got ${ec.getYear()}`);
    assert('2000-01-01 12:00 → Day 戊午', ec.getDay() === '戊午', `got ${ec.getDay()}`);
  })();

  // Test 2: 1984-02-02 (before Li Chun) → Year 癸亥 (Pig)
  (function() {
    const solar = Solar.fromYmdHms(1984, 2, 2, 12, 0, 0);
    const ec = solar.getLunar().getEightChar();
    assert('1984-02-02 (before Li Chun) → Year 癸亥 (Pig)', ec.getYear() === '癸亥', `got ${ec.getYear()}`);
  })();

  // Test 3: 1984-02-05 (after Li Chun) → Year 甲子 (Rat)
  (function() {
    const solar = Solar.fromYmdHms(1984, 2, 5, 12, 0, 0);
    const ec = solar.getLunar().getEightChar();
    assert('1984-02-05 (after Li Chun) → Year 甲子 (Rat)', ec.getYear() === '甲子', `got ${ec.getYear()}`);
  })();

  // Test 4: 2027-02-04 (Li Chun 2027 at 09:46) → 1 min before 丙午, 1 min after 丁未
  (function() {
    const before = Solar.fromYmdHms(2027, 2, 4, 9, 45, 0).getLunar().getEightChar();
    const after = Solar.fromYmdHms(2027, 2, 4, 9, 47, 0).getLunar().getEightChar();
    assert('2027-02-04 09:45 → Year 丙午 (Horse)', before.getYear() === '丙午', `got ${before.getYear()}`);
    assert('2027-02-04 09:47 → Year 丁未 (Goat)', after.getYear() === '丁未', `got ${after.getYear()}`);
  })();

  // Test 5: 23:30 birth → Day pillar rollover (23:00 Zi hour convention)
  (function() {
    const before23 = Solar.fromYmdHms(2024, 6, 15, 22, 30, 0).getLunar().getEightChar();
    const after23 = Solar.fromYmdHms(2024, 6, 15, 23, 30, 0).getLunar().getEightChar();
    assert('22:30 vs 23:30 → Different Day pillars (getDayExact, 23:00 rollover)', 
      before23.getDayExact() !== after23.getDayExact(),
      `22:30: ${before23.getDayExact()}, 23:30: ${after23.getDayExact()}`);
  })();

  // ============================================================
  // GROUP 3 — Zodiac boundary (Lunar New Year vs Li Chun)
  // ============================================================
  console.log('\n--- Group 3: Zodiac year boundary ---');

  // Born Feb 4, 2027 (after Li Chun, before CNY Feb 6): BaZi Year 丁未, Zodiac Horse
  (function() {
    const solar = Solar.fromYmdHms(2027, 2, 4, 12, 0, 0);
    const ec = solar.getLunar().getEightChar();
    const zodiacData = BaziCore.getZodiacYearBranch(solar, { Solar, Lunar });
    assert('Feb 4 2027: BaZi Year = 丁未', ec.getYear() === '丁未', `got ${ec.getYear()}`);
    assert('Feb 4 2027: Zodiac = Horse (午)', zodiacData.branch === '午', `got ${zodiacData.branch}`);
  })();

  // Born Feb 6, 2027 (Chinese New Year): Zodiac Goat (未)
  (function() {
    const solar = Solar.fromYmdHms(2027, 2, 6, 12, 0, 0);
    const zodiacData = BaziCore.getZodiacYearBranch(solar, { Solar, Lunar });
    assert('Feb 6 2027: Zodiac = Goat (未)', zodiacData.branch === '未', `got ${zodiacData.branch}`);
  })();

  // ============================================================
  // GROUP 4 — Strength scoring
  // ============================================================
  console.log('\n--- Group 4: Strength scoring ---');
  const strongMax = BaziCore.StrengthScorer.score({ year: '甲子', month: '甲子', day: '甲子', hour: '甲子' }, '甲').max;
  assert('4-pillar max score = 100', strongMax === 100, `got ${strongMax}`);
  const threeMax = BaziCore.StrengthScorer.score({ year: '甲子', month: '甲子', day: '甲子', hour: null }, '甲').max;
  assert('3-pillar max score = 81', threeMax === 81, `got ${threeMax}`);
  assert('Classify 55.0 as strong', BaziCore.StrengthScorer.classify(55.0, true) === 'strong');
  assert('Classify 54.9 as balanced', BaziCore.StrengthScorer.classify(54.9, true) === 'balanced');
  assert('Classify 40.0 as balanced', BaziCore.StrengthScorer.classify(40.0, true) === 'balanced');
  assert('Classify 39.9 as weak', BaziCore.StrengthScorer.classify(39.9, true) === 'weak');
  assert('Unknown time: 50% = uncertain', BaziCore.StrengthScorer.classify(50.0, false) === 'uncertain');

  // ============================================================
  // GROUP 5 — Base constants
  // ============================================================
  console.log('\n--- Group 5: Base constants ---');
  assert('STEMS has 10', BaziCore.STEMS.length === 10);
  assert('BRANCHES has 12', BaziCore.BRANCHES.length === 12);
  assert('甲 is wood + yang', BaziCore.STEM_ELEMENT['甲'] === 'wood' && BaziCore.STEM_YINYANG['甲'] === 'yang');
  assert('CLASH 子 = 午', BaziCore.CLASH['子'] === '午');

  // ============================================================
  // GROUP 6 — Luck Pillar direction
  // ============================================================
  console.log('\n--- Group 6: Luck Pillar direction ---');
  const testSolar = Solar.fromYmdHms(1990, 5, 15, 12, 0, 0);
  const lpMale = BaziCore.getLuckPillars(testSolar, 'male', { Solar, Lunar }, false);
  const lpFemale = BaziCore.getLuckPillars(testSolar, 'female', { Solar, Lunar }, false);
  const lpSkip = BaziCore.getLuckPillars(testSolar, 'skip', { Solar, Lunar }, false);
  const lpUnknown = BaziCore.getLuckPillars(testSolar, 'male', { Solar, Lunar }, true);
  
  assert('1990 (Yang year) + male = forward', lpMale.direction === 'forward');
  assert('1990 (Yang year) + female = reverse', lpFemale.direction === 'reverse');
  assert('Skip gender → suppressed', lpSkip.status === 'suppressed');
  assert('Unknown time → suppressed', lpUnknown.status === 'unknown_time');
  assert('Luck Pillar has 12 pillars (extended)', lpMale.pillars.length === 12, `got ${lpMale.pillars.length}`);

  // ============================================================
  // GROUP 7 — Data completeness
  // ============================================================
  console.log('\n--- Group 7: Data completeness ---');
  assert('BAZI_PROFILES.en has 40 keys', Object.keys(BAZI_PROFILES.en).length === 40);
  assert('ANNUAL_2027.en has 10 Day Masters', Object.keys(ANNUAL_2027.en).length === 10);
  assert('ZODIAC_PROFILES.en has 12 signs', Object.keys(ZODIAC_PROFILES.en).length === 12);
  assert('BRANCH_INTERACTIONS.en has 7 keys', Object.keys(BRANCH_INTERACTIONS.en).length === 7);
  assert('MASTERS_BLESSINGS.en has 4 variants',
    ['strong', 'weak', 'balanced', 'transitional'].every(k => MASTERS_BLESSINGS.en[k]));

  // ============================================================
  // GROUP 8 — Language purity (No Chinese in English)
  // ============================================================
  console.log('\n--- Group 8: Language purity ---');
  
  function hasChinese(str) {
    if (typeof str !== 'string') return false;
    return /[\u4e00-\u9fff]/.test(str);
  }

  let annualContamination = 0;
  Object.entries(ANNUAL_2027.en).forEach(([dm, data]) => {
    ['outlook', 'opportunities', 'cautions', 'guidance'].forEach(field => {
      if (data[field] && hasChinese(data[field])) {
        annualContamination++;
        console.log(`  ❌ ANNUAL_2027.en.${dm}.${field} has Chinese characters`);
      }
    });
  });
  assert('ANNUAL_2027.en has no Chinese characters', annualContamination === 0);

  let interactionContamination = 0;
  Object.entries(BRANCH_INTERACTIONS.en).forEach(([key, data]) => {
    if (data.title && hasChinese(data.title)) interactionContamination++;
    if (data.text && hasChinese(data.text)) interactionContamination++;
  });
  assert('BRANCH_INTERACTIONS.en has no Chinese characters', interactionContamination === 0);

  let zodiacContamination = 0;
  Object.entries(ZODIAC_PROFILES.en).forEach(([sign, data]) => {
    if (data.relationship && hasChinese(data.relationship)) zodiacContamination++;
  });
  assert('ZODIAC_PROFILES.en.relationship has no Chinese characters', zodiacContamination === 0);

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
    console.log('🎉 All tests passed. Stage 3+ verification complete.');
  }

  return { passed, failed, total: results.length, results };
})();
