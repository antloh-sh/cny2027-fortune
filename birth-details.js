const LUNAR_MONTH_EN = ['', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
const LUNAR_MONTH_ZH = ['', '正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];

function getMaxDaysForCalendar(calendarMode, year, month) {
  const y = parseInt(year, 10);
  const m = parseInt(month, 10);
  if (Number.isNaN(y) || Number.isNaN(m)) return 31;
  if (calendarMode === 'gregorian') {
    return new Date(y, m, 0).getDate();
  }
  try {
    const lunarMonth = LunarYear.fromYear(y).getMonth(m);
    if (lunarMonth) return lunarMonth.getDayCount();
  } catch (e) {}
  return 30;
}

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
  const maxDays = getMaxDaysForCalendar(currentCalendarMode, y, m);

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
}const LUNAR_MONTH_EN = ['', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th'];
const LUNAR_MONTH_ZH = ['', '正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];

function getMaxDaysForCalendar(calendarMode, year, month) {
  const y = parseInt(year, 10);
  const m = parseInt(month, 10);
  if (Number.isNaN(y) || Number.isNaN(m)) return 31;
  if (calendarMode === 'gregorian') {
    return new Date(y, m, 0).getDate();
  }
  try {
    const lunarMonth = LunarYear.fromYear(y).getMonth(m);
    if (lunarMonth) return lunarMonth.getDayCount();
  } catch (e) {}
  return 30;
}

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
  const maxDays = getMaxDaysForCalendar(currentCalendarMode, y, m);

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