const STEM_EN = {
  '甲': 'Yang Wood', '乙': 'Yin Wood', '丙': 'Yang Fire', '丁': 'Yin Fire', '戊': 'Yang Earth',
  '己': 'Yin Earth', '庚': 'Yang Metal', '辛': 'Yin Metal', '壬': 'Yang Water', '癸': 'Yin Water'
};
const BRANCH_EN = {
  '子': 'Rat', '丑': 'Ox', '寅': 'Tiger', '卯': 'Rabbit', '辰': 'Dragon', '巳': 'Snake',
  '午': 'Horse', '未': 'Goat', '申': 'Monkey', '酉': 'Rooster', '戌': 'Dog', '亥': 'Pig'
};
const STRENGTH_CLASS_ZH = {
  'strong': '身强',
  'weak': '身弱',
  'balanced': '中和',
  'uncertain': '待定'
};

const {
  getPopularZodiacBranch,
  mergeNuanceSegments,
  evaluateNatalBranchInteractions,
  evaluateAnnualGoatInteractions,
  evaluateCandidateChartInteractions
} = window.BaziAppTestHooks;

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
	if (typeof countLabelFn === 'function') {
	  const badgeText = countLabelFn(item, lang);
	  if (badgeText) {
		const badge = document.createElement('div');
		badge.className = 'interaction-scope-badge';
		badge.textContent = badgeText;
		container.appendChild(badge);
	  }
	}
	const h4 = document.createElement('h4');
	h4.style.color = 'var(--gold)';
	h4.style.margin = '3px 0 3px 0';
	h4.style.fontSize = '0.92rem';
	h4.textContent = lang === 'zh' ? item.titleZh : item.titleEn;

	const p = document.createElement('p');
	p.style.fontSize = '0.88rem';
	p.style.margin = '0 0 8px 0';
	p.textContent = lang === 'zh' ? item.textZh : item.textEn;

	container.appendChild(h4);
	container.appendChild(p);
  });
}

