const STEM_EN = {
  '甲': 'Yang Wood', '乙': 'Yin Wood', '丙': 'Yang Fire', '丁': 'Yin Fire', '戊': 'Yang Earth',
  '己': 'Yin Earth', '庚': 'Yang Metal', '辛': 'Yin Metal', '壬': 'Yang Water', '癸': 'Yin Water'
};
const BRANCH_EN = {
  '子': 'Rat', '丑': 'Ox', '寅': 'Tiger', '卯': 'Rabbit', '辰': 'Dragon', '巳': 'Snake',
  '午': 'Horse', '未': 'Goat', '申': 'Monkey', '酉': 'Rooster', '戌': 'Dog', '亥': 'Pig'
};
const BRANCH_ZH = {
  '子': '子鼠', '丑': '丑牛', '寅': '寅虎', '卯': '卯兔', '辰': '辰龙', '巳': '巳蛇',
  '午': '午马', '未': '未羊', '申': '申猴', '酉': '酉鸡', '戌': '戌狗', '亥': '亥猪'
};
const PILLAR_LABEL_EN = {
  year: 'Year',
  month: 'Month',
  day: 'Day',
  hour: 'Hour'
};
const PILLAR_LABEL_ZH = {
  year: '年柱',
  month: '月柱',
  day: '日柱',
  hour: '时柱'
};
const STRENGTH_CLASS_ZH = {
  'strong': '身强',
  'weak': '身弱',
  'balanced': '中和',
  'uncertain': '待定'
};

const BRANCH_PLAIN_TEMPLATES = {
  three_branch_punishment_complete: {
    headingEn: 'Traditional Three-Sign Pattern — Complete Set',
    headingZh: '传统三刑格局 · 完整组合',
    termEn: 'Three-Branch Punishment (Complete)',
    termZh: '三刑（完整成局）',
    bodyEn: 'All three animal signs associated with this traditional three-sign pattern appear in the chart. Traditionally, this grouping is associated with heightened movement or friction; it is a cultural reference rather than a prediction of events.',
    bodyZh: '命盘中集齐了该传统三支组合所对应的三种生肖地支。传统命理常将其与变动或摩擦联系起来，仅作文化参考，并非必然发生的具体事件。'
  },
  three_branch_punishment_partial: {
    headingEn: 'Traditional Three-Sign Pattern — Partial Match',
    headingZh: '传统三刑格局 · 部分出现',
    termEn: 'Three-Branch Punishment (Partial)',
    termZh: '三刑（偏局／见其二）',
    bodyEn: 'The chart includes part of a traditional three-sign grouping rather than all three signs. Traditionally, this pairing is associated with possible tension or friction; it does not predict conflict or misfortune.',
    bodyZh: '命盘中出现了该传统三支组合的部分地支，尚未集齐全部三支。传统上常与潜在张力或摩擦相关，并不预示冲突或厄运。'
  },
  three_harmony_complete: {
    headingEn: 'Traditional Three-Sign Harmony — Complete Set',
    headingZh: '传统三合局 · 完整组合',
    termEn: 'Three Harmony (Complete)',
    termZh: '三合局（完整成局）',
    bodyEn: 'All three animal signs of this traditional harmony group appear together in the chart. Traditionally, it is associated with alignment and shared momentum, without guaranteeing specific outcomes or claiming an elemental transformation.',
    bodyZh: '命盘中集齐了该传统三合组合的三种地支。传统上常与协同、顺势相呼应，既不保证特定结果，也不代表五行必然转化。'
  },
  three_harmony_partial: {
    headingEn: 'Traditional Three-Sign Harmony — Partial Match',
    headingZh: '传统三合局 · 部分出现',
    termEn: 'Three Harmony (Partial)',
    termZh: '三合（半合／见其二）',
    bodyEn: 'Two of the three animal signs from this traditional harmony group appear in the chart, forming a partial match. Traditionally, it suggests supportive alignment in part, without promising favourable events or claiming elemental transformation.',
    bodyZh: '命盘中出现了该传统三合组合中的两种地支，属于部分契合。传统上可视作局部呼应，并不承诺顺利结果，也不代表五行转化。'
  },
  three_meeting_complete: {
    headingEn: 'Traditional Seasonal Sign Grouping — Complete Set',
    headingZh: '传统三会局 · 完整组合',
    termEn: 'Three Meetings (Complete)',
    termZh: '三会局（完整成局）',
    bodyEn: 'All three seasonal animal signs of this traditional grouping appear in the chart. Traditionally, it reflects a concentrated seasonal theme, without predicting outcomes or claiming that an elemental transformation has occurred.',
    bodyZh: '命盘中集齐了该传统三会组合的三种同季地支。传统上体现较为集中的季节气场意象，不作事件预测，也不表示发生了五行转化。'
  },
  three_meeting_partial: {
    headingEn: 'Traditional Seasonal Sign Grouping — Partial Match',
    headingZh: '传统三会局 · 部分出现',
    termEn: 'Three Meetings (Partial)',
    termZh: '三会（局部／见其二）',
    bodyEn: 'Two of the three animal signs associated with this seasonal grouping appear in the chart, so the grouping is incomplete. No elemental transformation is implied, and this does not predict specific events.',
    bodyZh: '命盘中出现了该传统三会组合中的两种地支，组合尚不完整。此处不代表发生五行转化，也不预示具体事件。'
  },
  self_punishment: {
    headingEn: 'Repeated Sign Pattern in Chart',
    headingZh: '命盘同支重复格局',
    termEn: 'Self-Punishment',
    termZh: '自刑',
    bodyEn: 'The same animal sign appears more than once across chart positions in a traditional pattern. Traditionally, it is viewed as a theme of inner deliberation or self-reflection, not as a personal flaw or prediction of hardship.',
    bodyZh: '命盘不同柱位中出现了相同的地支，构成传统上的同支重复格局。传统上多从自我审视或内心斟酌的角度理解，并非对个人品行或遭遇的定论。'
  },
  six_harmony: {
    headingEn: 'Traditional Two-Sign Pairing — Coming Together',
    headingZh: '传统六合配对 · 协力相合',
    termEn: 'Six Harmony',
    termZh: '六合',
    bodyEn: 'These two animal signs form a traditional pairing associated with cooperation, affinity, or coming together. This is a cultural association and does not promise favourable events.',
    bodyZh: '这两个地支构成传统六合配对，传统上常与合作、融洽或彼此靠拢相关。这属于文化意象参考，并不保证出现顺遂事件。'
  },
  six_clash: {
    headingEn: 'Traditional Two-Sign Pairing — Contrasting Pull',
    headingZh: '传统六冲配对 · 方向对冲',
    termEn: 'Six Clash',
    termZh: '六冲',
    bodyEn: 'These two animal signs sit opposite one another in the traditional cycle. Traditionally, this pairing is associated with contrasting perspectives, change, or friction, rather than a certain event or outcome.',
    bodyZh: '这两个地支在传统方位上处于相对位置。传统上常与观点差异、变动或摩擦联系在一起，并非必然发生某件事或某种结果。'
  },
  six_harm: {
    headingEn: 'Traditional Two-Sign Pairing — Subtle Friction',
    headingZh: '传统六害配对 · 暗中掣肘',
    termEn: 'Six Harm',
    termZh: '六害',
    bodyEn: 'These two animal signs form a traditional pairing associated with subtle friction or mutual interference. In everyday terms, it invites thoughtful communication rather than serving as a prediction of trouble.',
    bodyZh: '这两个地支构成传统六害配对，传统上常与细微摩擦或彼此牵制相关。日常理解上更提示留意沟通与分寸，而非预示困厄。'
  },
  six_destruction: {
    headingEn: 'Traditional Two-Sign Pairing — Disruption or Adjustment',
    headingZh: '传统六破配对 · 格局折损／调整',
    termEn: 'Six Destruction',
    termZh: '六破',
    bodyEn: 'These two animal signs form a traditional pairing associated with disruption, breaking up an existing pattern, or needing adjustment. Traditionally, this is a cautious cultural theme rather than an alarming prediction.',
    bodyZh: '这两个地支构成传统六破配对，传统上常与原有格局受到冲击、拆解或需要调整相关。这属于审慎的文化参考，并非危言耸听的预言。'
  },
  ungrateful_punishment: {
    headingEn: 'Traditional Two-Sign Pattern — Differences in Courtesy and Boundaries',
    headingZh: '传统双支关系 · 礼节与分寸',
    termEn: 'Zi–Mao Mutual Punishment (Traditional term: Discourtesy Punishment)',
    termZh: '子卯相刑（无礼之刑）',
    bodyEn: 'This traditional pairing involves the Rat and Rabbit signs. Classical BaZi terminology associates it with questions of courtesy, respect and appropriate boundaries. It is a cultural interpretation, not a judgement of anyone\'s character or a prediction of conflict.',
    bodyZh: '这组传统配对涉及子鼠与卯兔。传统命理常从礼节、尊重与相处分寸的角度理解这一关系。此处仅作文化参考，并非对个人品格的评判，也不预示必然发生冲突。'
  }
};

