// lib/bazi-tests.js
// v14 + Stage A1.1 Luck Pillar suite + Stage A1.2 TST/Sect/Unknown-Time & Branch Interaction tests.

(function(global) {
  'use strict';

  const results = [];
  function assert(name, cond, detail) {
    results.push({ name, pass: !!cond, skipped: false, detail });
    const mark = cond ? '✅' : '❌';
    console.log(`${mark} ${name}${detail ? ' — ' + detail : ''}`);
  }
  function note(name, detail) {
    results.push({ name, pass: true, skipped: true, detail });
    console.log(`ℹ️ [OBSERVED] ${name}${detail ? ' — ' + detail : ''}`);
  }

  console.log('\n===== STAGE A1 v14 + A1.1 + A1.2 LUCK PILLAR VERIFICATION TESTS =====\n');

  // ============================================================
  // GROUPS 1-8: 43 regression tests (preserved)
  // ============================================================
  console.log('--- Groups 1-8: Prior regression ---');

  [
    ['甲','丁','hurtingofficer','Hurting Officer'],
    ['乙','丁','eatinggod','Eating God'],
    ['丙','丁','robwealth','Rob Wealth'],
    ['丁','丁','friend','Friend'],
    ['戊','丁','directresource','Direct Resource'],
    ['己','丁','indirectresource','Indirect Resource'],
    ['庚','丁','directofficer','Direct Officer'],
    ['辛','丁','sevenkillings','Seven Killings'],
    ['壬','丁','directwealth','Direct Wealth'],
    ['癸','丁','indirectwealth','Indirect Wealth']
  ].forEach(([dm, target, expKey, expName]) => {
    const actualKey = BaziCore.getTenGod(dm, target);
    assert(`Ten God: ${dm}→${target} = ${expName}`, actualKey === expKey, `got ${actualKey}`);
  });

  (function() {
    const ec = Solar.fromYmdHms(2000,1,1,12,0,0).getLunar().getEightChar();
    assert('2000-01-01 Year 己卯', ec.getYear() === '己卯', `got ${ec.getYear()}`);
    assert('2000-01-01 Day 戊午', ec.getDay() === '戊午', `got ${ec.getDay()}`);
  })();
  (function() {
    const ec = Solar.fromYmdHms(1984,2,2,12,0,0).getLunar().getEightChar();
    assert('1984-02-02 before Li Chun 癸亥', ec.getYear() === '癸亥', `got ${ec.getYear()}`);
  })();
  (function() {
    const ec = Solar.fromYmdHms(1984,2,5,12,0,0).getLunar().getEightChar();
    assert('1984-02-05 after Li Chun 甲子', ec.getYear() === '甲子', `got ${ec.getYear()}`);
  })();
  (function() {
    const b = Solar.fromYmdHms(2027,2,4,9,45,0).getLunar().getEightChar();
    const a = Solar.fromYmdHms(2027,2,4,9,47,0).getLunar().getEightChar();
    assert('2027-02-04 09:45 丙午', b.getYear() === '丙午', `got ${b.getYear()}`);
    assert('2027-02-04 09:47 丁未', a.getYear() === '丁未', `got ${a.getYear()}`);
  })();

  (function() {
    const s = Solar.fromYmdHms(2027,2,4,12,0,0);
    const ec = s.getLunar().getEightChar();
    const z = BaziCore.getZodiacYearBranch(s);
    assert('Feb 4 2027 BaZi Year 丁未', ec.getYear() === '丁未', `got ${ec.getYear()}`);
    assert('Feb 4 2027 Zodiac 午', z.branch === '午', `got ${z.branch}`);
  })();
  (function() {
    const z = BaziCore.getZodiacYearBranch(Solar.fromYmdHms(2027,2,6,12,0,0));
    assert('Feb 6 2027 Zodiac 未', z.branch === '未', `got ${z.branch}`);
  })();

  const s4 = BaziCore.StrengthScorer;
  assert('4-pillar max = 100', s4.score({year:'甲子',month:'甲子',day:'甲子',hour:'甲子'},'甲').max === 100);
  assert('3-pillar max = 81', s4.score({year:'甲子',month:'甲子',day:'甲子',hour:null},'甲').max === 81);
  assert('Classify 55 strong', s4.classify(55,true) === 'strong');
  assert('Classify 54.9 balanced', s4.classify(54.9,true) === 'balanced');
  assert('Classify 40 balanced', s4.classify(40,true) === 'balanced');
  assert('Classify 39.9 weak', s4.classify(39.9,true) === 'weak');
  assert('Unknown 50% uncertain', s4.classify(50,false) === 'uncertain');

  (function() {
    const outputMonthScore = s4.score({ year: '庚申', month: '庚午', day: '甲申', hour: '庚申' }, '甲');
    assert('StrengthScorer output month branch awards 0 (not 12): earned=9, max=100',
      outputMonthScore.earned === 9 && outputMonthScore.max === 100 && outputMonthScore.norm === 9,
      `got earned=${outputMonthScore.earned}, max=${outputMonthScore.max}, norm=${outputMonthScore.norm}`);

    const supportMonthNoClash = s4.score({ year: '庚戌', month: '庚寅', day: '甲戌', hour: '庚戌' }, '甲');
    assert('StrengthScorer supporting month branch awards 40: earned=40, max=100',
      supportMonthNoClash.earned === 40 && supportMonthNoClash.max === 100 && supportMonthNoClash.norm === 40,
      `got earned=${supportMonthNoClash.earned}, max=${supportMonthNoClash.max}, norm=${supportMonthNoClash.norm}`);
  })();

  assert('STEMS = 10', BaziCore.STEMS.length === 10);
  assert('BRANCHES = 12', BaziCore.BRANCHES.length === 12);
  assert('甲 wood', BaziCore.STEM_ELEMENT['甲'] === 'wood');
  assert('CLASH 子午', BaziCore.CLASH['子'] === '午');

  (function() {
    const t = Solar.fromYmdHms(1990,5,15,12,0,0);
    const lpM = BaziCore.getLuckPillars(t,'male',{Solar,Lunar},false);
    const lpF = BaziCore.getLuckPillars(t,'female',{Solar,Lunar},false);
    const lpS = BaziCore.getLuckPillars(t,'skip',{Solar,Lunar},false);
    const lpU = BaziCore.getLuckPillars(t,'male',{Solar,Lunar},true);
    assert('1990 male forward', lpM.direction === 'forward');
    assert('1990 female reverse', lpF.direction === 'reverse');
    assert('Skip suppressed', lpS.status === 'suppressed');
    assert('Unknown suppressed', lpU.status === 'unknown_time');
    assert('12 pillars', lpM.pillars.length === 12, `got ${lpM.pillars.length}`);
  })();

  assert('BAZI_PROFILES.en = 40', Object.keys(BAZI_PROFILES.en).length === 40);
  assert('ANNUAL_2027.en = 10', Object.keys(ANNUAL_2027.en).length === 10);
  assert('ZODIAC_PROFILES.en = 12', Object.keys(ZODIAC_PROFILES.en).length === 12);
  assert('BRANCH_INTERACTIONS.en = 7', Object.keys(BRANCH_INTERACTIONS.en).length === 7);
  assert('MASTERS_BLESSINGS.en = 4', ['strong','weak','balanced','uncertain'].every(k => MASTERS_BLESSINGS.en[k]));

  function hasChinese(str) { return typeof str === 'string' && /[\u4e00-\u9fff]/.test(str); }
  let ac = 0;
  Object.entries(ANNUAL_2027.en).forEach(([dm, d]) => ['outlook','opportunities','cautions','guidance'].forEach(f => { if (d[f] && hasChinese(d[f])) ac++; }));
  assert('ANNUAL_2027.en: no Chinese', ac === 0);
  let ic = 0;
  Object.values(BRANCH_INTERACTIONS.en).forEach(d => { if (d.title && hasChinese(d.title)) ic++; if (d.text && hasChinese(d.text)) ic++; });
  assert('BRANCH_INTERACTIONS.en: no Chinese', ic === 0);
  let zc = 0;
  Object.values(ZODIAC_PROFILES.en).forEach(d => { if (d.relationship && hasChinese(d.relationship)) zc++; });
  assert('ZODIAC_PROFILES.en: no Chinese', zc === 0);

  // ============================================================
  // GROUP 9: TST math (preserved)
  // ============================================================
  console.log('\n--- Group 9: True Solar Time (11) ---');

  (function() {
    const city = { longitude: 103.82, baseline_utc_offset: 8 };
    const date = new Date(Date.UTC(2027,1,4));
    const off = BaziCore.getSolarTimeOffset(103.82, city, date);
    assert('A1.1a Longitude correction = -64.72',
      Math.abs(off.longitudeCorrection - (-64.72)) < 0.1, `got ${off.longitudeCorrection.toFixed(2)}`);
  })();

  [
    { date: new Date(Date.UTC(2027,1,11)), expected: -14.2, label: 'Feb 11' },
    { date: new Date(Date.UTC(2027,4,14)), expected: 3.7,   label: 'May 14' },
    { date: new Date(Date.UTC(2027,6,26)), expected: -6.5,  label: 'Jul 26' },
    { date: new Date(Date.UTC(2027,8,1)),  expected: 0.5,   label: 'Sep 1' },
    { date: new Date(Date.UTC(2027,10,3)), expected: 16.5,  label: 'Nov 3' }
  ].forEach(d => {
    const eot = BaziCore.getEquationOfTime(d.date);
    assert(`A1.1b EoT ${d.label}: ±1 of ${d.expected}`,
      Math.abs(eot - d.expected) < 1.0, `got ${eot.toFixed(2)}`);
  });

  (function() {
    const city = { longitude: 103.82, baseline_utc_offset: 8 };
    const date = new Date(Date.UTC(2027,1,4));
    const off = BaziCore.getSolarTimeOffset(103.82, city, date);
    assert('A1.2 Singapore Feb 4 ~ -79',
      Math.abs(off.total - (-79)) < 2, `got ${off.total.toFixed(2)}`);
  })();

  (function() {
    const city = { longitude: 103.82, baseline_utc_offset: 8 };
    const date = new Date(Date.UTC(2027,1,4));
    const orig = Solar.fromYmdHms(2027,2,4,0,30,0);
    const adj = BaziCore.applyTST(orig, city, date);
    assert('A1.3 Prev-day: 00:30 → 23:11 prev',
      adj.getDay() === 3 && adj.getHour() === 23 && Math.abs(adj.getMinute() - 11) < 2,
      `got ${adj.getDay()} ${adj.getHour()}:${adj.getMinute()}`);
  })();

  (function() {
    const city = { longitude: 139.69, baseline_utc_offset: 9 };
    const date = new Date(Date.UTC(2027,1,4));
    const orig = Solar.fromYmdHms(2027,2,4,23,58,0);
    const adj = BaziCore.applyTST(orig, city, date);
    assert('A1.4 Next-day: 23:58 → 00:02 next',
      adj.getDay() === 5 && adj.getHour() === 0 && Math.abs(adj.getMinute() - 3) < 2,
      `got ${adj.getDay()} ${adj.getHour()}:${adj.getMinute()}`);
  })();

  (function() {
    const city = { longitude: 103.82, baseline_utc_offset: 8 };
    const date = new Date(Date.UTC(2027,1,4,12,0,0));
    const expectedOffSec = BaziCore.getSolarTimeOffset(103.82, city, date).total * 60;
    const charts = BaziCore.getUnknownTimeCharts(2027, 2, 4, 1, city, true);
    assert('A1.17a Unknown-time returns charts', charts.length > 0, `got ${charts.length}`);
    if (charts.length > 0 && charts[0]._meta) {
      const actualOffSec = charts[0]._meta.tstOffsetSec;
      assert('A1.17b _meta.tstOffsetSec matches getSolarTimeOffset',
        Math.abs(actualOffSec - expectedOffSec) < 1,
        `expected ${expectedOffSec.toFixed(1)}, got ${actualOffSec.toFixed(1)}`);
    } else {
      assert('A1.17b _meta.tstOffsetSec matches getSolarTimeOffset', false, '_meta missing');
    }
  })();

  // ============================================================
  // GROUP 10: Zi Hour (A1.5, A1.6, A1.7, A1.7b)
  // ============================================================
  console.log('\n--- Group 10: Zi Hour (4) ---');

  (function() {
    const s = Solar.fromYmdHms(2027,2,4,23,30,0);
    const ec1 = BaziCore.calculateEightChar(s,1).ec;
    const ec2 = BaziCore.calculateEightChar(s,2).ec;
    assert('A1.5 23:30 sect1 vs sect2 different Day',
      ec1.getDay() !== ec2.getDay(), `${ec1.getDay()} vs ${ec2.getDay()}`);
  })();
  (function() {
    const s = Solar.fromYmdHms(2027,2,4,22,59,0);
    const ec1 = BaziCore.calculateEightChar(s,1).ec;
    const ec2 = BaziCore.calculateEightChar(s,2).ec;
    assert('A1.6 22:59 both sects agree',
      ec1.getDay() === ec2.getDay(), `${ec1.getDay()} vs ${ec2.getDay()}`);
  })();
  (function() {
    const s = Solar.fromYmdHms(2027,2,5,0,15,0);
    const ec1 = BaziCore.calculateEightChar(s,1).ec;
    const ec2 = BaziCore.calculateEightChar(s,2).ec;
    assert('A1.7 00:15 after midnight both sects share same Day Pillar',
      ec1.getDay() === ec2.getDay() && ec1.getDay() === '乙卯',
      `sect1=${ec1.getDay()}, sect2=${ec2.getDay()}`);
  })();
  (function() {
    const s = Solar.fromYmdHms(2027,2,5,23,30,0);
    const ec1 = BaziCore.calculateEightChar(s,1).ec;
    const ec2 = BaziCore.calculateEightChar(s,2).ec;
    assert('A1.7b 23:30 late-Zi boundary: sect1 advances Day Pillar while sect2 keeps current day',
      ec1.getDay() !== ec2.getDay(), `sect1=${ec1.getDay()}, sect2=${ec2.getDay()}`);
  })();

  // ============================================================
  // GROUP 11: Unknown-time segmentation & boundary checks
  // ============================================================
  console.log('\n--- Group 11: Unknown time ---');

  const scenarios = [
    { name: 'No TST 1990-05-15', year: 1990, month: 5, day: 15, city: null, useTST: false, sect: 1 },
    { name: 'SG TST 2027-02-10', year: 2027, month: 2, day: 10, city: { longitude: 103.82, baseline_utc_offset: 8 }, useTST: true, sect: 1 },
    { name: 'Tokyo TST 2027-02-04', year: 2027, month: 2, day: 4, city: { longitude: 139.69, baseline_utc_offset: 9 }, useTST: true, sect: 1 },
    { name: 'SG TST Li Chun 2027-02-04', year: 2027, month: 2, day: 4, city: { longitude: 103.82, baseline_utc_offset: 8 }, useTST: true, sect: 1 }
  ];

  (function() {
    const charts = BaziCore.getUnknownTimeCharts(1990, 5, 15, 1);
    assert('A1.8a 1990-05-15 no TST: 2 charts', charts.length === 2, `got ${charts.length}`);
    let total = 0;
    charts.forEach(c => c.intervals.forEach(iv => total += (iv.endSec - iv.startSec)));
    assert('A1.8b 1990-05-15 intervals sum to 86400', Math.abs(total - 86400) < 5, `got ${total}`);
  })();

  (function() {
    const liChun = Solar.fromYmd(2027,2,4).getLunar().getJieQiTable()['立春'];
    assert('A1.9a Li Chun 2027 found in library table', !!liChun, liChun ? liChun.toYmdHms() : 'missing Li Chun in library');
    if (liChun) {
      const hhmmss = `${String(liChun.getHour()).padStart(2,'0')}:${String(liChun.getMinute()).padStart(2,'0')}:${String(liChun.getSecond()).padStart(2,'0')}`;
      console.log(`  (Li Chun 2027 from library: ${hhmmss})`);
      const charts = BaziCore.getUnknownTimeCharts(2027, 2, 4, 1);
      assert('A1.9b Li Chun 2027 no TST: 3 charts', charts.length === 3, `got ${charts.length}`);
    }
  })();

  (function() {
    const city = { longitude: 103.82, baseline_utc_offset: 8 };
    const charts = BaziCore.getUnknownTimeCharts(2027, 2, 4, 1, city, true);
    assert('A1.10a Li Chun 2027 TST SG: >= 3 charts', charts.length >= 3, `got ${charts.length}`);

    const targetJieSec = 11 * 3600 + 5 * 60;
    let matchedJieSec = null;
    charts.forEach(c => c.intervals.forEach(iv => {
      if (Math.abs(iv.startSec - targetJieSec) < 180) matchedJieSec = iv.startSec;
      else if (Math.abs(iv.endSec - targetJieSec) < 180) matchedJieSec = iv.endSec;
    }));
    assert('A1.10b Jie boundary near 11:05 local present',
      matchedJieSec !== null,
      matchedJieSec !== null ? `matched at ${matchedJieSec}s (target ${targetJieSec}s)` : `FAILED: no boundary within 180s of ${targetJieSec}s`);

    const targetPrevZiSec = 19 * 60;
    let matchedPrevZiSec = null;
    charts.forEach(c => c.intervals.forEach(iv => {
      if (Math.abs(iv.startSec - targetPrevZiSec) < 180) matchedPrevZiSec = iv.startSec;
      else if (Math.abs(iv.endSec - targetPrevZiSec) < 180) matchedPrevZiSec = iv.endSec;
    }));
    assert('A1.10c Prev-TST-day 23:00 near 00:19 local present',
      matchedPrevZiSec !== null,
      matchedPrevZiSec !== null ? `matched at ${matchedPrevZiSec}s (target ${targetPrevZiSec}s)` : `FAILED: no boundary within 180s of ${targetPrevZiSec}s`);
  })();

  (function() {
    const charts = BaziCore.getUnknownTimeCharts(1990, 5, 15, 1);
    let allHourNull = true;
    let allNoEc = true;
    charts.forEach(c => {
      if (c.hour !== null) allHourNull = false;
      if (c.hourUnavailable !== true) allHourNull = false;
      if ('ec' in c) allNoEc = false;
    });
    assert('A1.18a Unknown-time charts: hour=null, hourUnavailable=true', allHourNull, `checked ${charts.length}`);
    assert('A1.18b Unknown-time charts: no ec property', allNoEc, `checked ${charts.length}`);
  })();

  scenarios.forEach(sc => {
    const charts = BaziCore.getUnknownTimeCharts(sc.year, sc.month, sc.day, sc.sect, sc.city, sc.useTST);
    assert(`A1.10d [${sc.name}] returns at least one unknown-time chart`, charts.length >= 1, `got ${charts.length}`);
    const allIntervals = charts.flatMap(c => c.intervals).sort((a, b) => a.startSec - b.startSec);
    assert(`A1.11 [${sc.name}] first interval starts at 0`,
      allIntervals.length > 0 && Math.abs(allIntervals[0].startSec - 0) < 1,
      allIntervals.length ? `got ${allIntervals[0].startSec}` : 'FAILED: no intervals');
    assert(`A1.12 [${sc.name}] last interval ends at 86400`,
      allIntervals.length > 0 && Math.abs(allIntervals[allIntervals.length-1].endSec - 86400) < 1,
      allIntervals.length ? `got ${allIntervals[allIntervals.length-1].endSec}` : 'FAILED: no intervals');
    let ok = true;
    for (let i = 1; i < allIntervals.length; i++) {
      if (Math.abs(allIntervals[i].startSec - allIntervals[i-1].endSec) > 1) { ok = false; break; }
    }
    assert(`A1.13 [${sc.name}] intervals contiguous`, ok, `count=${allIntervals.length}`);
    const allPositive = allIntervals.every(iv => iv.endSec - iv.startSec > 0);
    assert(`A1.14 [${sc.name}] intervals positive duration`, allPositive,
      `${allIntervals.filter(iv => iv.endSec - iv.startSec <= 0).length} non-positive`);
  });

  scenarios.forEach(sc => {
    const charts = BaziCore.getUnknownTimeCharts(sc.year, sc.month, sc.day, sc.sect, sc.city, sc.useTST);
    let totalIntervals = 0;
    let intervalsWithAtLeastOneSample = 0;
    let intervalsWithNoSamples = 0;
    let intervalsWithAtLeastTwoSamples = 0;
    let intervalsStabilityVerified = 0;
    let intervalsInsufficientlyTestable = 0;
    let totalSuccessfulCalculations = 0;
    let pillarsConsistent = true;
    let pillarsMatchStored = true;

    charts.forEach(c => {
      const localStartMs = c._meta.localStartMs;
      const tstOffsetMs = c._meta.tstOffsetSec * 1000;
      c.intervals.forEach(iv => {
        totalIntervals++;
        const firstInt = Math.floor(iv.startSec) + 1;
        const lastInt = Math.ceil(iv.endSec) - 1;
        const validLocalSecs = [];
        for (let s = firstInt; s <= lastInt; s++) {
          if (s > iv.startSec && s < iv.endSec) validLocalSecs.push(s);
        }
        if (validLocalSecs.length === 0) { intervalsWithNoSamples++; return; }
        let selectedLocalSecs;
        if (validLocalSecs.length === 1) selectedLocalSecs = [validLocalSecs[0]];
        else if (validLocalSecs.length === 2) selectedLocalSecs = [validLocalSecs[0], validLocalSecs[1]];
        else {
          const mid = validLocalSecs[Math.floor(validLocalSecs.length / 2)];
          selectedLocalSecs = [validLocalSecs[0], mid, validLocalSecs[validLocalSecs.length - 1]];
        }
        const uniqueLocalSecs = [...new Set(selectedLocalSecs)];
        intervalsWithAtLeastOneSample++;
        if (uniqueLocalSecs.length >= 2) intervalsWithAtLeastTwoSamples++;
        const tstStartMs = localStartMs + iv.startSec * 1000 + tstOffsetMs;
        const tstEndMs = localStartMs + iv.endSec * 1000 + tstOffsetMs;
        const pillars = [];
        const acceptedLocalSecs = [];
        uniqueLocalSecs.forEach(localSec => {
          const tstMsFloat = localStartMs + localSec * 1000 + tstOffsetMs;
          const tstDate = new Date(tstMsFloat);
          const ecYear = tstDate.getUTCFullYear();
          const ecMonth = tstDate.getUTCMonth() + 1;
          const ecDay = tstDate.getUTCDate();
          const ecHour = tstDate.getUTCHours();
          const ecMin = tstDate.getUTCMinutes();
          const ecSec = tstDate.getUTCSeconds();
          const effectiveMs = Date.UTC(ecYear, ecMonth - 1, ecDay, ecHour, ecMin, ecSec);
          if (!(effectiveMs > tstStartMs && effectiveMs < tstEndMs)) return;
          acceptedLocalSecs.push(localSec);
          const sol = Solar.fromYmdHms(ecYear, ecMonth, ecDay, ecHour, ecMin, ecSec);
          const ec = sol.getLunar().getEightChar();
          ec.setSect(sc.sect);
          const pStr = `${ec.getYear()}|${ec.getMonth()}|${ec.getDay()}`;
          pillars.push(pStr);
          totalSuccessfulCalculations++;
          if (ec.getYear() !== c.year || ec.getMonth() !== c.month || ec.getDay() !== c.day) pillarsMatchStored = false;
        });
        if (acceptedLocalSecs.length === 0) {
          intervalsWithAtLeastOneSample--;
          intervalsWithNoSamples++;
          if (uniqueLocalSecs.length >= 2) intervalsWithAtLeastTwoSamples--;
          return;
        }
        if (acceptedLocalSecs.length >= 2) {
          if (!pillars.every(p => p === pillars[0])) pillarsConsistent = false;
          else intervalsStabilityVerified++;
        } else {
          intervalsInsufficientlyTestable++;
        }
      });
    });

    const summary = `${totalIntervals} total | ${intervalsWithAtLeastOneSample} sampled | ${intervalsWithNoSamples} unsampled | ${intervalsWithAtLeastTwoSamples} ≥2 | ${intervalsStabilityVerified} stability-verified | ${intervalsInsufficientlyTestable} insufficient | ${totalSuccessfulCalculations} calcs`;
    assert(`A1.15a [${sc.name}] no intervals with zero valid samples`, intervalsWithNoSamples === 0, summary);
    assert(`A1.15b [${sc.name}] pillars consistent where stability-verifiable`, pillarsConsistent, summary);
    assert(`A1.15c [${sc.name}] samples match stored year/month/day`, pillarsMatchStored, summary);
    assert(`A1.15d [${sc.name}] at least one successful calc performed`, totalSuccessfulCalculations > 0, summary);

    const isNonNegInt = Number.isInteger(intervalsInsufficientlyTestable) && intervalsInsufficientlyTestable >= 0;
    const samplePartitionOk = (intervalsWithAtLeastTwoSamples + intervalsInsufficientlyTestable) === intervalsWithAtLeastOneSample;
    const totalPartitionOk = (intervalsWithNoSamples + intervalsWithAtLeastOneSample) === totalIntervals;
    assert(`A1.15e [${sc.name}] sample counters non-negative integer & reconcile with totalIntervals`,
      isNonNegInt && samplePartitionOk && totalPartitionOk,
      `${summary} | isNonNegInt=${isNonNegInt}, samplePartitionOk=${samplePartitionOk}, totalPartitionOk=${totalPartitionOk}`);

    assert(`A1.15f [${sc.name}] stability-verified ≤ intervals with ≥2 samples`,
      intervalsStabilityVerified <= intervalsWithAtLeastTwoSamples,
      `verified=${intervalsStabilityVerified}, eligible=${intervalsWithAtLeastTwoSamples}`);
  });

  (function() {
    const charts = BaziCore.getUnknownTimeCharts(1990, 5, 15, 2);
    assert('A1.19a sect 2 unknown-time returns charts', charts.length > 0, `got ${charts.length}`);
    let allSect2 = true;
    charts.forEach(c => { if (c._meta.sect !== 2) allSect2 = false; });
    assert('A1.19b _meta.sect === 2 for all charts', allSect2, `checked ${charts.length}`);
  })();

  (function() {
    const timeSec = 23 * 3600 + 30 * 60;
    const c1 = BaziCore.getUnknownTimeCharts(1990, 5, 15, 1);
    const c2 = BaziCore.getUnknownTimeCharts(1990, 5, 15, 2);
    const chart1 = c1.find(c => c.intervals.some(iv => iv.startSec <= timeSec && timeSec < iv.endSec));
    const chart2 = c2.find(c => c.intervals.some(iv => iv.startSec <= timeSec && timeSec < iv.endSec));
    assert('A1.20a Chart found for 23:30 (sect 1 and 2)',
      !!chart1 && !!chart2,
      `sect1=${chart1 ? chart1.day : 'MISSING'}, sect2=${chart2 ? chart2.day : 'MISSING'}`);
    if (chart1 && chart2) {
      assert('A1.20b 23:30 Day pillar differs between sect1 and sect2',
        chart1.day !== chart2.day, `${chart1.day} vs ${chart2.day}`);
      const sol = Solar.fromYmdHms(1990, 5, 15, 23, 30, 0);
      const ec1 = sol.getLunar().getEightChar(); ec1.setSect(1);
      const ec2 = sol.getLunar().getEightChar(); ec2.setSect(2);
      assert('A1.20c sect 1 stored day matches independent calc',
        chart1.day === ec1.getDay(), `stored ${chart1.day}, calc ${ec1.getDay()}`);
      assert('A1.20d sect 2 stored day matches independent calc',
        chart2.day === ec2.getDay(), `stored ${chart2.day}, calc ${ec2.getDay()}`);
    }
  })();

  function checkIntervalChain(intervals) {
    const eps = 1e-6;
    if (!Array.isArray(intervals) || intervals.length === 0) {
      return { ok: false, reason: 'empty intervals' };
    }
    const sorted = intervals.slice().sort((a, b) => a.startSec - b.startSec);
    if (Math.abs(sorted[0].startSec - 0) >= eps) {
      return { ok: false, reason: `first startSec=${sorted[0].startSec} != 0` };
    }
    const lastEnd = sorted[sorted.length - 1].endSec;
    if (Math.abs(lastEnd - 86400) >= eps) {
      return { ok: false, reason: `last endSec=${lastEnd} != 86400` };
    }
    for (let i = 0; i < sorted.length; i++) {
      const iv = sorted[i];
      if (!(iv.endSec - iv.startSec > eps)) {
        return { ok: false, reason: `non-positive duration at index ${i}: [${iv.startSec}, ${iv.endSec}]` };
      }
      if (i > 0 && Math.abs(iv.startSec - sorted[i - 1].endSec) >= eps) {
        return { ok: false, reason: `discontinuity between index ${i - 1} (end=${sorted[i - 1].endSec}) and ${i} (start=${iv.startSec})` };
      }
    }
    return { ok: true, reason: `ok (${sorted.length} intervals, [0, 86400])` };
  }

  function detectConvertedLiChunSplit(y, m, d, charts) {
    const liChunSolar = Solar.fromYmd(y, m, d).getLunar().getJieQiTable()['立春'];
    if (!liChunSolar) return false;
    const sameDate = liChunSolar.getYear() === y && liChunSolar.getMonth() === m && liChunSolar.getDay() === d;
    if (!sameDate || !Array.isArray(charts) || charts.length === 0) return false;
    const localStartMs = charts[0]._meta.localStartMs;
    const tstOffsetMs = charts[0]._meta.tstOffsetSec * 1000;
    const liChunUtcMs = Date.UTC(
      liChunSolar.getYear(),
      liChunSolar.getMonth() - 1,
      liChunSolar.getDay(),
      liChunSolar.getHour(),
      liChunSolar.getMinute(),
      liChunSolar.getSecond()
    );
    const liChunLocalSec = (liChunUtcMs - localStartMs - tstOffsetMs) / 1000;
    if (!(liChunLocalSec > 0 && liChunLocalSec < 86400)) return false;
    const allIv = charts.flatMap(c => c.intervals || []);
    return allIv.length > 1 && allIv.some(iv =>
      Math.abs(iv.startSec - liChunLocalSec) < 300 || Math.abs(iv.endSec - liChunLocalSec) < 300
    );
  }

  (function() {
    const c1 = BaziCore.getUnknownTimeCharts(1990, 5, 15, 1);
    const c2 = BaziCore.getUnknownTimeCharts(1990, 5, 15, 2);
    assert('A1.21a Standard day unknown-time chart counts match sect semantics (sect1=2, sect2=1)',
      c1.length === 2 && c2.length === 1, `sect1=${c1.length}, sect2=${c2.length}`);

    const keys1 = c1.map(c => `${c.year}|${c.month}|${c.day}`);
    const keys2 = c2.map(c => `${c.year}|${c.month}|${c.day}`);
    const unique1 = new Set(keys1).size === keys1.length;
    const unique2 = new Set(keys2).size === keys2.length;
    assert('A1.21b No duplicate chart keys', unique1 && unique2, `sect1 dup=${!unique1}, sect2 dup=${!unique2}`);

    const iv1 = c1.flatMap(c => c.intervals);
    const iv2 = c2.flatMap(c => c.intervals);
    const chain1 = checkIntervalChain(iv1);
    const chain2 = checkIntervalChain(iv2);
    assert('A1.21c[sect1] Intervals start at 0, end at 86400, positive duration, exact contiguity',
      chain1.ok, chain1.reason);
    assert('A1.21c[sect2] Intervals start at 0, end at 86400, positive duration, exact contiguity',
      chain2.ok, chain2.reason);
  })();

  // ============================================================
  // GROUP 12: Stage A1.1 getLuckPillars() Strengthened Suite
  // ============================================================
  console.log('\n--- Group 12: Stage A1.1 Luck Pillars ---');

  const EXPECTED_KEYS = ['status','direction','startingAgeYears','pillars','currentIn2027','transition2027','message'];
  function hasExactKeys(obj) {
    return obj && EXPECTED_KEYS.every(k => Object.prototype.hasOwnProperty.call(obj, k));
  }

  (function() {
    const yangSolar = Solar.fromYmdHms(1990, 5, 15, 12, 0, 0);
    const yinSolar  = Solar.fromYmdHms(1991, 5, 15, 12, 0, 0);

    const ym = BaziCore.getLuckPillars(yangSolar, 'male', { Solar, Lunar }, false, 1);
    const yf = BaziCore.getLuckPillars(yangSolar, 'female', { Solar, Lunar }, false, 1);
    const xm = BaziCore.getLuckPillars(yinSolar, 'male', { Solar, Lunar }, false, 1);
    const xf = BaziCore.getLuckPillars(yinSolar, 'female', { Solar, Lunar }, false, 1);

    assert('A1.1-1a Yang + male = forward', ym.status === 'ok' && ym.direction === 'forward' && hasExactKeys(ym));
    assert('A1.1-1b Yang + female = reverse', yf.status === 'ok' && yf.direction === 'reverse' && hasExactKeys(yf));
    assert('A1.1-1c Yin + male = reverse', xm.status === 'ok' && xm.direction === 'reverse' && hasExactKeys(xm));
    assert('A1.1-1d Yin + female = forward', xf.status === 'ok' && xf.direction === 'forward' && hasExactKeys(xf));
  })();

  (function() {
    const s = Solar.fromYmdHms(1990, 5, 15, 12, 0, 0);
    const r1 = BaziCore.getLuckPillars(s, 'male', { Solar, Lunar }, false, 1);
    const r2 = BaziCore.getLuckPillars(s, 'male', { Solar, Lunar }, false, 2);
    const rDefault = BaziCore.getLuckPillars(s, 'male', { Solar, Lunar }, false);

    assert('A1.1-2a Default sect equals sect=1', rDefault.startingAgeYears === r1.startingAgeYears && rDefault.direction === r1.direction);
    assert('A1.1-2b Sect 1 and Sect 2 return status=ok and 12 pillars', r1.status === 'ok' && r2.status === 'ok' && r1.pillars.length === 12 && r2.pillars.length === 12);
    assert('A1.1-2c Sect 1 and Sect 2 startingAgeYears are finite positive numbers', typeof r1.startingAgeYears === 'number' && r1.startingAgeYears > 0 && typeof r2.startingAgeYears === 'number' && r2.startingAgeYears > 0);
  })();

  (function() {
    const s = Solar.fromYmdHms(1990, 5, 15, 12, 0, 0);
    const u = BaziCore.getLuckPillars(s, 'male', { Solar, Lunar }, true, 1);
    const sk = BaziCore.getLuckPillars(s, 'skip', { Solar, Lunar }, false, 1);
    const om1 = BaziCore.getLuckPillars(s, '', { Solar, Lunar }, false, 1);
    const om2 = BaziCore.getLuckPillars(s, null, { Solar, Lunar }, false, 1);
    const om3 = BaziCore.getLuckPillars(s, undefined, { Solar, Lunar }, false, 1);
    const badG1 = BaziCore.getLuckPillars(s, 'other', { Solar, Lunar }, false, 1);
    const badG2 = BaziCore.getLuckPillars(s, 'MALE', { Solar, Lunar }, false, 1);
    const badS1 = BaziCore.getLuckPillars(s, 'male', { Solar, Lunar }, false, 0);
    const badS2 = BaziCore.getLuckPillars(s, 'male', { Solar, Lunar }, false, 3);
    const badS3 = BaziCore.getLuckPillars(s, 'male', { Solar, Lunar }, false, '1');
    const badSolar1 = BaziCore.getLuckPillars(null, 'male', { Solar, Lunar }, false, 1);
    const badSolar2 = BaziCore.getLuckPillars({}, 'male', { Solar, Lunar }, false, 1);

    assert('A1.1-3a Unknown time returns status=unknown_time', u.status === 'unknown_time' && u.pillars.length === 0 && hasExactKeys(u));
    assert('A1.1-3b Skipped and omitted genders return status=suppressed',
      sk.status === 'suppressed' && om1.status === 'suppressed' && om2.status === 'suppressed' && om3.status === 'suppressed');
    assert('A1.1-3c Invalid non-empty genders return status=error', badG1.status === 'error' && badG2.status === 'error');
    assert('A1.1-3d Invalid sects return status=error', badS1.status === 'error' && badS2.status === 'error' && badS3.status === 'error');
    assert('A1.1-3e Null birthSolar suppressed; non-Solar object errors', badSolar1.status === 'suppressed' && badSolar2.status === 'error');
  })();

  (function() {
    const s = Solar.fromYmdHms(1990, 5, 15, 12, 0, 0);
    const fwd = BaziCore.getLuckPillars(s, 'male', { Solar, Lunar }, false, 1);
    const rev = BaziCore.getLuckPillars(s, 'female', { Solar, Lunar }, false, 1);

    const rawDaYun = s.getLunar().getEightChar().getYun(1, 1).getDaYun(13);
    const preLuckGz = rawDaYun && rawDaYun[0] ? rawDaYun[0].getGanZhi() : null;
    assert('A1.1-4a Pre-luck DaYun[0] is excluded and 12 actual pillars are returned',
      fwd.pillars.length === 12 && preLuckGz === '' &&
      fwd.pillars.every(p => typeof p.stem === 'string' && p.stem.length === 1 && typeof p.branch === 'string' && p.branch.length === 1 && typeof p.startAge === 'number' && typeof p.startMs === 'number' && !Number.isNaN(p.startMs)),
      `preLuckGanZhi="${preLuckGz}", count=${fwd.pillars.length}`);

    const ageStepOk = fwd.pillars.every((p, idx) => Math.abs(p.startAge - (fwd.startingAgeYears + idx * 10)) < 1e-9);
    assert('A1.1-4b startAge equals startingAgeYears + idx * 10 for all 12 pillars', ageStepOk);

    const monoOk = fwd.pillars.every((p, idx) => idx === 0 || p.startMs > fwd.pillars[idx - 1].startMs);
    assert('A1.1-4c startMs strictly increases across all 12 pillars', monoOk);

    const ec = s.getLunar().getEightChar();
    const mStemIdx = BaziCore.STEMS.indexOf(ec.getMonth()[0]);
    const mBranchIdx = BaziCore.BRANCHES.indexOf(ec.getMonth()[1]);

    const fwdSeqMatch = fwd.pillars.every((p, idx) => {
      const expS = BaziCore.STEMS[(mStemIdx + (idx + 1)) % 10];
      const expB = BaziCore.BRANCHES[(mBranchIdx + (idx + 1)) % 12];
      return p.stem === expS && p.branch === expB;
    });
    const revSeqMatch = rev.pillars.every((p, idx) => {
      const expS = BaziCore.STEMS[(((mStemIdx - (idx + 1)) % 10) + 10) % 10];
      const expB = BaziCore.BRANCHES[(((mBranchIdx - (idx + 1)) % 12) + 12) % 12];
      return p.stem === expS && p.branch === expB;
    });

    assert('A1.1-4d Full 12-pillar forward GanZhi sequence matches +1 step progression', fwdSeqMatch);
    assert('A1.1-4e Full 12-pillar reverse GanZhi sequence matches -1 step progression', revSeqMatch);
  })();

  (function() {
    const y0 = Date.UTC(2027, 0, 1);
    const y1 = Date.UTC(2028, 0, 1);

    const s1990 = Solar.fromYmdHms(1990, 5, 15, 12, 0, 0);
    const r1990 = BaziCore.getLuckPillars(s1990, 'male', { Solar, Lunar }, false, 1);

    const full1990Report = {
      status: r1990.status,
      direction: r1990.direction,
      startingAgeYears: r1990.startingAgeYears,
      currentIn2027: r1990.currentIn2027,
      transition2027: r1990.transition2027,
      pillars: r1990.pillars.map((p, idx) => ({
        idx,
        ganZhi: `${p.stem}${p.branch}`,
        startAge: p.startAge,
        startMs: p.startMs,
        startUtcIso: new Date(p.startMs).toISOString()
      }))
    };

    console.log('--- FULL 1990-05-15 12:00 MALE REGRESSION JSON ---');
    console.log(JSON.stringify(full1990Report, null, 2));

    assert('A1.1-5a 1990-05-15 12:00 male sect=1 startingAgeYears === 7.25',
      r1990.status === 'ok' && r1990.direction === 'forward' &&
      r1990.pillars.length === 12 && Math.abs(r1990.startingAgeYears - 7.25) < 1e-9,
      `startingAgeYears=${r1990.startingAgeYears}`);

    assert('A1.1-5a2 1990-05-15 12:00 male currentIn2027 is 甲申',
      !!r1990.currentIn2027 &&
      r1990.currentIn2027.stem === '甲' &&
      r1990.currentIn2027.branch === '申' &&
      typeof r1990.currentIn2027.index === 'number' && r1990.currentIn2027.index >= 0,
      `got ${JSON.stringify(r1990.currentIn2027)}`);

    assert('A1.1-5a3 1990-05-15 12:00 male transition2027 is 甲申 → 乙酉 in August 2027',
      !!r1990.transition2027 &&
      r1990.transition2027.from && r1990.transition2027.from.stem === '甲' && r1990.transition2027.from.branch === '申' &&
      r1990.transition2027.to && r1990.transition2027.to.stem === '乙' && r1990.transition2027.to.branch === '酉' &&
      r1990.transition2027.month === 8 &&
      r1990.transition2027.year === 2027,
      `got ${JSON.stringify(r1990.transition2027)}`);

    let expectedActiveIdx = -1;
    for (let i = 0; i < r1990.pillars.length; i++) {
      const nextMs = (i + 1 < r1990.pillars.length) ? r1990.pillars[i + 1].startMs : Infinity;
      if (r1990.pillars[i].startMs <= y0 && nextMs > y0) {
        expectedActiveIdx = i;
        break;
      }
    }
    const expCur = expectedActiveIdx >= 0
      ? { stem: r1990.pillars[expectedActiveIdx].stem, branch: r1990.pillars[expectedActiveIdx].branch, index: expectedActiveIdx }
      : null;

    assert('A1.1-5b 1990 currentIn2027 matches independent interval evaluation at 2027-01-01T00:00:00Z',
      JSON.stringify(r1990.currentIn2027) === JSON.stringify(expCur),
      `actual=${JSON.stringify(r1990.currentIn2027)}, expected=${JSON.stringify(expCur)}`);

    let expTransition = null;
    for (let i = 1; i < r1990.pillars.length; i++) {
      const ms = r1990.pillars[i].startMs;
      if (ms >= y0 && ms < y1) {
        const dt = new Date(ms);
        expTransition = {
          from: { stem: r1990.pillars[i - 1].stem, branch: r1990.pillars[i - 1].branch },
          to: { stem: r1990.pillars[i].stem, branch: r1990.pillars[i].branch },
          month: dt.getUTCMonth() + 1,
          year: dt.getUTCFullYear()
        };
        break;
      }
    }

    assert('A1.1-5c 1990 transition2027 matches independent boundary scan in [2027-01-01, 2028-01-01)',
      JSON.stringify(r1990.transition2027) === JSON.stringify(expTransition),
      `actual=${JSON.stringify(r1990.transition2027)}, expected=${JSON.stringify(expTransition)}`);

    const boundaryCases = [
      Solar.fromYmdHms(2025, 6, 1, 12, 0, 0),
      Solar.fromYmdHms(1995, 6, 1, 12, 0, 0),
      Solar.fromYmdHms(1960, 6, 1, 12, 0, 0)
    ];
    boundaryCases.forEach((bSolar, i) => {
      const res = BaziCore.getLuckPillars(bSolar, 'male', { Solar, Lunar }, false, 1);
      let indTr = null;
      for (let k = 1; k < res.pillars.length; k++) {
        if (res.pillars[k].startMs >= y0 && res.pillars[k].startMs < y1) {
          const d = new Date(res.pillars[k].startMs);
          indTr = {
            from: { stem: res.pillars[k - 1].stem, branch: res.pillars[k - 1].branch },
            to: { stem: res.pillars[k].stem, branch: res.pillars[k].branch },
            month: d.getUTCMonth() + 1,
            year: d.getUTCFullYear()
          };
          break;
        }
      }
      assert(`A1.1-5d[${i}] Boundary case transition2027 matches independent [y0, y1) check`,
        JSON.stringify(res.transition2027) === JSON.stringify(indTr),
        JSON.stringify({ actual: res.transition2027, expected: indTr }));
    });

    const y0Minus1Ms = y0 - 1;
    const y1Minus1Ms = y1 - 1;
    assert('A1.1-5e Boundary inequalities: y0-1 outside, y0 inside, y1-1 inside, y1 outside [y0, y1)',
      !(y0Minus1Ms >= y0 && y0Minus1Ms < y1) &&
      (y0 >= y0 && y0 < y1) &&
      (y1Minus1Ms >= y0 && y1Minus1Ms < y1) &&
      !(y1 >= y0 && y1 < y1));
  })();

  (function() {
    const leapBirth = Solar.fromYmdHms(1996, 2, 29, 12, 0, 0);
    const jan31Birth = Solar.fromYmdHms(1995, 1, 31, 12, 0, 0);
    const mar31Birth = Solar.fromYmdHms(1995, 3, 31, 12, 0, 0);

    const rLeap = BaziCore.getLuckPillars(leapBirth, 'male', { Solar, Lunar }, false, 1);
    const rJan31 = BaziCore.getLuckPillars(jan31Birth, 'male', { Solar, Lunar }, false, 1);
    const rMar31 = BaziCore.getLuckPillars(mar31Birth, 'male', { Solar, Lunar }, false, 1);

    assert('A1.1-6a Leap-day birth (1996-02-29) yields 12 pillars with chronological startMs',
      rLeap.status === 'ok' && rLeap.pillars.length === 12 &&
      rLeap.pillars.every((p, idx) => idx === 0 || p.startMs > rLeap.pillars[idx - 1].startMs));
    assert('A1.1-6b Jan 31 birth (1995-01-31) yields 12 pillars with chronological startMs',
      rJan31.status === 'ok' && rJan31.pillars.length === 12 &&
      rJan31.pillars.every((p, idx) => idx === 0 || p.startMs > rJan31.pillars[idx - 1].startMs));
    assert('A1.1-6c Mar 31 birth (1995-03-31) yields 12 pillars with chronological startMs',
      rMar31.status === 'ok' && rMar31.pillars.length === 12 &&
      rMar31.pillars.every((p, idx) => idx === 0 || p.startMs > rMar31.pillars[idx - 1].startMs));

    const fmtYmd = (s) => `${s.getYear()}-${String(s.getMonth()).padStart(2, '0')}-${String(s.getDay()).padStart(2, '0')}`;
    const src0 = Solar.fromYmdHms(2000, 2, 29, 12, 0, 0);
    const before0 = fmtYmd(src0);
    const after0 = src0.nextYear(0);
    const src0After = fmtYmd(src0);

    const src10 = Solar.fromYmdHms(2000, 2, 29, 12, 0, 0);
    const before10 = fmtYmd(src10);
    const after10 = src10.nextYear(10);
    const src10After = fmtYmd(src10);

    const src20 = Solar.fromYmdHms(2000, 2, 29, 12, 0, 0);
    const before20 = fmtYmd(src20);
    const after20 = src20.nextYear(20);
    const src20After = fmtYmd(src20);

    note('A1.1-6d [OBSERVED] Independent fresh Solar(2000-02-29).nextYear(0/10/20) & input mutation check',
      JSON.stringify({
        call0: { inputBefore: before0, inputAfter: src0After, inputChanged: before0 !== src0After, result: fmtYmd(after0) },
        call10: { inputBefore: before10, inputAfter: src10After, inputChanged: before10 !== src10After, result: fmtYmd(after10) },
        call20: { inputBefore: before20, inputAfter: src20After, inputChanged: before20 !== src20After, result: fmtYmd(after20) }
      }));
    note('A1.1-6e [OBSERVED] 1996-02-29 first 4 pillar start dates (UTC)',
      JSON.stringify(rLeap.pillars.slice(0, 4).map(p => ({ ganZhi: `${p.stem}${p.branch}`, iso: new Date(p.startMs).toISOString() }))));
    note('A1.1-6f [OBSERVED] 1995-01-31 & 1995-03-31 first 3 pillar start dates (UTC)',
      JSON.stringify({
        jan31: rJan31.pillars.slice(0, 3).map(p => ({ ganZhi: `${p.stem}${p.branch}`, iso: new Date(p.startMs).toISOString() })),
        mar31: rMar31.pillars.slice(0, 3).map(p => ({ ganZhi: `${p.stem}${p.branch}`, iso: new Date(p.startMs).toISOString() }))
      }));
  })();

  // ============================================================
  // GROUP 13: Stage A1.2 Integration Tests (Cases A-G + Zodiac & Merging Checks)
  // ============================================================
  console.log('\n--- Group 13: Stage A1.2 TST, Sect & Unknown-Time Integration ---');

  const appHooks = (typeof global.BaziAppTestHooks !== 'undefined' && global.BaziAppTestHooks)
    ? global.BaziAppTestHooks
    : null;

  (function() {
    const raw = Solar.fromYmdHms(2027, 2, 5, 23, 30, 0);
    const c1 = BaziCore.calculateEightChar(raw, 1, null, false, null);
    const c2 = BaziCore.calculateEightChar(raw, 2, null, false, null);
    const lp1 = BaziCore.getLuckPillars(c1.effectiveSolar, 'male', { Solar, Lunar }, false, 1);
    const lp2 = BaziCore.getLuckPillars(c2.effectiveSolar, 'male', { Solar, Lunar }, false, 2);
    assert('A1.2-A1 No-TST sect 1 and sect 2 produce valid Luck Pillars with matching effectiveSolar',
      c1.ec.getDay() !== c2.ec.getDay() && lp1.status === 'ok' && lp2.status === 'ok' &&
      c1.effectiveSolar.toYmdHms() === raw.toYmdHms() && c2.effectiveSolar.toYmdHms() === raw.toYmdHms());
  })();

  (function() {
    const sgCity = { name_en: 'Singapore', iana_tz: 'Asia/Singapore', baseline_utc_offset: 8, longitude: 103.82 };
    const tyCity = { name_en: 'Tokyo', iana_tz: 'Asia/Tokyo', baseline_utc_offset: 9, longitude: 139.69 };

    const sgRaw = Solar.fromYmdHms(2027, 2, 4, 12, 0, 0);
    const sgRes = BaziCore.calculateEightChar(sgRaw, 1, sgCity, true, 480);
    const sgTwice = BaziCore.calculateEightChar(sgRes.effectiveSolar, 1, sgCity, true, 480);
    const sgLpFromEff = BaziCore.getLuckPillars(sgRes.effectiveSolar, 'male', { Solar, Lunar }, false, 1);
    const sgLpFromDirectAdj = BaziCore.getLuckPillars(
      BaziCore.applyTST(sgRaw, sgCity, new Date(Date.UTC(2027, 1, 4)), 480),
      'male', { Solar, Lunar }, false, 1
    );

    assert('A1.2-B1 Singapore TST shifts effectiveSolar once (re-applying calculateEightChar shifts further)',
      sgRes.effectiveSolar.toYmdHms() !== sgRaw.toYmdHms() &&
      sgTwice.effectiveSolar.toYmdHms() !== sgRes.effectiveSolar.toYmdHms() &&
      JSON.stringify(sgLpFromEff) === JSON.stringify(sgLpFromDirectAdj));

    const tyRaw = Solar.fromYmdHms(2027, 2, 4, 12, 0, 0);
    const tyRes = BaziCore.calculateEightChar(tyRaw, 1, tyCity, true, 540);
    const tyLp = BaziCore.getLuckPillars(tyRes.effectiveSolar, 'female', { Solar, Lunar }, false, 1);
    assert('A1.2-B2 Tokyo TST produces distinct effectiveSolar and valid Luck Pillars',
      tyRes.effectiveSolar.toYmdHms() !== tyRaw.toYmdHms() && tyLp.status === 'ok' && tyLp.pillars.length === 12);
  })();

  (function() {
    const sgCity = { longitude: 103.82, baseline_utc_offset: 8 };
    const raw = Solar.fromYmdHms(2027, 2, 4, 0, 30, 0);
    const res = BaziCore.calculateEightChar(raw, 1, sgCity, true, 480);
    const directEc = res.effectiveSolar.getLunar().getEightChar();
    directEc.setSect(1);
    const lp = BaziCore.getLuckPillars(res.effectiveSolar, 'male', { Solar, Lunar }, false, 1);
    const z = BaziCore.getZodiacYearBranch(res.effectiveSolar, { Solar, Lunar });

    assert('A1.2-C1 TST crossing midnight updates effectiveSolar date/hour and aligns pillars & Luck Pillars',
      res.effectiveSolar.getYear() === 2027 && res.effectiveSolar.getMonth() === 2 && res.effectiveSolar.getDay() === 3 &&
      res.effectiveSolar.getHour() === 23 &&
      res.ec.getDay() === directEc.getDay() && lp.status === 'ok' && typeof z.branch === 'string');
  })();

  (function() {
    const sgCity = { longitude: 103.82, baseline_utc_offset: 8 };
    const raw = Solar.fromYmdHms(2027, 2, 5, 0, 30, 0);
    const r1 = BaziCore.calculateEightChar(raw, 1, sgCity, true, 480);
    const r2 = BaziCore.calculateEightChar(raw, 2, sgCity, true, 480);
    const lp1 = BaziCore.getLuckPillars(r1.effectiveSolar, 'male', { Solar, Lunar }, false, 1);
    const lp2 = BaziCore.getLuckPillars(r2.effectiveSolar, 'male', { Solar, Lunar }, false, 2);

    assert('A1.2-D1 TST across 23:00 produces expected sect 1 vs sect 2 Day Pillar difference & Luck Pillars',
      r1.effectiveSolar.getHour() === 23 && r1.ec.getDay() !== r2.ec.getDay() &&
      lp1.status === 'ok' && lp2.status === 'ok');
  })();

  (function() {
    const sgCity = { longitude: 103.82, baseline_utc_offset: 8 };
    const raw = Solar.fromYmdHms(2027, 2, 4, 10, 30, 0);
    const res = BaziCore.calculateEightChar(raw, 1, sgCity, true, 480);
    const lp = BaziCore.getLuckPillars(res.effectiveSolar, 'male', { Solar, Lunar }, false, 1);

    assert('A1.2-E1 TST across Li Chun shifts effectiveSolar across boundary and feeds Luck Pillars consistently',
      res.effectiveSolar.getHour() < 10 && res.ec.getYear() === '丙午' && lp.status === 'ok' && lp.pillars.length === 12);
  })();

  (function() {
    const sgCity = { longitude: 103.82, baseline_utc_offset: 8 };
    const lpUnknown = BaziCore.getLuckPillars(null, 'male', { Solar, Lunar }, true, 1);

    const charts0204 = BaziCore.getUnknownTimeCharts(2027, 2, 4, 1, sgCity, true, 480);
    const chain0204 = checkIntervalChain(charts0204.flatMap(c => c.intervals));
    const liChunSplit0204 = detectConvertedLiChunSplit(2027, 2, 4, charts0204);
    const years0204 = [...new Set(charts0204.map(c => c.year))];
    const months0204 = [...new Set(charts0204.map(c => c.month))];
    const days0204 = [...new Set(charts0204.map(c => c.day))];
    const allHourNull0204 = charts0204.every(c => c.hour === null && c.hourUnavailable === true);

    const expectedZiLocalSec0204 = 19 * 60;
    const allIv0204 = charts0204.flatMap(c => c.intervals || []);
    const matchedZiBoundarySec0204 = allIv0204.reduce((found, iv) => {
      if (found !== null) return found;
      if (Math.abs(iv.startSec - expectedZiLocalSec0204) < 300) return iv.startSec;
      if (Math.abs(iv.endSec - expectedZiLocalSec0204) < 300) return iv.endSec;
      return null;
    }, null);

    let dayTransitionMatchesZi = false;
    if (matchedZiBoundarySec0204 !== null && charts0204.length > 0 && charts0204[0]._meta) {
      const localStartMs = charts0204[0]._meta.localStartMs;
      const tstOffsetMs = charts0204[0]._meta.tstOffsetSec * 1000;
      const beforeChart = charts0204.find(c => c.intervals.some(iv => Math.abs(iv.endSec - matchedZiBoundarySec0204) < 1));
      const afterChart = charts0204.find(c => c.intervals.some(iv => Math.abs(iv.startSec - matchedZiBoundarySec0204) < 1));
      if (beforeChart && afterChart) {
        const sampleBeforeMs = localStartMs + Math.max(0, matchedZiBoundarySec0204 - 60) * 1000 + tstOffsetMs;
        const sampleAfterMs = localStartMs + Math.min(86400, matchedZiBoundarySec0204 + 60) * 1000 + tstOffsetMs;
        const dBefore = new Date(sampleBeforeMs);
        const dAfter = new Date(sampleAfterMs);
        const ecBefore = Solar.fromYmdHms(dBefore.getUTCFullYear(), dBefore.getUTCMonth() + 1, dBefore.getUTCDate(), dBefore.getUTCHours(), dBefore.getUTCMinutes(), dBefore.getUTCSeconds()).getLunar().getEightChar();
        ecBefore.setSect(1);
        const ecAfter = Solar.fromYmdHms(dAfter.getUTCFullYear(), dAfter.getUTCMonth() + 1, dAfter.getUTCDate(), dAfter.getUTCHours(), dAfter.getUTCMinutes(), dAfter.getUTCSeconds()).getLunar().getEightChar();
        ecAfter.setSect(1);
        dayTransitionMatchesZi =
          beforeChart.day !== afterChart.day &&
          beforeChart.day === ecBefore.getDay() &&
          afterChart.day === ecAfter.getDay() &&
          days0204.includes(beforeChart.day) &&
          days0204.includes(afterChart.day);
      }
    }

    const candidateScores0204 = charts0204.map(c => {
      const sc = BaziCore.StrengthScorer.score({ year: c.year, month: c.month, day: c.day, hour: null }, c.day[0]);
      return { key: `${c.year}|${c.month}|${c.day}`, norm: sc.norm, cls: BaziCore.StrengthScorer.classify(sc.norm, false) };
    });

    assert('A1.2-F1 Unknown birth time suppresses Luck Pillars (status=unknown_time), keeps hour=null, and preserves [0,86400] coverage',
      lpUnknown.status === 'unknown_time' && lpUnknown.pillars.length === 0 && chain0204.ok && allHourNull0204,
      `status=${lpUnknown.status}, chain0204=${chain0204.reason}`);

    assert('A1.2-F2[LiChun-YM] 2027-02-04 SG TST Li Chun split (~11:05 local) produces expected Year (丙午/丁未) & Month (辛丑/壬寅) alternatives',
      liChunSplit0204 &&
      years0204.includes('丙午') && years0204.includes('丁未') &&
      months0204.includes('辛丑') && months0204.includes('壬寅') &&
      candidateScores0204.length >= 2,
      `liChunSplit0204=${liChunSplit0204}, years=${years0204.join('/')}, months=${months0204.join('/')}`);

    assert('A1.2-F2[ZiHour-Day] 2027-02-04 SG TST Day alternatives (癸丑/甲寅) correspond to the separate ~00:19 local Zi Hour boundary',
      matchedZiBoundarySec0204 !== null &&
      dayTransitionMatchesZi &&
      days0204.includes('癸丑') && days0204.includes('甲寅'),
      `ziBoundarySec=${matchedZiBoundarySec0204} (target ~${expectedZiLocalSec0204}s), dayTransitionMatchesZi=${dayTransitionMatchesZi}, days=${days0204.join('/')}`);

    const charts0210 = BaziCore.getUnknownTimeCharts(2027, 2, 10, 1, sgCity, true, 480);
    const chain0210 = checkIntervalChain(charts0210.flatMap(c => c.intervals));
    const liChunSplit0210 = detectConvertedLiChunSplit(2027, 2, 10, charts0210);
    const days0210 = [...new Set(charts0210.map(c => c.day))];
    const years0210 = [...new Set(charts0210.map(c => c.year))];
    const months0210 = [...new Set(charts0210.map(c => c.month))];

    const charts1990 = BaziCore.getUnknownTimeCharts(1990, 5, 15, 1, null, false, null);
    const chain1990 = checkIntervalChain(charts1990.flatMap(c => c.intervals));
    const liChunSplit1990 = detectConvertedLiChunSplit(1990, 5, 15, charts1990);

    assert('A1.2-F3 2027-02-10 Singapore TST has Day alternatives across 23:00, continuous [0,86400] intervals, and no false Li Chun split',
      !liChunSplit0210 && chain0210.ok && days0210.length >= 2 && years0210.length === 1 && months0210.length === 1,
      `liChunSplit0210=${liChunSplit0210}, chain0210=${chain0210.reason}, days=${days0210.join('/')}`);

    assert('A1.2-F4 Multi-interval non-Li-Chun dates (Zi Hour splits) are not misidentified as Li Chun splits',
      charts0210.length >= 2 && !liChunSplit0210 && charts1990.length >= 2 && !liChunSplit1990 && chain1990.ok,
      `charts0210=${charts0210.length} (liChun=${liChunSplit0210}), charts1990=${charts1990.length} (liChun=${liChunSplit1990})`);

    const cny2027 = Lunar.fromYmd(2027, 1, 1).getSolar();
    assert('A1.2-F5 2027 Chinese New Year date is 2027-02-06 (distinct from 2027-02-04 Li Chun)',
      cny2027.getYear() === 2027 && cny2027.getMonth() === 2 && cny2027.getDay() === 6,
      `CNY=${cny2027.toYmd()}`);

    const getZodiacFn = appHooks && typeof appHooks.getPopularZodiacBranch === 'function'
      ? appHooks.getPopularZodiacBranch
      : null;
    const z0204Noon = getZodiacFn ? getZodiacFn(Solar.fromYmdHms(2027, 2, 4, 12, 0, 0)) : null;
    const raw0206_0030 = Solar.fromYmdHms(2027, 2, 6, 0, 30, 0);
    const tstShifted0206_0030 = BaziCore.applyTST(raw0206_0030, sgCity, new Date(Date.UTC(2027, 1, 6)), 480);
    const z0206LocalFromOrig = getZodiacFn ? getZodiacFn(raw0206_0030) : null;
    const z0206LocalFromShiftedIfWrong = getZodiacFn ? getZodiacFn(tstShifted0206_0030) : null;
    const z0206Noon = getZodiacFn ? getZodiacFn(Solar.fromYmdHms(2027, 2, 6, 12, 0, 0)) : null;
    const z0210Noon = getZodiacFn ? getZodiacFn(Solar.fromYmdHms(2027, 2, 10, 12, 0, 0)) : null;

    assert('A1.2-F6 Popular zodiac follows original local date rather than TST-shifted date (2027-02-04=午, 2027-02-06 00:30 SG=未 even when TST shifts to Feb 5, 2027-02-06 12:00=未, 2027-02-10=未)',
      !!getZodiacFn &&
      z0204Noon === '午' &&
      z0206LocalFromOrig === '未' &&
      tstShifted0206_0030.getDay() === 5 &&
      z0206LocalFromShiftedIfWrong === '午' &&
      z0206Noon === '未' &&
      z0210Noon === '未',
      `hookAvailable=${!!getZodiacFn}, 0204=${z0204Noon}, 0206_0030_orig=${z0206LocalFromOrig} (tstDay=${tstShifted0206_0030.getDay()}, wrongIfShifted=${z0206LocalFromShiftedIfWrong}), 0206_1200=${z0206Noon}, 0210=${z0210Noon}`);

    const mergeFn = appHooks && typeof appHooks.mergeNuanceSegments === 'function'
      ? appHooks.mergeNuanceSegments
      : null;
    const syntheticSegments = [
      { startSec: 0,     endSec: 1080,  year: '丙午', month: '辛丑', day: '癸丑' },
      { startSec: 1080,  endSec: 4680,  year: '丙午', month: '辛丑', day: '甲寅' },
      { startSec: 4680,  endSec: 39900, year: '丙午', month: '辛丑', day: '甲寅' },
      { startSec: 39900, endSec: 86400, year: '丁未', month: '壬寅', day: '甲寅' }
    ];
    const mergedTest = mergeFn ? mergeFn(syntheticSegments) : [];
    const mergedChain = checkIntervalChain(mergedTest);
    assert('A1.2-F7 Adjacent intervals with identical Year/Month/Day merge while distinct pillars stay separate and cover [0, 86400] continuously',
      !!mergeFn &&
      mergedTest.length === 3 &&
      mergedChain.ok &&
      mergedTest[0].startSec === 0 && mergedTest[0].endSec === 1080 &&
      mergedTest[1].startSec === 1080 && mergedTest[1].endSec === 39900 &&
      mergedTest[2].startSec === 39900 && mergedTest[2].endSec === 86400,
      `hookAvailable=${!!mergeFn}, mergedCount=${mergedTest.length}, chain=${mergedChain.reason}`);
  })();

  (function() {
    const s = Solar.fromYmdHms(1990, 5, 15, 12, 0, 0);
    const res = BaziCore.calculateEightChar(s, 1, null, false, null);
    const lp = BaziCore.getLuckPillars(res.effectiveSolar, 'male', { Solar, Lunar }, false, 1);
    assert('A1.2-G1 1990-05-15 12:00 male baseline intact (7.25, 甲申 -> 乙酉 Aug 2027)',
      Math.abs(lp.startingAgeYears - 7.25) < 1e-9 &&
      lp.currentIn2027 && lp.currentIn2027.stem === '甲' && lp.currentIn2027.branch === '申' &&
      lp.transition2027 && lp.transition2027.from.stem === '甲' && lp.transition2027.from.branch === '申' &&
      lp.transition2027.to.stem === '乙' && lp.transition2027.to.branch === '酉' &&
      lp.transition2027.month === 8 && lp.transition2027.year === 2027);
  })();

  // ============================================================
  // GROUP 14: Stage A1.2 Branch Interactions Suite (Calling Shared Production Hooks)
  // ============================================================
  console.log('\n--- Group 14: Stage A1.2 Branch Interactions ---');

  (function() {
    const evalNatal = appHooks && appHooks.evaluateNatalBranchInteractions;
    const evalGoat = appHooks && appHooks.evaluateAnnualGoatInteractions;
    const evalCand = appHooks && appHooks.evaluateCandidateChartInteractions;

    assert('A1.2-H1 Shared Branch Interaction production functions are exposed on BaziAppTestHooks',
      typeof evalNatal === 'function' && typeof evalGoat === 'function' && typeof evalCand === 'function');

    const repChen = evalNatal([
      { pillar: 'year', branch: '辰' },
      { pillar: 'month', branch: '子' },
      { pillar: 'day', branch: '辰' },
      { pillar: 'hour', branch: '申' }
    ]);
    const repYou = evalNatal([
      { pillar: 'year', branch: '酉' },
      { pillar: 'month', branch: '子' },
      { pillar: 'day', branch: '酉' },
      { pillar: 'hour', branch: '申' }
    ]);
    const repHai = evalNatal([
      { pillar: 'year', branch: '亥' },
      { pillar: 'month', branch: '子' },
      { pillar: 'day', branch: '亥' },
      { pillar: 'hour', branch: '申' }
    ]);
    const repWu = evalNatal([
      { pillar: 'year', branch: '午' },
      { pillar: 'month', branch: '巳' },
      { pillar: 'day', branch: '午' },
      { pillar: 'hour', branch: '申' }
    ]);
    const singleBranchOnly = evalNatal([
      { pillar: 'year', branch: '辰' },
      { pillar: 'month', branch: '午' },
      { pillar: 'day', branch: '酉' },
      { pillar: 'hour', branch: '亥' }
    ]);
    const duplicateSamePillarWu = evalNatal([
      { pillar: 'year', branch: '午' },
      { pillar: 'year', branch: '午' },
      { pillar: 'month', branch: '子' },
      { pillar: 'day', branch: '申' }
    ]);

    assert('A1.2-H2a Self-punishment across distinct pillars for 辰/酉/亥/午; single occurrences excluded',
      repChen.some(i => i.key === 'self_punishment_辰') &&
      repYou.some(i => i.key === 'self_punishment_酉') &&
      repHai.some(i => i.key === 'self_punishment_亥') &&
      repWu.some(i => i.key === 'self_punishment_午') &&
      !repWu.some(i => i.key === 'harm_寅_巳') &&
      !singleBranchOnly.some(i => i.key.startsWith('self_punishment_')),
      `chen=${repChen.map(i => i.key).join(',')}; you=${repYou.map(i => i.key).join(',')}; hai=${repHai.map(i => i.key).join(',')}; single=${singleBranchOnly.map(i => i.key).join(',')}`);

    assert('A1.2-H2b Duplicate entry for the same pillar position (Year 午 + duplicate Year 午) does not trigger self-punishment',
      !duplicateSamePillarWu.some(i => i.key === 'self_punishment_午'),
      `dupSamePillar=${duplicateSamePillarWu.map(i => i.key).join(',')}`);

    const punChouXuWeiComplete = evalNatal([
      { pillar: 'year', branch: '丑' },
      { pillar: 'month', branch: '戌' },
      { pillar: 'day', branch: '未' },
      { pillar: 'hour', branch: '子' }
    ]);
    const punYinSi = evalNatal([
      { pillar: 'year', branch: '寅' },
      { pillar: 'month', branch: '巳' },
      { pillar: 'day', branch: '子' }
    ]);
    const punSiShen = evalNatal([
      { pillar: 'year', branch: '巳' },
      { pillar: 'month', branch: '申' },
      { pillar: 'day', branch: '子' }
    ]);
    const punYinShen = evalNatal([
      { pillar: 'year', branch: '寅' },
      { pillar: 'month', branch: '申' },
      { pillar: 'day', branch: '子' }
    ]);
    const unrelatedPunCheck = evalNatal([
      { pillar: 'year', branch: '子' },
      { pillar: 'month', branch: '卯' },
      { pillar: 'day', branch: '亥' }
    ]);

    assert('A1.2-H3 Three-branch punishments: complete 丑戌未 and partial 寅巳 / 巳申 / 寅申 classified; unrelated branches excluded',
      punChouXuWeiComplete.some(i => i.key === 'punishment_chou_xu_wei_complete') &&
      punYinSi.some(i => i.key === 'punishment_yin_si_shen_partial_寅_巳') &&
      punSiShen.some(i => i.key === 'punishment_yin_si_shen_partial_巳_申') &&
      punYinShen.some(i => i.key === 'punishment_yin_si_shen_partial_寅_申') &&
      !unrelatedPunCheck.some(i => i.key.startsWith('punishment_yin_si_shen_') || i.key.startsWith('punishment_chou_xu_wei_')),
      `complete=${punChouXuWeiComplete.map(i => i.key).join(',')}; yinSi=${punYinSi.map(i => i.key).join(',')}; siShen=${punSiShen.map(i => i.key).join(',')}; yinShen=${punYinShen.map(i => i.key).join(',')}`);

    const completeWater = evalNatal([{ pillar: 'year', branch: '申' }, { pillar: 'month', branch: '子' }, { pillar: 'day', branch: '辰' }]);
    const completeWood  = evalNatal([{ pillar: 'year', branch: '亥' }, { pillar: 'month', branch: '卯' }, { pillar: 'day', branch: '未' }]);
    const completeFire  = evalNatal([{ pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '午' }, { pillar: 'day', branch: '戌' }]);
    const completeMetal = evalNatal([{ pillar: 'year', branch: '巳' }, { pillar: 'month', branch: '酉' }, { pillar: 'day', branch: '丑' }]);
    const completeItems = [completeWater, completeWood, completeFire, completeMetal]
      .map(list => list.find(i => i.key.endsWith('_complete')))
      .filter(Boolean);

    assert('A1.2-H4 Complete Three Harmony groups (Water 申子辰, Wood 亥卯未, Fire 寅午戌, Metal 巳酉丑) recognised without elemental transformation claim',
      completeItems.length === 4 &&
      completeWater.some(i => i.key === 'three_harmony_water_complete') &&
      completeWood.some(i => i.key === 'three_harmony_wood_complete') &&
      completeFire.some(i => i.key === 'three_harmony_fire_complete') &&
      completeMetal.some(i => i.key === 'three_harmony_metal_complete') &&
      completeItems.every(it => /no elemental transformation is claimed/i.test(it.textEn)),
      `count=${completeItems.length}, keys=${completeItems.map(i => i.key).join(',')}`);

    const pWater1 = evalNatal([{ pillar: 'year', branch: '申' }, { pillar: 'month', branch: '子' }]);
    const pWater2 = evalNatal([{ pillar: 'year', branch: '子' }, { pillar: 'month', branch: '辰' }]);
    const pWood1  = evalNatal([{ pillar: 'year', branch: '亥' }, { pillar: 'month', branch: '卯' }]);
    const pWood2  = evalNatal([{ pillar: 'year', branch: '卯' }, { pillar: 'month', branch: '未' }]);
    const pFire1  = evalNatal([{ pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '午' }]);
    const pFire2  = evalNatal([{ pillar: 'year', branch: '午' }, { pillar: 'month', branch: '戌' }]);
    const pMetal1 = evalNatal([{ pillar: 'year', branch: '巳' }, { pillar: 'month', branch: '酉' }]);
    const pMetal2 = evalNatal([{ pillar: 'year', branch: '酉' }, { pillar: 'month', branch: '丑' }]);
    const nonCardinalHaiWei = evalNatal([{ pillar: 'year', branch: '亥' }, { pillar: 'month', branch: '未' }]);

    assert('A1.2-H5 Recognised cardinal partial pairs (申子, 子辰, 亥卯, 卯未, 寅午, 午戌, 巳酉, 酉丑) matched; non-cardinal 亥未 excluded',
      pWater1.some(i => i.key === 'three_harmony_water_partial_申_子') &&
      pWater2.some(i => i.key === 'three_harmony_water_partial_子_辰') &&
      pWood1.some(i => i.key === 'three_harmony_wood_partial_亥_卯') &&
      pWood2.some(i => i.key === 'three_harmony_wood_partial_卯_未') &&
      pFire1.some(i => i.key === 'three_harmony_fire_partial_寅_午') &&
      pFire2.some(i => i.key === 'three_harmony_fire_partial_午_戌') &&
      pMetal1.some(i => i.key === 'three_harmony_metal_partial_巳_酉') &&
      pMetal2.some(i => i.key === 'three_harmony_metal_partial_酉_丑') &&
      !nonCardinalHaiWei.some(i => i.key.startsWith('three_harmony_wood_')),
      `haiWei=${nonCardinalHaiWei.map(i => i.key).join(',')}`);

    const goatCompletePun = evalGoat([{ pillar: 'year', branch: '丑' }, { pillar: 'month', branch: '戌' }], '未');
    const goatPartialPun  = evalGoat([{ pillar: 'year', branch: '戌' }], '未');
    const goatPartialWood = evalGoat([{ pillar: 'year', branch: '卯' }], '未');
    const goatCompleteWood = evalGoat([{ pillar: 'year', branch: '亥' }, { pillar: 'month', branch: '卯' }], '未');
    const goatHaiAlone = evalGoat([{ pillar: 'year', branch: '亥' }], '未');
    const goatWeiAlone = evalGoat([{ pillar: 'year', branch: '未' }], '未');

    assert('A1.2-H6 Category B classifies complete/partial 丑戌未 & 亥卯未 with 未, excludes 亥-only Wood harmony, and omits standalone 未未',
      goatCompletePun.some(i => i.key === 'annual_wei_punishment_complete_chou_xu') &&
      goatPartialPun.some(i => i.key === 'annual_wei_punishment_partial_xu') &&
      goatPartialWood.some(i => i.key === 'annual_wei_wood_partial_mao') &&
      goatCompleteWood.some(i => i.key === 'annual_wei_wood_complete_hai_mao') &&
      !goatHaiAlone.some(i => i.key.includes('wood')) &&
      goatWeiAlone.length === 0,
      `haiAlone=${goatHaiAlone.map(i => i.key).join(',')}; weiAlone=${goatWeiAlone.length}`);

    const candDedupeAndCounts = evalCand([
      { year: '丙子', month: '辛丑', day: '癸寅', hour: null, intervals: [{ startSec: 0, endSec: 1200 }] },
      { year: '丙子', month: '辛丑', day: '癸寅', hour: null, intervals: [{ startSec: 1200, endSec: 40000 }] },
      { year: '丁子', month: '壬丑', day: '甲卯', hour: null, intervals: [{ startSec: 40000, endSec: 86400 }] }
    ], '未');

    const universalZiChou = candDedupeAndCounts.natalItems.find(i => i.key === 'harmony_丑_子');
    const universalAnnualChouClash = candDedupeAndCounts.annualGoatItems.find(i => i.key === 'annual_wei_clash_chou');
    const singleChartAnnualMaoWood = candDedupeAndCounts.annualGoatItems.find(i => i.key === 'annual_wei_wood_partial_mao');

    assert('A1.2-H7 Candidate charts deduplicate identical signatures across intervals (C), keep distinct signatures separate (D), assign count===N when universal (A), and count<N when partial (B)',
      candDedupeAndCounts.distinctChartCount === 2 &&
      !!universalZiChou && universalZiChou.count === candDedupeAndCounts.distinctChartCount &&
      !!universalAnnualChouClash && universalAnnualChouClash.count === candDedupeAndCounts.distinctChartCount &&
      !!singleChartAnnualMaoWood && singleChartAnnualMaoWood.count === 1 &&
      singleChartAnnualMaoWood.count < candDedupeAndCounts.distinctChartCount,
      `N=${candDedupeAndCounts.distinctChartCount}, ziChou=${universalZiChou ? universalZiChou.count : -1}, chouClash=${universalAnnualChouClash ? universalAnnualChouClash.count : -1}, maoWood=${singleChartAnnualMaoWood ? singleChartAnnualMaoWood.count : -1}`);

    const noCrossChartMerge = evalCand([
      { year: '甲子', month: '乙丑', day: '丙寅', hour: null, intervals: [{ startSec: 0, endSec: 43200 }] },
      { year: '甲午', month: '乙丑', day: '丙寅', hour: null, intervals: [{ startSec: 43200, endSec: 86400 }] }
    ], '未');
    const syntheticZiWuClash = noCrossChartMerge.natalItems.find(i => i.key === 'clash_子_午');

    assert('A1.2-H8 Branches from mutually exclusive candidate charts are never combined to manufacture interactions (E)',
      noCrossChartMerge.distinctChartCount === 2 && !syntheticZiWuClash,
      `N=${noCrossChartMerge.distinctChartCount}, syntheticZiWuClash=${!!syntheticZiWuClash}`);

    const goatChouAlone = evalGoat([{ pillar: 'year', branch: '丑' }], '未');
    assert('A1.2-H9 Natal 丑 alone with annual 未 produces annual_wei_clash_chou only and no annual_wei_punishment_* item',
      goatChouAlone.some(i => i.key === 'annual_wei_clash_chou') &&
      !goatChouAlone.some(i => i.key.startsWith('annual_wei_punishment_')) &&
      !/partial/i.test(goatChouAlone.find(i => i.key === 'annual_wei_clash_chou').textEn) &&
      !/半刑/.test(goatChouAlone.find(i => i.key === 'annual_wei_clash_chou').textZh),
      `keys=${goatChouAlone.map(i => i.key).join(',')}`);
  })();

  // ============================================================
  // GROUP 15: Three Meetings (三会) & Six Destructions (六破) Suite
  // ============================================================
  console.log('\n--- Group 15: Three Meetings (三会) & Six Destructions (六破) ---');

  (function() {
    const evalNatal = appHooks && appHooks.evaluateNatalBranchInteractions;
    const evalGoat = appHooks && appHooks.evaluateAnnualGoatInteractions;
    const evalCand = appHooks && appHooks.evaluateCandidateChartInteractions;

    // A1.2-J1: All four complete Three Meetings across distinct natal pillars
    const mEast = evalNatal([{ pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '卯' }, { pillar: 'day', branch: '辰' }]);
    const mSouth = evalNatal([{ pillar: 'year', branch: '巳' }, { pillar: 'month', branch: '午' }, { pillar: 'day', branch: '未' }]);
    const mWest = evalNatal([{ pillar: 'year', branch: '申' }, { pillar: 'month', branch: '酉' }, { pillar: 'day', branch: '戌' }]);
    const mNorth = evalNatal([{ pillar: 'year', branch: '亥' }, { pillar: 'month', branch: '子' }, { pillar: 'day', branch: '丑' }]);

    assert('A1.2-J1 All four complete Three Meetings (寅卯辰, 巳午未, 申酉戌, 亥子丑) detected across distinct natal pillars',
      mEast.some(i => i.key === 'three_meeting_eastern_wood_complete') &&
      mSouth.some(i => i.key === 'three_meeting_southern_fire_complete') &&
      mWest.some(i => i.key === 'three_meeting_western_metal_complete') &&
      mNorth.some(i => i.key === 'three_meeting_northern_water_complete'),
      `east=${mEast.map(i => i.key).join(',')}; south=${mSouth.map(i => i.key).join(',')}; west=${mWest.map(i => i.key).join(',')}; north=${mNorth.map(i => i.key).join(',')}`);

    // A1.2-J2: All four groups' valid partial two-branch meetings
    const pEast1 = evalNatal([{ pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '卯' }]);
    const pEast2 = evalNatal([{ pillar: 'year', branch: '卯' }, { pillar: 'month', branch: '辰' }]);
    const pEast3 = evalNatal([{ pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '辰' }]);
    const pSouth1 = evalNatal([{ pillar: 'year', branch: '巳' }, { pillar: 'month', branch: '午' }]);
    const pSouth2 = evalNatal([{ pillar: 'year', branch: '午' }, { pillar: 'month', branch: '未' }]);
    const pSouth3 = evalNatal([{ pillar: 'year', branch: '巳' }, { pillar: 'month', branch: '未' }]);
    const pWest1 = evalNatal([{ pillar: 'year', branch: '申' }, { pillar: 'month', branch: '酉' }]);
    const pWest2 = evalNatal([{ pillar: 'year', branch: '酉' }, { pillar: 'month', branch: '戌' }]);
    const pWest3 = evalNatal([{ pillar: 'year', branch: '申' }, { pillar: 'month', branch: '戌' }]);
    const pNorth1 = evalNatal([{ pillar: 'year', branch: '亥' }, { pillar: 'month', branch: '子' }]);
    const pNorth2 = evalNatal([{ pillar: 'year', branch: '子' }, { pillar: 'month', branch: '丑' }]);
    const pNorth3 = evalNatal([{ pillar: 'year', branch: '亥' }, { pillar: 'month', branch: '丑' }]);

    assert('A1.2-J2 All four Three Meeting groups recognise two-branch partial meetings across all 12 pairs',
      pEast1.some(i => i.key === 'three_meeting_eastern_wood_partial_寅_卯') &&
      pEast2.some(i => i.key === 'three_meeting_eastern_wood_partial_卯_辰') &&
      pEast3.some(i => i.key === 'three_meeting_eastern_wood_partial_寅_辰') &&
      pSouth1.some(i => i.key === 'three_meeting_southern_fire_partial_巳_午') &&
      pSouth2.some(i => i.key === 'three_meeting_southern_fire_partial_午_未') &&
      pSouth3.some(i => i.key === 'three_meeting_southern_fire_partial_巳_未') &&
      pWest1.some(i => i.key === 'three_meeting_western_metal_partial_申_酉') &&
      pWest2.some(i => i.key === 'three_meeting_western_metal_partial_酉_戌') &&
      pWest3.some(i => i.key === 'three_meeting_western_metal_partial_申_戌') &&
      pNorth1.some(i => i.key === 'three_meeting_northern_water_partial_亥_子') &&
      pNorth2.some(i => i.key === 'three_meeting_northern_water_partial_子_丑') &&
      pNorth3.some(i => i.key === 'three_meeting_northern_water_partial_亥_丑'));

    // A1.2-J3: Partial meetings are not labelled complete, and no elemental transformation is claimed
    const partialSamples = [pEast1, pSouth1, pWest1, pNorth1].map(list => list.find(i => i.key.includes('_partial_'))).filter(Boolean);
    const completeSamples = [mEast, mSouth, mWest, mNorth].map(list => list.find(i => i.key.endsWith('_complete'))).filter(Boolean);

    assert('A1.2-J3 Partial meetings are not labelled complete and all Three Meetings explicitly state no elemental transformation is claimed',
      partialSamples.length === 4 &&
      completeSamples.length === 4 &&
      partialSamples.every(it => !it.key.endsWith('_complete') && !/complete/i.test(it.titleEn) && !/完整/.test(it.titleZh)) &&
      [...partialSamples, ...completeSamples].every(it => /no elemental transformation is claimed/i.test(it.textEn) && /不作/.test(it.textZh)));

    // A1.2-J4 & J5: Annual 2027 (未) complete 巳午未 meeting, partial 巳/午 meetings, and non-未 groups excluded
    const goatCompleteFire = evalGoat([{ pillar: 'year', branch: '巳' }, { pillar: 'month', branch: '午' }], '未');
    const goatPartialSi = evalGoat([{ pillar: 'year', branch: '巳' }], '未');
    const goatPartialWu = evalGoat([{ pillar: 'year', branch: '午' }], '未');
    const goatNonWeiGroups = evalGoat([
      { pillar: 'year', branch: '寅' },
      { pillar: 'month', branch: '卯' },
      { pillar: 'day', branch: '申' },
      { pillar: 'hour', branch: '亥' }
    ], '未');

    const compFireItem = goatCompleteFire.find(i => i.key === 'annual_wei_fire_meeting_complete_si_wu');
    const partSiItem = goatPartialSi.find(i => i.key === 'annual_wei_fire_meeting_partial_si');
    const partWuItem = goatPartialWu.find(i => i.key === 'annual_wei_fire_meeting_partial_wu');

    assert('A1.2-J4 Annual 2027 (未) completes 巳午未 Southern Fire meeting when natal 巳 and 午 are present (no transformation claimed)',
      !!compFireItem &&
      /no elemental transformation is claimed/i.test(compFireItem.textEn) &&
      !goatCompleteFire.some(i => i.key.startsWith('annual_wei_fire_meeting_partial_')));

    assert('A1.2-J5 Annual 2027 (未) reports partial meeting when only natal 巳 or 午 is present; non-未 groups excluded',
      !!partSiItem && !goatPartialSi.some(i => i.key.endsWith('_complete')) &&
      !!partWuItem && !goatPartialWu.some(i => i.key.endsWith('_complete')) &&
      !goatNonWeiGroups.some(i => i.type.startsWith('three_meeting_')));

    // A1.2-J6: All six natal Six Destruction pairs
    const dZiYou = evalNatal([{ pillar: 'year', branch: '子' }, { pillar: 'month', branch: '酉' }]);
    const dWuMao = evalNatal([{ pillar: 'year', branch: '午' }, { pillar: 'month', branch: '卯' }]);
    const dChenChou = evalNatal([{ pillar: 'year', branch: '辰' }, { pillar: 'month', branch: '丑' }]);
    const dWeiXu = evalNatal([{ pillar: 'year', branch: '未' }, { pillar: 'month', branch: '戌' }]);
    const dYinHai = evalNatal([{ pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '亥' }]);
    const dSiShen = evalNatal([{ pillar: 'year', branch: '巳' }, { pillar: 'month', branch: '申' }]);

    assert('A1.2-J6 All six natal Six Destruction pairs (子酉, 午卯, 辰丑, 未戌, 寅亥, 巳申) detected',
      dZiYou.some(i => i.key === 'destruction_子_酉') &&
      dWuMao.some(i => i.key === 'destruction_午_卯') &&
      dChenChou.some(i => i.key === 'destruction_丑_辰') &&
      dWeiXu.some(i => i.key === 'destruction_戌_未') &&
      dYinHai.some(i => i.key === 'destruction_亥_寅') &&
      dSiShen.some(i => i.key === 'destruction_巳_申'));

    // A1.2-J7: Annual 2027 未戌破
    const goatWeiXuDestruction = evalGoat([{ pillar: 'month', branch: '戌' }], '未');
    assert('A1.2-J7 Annual 2027 (未) detects 未戌破 when natal 戌 is present',
      goatWeiXuDestruction.some(i => i.key === 'annual_wei_destruction_xu'));

    // A1.2-J8: Overlapping Six Harmony / Six Destruction pairs (寅亥, 巳申) and Six Destruction pairs (子酉, 午卯)
    assert('A1.2-J8 Overlapping pairs allow Six Harmony/Six Destruction for 寅亥 and 巳申, and Six Destruction for 子酉 and 午卯',
      dZiYou.some(i => i.key === 'destruction_子_酉') &&
      dWuMao.some(i => i.key === 'destruction_午_卯') &&
      dYinHai.some(i => i.key === 'harmony_亥_寅') && dYinHai.some(i => i.key === 'destruction_亥_寅') &&
      dSiShen.some(i => i.key === 'harmony_巳_申') && dSiShen.some(i => i.key === 'destruction_巳_申'));

    // A1.2-J9: Repeated branches across multiple pillars without duplicate relationship cards
    const multiDestruction = evalNatal([
      { pillar: 'year', branch: '戌' },
      { pillar: 'month', branch: '未' },
      { pillar: 'day', branch: '戌' },
      { pillar: 'hour', branch: '未' }
    ]);
    const weiXuKeys = multiDestruction.filter(i => i.key === 'destruction_戌_未');
    const j9TextEn = weiXuKeys.length === 1 ? weiXuKeys[0].textEn : '';
    const j9TextZh = weiXuKeys.length === 1 ? weiXuKeys[0].textZh : '';
    const j9EnPillars = ['Year', 'Month', 'Day', 'Hour'];
    const j9ZhPillars = ['年支', '月支', '日支', '时支'];
    const j9NoDuplicatePillars =
      j9EnPillars.every(lbl => j9TextEn.split(lbl).length - 1 === 1) &&
      j9ZhPillars.every(lbl => j9TextZh.split(lbl).length - 1 === 1);

    assert('A1.2-J9 Repeated branches across multiple pillars deduplicate to a single relationship entry',
      weiXuKeys.length === 1 &&
      j9EnPillars.every(lbl => new RegExp(`\\b${lbl}\\b`).test(j9TextEn)) &&
      j9ZhPillars.every(lbl => j9TextZh.includes(lbl)) &&
      j9NoDuplicatePillars);

    // A1.2-J10 & J11: Unknown-time candidate charts remain isolated and accurately counted; existing tests preserved
    const candNewRel = evalCand([
      { year: '甲寅', month: '乙卯', day: '丙辰', hour: null, intervals: [{ startSec: 0, endSec: 36000 }] },
      { year: '甲寅', month: '乙卯', day: '丙辰', hour: null, intervals: [{ startSec: 36000, endSec: 50000 }] },
      { year: '甲申', month: '乙酉', day: '丙戌', hour: null, intervals: [{ startSec: 50000, endSec: 86400 }] }
    ], '未');
    const partialMeetingInOneCand = candNewRel.natalItems.find(i => i.key === 'three_meeting_eastern_wood_complete');
    const westMeetingInSecondCand = candNewRel.natalItems.find(i => i.key === 'three_meeting_western_metal_complete');

    assert('A1.2-J10 Unknown-time candidate charts remain isolated and counted accurately with new Three Meeting rules',
      candNewRel.distinctChartCount === 2 &&
      !!partialMeetingInOneCand && partialMeetingInOneCand.count === 1 &&
      !!westMeetingInSecondCand && westMeetingInSecondCand.count === 1);

    assert('A1.2-J11 Existing interaction regression hooks remain intact',
      typeof appHooks.evaluateNatalBranchInteractions === 'function' &&
      typeof appHooks.evaluateAnnualGoatInteractions === 'function' &&
      typeof appHooks.evaluateCandidateChartInteractions === 'function');
  })();

  // ============================================================
  // GROUP 16: Branch Interactions Presentation Metadata (Phase 2)
  // ============================================================
  console.log('\n--- Group 16: Branch Interactions Presentation Metadata ---');

  (function() {
    const evalNatal = appHooks.evaluateNatalBranchInteractions;
    const evalGoat = appHooks.evaluateAnnualGoatInteractions;
    const evalCand = appHooks.evaluateCandidateChartInteractions;
    const summarizeGoat = appHooks.summarizeNatalGoat;
    const summarizeGoatCand = appHooks.summarizeNatalGoatAcrossCandidates;

    // ---- Requirement 1: missing branches ----
    const partialHarmony = evalNatal([{ pillar: 'year', branch: '寅' }, { pillar: 'day', branch: '午' }])
      .find(i => i.key === 'three_harmony_fire_partial_寅_午');
    assert('G16-1a Partial Three Harmony exposes present branches, missing branch 戌, and group triad',
      !!partialHarmony &&
      Array.isArray(partialHarmony.branches) && partialHarmony.branches.includes('寅') && partialHarmony.branches.includes('午') &&
      Array.isArray(partialHarmony.missingBranches) && partialHarmony.missingBranches.length === 1 && partialHarmony.missingBranches[0] === '戌' &&
      Array.isArray(partialHarmony.groupBranches) && partialHarmony.groupBranches.length === 3,
      `missing=${partialHarmony ? JSON.stringify(partialHarmony.missingBranches) : 'NO ITEM'}`);

    const partialMeeting = evalNatal([{ pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '卯' }])
      .find(i => i.key === 'three_meeting_eastern_wood_partial_寅_卯');
    assert('G16-1b Partial Three Meeting exposes missing branch 辰',
      !!partialMeeting && partialMeeting.missingBranches.length === 1 && partialMeeting.missingBranches[0] === '辰',
      `missing=${partialMeeting ? JSON.stringify(partialMeeting.missingBranches) : 'NO ITEM'}`);

    const partialPunishment = evalNatal([{ pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '巳' }])
      .find(i => i.key === 'punishment_yin_si_shen_partial_寅_巳');
    assert('G16-1c Partial Three-Branch Punishment exposes missing branch 申',
      !!partialPunishment && partialPunishment.missingBranches.length === 1 && partialPunishment.missingBranches[0] === '申',
      `missing=${partialPunishment ? JSON.stringify(partialPunishment.missingBranches) : 'NO ITEM'}`);

    const completeHarmony = evalNatal([
      { pillar: 'year', branch: '申' }, { pillar: 'month', branch: '子' }, { pillar: 'day', branch: '辰' }
    ]).find(i => i.key === 'three_harmony_water_complete');
    const selfPun = evalNatal([{ pillar: 'year', branch: '午' }, { pillar: 'month', branch: '午' }])
      .find(i => i.key === 'self_punishment_午');
    // Existing JS sort: 子 (U+5B50) vs 丑 (U+4E11) → ['丑','子'] → key harmony_丑_子.
    const pairwiseChouZi = evalNatal([{ pillar: 'year', branch: '子' }, { pillar: 'month', branch: '丑' }])
      .find(i => i.key === 'harmony_丑_子');
    assert('G16-1d Complete/self/pairwise items have empty missingBranches',
      !!completeHarmony && completeHarmony.missingBranches.length === 0 &&
      !!selfPun && selfPun.missingBranches.length === 0 &&
      !!pairwiseChouZi && pairwiseChouZi.missingBranches.length === 0,
      `complete=${completeHarmony && completeHarmony.missingBranches.length}, self=${selfPun && selfPun.missingBranches.length}, pairwise=${pairwiseChouZi && pairwiseChouZi.missingBranches.length}`);

    // ---- Requirement 1 (annual): missing branch after including incoming 未 ----
    const annPartialXu = evalGoat([{ pillar: 'year', branch: '戌' }], '未')
      .find(i => i.key === 'annual_wei_punishment_partial_xu');
    const annPartialMao = evalGoat([{ pillar: 'year', branch: '卯' }], '未')
      .find(i => i.key === 'annual_wei_wood_partial_mao');
    const annPartialSi = evalGoat([{ pillar: 'year', branch: '巳' }], '未')
      .find(i => i.key === 'annual_wei_fire_meeting_partial_si');
    const annPartialWu = evalGoat([{ pillar: 'year', branch: '午' }], '未')
      .find(i => i.key === 'annual_wei_fire_meeting_partial_wu');

    const allAnnualPartialsPresent =
      !!annPartialXu && !!annPartialMao && !!annPartialSi && !!annPartialWu;

    assert('G16-2a Annual partial punishment (戌+未) missing natal 丑',
      !!annPartialXu && annPartialXu.missingBranches.length === 1 && annPartialXu.missingBranches[0] === '丑',
      `got ${annPartialXu ? JSON.stringify(annPartialXu.missingBranches) : 'NO ITEM'}`);
    assert('G16-2b Annual partial wood (卯+未) missing natal 亥',
      !!annPartialMao && annPartialMao.missingBranches.length === 1 && annPartialMao.missingBranches[0] === '亥',
      `got ${annPartialMao ? JSON.stringify(annPartialMao.missingBranches) : 'NO ITEM'}`);
    assert('G16-2c Annual partial fire meeting (巳+未) missing natal 午',
      !!annPartialSi && annPartialSi.missingBranches.length === 1 && annPartialSi.missingBranches[0] === '午',
      `got ${annPartialSi ? JSON.stringify(annPartialSi.missingBranches) : 'NO ITEM'}`);
    assert('G16-2d Annual partial fire meeting (午+未) missing natal 巳',
      !!annPartialWu && annPartialWu.missingBranches.length === 1 && annPartialWu.missingBranches[0] === '巳',
      `got ${annPartialWu ? JSON.stringify(annPartialWu.missingBranches) : 'NO ITEM'}`);

    // Safe: null-check all four items before reading missingBranches.
    const missingNeverWei = allAnnualPartialsPresent &&
      !annPartialXu.missingBranches.includes('未') &&
      !annPartialMao.missingBranches.includes('未') &&
      !annPartialSi.missingBranches.includes('未') &&
      !annPartialWu.missingBranches.includes('未');
    assert('G16-2e Annual missingBranches never contains incoming 未',
      allAnnualPartialsPresent && missingNeverWei,
      allAnnualPartialsPresent
        ? `xu=${JSON.stringify(annPartialXu.missingBranches)}, mao=${JSON.stringify(annPartialMao.missingBranches)}, si=${JSON.stringify(annPartialSi.missingBranches)}, wu=${JSON.stringify(annPartialWu.missingBranches)}`
        : 'one or more annual partial items MISSING');

    const annCompletePun = evalGoat([{ pillar: 'year', branch: '丑' }, { pillar: 'month', branch: '戌' }], '未')
      .find(i => i.key === 'annual_wei_punishment_complete_chou_xu');
    assert('G16-2f Annual complete item has empty missingBranches',
      !!annCompletePun && annCompletePun.missingBranches.length === 0,
      `got ${annCompletePun ? JSON.stringify(annCompletePun.missingBranches) : 'NO ITEM'}`);

    // ---- Requirement 2: actual natal pillar positions ----
    const completeMeeting = evalNatal([
      { pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '卯' }, { pillar: 'day', branch: '辰' }
    ]).find(i => i.key === 'three_meeting_eastern_wood_complete');
    assert('G16-3a Complete natal interaction pillars list the three contributing positions',
      !!completeMeeting && Array.isArray(completeMeeting.pillars) && completeMeeting.pillars.length === 3 &&
      completeMeeting.pillars[0].pillar === 'year' && completeMeeting.pillars[0].branch === '寅' &&
      completeMeeting.pillars[1].pillar === 'month' && completeMeeting.pillars[1].branch === '卯' &&
      completeMeeting.pillars[2].pillar === 'day' && completeMeeting.pillars[2].branch === '辰',
      `pillars=${completeMeeting ? JSON.stringify(completeMeeting.pillars) : 'NO ITEM'}`);

    const threePillarChart = evalNatal([
      { pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '卯' }, { pillar: 'day', branch: '辰' }
    ]);
    let hasHourIn3 = false;
    threePillarChart.forEach(it => (it.pillars || []).forEach(p => { if (p.pillar === 'hour') hasHourIn3 = true; }));
    assert('G16-3b 3-pillar (unknown-time) input yields no hour pillar in any item',
      !hasHourIn3, `hasHourIn3=${hasHourIn3}`);

    const repeatFixture = evalNatal([
      { pillar: 'year', branch: '戌' }, { pillar: 'month', branch: '未' },
      { pillar: 'day', branch: '戌' }, { pillar: 'hour', branch: '未' }
    ]);
    const repeatWX = repeatFixture.find(i => i.key === 'destruction_戌_未');
    const repeatPillarLabels = repeatWX ? repeatWX.pillars.map(p => p.pillar).sort() : [];
    assert('G16-3c Repeated-branch chart pillars list all four distinct positions once each',
      !!repeatWX && repeatWX.pillars.length === 4 &&
      JSON.stringify(repeatPillarLabels) === JSON.stringify(['day', 'hour', 'month', 'year']),
      `pillars=${repeatWX ? JSON.stringify(repeatWX.pillars) : 'NO ITEM'}`);

    const sortTest = summarizeGoat([
      { pillar: 'hour', branch: '未' }, { pillar: 'day', branch: '未' },
      { pillar: 'month', branch: '未' }, { pillar: 'year', branch: '未' }
    ]);
    const sortOrder = sortTest.pillars.map(p => p.pillar);
    assert('G16-3d summarizeNatalGoat pillar order is Year → Month → Day → Hour (Year rank 0 preserved)',
      JSON.stringify(sortOrder) === JSON.stringify(['year', 'month', 'day', 'hour']),
      `got ${JSON.stringify(sortOrder)}`);

    // ---- Requirement 3: incoming 2027 Goat distinct from natal branches ----
    const annHarmonyWu = evalGoat([{ pillar: 'year', branch: '午' }], '未')
      .find(i => i.key === 'annual_wei_harmony_wu');
    assert('G16-4a Annual item marks annualBranch=未 and natalBranches exclude incoming 未',
      !!annHarmonyWu && annHarmonyWu.annualBranch === '未' &&
      Array.isArray(annHarmonyWu.natalBranches) && annHarmonyWu.natalBranches.includes('午') && !annHarmonyWu.natalBranches.includes('未') &&
      Array.isArray(annHarmonyWu.branches) && annHarmonyWu.branches.includes('午') && !annHarmonyWu.branches.includes('未'),
      `natalBranches=${annHarmonyWu ? JSON.stringify(annHarmonyWu.natalBranches) : 'NO ITEM'}`);

    const annWithNatalWei = evalGoat([{ pillar: 'year', branch: '丑' }, { pillar: 'hour', branch: '未' }], '未');
    const annWithNatalWeiItem = annWithNatalWei.find(i => i.key === 'annual_wei_clash_chou');
    assert('G16-4b With natal 未 present, annual item natalBranches still exclude incoming 未',
      !!annWithNatalWeiItem && annWithNatalWeiItem.natalBranches.includes('丑') && !annWithNatalWeiItem.natalBranches.includes('未'),
      `natalBranches=${annWithNatalWeiItem ? JSON.stringify(annWithNatalWeiItem.natalBranches) : 'NO ITEM'}`);

    const annPillars = annHarmonyWu ? annHarmonyWu.pillars : [];
    assert('G16-4c Annual item pillars never include an incoming 未 entry',
      annPillars.every(p => p.branch !== '未'),
      `pillars=${JSON.stringify(annPillars)}`);

    // ---- Requirement 4: natal Goat identification ----
    const goatAtHour = summarizeGoat([{ pillar: 'hour', branch: '未' }, { pillar: 'year', branch: '子' }]);
    assert('G16-5a summarizeNatalGoat reports hasGoat and Hour position',
      goatAtHour.hasGoat === true && goatAtHour.pillars.length === 1 &&
      goatAtHour.pillars[0].pillar === 'hour' && goatAtHour.pillars[0].branch === '未',
      `got ${JSON.stringify(goatAtHour)}`);

    const noGoat = summarizeGoat([{ pillar: 'year', branch: '子' }, { pillar: 'day', branch: '午' }]);
    assert('G16-5b summarizeNatalGoat reports no Goat when absent',
      noGoat.hasGoat === false && noGoat.pillars.length === 0,
      `got ${JSON.stringify(noGoat)}`);

    const natalWeiPlusOther = [{ pillar: 'hour', branch: '未' }, { pillar: 'year', branch: '丑' }];
    const annItemsNatalWei = evalGoat(natalWeiPlusOther, '未');
    const natalWeiSummary = summarizeGoat(natalWeiPlusOther);
    assert('G16-5c Natal 未 with other annual cards: annualGoatItems non-empty AND summarizeNatalGoat still reports hasGoat at Hour',
      annItemsNatalWei.length > 0 && natalWeiSummary.hasGoat === true &&
      natalWeiSummary.pillars.length === 1 && natalWeiSummary.pillars[0].pillar === 'hour',
      `annualItems=${annItemsNatalWei.length}, summary=${JSON.stringify(natalWeiSummary)}`);

    const natalWeiAlone = [{ pillar: 'hour', branch: '未' }];
    assert('G16-5d Natal 未 alone emits no annual item (H6 preserved) but summarizeNatalGoat reports it',
      evalGoat(natalWeiAlone, '未').length === 0 &&
      summarizeGoat(natalWeiAlone).hasGoat === true &&
      summarizeGoat(natalWeiAlone).pillars[0].pillar === 'hour');

    // ---- Requirement 5: candidate-chart position consistency ----
    const candSamePillars = evalCand([
      { year: '甲子', month: '乙丑', day: '丙未', hour: null, intervals: [{ startSec: 0, endSec: 43200 }] },
      { year: '甲子', month: '乙丑', day: '丙未', hour: null, intervals: [{ startSec: 43200, endSec: 86400 }] },
      { year: '丁子', month: '戊丑', day: '己未', hour: null, intervals: [{ startSec: 0, endSec: 86400 }] }
    ], '未');
    const ziWeiHarm = candSamePillars.natalItems.find(i => i.key === 'harm_子_未');
    assert('G16-6a Two distinct candidate charts with identical pillars → pillarsConsistent=true, count=2',
      !!ziWeiHarm && ziWeiHarm.count === 2 && ziWeiHarm.pillarsConsistent === true,
      `item=${ziWeiHarm ? JSON.stringify({ count: ziWeiHarm.count, pillarsConsistent: ziWeiHarm.pillarsConsistent }) : 'NO ITEM'}`);

    // G16-6b: chart 1 has 戌 at Year, 未 at Day; chart 2 has 未 at Month, 戌 at Day.
    // Both contain natal 戌 and 未, so destruction_戌_未 (未戌破) fires in both — at different pillar positions.
    const candDiffPillars = evalCand([
      { year: '甲戌', month: '乙丑', day: '丙未', hour: null, intervals: [{ startSec: 0, endSec: 43200 }] },
      { year: '甲子', month: '乙未', day: '丙戌', hour: null, intervals: [{ startSec: 43200, endSec: 86400 }] }
    ], '未');
    const sharedDestruction = candDiffPillars.natalItems.find(i => i.key === 'destruction_戌_未');
    assert('G16-6b Two distinct candidate charts with natal 戌–未 at differing pillars → count=2, pillarsConsistent=false',
      !!sharedDestruction && sharedDestruction.count === 2 && sharedDestruction.pillarsConsistent === false,
      `item=${sharedDestruction ? JSON.stringify({ count: sharedDestruction.count, pillarsConsistent: sharedDestruction.pillarsConsistent, pillars: sharedDestruction.pillars }) : 'NO ITEM'}`);

    const candGoatSame = summarizeGoatCand([
      { year: '甲未', month: '乙子', day: '丙丑' },
      { year: '甲子', month: '乙未', day: '丙丑' }
    ]);
    assert('G16-6c Candidate natal Goat sets differ (Year vs Month) → positionsConsistent=false, positions=null',
      candGoatSame.candidateCount === 2 && candGoatSame.chartsWithGoat === 2 &&
      candGoatSame.positionsConsistent === false && candGoatSame.positions === null,
      `got ${JSON.stringify(candGoatSame)}`);

    const candGoatIdentical = summarizeGoatCand([
      { year: '甲未', month: '乙子', day: '丙丑' },
      { year: '甲未', month: '乙寅', day: '丙卯' }
    ]);
    assert('G16-6d Candidate natal Goat sets identical (Year in both) → positionsConsistent=true with Year position',
      candGoatIdentical.candidateCount === 2 && candGoatIdentical.chartsWithGoat === 2 &&
      candGoatIdentical.positionsConsistent === true &&
      candGoatIdentical.positions.length === 1 && candGoatIdentical.positions[0].pillar === 'year',
      `got ${JSON.stringify(candGoatIdentical)}`);

    const candGoatOne = summarizeGoatCand([
      { year: '甲未', month: '乙子', day: '丙丑' },
      { year: '甲子', month: '乙寅', day: '丙卯' }
    ]);
    assert('G16-6e Only one candidate has natal Goat → chartsWithGoat=1, positionsConsistent=false, positions=null',
      candGoatOne.candidateCount === 2 && candGoatOne.chartsWithGoat === 1 &&
      candGoatOne.positionsConsistent === false && candGoatOne.positions === null,
      `got ${JSON.stringify(candGoatOne)}`);

    const candGoatNone = summarizeGoatCand([
      { year: '甲子', month: '乙丑', day: '丙寅' },
      { year: '甲午', month: '乙卯', day: '丙辰' }
    ]);
    assert('G16-6f No candidate has natal Goat → chartsWithGoat=0, positions=null',
      candGoatNone.candidateCount === 2 && candGoatNone.chartsWithGoat === 0 && candGoatNone.positions === null,
      `got ${JSON.stringify(candGoatNone)}`);

    const candGoatDedup = summarizeGoatCand([
      { year: '甲未', month: '乙子', day: '丙丑' },
      { year: '甲未', month: '乙子', day: '丙丑' },
      { year: '甲子', month: '乙寅', day: '丙卯' }
    ]);
    assert('G16-6g Duplicate candidate signatures deduped before counting natal Goat',
      candGoatDedup.candidateCount === 2 && candGoatDedup.chartsWithGoat === 1,
      `got ${JSON.stringify(candGoatDedup)}`);

    const candGoatSticky = summarizeGoatCand([
      { year: '甲未', month: '乙子', day: '丙丑' },
      { year: '甲子', month: '乙未', day: '丙丑' },
      { year: '甲子', month: '乙未', day: '丙寅' }
    ]);
    assert('G16-6h Sticky mismatch: A(Year) B(Month) C(Month) → chartsWithGoat=3, positionsConsistent=false, positions=null',
      candGoatSticky.candidateCount === 3 && candGoatSticky.chartsWithGoat === 3 &&
      candGoatSticky.positionsConsistent === false && candGoatSticky.positions === null,
      `got ${JSON.stringify(candGoatSticky)}`);

    // ---- Regression guards ----
    const natalFixtureA = evalNatal([
      { pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '卯' },
      { pillar: 'day', branch: '辰' }, { pillar: 'hour', branch: '子' }
    ]);
    const natalKeysA = natalFixtureA.map(i => i.key).sort();
    assert('G16-7a Natal fixture key set: complete eastern wood meeting present; neither harmony_子_丑 nor harmony_丑_子 present (no 丑)',
      natalKeysA.includes('three_meeting_eastern_wood_complete') &&
      !natalKeysA.includes('harmony_子_丑') &&
      !natalKeysA.includes('harmony_丑_子'),
      `keys=${JSON.stringify(natalKeysA)}`);

    const chouZiFixture = evalNatal([{ pillar: 'year', branch: '子' }, { pillar: 'month', branch: '丑' }]);
    const chouZiKeys = chouZiFixture.map(i => i.key);
    assert('G16-7b 子+丑 emits key harmony_丑_子 (existing JS sort behaviour preserved) and NOT harmony_子_丑',
      chouZiKeys.includes('harmony_丑_子') && !chouZiKeys.includes('harmony_子_丑'),
      `keys=${JSON.stringify(chouZiKeys)}`);

    const annFixtureA = evalGoat([{ pillar: 'year', branch: '丑' }, { pillar: 'month', branch: '戌' }], '未');
    const annKeysA = annFixtureA.map(i => i.key).sort();
    assert('G16-7c Annual fixture key set: complete punishment + destruction present (unchanged)',
      annKeysA.includes('annual_wei_punishment_complete_chou_xu') &&
      annKeysA.includes('annual_wei_destruction_xu'),
      `keys=${JSON.stringify(annKeysA)}`);

    const annNoWeiWei = evalGoat([{ pillar: 'year', branch: '未' }], '未');
    assert('G16-7d Natal 未 alone emits no annual_wei_* key (H6 preserved)',
      annNoWeiWei.length === 0,
      `got ${JSON.stringify(annNoWeiWei.map(i => i.key))}`);

    const natalKeysA2 = evalNatal([
      { pillar: 'year', branch: '寅' }, { pillar: 'month', branch: '卯' },
      { pillar: 'day', branch: '辰' }, { pillar: 'hour', branch: '子' }
    ]).map(i => i.key).sort();
    assert('G16-7e Natal key set deterministic across repeated calls',
      JSON.stringify(natalKeysA) === JSON.stringify(natalKeysA2));

    const metadataNoProse = evalNatal([{ pillar: 'year', branch: '寅' }, { pillar: 'day', branch: '午' }])
      .find(i => i.key === 'three_harmony_fire_partial_寅_午');
    assert('G16-7f Structured metadata stores branch chars and pillar keys only (no localized prose)',
      !!metadataNoProse &&
      metadataNoProse.branches.every(b => typeof b === 'string' && b.length === 1) &&
      metadataNoProse.missingBranches.every(b => typeof b === 'string' && b.length === 1) &&
      metadataNoProse.pillars.every(p => typeof p.pillar === 'string' && typeof p.branch === 'string' && p.branch.length === 1));

    console.log(`  [Group 16] checked ${results.length} entries so far`);
  })();

  // ============================================================
  // SUMMARY (dynamic + skipped/observed breakdown)
  // ============================================================
  const passed = results.filter(r => r.pass && !r.skipped).length;
  const failed = results.filter(r => !r.pass && !r.skipped).length;
  const skipped = results.filter(r => r.skipped).length;
  console.log(`\n===== SUMMARY: ${passed} PASSED, ${failed} FAILED, ${skipped} OBSERVED/SKIPPED (total entries: ${results.length}) =====\n`);

  if (failed > 0) {
    console.log('Failed tests:');
    results.filter(r => !r.pass && !r.skipped).forEach(r => console.log(`  ❌ ${r.name} — ${r.detail}`));
  } else {
    console.log(`🎉 All ${passed} assertion tests passed (${skipped} observational/skipped notes recorded).`);
  }

  const summaryObj = { passed, failed, skipped, total: results.length, results };
  global.BaziTestResults = summaryObj;
  return summaryObj;
})(typeof window !== 'undefined' ? window : globalThis);