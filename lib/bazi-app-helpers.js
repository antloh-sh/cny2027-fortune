// lib/bazi-app-helpers.js
// Shared production helpers for popular zodiac classification, nuance interval merging,
// and Stage A1.2 Branch Interactions (Natal, Natal vs. 2027 Annual Goat 未, and Candidate Charts).

(function(global) {
  'use strict';

  // Chinese New Year dates (Gregorian Y-M-D) for popular zodiac boundary classification
  const CNY_DATES_BY_YEAR = {
    2024: [2024, 2, 10],
    2025: [2025, 1, 29],
    2026: [2026, 2, 17],
    2027: [2027, 2, 6],
    2028: [2028, 1, 26]
  };

  const SIX_CLASH_PAIRS = [
    ['子', '午'], ['丑', '未'], ['寅', '申'],
    ['卯', '酉'], ['辰', '戌'], ['巳', '亥']
  ];

  const SIX_HARMONY_PAIRS = [
    ['子', '丑'], ['寅', '亥'], ['卯', '戌'],
    ['辰', '酉'], ['巳', '申'], ['午', '未']
  ];

  const SIX_HARM_PAIRS = [
    ['子', '未'], ['丑', '午'], ['寅', '巳'],
    ['卯', '辰'], ['申', '亥'], ['酉', '戌']
  ];

  // Three Harmonies: only complete 3-branch sets and recognised cardinal pairs are emitted;
  // elemental transformation is not claimed from branch presence alone.
  const THREE_HARMONY_GROUPS = [
    {
      keyPrefix: 'three_harmony_water',
      labelEn: 'Water Three Harmony',
      labelZh: '三合水局',
      branches: ['申', '子', '辰'],
      cardinalPairs: [['申', '子'], ['子', '辰']]
    },
    {
      keyPrefix: 'three_harmony_wood',
      labelEn: 'Wood Three Harmony',
      labelZh: '三合木局',
      branches: ['亥', '卯', '未'],
      cardinalPairs: [['亥', '卯'], ['卯', '未']]
    },
    {
      keyPrefix: 'three_harmony_fire',
      labelEn: 'Fire Three Harmony',
      labelZh: '三合火局',
      branches: ['寅', '午', '戌'],
      cardinalPairs: [['寅', '午'], ['午', '戌']]
    },
    {
      keyPrefix: 'three_harmony_metal',
      labelEn: 'Metal Three Harmony',
      labelZh: '三合金局',
      branches: ['巳', '酉', '丑'],
      cardinalPairs: [['巳', '酉'], ['酉', '丑']]
    }
  ];

  const THREE_PUNISHMENT_GROUPS = [
    {
      keyPrefix: 'punishment_yin_si_shen',
      labelEn: 'Yin–Si–Shen Punishment',
      labelZh: '寅巳申相刑',
      branches: ['寅', '巳', '申']
    },
    {
      keyPrefix: 'punishment_chou_xu_wei',
      labelEn: 'Chou–Xu–Wei Punishment',
      labelZh: '丑戌未相刑',
      branches: ['丑', '戌', '未']
    }
  ];

  const SELF_PUNISHMENT_BRANCHES = ['辰', '午', '酉', '亥'];

  function hasPair(branchSet, a, b) {
    return branchSet.has(a) && branchSet.has(b);
  }

  function getPopularZodiacBranch(solarDate) {
    if (!solarDate) return '未';
    const y = solarDate.getYear();
    const m = solarDate.getMonth();
    const d = solarDate.getDay();
    let zodiacSolarYear = y;
    const cny = CNY_DATES_BY_YEAR[y];
    if (cny) {
      const [cy, cm, cd] = cny;
      if (y < cy || (y === cy && (m < cm || (m === cm && d < cd)))) {
        zodiacSolarYear = y - 1;
      }
    } else {
      try {
        const lunar = solarDate.getLunar();
        const lYear = lunar.getYear();
        const cnySolar = Lunar.fromYmd(lYear, 1, 1).getSolar();
        if (
          y < cnySolar.getYear() ||
          (y === cnySolar.getYear() && m < cnySolar.getMonth()) ||
          (y === cnySolar.getYear() && m === cnySolar.getMonth() && d < cnySolar.getDay())
        ) {
          zodiacSolarYear = y - 1;
        }
      } catch (e) {
        if (m < 2 || (m === 2 && d < 4)) zodiacSolarYear = y - 1;
      }
    }
    const branches = (global.BaziCore && Array.isArray(global.BaziCore.BRANCHES))
      ? global.BaziCore.BRANCHES
      : ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    const idx = (((zodiacSolarYear - 1900) % 12) + 12) % 12;
    return branches[idx] || '未';
  }

  function mergeNuanceSegments(rawSegments) {
    const sorted = (Array.isArray(rawSegments) ? rawSegments : [])
      .filter(seg => typeof seg.startSec === 'number' && typeof seg.endSec === 'number' && seg.endSec - seg.startSec > 1e-6)
      .sort((a, b) => a.startSec - b.startSec);

    const merged = [];
    for (const seg of sorted) {
      const prev = merged[merged.length - 1];
      const sameState = prev &&
        prev.year === seg.year &&
        prev.month === seg.month &&
        prev.day === seg.day;
      const contiguous = prev && Math.abs(prev.endSec - seg.startSec) < 1;
      if (sameState && contiguous) {
        prev.endSec = seg.endSec;
      } else {
        merged.push({ ...seg });
      }
    }
    return merged;
  }

  function evaluateNatalBranchInteractions(positionedPillars) {
    // Preserve original pillar positions and repeated branches without mutating input
    const entries = (Array.isArray(positionedPillars) ? positionedPillars : [])
      .filter(p => p && p.branch);
    const items = [];
    const distinctBranches = new Set(entries.map(p => p.branch));

    const pillarCountByBranch = new Map();
    const pillarsByBranch = new Map();
    entries.forEach(p => {
      pillarCountByBranch.set(p.branch, (pillarCountByBranch.get(p.branch) || 0) + 1);
      const list = pillarsByBranch.get(p.branch) || [];
      list.push(p.pillar || 'pillar');
      pillarsByBranch.set(p.branch, list);
    });

    // Six Clashes
    for (const [a, b] of SIX_CLASH_PAIRS) {
      if (hasPair(distinctBranches, a, b)) {
        items.push({
          key: `clash_${a}_${b}`,
          titleEn: `${a}–${b} Six Clash`,
          titleZh: `${a}${b}六冲`,
          textEn: `Natal branches ${a} and ${b} form a traditional Six Clash pair.`,
          textZh: `本命地支 ${a} 与 ${b} 构成传统六冲。`
        });
      }
    }

    // Six Harmonies
    for (const [a, b] of SIX_HARMONY_PAIRS) {
      if (hasPair(distinctBranches, a, b)) {
        items.push({
          key: `harmony_${a}_${b}`,
          titleEn: `${a}–${b} Six Harmony`,
          titleZh: `${a}${b}六合`,
          textEn: `Natal branches ${a} and ${b} form a traditional Six Harmony pair.`,
          textZh: `本命地支 ${a} 与 ${b} 构成传统六合。`
        });
      }
    }

    // Six Harms
    for (const [a, b] of SIX_HARM_PAIRS) {
      if (hasPair(distinctBranches, a, b)) {
        items.push({
          key: `harm_${a}_${b}`,
          titleEn: `${a}–${b} Six Harm`,
          titleZh: `${a}${b}六害`,
          textEn: `Natal branches ${a} and ${b} form a traditional Six Harm pair.`,
          textZh: `本命地支 ${a} 与 ${b} 构成传统六害。`
        });
      }
    }

    // Three-branch Punishments (complete vs. partial)
    for (const grp of THREE_PUNISHMENT_GROUPS) {
      const present = grp.branches.filter(b => distinctBranches.has(b));
      if (present.length === 3) {
        items.push({
          key: `${grp.keyPrefix}_complete`,
          titleEn: `Complete ${grp.labelEn}`,
          titleZh: `${grp.labelZh}（完整）`,
          textEn: `All three branches (${grp.branches.join('、')}) are present in the natal chart.`,
          textZh: `本命地支齐见 ${grp.branches.join('、')}，构成完整三刑组合。`
        });
      } else if (present.length === 2) {
        items.push({
          key: `${grp.keyPrefix}_partial_${present.join('_')}`,
          titleEn: `Partial ${grp.labelEn} (${present.join('–')})`,
          titleZh: `${grp.labelZh}（偏刑：${present.join('、')}）`,
          textEn: `Two branches of the ${grp.branches.join('–')} punishment group (${present.join(' and ')}) appear in the natal chart.`,
          textZh: `本命地支见 ${grp.branches.join('、')} 刑组中的 ${present.join('、')}。`
        });
      }
    }

    // Zi–Mao punishment
    if (hasPair(distinctBranches, '子', '卯')) {
      items.push({
        key: 'punishment_zi_mao',
        titleEn: 'Zi–Mao Punishment',
        titleZh: '子卯相刑',
        textEn: 'Natal branches 子 and 卯 form a traditional punishment pair.',
        textZh: '本命地支 子 与 卯 构成传统相刑。'
      });
    }

    // Repeated branch self-punishment across >= 2 distinct pillars (never within a single pillar)
    for (const b of SELF_PUNISHMENT_BRANCHES) {
      const count = pillarCountByBranch.get(b) || 0;
      if (count >= 2) {
        const pilList = (pillarsByBranch.get(b) || []).join(', ');
        items.push({
          key: `self_punishment_${b}`,
          titleEn: `${b} Self-Punishment (${count} pillars)`,
          titleZh: `${b}自刑（见于 ${count} 柱）`,
          textEn: `Branch ${b} appears across ${count} distinct natal pillars (${pilList}), matching a self-punishment pattern.`,
          textZh: `地支 ${b} 见于 ${count} 个不同本命柱位（${pilList}），符合自刑组合。`
        });
      }
    }

    // Three Harmonies: Complete (all 3) or recognised cardinal pairs only
    for (const grp of THREE_HARMONY_GROUPS) {
      const present = grp.branches.filter(b => distinctBranches.has(b));
      if (present.length === 3) {
        items.push({
          key: `${grp.keyPrefix}_complete`,
          titleEn: `Complete ${grp.labelEn} (${grp.branches.join('–')})`,
          titleZh: `${grp.labelZh}（完整：${grp.branches.join('、')}）`,
          textEn: `All three branches (${grp.branches.join('、')}) are present in the natal chart (branch combination only; elemental transformation is not claimed).`,
          textZh: `本命地支齐见 ${grp.branches.join('、')}（仅作地支组合参考，不作五行化气论断）。`
        });
      } else {
        for (const [p1, p2] of grp.cardinalPairs) {
          if (hasPair(distinctBranches, p1, p2)) {
            items.push({
              key: `${grp.keyPrefix}_partial_${p1}_${p2}`,
              titleEn: `Partial ${grp.labelEn} (${p1}–${p2})`,
              titleZh: `半合${grp.labelZh.replace(/^三合/, '')}（${p1}、${p2}）`,
              textEn: `Natal branches ${p1} and ${p2} form a recognised partial combination of ${grp.branches.join('–')}.`,
              textZh: `本命地支 ${p1} 与 ${p2} 构成 ${grp.branches.join('、')} 的半合组合。`
            });
          }
        }
      }
    }

    return items;
  }

  function evaluateAnnualGoatInteractions(positionedPillars, annualBranch = '未') {
    const entries = (Array.isArray(positionedPillars) ? positionedPillars : [])
      .filter(p => p && p.branch);
    const natalBranches = new Set(entries.map(p => p.branch));
    const items = [];

    if (annualBranch !== '未') return items;

    if (natalBranches.has('丑')) {
      items.push({
        key: 'annual_wei_clash_chou',
        titleEn: 'Chou–Wei Six Clash (Natal 丑 with 2027 未)',
        titleZh: '丑未六冲（本命丑与 2027 未）',
        textEn: 'Natal 丑 forms a Six Clash with the 2027 annual branch 未.',
        textZh: '本命地支 丑 与 2027 流年地支 未 构成六冲。'
      });
    }

    if (natalBranches.has('午')) {
      items.push({
        key: 'annual_wei_harmony_wu',
        titleEn: 'Wu–Wei Six Harmony (Natal 午 with 2027 未)',
        titleZh: '午未六合（本命午与 2027 未）',
        textEn: 'Natal 午 forms a Six Harmony with the 2027 annual branch 未.',
        textZh: '本命地支 午 与 2027 流年地支 未 构成六合。'
      });
    }

    if (natalBranches.has('子')) {
      items.push({
        key: 'annual_wei_harm_zi',
        titleEn: 'Zi–Wei Six Harm (Natal 子 with 2027 未)',
        titleZh: '子未六害（本命子与 2027 未）',
        textEn: 'Natal 子 forms a Six Harm with the 2027 annual branch 未.',
        textZh: '本命地支 子 与 2027 流年地支 未 构成六害。'
      });
    }

    if (natalBranches.has('丑') && natalBranches.has('戌')) {
      items.push({
        key: 'annual_wei_punishment_complete_chou_xu',
        titleEn: 'Complete Chou–Xu–Wei Punishment (Natal 丑, 戌 with 2027 未)',
        titleZh: '丑戌未三刑完整组合（本命丑、戌与 2027 未）',
        textEn: 'Natal 丑 and 戌 together with 2027 annual 未 complete the 丑–戌–未 punishment set.',
        textZh: '本命地支 丑、戌 与 2027 流年 未 齐见 丑戌未 刑组。'
      });
    } else if (natalBranches.has('戌')) {
      items.push({
        key: 'annual_wei_punishment_partial_xu',
        titleEn: 'Partial Chou–Xu–Wei Punishment (Natal 戌 with 2027 未)',
        titleZh: '丑戌未刑组偏见（本命戌与 2027 未）',
        textEn: 'Natal 戌 with 2027 annual 未 forms a partial 丑–戌–未 punishment pattern.',
        textZh: '本命地支 戌 与 2027 流年 未 构成 丑戌未 刑组的局部组合。'
      });
    }

    if (natalBranches.has('亥') && natalBranches.has('卯')) {
      items.push({
        key: 'annual_wei_wood_complete_hai_mao',
        titleEn: 'Complete Wood Three Harmony (Natal 亥, 卯 with 2027 未)',
        titleZh: '三合木局完整组合（本命亥、卯与 2027 未）',
        textEn: 'Natal 亥 and 卯 together with 2027 annual 未 complete the 亥–卯–未 Wood Three Harmony.',
        textZh: '本命地支 亥、卯 与 2027 流年 未 齐见 亥卯未 三合木局。'
      });
    } else if (natalBranches.has('卯')) {
      items.push({
        key: 'annual_wei_wood_partial_mao',
        titleEn: 'Partial Wood Three Harmony (Natal 卯 with 2027 未)',
        titleZh: '半合木局（本命卯与 2027 未）',
        textEn: 'Natal 卯 with 2027 annual 未 forms a partial Wood Three Harmony combination.',
        textZh: '本命地支 卯 与 2027 流年 未 构成半合木局。'
      });
    }

    return items;
  }

  function evaluateCandidateChartInteractions(chartList, annualBranch = '未') {
    const list = Array.isArray(chartList) ? chartList : [];
    const seenSignatures = new Set();
    const distinctCharts = [];

    for (const c of list) {
      if (!c) continue;
      const sig = `${c.year || ''}|${c.month || ''}|${c.day || ''}|${c.hour || ''}`;
      if (!seenSignatures.has(sig)) {
        seenSignatures.add(sig);
        distinctCharts.push(c);
      }
    }

    const natalCounts = new Map();
    const natalMeta = new Map();
    const annualCounts = new Map();
    const annualMeta = new Map();

    distinctCharts.forEach(c => {
      const pillars = [
        { pillar: 'year', branch: c.year ? c.year[1] : null },
        { pillar: 'month', branch: c.month ? c.month[1] : null },
        { pillar: 'day', branch: c.day ? c.day[1] : null },
        { pillar: 'hour', branch: c.hour ? c.hour[1] : null }
      ].filter(p => !!p.branch);

      const nItems = evaluateNatalBranchInteractions(pillars);
      const seenN = new Set();
      nItems.forEach(it => {
        if (!seenN.has(it.key)) {
          seenN.add(it.key);
          natalCounts.set(it.key, (natalCounts.get(it.key) || 0) + 1);
          if (!natalMeta.has(it.key)) natalMeta.set(it.key, it);
        }
      });

      const aItems = evaluateAnnualGoatInteractions(pillars, annualBranch);
      const seenA = new Set();
      aItems.forEach(it => {
        if (!seenA.has(it.key)) {
          seenA.add(it.key);
          annualCounts.set(it.key, (annualCounts.get(it.key) || 0) + 1);
          if (!annualMeta.has(it.key)) annualMeta.set(it.key, it);
        }
      });
    });

    const natalItems = [...natalMeta.entries()].map(([key, meta]) => ({
      ...meta,
      count: natalCounts.get(key) || 0
    }));

    const annualGoatItems = [...annualMeta.entries()].map(([key, meta]) => ({
      ...meta,
      count: annualCounts.get(key) || 0
    }));

    return {
      distinctChartCount: distinctCharts.length,
      natalItems,
      annualGoatItems
    };
  }

  global.BaziAppTestHooks = Object.freeze({
    getPopularZodiacBranch,
    mergeNuanceSegments,
    evaluateNatalBranchInteractions,
    evaluateAnnualGoatInteractions,
    evaluateCandidateChartInteractions
  });
})(typeof window !== 'undefined' ? window : globalThis);