const {
  getPopularZodiacBranch,
  mergeNuanceSegments,
  evaluateNatalBranchInteractions,
  evaluateAnnualGoatInteractions,
  evaluateCandidateChartInteractions
} = window.BaziAppTestHooks;

let _lastFortuneSnapshot = null;

function translatePillar(pillarStr, lang) {
  if (!pillarStr || pillarStr === '未知' || pillarStr === 'Unknown') return lang === 'zh' ? '未知' : 'Unknown';
  if (lang === 'zh') return pillarStr;
  return `${STEM_EN[pillarStr[0]] || pillarStr[0]} ${BRANCH_EN[pillarStr[1]] || pillarStr[1]}`;
}

function formatVaryingPillar(values, lang) {
  const unique = [...new Set(values.filter(Boolean))];
  if (unique.length === 0) return lang === 'zh' ? '未知' : 'Unknown';
  return unique.map(v => translatePillar(v, lang)).join(' / ');
}

function formatStrengthClassList(list, lang) {
  if (!Array.isArray(list) || list.length === 0) return '';
  if (lang === 'zh') {
    return list.map(k => STRENGTH_CLASS_ZH[k] || k).join('、');
  }
  return list.join(', ');
}

function setBanner(el, visible, msg) {
  if (!el) return;
  el.style.display = visible ? 'block' : 'none';
  el.textContent = visible ? (msg || '') : '';
}

function composeHealthGuidance(baseGuidance, strengthNote, lang) {
  if (!strengthNote) return baseGuidance;
  const suffix = lang === 'zh'
    ? '（以上仅为一般身心保健参考，不构成医疗建议。）'
    : ' (General wellbeing guidance only, not medical advice.)';
  const idx = baseGuidance.lastIndexOf(suffix);
  if (idx === -1) {
    return `${baseGuidance} ${strengthNote}`;
  }
  const body = baseGuidance.slice(0, idx);
  return `${body} ${strengthNote}${suffix}`;
}

function branchZhChar(b) {
  const v = BRANCH_ZH[b] || b;
  return typeof v === 'string' && v.length > 0 ? v.charAt(0) : b;
}

function branchZhWithAnimal(b) {
  const char = branchZhChar(b);
  const animal = BRANCH_ZH[b] ? BRANCH_ZH[b].slice(1) : '';
  return animal ? `${char}（${animal}）` : char;
}

function formatPillarsWithBranches(pillars, lang) {
  if (!Array.isArray(pillars) || pillars.length === 0) return '';
  if (lang === 'zh') {
    return pillars.map(p => {
      const label = PILLAR_LABEL_ZH[p.pillar] || p.pillar;
      return `${label}${branchZhChar(p.branch)}`;
    }).join('、');
  }
  return pillars.map(p => {
    const label = PILLAR_LABEL_EN[p.pillar] || p.pillar;
    const branch = BRANCH_EN[p.branch] || p.branch;
    return `${label} ${branch}`;
  }).join(', ');
}

function formatMissingBranches(missingBranches, lang) {
  if (!Array.isArray(missingBranches) || missingBranches.length === 0) return '';
  if (lang === 'zh') {
    return missingBranches.map(b => branchZhWithAnimal(b)).join('、');
  }
  return missingBranches.map(b => BRANCH_EN[b] || b).join(', ');
}

function formatPillarPositionsOnly(pillars, lang) {
  if (!Array.isArray(pillars) || pillars.length === 0) return '';

  if (lang === 'zh') {
    const labels = {
      year: '年支',
      month: '月支',
      day: '日支',
      hour: '时支'
    };
    return pillars.map(p => labels[p.pillar] || p.pillar).join('、');
  }

  return pillars.map(p => PILLAR_LABEL_EN[p.pillar] || p.pillar).join(', ');
}

