let currentLang = 'en';
let currentCalendarMode = 'gregorian';
let _deferredPrompt = null;
let _ceremonyTimeouts = [];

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