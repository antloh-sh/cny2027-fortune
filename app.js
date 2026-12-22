let currentLang = 'en';
let currentCalendarMode = 'gregorian';
let _deferredPrompt = null;
let _ceremonyTimeouts = [];

const CHAT_TOTAL_STEPS = 6;
let _chatStepIndex = 0;
let _chatState = createDefaultChatState();

const RESULT_SECTION_ANCHORS = [
  'result-section-overview',
  'result-section-branch-interactions',
  'result-section-annual',
  'result-section-zodiac',
  'result-section-life-areas',
  'result-section-career',
  'result-section-wealth',
  'result-section-health',
  'result-section-relationship',
  'result-section-growth',
  'result-section-blessing',
  'result-section-disclaimer',
  'result-section-actions'
];

const LIFE_AREA_ANCHOR_IDS = new Set([
  'result-section-career',
  'result-section-wealth',
  'result-section-health',
  'result-section-relationship',
  'result-section-growth'
]);

const GREGORIAN_MONTH_EN = [
  '',
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

function createDefaultChatState() {
  return {
    calendar: 'gregorian',
    year: '',
    month: '',
    day: '',
    leap: false,
    knowsBirthTime: null,
    hour: '12',
    minute: '00',
    ampm: 'PM',
    gender: '',
    city: ''
  };
}

function getChatTotalStepsForState() {
  return _chatState.knowsBirthTime === false ? 5 : CHAT_TOTAL_STEPS;
}

function getChatDisplayStepNumber() {
  if (_chatState.knowsBirthTime === false && _chatStepIndex >= 4) {
    return _chatStepIndex;
  }
  return _chatStepIndex + 1;
}

function findExactCityEntry(cityText) {
  if (!window.CITIES_DATA || !Array.isArray(window.CITIES_DATA)) return null;
  const trimmed = (cityText || '').trim().toLowerCase();
  if (!trimmed) return null;
  return window.CITIES_DATA.find(c =>
    (c.name_en && c.name_en.trim().toLowerCase() === trimmed) ||
    (c.name_zh && c.name_zh.trim().toLowerCase() === trimmed)
  ) || null;
}

function getChatCopy(lang) {
  if (lang === 'zh') {
    return {
      stepLabel: (step, total) => `第 ${step} 步 / 共 ${total} 步`,
      back: '上一步',
      next: '下一步',
      reviewBtn: '核对出生信息',
      restart: '重新开始',
      q1: '欢迎您。我将为您进行 2027 年运程解读。请问您的出生日期是按公历还是农历记录的？',
      calGregorian: '公历',
      calLunar: '农历',
      q2: '谢谢您。请告诉我您的出生年月日。',
      yearLabel: '年',
      monthLabel: '月',
      dayLabel: '日',
      yearPlaceholder: '请选择年份',
      monthPlaceholder: '请选择月份',
      dayPlaceholder: '请选择日期',
      leapLabel: '是否为闰月？',
      errDate: '请选择完整的出生年、月、日。',
      q3: '请问您大约知道自己的出生时间吗？',
      knowsYes: '知道出生时间',
      knowsNo: '不知道 / 不确定',
      errKnowsTime: '请先选择您是否知道出生时间。',
      q4: '请选出您的出生时间。',
      hourLabel: '时',
      minuteLabel: '分',
      ampmLabel: '时段',
      errTime: '请选择完整的出生时、分与上下午。',
      q5: '请问您的性别是？这将用于传统八字命理的排算。',
      genderMale: '男',
      genderFemale: '女',
      errGender: '请选择性别后再继续。',
      q6: '最后，请问您出生于哪个城市？',
      cityPlaceholder: '搜索城市...',
      errCity: '请从搜索结果中选择或输入准确有效的城市名称。',
      offlineReady: '已支持离线使用',
      installPwa: '您的浏览器不支持添加到主屏幕。'
    };
  }
  return {
    stepLabel: (step, total) => `Step ${step} of ${total}`,
    back: 'Back',
    next: 'Continue',
    reviewBtn: 'Review Details',
    restart: 'Restart',
    q1: 'Welcome. I will guide you through your birth details for your 2027 reading. Was your birth date recorded using the Gregorian or Lunar calendar?',
    calGregorian: 'Gregorian',
    calLunar: 'Lunar',
    q2: 'Thank you. What is your date of birth?',
    yearLabel: 'Year',
    monthLabel: 'Month',
    dayLabel: 'Day',
    yearPlaceholder: 'Select year',
    monthPlaceholder: 'Select month',
    dayPlaceholder: 'Select day',
    leapLabel: 'Is this a Leap Month?',
    errDate: 'Please select a valid birth year, month, and day.',
    q3: 'Do you know approximately what time you were born?',
    knowsYes: 'Yes, I know my birth time',
    knowsNo: "I don't know",
    errKnowsTime: 'Please let me know whether you know your birth time.',
    q4: 'Please select your birth time.',
    hourLabel: 'Hour',
    minuteLabel: 'Minute',
    ampmLabel: 'AM/PM',
    errTime: 'Please select a valid birth time.',
    q5: 'May I ask your gender? This is used in the traditional BaZi calculation.',
    genderMale: 'Male',
    genderFemale: 'Female',
    errGender: 'Please select Male or Female to continue.',
    q6: 'Finally, which city were you born in?',
    cityPlaceholder: 'Search city...',
    errCity: 'Please select a city from the search results or enter an exact valid city name.',
    offlineReady: 'Offline Ready',
    installPwa: 'Your browser does not support Add to Home Screen.'
  };
}

function syncChatStateFromForm(preserveKnowsBirthTime = true, syncDateFromForm = true) {
  const calEl = document.getElementById('input-calendar');
  const yearEl = document.getElementById('input-year');
  const monthEl = document.getElementById('input-month');
  const dayEl = document.getElementById('input-day');
  const leapEl = document.getElementById('input-leap-month');
  const hourEl = document.getElementById('input-hour');
  const minuteEl = document.getElementById('input-minute');
  const ampmEl = document.getElementById('input-ampm');
  const unknownEl = document.getElementById('input-unknown-time');

  if (calEl) _chatState.calendar = calEl.value || 'gregorian';
  if (syncDateFromForm) {
    if (yearEl && yearEl.value) _chatState.year = yearEl.value;
    if (monthEl && monthEl.value) _chatState.month = monthEl.value;
    if (dayEl && dayEl.value) _chatState.day = dayEl.value;
    if (leapEl) _chatState.leap = !!leapEl.checked;
  }
  if (preserveKnowsBirthTime && unknownEl) {
    _chatState.knowsBirthTime = !unknownEl.checked;
  }
  if (hourEl && hourEl.value) _chatState.hour = hourEl.value;
  if (minuteEl && minuteEl.value) _chatState.minute = minuteEl.value;
  if (ampmEl && ampmEl.value) _chatState.ampm = ampmEl.value;
}

function applyChatStateToForm() {
  currentCalendarMode = _chatState.calendar === 'lunar' ? 'lunar' : 'gregorian';
  const calEl = document.getElementById('input-calendar');
  if (calEl) calEl.value = currentCalendarMode;

  populateDates();

  const yearEl = document.getElementById('input-year');
  const monthEl = document.getElementById('input-month');
  const dayEl = document.getElementById('input-day');
  const leapEl = document.getElementById('input-leap-month');
  const hourEl = document.getElementById('input-hour');
  const minuteEl = document.getElementById('input-minute');
  const ampmEl = document.getElementById('input-ampm');
  const unknownEl = document.getElementById('input-unknown-time');
  const genderEl = document.getElementById('input-gender');
  const cityEl = document.getElementById('input-city');

  if (yearEl && _chatState.year) yearEl.value = _chatState.year;
  if (monthEl && _chatState.month) monthEl.value = _chatState.month;
  updateDays(_chatState.day);
  if (dayEl && _chatState.day) {
    const maxD = getMaxDaysForCalendar(currentCalendarMode, yearEl.value, monthEl.value);
    if (parseInt(_chatState.day, 10) <= maxD) dayEl.value = _chatState.day;
  }
  checkLeapMonth();
  if (leapEl) {
    const isLeapVisible = document.getElementById('leap-month-wrapper').style.display !== 'none';
    leapEl.checked = currentCalendarMode === 'lunar' && isLeapVisible && !!_chatState.leap;
  }

  const isUnknown = _chatState.knowsBirthTime === false;
  if (unknownEl) unknownEl.checked = isUnknown;
  syncUnknownTimeControls();

  if (!isUnknown) {
    if (hourEl && _chatState.hour) hourEl.value = _chatState.hour;
    if (minuteEl && _chatState.minute) minuteEl.value = _chatState.minute;
    if (ampmEl && _chatState.ampm) ampmEl.value = _chatState.ampm;
  }

  if (genderEl && (_chatState.gender === 'male' || _chatState.gender === 'female')) {
    genderEl.value = _chatState.gender;
  }

  const exactCity = findExactCityEntry(_chatState.city);
  if (cityEl && exactCity) {
    cityEl.value = currentLang === 'en' ? exactCity.name_en : (exactCity.name_zh || exactCity.name_en);
  }

  saveSession();
}

function setChatValidation(msg) {
  const errEl = document.getElementById('chat-validation-msg');
  if (!errEl) return;
  if (msg) {
    errEl.textContent = msg;
    errEl.style.display = 'block';
  } else {
    errEl.textContent = '';
    errEl.style.display = 'none';
  }
}

function renderChatStep() {
  const copy = getChatCopy(currentLang);
  const progressEl = document.getElementById('chat-progress');
  const restartBtn = document.getElementById('btn-chat-restart');
  const backBtn = document.getElementById('btn-chat-back');
  const nextBtn = document.getElementById('btn-chat-next');
  const questionEl = document.getElementById('chat-question-text');
  const controlArea = document.getElementById('chat-control-area');
  const masterImg = document.getElementById('chat-master-img');

  if (masterImg) {
    masterImg.src = './assets/master-idle.webp';
    masterImg.classList.remove('divining');
  }
  if (progressEl) {
    progressEl.textContent = copy.stepLabel(getChatDisplayStepNumber(), getChatTotalStepsForState());
  }
  if (restartBtn) restartBtn.textContent = copy.restart;
  if (backBtn) backBtn.textContent = copy.back;
  if (nextBtn) {
    nextBtn.textContent = _chatStepIndex === CHAT_TOTAL_STEPS - 1 ? copy.reviewBtn : copy.next;
  }

  setChatValidation('');
  if (!questionEl || !controlArea) return;
  controlArea.innerHTML = '';

  if (_chatStepIndex === 0) {
    questionEl.textContent = copy.q1;
    const grid = document.createElement('div');
    grid.className = 'chat-choice-grid';

    const makeCalBtn = (mode, label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-choice-btn' + (_chatState.calendar === mode ? ' selected' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        _chatState.calendar = mode;
        if (_chatState.year && _chatState.month && _chatState.day) {
          const maxD = getMaxDaysForCalendar(mode, _chatState.year, _chatState.month);
          if (parseInt(_chatState.day, 10) > maxD) _chatState.day = String(maxD);
        }
        if (mode !== 'lunar') _chatState.leap = false;
        renderChatStep();
      });
      return btn;
    };

    grid.appendChild(makeCalBtn('gregorian', copy.calGregorian));
    grid.appendChild(makeCalBtn('lunar', copy.calLunar));
    controlArea.appendChild(grid);
    return;
  }

  if (_chatStepIndex === 1) {
    questionEl.textContent = copy.q2;
    const row = document.createElement('div');
    row.className = 'form-flex-row';

    const makeDateField = (id, labelText, selectEl) => {
      const wrap = document.createElement('div');
      wrap.className = 'chat-date-field form-select-flex';
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.minWidth = '0';

      const lbl = document.createElement('label');
      lbl.htmlFor = id;
      lbl.className = 'chat-field-label';
      lbl.textContent = labelText;

      selectEl.id = id;
      selectEl.style.width = '100%';
      selectEl.setAttribute('aria-label', labelText);

      wrap.appendChild(lbl);
      wrap.appendChild(selectEl);
      return wrap;
    };

    const ySel = document.createElement('select');
    ySel.className = 'form-select-flex';
    const yPlaceholder = document.createElement('option');
    yPlaceholder.value = '';
    yPlaceholder.textContent = copy.yearPlaceholder;
    ySel.appendChild(yPlaceholder);
    for (let y = 2027; y >= 1920; y--) {
      const opt = document.createElement('option');
      opt.value = String(y);
      opt.textContent = String(y);
      ySel.appendChild(opt);
    }
    ySel.value = _chatState.year || '';

    const mSel = document.createElement('select');
    mSel.className = 'form-select-flex';
    const mPlaceholder = document.createElement('option');
    mPlaceholder.value = '';
    mPlaceholder.textContent = copy.monthPlaceholder;
    mSel.appendChild(mPlaceholder);
    for (let m = 1; m <= 12; m++) {
      const opt = document.createElement('option');
      opt.value = String(m);
      if (_chatState.calendar === 'gregorian') {
        if (currentLang === 'en') {
          opt.textContent = GREGORIAN_MONTH_EN[m];
        } else {
          opt.textContent = (m < 10 ? '0' + m : String(m)) + '月';
        }
      } else {
        opt.textContent = currentLang === 'en' ? LUNAR_MONTH_EN[m] + ' Month' : '农历 ' + LUNAR_MONTH_ZH[m] + '月';
      }
      mSel.appendChild(opt);
    }
    mSel.value = _chatState.month || '';

    const dSel = document.createElement('select');
    dSel.className = 'form-select-flex';

    const leapWrap = document.createElement('div');
    leapWrap.className = 'leap-month-wrapper';
    leapWrap.style.display = 'none';
    const leapCb = document.createElement('input');
    leapCb.type = 'checkbox';
    leapCb.id = 'chat-leap-month';
    leapCb.className = 'leap-month-checkbox';
    leapCb.checked = !!_chatState.leap;
    const leapLbl = document.createElement('label');
    leapLbl.htmlFor = 'chat-leap-month';
    leapLbl.className = 'leap-month-label';
    leapLbl.textContent = copy.leapLabel;
    leapWrap.appendChild(leapCb);
    leapWrap.appendChild(leapLbl);

    const syncChatDateOptions = (preferredDay) => {
      const yVal = parseInt(ySel.value, 10);
      const mVal = parseInt(mSel.value, 10);
      const currentD = preferredDay !== undefined ? preferredDay : (dSel.value || _chatState.day || '');
      dSel.innerHTML = '';

      const dPlaceholder = document.createElement('option');
      dPlaceholder.value = '';
      dPlaceholder.textContent = copy.dayPlaceholder;
      dSel.appendChild(dPlaceholder);

      if (!Number.isNaN(yVal) && !Number.isNaN(mVal)) {
        const maxDays = getMaxDaysForCalendar(_chatState.calendar, yVal, mVal);
        for (let d = 1; d <= maxDays; d++) {
          const opt = document.createElement('option');
          opt.value = String(d);
          opt.textContent = d < 10 ? '0' + d : String(d);
          dSel.appendChild(opt);
        }
        if (currentD && parseInt(currentD, 10) >= 1 && parseInt(currentD, 10) <= maxDays) {
          dSel.value = String(parseInt(currentD, 10));
        } else {
          dSel.value = '';
        }
      } else {
        for (let d = 1; d <= 31; d++) {
          const opt = document.createElement('option');
          opt.value = String(d);
          opt.textContent = d < 10 ? '0' + d : String(d);
          dSel.appendChild(opt);
        }
        if (currentD && parseInt(currentD, 10) >= 1 && parseInt(currentD, 10) <= 31) {
          dSel.value = String(parseInt(currentD, 10));
        } else {
          dSel.value = '';
        }
      }

      _chatState.year = ySel.value;
      _chatState.month = mSel.value;
      _chatState.day = dSel.value;

      if (_chatState.calendar === 'lunar' && !Number.isNaN(yVal) && !Number.isNaN(mVal)) {
        try {
          const leapMonth = LunarYear.fromYear(yVal).getLeapMonth();
          leapWrap.style.display = leapMonth === mVal ? 'flex' : 'none';
          if (leapMonth !== mVal) {
            leapCb.checked = false;
            _chatState.leap = false;
          }
        } catch (e) {
          leapWrap.style.display = 'none';
          leapCb.checked = false;
          _chatState.leap = false;
        }
      } else {
        leapWrap.style.display = 'none';
        leapCb.checked = false;
        _chatState.leap = false;
      }
    };

    ySel.addEventListener('change', () => {
      syncChatDateOptions();
      setChatValidation('');
    });
    mSel.addEventListener('change', () => {
      syncChatDateOptions();
      setChatValidation('');
    });
    dSel.addEventListener('change', () => {
      _chatState.day = dSel.value;
      setChatValidation('');
    });
    leapCb.addEventListener('change', () => {
      _chatState.leap = !!leapCb.checked;
    });

    row.appendChild(makeDateField('chat-birth-year', copy.yearLabel, ySel));
    row.appendChild(makeDateField('chat-birth-month', copy.monthLabel, mSel));
    row.appendChild(makeDateField('chat-birth-day', copy.dayLabel, dSel));
    controlArea.appendChild(row);
    controlArea.appendChild(leapWrap);

    syncChatDateOptions(_chatState.day);
    return;
  }

  if (_chatStepIndex === 2) {
    questionEl.textContent = copy.q3;
    const grid = document.createElement('div');
    grid.className = 'chat-choice-grid';

    const yesBtn = document.createElement('button');
    yesBtn.type = 'button';
    yesBtn.className = 'chat-choice-btn' + (_chatState.knowsBirthTime === true ? ' selected' : '');
    yesBtn.textContent = copy.knowsYes;
    yesBtn.addEventListener('click', () => {
      _chatState.knowsBirthTime = true;
      setChatValidation('');
      renderChatStep();
    });

    const noBtn = document.createElement('button');
    noBtn.type = 'button';
    noBtn.className = 'chat-choice-btn' + (_chatState.knowsBirthTime === false ? ' selected' : '');
    noBtn.textContent = copy.knowsNo;
    noBtn.addEventListener('click', () => {
      _chatState.knowsBirthTime = false;
      setChatValidation('');
      renderChatStep();
    });

    grid.appendChild(yesBtn);
    grid.appendChild(noBtn);
    controlArea.appendChild(grid);
    return;
  }

  if (_chatStepIndex === 3) {
    questionEl.textContent = copy.q4;
    const row = document.createElement('div');
    row.className = 'form-flex-row';

    const hSel = document.createElement('select');
    hSel.className = 'form-select-flex';
    hSel.setAttribute('aria-label', copy.hourLabel);
    for (let h = 1; h <= 12; h++) {
      const opt = document.createElement('option');
      opt.value = String(h);
      opt.textContent = h < 10 ? '0' + h : String(h);
      hSel.appendChild(opt);
    }
    hSel.value = _chatState.hour || '12';

    const minSel = document.createElement('select');
    minSel.className = 'form-select-flex';
    minSel.setAttribute('aria-label', copy.minuteLabel);
    for (let m = 0; m <= 59; m++) {
      const opt = document.createElement('option');
      const valStr = m < 10 ? '0' + m : String(m);
      opt.value = valStr;
      opt.textContent = valStr;
      minSel.appendChild(opt);
    }
    minSel.value = _chatState.minute || '00';

    const apSel = document.createElement('select');
    apSel.className = 'form-select-flex';
    apSel.setAttribute('aria-label', copy.ampmLabel);
    const amOpt = document.createElement('option');
    amOpt.value = 'AM';
    amOpt.textContent = currentLang === 'en' ? 'AM' : '上午';
    const pmOpt = document.createElement('option');
    pmOpt.value = 'PM';
    pmOpt.textContent = currentLang === 'en' ? 'PM' : '下午';
    apSel.appendChild(amOpt);
    apSel.appendChild(pmOpt);
    apSel.value = _chatState.ampm || 'PM';

    hSel.addEventListener('change', () => {
      _chatState.hour = hSel.value;
      setChatValidation('');
    });
    minSel.addEventListener('change', () => {
      _chatState.minute = minSel.value;
      setChatValidation('');
    });
    apSel.addEventListener('change', () => {
      _chatState.ampm = apSel.value;
      setChatValidation('');
    });

    row.appendChild(hSel);
    row.appendChild(minSel);
    row.appendChild(apSel);
    controlArea.appendChild(row);
    return;
  }

  if (_chatStepIndex === 4) {
    questionEl.textContent = copy.q5;
    const grid = document.createElement('div');
    grid.className = 'chat-choice-grid';

    const makeGenderBtn = (val, label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-choice-btn' + (_chatState.gender === val ? ' selected' : '');
      btn.textContent = label;
      btn.addEventListener('click', () => {
        _chatState.gender = val;
        setChatValidation('');
        renderChatStep();
      });
      return btn;
    };

    grid.appendChild(makeGenderBtn('male', copy.genderMale));
    grid.appendChild(makeGenderBtn('female', copy.genderFemale));
    controlArea.appendChild(grid);
    return;
  }

  if (_chatStepIndex === 5) {
    questionEl.textContent = copy.q6;
    const wrap = document.createElement('div');
    wrap.className = 'city-group';

    const cInput = document.createElement('input');
    cInput.type = 'text';
    cInput.className = 'city-input';
    cInput.autocomplete = 'off';
    cInput.placeholder = copy.cityPlaceholder;
    cInput.value = _chatState.city || '';

    const cDropdown = document.createElement('div');
    cDropdown.className = 'city-dropdown';
    cDropdown.style.display = 'none';

    function renderChatCityDropdown(filterText) {
      cDropdown.innerHTML = '';
      if (!window.CITIES_DATA) return;
      const search = (filterText || '').toLowerCase();
      const matches = CITIES_DATA.filter(c => {
        const enName = (c.name_en || '').toLowerCase();
        const zhName = c.name_zh || '';
        const enCountry = (c.country_en || '').toLowerCase();
        if (currentLang === 'en') return enName.includes(search) || enCountry.includes(search);
        return zhName.includes(filterText) || (c.country_zh || '').includes(filterText);
      });
      if (matches.length === 0) {
        cDropdown.style.display = 'none';
        return;
      }
      matches.forEach(city => {
        const div = document.createElement('div');
        div.style.padding = '12px';
        div.style.cursor = 'pointer';
        div.style.borderBottom = '1px solid #ddd';
        div.style.color = '#450a0a';
        div.textContent = currentLang === 'en' ? city.name_en : city.name_zh;
        div.addEventListener('mouseover', () => { div.style.backgroundColor = '#e8c07a'; });
        div.addEventListener('mouseout', () => { div.style.backgroundColor = 'transparent'; });
        div.addEventListener('click', () => {
          const chosen = currentLang === 'en' ? city.name_en : city.name_zh;
          cInput.value = chosen;
          _chatState.city = chosen;
          cDropdown.style.display = 'none';
          setChatValidation('');
        });
        cDropdown.appendChild(div);
      });
      cDropdown.style.display = 'block';
    }

    cInput.addEventListener('input', (e) => {
      _chatState.city = e.target.value;
      setChatValidation('');
      renderChatCityDropdown(e.target.value);
    });
    cInput.addEventListener('focus', (e) => {
      renderChatCityDropdown(e.target.value);
    });

    wrap.appendChild(cInput);
    wrap.appendChild(cDropdown);
    controlArea.appendChild(wrap);
  }
}