function extractBranchesFromItem(item) {
  if (Array.isArray(item.natalBranches) && item.natalBranches.length > 0) {
    return item.natalBranches.filter(b => BRANCH_EN[b]);
  }
  if (Array.isArray(item.branches) && item.branches.length > 0) {
    return item.branches.filter(b => BRANCH_EN[b]);
  }
  const sourceText = `${item.key || ''} ${item.titleZh || ''} ${item.textZh || ''}`;
  const found = [];
  for (const ch of sourceText) {
    if (BRANCH_EN[ch] && !found.includes(ch)) {
      found.push(ch);
    }
  }
  return found;
}

function extractPillarsFromItem(item) {
  if (Array.isArray(item.pillars) && item.pillars.length > 0) {
    return item.pillars;
  }
  const sourceText = `${item.textEn || ''} ${item.titleEn || ''}`;
  const found = [];
  ['year', 'month', 'day', 'hour'].forEach(p => {
    if (new RegExp(`\\b${p}\\b`, 'i').test(sourceText)) {
      found.push(p);
    }
  });
  return found;
}

function buildPlainInteractionPresentation(item, lang) {
  const typeKey = item && item.type ? item.type : '';
  const tpl = BRANCH_PLAIN_TEMPLATES[typeKey];
  const branches = extractBranchesFromItem(item || {});
  const structuredPillars = Array.isArray(item && item.pillars) ? item.pillars : null;
  const pillarsFallback = extractPillarsFromItem(item || {});
  const hasAnnual = !!(item && item.annualBranch);
  const missingBranches = (item && Array.isArray(item.missingBranches)) ? item.missingBranches : [];
  const isCandidate = !!(item && typeof item.count === 'number');

  if (!tpl) {
    const fallbackTitle = lang === 'zh' ? (item.titleZh || '') : (item.titleEn || '');
    const fallbackBody = lang === 'zh' ? (item.textZh || '') : (item.textEn || '');
    return { heading: fallbackTitle, body: fallbackBody, secondaryTerm: '' };
  }

  const showPositions = structuredPillars
    ? (!isCandidate || item.pillarsConsistent === true)
    : (pillarsFallback.length > 0);

  const showMissing = missingBranches.length > 0 && (!isCandidate || item.missingBranchesConsistent !== false);

  if (lang === 'zh') {
    const parts = [];

    if (hasAnnual) {
      const natalList = branches.length > 0
        ? `本命地支：${branches.map(b => branchZhWithAnimal(b)).join('、')}。`
        : '';
      if (natalList) parts.push(natalList);
      parts.push('2027 流年支：未（羊）。');
    } else if (branches.length > 0) {
      parts.push(`涉及地支：${branches.map(b => branchZhWithAnimal(b)).join('、')}。`);
    }

    if (showPositions) {
      const posStr = structuredPillars
        ? formatPillarsWithBranches(structuredPillars, 'zh')
        : pillarsFallback.map(p => PILLAR_LABEL_ZH[p] || p).join('、');
      if (posStr) parts.push(`涉及柱位：${posStr}。`);
    }

    if (showMissing) {
      const missingStr = formatMissingBranches(missingBranches, 'zh');
      parts.push(`尚缺${missingStr}方可成局。`);
    }

    const detail = parts.filter(Boolean).join(' ');
    return {
      heading: tpl.headingZh,
      body: detail ? `${tpl.bodyZh} ${detail}` : tpl.bodyZh,
      secondaryTerm: `传统术语：${tpl.termZh}`
    };
  }

  const partsEn = [];

  if (hasAnnual) {
    if (branches.length > 0) {
      partsEn.push(`Natal branches: ${branches.map(b => BRANCH_EN[b] || b).join(', ')}.`);
    }
    partsEn.push('2027 incoming branch: Wei (Goat).');
  } else if (branches.length > 0) {
    partsEn.push(`Signs involved: ${branches.map(b => BRANCH_EN[b] || b).join(', ')}.`);
  }

  if (showPositions) {
    const posStr = structuredPillars
      ? formatPillarsWithBranches(structuredPillars, 'en')
      : pillarsFallback.map(p => PILLAR_LABEL_EN[p] || p).join(', ');
    if (posStr) partsEn.push(`Chart positions: ${posStr}.`);
  }

  if (showMissing) {
    const missingStr = formatMissingBranches(missingBranches, 'en');
    partsEn.push(`To complete this grouping, ${missingStr} is not present in the chart.`);
  }

  const detailEn = partsEn.filter(Boolean).join(' ');
  return {
    heading: tpl.headingEn,
    body: detailEn ? `${tpl.bodyEn} ${detailEn}` : tpl.bodyEn,
    secondaryTerm: `Traditional term: ${tpl.termEn}`
  };
}

function appendNatalGoatSummary(container, natalGoat, lang) {
  if (!natalGoat || !natalGoat.hasGoat) return;
  const el = document.createElement('p');
  el.className = 'branch-interaction-meta';
  if (lang === 'zh') {
    const positions = formatPillarPositionsOnly(natalGoat.pillars, 'zh');
    el.textContent = `本命未（羊）出现在${positions}；2027 流年未羊是额外的影响。`;
  } else {
    const positions = formatPillarsWithBranches(natalGoat.pillars, 'en');
    el.textContent = `You already carry a natal Goat (Wei) at ${positions}; the 2027 Goat is an additional incoming branch.`;
  }
  container.appendChild(el);
}

