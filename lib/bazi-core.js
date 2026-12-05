// lib/bazi-core.js
// Shared BaZi calculation module — used by index.html AND phase1-test-harness.html
// Per PDD Section 6: "create a shared calculation module... Avoid maintaining two
// independent versions of the same calculation functions."

(function (global) {
  'use strict';

  // ============================================================
  // Base constants
  // ============================================================
  const STEMS = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
  const BRANCHES = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];

  const STEM_ELEMENT = {
    '甲':'wood', '乙':'wood', '丙':'fire', '丁':'fire', '戊':'earth',
    '己':'earth', '庚':'metal', '辛':'metal', '壬':'water', '癸':'water'
  };
  // Yang = true, Yin = false. 甲丙戊庚壬 are Yang.
  const STEM_YINYANG = {
    '甲': 'yang', '乙': 'yin', '丙': 'yang', '丁': 'yin', '戊': 'yang',
    '己': 'yin', '庚': 'yang', '辛': 'yin', '壬': 'yang', '癸': 'yin'
  };

  const BRANCH_ELEMENT = {
    '子':'water', '丑':'earth', '寅':'wood', '卯':'wood', '辰':'earth', '巳':'fire',
    '午':'fire', '未':'earth', '申':'metal', '酉':'metal', '戌':'earth', '亥':'water'
  };

  const HIDDEN_STEMS = {
    '子':['癸'], '丑':['己','癸','辛'], '寅':['甲','丙','戊'], '卯':['乙'],
    '辰':['戊','乙','癸'], '巳':['丙','庚','戊'], '午':['丁','己'], '未':['己','丁','乙'],
    '申':['庚','壬','戊'], '酉':['辛'], '戌':['戊','辛','丁'], '亥':['壬','甲']
  };

  const CLASH = {
    '子':'午','午':'子','丑':'未','未':'丑','寅':'申','申':'寅',
    '卯':'酉','酉':'卯','辰':'戌','戌':'辰','巳':'亥','亥':'巳'
  };

  // Five element production cycle
  const PRODUCES = { 'wood':'fire', 'fire':'earth', 'earth':'metal', 'metal':'water', 'water':'wood' };
  const CONTROLS = { 'wood':'earth', 'fire':'metal', 'earth':'water', 'metal':'wood', 'water':'fire' };
  const PRODUCED_BY = { 'fire':'wood', 'earth':'fire', 'metal':'earth', 'water':'metal', 'wood':'water' };
  const CONTROLLED_BY = { 'earth':'wood', 'metal':'fire', 'water':'earth', 'wood':'metal', 'fire':'water' };

  // ============================================================
  // Ten Gods — single source of truth (fixes PDD Stage 2.1)
  // ============================================================
  // Given a Day Master stem and a target stem, return the Ten God category.
  // Categories: friend, robwealth, eatinggod, hurtingofficer, directwealth,
  //             indirectwealth, directofficer, sevenkillings, directresource, indirectresource
  function getTenGod(dayMasterStem, targetStem) {
    const dmEl = STEM_ELEMENT[dayMasterStem];
    const dmPolarity = STEM_YINYANG[dayMasterStem];
    const tEl = STEM_ELEMENT[targetStem];
    const tPolarity = STEM_YINYANG[targetStem];
    const samePolarity = (dmPolarity === tPolarity);

    // Same element → Friend or Rob Wealth
    if (tEl === dmEl) {
      return samePolarity ? 'friend' : 'robwealth';
    }
    // Day Master produces target → Eating God (same) or Hurting Officer (diff)
    if (PRODUCES[dmEl] === tEl) {
      return samePolarity ? 'eatinggod' : 'hurtingofficer';
    }
    // Day Master controls target → Direct Wealth (diff) or Indirect Wealth (same)
    if (CONTROLS[dmEl] === tEl) {
      return samePolarity ? 'indirectwealth' : 'directwealth';
    }
    // Target controls Day Master → Seven Killings (same) or Direct Officer (diff)
    if (CONTROLLED_BY[dmEl] === tEl) {
      return samePolarity ? 'sevenkillings' : 'directofficer';
    }
    // Target produces Day Master → Indirect Resource (same) or Direct Resource (diff)
    if (PRODUCED_BY[dmEl] === tEl) {
      return samePolarity ? 'indirectresource' : 'directresource';
    }
    return null;
  }

  // Ten Gods names in both languages — for display
  const TEN_GOD_NAMES = {
    friend:           { en: 'Friend',            zh: '比肩' },
    robwealth:        { en: 'Rob Wealth',        zh: '劫财' },
    eatinggod:        { en: 'Eating God',        zh: '食神' },
    hurtingofficer:   { en: 'Hurting Officer',   zh: '伤官' },
    directwealth:     { en: 'Direct Wealth',     zh: '正财' },
    indirectwealth:   { en: 'Indirect Wealth',   zh: '偏财' },
    directofficer:    { en: 'Direct Officer',    zh: '正官' },
    sevenkillings:    { en: 'Seven Killings',    zh: '七杀' },
    directresource:   { en: 'Direct Resource',   zh: '正印' },
    indirectresource: { en: 'Indirect Resource', zh: '偏印' }
  };

  // Convenience: get Ten God name directly
  function getTenGodName(dayMasterStem, targetStem, lang) {
    const key = getTenGod(dayMasterStem, targetStem);
    if (!key) return '';
    const entry = TEN_GOD_NAMES[key];
    return lang === 'zh' ? entry.zh : entry.en;
  }

  // ============================================================
  // Strength Scorer — moved unchanged from index.html
  // (Math passed Phase 1 harness — DO NOT alter weights)
  // ============================================================
  const StrengthScorer = (() => {
    function isSupport(dmEl, el) { return el === dmEl || PRODUCES[el] === dmEl; }

    function score(pillars, dayMasterStem) {
      const dmEl = STEM_ELEMENT[dayMasterStem];
      const hasHour = !!pillars.hour;
      const max = hasHour ? 100 : 81;
      let earned = 0;

      const monthBranch = pillars.month[1];
      const monthPrimaryEl = STEM_ELEMENT[HIDDEN_STEMS[monthBranch][0]];
      let monthScore = isSupport(dmEl, monthPrimaryEl) ? 40 : (PRODUCES[dmEl] === monthPrimaryEl ? 12 : 0);

      const dayBranch = pillars.day[1], yearBranch = pillars.year[1];
      if (CLASH[monthBranch] === dayBranch || CLASH[monthBranch] === yearBranch) {
        monthScore = Math.max(0, monthScore - 12);
      }
      earned += monthScore;

      const nonMonth = [dayBranch, yearBranch];
      if (hasHour) nonMonth.push(pillars.hour[1]);
      for (const br of nonMonth) {
        let bs = 0;
        (HIDDEN_STEMS[br] || []).forEach((stem, i) => {
          if (isSupport(dmEl, STEM_ELEMENT[stem])) bs += [8, 3, 1][i] || 0;
        });
        earned += bs;
      }

      const stemScores = [
        { pos: 'month', stem: pillars.month[0], pts: 10 },
        { pos: 'year',  stem: pillars.year[0],  pts: 7  }
      ];
      if (hasHour) stemScores.push({ pos: 'hour', stem: pillars.hour[0], pts: 7 });
      for (const s of stemScores) {
        if (isSupport(dmEl, STEM_ELEMENT[s.stem])) earned += s.pts;
      }

      return { earned, max, norm: (earned / max) * 100 };
    }

    // Returns: 'strong' | 'balanced' | 'weak' | 'uncertain'
    // 'uncertain' only occurs when hour is unknown AND norm is inside the PDD
    // uncertainty band (33.8% – 61.2%). This is separate from 'balanced' to
    // honor PDD Section 11.3 transparency.
    function classify(norm, hasHour) {
      if (hasHour) {
        if (norm >= 55) return 'strong';
        if (norm >= 40) return 'balanced';
        return 'weak';
      } else {
        if (norm >= 61.2) return 'strong';
        if (norm <= 33.8) return 'weak';
        // Inside the uncertain band — don't force a label
        return 'uncertain';
      }
    }

    return { score, classify };
  })();

  // ============================================================
  // Luck Pillar (大运) — Real Da Yun calculation per PDD Section 13
  // ============================================================
  // Inputs:
  //   birthSolar — a lunar-javascript Solar object (with time)
  //   gender     — 'male' | 'female'
  //   lunarJsLib — the global `Solar` and `Lunar` references (passed in)
  // Output:
  //   {
  //     direction: 'forward' | 'reverse',
  //     startingAgeYears: float,
  //     pillars: [{ stem, branch, startAge, startDate }],   // 8-10 entries
  //     currentIn2027: { stem, branch, index } | null,
  //     transition2027: { from, to, month } | null,
  //     status: 'ok' | 'suppressed' | 'uncertain',
  //     message: string (if suppressed/uncertain)
  //   }
  function getLuckPillars(birthSolar, gender, lunarJsLib) {
    const Solar = lunarJsLib.Solar;
    const Lunar = lunarJsLib.Lunar;

    if (!birthSolar || !gender || gender === 'skip') {
      return {
        direction: null, startingAgeYears: null, pillars: [],
        currentIn2027: null, transition2027: null,
        status: 'suppressed',
        message: 'Luck Pillar calculation omitted (gender not provided).'
      };
    }

    const ec = birthSolar.getLunar().getEightChar();
    const yearStem = ec.getYear()[0];
    const monthStem = ec.getMonth()[0];
    const monthBranch = ec.getMonth()[1];

    // Direction rule: Yang year + Male = forward; Yang + Female = reverse; Yin opposite
    const isYangYear = STEM_YINYANG[yearStem] === 'yang';
    const direction = (isYangYear === (gender === 'male')) ? 'forward' : 'reverse';

    // Find the nearest Jie (节) to the birth time in the direction of travel.
    // Jie are the 12 odd-indexed solar terms in the traditional list.
    const JIE_NAMES = new Set(['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒']);
    const jqTable = birthSolar.getLunar().getJieQiTable();

    // Build list of Jie timestamps near birth (within ±30 days)
    const birthMs = Date.UTC(
      birthSolar.getYear(), birthSolar.getMonth() - 1, birthSolar.getDay(),
      birthSolar.getHour(), birthSolar.getMinute(), birthSolar.getSecond()
    );

    let nearestJieMs = null;
    let nearestJieSolar = null;

    for (const [name, s] of Object.entries(jqTable)) {
      if (!JIE_NAMES.has(name)) continue;
      const jieMs = Date.UTC(s.getYear(), s.getMonth() - 1, s.getDay(), s.getHour(), s.getMinute(), s.getSecond());
      const diff = jieMs - birthMs;
      if (direction === 'forward') {
        if (diff > 0 && (nearestJieMs === null || diff < (nearestJieMs - birthMs))) {
          nearestJieMs = jieMs;
          nearestJieSolar = s;
        }
      } else {
        if (diff < 0 && (nearestJieMs === null || -diff < (birthMs - nearestJieMs))) {
          nearestJieMs = jieMs;
          nearestJieSolar = s;
        }
      }
    }

    if (nearestJieMs === null) {
      return {
        direction, startingAgeYears: null, pillars: [],
        currentIn2027: null, transition2027: null,
        status: 'suppressed',
        message: 'Unable to locate nearest Jie solar term.'
      };
    }

    // Traditional ratio: 3 days = 1 year. Days between birth and nearest Jie.
    const daysToJie = Math.abs(nearestJieMs - birthMs) / 86400000;
    const startingAgeYears = daysToJie / 3;

    // Build the 10-year pillar sequence
    // Start from the month pillar (which is the birth month's Gan Zhi),
    // then advance the stem by 1 and branch by 1 for each subsequent pillar
    // (or reverse them) up to 8 pillars.
    const stemIdx = STEMS.indexOf(monthStem);
    const branchIdx = BRANCHES.indexOf(monthBranch);

    const seq = [];
    let transitionMs = birthMs + startingAgeYears * 365.25 * 86400000;

    for (let i = 0; i < 8; i++) {
      const step = direction === 'forward' ? (i + 1) : -(i + 1);
      const s = STEMS[(stemIdx + step + 100) % 10];
      const b = BRANCHES[(branchIdx + step + 120) % 12];
      seq.push({
        stem: s,
        branch: b,
        startAge: startingAgeYears + i * 10,
        startMs: transitionMs
      });
      transitionMs += 10 * 365.25 * 86400000;
    }

    // Find current 2027 pillar and any transition in 2027
    const y2027Start = Date.UTC(2027, 0, 1);
    const y2027End = Date.UTC(2027, 11, 31, 23, 59, 59);

    let currentIn2027 = null;
    let transition2027 = null;

    for (let i = 0; i < seq.length; i++) {
      const p = seq[i];
      if (p.startMs <= y2027End && (i === seq.length - 1 || seq[i + 1].startMs > y2027Start)) {
        currentIn2027 = { stem: p.stem, branch: p.branch, index: i };
        // Check if a transition lands INSIDE 2027
        if (i > 0 && p.startMs > y2027Start && p.startMs < y2027End) {
          const d = new Date(p.startMs);
          transition2027 = {
            from: { stem: seq[i-1].stem, branch: seq[i-1].branch },
            to: { stem: p.stem, branch: p.branch },
            month: d.getUTCMonth() + 1,
            year: d.getUTCFullYear()
          };
        }
        break;
      }
    }

    return {
      direction,
      startingAgeYears,
      pillars: seq,
      currentIn2027,
      transition2027,
      status: 'ok',
      message: null
    };
  }

  // ============================================================
  // Historical timezone override resolver — moved from index.html
  // ============================================================
  function resolveHistoricalOffset(ianaTz, utcDate) {
    const overrides = global.HISTORICAL_OVERRIDES?.[ianaTz];
    if (overrides) {
      for (const row of overrides) {
        if (row.until === null || utcDate < new Date(row.until)) {
          return row.offsetMinutes;
        }
      }
    }
    return null;
  }

  // ============================================================
  // Public API
  // ============================================================
  global.BaziCore = {
    // Constants
    STEMS, BRANCHES, STEM_ELEMENT, STEM_YINYANG, BRANCH_ELEMENT, HIDDEN_STEMS,
    CLASH, PRODUCES, CONTROLS, TEN_GOD_NAMES,
    // Functions
    getTenGod, getTenGodName,
    StrengthScorer,
    getLuckPillars,
    resolveHistoricalOffset
  };

})(typeof window !== 'undefined' ? window : globalThis);