function generateFortune() {
  const text = UI_TEXT[currentLang];
  const isUnknownTime = document.getElementById('input-unknown-time').checked;
  const sect = 1; // Default Sect 1 (23:00 TST Zi hour day rollover)
  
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
  let lunar;
  let effectiveSolar;
  let unknownCharts = null;
  let chartList = null;
  let boundaryInfo = null;
  let hasVaryingYearPillar = false;
  let hasVaryingMonthPillar = false;
  let hasVaryingDayPillar = false;
  let hasAnyVaryingPillar = false;
  let yStr;
  let mStr;
  let dStr;
  const hStr = text.unknown;

  const unknownNoteEl = document.getElementById('result-unknown-time-note');
  const provisionalNoteEl = document.getElementById('result-provisional-note');
  const strengthStatusNoteEl = document.getElementById('result-strength-status-note');
  const hetuProvisionalNoteEl = document.getElementById('result-hetu-provisional-note');
  const annualProvisionalNoteEl = document.getElementById('result-annual-provisional-note');
  const lifeProvisionalNoteEl = document.getElementById('result-life-provisional-note');
  const blessingProvisionalNoteEl = document.getElementById('result-blessing-provisional-note');

  if (!isUnknownTime) {
	setBanner(unknownNoteEl, false);
	setBanner(provisionalNoteEl, false);
	setBanner(strengthStatusNoteEl, false);
	setBanner(hetuProvisionalNoteEl, false);
	setBanner(annualProvisionalNoteEl, false);
	setBanner(lifeProvisionalNoteEl, false);
	setBanner(blessingProvisionalNoteEl, false);

	const calcRes = BaziCore.calculateEightChar(rawSolar, sect, city, useTST, historicalOffsetMinutes);
	ec = calcRes.ec;
	lunar = calcRes.lunar;
	effectiveSolar = calcRes.effectiveSolar;

	yStr = translatePillar(ec.getYear(), currentLang);
	mStr = translatePillar(ec.getMonth(), currentLang);
	dStr = translatePillar(ec.getDay(), currentLang);
  } else {
	const contextRes = BaziCore.calculateEightChar(dateContextSolar, sect, city, useTST, historicalOffsetMinutes);
	effectiveSolar = contextRes.effectiveSolar;
	lunar = contextRes.lunar;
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

	const yearVals = chartList.map(c => c.year);
	const monthVals = chartList.map(c => c.month);
	const dayVals = chartList.map(c => c.day);

	hasVaryingYearPillar = new Set(yearVals).size > 1;
	hasVaryingMonthPillar = new Set(monthVals).size > 1;
	hasVaryingDayPillar = new Set(dayVals).size > 1;
	hasAnyVaryingPillar = hasVaryingYearPillar || hasVaryingMonthPillar || hasVaryingDayPillar;

	yStr = formatVaryingPillar(yearVals, currentLang);
	mStr = formatVaryingPillar(monthVals, currentLang);
	dStr = formatVaryingPillar(dayVals, currentLang);

	boundaryInfo = analyzeUnknownTimeBoundaries(dateContextSolar, chartList, city, useTST, historicalOffsetMinutes);

	setBanner(
	  unknownNoteEl,
	  true,
	  currentLang === 'en'
		? 'Illustrative reference only: Because your birth time is unknown, this interpretation uses a noon reference chart for demonstration. It is not a confirmed personal reading.'
		: '仅供示例参考：由于出生时辰不详，本解读采用正午参考排盘作说明，并非您已确认的个人命盘。'
	);

	const noonIllustrativeMsg = currentLang === 'en'
	  ? 'Illustrative reference only: Because your birth time is unknown, downstream items derived from a noon reference are demonstrations rather than confirmed personal conclusions.'
	  : '仅供示例参考：由于出生时辰不详，由正午参考排盘衍生的说明仅作演示，并非已确认的个人定论。';

	setBanner(provisionalNoteEl, true, noonIllustrativeMsg);
	setBanner(hetuProvisionalNoteEl, true, noonIllustrativeMsg);
	setBanner(annualProvisionalNoteEl, true, noonIllustrativeMsg);
	setBanner(lifeProvisionalNoteEl, true, noonIllustrativeMsg);
	setBanner(blessingProvisionalNoteEl, true, noonIllustrativeMsg);
  }

  const hourDisplay = isUnknownTime ? hStr : translatePillar(ec.getTime(), currentLang);
  const chartStr = `${text.chart_year}: ${yStr} | ${text.chart_month}: ${mStr} | ${text.chart_day}: ${dStr} | ${text.chart_hour}: ${hourDisplay}`;
  document.getElementById('result-chart').textContent = chartStr;

  let classification;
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
	const strengthEval = evaluateUnknownTimeStrength(chartList, false);
	const noonPillars = {
	  year: ec.getYear(),
	  month: ec.getMonth(),
	  day: ec.getDay(),
	  hour: null
	};
	const noonScore = BaziCore.StrengthScorer.score(noonPillars, ec.getDay()[0]);
	const noonClass = BaziCore.StrengthScorer.classify(noonScore.norm, false);

	if (hasAnyVaryingPillar && !strengthEval.classificationConsistent) {
	  classification = 'uncertain';
	  const formattedCls = formatStrengthClassList(strengthEval.classifications, currentLang);
	  setBanner(
		strengthStatusNoteEl,
		true,
		currentLang === 'en'
		  ? `Illustrative reference only: Candidate charts across this date differ in strength classification (${formattedCls}); no single classification is confirmed. Noon reference shown for demonstration.`
		  : `仅供示例参考：本日各候选排盘的强弱归类存在差异（${formattedCls}），尚无单一确定归类；以下为正午参考演示。`
	  );
	} else if (hasAnyVaryingPillar) {
	  classification = noonClass;
	  const sharedLabel = formatStrengthClassList([noonClass], currentLang);
	  setBanner(
		strengthStatusNoteEl,
		true,
		currentLang === 'en'
		  ? `Illustrative reference only: Candidate charts share the "${sharedLabel}" classification, but hour is unknown so this is not a confirmed four-pillar reading.`
		  : `仅供示例参考：各候选排盘的强弱归类同为“${sharedLabel}”，但因时辰未知，并非完整四柱定论。`
	  );
	} else {
	  classification = noonClass;
	  const noonLabel = formatStrengthClassList([noonClass], currentLang);
	  setBanner(
		strengthStatusNoteEl,
		true,
		currentLang === 'en'
		  ? `Illustrative reference only: Birth hour is unknown, so this "${noonLabel}" reading uses a noon reference for demonstration rather than a confirmed four-pillar chart.`
		  : `仅供示例参考：出生时辰不详，此“${noonLabel}”说明基于正午参考作演示，并非已确认的完整四柱排盘。`
	  );
	}
  }
  
  const dayStemZh = ec.getDay()[0];
  const dayElement = BaziCore.STEM_ELEMENT[dayStemZh];
  const STEM_TO_PINYIN = { '甲': 'jia', '乙': 'yi', '丙': 'bing', '丁': 'ding', '戊': 'wu', '己': 'ji', '庚': 'geng', '辛': 'xin', '壬': 'ren', '癸': 'gui' };
  const dayStemEn = STEM_TO_PINYIN[dayStemZh];
  
  let stateKey = 'bal';
  if (classification === 'strong') stateKey = 'strong';
  else if (classification === 'weak') stateKey = 'weak';
  else if (classification === 'uncertain') stateKey = 'uncertain';
  else stateKey = 'bal';
  
  const profileKey = `${dayStemEn}_${stateKey}`;
  const profileData =
	BAZI_PROFILES[currentLang][profileKey] ||
	BAZI_PROFILES[currentLang][`${dayStemEn}_bal`] ||
	{ title: text.label_day_master_essence, essence: "", description: "", careerStrengthNote: "" };
  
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

  const gender = document.getElementById('input-gender').value;
  const luckData = isUnknownTime
	? BaziCore.getLuckPillars(null, gender, { Solar, Lunar }, true, sect)
	: BaziCore.getLuckPillars(effectiveSolar, gender, { Solar, Lunar }, false, sect);
  
  const luckEl = document.getElementById('result-luck');
  if (luckData.status === 'ok' && luckData.currentIn2027) {
	const curr = luckData.currentIn2027;
	const stem = curr.stem;
	const branch = curr.branch;
	const pillarDisplay = currentLang === 'zh'
	  ? `${stem}${branch}`
	  : `${STEM_EN[stem] || stem} ${BRANCH_EN[branch] || branch}`;
	let luckText = `${text.luck_ok}: ${pillarDisplay}`;
	if (luckData.transition2027) {
	  const t = luckData.transition2027;
	  const fromDisplay = currentLang === 'zh' ? `${t.from.stem}${t.from.branch}` : `${STEM_EN[t.from.stem] || t.from.stem} ${BRANCH_EN[t.from.branch] || t.from.branch}`;
	  const toDisplay = currentLang === 'zh' ? `${t.to.stem}${t.to.branch}` : `${STEM_EN[t.to.stem] || t.to.stem} ${BRANCH_EN[t.to.branch] || t.to.branch}`;
	  luckText += `. ${text.luck_transition} ${t.year}-${String(t.month).padStart(2,'0')}: ${fromDisplay} → ${toDisplay}`;
	}
	luckEl.textContent = luckText;
  } else if (luckData.status === 'unknown_time') {
	luckEl.textContent = text.luck_unknown_time_note;
  } else {
	luckEl.textContent = text.luck_suppressed || luckData.message || '';
  }

  document.getElementById('result-luck-note').textContent = currentLang === 'en'
	? 'Luck Pillar timing follows traditional solar-term rules from the recorded birth chart.'
	: '大运起运与交接按传统节气规则推算，供参考。';

  const hetuSection = document.getElementById('hetu-section');
  const hetuTable = document.getElementById('hetu-table');
  
  hetuSection.style.display = 'block';
  document.getElementById('title-hetu').textContent = text.label_hetu_title;
  hetuTable.style.display = 'table';
  const hetuData = HETU_MAP[currentLang][dayElement];
  document.getElementById('hetu-numbers').textContent = hetuData.numbers;
  document.getElementById('hetu-colors').textContent = hetuData.colors;
  document.getElementById('hetu-direction').textContent = hetuData.direction;
  
  document.getElementById('hetu-cultural-note').textContent = text.hetu_cultural_note;

  const nuance = document.getElementById('nuance-accordion');
  if (isUnknownTime && Array.isArray(chartList) && chartList.length > 0) {
	const fmtChartCompact = (c) => {
	  const yP = translatePillar(c.year, currentLang);
	  const mP = translatePillar(c.month, currentLang);
	  const dP = translatePillar(c.day, currentLang);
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

	const conventionNote = currentLang === 'en'
	  ? 'Interval labels use local clock time (00:00–24:00) covering the full day continuously without gaps or overlaps. Adjacent intervals with identical pillars are merged. The traditional Zi Hour boundary is 23:00 in True Solar Time; after converting to local clock time (accounting for time zone and True Solar Time offset, such as ~00:18–00:19 in Singapore), the Day Pillar boundary appears at that local clock time.'
	  : '时段标签采用当地钟表时间（00:00–24:00），连续覆盖全天且无遗漏或重叠，相同柱位的相邻区间已合并。传统子时的日柱交接点为真太阳时 23:00；经时区与真太阳时换算为当地钟表时间后（如新加坡约为 00:18–00:19），日柱交接便落在对应钟表时间点。';

	const info = boundaryInfo || analyzeUnknownTimeBoundaries(dateContextSolar, chartList, city, useTST, historicalOffsetMinutes);
	let boundarySummary;
	if (!info.hasSplitIntervals) {
	  boundarySummary = text.nuance_alt_no_jie;
	} else if (info.liChunOccursAndSplits && info.hasZiHourDayTransition) {
	  boundarySummary = currentLang === 'en'
		? 'On this selected date, the Li Chun solar-term boundary (splitting Year and Month pillars) and a Zi Hour Day Pillar transition both occur across the day:'
		: '在所选日期当天，立春（立春）节气分界（影响年柱与月柱）与子时日柱交接均出现在当日时间段内：';
	} else if (info.liChunOccursAndSplits) {
	  boundarySummary = currentLang === 'en'
		? 'On this selected date, the Li Chun solar-term boundary occurs and splits the Year and Month pillars:'
		: '在所选日期当天，立春（立春）节气分界出现并划分了年柱与月柱：';
	} else if (info.hasZiHourDayTransition) {
	  boundarySummary = currentLang === 'en'
		? 'No Li Chun transition splits this selected date; a Zi Hour Day Pillar change occurs across the day:'
		: '所选日期当天无立春交接分界，存在子时日柱变化：';
	} else {
	  boundarySummary = currentLang === 'en'
		? 'No Li Chun transition splits this selected date; pillar intervals across the day are shown below:'
		: '所选日期当天无立春交接分界，全天柱位分段如下：';
	}

	document.getElementById('nuance-content').textContent =
	  `${conventionNote}\n\n${boundarySummary}\n\n${formattedLines.join('\n')}`;
	nuance.style.display = 'block';
  } else {
	nuance.style.display = 'none';
  }

  const popularZodiacBranch = getPopularZodiacBranch(originalGregorianSolar);

  const branchBox = document.getElementById('result-branch-interaction');
  const branchList = document.getElementById('branch-list');
  branchList.innerHTML = '';

  const catAHeading = currentLang === 'en'
	? (isUnknownTime ? 'Natal Chart Interactions (Year, Month, Day)' : 'Natal Chart Interactions (Year, Month, Day, Hour)')
	: (isUnknownTime ? '本命地支作用（年、月、日支）' : '本命地支作用（年、月、日、时支）');
  const catAEmpty = currentLang === 'en'
	? 'No notable natal branch interaction detected.'
	: '未见明显本命地支作用。';

  const catBHeading = currentLang === 'en'
	? 'Natal Branches vs. 2027 Annual Goat'
	: '本命地支与 2027 流年未羊';
  const catBEmpty = currentLang === 'en'
	? 'No notable interaction with 2027 annual Goat detected.'
	: '与 2027 流年未羊未见明显作用。';

  if (!isUnknownTime) {
	const knownPillars = [
	  { pillar: 'year', branch: ec.getYear() ? ec.getYear()[1] : null },
	  { pillar: 'month', branch: ec.getMonth() ? ec.getMonth()[1] : null },
	  { pillar: 'day', branch: ec.getDay() ? ec.getDay()[1] : null },
	  { pillar: 'hour', branch: ec.getTime() ? ec.getTime()[1] : null }
	].filter(p => !!p.branch);

	const natalItems = evaluateNatalBranchInteractions(knownPillars);
	const annualGoatItems = evaluateAnnualGoatInteractions(knownPillars, '未');

	renderBranchCategoryBlock(branchList, catAHeading, catAEmpty, natalItems, currentLang, null);
	renderBranchCategoryBlock(branchList, catBHeading, catBEmpty, annualGoatItems, currentLang, null);
  } else {
	const provBranchNote = document.createElement('p');
	provBranchNote.style.fontSize = '0.82rem';
	provBranchNote.style.color = 'var(--gold)';
	provBranchNote.style.margin = '0 0 8px 0';
	provBranchNote.textContent = currentLang === 'en'
	  ? 'Illustrative note: each distinct candidate chart is evaluated independently; identical chart configurations are counted once for occurrence counts without merging mutually exclusive intervals.'
	  : '示例说明：各不同候选排盘分别独立评估；相同柱位组合在统计出现次数时仅计一次，不会合并互斥时辰区间。';
	branchList.appendChild(provBranchNote);

	const summary = evaluateCandidateChartInteractions(chartList, '未');
	const totalDistinct = summary.distinctChartCount;

	const formatCandidateBadge = (item, lang) => {
	  if (totalDistinct <= 1) return null;
	  if (item.count === totalDistinct) {
		return lang === 'en'
		  ? 'Consistent across all candidate charts'
		  : '所有候选排盘一致';
	  }
	  return lang === 'en'
		? `Possible interaction (in ${item.count} of ${totalDistinct} candidate charts)`
		: `可能存在（出现在 ${totalDistinct} 个候选排盘中的 ${item.count} 个）`;
	};

	renderBranchCategoryBlock(branchList, catAHeading, catAEmpty, summary.natalItems, currentLang, formatCandidateBadge);
	renderBranchCategoryBlock(branchList, catBHeading, catBEmpty, summary.annualGoatItems, currentLang, formatCandidateBadge);
  }
  branchBox.style.display = 'block';

  const annualData = ANNUAL_2027[currentLang][dayStemEn];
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
	'子':'rat','丑':'ox','寅':'tiger','卯':'rabbit','辰':'dragon','巳':'snake',
	'午':'horse','未':'goat','申':'monkey','酉':'rooster','戌':'dog','亥':'pig'
  };
  const zodiacKey = ZODIAC_KEYS[popularZodiacBranch] || 'goat';
  const zodiacProfile = ZODIAC_PROFILES[currentLang][zodiacKey];
  if (zodiacProfile) {
	const sep = currentLang === 'zh' ? '。' : '. ';
	document.getElementById('result-zodiac').textContent = `${zodiacProfile.title} — ${zodiacProfile.relationship}${sep}${zodiacProfile.description}`;
  }
  document.getElementById('result-zodiac-disclaimer').textContent = text.zodiac_disclaimer || '';

  const careerNote = profileData.careerStrengthNote ? ` ${profileData.careerStrengthNote}` : '';
  const rawWealthNote = (
	classification === 'strong' || classification === 'weak' || classification === 'balanced'
  ) && typeof WEALTH_STRENGTH_NOTES !== 'undefined' && WEALTH_STRENGTH_NOTES[currentLang]
	? WEALTH_STRENGTH_NOTES[currentLang][classification]
	: '';
  const wealthStrengthNote = rawWealthNote ? ` ${rawWealthNote}` : '';
  const healthStrengthNote = (
	classification === 'strong' || classification === 'weak' || classification === 'balanced'
  ) && typeof HEALTH_STRENGTH_NOTES !== 'undefined' && HEALTH_STRENGTH_NOTES[currentLang]
	? HEALTH_STRENGTH_NOTES[currentLang][classification]
	: '';
  const rawRelationshipNote = (
	classification === 'strong' || classification === 'weak' || classification === 'balanced'
  ) && typeof RELATIONSHIP_STRENGTH_NOTES !== 'undefined' && RELATIONSHIP_STRENGTH_NOTES[currentLang]
	? RELATIONSHIP_STRENGTH_NOTES[currentLang][classification]
	: '';
  const relationshipStrengthNote = rawRelationshipNote ? ` ${rawRelationshipNote}` : '';

  ['career','wealth','health','relationship','growth'].forEach(area => {
	const areaData = WISH_GUIDANCE[currentLang][area][dayStemEn];
	if (areaData) {
	  document.getElementById(`result-${area}-outlook`).textContent = areaData.outlook;
	  document.getElementById(`result-${area}-opp`).textContent = areaData.opportunities;
	  document.getElementById(`result-${area}-caution`).textContent = areaData.cautions;
	  document.getElementById(`result-${area}-guidance`).textContent = area === 'career'
		? `${areaData.guidance}${careerNote}`
		: area === 'wealth'
		  ? `${areaData.guidance}${wealthStrengthNote}`
		  : area === 'health'
			? composeHealthGuidance(areaData.guidance, healthStrengthNote, currentLang)
			: area === 'relationship'
			  ? `${areaData.guidance}${relationshipStrengthNote}`
			  : areaData.guidance;
	}
  });

  let blessingKey = 'balanced';
  if (classification === 'strong') blessingKey = 'strong';
  else if (classification === 'weak') blessingKey = 'weak';
  else if (classification === 'uncertain') blessingKey = 'uncertain';
  else blessingKey = 'balanced';
  
  const blessing = MASTERS_BLESSINGS[currentLang][blessingKey];
  document.getElementById('result-blessing').textContent = blessing;

  window._lastFortune = {
	chartStr, dayMaster: profileData.title, luck: document.getElementById('result-luck').textContent,
	zodiac: zodiacProfile ? `${zodiacProfile.title} — ${zodiacProfile.relationship}` : '',
	blessing, annual: annualData, areas: {}
  };
  ['career','wealth','health','relationship','growth'].forEach(area => {
	const areaData = WISH_GUIDANCE[currentLang][area][dayStemEn];
	if (areaData) {
	  window._lastFortune.areas[area] = {
		title: text[`title_${area}`],
		...areaData,
		guidance: area === 'career'
		  ? `${areaData.guidance}${careerNote}`
		  : area === 'wealth'
			? `${areaData.guidance}${wealthStrengthNote}`
			: area === 'health'
			  ? composeHealthGuidance(areaData.guidance, healthStrengthNote, currentLang)
			  : area === 'relationship'
				? `${areaData.guidance}${relationshipStrengthNote}`
				: areaData.guidance
	  };
	}
  });

  startCeremony();
}