function appendCandidateNatalGoatSummary(container, summary, lang) {
  if (!summary || !summary.chartsWithGoat || summary.chartsWithGoat <= 0) return;
  const el = document.createElement('p');
  el.className = 'branch-interaction-meta';
  const N = summary.candidateCount;
  const K = summary.chartsWithGoat;

  if (lang === 'zh') {
    const positions = (summary.positionsConsistent && summary.positions)
      ? formatPillarPositionsOnly(summary.positions, 'zh')
      : '';
    if (K === N) {
      if (positions) {
        el.textContent = `全部 ${N} 个候选排盘的本命未（羊）均出现在${positions}；2027 流年未羊是额外的影响。`;
      } else {
        el.textContent = `全部 ${N} 个候选排盘均含有本命未（羊），但所在柱位不一致；2027 流年未羊是额外的影响。`;
      }
    } else {
      if (positions && K === 1) {
        el.textContent = `${N} 个候选排盘中有 ${K} 个含有本命未（羊），位于${positions}；2027 流年未羊是额外的影响。`;
      } else {
        el.textContent = `${N} 个候选排盘中有 ${K} 个含有本命未（羊）；2027 流年未羊是额外的影响。`;
      }
    }
  } else {
    if (K === N) {
      if (summary.positionsConsistent && summary.positions) {
        const positionsEn = formatPillarsWithBranches(summary.positions, 'en');
        el.textContent = `All ${N} candidate charts carry a natal Goat (Wei) at ${positionsEn}; the 2027 Goat is an additional incoming branch.`;
      } else {
        el.textContent = `All ${N} candidate charts carry a natal Goat (Wei), at differing pillar positions; the 2027 Goat is an additional incoming branch.`;
      }
    } else {
      if (summary.positionsConsistent && summary.positions && K === 1) {
        const positionsEn = formatPillarsWithBranches(summary.positions, 'en');
        el.textContent = `Natal Goat (Wei) is present in ${K} of ${N} candidate charts (at ${positionsEn}); the 2027 Goat is an additional incoming branch.`;
      } else {
        el.textContent = `Natal Goat (Wei) is present in ${K} of ${N} candidate charts; the 2027 Goat is an additional incoming branch.`;
      }
    }
  }
  container.appendChild(el);
}

function renderBranchCategoryBlock(container, headingText, emptyText, items, lang, countLabelFn) {
  const headingEl = document.createElement('div');
  headingEl.className = 'interaction-cat-heading';
  headingEl.textContent = headingText;
  container.appendChild(headingEl);

  if (!Array.isArray(items) || items.length === 0) {
    const emptyEl = document.createElement('p');
    emptyEl.className = 'interaction-empty';
    emptyEl.textContent = emptyText;
    container.appendChild(emptyEl);
    return;
  }

  items.forEach(item => {
    const cardEl = document.createElement('div');
    cardEl.className = 'branch-interaction-item';

    if (typeof countLabelFn === 'function') {
      const badgeText = countLabelFn(item, lang);
      if (badgeText) {
        const badge = document.createElement('div');
        badge.className = 'interaction-scope-badge';
        badge.textContent = badgeText;
        cardEl.appendChild(badge);
      }
    }

    const pres = buildPlainInteractionPresentation(item, lang);

    const titleEl = document.createElement('h4');
    titleEl.className = 'branch-interaction-title';
    titleEl.textContent = pres.heading;

    const descEl = document.createElement('p');
    descEl.className = 'branch-interaction-desc';
    descEl.textContent = pres.body;

    cardEl.appendChild(titleEl);
    cardEl.appendChild(descEl);

    if (pres.secondaryTerm) {
      const metaEl = document.createElement('p');
      metaEl.className = 'branch-interaction-meta';
      metaEl.textContent = pres.secondaryTerm;
      cardEl.appendChild(metaEl);
    }

    container.appendChild(cardEl);
  });
}

