let currentLang = 'en';
let currentCalendarMode = 'gregorian';
let _deferredPrompt = null;
let _ceremonyTimeouts = [];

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
const LUNAR_MONTH_EN = ['', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
const LUNAR_MONTH_ZH = ['', '正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];

const {
  getPopularZodiacBranch,
  mergeNuanceSegments,
  evaluateNatalBranchInteractions,
  evaluateAnnualGoatInteractions,
  evaluateCandidateChartInteractions
} = window.BaziAppTestHooks;

function syncUnknownTimeControls() {
  const unknownCheckbox = document.getElementById('input-unknown-time');
  const timeInputs = document.getElementById('time-inputs');
  if (!unknownCheckbox || !timeInputs) return;
  const isUnknown = !!unknownCheckbox.checked;
  timeInputs.style.opacity = isUnknown ? '0.3' : '1';
  timeInputs.style.pointerEvents = isUnknown ? 'none' : 'auto';
}

function resolveCityEntry(cityText, lang) {
  if (!window.CITIES_DATA || !Array.isArray(window.CITIES_DATA)) return null;
  const trimmed = (cityText || '').trim().toLowerCase();
  if (!trimmed) return null;
  const exact = window.CITIES_DATA.find(c =>
	(c.name_en && c.name_en.toLowerCase() === trimmed) ||
	(c.name_zh && c.name_zh.toLowerCase() === trimmed)
  );
  if (exact) return exact;
  return window.CITIES_DATA.find(c =>
	(c.name_en && c.name_en.toLowerCase().includes(trimmed)) ||
	(c.name_zh && c.name_zh.toLowerCase().includes(trimmed)) ||
	(c.country_en && c.country_en.toLowerCase().includes(trimmed)) ||
	(c.country_zh && c.country_zh.toLowerCase().includes(trimmed))
  ) || window.CITIES_DATA[0];
}

function resolveHistoricalOffsetMinutes(city, birthDateUtcMs) {
  if (!city) return null;
  const overrides = window.HISTORICAL_OVERRIDES && city.iana_tz
	? window.HISTORICAL_OVERRIDES[city.iana_tz]
	: null;
  if (Array.isArray(overrides) && overrides.length > 0) {
	for (let i = 0; i < overrides.length; i++) {
	  const rule = overrides[i];
	  if (rule.until === null || rule.until === undefined) {
		if (typeof rule.offsetMinutes === 'number') return rule.offsetMinutes;
	  } else {
		const untilMs = Date.parse(rule.until);
		if (!Number.isNaN(untilMs) && birthDateUtcMs < untilMs && typeof rule.offsetMinutes === 'number') {
		  return rule.offsetMinutes;
		}
	  }
	}
  }
  if (typeof city.baseline_utc_offset === 'number') {
	return city.baseline_utc_offset * 60;
  }
  return null;
}

function computeTstOffsetSecForDate(dateContextSolar, city, useTST, historicalOffsetMinutes) {
  if (!useTST || !city || typeof city.longitude !== 'number') return 0;
  const refDate = new Date(Date.UTC(
	dateContextSolar.getYear(),
	dateContextSolar.getMonth() - 1,
	dateContextSolar.getDay(),
	12, 0, 0
  ));
  const baseOffMin = (typeof historicalOffsetMinutes === 'number')
	? historicalOffsetMinutes
	: (typeof city.baseline_utc_offset === 'number' ? city.baseline_utc_offset * 60 : 0);
  const off = BaziCore.getSolarTimeOffset(city.longitude, {
	...city,
	baseline_utc_offset: baseOffMin / 60
  }, refDate);
  return (off && typeof off.total === 'number') ? off.total * 60 : 0;
}

function analyzeUnknownTimeBoundaries(dateContextSolar, unknownCharts, city, useTST, historicalOffsetMinutes) {
  const targetYear = dateContextSolar.getYear();
  const targetMonth = dateContextSolar.getMonth();
  const targetDay = dateContextSolar.getDay();

  const chartList = Array.isArray(unknownCharts) ? unknownCharts : [];
  const allIntervals = chartList.flatMap(c => Array.isArray(c.intervals) ? c.intervals : []);
  const hasSplitIntervals = allIntervals.length > 1;

  const jieQiTable = dateContextSolar.getLunar().getJieQiTable() || {};
  const liChunSolar = jieQiTable['立春'] || null;
  const liChunOnSelectedDate = !!(
	liChunSolar &&
	liChunSolar.getYear() === targetYear &&
	liChunSolar.getMonth() === targetMonth &&
	liChunSolar.getDay() === targetDay
  );

  let liChunSplitsIntervals = false;
  if (liChunOnSelectedDate && hasSplitIntervals) {
	const localStartMs = (chartList[0] && chartList[0]._meta && typeof chartList[0]._meta.localStartMs === 'number')
	  ? chartList[0]._meta.localStartMs
	  : Date.UTC(targetYear, targetMonth - 1, targetDay, 0, 0, 0);
	const tstOffsetSec = (chartList[0] && chartList[0]._meta && typeof chartList[0]._meta.tstOffsetSec === 'number')
	  ? chartList[0]._meta.tstOffsetSec
	  : computeTstOffsetSecForDate(dateContextSolar, city, useTST, historicalOffsetMinutes);

	const liChunUtcMs = Date.UTC(
	  liChunSolar.getYear(),
	  liChunSolar.getMonth() - 1,
	  liChunSolar.getDay(),
	  liChunSolar.getHour(),
	  liChunSolar.getMinute(),
	  liChunSolar.getSecond()
	);
	const liChunLocalSec = (liChunUtcMs - localStartMs - tstOffsetSec * 1000) / 1000;

	if (liChunLocalSec > 0 && liChunLocalSec < 86400) {
	  liChunSplitsIntervals = allIntervals.some(iv =>
		Math.abs(iv.startSec - liChunLocalSec) < 300 || Math.abs(iv.endSec - liChunLocalSec) < 300
	  );
	}
  }

  const distinctDays = [...new Set(chartList.map(c => c.day).filter(Boolean))];
  const hasZiHourDayTransition = distinctDays.length > 1;

  return {
	hasSplitIntervals,
	liChunOccursAndSplits: liChunOnSelectedDate && liChunSplitsIntervals,
	hasZiHourDayTransition
  };
}

function evaluateUnknownTimeStrength(chartList, isKnownTime) {
  const uniqueChartKeys = [];
  const distinctCharts = [];
  for (const c of chartList) {
	const key = `${c.year}|${c.month}|${c.day}`;
	if (!uniqueChartKeys.includes(key)) {
	  uniqueChartKeys.push(key);
	  distinctCharts.push({
		year: c.year,
		month: c.month,
		day: c.day,
		hour: null
	  });
	}
  }

  const evaluations = distinctCharts.map(p => {
	const scoreRes = BaziCore.StrengthScorer.score(p, p.day[0]);
	const cls = BaziCore.StrengthScorer.classify(scoreRes.norm, isKnownTime);
	return { pillars: p, scoreRes, classification: cls };
  });

  const classifications = [...new Set(evaluations.map(e => e.classification))];
  const classificationConsistent = classifications.length === 1;

  return {
	distinctChartCount: distinctCharts.length,
	evaluations,
	classifications,
	classificationConsistent
  };
}

function saveSession() {
  const data = {
	year: document.getElementById('input-year').value,
	month: document.getElementById('input-month').value,
	day: document.getElementById('input-day').value,
	leap: document.getElementById('input-leap-month').checked,
	calendar: currentCalendarMode,
	hour: document.getElementById('input-hour').value,
	minute: document.getElementById('input-minute').value,
	ampm: document.getElementById('input-ampm').value,
	unknown: document.getElementById('input-unknown-time').checked,
	gender: document.getElementById('input-gender').value,
	city: document.getElementById('input-city').value,
	lang: currentLang
  };
  try { sessionStorage.setItem('cny2027_form', JSON.stringify(data)); } catch(e) {}
}

function restoreSession() {
  try {
	const raw = sessionStorage.getItem('cny2027_form');
	if (!raw) return false;
	const data = JSON.parse(raw);
	if (!data) return false;
	if (data.lang) setLanguage(data.lang);
	if (data.calendar) {
	  currentCalendarMode = data.calendar;
	  document.getElementById('input-calendar').value = data.calendar;
	  populateDates();
	}
	if (data.year) document.getElementById('input-year').value = data.year;
	if (data.month) document.getElementById('input-month').value = data.month;
	updateDays(data.day);
	if (data.leap) document.getElementById('input-leap-month').checked = true;
	if (data.hour) document.getElementById('input-hour').value = data.hour;
	if (data.minute) document.getElementById('input-minute').value = data.minute;
	if (data.ampm) document.getElementById('input-ampm').value = data.ampm;
	if (typeof data.unknown === 'boolean') document.getElementById('input-unknown-time').checked = data.unknown;
	if (data.gender) document.getElementById('input-gender').value = data.gender;
	if (data.city) document.getElementById('input-city').value = data.city;
	syncUnknownTimeControls();
	return true;
  } catch(e) {
	syncUnknownTimeControls();
	return false;
  }
}

function resetFortuneCardAndTransientUI() {
  window._lastFortune = null;

  _ceremonyTimeouts.forEach(clearTimeout);
  _ceremonyTimeouts = [];

  const ceremonyImg = document.getElementById('ceremony-img');
  if (ceremonyImg) {
	ceremonyImg.src = './assets/master-idle.webp';
	ceremonyImg.classList.remove('divining');
  }
  const ceremonySubtitle = document.getElementById('ceremony-subtitle');
  if (ceremonySubtitle) {
	ceremonySubtitle.textContent = 'Aligning the stars...';
  }

  const solarTooltip = document.getElementById('solar-time-tooltip');
  if (solarTooltip) solarTooltip.style.display = 'none';

  const cityDropdown = document.getElementById('city-dropdown');
  if (cityDropdown) {
	cityDropdown.innerHTML = '';
	cityDropdown.style.display = 'none';
  }

  const setText = (id, val) => {
	const el = document.getElementById(id);
	if (el) el.textContent = val;
  };
  const hideEl = (id) => {
	const el = document.getElementById(id);
	if (el) el.style.display = 'none';
  };

  [
	'result-unknown-time-note',
	'result-provisional-note',
	'result-strength-status-note',
	'result-hetu-provisional-note',
	'result-annual-provisional-note',
	'result-life-provisional-note',
	'result-blessing-provisional-note'
  ].forEach(id => setBanner(document.getElementById(id), false, ''));

  setText('result-chart', '(Chart)');
  setText('result-strength', '(Day Master)');
  setText('result-essence', '(Essence)');
  setText('result-strength-desc', '(Description)');
  setText('result-strength-note', '');
  setText('result-uncertain-note', '');
  hideEl('result-uncertain-note');

  setText('result-luck', '(Luck Pillar)');
  setText('result-luck-note', '');

  setText('hetu-numbers', '—');
  setText('hetu-colors', '—');
  setText('hetu-direction', '—');
  hideEl('hetu-section');

  const nuance = document.getElementById('nuance-accordion');
  if (nuance) {
	nuance.open = false;
	nuance.style.display = 'none';
  }
  setText('nuance-content', '(Alternative pillars)');

  const branchList = document.getElementById('branch-list');
  if (branchList) branchList.innerHTML = '';

  setText('result-annual-outlook', '(Outlook)');
  setText('result-annual-opportunities', '(Opportunities)');
  setText('result-annual-cautions', '(Cautions)');
  setText('result-annual-guidance', '(Guidance)');

  setText('result-zodiac', '(Zodiac)');

  ['career', 'wealth', 'health', 'relationship', 'growth'].forEach(area => {
	setText(`result-${area}-outlook`, '');
	setText(`result-${area}-opp`, '');
	setText(`result-${area}-caution`, '');
	setText(`result-${area}-guidance`, '');
  });

  setText('result-blessing', '(Blessing)');
}

function restartApp() {
  try { sessionStorage.removeItem('cny2027_form'); } catch(e) {}
  try { localStorage.removeItem('cny2027_form'); } catch(e) {}

  resetFortuneCardAndTransientUI();

  currentCalendarMode = 'gregorian';
  const calEl = document.getElementById('input-calendar');
  if (calEl) calEl.value = 'gregorian';

  const yearEl = document.getElementById('input-year');
  const monthEl = document.getElementById('input-month');
  const dayEl = document.getElementById('input-day');
  if (yearEl) yearEl.value = (new Date().getFullYear() - 70).toString();
  if (monthEl) monthEl.value = '1';
  if (dayEl) dayEl.value = '1';

  const leapEl = document.getElementById('input-leap-month');
  if (leapEl) leapEl.checked = false;

  const hourEl = document.getElementById('input-hour');
  const minuteEl = document.getElementById('input-minute');
  const ampmEl = document.getElementById('input-ampm');
  if (hourEl) hourEl.value = '12';
  if (minuteEl) minuteEl.value = '00';
  if (ampmEl) ampmEl.value = 'PM';

  const unknownEl = document.getElementById('input-unknown-time');
  if (unknownEl) unknownEl.checked = false;
  syncUnknownTimeControls();

  const genderEl = document.getElementById('input-gender');
  if (genderEl) genderEl.value = 'male';

  setLanguage('en');

  const cityEl = document.getElementById('input-city');
  if (cityEl) {
	const singapore = window.CITIES_DATA && Array.isArray(window.CITIES_DATA)
	  ? window.CITIES_DATA.find(c => c.name_en === 'Singapore')
	  : null;
	cityEl.value = singapore ? singapore.name_en : 'Singapore';
  }

  populateDates();
  checkLeapMonth();

  goToScreen('screen-welcome');
}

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

function setLanguage(lang) {
  currentLang = lang;
  const text = UI_TEXT[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = lang === 'en' ? '2027 Fire Goat Fortune Pavilion' : text.welcome_title;
  document.getElementById('btn-lang-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-lang-zh').classList.toggle('active', lang === 'zh');

  const ids = {
	'welcome-title': text.welcome_title,
	'welcome-subtitle': text.welcome_subtitle,
	'btn-start': text.btn_start,
	'label-calendar': text.label_calendar,
	'opt-gregorian': text.calendar_gregorian,
	'opt-lunar': text.calendar_lunar,
	'label-date': text.label_date,
	'label-leap-month': text.label_leap_month,
	'label-time': text.label_time,
	'opt-am': lang === 'en' ? 'AM' : '上午',
	'opt-pm': lang === 'en' ? 'PM' : '下午',
	'label-unknown-time': text.label_time_unknown,
	'label-gender': text.label_gender,
	'opt-male': text.opt_male,
	'opt-female': text.opt_female,
	'opt-skip': text.opt_skip,
	'label-city': text.label_city,
	'hint-pre1980': text.label_pre1980,
	'btn-reveal': text.btn_reveal,
	'btn-back': text.btn_back,
	'btn-edit': lang === 'en' ? 'Edit Details' : '编辑资料',
	'btn-save-png': text.btn_save_png,
	'btn-restart': text.btn_restart,
	'nuance-summary': text.label_master_nuance,
	'title-hetu': text.label_hetu_title,
	'label-lucky-numbers': text.label_lucky_numbers,
	'label-lucky-colors': text.label_lucky_colors,
	'label-lucky-direction': text.label_lucky_direction,
	'hetu-cultural-note': text.hetu_cultural_note,
	'title-overview': text.title_overview,
	'label-day-master-essence': text.label_day_master_essence,
	'label-reading-heading': text.label_reading,
	'label-luck-pillar-heading': text.label_luck_pillar,
	'title-branch-interactions': lang === 'en' ? 'Branch Interactions' : '地支作用',
	'branch-interactions-note': lang === 'en'
	  ? 'These are traditional BaZi branch relationships for cultural reference. They do not predict specific events.'
	  : '以下为传统八字地支关系，仅供文化参考，并不代表具体事件必然发生。',
	'title-annual': text.title_annual,
	'result-annual-disclaimer': text.annual_disclaimer || '',
	'title-zodiac': text.title_zodiac,
	'zodiac-broad-label': text.zodiac_broad_label,
	'title-life-areas': text.title_life_areas,
	'title-career': text.title_career,
	'title-wealth': text.title_wealth,
	'title-health': text.title_health,
	'title-relationship': text.title_relationship,
	'title-growth': text.title_growth,
	'label-annual-opportunities': text.label_opportunities,
	'label-annual-cautions': text.label_cautions,
	'label-annual-guidance': text.label_guidance,
	'title-blessing': text.title_blessing,
	'result-title': text.title_fortune_card,
	'ceremony-title': text.ceremony_title,
	'btn-skip': text.btn_skip,
	'disclaimer-text': lang === 'en'
	  ? "Chinese metaphysical interpretations are based on traditional cultural systems and are intended for entertainment and personal reflection. They should not be treated as guaranteed predictions or professional medical, financial, or legal advice."
	  : "中华传统命理与生肖解析源于传统文化体系，仅供娱乐与个人参考启发，不构成任何确定性预言，亦不可替代专业医疗、财务或法律建议。"
  };

  for (const [id, val] of Object.entries(ids)) {
	const el = document.getElementById(id);
	if (!el) continue;
	if (id === 'label-time') {
	  el.innerHTML = `${val} <span id="solar-time-tip" style="cursor: pointer; font-size: 0.85rem; margin-left: 6px; opacity: 0.85;">ℹ️</span>`;
	} else {
	  el.textContent = val;
	}
  }

  ['career','wealth','health','relationship','growth'].forEach(area => {
	document.getElementById(`label-${area}-outlook`).textContent = lang === 'en' ? 'Outlook' : '概述';
	document.getElementById(`label-${area}-opp`).textContent = text.label_opportunities;
	document.getElementById(`label-${area}-caution`).textContent = text.label_cautions;
	document.getElementById(`label-${area}-guidance`).textContent = text.label_guidance;
  });

  const offlineText = document.getElementById('offline-text');
  if (offlineText) offlineText.textContent = lang === 'en' ? "Offline Ready" : "已支持离线使用";

  const tip = document.getElementById('solar-time-tip');
  const tooltip = document.getElementById('solar-time-tooltip');
  if (tip && tooltip) {
	tip.title = text.solar_time_tooltip;
	tooltip.textContent = text.solar_time_tooltip;
	tip.addEventListener('click', () => {
	  tooltip.style.display = tooltip.style.display === 'none' ? 'block' : 'none';
	});
  }
  
  const installBtn = document.getElementById('btn-install-pwa');
  if (installBtn) installBtn.textContent = text.btn_install_pwa;

  const cityInput = document.getElementById('input-city');
  if (cityInput) {
	cityInput.placeholder = lang === 'en' ? 'Search city...' : '搜索城市...';
	if (window.CITIES_DATA) {
	  const currentText = cityInput.value;
	  const matchedCity = CITIES_DATA.find(c => currentText.includes(c.name_en) || currentText.includes(c.name_zh));
	  if (matchedCity) cityInput.value = lang === 'en' ? matchedCity.name_en : matchedCity.name_zh;
	}
  }

  populateDates();
}

function goToScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function populateDates() {
  const yearSelect = document.getElementById('input-year');
  const monthSelect = document.getElementById('input-month');
  const daySelect = document.getElementById('input-day');
  
  const prevYear = yearSelect.value || (new Date().getFullYear() - 70).toString();
  const prevMonth = monthSelect.value || "1";
  const prevDay = daySelect.value || "1";
  
  yearSelect.innerHTML = '';
  for (let y = 2027; y >= 1920; y--) {
	const opt = document.createElement('option');
	opt.value = y;
	opt.textContent = y;
	yearSelect.appendChild(opt);
  }
  yearSelect.value = prevYear;

  monthSelect.innerHTML = '';
  for (let m = 1; m <= 12; m++) {
	const opt = document.createElement('option');
	opt.value = m;
	if (currentCalendarMode === 'gregorian') {
	  opt.textContent = m < 10 ? '0' + m : m;
	} else {
	  opt.textContent = currentLang === 'en' ? LUNAR_MONTH_EN[m] + ' Month' : '农历 ' + LUNAR_MONTH_ZH[m] + '月';
	}
	monthSelect.appendChild(opt);
  }
  monthSelect.value = prevMonth;

  updateDays(prevDay);
  checkLeapMonth();

  yearSelect.onchange = () => { updateDays(); checkLeapMonth(); saveSession(); };
  monthSelect.onchange = () => { updateDays(); checkLeapMonth(); saveSession(); };
  daySelect.onchange = () => saveSession();
}

function updateDays(prevDay) {
  const yearSelect = document.getElementById('input-year');
  const monthSelect = document.getElementById('input-month');
  const daySelect = document.getElementById('input-day');
  
  const y = parseInt(yearSelect.value);
  const m = parseInt(monthSelect.value);
  let maxDays = 31;
  
  if (currentCalendarMode === 'gregorian') {
	maxDays = new Date(y, m, 0).getDate();
  } else {
	try {
	  const lunarMonth = LunarYear.fromYear(y).getMonth(m);
	  if (lunarMonth) maxDays = lunarMonth.getDayCount();
	} catch (e) { maxDays = 30; }
  }

  const prev = prevDay || daySelect.value;
  daySelect.innerHTML = '';
  for (let d = 1; d <= maxDays; d++) {
	const opt = document.createElement('option');
	opt.value = d;
	opt.textContent = d < 10 ? '0' + d : d;
	daySelect.appendChild(opt);
  }
  if (prev && parseInt(prev) <= maxDays) daySelect.value = prev;
}

function checkLeapMonth() {
  const wrapper = document.getElementById('leap-month-wrapper');
  if (currentCalendarMode !== 'lunar') { wrapper.style.display = 'none'; return; }
  const y = parseInt(document.getElementById('input-year').value);
  const m = parseInt(document.getElementById('input-month').value);
  try {
	const leapMonth = LunarYear.fromYear(y).getLeapMonth();
	wrapper.style.display = (leapMonth === m) ? 'flex' : 'none';
  } catch (e) { wrapper.style.display = 'none'; }
}

function populateTime() {
  const hourSelect = document.getElementById('input-hour');
  const minuteSelect = document.getElementById('input-minute');
  if (hourSelect.options.length > 0) return;
  
  for (let h = 1; h <= 12; h++) {
	const opt = document.createElement('option');
	opt.value = h;
	opt.textContent = h < 10 ? '0' + h : h;
	hourSelect.appendChild(opt);
  }
  for (let m = 0; m <= 59; m++) {
	const opt = document.createElement('option');
	const valStr = m < 10 ? '0' + m : m.toString();
	opt.value = valStr;
	opt.textContent = valStr;
	minuteSelect.appendChild(opt);
  }
  hourSelect.value = "12";
  minuteSelect.value = "00";
  document.getElementById('input-ampm').value = "PM";
  
  [hourSelect, minuteSelect, document.getElementById('input-ampm'), document.getElementById('input-gender')].forEach(el => {
	el.addEventListener('change', saveSession);
  });
  
  document.getElementById('input-unknown-time').addEventListener('change', () => {
	syncUnknownTimeControls();
	saveSession();
  });
  syncUnknownTimeControls();
}

function setupCitySearch() {
  const input = document.getElementById('input-city');
  const dropdown = document.getElementById('city-dropdown');
  if (!input || !dropdown) return;

  if (window.CITIES_DATA) {
	const singapore = CITIES_DATA.find(c => c.name_en === 'Singapore');
	if (singapore) input.value = currentLang === 'en' ? singapore.name_en : singapore.name_zh;
  }

  function renderDropdown(filterText) {
	dropdown.innerHTML = '';
	if (!window.CITIES_DATA) return;
	const search = filterText.toLowerCase();
	const matches = CITIES_DATA.filter(c => {
	  const enName = (c.name_en || '').toLowerCase();
	  const zhName = c.name_zh || '';
	  const enCountry = (c.country_en || '').toLowerCase();
	  if (currentLang === 'en') return enName.includes(search) || enCountry.includes(search);
	  return zhName.includes(filterText) || (c.country_zh || '').includes(filterText);
	});
	if (matches.length === 0) { dropdown.style.display = 'none'; return; }
	matches.forEach(city => {
	  const div = document.createElement('div');
	  div.style.padding = '12px';
	  div.style.cursor = 'pointer';
	  div.style.borderBottom = '1px solid #ddd';
	  div.style.color = '#450a0a';
	  div.textContent = currentLang === 'en' ? city.name_en : city.name_zh;
	  div.addEventListener('mouseover', () => div.style.backgroundColor = '#e8c07a');
	  div.addEventListener('mouseout', () => div.style.backgroundColor = 'transparent');
	  div.addEventListener('click', () => {
		input.value = currentLang === 'en' ? city.name_en : city.name_zh;
		dropdown.style.display = 'none';
		saveSession();
	  });
	  dropdown.appendChild(div);
	});
	dropdown.style.display = 'block';
  }

  input.addEventListener('input', (e) => renderDropdown(e.target.value));
  input.addEventListener('focus', (e) => renderDropdown(e.target.value));
  document.addEventListener('click', (e) => {
	if (e.target !== input && e.target !== dropdown) dropdown.style.display = 'none';
  });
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
  ['career','wealth','health','relationship','growth'].forEach(area => {
	const areaData = WISH_GUIDANCE[currentLang][area][dayStemEn];
	if (areaData) {
	  document.getElementById(`result-${area}-outlook`).textContent = areaData.outlook;
	  document.getElementById(`result-${area}-opp`).textContent = areaData.opportunities;
	  document.getElementById(`result-${area}-caution`).textContent = areaData.cautions;
	  document.getElementById(`result-${area}-guidance`).textContent = area === 'career'
		? `${areaData.guidance}${careerNote}`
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
		guidance: area === 'career' ? `${areaData.guidance}${careerNote}` : areaData.guidance
	  };
	}
  });

  startCeremony();
}

// ============================================================
// CEREMONY ANIMATION LOGIC
// ============================================================
function startCeremony() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
	goToScreen('screen-result');
	return;
  }

  _ceremonyTimeouts.forEach(clearTimeout);
  _ceremonyTimeouts = [];
  
  document.getElementById('ceremony-img').src = './assets/master-idle.webp';
  document.getElementById('ceremony-img').classList.remove('divining');
  document.getElementById('ceremony-subtitle').textContent = currentLang === 'en' ? "Aligning the stars..." : "正在推演星辰...";
  goToScreen('screen-ceremony');

  _ceremonyTimeouts.push(setTimeout(() => {
	document.getElementById('ceremony-img').src = './assets/master-divining.webp';
	document.getElementById('ceremony-img').classList.add('divining');
	document.getElementById('ceremony-subtitle').textContent = currentLang === 'en' ? "Reading the Four Pillars..." : "正在解析四柱八字...";
  }, 500));

  _ceremonyTimeouts.push(setTimeout(() => {
	document.getElementById('ceremony-subtitle').textContent = currentLang === 'en' ? "Channeling the 2027 Fire Goat energy..." : "正在汇聚 2027 火羊能量...";
  }, 2000));

  _ceremonyTimeouts.push(setTimeout(() => {
	goToScreen('screen-result');
  }, 3500));
}