function startConversationalJourney(lang) {
  setLanguage(lang);
  _chatState = createDefaultChatState();
  syncChatStateFromForm(false, false);
  _chatStepIndex = 0;
  renderChatStep();
  goToScreen('screen-chat');
}

function validateCurrentChatStep() {
  const copy = getChatCopy(currentLang);
  if (_chatStepIndex === 0) {
    return _chatState.calendar === 'gregorian' || _chatState.calendar === 'lunar' ? '' : copy.errDate;
  }
  if (_chatStepIndex === 1) {
    if (!_chatState.year || !_chatState.month || !_chatState.day) {
      return copy.errDate;
    }
    const y = parseInt(_chatState.year, 10);
    const m = parseInt(_chatState.month, 10);
    const d = parseInt(_chatState.day, 10);
    const maxD = getMaxDaysForCalendar(_chatState.calendar, y, m);
    if (Number.isNaN(y) || Number.isNaN(m) || Number.isNaN(d) || m < 1 || m > 12 || d < 1 || d > maxD) {
      return copy.errDate;
    }
    return '';
  }
  if (_chatStepIndex === 2) {
    return typeof _chatState.knowsBirthTime === 'boolean' ? '' : copy.errKnowsTime;
  }
  if (_chatStepIndex === 3) {
    const h = parseInt(_chatState.hour, 10);
    const min = parseInt(_chatState.minute, 10);
    const ap = _chatState.ampm;
    if (Number.isNaN(h) || h < 1 || h > 12 || Number.isNaN(min) || min < 0 || min > 59 || (ap !== 'AM' && ap !== 'PM')) {
      return copy.errTime;
    }
    return '';
  }
  if (_chatStepIndex === 4) {
    return _chatState.gender === 'male' || _chatState.gender === 'female' ? '' : copy.errGender;
  }
  if (_chatStepIndex === 5) {
    const exact = findExactCityEntry(_chatState.city);
    if (!exact) return copy.errCity;
    return '';
  }
  return '';
}