function renderFortuneReading(snapshot, lang) {
  if (!snapshot) return false;
  const text = UI_TEXT[lang];
  if (!text) return false;

  const {
    isUnknownTime,
    rawYearPillar,
    rawMonthPillar,
    rawDayPillar,
    rawHourPillar,
    yearVals,
    monthVals,
    dayVals,
    hasAnyVaryingPillar,
    strengthEval,
    noonClass,
    classification,
    dayElement,
    dayStemEn,
    luckData,
    chartList,
    dateContextSolar,
    city,
    useTST,
    historicalOffsetMinutes,
    boundaryInfo,
    knownPillars,
    popularZodiacBranch
  } = snapshot;

  const unknownNoteEl = document.getElementById('result-unknown-time-note');
  const provisionalNoteEl = document.getElementById('result-provisional-note');
  const strengthStatusNoteEl = document.getElementById('result-strength-status-note');
  const hetuProvisionalNoteEl = document.getElementById('result-hetu-provisional-note');
  const annualProvisionalNoteEl = document.getElementById('result-annual-provisional-note');
  const lifeProvisionalNoteEl = document.getElementById('result-life-provisional-note');
  const blessingProvisionalNoteEl = document.getElementById('result-blessing-provisional-note');

  let yStr;
  let mStr;
  let dStr;

  if (!isUnknownTime) {
    setBanner(unknownNoteEl, false);
    setBanner(provisionalNoteEl, false);
    setBanner(strengthStatusNoteEl, false);
    setBanner(hetuProvisionalNoteEl, false);
    setBanner(annualProvisionalNoteEl, false);
    setBanner(lifeProvisionalNoteEl, false);
    setBanner(blessingProvisionalNoteEl, false);

    yStr = translatePillar(rawYearPillar, lang);
    mStr = translatePillar(rawMonthPillar, lang);
    dStr = translatePillar(rawDayPillar, lang);
  } else {
    yStr = formatVaryingPillar(yearVals, lang);
    mStr = formatVaryingPillar(monthVals, lang);
    dStr = formatVaryingPillar(dayVals, lang);

    setBanner(
      unknownNoteEl,
      true,
      lang === 'en'
        ? 'Illustrative reference only: Because your birth time is unknown, this interpretation uses a noon reference chart for demonstration. It is not a confirmed personal reading.'
        : '仅供示例参考：由于出生时辰不详，本解读采用正午参考排盘作说明，并非您已确认的个人命盘。'
    );

    const noonIllustrativeMsg = lang === 'en'
      ? 'Illustrative reference only: Because your birth time is unknown, downstream items derived from a noon reference are demonstrations rather than confirmed personal conclusions.'
      : '仅供示例参考：由于出生时辰不详，由正午参考排盘衍生的说明仅作演示，并非已确认的个人定论。';

    setBanner(provisionalNoteEl, true, noonIllustrativeMsg);
    setBanner(hetuProvisionalNoteEl, true, noonIllustrativeMsg);
    setBanner(annualProvisionalNoteEl, true, noonIllustrativeMsg);
    setBanner(lifeProvisionalNoteEl, true, noonIllustrativeMsg);
    setBanner(blessingProvisionalNoteEl, true, noonIllustrativeMsg);
  }

  const hourDisplay = isUnknownTime ? text.unknown : translatePillar(rawHourPillar, lang);
  const chartStr = `${text.chart_year}: ${yStr} | ${text.chart_month}: ${mStr} | ${text.chart_day}: ${dStr} | ${text.chart_hour}: ${hourDisplay}`;
  document.getElementById('result-chart').textContent = chartStr;

  if (isUnknownTime) {
    if (hasAnyVaryingPillar && strengthEval && !strengthEval.classificationConsistent) {
      const formattedCls = formatStrengthClassList(strengthEval.classifications, lang);
      setBanner(
        strengthStatusNoteEl,
        true,
        lang === 'en'
          ? `Illustrative reference only: Candidate charts across this date differ in strength classification (${formattedCls}); no single classification is confirmed. Noon reference shown for demonstration.`
          : `仅供示例参考：本日各候选排盘的强弱归类存在差异（${formattedCls}），尚无单一确定归类；以下为正午参考演示。`
      );
    } else if (hasAnyVaryingPillar) {
      const sharedLabel = formatStrengthClassList([noonClass], lang);
      setBanner(
        strengthStatusNoteEl,
        true,
        lang === 'en'
          ? `Illustrative reference only: Candidate charts share the "${sharedLabel}" classification, but hour is unknown so this is not a confirmed four-pillar reading.`
          : `仅供示例参考：各候选排盘的强弱归类同为“${sharedLabel}”，但因时辰未知，并非完整四柱定论。`
      );
    } else {
      const noonLabel = formatStrengthClassList([noonClass], lang);
      setBanner(
        strengthStatusNoteEl,
        true,
        lang === 'en'
          ? `Illustrative reference only: Birth hour is unknown, so this "${noonLabel}" reading uses a noon reference for demonstration rather than a confirmed four-pillar chart.`
          : `仅供示例参考：出生时辰不详，此“${noonLabel}”说明基于正午参考作演示，并非已确认的完整四柱排盘。`
      );
    }
  }

  let stateKey = 'bal';
  if (classification === 'strong') stateKey = 'strong';
  else if (classification === 'weak') stateKey = 'weak';
  else if (classification === 'uncertain') stateKey = 'uncertain';

  const profileKey = `${dayStemEn}_${stateKey}`;
  const profileData =
    BAZI_PROFILES[lang][profileKey] ||
    BAZI_PROFILES[lang][`${dayStemEn}_bal`] ||
    { title: text.label_day_master_essence, essence: '', description: '', careerStrengthNote: '' };

  document.getElementById('result-strength').textContent = profileData.title;
  document.getElementById('result-essence').textContent = profileData.essence || '';
  document.getElementById('result-strength-desc').textContent = profileData.description || '';

  const strengthNoteEl = document.getElementById('result-strength-note');
  strengthNoteEl.textContent = text.label_strength_note || '';

  const uncertainNoteEl = document.getElementById('result-uncertain-note');
  if (classification === 'uncertain') {
    uncertainNoteEl.style.display = 'block';
    uncertainNoteEl.textContent = text.label_uncertain_note || '';
  } else {
    uncertainNoteEl.style.display = 'none';
  }

  const luckEl = document.getElementById('result-luck');
  if (luckData && luckData.status === 'ok' && luckData.currentIn2027) {
    const curr = luckData.currentIn2027;
    const stem = curr.stem;
    const branch = curr.branch;
    const pillarDisplay = lang === 'zh'
      ? `${stem}${branch}`
      : `${STEM_EN[stem] || stem} ${BRANCH_EN[branch] || branch}`;
    let luckText = `${text.luck_ok}: ${pillarDisplay}`;
    if (luckData.transition2027) {
      const t = luckData.transition2027;
      const fromDisplay = lang === 'zh'
        ? `${t.from.stem}${t.from.branch}`
        : `${STEM_EN[t.from.stem] || t.from.stem} ${BRANCH_EN[t.from.branch] || t.from.branch}`;
      const toDisplay = lang === 'zh'
        ? `${t.to.stem}${t.to.branch}`
        : `${STEM_EN[t.to.stem] || t.to.stem} ${BRANCH_EN[t.to.branch] || t.to.branch}`;
      luckText += `. ${text.luck_transition} ${t.year}-${String(t.month).padStart(2, '0')}: ${fromDisplay} → ${toDisplay}`;
    }
    luckEl.textContent = luckText;
  } else if (luckData && luckData.status === 'unknown_time') {
    luckEl.textContent = text.luck_unknown_time_note;
  } else {
    luckEl.textContent = text.luck_suppressed || (luckData && luckData.message) || '';
  }

  document.getElementById('result-luck-note').textContent = lang === 'en'
    ? 'Luck Pillar timing follows traditional solar-term rules from the recorded birth chart.'
    : '大运起运与交接按传统节气规则推算，供参考。';

  const hetuSection = document.getElementById('hetu-section');
  const hetuTable = document.getElementById('hetu-table');
  hetuSection.style.display = 'block';
  document.getElementById('title-hetu').textContent = text.label_hetu_title;
  hetuTable.style.display = 'table';
  const hetuData = HETU_MAP[lang][dayElement];
  document.getElementById('hetu-numbers').textContent = hetuData.numbers;
  document.getElementById('hetu-colors').textContent = hetuData.colors;
  document.getElementById('hetu-direction').textContent = hetuData.direction;
  document.getElementById('hetu-cultural-note').textContent = text.hetu_cultural_note;

  const nuance = document.getElementById('nuance-accordion');
  if (isUnknownTime && Array.isArray(chartList) && chartList.length > 0) {
    const fmtChartCompact = (c) => {
      const yP = translatePillar(c.year, lang);
      const mP = translatePillar(c.month, lang);
      const dP = translatePillar(c.day, lang);
      return `${yP} / ${mP} / ${dP}`;
    };
    const fmtSec = (sec) => {
      const clamped = Math.max(0, Math.min(86400, Math.round(sec)));
      const hh = String(Math.floor(clamped / 3600)).padStart(2, '0');
      const mm = String(Math.floor((clamped % 3600) / 60)).padStart(2, '0');
      return `${hh}:${mm}`;
    };

    const rawSegments = chartList.flatMap(c => (c.intervals || []).map(iv => ({
      startSec: iv.startSec,
      endSec: iv.endSec,
      year: c.year,
      month: c.month,
      day: c.day,
      pillarsLabel: fmtChartCompact(c)
    })));

    const mergedSegments = mergeNuanceSegments(rawSegments);
    const formattedLines = mergedSegments.map(
      seg => `${fmtSec(seg.startSec)}–${fmtSec(seg.endSec)}: ${seg.pillarsLabel}`
    );

    const conventionNote = lang === 'en'
      ? 'Interval labels use local clock time (00:00–24:00) covering the full day continuously without gaps or overlaps. Adjacent intervals with identical pillars are merged. The traditional Zi Hour boundary is 23:00 in True Solar Time; after converting to local clock time (accounting for time zone and True Solar Time offset, such as ~00:18–00:19 in Singapore), the Day Pillar boundary appears at that local clock time.'
      : '时段标签采用当地钟表时间（00:00–24:00），连续覆盖全天且无遗漏或重叠，相同柱位的相邻区间已合并。传统子时的日柱交接点为真太阳时 23:00；经时区与真太阳时换算为当地钟表时间后（如新加坡约为 00:18–00:19），日柱交接便落在对应钟表时间点。';

    const info = boundaryInfo || analyzeUnknownTimeBoundaries(dateContextSolar, chartList, city, useTST, historicalOffsetMinutes);
    let boundarySummary;
    if (!info.hasSplitIntervals) {
      boundarySummary = text.nuance_alt_no_jie;
    } else if (info.liChunOccursAndSplits && info.hasZiHourDayTransition) {
      boundarySummary = lang === 'en'
        ? 'On this selected date, the Li Chun solar-term boundary (splitting Year and Month pillars) and a Zi Hour Day Pillar transition both occur across the day:'
        : '在所选日期当天，立春（立春）节气分界（影响年柱与月柱）与子时日柱交接均出现在当日时间段内：';
    } else if (info.liChunOccursAndSplits) {
      boundarySummary = lang === 'en'
        ? 'On this selected date, the Li Chun solar-term boundary occurs and splits the Year and Month pillars:'
        : '在所选日期当天，立春（立春）节气分界出现并划分了年柱与月柱：';
    } else if (info.hasZiHourDayTransition) {
      boundarySummary = lang === 'en'
        ? 'No Li Chun transition splits this selected date; a Zi Hour Day Pillar change occurs across the day:'
        : '所选日期当天无立春交接分界，存在子时日柱变化：';
    } else {
      boundarySummary = lang === 'en'
        ? 'No Li Chun transition splits this selected date; pillar intervals across the day are shown below:'
        : '所选日期当天无立春交接分界，全天柱位分段如下：';
    }

    document.getElementById('nuance-content').textContent =
      `${conventionNote}\n\n${boundarySummary}\n\n${formattedLines.join('\n')}`;
    nuance.style.display = 'block';
  } else {
    nuance.style.display = 'none';
  }

  const branchBox = document.getElementById('result-branch-interaction');
  const branchList = document.getElementById('branch-list');
  branchList.innerHTML = '';

  const catAHeading = lang === 'en'
    ? (isUnknownTime ? 'Natal Chart Interactions (Year, Month, Day)' : 'Natal Chart Interactions (Year, Month, Day, Hour)')
    : (isUnknownTime ? '本命地支作用（年、月、日支）' : '本命地支作用（年、月、日、时支）');
  const catAEmpty = lang === 'en'
    ? 'No notable natal branch interaction detected.'
    : '未见明显本命地支作用。';

  const catBHeading = lang === 'en'
    ? 'Natal Branches vs. 2027 Annual Goat'
    : '本命地支与 2027 流年未羊';
  const catBEmpty = lang === 'en'
    ? 'No notable interaction with 2027 annual Goat detected.'
    : '与 2027 流年未羊未见明显作用。';

  if (!isUnknownTime) {
    const natalItems = evaluateNatalBranchInteractions(knownPillars);
    const annualGoatItems = evaluateAnnualGoatInteractions(knownPillars, '未');
    const natalGoat = (typeof window.BaziAppTestHooks.summarizeNatalGoat === 'function')
      ? window.BaziAppTestHooks.summarizeNatalGoat(knownPillars)
      : { hasGoat: false, pillars: [] };

    renderBranchCategoryBlock(branchList, catAHeading, catAEmpty, natalItems, lang, null);
    renderBranchCategoryBlock(branchList, catBHeading, catBEmpty, annualGoatItems, lang, null);
    if (natalGoat.hasGoat) {
      appendNatalGoatSummary(branchList, natalGoat, lang);
    }
  } else {
    const provBranchNote = document.createElement('p');
    provBranchNote.className = 'branch-provisional-note';
    provBranchNote.textContent = lang === 'en'
      ? 'Illustrative note: each distinct candidate chart is evaluated independently; identical chart configurations are counted once for occurrence counts without merging mutually exclusive intervals.'
      : '示例说明：各不同候选排盘分别独立评估；相同柱位组合在统计出现次数时仅计一次，不会合并互斥时辰区间。';
    branchList.appendChild(provBranchNote);

    const summary = evaluateCandidateChartInteractions(chartList, '未');
    const totalDistinct = summary.distinctChartCount;

    const formatCandidateBadge = (item, currentLangForBadge) => {
      if (totalDistinct <= 1) return null;
      if (item.count === totalDistinct) {
        return currentLangForBadge === 'en'
          ? 'Consistent across all candidate charts'
          : '所有候选排盘一致';
      }
      return currentLangForBadge === 'en'
        ? `Possible interaction (in ${item.count} of ${totalDistinct} candidate charts)`
        : `可能存在（出现在 ${totalDistinct} 个候选排盘中的 ${item.count} 个）`;
    };

    renderBranchCategoryBlock(branchList, catAHeading, catAEmpty, summary.natalItems, lang, formatCandidateBadge);
    renderBranchCategoryBlock(branchList, catBHeading, catBEmpty, summary.annualGoatItems, lang, formatCandidateBadge);

    const natalGoatSummary = (typeof window.BaziAppTestHooks.summarizeNatalGoatAcrossCandidates === 'function')
      ? window.BaziAppTestHooks.summarizeNatalGoatAcrossCandidates(chartList)
      : { candidateCount: totalDistinct, chartsWithGoat: 0, positionsConsistent: false, positions: null };
    if (natalGoatSummary.chartsWithGoat > 0) {
      appendCandidateNatalGoatSummary(branchList, natalGoatSummary, lang);
    }
  }
  branchBox.style.display = 'block';

  const annualData = ANNUAL_2027[lang][dayStemEn];
  const annualDisclaimerEl = document.getElementById('result-annual-disclaimer');
  if (annualDisclaimerEl) {
    annualDisclaimerEl.textContent = text.annual_disclaimer || '';
  }
  if (annualData) {
    document.getElementById('result-annual-outlook').textContent = annualData.outlook;
    document.getElementById('result-annual-opportunities').textContent = annualData.opportunities;
    document.getElementById('result-annual-cautions').textContent = annualData.cautions;
    document.getElementById('result-annual-guidance').textContent = annualData.guidance;
  }

  const ZODIAC_KEYS = {
    '子': 'rat', '丑': 'ox', '寅': 'tiger', '卯': 'rabbit', '辰': 'dragon', '巳': 'snake',
    '午': 'horse', '未': 'goat', '申': 'monkey', '酉': 'rooster', '戌': 'dog', '亥': 'pig'
  };
  const zodiacKey = ZODIAC_KEYS[popularZodiacBranch] || 'goat';
  const zodiacProfile = ZODIAC_PROFILES[lang][zodiacKey];
  if (zodiacProfile) {
    const sep = lang === 'zh' ? '。' : '. ';
    document.getElementById('result-zodiac').textContent = `${zodiacProfile.title} — ${zodiacProfile.relationship}${sep}${zodiacProfile.description}`;
  }
  document.getElementById('result-zodiac-disclaimer').textContent = text.zodiac_disclaimer || '';

  const careerNote = profileData.careerStrengthNote ? ` ${profileData.careerStrengthNote}` : '';
  const rawWealthNote = (
    classification === 'strong' || classification === 'weak' || classification === 'balanced'
  ) && typeof WEALTH_STRENGTH_NOTES !== 'undefined' && WEALTH_STRENGTH_NOTES[lang]
    ? WEALTH_STRENGTH_NOTES[lang][classification]
    : '';
  const wealthStrengthNote = rawWealthNote ? ` ${rawWealthNote}` : '';
  const healthStrengthNote = (
    classification === 'strong' || classification === 'weak' || classification === 'balanced'
  ) && typeof HEALTH_STRENGTH_NOTES !== 'undefined' && HEALTH_STRENGTH_NOTES[lang]
    ? HEALTH_STRENGTH_NOTES[lang][classification]
    : '';
  const rawRelationshipNote = (
    classification === 'strong' || classification === 'weak' || classification === 'balanced'
  ) && typeof RELATIONSHIP_STRENGTH_NOTES !== 'undefined' && RELATIONSHIP_STRENGTH_NOTES[lang]
    ? RELATIONSHIP_STRENGTH_NOTES[lang][classification]
    : '';
  const relationshipStrengthNote = rawRelationshipNote ? ` ${rawRelationshipNote}` : '';

  ['career', 'wealth', 'health', 'relationship', 'growth'].forEach(area => {
    const areaData = WISH_GUIDANCE[lang][area][dayStemEn];
    if (areaData) {
      document.getElementById(`result-${area}-outlook`).textContent = areaData.outlook;
      document.getElementById(`result-${area}-opp`).textContent = areaData.opportunities;
      document.getElementById(`result-${area}-caution`).textContent = areaData.cautions;
      document.getElementById(`result-${area}-guidance`).textContent = area === 'career'
        ? `${areaData.guidance}${careerNote}`
        : area === 'wealth'
          ? `${areaData.guidance}${wealthStrengthNote}`
          : area === 'health'
            ? composeHealthGuidance(areaData.guidance, healthStrengthNote, lang)
            : area === 'relationship'
              ? `${areaData.guidance}${relationshipStrengthNote}`
              : areaData.guidance;
    }
  });

  let blessingKey = 'balanced';
  if (classification === 'strong') blessingKey = 'strong';
  else if (classification === 'weak') blessingKey = 'weak';
  else if (classification === 'uncertain') blessingKey = 'uncertain';

  const blessing = MASTERS_BLESSINGS[lang][blessingKey];
  document.getElementById('result-blessing').textContent = blessing;

  window._lastFortune = {
    chartStr,
    dayMaster: profileData.title,
    luck: document.getElementById('result-luck').textContent,
    zodiac: zodiacProfile ? `${zodiacProfile.title} — ${zodiacProfile.relationship}` : '',
    blessing,
    annual: annualData,
    areas: {},
    _renderSnapshot: snapshot
  };
  ['career', 'wealth', 'health', 'relationship', 'growth'].forEach(area => {
    const areaData = WISH_GUIDANCE[lang][area][dayStemEn];
    if (areaData) {
      window._lastFortune.areas[area] = {
        title: text[`title_${area}`],
        ...areaData,
        guidance: area === 'career'
          ? `${areaData.guidance}${careerNote}`
          : area === 'wealth'
            ? `${areaData.guidance}${wealthStrengthNote}`
            : area === 'health'
              ? composeHealthGuidance(areaData.guidance, healthStrengthNote, lang)
              : area === 'relationship'
                ? `${areaData.guidance}${relationshipStrengthNote}`
                : areaData.guidance
      };
    }
  });

  return true;
}

