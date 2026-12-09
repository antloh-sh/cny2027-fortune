// lib/bazi-app-helpers.js
// Shared production helpers for popular Chinese zodiac boundary handling,
// Master's Nuance interval merging, and Branch Interactions (Categories A & B).

(function(global) {
  'use strict';

  const HARMONY_PAIRS = [
    ['子', '丑'], ['寅', '亥'], ['卯', '戌'],
    ['辰', '酉'], ['巳', '申'], ['午', '未']
  ];

  const CLASH_PAIRS = [
    ['子', '午'], ['丑', '未'], ['寅', '申'],
    ['卯', '酉'], ['辰', '戌'], ['巳', '亥']
  ];

  const HARM_PAIRS = [
    ['子', '未'], ['丑', '午'], ['寅', '巳'],
    ['卯', '辰'], ['申', '亥'], ['酉', '戌']
  ];

  const DESTRUCTION_PAIRS = [
    ['子', '酉'], ['丑', '辰'], ['寅', '亥'],
    ['卯', '午'], ['巳', '申'], ['未', '戌']
  ];

  const SELF_PUNISHMENT_BRANCHES = ['辰', '午', '酉', '亥'];

  // Three-Branch Punishments (三刑)
  const THREE_BRANCH_PUNISHMENTS = [
    {
      id: 'yin_si_shen',
      branches: ['寅', '巳', '申'],
      labelEn: '寅–巳–申 Three-Branch Punishment (Ungrateful Punishment / 无恩之刑)',
      labelZh: '寅巳申三刑（无恩之刑）',
      partialPairs: [['寅', '巳'], ['巳', '申'], ['寅', '申']]
    },
    {
      id: 'chou_xu_wei',
      branches: ['丑', '戌', '未'],
      labelEn: '丑–戌–未 Three-Branch Punishment (Bullying Punishment / 恃势之刑)',
      labelZh: '丑戌未三刑（恃势之刑）',
      partialPairs: [['丑', '戌'], ['戌', '未'], ['丑', '未']]
    }
  ];

  // Three Harmonies (三合) — complete triads and cardinal-branch partial pairs (半合)
  const THREE_HARMONIES = [
    {
      id: 'water',
      elementEn: 'Water',
      elementZh: '水',
      branches: ['申', '子', '辰'],
      cardinal: '子',
      partialPairs: [['申', '子'], ['子', '辰']]
    },
    {
      id: 'wood',
      elementEn: 'Wood',
      elementZh: '木',
      branches: ['亥', '卯', '未'],
      cardinal: '卯',
      partialPairs: [['亥', '卯'], ['卯', '未']]
    },
    {
      id: 'fire',
      elementEn: 'Fire',
      elementZh: '火',
      branches: ['寅', '午', '戌'],
      cardinal: '午',
      partialPairs: [['寅', '午'], ['午', '戌']]
    },
    {
      id: 'metal',
      elementEn: 'Metal',
      elementZh: '金',
      branches: ['巳', '酉', '丑'],
      cardinal: '酉',
      partialPairs: [['巳', '酉'], ['酉', '丑']]
    }
  ];

  const PILLAR_LABEL_EN = {
    year: 'Year',
    month: 'Month',
    day: 'Day',
    hour: 'Hour'
  };

  const PILLAR_LABEL_ZH = {
    year: '年支',
    month: '月支',
    day: '日支',
    hour: '时支'
  };

  const ZODIAC_EN = {
    '子': 'Rat', '丑': 'Ox', '寅': 'Tiger', '卯': 'Rabbit',
    '辰': 'Dragon', '巳': 'Snake', '午': 'Horse', '未': 'Goat',
    '申': 'Monkey', '酉': 'Rooster', '戌': 'Dog', '亥': 'Pig'
  };

  const ZODIAC_ZH = {
    '子': '鼠', '丑': '牛', '寅': '虎', '卯': '兔',
    '辰': '龙', '巳': '蛇', '午': '马', '未': '羊',
    '申': '猴', '酉': '鸡', '戌': '狗', '亥': '猪'
  };

  function branchWithAnimalEn(b) {
    return ZODIAC_EN[b] ? `${b} (${ZODIAC_EN[b]})` : b;
  }

  function branchWithAnimalZh(b) {
    return ZODIAC_ZH[b] ? `${b}${ZODIAC_ZH[b]}` : b;
  }

  function formatPillarListEn(pillars) {
    return pillars.map(p => `${PILLAR_LABEL_EN[p.pillar] || p.pillar} ${p.branch}`).join(' & ');
  }

  function formatPillarListZh(pillars) {
    return pillars.map(p => `${PILLAR_LABEL_ZH[p.pillar] || p.pillar}${p.branch}`).join('、');
  }

  /**
   * Popular Chinese zodiac year branch follows the Chinese New Year (Lunar New Year, 正月初一)
   * boundary on the unadjusted local Gregorian calendar date — separate from BaZi Year Pillar (Li Chun).
   */
  function getPopularZodiacBranch(localGregorianSolar) {
    if (!localGregorianSolar) return '未';
    if (typeof global.BaziCore !== 'undefined' && typeof global.BaziCore.getZodiacYearBranch === 'function') {
      const res = global.BaziCore.getZodiacYearBranch(localGregorianSolar, {
        Solar: typeof Solar !== 'undefined' ? Solar : undefined,
        Lunar: typeof Lunar !== 'undefined' ? Lunar : undefined
      });
      if (res && res.branch) return res.branch;
    }
    const gy = localGregorianSolar.getYear();
    const gm = localGregorianSolar.getMonth();
    const gd = localGregorianSolar.getDay();
    const noonLunar = Solar.fromYmdHms(gy, gm, gd, 12, 0, 0).getLunar();
    return noonLunar.getYearZhi();
  }

  /**
   * Merge adjacent intervals that share identical relevant chart pillars (year, month, day)
   * so Master's Nuance displays clean contiguous intervals without redundant splits.
   */
  function mergeNuanceSegments(segments) {
    if (!Array.isArray(segments) || segments.length === 0) return [];
    const sorted = segments.slice().sort((a, b) => a.startSec - b.startSec);
    const merged = [];
    for (let i = 0; i < sorted.length; i++) {
      const cur = sorted[i];
      const prev = merged.length > 0 ? merged[merged.length - 1] : null;
      if (
        prev &&
        Math.abs(prev.endSec - cur.startSec) < 1e-6 &&
        prev.year === cur.year &&
        prev.month === cur.month &&
        prev.day === cur.day
      ) {
        prev.endSec = cur.endSec;
      } else {
        merged.push({ ...cur });
      }
    }
    return merged;
  }

  /**
   * Category A: Evaluate branch interactions strictly among the natal pillars provided.
   * For known birth time, pass [year, month, day, hour]; for unknown birth time, pass [year, month, day].
   * Never compares a pillar against itself.
   */
  function evaluateNatalBranchInteractions(pillarEntries) {
    const entries = (Array.isArray(pillarEntries) ? pillarEntries : [])
      .filter(p => p && typeof p.branch === 'string' && p.branch.length > 0);
    if (entries.length < 2) return [];

    const items = [];
    const seenKeys = new Set();

    function addItem(item) {
      if (!seenKeys.has(item.key)) {
        seenKeys.add(item.key);
        items.push(item);
      }
    }

    const branchesPresent = new Set(entries.map(e => e.branch));

    // 1. Three-Branch Punishments (三刑) — complete (3 distinct branches) or partial (2 distinct branches)
    THREE_BRANCH_PUNISHMENTS.forEach(group => {
      const matchedBranches = group.branches.filter(b => branchesPresent.has(b));
      if (matchedBranches.length === 3) {
        const involvedPillars = entries.filter(e => group.branches.includes(e.branch));
        addItem({
          key: `punishment_${group.id}_complete`,
          type: 'three_branch_punishment_complete',
          titleEn: `Complete ${group.labelEn}`,
          titleZh: `完整${group.labelZh}`,
          textEn: `Natal ${formatPillarListEn(involvedPillars)} form the complete ${group.branches.join('–')} three-branch punishment (${group.labelEn}).`,
          textZh: `本命${formatPillarListZh(involvedPillars)}齐聚，构成完整${group.labelZh}。`
        });
      } else if (matchedBranches.length === 2) {
        const pairMatch = group.partialPairs.find(pair =>
          matchedBranches.includes(pair[0]) && matchedBranches.includes(pair[1])
        );
        if (pairMatch) {
          const involvedPillars = entries.filter(e => pairMatch.includes(e.branch));
          addItem({
            key: `punishment_${group.id}_partial_${pairMatch.join('_')}`,
            type: 'three_branch_punishment_partial',
            titleEn: `Partial ${group.labelEn} (${pairMatch.join('–')})`,
            titleZh: `半刑：${group.labelZh}（${pairMatch.join('、')}）`,
            textEn: `Natal ${formatPillarListEn(involvedPillars)} form a partial ${group.branches.join('–')} three-branch punishment (${pairMatch.join('–')}).`,
            textZh: `本命${formatPillarListZh(involvedPillars)}构成${group.labelZh}中的部分相刑（${pairMatch.join('、')}）。`
          });
        }
      }
    });

    // 2. Three Harmonies (三合) — complete (3 distinct branches) or cardinal-branch partial (半合)
    // Note: Do NOT claim elemental transformation.
    THREE_HARMONIES.forEach(group => {
      const matchedBranches = group.branches.filter(b => branchesPresent.has(b));
      if (matchedBranches.length === 3) {
        const involvedPillars = entries.filter(e => group.branches.includes(e.branch));
        addItem({
          key: `three_harmony_${group.id}_complete`,
          type: 'three_harmony_complete',
          titleEn: `${group.branches.join('–')} ${group.elementEn} Three Harmony (三合)`,
          titleZh: `${group.branches.join('')}三合${group.elementZh}局（三合）`,
          textEn: `Natal ${formatPillarListEn(involvedPillars)} form a complete ${group.branches.join('–')} ${group.elementEn} Three Harmony (三合) combination (no elemental transformation is claimed).`,
          textZh: `本命${formatPillarListZh(involvedPillars)}构成${group.branches.join('')}三合${group.elementZh}局（仅论地支三合关系，不作化${group.elementZh}成局论）。`
        });
      } else if (matchedBranches.length === 2 && matchedBranches.includes(group.cardinal)) {
        const pairMatch = group.partialPairs.find(pair =>
          matchedBranches.includes(pair[0]) && matchedBranches.includes(pair[1])
        );
        if (pairMatch) {
          const involvedPillars = entries.filter(e => pairMatch.includes(e.branch));
          addItem({
            key: `three_harmony_${group.id}_partial_${pairMatch.join('_')}`,
            type: 'three_harmony_partial',
            titleEn: `${pairMatch.join('–')} Partial ${group.elementEn} Three Harmony (半合)`,
            titleZh: `${pairMatch.join('')}半合${group.elementZh}（半合）`,
            textEn: `Natal ${formatPillarListEn(involvedPillars)} form a partial ${group.elementEn} Three Harmony (半合) pairing with cardinal branch ${group.cardinal} (no elemental transformation is claimed).`,
            textZh: `本命${formatPillarListZh(involvedPillars)}带有中神${group.cardinal}，构成${pairMatch.join('')}半合${group.elementZh}（仅论半合关系，不作化${group.elementZh}论）。`
          });
        }
      }
    });

    // 3. Self-Punishment (自刑) — same branch appearing in >= 2 distinct pillar positions
    const distinctPillarsByBranch = {};
    entries.forEach(e => {
      if (!distinctPillarsByBranch[e.branch]) distinctPillarsByBranch[e.branch] = new Set();
      distinctPillarsByBranch[e.branch].add(e.pillar);
    });
    SELF_PUNISHMENT_BRANCHES.forEach(b => {
      if (distinctPillarsByBranch[b] && distinctPillarsByBranch[b].size >= 2) {
        const seenPillars = new Set();
        const involvedPillars = entries.filter(e => {
          if (e.branch !== b || seenPillars.has(e.pillar)) return false;
          seenPillars.add(e.pillar);
          return true;
        });
        addItem({
          key: `self_punishment_${b}`,
          type: 'self_punishment',
          titleEn: `${branchWithAnimalEn(b)} Self-Punishment (自刑)`,
          titleZh: `${branchWithAnimalZh(b)}自刑（自刑）`,
          textEn: `Repeated ${b} across distinct natal pillars (${formatPillarListEn(involvedPillars)}) forms a ${b}–${b} Self-Punishment (自刑).`,
          textZh: `本命${formatPillarListZh(involvedPillars)}重见${b}，构成${b}${b}自刑。`
        });
      }
    });

    // 4. Pairwise Natal Interactions across distinct pillars (i < j):
    //    Six Harmonies (六合), Six Clashes (六冲), Six Harms (六害), Destruction (相破),
    //    and Ungrateful Punishment (子卯相刑).
    const matchPair = (list, a, b) => list.some(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));

    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        const p1 = entries[i];
        const p2 = entries[j];
        if (p1.pillar === p2.pillar) continue;

        const a = p1.branch;
        const b = p2.branch;
        const sortedPair = [a, b].sort();
        const pairTag = `${sortedPair[0]}_${sortedPair[1]}`;
        const spanEn = `${formatPillarListEn([p1, p2])}`;
        const spanZh = `${formatPillarListZh([p1, p2])}`;

        if (matchPair(HARMONY_PAIRS, a, b)) {
          addItem({
            key: `harmony_${pairTag}`,
            type: 'six_harmony',
            titleEn: `${branchWithAnimalEn(a)} & ${branchWithAnimalEn(b)} Six Harmony (六合)`,
            titleZh: `${a}${b}六合（六合）`,
            textEn: `Natal ${spanEn} form a ${a}–${b} Six Harmony (六合) relationship.`,
            textZh: `本命${spanZh}构成${a}${b}六合。`
          });
        }
        if (matchPair(CLASH_PAIRS, a, b)) {
          addItem({
            key: `clash_${pairTag}`,
            type: 'six_clash',
            titleEn: `${branchWithAnimalEn(a)} & ${branchWithAnimalEn(b)} Six Clash (六冲)`,
            titleZh: `${a}${b}六冲（六冲）`,
            textEn: `Natal ${spanEn} form a ${a}–${b} Six Clash (六冲) relationship.`,
            textZh: `本命${spanZh}构成${a}${b}六冲。`
          });
        }
        if (matchPair(HARM_PAIRS, a, b)) {
          addItem({
            key: `harm_${pairTag}`,
            type: 'six_harm',
            titleEn: `${branchWithAnimalEn(a)} & ${branchWithAnimalEn(b)} Six Harm (六害)`,
            titleZh: `${a}${b}六害（六害）`,
            textEn: `Natal ${spanEn} form a ${a}–${b} Six Harm (六害) relationship.`,
            textZh: `本命${spanZh}构成${a}${b}六害。`
          });
        }
        if (matchPair(DESTRUCTION_PAIRS, a, b)) {
          addItem({
            key: `destruction_${pairTag}`,
            type: 'destruction',
            titleEn: `${branchWithAnimalEn(a)} & ${branchWithAnimalEn(b)} Destruction (相破)`,
            titleZh: `${a}${b}相破（相破）`,
            textEn: `Natal ${spanEn} form a ${a}–${b} Destruction (相破) relationship.`,
            textZh: `本命${spanZh}构成${a}${b}相破。`
          });
        }
        if ((a === '子' && b === '卯') || (a === '卯' && b === '子')) {
          addItem({
            key: 'punishment_zi_mao',
            type: 'ungrateful_punishment',
            titleEn: '子 (Rat) & 卯 (Rabbit) Mutual Punishment (无礼之刑)',
            titleZh: '子卯相刑（无礼之刑）',
            textEn: `Natal ${spanEn} form a 子–卯 Mutual Punishment (无礼之刑) relationship.`,
            textZh: `本命${spanZh}构成子卯相刑（无礼之刑）。`
          });
        }
      }
    }

    return items;
  }

  /**
   * Category B: Evaluate natal branches against the 2027 annual branch 未 (Goat).
   * Explicitly does NOT emit a standalone 未–未 interaction when natal 未 meets annual 未.
   */
  function evaluateAnnualGoatInteractions(pillarEntries, annualBranch) {
    const targetBranch = annualBranch || '未';
    if (targetBranch !== '未') return [];

    const entries = (Array.isArray(pillarEntries) ? pillarEntries : [])
      .filter(p => p && typeof p.branch === 'string' && p.branch.length > 0);
    if (entries.length === 0) return [];

    const items = [];
    const seenKeys = new Set();

    function addItem(item) {
      if (!seenKeys.has(item.key)) {
        seenKeys.add(item.key);
        items.push(item);
      }
    }

    const branchesPresent = new Set(entries.map(e => e.branch));

    // Three-branch punishment with annual 未: 丑 + 戌 + 未 (complete) or 丑 + 未 / 戌 + 未 (partial)
    const hasChou = branchesPresent.has('丑');
    const hasXu = branchesPresent.has('戌');
    if (hasChou && hasXu) {
      const involved = entries.filter(e => e.branch === '丑' || e.branch === '戌');
      addItem({
        key: 'annual_wei_punishment_complete_chou_xu',
        type: 'three_branch_punishment_complete',
        titleEn: 'Complete 丑–戌–未 Three-Branch Punishment with 2027 Goat (未)',
        titleZh: '与 2027 流年未构成完整丑戌未三刑',
        textEn: `Natal ${formatPillarListEn(involved)} combine with 2027 annual 未 (Goat) to complete the 丑–戌–未 Three-Branch Punishment (恃势之刑).`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊齐聚，构成完整丑戌未三刑（恃势之刑）。`
      });
    } else if (hasXu) {
      const involved = entries.filter(e => e.branch === '戌');
      addItem({
        key: 'annual_wei_punishment_partial_xu',
        type: 'three_branch_punishment_partial',
        titleEn: '戌 (Dog) & 2027 Goat (未) Partial Punishment (丑戌未半刑)',
        titleZh: '本命戌与 2027 流年未相刑（丑戌未半刑）',
        textEn: `Natal ${formatPillarListEn(involved)} and 2027 annual 未 (Goat) form a partial 丑–戌–未 Three-Branch Punishment (戌–未).`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊构成丑戌未三刑中的部分相刑（戌未相刑）。`
      });
    }

    // Wood Three Harmony with annual 未: 亥 + 卯 + 未 (complete) or 卯 + 未 (partial; cardinal 卯 required)
    const hasHai = branchesPresent.has('亥');
    const hasMao = branchesPresent.has('卯');
    if (hasHai && hasMao) {
      const involved = entries.filter(e => e.branch === '亥' || e.branch === '卯');
      addItem({
        key: 'annual_wei_wood_complete_hai_mao',
        type: 'three_harmony_complete',
        titleEn: '亥–卯–未 Wood Three Harmony (三合木局) with 2027 Goat (未)',
        titleZh: '与 2027 流年未构成亥卯未三合木局',
        textEn: `Natal ${formatPillarListEn(involved)} combine with 2027 annual 未 (Goat) to form a complete 亥–卯–未 Wood Three Harmony (三合) (no elemental transformation is claimed).`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊构成亥卯未三合木局（仅论三合关系，不作化木成局论）。`
      });
    } else if (hasMao) {
      const involved = entries.filter(e => e.branch === '卯');
      addItem({
        key: 'annual_wei_wood_partial_mao',
        type: 'three_harmony_partial',
        titleEn: '卯 (Rabbit) & 2027 Goat (未) Partial Wood Three Harmony (半合木)',
        titleZh: '本命卯与 2027 流年未半合木（半合）',
        textEn: `Natal ${formatPillarListEn(involved)} and 2027 annual 未 (Goat) form a partial Wood Three Harmony (卯–未 半合) anchored by cardinal branch 卯 (no elemental transformation is claimed).`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊构成卯未半合木（带有中神卯，不作化木论）。`
      });
    }

    // Individual natal pillars vs. 2027 annual 未:
    // 午–未 Six Harmony, 丑–未 Six Clash (+ partial 丑戌未 punishment), 子–未 Six Harm, 戌–未 Destruction.
    // Note: 未 vs. 未 is NOT reported as a standalone interaction.
    entries.forEach(p => {
      const b = p.branch;
      const pEn = `${PILLAR_LABEL_EN[p.pillar] || p.pillar} ${b}`;
      const pZh = `${PILLAR_LABEL_ZH[p.pillar] || p.pillar}${b}`;

      if (b === '午') {
        addItem({
          key: 'annual_wei_harmony_wu',
          type: 'six_harmony',
          titleEn: '午 (Horse) & 2027 Goat (未) Six Harmony (六合)',
          titleZh: '本命午与 2027 流年未六合（六合）',
          textEn: `Natal ${pEn} forms a 午–未 Six Harmony (六合) with 2027 annual 未 (Goat).`,
          textZh: `本命${pZh}与 2027 流年未羊构成午未六合。`
        });
      } else if (b === '丑') {
        addItem({
          key: 'annual_wei_clash_chou',
          type: 'six_clash',
          titleEn: '丑 (Ox) & 2027 Goat (未) Six Clash (六冲)',
          titleZh: '本命丑与 2027 流年未六冲（六冲）',
          textEn: `Natal ${pEn} forms a 丑–未 Six Clash (六冲) (and partial 丑–戌–未 punishment axis) with 2027 annual 未 (Goat).`,
          textZh: `本命${pZh}与 2027 流年未羊构成丑未六冲（亦属丑戌未相刑之轴）。`
        });
      } else if (b === '子') {
        addItem({
          key: 'annual_wei_harm_zi',
          type: 'six_harm',
          titleEn: '子 (Rat) & 2027 Goat (未) Six Harm (六害)',
          titleZh: '本命子与 2027 流年未六害（六害）',
          textEn: `Natal ${pEn} forms a 子–未 Six Harm (六害) with 2027 annual 未 (Goat).`,
          textZh: `本命${pZh}与 2027 流年未羊构成子未六害。`
        });
      } else if (b === '戌') {
        addItem({
          key: 'annual_wei_destruction_xu',
          type: 'destruction',
          titleEn: '戌 (Dog) & 2027 Goat (未) Destruction (相破)',
          titleZh: '本命戌与 2027 流年未相破（相破）',
          textEn: `Natal ${pEn} forms an 戌–未 Destruction (相破) with 2027 annual 未 (Goat).`,
          textZh: `本命${pZh}与 2027 流年未羊构成戌未相破。`
        });
      }
    });

    return items;
  }

  /**
   * Evaluate unknown-time candidate charts independently and aggregate distinct chart occurrences
   * without merging branches across mutually exclusive intervals.
   */
  function evaluateCandidateChartInteractions(chartList, annualBranch) {
    const distinctCharts = [];
    const seenSignatures = new Set();

    (Array.isArray(chartList) ? chartList : []).forEach(c => {
      if (!c) return;
      const sig = `${c.year || ''}|${c.month || ''}|${c.day || ''}`;
      if (!seenSignatures.has(sig)) {
        seenSignatures.add(sig);
        distinctCharts.push(c);
      }
    });

    const natalAgg = new Map();
    const annualAgg = new Map();

    distinctCharts.forEach(c => {
      const pillars = [
        { pillar: 'year', branch: c.year ? c.year[1] : null },
        { pillar: 'month', branch: c.month ? c.month[1] : null },
        { pillar: 'day', branch: c.day ? c.day[1] : null }
      ].filter(p => !!p.branch);

      evaluateNatalBranchInteractions(pillars).forEach(item => {
        if (!natalAgg.has(item.key)) {
          natalAgg.set(item.key, { ...item, count: 0 });
        }
        natalAgg.get(item.key).count += 1;
      });

      evaluateAnnualGoatInteractions(pillars, annualBranch || '未').forEach(item => {
        if (!annualAgg.has(item.key)) {
          annualAgg.set(item.key, { ...item, count: 0 });
        }
        annualAgg.get(item.key).count += 1;
      });
    });

    return {
      distinctChartCount: distinctCharts.length,
      natalItems: Array.from(natalAgg.values()),
      annualGoatItems: Array.from(annualAgg.values())
    };
  }

  global.BaziAppTestHooks = Object.assign({}, global.BaziAppTestHooks, {
    getPopularZodiacBranch,
    mergeNuanceSegments,
    evaluateNatalBranchInteractions,
    evaluateAnnualGoatInteractions,
    evaluateCandidateChartInteractions
  });
})(typeof window !== 'undefined' ? window : globalThis);