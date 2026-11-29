// data/cities.js
// PDD Section 16: CITIES_DATA
const CITIES_DATA = [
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
  }
];

// Expose for our test harness
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CITIES_DATA };
}
