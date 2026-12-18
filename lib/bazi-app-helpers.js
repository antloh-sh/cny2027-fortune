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

  // Six Destructions (六破)
  const DESTRUCTION_PAIRS = [
    ['子', '酉'],
    ['午', '卯'],
    ['辰', '丑'],
    ['未', '戌'],
    ['寅', '亥'],
    ['巳', '申']
  ];

  const SELF_PUNISHMENT_BRANCHES = ['辰', '午', '酉', '亥'];

  // Three-Branch Punishments (三刑)
  const THREE_BRANCH_PUNISHMENTS = [
    {
      id: 'yin_si_shen',
      branches: ['寅', '巳', '申'],
      labelEn: 'Yin–Si–Shen Three-Branch Punishment (Ungrateful Punishment)',
      labelZh: '寅巳申三刑（无恩之刑）',
      partialPairs: [['寅', '巳'], ['巳', '申'], ['寅', '申']]
    },
    {
      id: 'chou_xu_wei',
      branches: ['丑', '戌', '未'],
      labelEn: 'Chou–Xu–Wei Three-Branch Punishment (Bullying Punishment)',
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

  // Three Meetings (三会) — complete directional triads and two-branch partial meetings (半会)
  const THREE_MEETINGS = [
    {
      id: 'eastern_wood',
      elementEn: 'Eastern Wood',
      elementZh: '东方木',
      branches: ['寅', '卯', '辰'],
      partialPairs: [['寅', '卯'], ['卯', '辰'], ['寅', '辰']]
    },
    {
      id: 'southern_fire',
      elementEn: 'Southern Fire',
      elementZh: '南方火',
      branches: ['巳', '午', '未'],
      partialPairs: [['巳', '午'], ['午', '未'], ['巳', '未']]
    },
    {
      id: 'western_metal',
      elementEn: 'Western Metal',
      elementZh: '西方金',
      branches: ['申', '酉', '戌'],
      partialPairs: [['申', '酉'], ['酉', '戌'], ['申', '戌']]
    },
    {
      id: 'northern_water',
      elementEn: 'Northern Water',
      elementZh: '北方水',
      branches: ['亥', '子', '丑'],
      partialPairs: [['亥', '子'], ['子', '丑'], ['亥', '丑']]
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

  const BRANCH_PINYIN_EN = {
    '子': 'Zi', '丑': 'Chou', '寅': 'Yin', '卯': 'Mao',
    '辰': 'Chen', '巳': 'Si', '午': 'Wu', '未': 'Wei',
    '申': 'Shen', '酉': 'You', '戌': 'Xu', '亥': 'Hai'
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

  const BRANCH_ORDER = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

  function branchEn(b) {
    return BRANCH_PINYIN_EN[b] || ZODIAC_EN[b] || b;
  }

  function branchWithAnimalEn(b) {
    const pinyin = BRANCH_PINYIN_EN[b];
    const animal = ZODIAC_EN[b];
    if (pinyin && animal) return `${pinyin} (${animal})`;
    return animal || pinyin || b;
  }

  function formatBranchesEn(branches) {
    return (Array.isArray(branches) ? branches : []).map(branchEn).join('–');
  }

  function branchWithAnimalZh(b) {
    return ZODIAC_ZH[b] ? `${b}${ZODIAC_ZH[b]}` : b;
  }

  function formatPillarListEn(pillars) {
    return pillars.map(p => `${PILLAR_LABEL_EN[p.pillar] || p.pillar} ${branchEn(p.branch)}`).join(' & ');
  }

  function formatPillarListZh(pillars) {
    return pillars.map(p => `${PILLAR_LABEL_ZH[p.pillar] || p.pillar}${p.branch}`).join('、');
  }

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

  // ---------------------------------------------------------------------------
  // Structured-metadata helpers (Phase 2, additive)
  // ---------------------------------------------------------------------------

  function sortPillarEntries(entries) {
    const pillarRank = { year: 0, month: 1, day: 2, hour: 3 };
    return entries.slice().sort((a, b) => {
      const ra = (a.pillar in pillarRank) ? pillarRank[a.pillar] : 9;
      const rb = (b.pillar in pillarRank) ? pillarRank[b.pillar] : 9;
      if (ra !== rb) return ra - rb;
      return BRANCH_ORDER.indexOf(a.branch) - BRANCH_ORDER.indexOf(b.branch);
    });
  }

  function pillarSetKey(entries) {
    return sortPillarEntries(entries).map(p => `${p.pillar}:${p.branch}`).join('|');
  }

  function involvedPillarsFor(entries, branchList) {
    const seen = new Set();
    const out = [];
    entries.forEach(e => {
      if (branchList.includes(e.branch) && !seen.has(e.pillar)) {
        seen.add(e.pillar);
        out.push({ pillar: e.pillar, branch: e.branch });
      }
    });
    return out;
  }

  function missingBranchesFor(entries, groupBranches, extraPresent) {
    const present = new Set(entries.map(e => e.branch));
    if (Array.isArray(extraPresent)) extraPresent.forEach(b => present.add(b));
    return groupBranches.filter(b => !present.has(b));
  }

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

    THREE_BRANCH_PUNISHMENTS.forEach(group => {
      const matchedBranches = group.branches.filter(b => branchesPresent.has(b));
      if (matchedBranches.length === 3) {
        const involvedPillars = entries.filter(e => group.branches.includes(e.branch));
        addItem({
          key: `punishment_${group.id}_complete`,
          type: 'three_branch_punishment_complete',
          titleEn: `Complete ${group.labelEn}`,
          titleZh: `完整${group.labelZh}`,
          textEn: `Natal ${formatPillarListEn(involvedPillars)} form the complete ${group.labelEn}.`,
          textZh: `本命${formatPillarListZh(involvedPillars)}齐聚，构成完整${group.labelZh}。`,
          branches: group.branches.slice(),
          pillars: involvedPillarsFor(entries, group.branches),
          missingBranches: [],
          groupBranches: group.branches.slice()
        });
      } else if (matchedBranches.length === 2) {
        const pairMatch = group.partialPairs.find(pair =>
          matchedBranches.includes(pair[0]) && matchedBranches.includes(pair[1])
        );
        if (pairMatch) {
          const involvedPillars = entries.filter(e => pairMatch.includes(e.branch));
          const pairLabelEn = formatBranchesEn(pairMatch);
          const missing = missingBranchesFor(entries, group.branches);
          addItem({
            key: `punishment_${group.id}_partial_${pairMatch.join('_')}`,
            type: 'three_branch_punishment_partial',
            titleEn: `Partial ${group.labelEn} (${pairLabelEn})`,
            titleZh: `半刑：${group.labelZh}（${pairMatch.join('、')}）`,
            textEn: `Natal ${formatPillarListEn(involvedPillars)} form a partial ${group.labelEn} (${pairLabelEn}).`,
            textZh: `本命${formatPillarListZh(involvedPillars)}构成${group.labelZh}中的部分相刑（${pairMatch.join('、')}）。`,
            branches: pairMatch.slice(),
            pillars: involvedPillarsFor(entries, pairMatch),
            missingBranches: missing,
            groupBranches: group.branches.slice()
          });
        }
      }
    });

    THREE_HARMONIES.forEach(group => {
      const matchedBranches = group.branches.filter(b => branchesPresent.has(b));
      if (matchedBranches.length === 3) {
        const involvedPillars = entries.filter(e => group.branches.includes(e.branch));
        const triadEn = formatBranchesEn(group.branches);
        addItem({
          key: `three_harmony_${group.id}_complete`,
          type: 'three_harmony_complete',
          titleEn: `${triadEn} ${group.elementEn} Three Harmony`,
          titleZh: `${group.branches.join('')}三合${group.elementZh}局（三合）`,
          textEn: `Natal ${formatPillarListEn(involvedPillars)} form a complete ${triadEn} ${group.elementEn} Three Harmony combination (no elemental transformation is claimed).`,
          textZh: `本命${formatPillarListZh(involvedPillars)}构成${group.branches.join('')}三合${group.elementZh}局（仅论地支三合关系，不作化${group.elementZh}成局论）。`,
          branches: group.branches.slice(),
          pillars: involvedPillarsFor(entries, group.branches),
          missingBranches: [],
          groupBranches: group.branches.slice()
        });
      } else if (matchedBranches.length === 2 && matchedBranches.includes(group.cardinal)) {
        const pairMatch = group.partialPairs.find(pair =>
          matchedBranches.includes(pair[0]) && matchedBranches.includes(pair[1])
        );
        if (pairMatch) {
          const involvedPillars = entries.filter(e => pairMatch.includes(e.branch));
          const pairEn = formatBranchesEn(pairMatch);
          const cardinalEn = branchEn(group.cardinal);
          const missing = missingBranchesFor(entries, group.branches);
          addItem({
            key: `three_harmony_${group.id}_partial_${pairMatch.join('_')}`,
            type: 'three_harmony_partial',
            titleEn: `${pairEn} Partial ${group.elementEn} Three Harmony`,
            titleZh: `${pairMatch.join('')}半合${group.elementZh}（半合）`,
            textEn: `Natal ${formatPillarListEn(involvedPillars)} form a partial ${group.elementEn} Three Harmony pairing with cardinal branch ${cardinalEn} (no elemental transformation is claimed).`,
            textZh: `本命${formatPillarListZh(involvedPillars)}带有中神${group.cardinal}，构成${pairMatch.join('')}半合${group.elementZh}（仅论半合关系，不作化${group.elementZh}论）。`,
            branches: pairMatch.slice(),
            pillars: involvedPillarsFor(entries, pairMatch),
            missingBranches: missing,
            groupBranches: group.branches.slice()
          });
        }
      }
    });

    THREE_MEETINGS.forEach(group => {
      const matchedBranches = group.branches.filter(b => branchesPresent.has(b));
      if (matchedBranches.length === 3) {
        const involvedPillars = entries.filter(e => group.branches.includes(e.branch));
        const triadEn = formatBranchesEn(group.branches);
        addItem({
          key: `three_meeting_${group.id}_complete`,
          type: 'three_meeting_complete',
          titleEn: `${triadEn} ${group.elementEn} Three Meeting`,
          titleZh: `${group.branches.join('')}${group.elementZh}三会（三会）`,
          textEn: `Natal ${formatPillarListEn(involvedPillars)} form a complete ${triadEn} ${group.elementEn} Three Meeting relationship (no elemental transformation is claimed).`,
          textZh: `本命${formatPillarListZh(involvedPillars)}构成${group.branches.join('')}${group.elementZh}三会关系（仅论地支三会关系，不作五行化象或转化论）。`,
          branches: group.branches.slice(),
          pillars: involvedPillarsFor(entries, group.branches),
          missingBranches: [],
          groupBranches: group.branches.slice()
        });
      } else if (matchedBranches.length === 2) {
        const pairMatch = group.partialPairs.find(pair =>
          matchedBranches.includes(pair[0]) && matchedBranches.includes(pair[1])
        );
        if (pairMatch) {
          const involvedPillars = entries.filter(e => pairMatch.includes(e.branch));
          const pairEn = formatBranchesEn(pairMatch);
          const missing = missingBranchesFor(entries, group.branches);
          addItem({
            key: `three_meeting_${group.id}_partial_${pairMatch.join('_')}`,
            type: 'three_meeting_partial',
            titleEn: `${pairEn} Partial ${group.elementEn} Three Meeting`,
            titleZh: `${pairMatch.join('')}${group.elementZh}半会（半会）`,
            textEn: `Natal ${formatPillarListEn(involvedPillars)} form a partial ${group.elementEn} Three Meeting pairing (${pairEn}); this is a partial meeting rather than a complete three-branch meeting (no elemental transformation is claimed).`,
            textZh: `本命${formatPillarListZh(involvedPillars)}构成${pairMatch.join('')}${group.elementZh}半会，属部分会局而非完整三会（仅论半会关系，不作五行转化论）。`,
            branches: pairMatch.slice(),
            pillars: involvedPillarsFor(entries, pairMatch),
            missingBranches: missing,
            groupBranches: group.branches.slice()
          });
        }
      }
    });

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
        const bEn = branchEn(b);
        addItem({
          key: `self_punishment_${b}`,
          type: 'self_punishment',
          titleEn: `${branchWithAnimalEn(b)} Self-Punishment`,
          titleZh: `${branchWithAnimalZh(b)}自刑（自刑）`,
          textEn: `Repeated ${bEn} across distinct natal pillars (${formatPillarListEn(involvedPillars)}) forms a ${bEn}–${bEn} Self-Punishment.`,
          textZh: `本命${formatPillarListZh(involvedPillars)}重见${b}，构成${b}${b}自刑。`,
          branches: [b],
          pillars: involvedPillarsFor(entries, [b]),
          missingBranches: [],
          groupBranches: [b]
        });
      }
    });

    const matchPair = (list, a, b) => list.some(p => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a));
    const pairwiseAgg = new Map();

    function recordPairwiseMatch(key, builder, p1, p2, branchesArr) {
      if (!pairwiseAgg.has(key)) {
        pairwiseAgg.set(key, {
          builder,
          branches: branchesArr.slice(),
          pillarOrder: [],
          pillarMap: new Map()
        });
      }
      const entry = pairwiseAgg.get(key);
      [p1, p2].forEach(p => {
        if (!entry.pillarMap.has(p.pillar)) {
          entry.pillarOrder.push(p.pillar);
          entry.pillarMap.set(p.pillar, p);
        }
      });
    }

    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        const p1 = entries[i];
        const p2 = entries[j];
        if (p1.pillar === p2.pillar) continue;

        const a = p1.branch;
        const b = p2.branch;
        const sortedPair = [a, b].sort();
        const pairTag = `${sortedPair[0]}_${sortedPair[1]}`;
        const pairEn = `${branchEn(a)}–${branchEn(b)}`;

        if (matchPair(HARMONY_PAIRS, a, b)) {
          recordPairwiseMatch(`harmony_${pairTag}`, (spanEn, spanZh) => ({
            key: `harmony_${pairTag}`,
            type: 'six_harmony',
            titleEn: `${branchWithAnimalEn(a)} & ${branchWithAnimalEn(b)} Six Harmony`,
            titleZh: `${a}${b}六合（六合）`,
            textEn: `Natal ${spanEn} form a ${pairEn} Six Harmony relationship.`,
            textZh: `本命${spanZh}构成${a}${b}六合。`
          }), p1, p2, sortedPair);
        }
        if (matchPair(CLASH_PAIRS, a, b)) {
          recordPairwiseMatch(`clash_${pairTag}`, (spanEn, spanZh) => ({
            key: `clash_${pairTag}`,
            type: 'six_clash',
            titleEn: `${branchWithAnimalEn(a)} & ${branchWithAnimalEn(b)} Six Clash`,
            titleZh: `${a}${b}六冲（六冲）`,
            textEn: `Natal ${spanEn} form a ${pairEn} Six Clash relationship.`,
            textZh: `本命${spanZh}构成${a}${b}六冲。`
          }), p1, p2, sortedPair);
        }
        if (matchPair(HARM_PAIRS, a, b)) {
          recordPairwiseMatch(`harm_${pairTag}`, (spanEn, spanZh) => ({
            key: `harm_${pairTag}`,
            type: 'six_harm',
            titleEn: `${branchWithAnimalEn(a)} & ${branchWithAnimalEn(b)} Six Harm`,
            titleZh: `${a}${b}六害（六害）`,
            textEn: `Natal ${spanEn} form a ${pairEn} Six Harm relationship.`,
            textZh: `本命${spanZh}构成${a}${b}六害。`
          }), p1, p2, sortedPair);
        }
        if (matchPair(DESTRUCTION_PAIRS, a, b)) {
          recordPairwiseMatch(`destruction_${pairTag}`, (spanEn, spanZh) => ({
            key: `destruction_${pairTag}`,
            type: 'six_destruction',
            titleEn: `${branchWithAnimalEn(a)} & ${branchWithAnimalEn(b)} Six Destruction`,
            titleZh: `${a}${b}六破（六破）`,
            textEn: `Natal ${spanEn} form a ${pairEn} Six Destruction relationship.`,
            textZh: `本命${spanZh}构成${a}${b}六破。`
          }), p1, p2, sortedPair);
        }
        if ((a === '子' && b === '卯') || (a === '卯' && b === '子')) {
          recordPairwiseMatch('punishment_zi_mao', (spanEn, spanZh) => ({
            key: 'punishment_zi_mao',
            type: 'ungrateful_punishment',
            titleEn: 'Zi (Rat) & Mao (Rabbit) Mutual Punishment',
            titleZh: '子卯相刑（无礼之刑）',
            textEn: `Natal ${spanEn} form a Zi–Mao Mutual Punishment relationship.`,
            textZh: `本命${spanZh}构成子卯相刑（无礼之刑）。`
          }), p1, p2, ['子', '卯']);
        }
      }
    }

    pairwiseAgg.forEach(({ builder, branches, pillarOrder, pillarMap }) => {
      const involvedPillars = pillarOrder.map(k => pillarMap.get(k));
      const spanEn = formatPillarListEn(involvedPillars);
      const spanZh = formatPillarListZh(involvedPillars);
      const built = builder(spanEn, spanZh);
      built.branches = branches.slice();
      built.pillars = involvedPillarsFor(entries, branches);
      built.missingBranches = [];
      built.groupBranches = branches.slice();
      addItem(built);
    });

    return items;
  }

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
    const annual = '未';

    const hasChou = branchesPresent.has('丑');
    const hasXu = branchesPresent.has('戌');
    if (hasChou && hasXu) {
      const involved = entries.filter(e => e.branch === '丑' || e.branch === '戌');
      addItem({
        key: 'annual_wei_punishment_complete_chou_xu',
        type: 'three_branch_punishment_complete',
        titleEn: 'Complete Chou–Xu–Wei Three-Branch Punishment with 2027 Goat (Wei)',
        titleZh: '与 2027 流年未构成完整丑戌未三刑',
        textEn: `Natal ${formatPillarListEn(involved)} combine with 2027 annual Wei (Goat) to complete the Chou–Xu–Wei Three-Branch Punishment.`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊齐聚，构成完整丑戌未三刑（恃势之刑）。`,
        annualBranch: annual,
        natalBranches: ['丑', '戌'],
        branches: ['丑', '戌'],
        pillars: involvedPillarsFor(entries, ['丑', '戌']),
        missingBranches: [],
        groupBranches: ['丑', '戌', '未']
      });
    } else if (hasXu) {
      const involved = entries.filter(e => e.branch === '戌');
      addItem({
        key: 'annual_wei_punishment_partial_xu',
        type: 'three_branch_punishment_partial',
        titleEn: 'Xu (Dog) & 2027 Goat (Wei) Partial Punishment',
        titleZh: '本命戌与 2027 流年未相刑（丑戌未半刑）',
        textEn: `Natal ${formatPillarListEn(involved)} and 2027 annual Wei (Goat) form a partial Chou–Xu–Wei Three-Branch Punishment (Xu–Wei).`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊构成丑戌未三刑中的部分相刑（戌未相刑）。`,
        annualBranch: annual,
        natalBranches: ['戌'],
        branches: ['戌'],
        pillars: involvedPillarsFor(entries, ['戌']),
        missingBranches: missingBranchesFor(entries, ['丑', '戌', '未'], [annual]),
        groupBranches: ['丑', '戌', '未']
      });
    }

    const hasHai = branchesPresent.has('亥');
    const hasMao = branchesPresent.has('卯');
    if (hasHai && hasMao) {
      const involved = entries.filter(e => e.branch === '亥' || e.branch === '卯');
      addItem({
        key: 'annual_wei_wood_complete_hai_mao',
        type: 'three_harmony_complete',
        titleEn: 'Hai–Mao–Wei Wood Three Harmony with 2027 Goat (Wei)',
        titleZh: '与 2027 流年未构成亥卯未三合木局',
        textEn: `Natal ${formatPillarListEn(involved)} combine with 2027 annual Wei (Goat) to form a complete Hai–Mao–Wei Wood Three Harmony combination (no elemental transformation is claimed).`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊构成亥卯未三合木局（仅论三合关系，不作化木成局论）。`,
        annualBranch: annual,
        natalBranches: ['亥', '卯'],
        branches: ['亥', '卯'],
        pillars: involvedPillarsFor(entries, ['亥', '卯']),
        missingBranches: [],
        groupBranches: ['亥', '卯', '未']
      });
    } else if (hasMao) {
      const involved = entries.filter(e => e.branch === '卯');
      addItem({
        key: 'annual_wei_wood_partial_mao',
        type: 'three_harmony_partial',
        titleEn: 'Mao (Rabbit) & 2027 Goat (Wei) Partial Wood Three Harmony',
        titleZh: '本命卯与 2027 流年未半合木（半合）',
        textEn: `Natal ${formatPillarListEn(involved)} and 2027 annual Wei (Goat) form a partial Wood Three Harmony pairing (Mao–Wei) anchored by cardinal branch Mao (no elemental transformation is claimed).`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊构成卯未半合木（带有中神卯，不作化木论）。`,
        annualBranch: annual,
        natalBranches: ['卯'],
        branches: ['卯'],
        pillars: involvedPillarsFor(entries, ['卯']),
        missingBranches: missingBranchesFor(entries, ['亥', '卯', '未'], [annual]),
        groupBranches: ['亥', '卯', '未']
      });
    }

    const hasSi = branchesPresent.has('巳');
    const hasWu = branchesPresent.has('午');
    if (hasSi && hasWu) {
      const involved = entries.filter(e => e.branch === '巳' || e.branch === '午');
      addItem({
        key: 'annual_wei_fire_meeting_complete_si_wu',
        type: 'three_meeting_complete',
        titleEn: 'Si–Wu–Wei Southern Fire Three Meeting with 2027 Goat (Wei)',
        titleZh: '与 2027 流年未构成巳午未南方火三会',
        textEn: `Natal ${formatPillarListEn(involved)} combine with 2027 annual Wei (Goat) to form a complete Si–Wu–Wei Southern Fire Three Meeting relationship (no elemental transformation is claimed).`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊构成巳午未南方火三会关系（仅论地支三会关系，不作五行化象或转化论）。`,
        annualBranch: annual,
        natalBranches: ['巳', '午'],
        branches: ['巳', '午'],
        pillars: involvedPillarsFor(entries, ['巳', '午']),
        missingBranches: [],
        groupBranches: ['巳', '午', '未']
      });
    } else if (hasSi) {
      const involved = entries.filter(e => e.branch === '巳');
      addItem({
        key: 'annual_wei_fire_meeting_partial_si',
        type: 'three_meeting_partial',
        titleEn: 'Si (Snake) & 2027 Goat (Wei) Partial Southern Fire Three Meeting',
        titleZh: '本命巳与 2027 流年未南方火半会（半会）',
        textEn: `Natal ${formatPillarListEn(involved)} and 2027 annual Wei (Goat) form a partial Southern Fire Three Meeting pairing (Si–Wei), not a complete three-branch meeting (no elemental transformation is claimed).`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊构成巳未南方火半会，属部分会局而非完整三会（仅论半会关系，不作五行转化论）。`,
        annualBranch: annual,
        natalBranches: ['巳'],
        branches: ['巳'],
        pillars: involvedPillarsFor(entries, ['巳']),
        missingBranches: missingBranchesFor(entries, ['巳', '午', '未'], [annual]),
        groupBranches: ['巳', '午', '未']
      });
    } else if (hasWu) {
      const involved = entries.filter(e => e.branch === '午');
      addItem({
        key: 'annual_wei_fire_meeting_partial_wu',
        type: 'three_meeting_partial',
        titleEn: 'Wu (Horse) & 2027 Goat (Wei) Partial Southern Fire Three Meeting',
        titleZh: '本命午与 2027 流年未南方火半会（半会）',
        textEn: `Natal ${formatPillarListEn(involved)} and 2027 annual Wei (Goat) form a partial Southern Fire Three Meeting pairing (Wu–Wei), not a complete three-branch meeting (no elemental transformation is claimed).`,
        textZh: `本命${formatPillarListZh(involved)}与 2027 流年未羊构成午未南方火半会，属部分会局而非完整三会（仅论半会关系，不作五行转化论）。`,
        annualBranch: annual,
        natalBranches: ['午'],
        branches: ['午'],
        pillars: involvedPillarsFor(entries, ['午']),
        missingBranches: missingBranchesFor(entries, ['巳', '午', '未'], [annual]),
        groupBranches: ['巳', '午', '未']
      });
    }

    entries.forEach(p => {
      const b = p.branch;
      const pEn = `${PILLAR_LABEL_EN[p.pillar] || p.pillar} ${branchEn(b)}`;
      const pZh = `${PILLAR_LABEL_ZH[p.pillar] || p.pillar}${b}`;

      if (b === '午') {
        addItem({
          key: 'annual_wei_harmony_wu',
          type: 'six_harmony',
          titleEn: 'Wu (Horse) & 2027 Goat (Wei) Six Harmony',
          titleZh: '本命午与 2027 流年未六合（六合）',
          textEn: `Natal ${pEn} forms a Wu–Wei Six Harmony relationship with 2027 annual Wei (Goat).`,
          textZh: `本命${pZh}与 2027 流年未羊构成午未六合。`,
          annualBranch: annual,
          natalBranches: ['午'],
          branches: ['午'],
          pillars: involvedPillarsFor(entries, ['午']),
          missingBranches: [],
          groupBranches: ['午', '未']
        });
      } else if (b === '丑') {
        addItem({
          key: 'annual_wei_clash_chou',
          type: 'six_clash',
          titleEn: 'Chou (Ox) & 2027 Goat (Wei) Six Clash',
          titleZh: '本命丑与 2027 流年未六冲（六冲）',
          textEn: `Natal ${pEn} forms a Chou–Wei Six Clash relationship with 2027 annual Wei (Goat).`,
          textZh: `本命${pZh}与 2027 流年未羊构成丑未六冲。`,
          annualBranch: annual,
          natalBranches: ['丑'],
          branches: ['丑'],
          pillars: involvedPillarsFor(entries, ['丑']),
          missingBranches: [],
          groupBranches: ['丑', '未']
        });
      } else if (b === '子') {
        addItem({
          key: 'annual_wei_harm_zi',
          type: 'six_harm',
          titleEn: 'Zi (Rat) & 2027 Goat (Wei) Six Harm',
          titleZh: '本命子与 2027 流年未六害（六害）',
          textEn: `Natal ${pEn} forms a Zi–Wei Six Harm relationship with 2027 annual Wei (Goat).`,
          textZh: `本命${pZh}与 2027 流年未羊构成子未六害。`,
          annualBranch: annual,
          natalBranches: ['子'],
          branches: ['子'],
          pillars: involvedPillarsFor(entries, ['子']),
          missingBranches: [],
          groupBranches: ['子', '未']
        });
      } else if (b === '戌') {
        addItem({
          key: 'annual_wei_destruction_xu',
          type: 'six_destruction',
          titleEn: 'Xu (Dog) & 2027 Goat (Wei) Six Destruction',
          titleZh: '本命戌与 2027 流年未六破（未戌破）',
          textEn: `Natal ${pEn} forms a Wei–Xu Six Destruction relationship with 2027 annual Wei (Goat).`,
          textZh: `本命${pZh}与 2027 流年未羊构成未戌六破。`,
          annualBranch: annual,
          natalBranches: ['戌'],
          branches: ['戌'],
          pillars: involvedPillarsFor(entries, ['戌']),
          missingBranches: [],
          groupBranches: ['未', '戌']
        });
      }
    });

    return items;
  }

  function summarizeNatalGoat(pillarEntries) {
    const entries = (Array.isArray(pillarEntries) ? pillarEntries : [])
      .filter(p => p && p.branch === '未' && typeof p.pillar === 'string');
    const seen = new Set();
    const pillars = [];
    entries.forEach(e => {
      if (!seen.has(e.pillar)) {
        seen.add(e.pillar);
        pillars.push({ pillar: e.pillar, branch: '未' });
      }
    });
    return { hasGoat: pillars.length > 0, pillars: sortPillarEntries(pillars) };
  }

  function dedupeCandidateCharts(chartList) {
    const distinct = [];
    const seen = new Set();
    (Array.isArray(chartList) ? chartList : []).forEach(c => {
      if (!c) return;
      const sig = `${c.year || ''}|${c.month || ''}|${c.day || ''}`;
      if (!seen.has(sig)) {
        seen.add(sig);
        distinct.push(c);
      }
    });
    return distinct;
  }

  function candidateToPillarEntries(c) {
    return [
      { pillar: 'year', branch: c.year ? c.year[1] : null },
      { pillar: 'month', branch: c.month ? c.month[1] : null },
      { pillar: 'day', branch: c.day ? c.day[1] : null }
    ].filter(p => !!p.branch);
  }

  function summarizeNatalGoatAcrossCandidates(chartList) {
    const distinct = dedupeCandidateCharts(chartList);
    const candidateCount = distinct.length;
    let chartsWithGoat = 0;
    let firstSetKey = null;
    let firstPositions = null;
    let mismatchDetected = false;

    distinct.forEach(c => {
      const sum = summarizeNatalGoat(candidateToPillarEntries(c));
      if (!sum.hasGoat) {
        // A candidate without natal 未 makes the Goat pillar-position summary
        // inconsistent across the full candidate set.
        mismatchDetected = true;
        return;
      }
      chartsWithGoat += 1;
      const key = pillarSetKey(sum.pillars);
      if (firstSetKey === null) {
        firstSetKey = key;
        firstPositions = sum.pillars;
      } else if (key !== firstSetKey) {
        mismatchDetected = true;
      }
    });

    const positionsConsistent = chartsWithGoat > 0 && !mismatchDetected && firstSetKey !== null;
    return {
      candidateCount,
      chartsWithGoat,
      positionsConsistent,
      positions: positionsConsistent ? firstPositions : null
    };
  }

  function evaluateCandidateChartInteractions(chartList, annualBranch) {
    const distinctCharts = dedupeCandidateCharts(chartList);

    const natalAgg = new Map();
    const annualAgg = new Map();

    distinctCharts.forEach(c => {
      const pillars = candidateToPillarEntries(c);

      evaluateNatalBranchInteractions(pillars).forEach(item => {
        if (!natalAgg.has(item.key)) {
          natalAgg.set(item.key, {
            base: { ...item, count: 0 },
            pillarSetKeys: new Set(),
            branchSetKeys: new Set(),
            missingSetKeys: new Set()
          });
        }
        const agg = natalAgg.get(item.key);
        agg.base.count += 1;
        agg.pillarSetKeys.add(pillarSetKey(item.pillars || []));
        agg.branchSetKeys.add((item.branches || []).join('|'));
        agg.missingSetKeys.add((item.missingBranches || []).join('|'));
      });

      evaluateAnnualGoatInteractions(pillars, annualBranch || '未').forEach(item => {
        if (!annualAgg.has(item.key)) {
          annualAgg.set(item.key, {
            base: { ...item, count: 0 },
            pillarSetKeys: new Set(),
            branchSetKeys: new Set(),
            missingSetKeys: new Set()
          });
        }
        const agg = annualAgg.get(item.key);
        agg.base.count += 1;
        agg.pillarSetKeys.add(pillarSetKey(item.pillars || []));
        agg.branchSetKeys.add((item.branches || []).join('|'));
        agg.missingSetKeys.add((item.missingBranches || []).join('|'));
      });
    });

    function finalize(aggMap) {
      return Array.from(aggMap.values()).map(agg => {
        agg.base.pillarsConsistent = agg.pillarSetKeys.size === 1;
        agg.base.branchesConsistent = agg.branchSetKeys.size === 1;
        agg.base.missingBranchesConsistent = agg.missingSetKeys.size === 1;
        return agg.base;
      });
    }

    return {
      distinctChartCount: distinctCharts.length,
      natalItems: finalize(natalAgg),
      annualGoatItems: finalize(annualAgg)
    };
  }

  global.BaziAppTestHooks = Object.assign({}, global.BaziAppTestHooks, {
    getPopularZodiacBranch,
    mergeNuanceSegments,
    evaluateNatalBranchInteractions,
    evaluateAnnualGoatInteractions,
    evaluateCandidateChartInteractions,
    summarizeNatalGoat,
    summarizeNatalGoatAcrossCandidates
  });
})(typeof window !== 'undefined' ? window : globalThis);