function skipCeremony() {
  _ceremonyTimeouts.forEach(clearTimeout);
  _ceremonyTimeouts = [];
  goToScreen('screen-result');
}

async function saveFortuneAsPNG() {
  const target = document.getElementById('fortune-card-body');
  if (!target) return;
  const isEn = currentLang === 'en';
  try {
	const canvas = await html2canvas(target, { backgroundColor: '#450a0a', scale: 2, useCORS: true });
	canvas.toBlob((blob) => {
	  if (!blob) { alert(isEn ? "Failed to create image." : "生成图片失败。"); return; }
	  const url = URL.createObjectURL(blob);
	  const a = document.createElement('a');
	  a.href = url;
	  a.download = `2027-fortune-${Date.now()}.png`;
	  a.click();
	  URL.revokeObjectURL(url);
	});
  } catch (err) {
	console.error(err);
	alert(isEn ? "Could not save image. Please try again." : "无法保存图片。请重试。");
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  _deferredPrompt = e;
  const btn = document.getElementById('btn-install-pwa');
  if (btn) btn.style.display = 'block';
});

function installPWA() {
  if (!_deferredPrompt) {
	alert(currentLang === 'en' ? "Your browser does not support Add to Home Screen." : "您的浏览器不支持添加到主屏幕。");
	return;
  }
  _deferredPrompt.prompt();
  _deferredPrompt.userChoice.then(() => {
	_deferredPrompt = null;
	document.getElementById('btn-install-pwa').style.display = 'none';
  });
}

