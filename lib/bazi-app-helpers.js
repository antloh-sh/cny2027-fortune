// lib/bazi-app-helpers.js
// Shared production helpers for popular zodiac classification and nuance interval merging.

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

  global.BaziAppTestHooks = Object.freeze({
    getPopularZodiacBranch,
    mergeNuanceSegments
  });
})(typeof window !== 'undefined' ? window : globalThis);