function handleChatNext() {
  const err = validateCurrentChatStep();
  if (err) {
    setChatValidation(err);
    return;
  }
  setChatValidation('');

  if (_chatStepIndex === 2 && _chatState.knowsBirthTime === false) {
    _chatStepIndex = 4;
    renderChatStep();
    return;
  }

  if (_chatStepIndex < CHAT_TOTAL_STEPS - 1) {
    _chatStepIndex += 1;
    renderChatStep();
    return;
  }

  applyChatStateToForm();
  goToScreen('screen-input');
}

function handleChatBack() {
  setChatValidation('');
  if (_chatStepIndex === 0) {
    goToScreen('screen-welcome');
    return;
  }
  if (_chatStepIndex === 4 && _chatState.knowsBirthTime === false) {
    _chatStepIndex = 2;
    renderChatStep();
    return;
  }
  _chatStepIndex -= 1;
  renderChatStep();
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
  try { sessionStorage.setItem('cny2027_form', JSON.stringify(data)); } catch (e) {}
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
    syncChatStateFromForm(true, true);
    return true;
  } catch (e) {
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
  try { sessionStorage.removeItem('cny2027_form'); } catch (e) {}
  try { localStorage.removeItem('cny2027_form'); } catch (e) {}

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

  _chatStepIndex = 0;
  _chatState = createDefaultChatState();

  goToScreen('screen-welcome');
}