function renderFortuneForLanguage(lang) {
  const snapshot = _lastFortuneSnapshot || (window._lastFortune && window._lastFortune._renderSnapshot);
  if (!snapshot) return false;
  return renderFortuneReading(snapshot, lang);
}

function generateFortune() {
  const text = UI_TEXT[currentLang];
  const isUnknownTime = document.getElementById('input-unknown-time').checked;
  const sect = 1;

  const year = parseInt(document.getElementById('input-year').value);
  const month = parseInt(document.getElementById('input-month').value);
  const day = parseInt(document.getElementById('input-day').value);
  const isLeap = currentCalendarMode === 'lunar' && document.getElementById('input-leap-month').checked;

  let h = parseInt(document.getElementById('input-hour').value);
  const m = parseInt(document.getElementById('input-minute').value);
  const ampm = document.getElementById('input-ampm').value;
  if (ampm === 'PM' && h < 12) h += 12;
  if (ampm === 'AM' && h === 12) h = 0;

  const city = resolveCityEntry(document.getElementById('input-city').value, currentLang);
  const useTST = !!city;

  let rawSolar;
  let dateContextSolar;
  if (currentCalendarMode === 'lunar') {
    dateContextSolar = Lunar.fromYmdHms(year, isLeap ? -month : month, day, 12, 0, 0).getSolar();
    rawSolar = isUnknownTime
      ? null
      : Lunar.fromYmdHms(year, isLeap ? -month : month, day, h, m, 0).getSolar();
  } else {
    dateContextSolar = Solar.fromYmdHms(year, month, day, 12, 0, 0);
    rawSolar = isUnknownTime
      ? null
      : Solar.fromYmdHms(year, month, day, h, m, 0);
  }

  const originalGregorianSolar = rawSolar || dateContextSolar;

  const refForOffset = rawSolar || dateContextSolar;
  const birthUtcMs = Date.UTC(
    refForOffset.getYear(),
    refForOffset.getMonth() - 1,
    refForOffset.getDay(),
    refForOffset.getHour(),
    refForOffset.getMinute(),
    refForOffset.getSecond()
  );
  const historicalOffsetMinutes = resolveHistoricalOffsetMinutes(city, birthUtcMs);

  let ec;
  let effectiveSolar;
  let unknownCharts = null;
  let chartList = null;
  let boundaryInfo = null;
  let hasVaryingYearPillar = false;
  let hasVaryingMonthPillar = false;
  let hasVaryingDayPillar = false;
  let hasAnyVaryingPillar = false;
  let yearVals = null;
  let monthVals = null;
  let dayVals = null;

  if (!isUnknownTime) {
    const calcRes = BaziCore.calculateEightChar(rawSolar, sect, city, useTST, historicalOffsetMinutes);
    ec = calcRes.ec;
    effectiveSolar = calcRes.effectiveSolar;
  } else {
    const contextRes = BaziCore.calculateEightChar(dateContextSolar, sect, city, useTST, historicalOffsetMinutes);
    effectiveSolar = contextRes.effectiveSolar;
    ec = contextRes.ec;

    unknownCharts = BaziCore.getUnknownTimeCharts(
      dateContextSolar.getYear(),
      dateContextSolar.getMonth(),
      dateContextSolar.getDay(),
      sect,
      city,
      useTST,
      historicalOffsetMinutes
    );

    chartList = Array.isArray(unknownCharts) && unknownCharts.length > 0
      ? unknownCharts
      : [{ year: ec.getYear(), month: ec.getMonth(), day: ec.getDay(), intervals: [{ startSec: 0, endSec: 86400 }] }];

    yearVals = chartList.map(c => c.year);
    monthVals = chartList.map(c => c.month);
    dayVals = chartList.map(c => c.day);

    hasVaryingYearPillar = new Set(yearVals).size > 1;
    hasVaryingMonthPillar = new Set(monthVals).size > 1;
    hasVaryingDayPillar = new Set(dayVals).size > 1;
    hasAnyVaryingPillar = hasVaryingYearPillar || hasVaryingMonthPillar || hasVaryingDayPillar;

    boundaryInfo = analyzeUnknownTimeBoundaries(dateContextSolar, chartList, city, useTST, historicalOffsetMinutes);
  }

  let classification;
  let strengthEval = null;
  let noonClass = null;

  if (!isUnknownTime) {
    const pillarsForScore = {
      year: ec.getYear(),
      month: ec.getMonth(),
      day: ec.getDay(),
      hour: ec.getTime()
    };
    const scoreResult = BaziCore.StrengthScorer.score(pillarsForScore, ec.getDay()[0]);
    classification = BaziCore.StrengthScorer.classify(scoreResult.norm, true);
  } else {
    strengthEval = evaluateUnknownTimeStrength(chartList, false);
    const noonPillars = {
      year: ec.getYear(),
      month: ec.getMonth(),
      day: ec.getDay(),
      hour: null
    };
    const noonScore = BaziCore.StrengthScorer.score(noonPillars, ec.getDay()[0]);
    noonClass = BaziCore.StrengthScorer.classify(noonScore.norm, false);

    if (hasAnyVaryingPillar && !strengthEval.classificationConsistent) {
      classification = 'uncertain';
    } else {
      classification = noonClass;
    }
  }

  const dayStemZh = ec.getDay()[0];
  const dayElement = BaziCore.STEM_ELEMENT[dayStemZh];
  const STEM_TO_PINYIN = { '甲': 'jia', '乙': 'yi', '丙': 'bing', '丁': 'ding', '戊': 'wu', '己': 'ji', '庚': 'geng', '辛': 'xin', '壬': 'ren', '癸': 'gui' };
  const dayStemEn = STEM_TO_PINYIN[dayStemZh];

  const gender = document.getElementById('input-gender').value;
  const luckData = isUnknownTime
    ? BaziCore.getLuckPillars(null, gender, { Solar, Lunar }, true, sect)
    : BaziCore.getLuckPillars(effectiveSolar, gender, { Solar, Lunar }, false, sect);

  const popularZodiacBranch = getPopularZodiacBranch(originalGregorianSolar);

  const knownPillars = !isUnknownTime
    ? [
        { pillar: 'year', branch: ec.getYear() ? ec.getYear()[1] : null },
        { pillar: 'month', branch: ec.getMonth() ? ec.getMonth()[1] : null },
        { pillar: 'day', branch: ec.getDay() ? ec.getDay()[1] : null },
        { pillar: 'hour', branch: ec.getTime() ? ec.getTime()[1] : null }
      ].filter(p => !!p.branch)
    : null;

  _lastFortuneSnapshot = {
    isUnknownTime,
    rawYearPillar: ec.getYear(),
    rawMonthPillar: ec.getMonth(),
    rawDayPillar: ec.getDay(),
    rawHourPillar: isUnknownTime ? text.unknown : ec.getTime(),
    yearVals,
    monthVals,
    dayVals,
    hasAnyVaryingPillar,
    strengthEval,
    noonClass,
    classification,
    dayStemZh,
    dayElement,
    dayStemEn,
    luckData,
    chartList,
    dateContextSolar,
    city,
    useTST,
    historicalOffsetMinutes,
    boundaryInfo,
    knownPillars,
    popularZodiacBranch
  };

  renderFortuneReading(_lastFortuneSnapshot, currentLang);
  startCeremony();
}
