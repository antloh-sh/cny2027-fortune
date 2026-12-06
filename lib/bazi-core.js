// lib/bazi-core.js
// v12 + Stage A1.1 getLuckPillars() refactor (library-backed Yun/DaYun, independent 2027 window).

(function (global) {
  'use strict';

  const STEMS = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
  const BRANCHES = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
  const STEM_ELEMENT = { '甲':'wood','乙':'wood','丙':'fire','丁':'fire','戊':'earth','己':'earth','庚':'metal','辛':'metal','壬':'water','癸':'water' };
  // STEM_YINYANG is internal only — used by getTenGod.
  const STEM_YINYANG = { '甲':'yang','乙':'yin','丙':'yang','丁':'yin','戊':'yang','己':'yin','庚':'yang','辛':'yin','壬':'yang','癸':'yin' };
  const BRANCH_ELEMENT = { '子':'water','丑':'earth','寅':'wood','卯':'wood','辰':'earth','巳':'fire','午':'fire','未':'earth','申':'metal','酉':'metal','戌':'earth','亥':'water' };
  const HIDDEN_STEMS = { '子':['癸'],'丑':['己','癸','辛'],'寅':['甲','丙','戊'],'卯':['乙'],'辰':['戊','乙','癸'],'巳':['丙','庚','戊'],'午':['丁','己'],'未':['己','丁','乙'],'申':['庚','壬','戊'],'酉':['辛'],'戌':['戊','辛','丁'],'亥':['壬','甲'] };
  const CLASH = { '子':'午','午':'子','丑':'未','未':'丑','寅':'申','申':'寅','卯':'酉','酉':'卯','辰':'戌','戌':'辰','巳':'亥','亥':'巳' };
  const PRODUCES = { 'wood':'fire','fire':'earth','earth':'metal','metal':'water','water':'wood' };
  const CONTROLS = { 'wood':'earth','fire':'metal','earth':'water','metal':'wood','water':'fire' };
  const PRODUCED_BY = { 'fire':'wood','earth':'fire','metal':'earth','water':'metal','wood':'water' };
  const CONTROLLED_BY = { 'earth':'wood','metal':'fire','water':'earth','wood':'metal','fire':'water' };
  const ANIMALS_BY_BRANCH = { '子':'Rat','丑':'Ox','寅':'Tiger','卯':'Rabbit','辰':'Dragon','巳':'Snake','午':'Horse','未':'Goat','申':'Monkey','酉':'Rooster','戌':'Dog','亥':'Pig' };
  const JIE_NAMES = new Set(['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒']);

  function getTenGod(dm, target) {
    const dmEl = STEM_ELEMENT[dm], dmP = STEM_YINYANG[dm];
    const tEl = STEM_ELEMENT[target], tP = STEM_YINYANG[target];
    const same = dmP === tP;
    if (tEl === dmEl) return same ? 'friend' : 'robwealth';
    if (PRODUCES[dmEl] === tEl) return same ? 'eatinggod' : 'hurtingofficer';
    if (CONTROLS[dmEl] === tEl) return same ? 'indirectwealth' : 'directwealth';
    if (CONTROLLED_BY[dmEl] === tEl) return same ? 'sevenkillings' : 'directofficer';
    if (PRODUCED_BY[dmEl] === tEl) return same ? 'indirectresource' : 'directresource';
    return null;
  }
  const TEN_GOD_NAMES = {
    friend:{en:'Friend',zh:'比肩'}, robwealth:{en:'Rob Wealth',zh:'劫财'},
    eatinggod:{en:'Eating God',zh:'食神'}, hurtingofficer:{en:'Hurting Officer',zh:'伤官'},
    directwealth:{en:'Direct Wealth',zh:'正财'}, indirectwealth:{en:'Indirect Wealth',zh:'偏财'},
    directofficer:{en:'Direct Officer',zh:'正官'}, sevenkillings:{en:'Seven Killings',zh:'七杀'},
    directresource:{en:'Direct Resource',zh:'正印'}, indirectresource:{en:'Indirect Resource',zh:'偏印'}
  };
  function getTenGodName(dm, target, lang) {
    const key = getTenGod(dm, target);
    return key ? TEN_GOD_NAMES[key][lang === 'zh' ? 'zh' : 'en'] : '';
  }
  function getZodiacYearBranch(solar) {
    const animal = solar.getLunar().getYearShengXiao();
    const map = { '鼠':'子','牛':'丑','虎':'寅','兔':'卯','龙':'辰','蛇':'巳','马':'午','羊':'未','猴':'申','鸡':'酉','狗':'戌','猪':'亥' };
    return { animal, branch: map[animal], branchEn: ANIMALS_BY_BRANCH[map[animal]] };
  }

  const StrengthScorer = (() => {
    function isSupport(dmEl, el) { return el === dmEl || PRODUCES[el] === dmEl; }
    function score(pillars, dmStem) {
      const dmEl = STEM_ELEMENT[dmStem];
      const hasHour = !!pillars.hour;
      const max = hasHour ? 100 : 81;
      let earned = 0;
      const mb = pillars.month[1];
      const monthEl = STEM_ELEMENT[HIDDEN_STEMS[mb][0]];
      let ms = isSupport(dmEl, monthEl) ? 40 : (PRODUCES[dmEl] === monthEl ? 12 : 0);
      if (CLASH[mb] === pillars.day[1] || CLASH[mb] === pillars.year[1]) ms = Math.max(0, ms - 12);
      earned += ms;
      const nonM = [pillars.day[1], pillars.year[1]];
      if (hasHour) nonM.push(pillars.hour[1]);
      for (const br of nonM) {
        let bs = 0;
        (HIDDEN_STEMS[br] || []).forEach((stem, i) => { if (isSupport(dmEl, STEM_ELEMENT[stem])) bs += [8,3,1][i] || 0; });
        earned += bs;
      }
      const stems = [{p:'month',s:pillars.month[0],v:10},{p:'year',s:pillars.year[0],v:7}];
      if (hasHour) stems.push({p:'hour',s:pillars.hour[0],v:7});
      for (const x of stems) if (isSupport(dmEl, STEM_ELEMENT[x.s])) earned += x.v;
      return { earned, max, norm: (earned/max)*100 };
    }
    function classify(norm, hasHour) {
      if (hasHour) {
        if (norm >= 55) return 'strong';
        if (norm >= 40) return 'balanced';
        return 'weak';
      }
      if (norm >= 61.2) return 'strong';
      if (norm <= 33.8) return 'weak';
      return 'uncertain';
    }
    return { score, classify };
  })();

  function _emptyLuckResult(status, message, direction) {
    return {
      status,
      message,
      direction: direction || null,
      startingAgeYears: null,
      pillars: [],
      currentIn2027: null,
      transition2027: null
    };
  }

  function _freshStartSolar(yun, lib) {
    const SolarCtor = (lib && lib.Solar) || global.Solar;
    const rawStart = yun.getStartSolar();
    if (!rawStart) return null;
    if (SolarCtor && typeof SolarCtor.fromYmdHms === 'function') {
      return SolarCtor.fromYmdHms(
        rawStart.getYear(),
        rawStart.getMonth(),
        rawStart.getDay(),
        typeof rawStart.getHour === 'function' ? rawStart.getHour() : 0,
        typeof rawStart.getMinute === 'function' ? rawStart.getMinute() : 0,
        typeof rawStart.getSecond === 'function' ? rawStart.getSecond() : 0
      );
    }
    return rawStart;
  }

  function getLuckPillars(birthSolar, gender, lib, isUnknown, sect) {
    if (isUnknown) {
      return _emptyLuckResult('unknown_time', 'Birth time unknown.', null);
    }

    if (
      birthSolar === undefined ||
      birthSolar === null ||
      gender === undefined ||
      gender === null ||
      gender === '' ||
      gender === 'skip'
    ) {
      return _emptyLuckResult('suppressed', 'Omitted.', null);
    }

    if (gender !== 'male' && gender !== 'female') {
      return _emptyLuckResult(
        'error',
        `Invalid gender: ${String(gender)}. Expected 'male', 'female', or 'skip'.`,
        null
      );
    }

    const effectiveSect = (sect === undefined || sect === null) ? 1 : sect;
    if (effectiveSect !== 1 && effectiveSect !== 2) {
      return _emptyLuckResult(
        'error',
        `Invalid sect: ${String(sect)}. Expected 1 or 2.`,
        null
      );
    }

    if (typeof birthSolar !== 'object' || typeof birthSolar.getLunar !== 'function') {
      return _emptyLuckResult('error', 'Invalid birthSolar instance.', null);
    }

    const lunar = birthSolar.getLunar();
    if (!lunar || typeof lunar.getEightChar !== 'function') {
      return _emptyLuckResult('error', 'Unable to derive Lunar/EightChar from birthSolar.', null);
    }

    const ec = lunar.getEightChar();
    if (typeof ec.setSect === 'function') {
      ec.setSect(effectiveSect);
    }
    if (typeof ec.getYun !== 'function') {
      return _emptyLuckResult('error', 'EightChar.getYun is unavailable.', null);
    }

    const genderFlag = gender === 'male' ? 1 : 0;
    const yun = ec.getYun(genderFlag, effectiveSect);
    const dir = yun.isForward() ? 'forward' : 'reverse';

    const sy = typeof yun.getStartYear === 'function' ? yun.getStartYear() : 0;
    const sm = typeof yun.getStartMonth === 'function' ? yun.getStartMonth() : 0;
    const sd = typeof yun.getStartDay === 'function' ? yun.getStartDay() : 0;
    const sh = typeof yun.getStartHour === 'function' ? yun.getStartHour() : 0;

    const startingAgeYears =
      effectiveSect === 2
        ? sy + sm / 12 + sd / 360 + sh / 8640
        : sy + sm / 12 + sd / 360;

    const rawDaYun = typeof yun.getDaYun === 'function' ? yun.getDaYun(13) : [];
    const actualDaYun = (Array.isArray(rawDaYun) ? rawDaYun : [])
      .filter((dy) => dy && typeof dy.getIndex === 'function' && dy.getIndex() >= 1 && dy.getGanZhi() !== '')
      .slice(0, 12);

    const seq = actualDaYun.map((dy, idx) => {
      const gz = dy.getGanZhi() || '';
      const freshBase = _freshStartSolar(yun, lib);
      const trSolar = freshBase ? freshBase.nextYear(10 * idx) : null;
      const startMs = trSolar
        ? Date.UTC(
            trSolar.getYear(),
            trSolar.getMonth() - 1,
            trSolar.getDay(),
            typeof trSolar.getHour === 'function' ? trSolar.getHour() : 0,
            typeof trSolar.getMinute === 'function' ? trSolar.getMinute() : 0,
            typeof trSolar.getSecond === 'function' ? trSolar.getSecond() : 0
          )
        : null;

      return {
        stem: gz[0] || '',
        branch: gz[1] || '',
        startAge: startingAgeYears + idx * 10,
        startMs
      };
    });

    const y0 = Date.UTC(2027, 0, 1);
    const y1 = Date.UTC(2028, 0, 1);

    // 1. Active pillar at 2027-01-01 00:00:00 UTC
    let cur = null;
    for (let i = 0; i < seq.length; i++) {
      const p = seq[i];
      if (typeof p.startMs !== 'number' || Number.isNaN(p.startMs)) continue;
      const nextMs = (i + 1 < seq.length && typeof seq[i + 1].startMs === 'number') ? seq[i + 1].startMs : null;
      if (p.startMs <= y0 && (nextMs === null || nextMs > y0)) {
        cur = { stem: p.stem, branch: p.branch, index: i };
        break;
      }
    }

    // 2. Transition between two actual DaYun pillars during [2027-01-01, 2028-01-01)
    let tr = null;
    for (let i = 1; i < seq.length; i++) {
      const p = seq[i];
      if (typeof p.startMs !== 'number' || Number.isNaN(p.startMs)) continue;
      if (p.startMs >= y0 && p.startMs < y1) {
        const d = new Date(p.startMs);
        tr = {
          from: { stem: seq[i - 1].stem, branch: seq[i - 1].branch },
          to: { stem: p.stem, branch: p.branch },
          month: d.getUTCMonth() + 1,
          year: d.getUTCFullYear()
        };
        break;
      }
    }

    return {
      status: 'ok',
      direction: dir,
      startingAgeYears,
      pillars: seq,
      currentIn2027: cur,
      transition2027: tr,
      message: null
    };
  }

  function resolveHistoricalOffset(ianaTz, utcDate) {
    const o = global.HISTORICAL_OVERRIDES?.[ianaTz];
    if (o) for (const r of o) if (r.until === null || utcDate < new Date(r.until)) return r.offsetMinutes;
    return null;
  }

  function getEquationOfTime(date) {
    const y = date.getUTCFullYear();
    const startUtc = Date.UTC(y, 0, 1);
    const dateUtc = Date.UTC(y, date.getUTCMonth(), date.getUTCDate());
    const doy = Math.floor((dateUtc - startUtc) / 86400000) + 1;
    const B = (360 / 365) * (doy - 81) * (Math.PI / 180);
    return 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  }

  function getSolarTimeOffset(longitude, city, date, historicalOffset) {
    if (typeof longitude !== 'number' || isNaN(longitude)) throw new Error('Invalid longitude');
    if (!city || typeof city.baseline_utc_offset !== 'number') throw new Error('Invalid city');
    const utcHours = (typeof historicalOffset === 'number') ? historicalOffset / 60 : city.baseline_utc_offset;
    const stdMeridian = utcHours * 15;
    const lonCorr = 4 * (longitude - stdMeridian);
    const eot = getEquationOfTime(date);
    return { longitudeCorrection: lonCorr, eot, total: lonCorr + eot };
  }

  function applyTST(solar, city, date, historicalOffset) {
    if (!city || typeof city.longitude !== 'number') return solar;
    const off = getSolarTimeOffset(city.longitude, city, date, historicalOffset);
    const totSec = solar.getHour()*3600 + solar.getMinute()*60 + solar.getSecond() + off.total*60;
    const dayShift = Math.floor(totSec / 86400);
    let rem = totSec - dayShift * 86400;
    if (rem < 0) rem += 86400;
    const h = Math.floor(rem/3600), m = Math.floor((rem%3600)/60), s = Math.floor(rem%60);
    let adj = solar;
    if (dayShift !== 0) adj = solar.next(dayShift);
    return global.Solar.fromYmdHms(adj.getYear(), adj.getMonth(), adj.getDay(), h, m, s);
  }

  function calculateEightChar(solar, sect, city, useTST, historicalOffset) {
    let effectiveSolar = solar;
    if (useTST && city) {
      const date = new Date(Date.UTC(solar.getYear(), solar.getMonth()-1, solar.getDay()));
      effectiveSolar = applyTST(solar, city, date, historicalOffset);
    }
    const lunar = effectiveSolar.getLunar();
    const ec = lunar.getEightChar();
    if (typeof ec.setSect === 'function') ec.setSect(sect || 1);
    return { ec, lunar, effectiveSolar };
  }

  function _getJieBoundariesBetween(startUtcMs, endUtcMs) {
    const startYear = new Date(startUtcMs).getUTCFullYear();
    const endYear = new Date(endUtcMs).getUTCFullYear();
    const jieMs = [];
    const seen = new Set();
    for (let y = startYear - 1; y <= endYear + 1; y++) {
      const solar = global.Solar.fromYmd(y, 6, 15);
      const table = solar.getLunar().getJieQiTable();
      for (const [name, s] of Object.entries(table)) {
        if (!JIE_NAMES.has(name)) continue;
        const ms = Date.UTC(s.getYear(), s.getMonth()-1, s.getDay(), s.getHour(), s.getMinute(), s.getSecond());
        if (ms < startUtcMs || ms > endUtcMs) continue;
        const key = `${name}-${ms}`;
        if (seen.has(key)) continue;
        seen.add(key);
        jieMs.push({ name, ms });
      }
    }
    return jieMs;
  }

  function formatSec(sec) {
    const h = Math.floor(sec/3600), m = Math.floor((sec%3600)/60), s = Math.floor(sec%60);
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }

  function getUnknownTimeCharts(year, month, day, sect, city, useTST, historicalOffset) {
    let tstOffsetSec = 0;
    if (useTST && city) {
      const date = new Date(Date.UTC(year, month-1, day, 12, 0, 0));
      const off = getSolarTimeOffset(city.longitude, city, date, historicalOffset);
      tstOffsetSec = off.total * 60;
    }

    const localStartMs = Date.UTC(year, month-1, day, 0, 0, 0);
    const localEndMs = localStartMs + 86400 * 1000;
    const tstStartMs = localStartMs + tstOffsetSec * 1000;
    const tstEndMs = localEndMs + tstOffsetSec * 1000;

    const rawBoundaries = [];

    const firstTstDayStartMs = Date.UTC(new Date(tstStartMs).getUTCFullYear(), new Date(tstStartMs).getUTCMonth(), new Date(tstStartMs).getUTCDate(), 0, 0, 0);
    for (let d = firstTstDayStartMs; d <= tstEndMs + 86400000; d += 86400000) {
      for (const addHours of [0, 23]) {
        const tstBoundaryMs = d + addHours * 3600 * 1000;
        const localSec = (tstBoundaryMs - tstOffsetSec * 1000 - localStartMs) / 1000;
        if (localSec >= 0 && localSec <= 86400) {
          rawBoundaries.push({ localSec, source: addHours === 0 ? 'tst_midnight' : 'tst_23:00' });
        }
      }
    }

    for (const j of _getJieBoundariesBetween(tstStartMs, tstEndMs)) {
      const localSec = (j.ms - tstOffsetSec * 1000 - localStartMs) / 1000;
      if (localSec >= 0 && localSec <= 86400) {
        rawBoundaries.push({ localSec, source: `jie:${j.name}` });
      }
    }

    rawBoundaries.push({ localSec: 0, source: 'local_00:00' });
    rawBoundaries.push({ localSec: 86400, source: 'local_24:00' });

    rawBoundaries.sort((a, b) => a.localSec - b.localSec);
    const uniq = [];
    for (const b of rawBoundaries) {
      if (uniq.length && Math.abs(b.localSec - uniq[uniq.length-1].localSec) < 1) continue;
      uniq.push(b);
    }

    const chartMap = new Map();
    for (let i = 0; i < uniq.length - 1; i++) {
      const startSec = uniq[i].localSec;
      const endSec = uniq[i+1].localSec;
      if (endSec - startSec < 1) continue;

      const midSec = Math.floor((startSec + endSec) / 2);
      const tstSampleMs = localStartMs + midSec * 1000 + tstOffsetSec * 1000;
      const tstDate = new Date(tstSampleMs);
      const sampleSolar = global.Solar.fromYmdHms(tstDate.getUTCFullYear(), tstDate.getUTCMonth()+1, tstDate.getUTCDate(), tstDate.getUTCHours(), tstDate.getUTCMinutes(), tstDate.getUTCSeconds());
      const lunar = sampleSolar.getLunar();
      const ec = lunar.getEightChar();
      if (typeof ec.setSect === 'function') ec.setSect(sect || 1);

      const key = `${ec.getYear()}|${ec.getMonth()}|${ec.getDay()}`;
      if (!chartMap.has(key)) {
        chartMap.set(key, {
          year: ec.getYear(),
          month: ec.getMonth(),
          day: ec.getDay(),
          dayMaster: ec.getDay()[0],
          hour: null,
          hourUnavailable: true,
          sampleTime: formatSec(midSec),
          intervals: [],
          _meta: {
            tstOffsetSec,
            localStartMs,
            tstStartMs,
            tstEndMs,
            sect: sect || 1
          }
        });
      }
      chartMap.get(key).intervals.push({
        startSec, endSec,
        startLabel: formatSec(startSec),
        endLabel: formatSec(endSec),
        sourceStart: uniq[i].source,
        sourceEnd: uniq[i+1].source
      });
    }

    return Array.from(chartMap.values());
  }

  global.BaziCore = {
    STEMS, BRANCHES, STEM_ELEMENT, BRANCH_ELEMENT, HIDDEN_STEMS,
    CLASH, PRODUCES, CONTROLS, TEN_GOD_NAMES, ANIMALS_BY_BRANCH,
    getTenGod, getTenGodName, getZodiacYearBranch,
    StrengthScorer, getLuckPillars, resolveHistoricalOffset,
    getEquationOfTime, getSolarTimeOffset, applyTST,
    calculateEightChar, getUnknownTimeCharts
  };

})(typeof window !== 'undefined' ? window : globalThis);