function syncLanguageToggleButtons(lang) {
  const isEn = lang === 'en';
  const pairs = [
    ['btn-lang-en', 'btn-lang-zh'],
    ['btn-result-lang-en', 'btn-result-lang-zh']
  ];
  pairs.forEach(([enId, zhId]) => {
    const btnEn = document.getElementById(enId);
    const btnZh = document.getElementById(zhId);
    if (btnEn) {
      btnEn.classList.toggle('active', isEn);
      btnEn.setAttribute('aria-pressed', String(isEn));
      btnEn.textContent = 'English';
    }
    if (btnZh) {
      btnZh.classList.toggle('active', !isEn);
      btnZh.setAttribute('aria-pressed', String(!isEn));
      btnZh.textContent = '简体中文';
    }
  });
}

function setLanguage(lang, options = {}) {
  const { repopulateDates = true } = options;
  currentLang = lang;
  const text = UI_TEXT[lang];
  const copy = getChatCopy(lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = lang === 'en' ? '2027 Fire Goat Fortune Pavilion' : text.welcome_title;

  syncLanguageToggleButtons(lang);

  const ids = {
    'welcome-title': text.welcome_title,
    'welcome-subtitle': text.welcome_subtitle,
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
      ? 'Chinese metaphysical interpretations are based on traditional cultural systems and are intended for entertainment and personal reflection. They should not be treated as guaranteed predictions or professional medical, financial, or legal advice.'
      : '中华传统命理与生肖解析源于传统文化体系，仅供娱乐与个人参考启发，不构成任何确定性预言，亦不可替代专业医疗、财务或法律建议。',
    'result-attribution': lang === 'en'
      ? 'Developed by Sheng Hong Active Ageing Centre'
      : '由城隍活跃乐龄护理中心开发'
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

  ['career', 'wealth', 'health', 'relationship', 'growth'].forEach(area => {
    document.getElementById(`label-${area}-outlook`).textContent = lang === 'en' ? 'Outlook' : '概述';
    document.getElementById(`label-${area}-opp`).textContent = text.label_opportunities;
    document.getElementById(`label-${area}-caution`).textContent = text.label_cautions;
    document.getElementById(`label-${area}-guidance`).textContent = text.label_guidance;
  });

  const offlineText = document.getElementById('offline-text');
  if (offlineText) offlineText.textContent = copy.offlineReady;

  const tip = document.getElementById('solar-time-tip');
  const tooltip = document.getElementById('solar-time-tooltip');
  if (tip && tooltip) {
    tip.title = text.solar_time_tooltip;
    tooltip.textContent = text.solar_time_tooltip;
    tip.onclick = () => {
      tooltip.style.display = tooltip.style.display === 'none' ? 'block' : 'none';
    };
  }

  const installBtn = document.getElementById('btn-install-pwa');
  if (installBtn) installBtn.textContent = text.btn_install_pwa;

  const cityInput = document.getElementById('input-city');
  if (cityInput) {
    cityInput.placeholder = copy.cityPlaceholder;
    if (window.CITIES_DATA) {
      const currentText = cityInput.value;
      const matchedCity = CITIES_DATA.find(c => currentText.includes(c.name_en) || currentText.includes(c.name_zh));
      if (matchedCity) cityInput.value = lang === 'en' ? matchedCity.name_en : matchedCity.name_zh;
    }
  }

  if (repopulateDates) {
    populateDates();
  }

  const chatScreen = document.getElementById('screen-chat');
  if (chatScreen && chatScreen.classList.contains('active')) {
    renderChatStep();
  }
}

function isElementVisibleForScroll(el) {
  if (!el) return false;
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') return false;
  const rect = el.getBoundingClientRect();
  return rect.height > 0;
}

function getResultSectionCandidates(resultScreen) {
  if (!resultScreen) return [];
  const results = [];
  for (const anchorId of RESULT_SECTION_ANCHORS) {
    const el = resultScreen.querySelector(`#${anchorId}`) || document.getElementById(anchorId);
    if (el && resultScreen.contains(el) && isElementVisibleForScroll(el)) {
      results.push(el);
    }
  }
  return results;
}

function getSectionKey(el) {
  if (!el || !el.id) return null;
  return RESULT_SECTION_ANCHORS.includes(el.id) ? el.id : null;
}

function getParentSectionKey(anchorId) {
  if (LIFE_AREA_ANCHOR_IDS.has(anchorId)) return 'result-section-life-areas';
  if (anchorId === 'result-section-actions') return 'result-section-disclaimer';
  if (anchorId === 'result-section-disclaimer') return 'result-section-blessing';
  return null;
}

function getResultTopBarOffset(resultScreen) {
  if (!resultScreen) return 8;
  const topBar = resultScreen.querySelector('.result-top-bar');
  if (!topBar) return 8;
  const rect = topBar.getBoundingClientRect();
  if (rect.height <= 0) return 8;
  return Math.ceil(rect.bottom + 8);
}

function captureActiveResultSection() {
  const resultScreen = document.getElementById('screen-result');
  if (!resultScreen || !resultScreen.classList.contains('active')) return null;

  const candidates = getResultSectionCandidates(resultScreen);
  if (candidates.length === 0) {
    return { key: null, parentKey: null, offsetIntoSection: 0, sectionHeight: 0, atTop: true };
  }

  const anchorBottom = getResultTopBarOffset(resultScreen);
  const referenceLine = anchorBottom + 24;

  const entries = candidates.map(el => ({
    el,
    key: getSectionKey(el),
    rect: el.getBoundingClientRect(),
    isLifeArea: LIFE_AREA_ANCHOR_IDS.has(el.id)
  })).filter(entry => entry.key !== null);

  if (entries.length === 0) {
    return { key: null, parentKey: null, offsetIntoSection: 0, sectionHeight: 0, atTop: true };
  }

  // 1. Prefer visible sections intersecting the reading reference line (leaf life areas beat parent container).
  const intersecting = entries.filter(
    e => e.rect.top <= referenceLine && e.rect.bottom > referenceLine
  );

  let chosenEntry = null;
  if (intersecting.length > 0) {
    const leafIntersecting = intersecting.filter(e => e.key !== 'result-section-life-areas');
    const pool = leafIntersecting.length > 0 ? leafIntersecting : intersecting;
    pool.sort((a, b) => a.rect.height - b.rect.height);
    chosenEntry = pool[0];
  } else {
    // 2. Between sections: select the section whose vertical span/midpoint best matches the reading position.
    const visibleEntries = entries.filter(e => e.rect.bottom > anchorBottom);
    const pool = visibleEntries.length > 0 ? visibleEntries : entries;
    let bestScore = Infinity;
    for (const entry of pool) {
      const midpoint = (entry.rect.top + entry.rect.bottom) / 2;
      const distToRef = entry.rect.top > referenceLine
        ? entry.rect.top - referenceLine
        : Math.abs(midpoint - referenceLine) * 0.75;
      const leafBonus = entry.key === 'result-section-life-areas' ? 200 : 0;
      const score = distToRef + leafBonus;
      if (score < bestScore) {
        bestScore = score;
        chosenEntry = entry;
      }
    }
  }

  if (!chosenEntry) {
    return { key: null, parentKey: null, offsetIntoSection: 0, sectionHeight: 0, atTop: true };
  }

  const offsetIntoSection = Math.max(0, anchorBottom - chosenEntry.rect.top);
  return {
    key: chosenEntry.key,
    parentKey: getParentSectionKey(chosenEntry.key),
    offsetIntoSection,
    sectionHeight: Math.max(0, chosenEntry.rect.height),
    atTop: false
  };
}

function scrollToResultTop(resultScreen) {
  const fallbackTarget =
    (resultScreen && (
      resultScreen.querySelector('#result-section-overview') ||
      resultScreen.querySelector('.fortune-card-body') ||
      resultScreen.querySelector('#result-title')
    )) ||
    resultScreen;
  if (!fallbackTarget) {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    return;
  }
  const offset = getResultTopBarOffset(resultScreen);
  const rect = fallbackTarget.getBoundingClientRect();
  const targetTop = Math.max(0, rect.top + (window.scrollY || window.pageYOffset || 0) - offset);
  window.scrollTo({ top: targetTop, left: 0, behavior: 'auto' });
}

function resolveAnchorElement(resultScreen, key) {
  if (!key || !RESULT_SECTION_ANCHORS.includes(key)) return null;
  const el = resultScreen.querySelector(`#${key}`) || document.getElementById(key);
  if (!el || !resultScreen.contains(el) || !isElementVisibleForScroll(el)) return null;
  return el;
}

function restoreResultSectionScroll(snapshot) {
  const resultScreen = document.getElementById('screen-result');
  if (!resultScreen || !resultScreen.classList.contains('active')) return;

  if (!snapshot || snapshot.atTop || !snapshot.key) {
    scrollToResultTop(resultScreen);
    return;
  }

  let target = resolveAnchorElement(resultScreen, snapshot.key);
  let usedFallbackSection = false;

  if (!target && snapshot.parentKey) {
    target = resolveAnchorElement(resultScreen, snapshot.parentKey);
    usedFallbackSection = !!target;
  }

  if (!target) {
    scrollToResultTop(resultScreen);
    return;
  }

  const offset = getResultTopBarOffset(resultScreen);
  const rect = target.getBoundingClientRect();
  const currentScrollY = window.scrollY || window.pageYOffset || 0;

  let clampedOffset = 0;
  if (!usedFallbackSection && snapshot.offsetIntoSection > 0) {
    const maxOffset = Math.max(0, rect.height - 24);
    clampedOffset = Math.min(snapshot.offsetIntoSection, maxOffset);
  }

  const targetTop = Math.max(0, rect.top + currentScrollY - offset - clampedOffset);
  window.scrollTo({ top: targetTop, left: 0, behavior: 'auto' });
}

function switchResultLanguage(lang) {
  if (lang !== 'en' && lang !== 'zh') return;
  const sectionSnapshot = captureActiveResultSection();

  setLanguage(lang, { repopulateDates: false });
  saveSession();

  if (typeof renderFortuneForLanguage === 'function') {
    renderFortuneForLanguage(lang);
  }

  syncLanguageToggleButtons(lang);

  requestAnimationFrame(() => {
    restoreResultSectionScroll(sectionSnapshot);
  });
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
    alert(getChatCopy(currentLang).installPwa);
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

  const btnLangEn = document.getElementById('btn-lang-en');
  if (btnLangEn) btnLangEn.addEventListener('click', () => startConversationalJourney('en'));

  const btnLangZh = document.getElementById('btn-lang-zh');
  if (btnLangZh) btnLangZh.addEventListener('click', () => startConversationalJourney('zh'));

  const btnResultLangEn = document.getElementById('btn-result-lang-en');
  if (btnResultLangEn) btnResultLangEn.addEventListener('click', () => switchResultLanguage('en'));

  const btnResultLangZh = document.getElementById('btn-result-lang-zh');
  if (btnResultLangZh) btnResultLangZh.addEventListener('click', () => switchResultLanguage('zh'));

  const btnChatBack = document.getElementById('btn-chat-back');
  if (btnChatBack) btnChatBack.addEventListener('click', handleChatBack);

  const btnChatNext = document.getElementById('btn-chat-next');
  if (btnChatNext) btnChatNext.addEventListener('click', handleChatNext);

  const btnChatRestart = document.getElementById('btn-chat-restart');
  if (btnChatRestart) btnChatRestart.addEventListener('click', restartApp);

  const btnInstallPwa = document.getElementById('btn-install-pwa');
  if (btnInstallPwa) btnInstallPwa.addEventListener('click', installPWA);

  const btnReveal = document.getElementById('btn-reveal');
  if (btnReveal) btnReveal.addEventListener('click', generateFortune);

  const btnBack = document.getElementById('btn-back');
  if (btnBack) btnBack.addEventListener('click', () => {
    _chatStepIndex = CHAT_TOTAL_STEPS - 1;
    renderChatStep();
    goToScreen('screen-chat');
  });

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
