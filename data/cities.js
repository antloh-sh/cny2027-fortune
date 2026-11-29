// data/cities.js
// PDD Section 16: CITIES_DATA

window.CITIES_DATA = [
  {
    name_en: "Singapore",
    name_zh: "新加坡",
    country_en: "Singapore",
    country_zh: "新加坡",
    iana_tz: "Asia/Singapore",
    baseline_utc_offset: 8.0,
    longitude: 103.82
  },
  {
    name_en: "Kuala Lumpur",
    name_zh: "吉隆坡",
    country_en: "Malaysia",
    country_zh: "马来西亚",
    iana_tz: "Asia/Kuala_Lumpur",
    baseline_utc_offset: 8.0,
    longitude: 101.68
  },
  {
    name_en: "Hong Kong",
    name_zh: "香港",
    country_en: "China",
    country_zh: "中国",
    iana_tz: "Asia/Hong_Kong",
    baseline_utc_offset: 8.0,
    longitude: 114.17
  },
  {
    name_en: "Taipei",
    name_zh: "台北",
    country_en: "Taiwan",
    country_zh: "台湾",
    iana_tz: "Asia/Taipei",
    baseline_utc_offset: 8.0,
    longitude: 121.56
  },
  {
    name_en: "Beijing",
    name_zh: "北京",
    country_en: "China",
    country_zh: "中国",
    iana_tz: "Asia/Shanghai",
    baseline_utc_offset: 8.0,
    longitude: 116.40
  },
  {
    name_en: "London",
    name_zh: "伦敦",
    country_en: "United Kingdom",
    country_zh: "英国",
    iana_tz: "Europe/London",
    baseline_utc_offset: 0.0,
    longitude: -0.12
  }
];

// Expose for test harness (if running in Node environment)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CITIES_DATA: window.CITIES_DATA };
}