window.addEventListener('DOMContentLoaded', () => {
  populateDates();
  populateTime();
  setupCitySearch();
  setLanguage('en');

  const btnLangEn = document.getElementById('btn-lang-en');
  if (btnLangEn) btnLangEn.addEventListener('click', () => setLanguage('en'));

  const btnLangZh = document.getElementById('btn-lang-zh');
  if (btnLangZh) btnLangZh.addEventListener('click', () => setLanguage('zh'));

  const btnStart = document.getElementById('btn-start');
  if (btnStart) btnStart.addEventListener('click', () => goToScreen('screen-input'));

  const btnInstallPwa = document.getElementById('btn-install-pwa');
  if (btnInstallPwa) btnInstallPwa.addEventListener('click', installPWA);

  const btnReveal = document.getElementById('btn-reveal');
  if (btnReveal) btnReveal.addEventListener('click', generateFortune);

  const btnBack = document.getElementById('btn-back');
  if (btnBack) btnBack.addEventListener('click', () => goToScreen('screen-welcome'));

  const btnSkip = document.getElementById('btn-skip');
  if (btnSkip) btnSkip.addEventListener('click', skipCeremony);

  const btnEdit = document.getElementById('btn-edit');
  if (btnEdit) btnEdit.addEventListener('click', () => goToScreen('screen-input'));

  const btnSavePng = document.getElementById('btn-save-png');
  if (btnSavePng) btnSavePng.addEventListener('click', saveFortuneAsPNG);

  const btnRestart = document.getElementById('btn-restart');
  if (btnRestart) btnRestart.addEventListener('click', restartApp);
  
  document.getElementById('input-calendar').addEventListener('change', (e) => {
	currentCalendarMode = e.target.value;
	document.getElementById('input-leap-month').checked = false;
	populateDates();
	checkLeapMonth();
	saveSession();
  });
  
  document.getElementById('input-year').addEventListener('change', () => { checkLeapMonth(); saveSession(); });
  
  restoreSession();
  syncUnknownTimeControls();
});
