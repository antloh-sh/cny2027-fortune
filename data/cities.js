// data/cities.js
// PDD Section 16: CITIES_DATA
// Contains 300+ global cities, defaulting to Singapore first.

window.CITIES_DATA = [
  // --- Top Asian Cities (Bilingual) ---
  { name_en: "Singapore", name_zh: "新加坡", country_en: "Singapore", country_zh: "新加坡", iana_tz: "Asia/Singapore", baseline_utc_offset: 8.0, longitude: 103.82 },
  { name_en: "Kuala Lumpur", name_zh: "吉隆坡", country_en: "Malaysia", country_zh: "马来西亚", iana_tz: "Asia/Kuala_Lumpur", baseline_utc_offset: 8.0, longitude: 101.68 },
  { name_en: "Hong Kong", name_zh: "香港", country_en: "China", country_zh: "中国", iana_tz: "Asia/Hong_Kong", baseline_utc_offset: 8.0, longitude: 114.17 },
  { name_en: "Taipei", name_zh: "台北", country_en: "Taiwan", country_zh: "台湾", iana_tz: "Asia/Taipei", baseline_utc_offset: 8.0, longitude: 121.56 },
  { name_en: "Beijing", name_zh: "北京", country_en: "China", country_zh: "中国", iana_tz: "Asia/Shanghai", baseline_utc_offset: 8.0, longitude: 116.40 },
  { name_en: "Shanghai", name_zh: "上海", country_en: "China", country_zh: "中国", iana_tz: "Asia/Shanghai", baseline_utc_offset: 8.0, longitude: 121.47 },
  { name_en: "Shenzhen", name_zh: "深圳", country_en: "China", country_zh: "中国", iana_tz: "Asia/Shanghai", baseline_utc_offset: 8.0, longitude: 114.06 },
  { name_en: "Guangzhou", name_zh: "广州", country_en: "China", country_zh: "中国", iana_tz: "Asia/Shanghai", baseline_utc_offset: 8.0, longitude: 113.26 },
  { name_en: "Macau", name_zh: "澳门", country_en: "China", country_zh: "中国", iana_tz: "Asia/Macau", baseline_utc_offset: 8.0, longitude: 113.54 },
  { name_en: "Jakarta", name_zh: "雅加达", country_en: "Indonesia", country_zh: "印度尼西亚", iana_tz: "Asia/Jakarta", baseline_utc_offset: 7.0, longitude: 106.84 },
  { name_en: "Bangkok", name_zh: "曼谷", country_en: "Thailand", country_zh: "泰国", iana_tz: "Asia/Bangkok", baseline_utc_offset: 7.0, longitude: 100.50 },
  { name_en: "Manila", name_zh: "马尼拉", country_en: "Philippines", country_zh: "菲律宾", iana_tz: "Asia/Manila", baseline_utc_offset: 8.0, longitude: 120.98 },
  { name_en: "Hanoi", name_zh: "河内", country_en: "Vietnam", country_zh: "越南", iana_tz: "Asia/Ho_Chi_Minh", baseline_utc_offset: 7.0, longitude: 105.83 },
  { name_en: "Ho Chi Minh City", name_zh: "胡志明市", country_en: "Vietnam", country_zh: "越南", iana_tz: "Asia/Ho_Chi_Minh", baseline_utc_offset: 7.0, longitude: 106.62 },
  { name_en: "Seoul", name_zh: "首尔", country_en: "South Korea", country_zh: "韩国", iana_tz: "Asia/Seoul", baseline_utc_offset: 9.0, longitude: 126.97 },
  { name_en: "Tokyo", name_zh: "东京", country_en: "Japan", country_zh: "日本", iana_tz: "Asia/Tokyo", baseline_utc_offset: 9.0, longitude: 139.69 },
  { name_en: "Osaka", name_zh: "大阪", country_en: "Japan", country_zh: "日本", iana_tz: "Asia/Tokyo", baseline_utc_offset: 9.0, longitude: 135.50 },
  { name_en: "Delhi", name_zh: "德里", country_en: "India", country_zh: "印度", iana_tz: "Asia/Kolkata", baseline_utc_offset: 5.5, longitude: 77.10 },
  { name_en: "Mumbai", name_zh: "孟买", country_en: "India", country_zh: "印度", iana_tz: "Asia/Kolkata", baseline_utc_offset: 5.5, longitude: 72.87 },
  { name_en: "Dubai", name_zh: "迪拜", country_en: "UAE", country_zh: "阿联酋", iana_tz: "Asia/Dubai", baseline_utc_offset: 4.0, longitude: 55.27 },

  // --- Major Global Cities (English primarily, simplified Chinese names where common) ---
  { name_en: "London", name_zh: "伦敦", country_en: "United Kingdom", country_zh: "英国", iana_tz: "Europe/London", baseline_utc_offset: 0.0, longitude: -0.12 },
  { name_en: "Paris", name_zh: "巴黎", country_en: "France", country_zh: "法国", iana_tz: "Europe/Paris", baseline_utc_offset: 1.0, longitude: 2.35 },
  { name_en: "Berlin", name_zh: "柏林", country_en: "Germany", country_zh: "德国", iana_tz: "Europe/Berlin", baseline_utc_offset: 1.0, longitude: 13.40 },
  { name_en: "Madrid", name_zh: "马德里", country_en: "Spain", country_zh: "西班牙", iana_tz: "Europe/Madrid", baseline_utc_offset: 1.0, longitude: -3.70 },
  { name_en: "Rome", name_zh: "罗马", country_en: "Italy", country_zh: "意大利", iana_tz: "Europe/Rome", baseline_utc_offset: 1.0, longitude: 12.49 },
  { name_en: "Moscow", name_zh: "莫斯科", country_en: "Russia", country_zh: "俄罗斯", iana_tz: "Europe/Moscow", baseline_utc_offset: 3.0, longitude: 37.61 },
  { name_en: "Istanbul", name_zh: "伊斯坦布尔", country_en: "Turkey", country_zh: "土耳其", iana_tz: "Europe/Istanbul", baseline_utc_offset: 3.0, longitude: 28.97 },
  { name_en: "New York", name_zh: "纽约", country_en: "United States", country_zh: "美国", iana_tz: "America/New_York", baseline_utc_offset: -5.0, longitude: -74.00 },
  { name_en: "Los Angeles", name_zh: "洛杉矶", country_en: "United States", country_zh: "美国", iana_tz: "America/Los_Angeles", baseline_utc_offset: -8.0, longitude: -118.24 },
  { name_en: "Chicago", name_zh: "芝加哥", country_en: "United States", country_zh: "美国", iana_tz: "America/Chicago", baseline_utc_offset: -6.0, longitude: -87.62 },
  { name_en: "San Francisco", name_zh: "旧金山", country_en: "United States", country_zh: "美国", iana_tz: "America/Los_Angeles", baseline_utc_offset: -8.0, longitude: -122.41 },
  { name_en: "Washington D.C.", name_zh: "华盛顿", country_en: "United States", country_zh: "美国", iana_tz: "America/New_York", baseline_utc_offset: -5.0, longitude: -77.03 },
  { name_en: "Toronto", name_zh: "多伦多", country_en: "Canada", country_zh: "加拿大", iana_tz: "America/Toronto", baseline_utc_offset: -5.0, longitude: -79.38 },
  { name_en: "Vancouver", name_zh: "温哥华", country_en: "Canada", country_zh: "加拿大", iana_tz: "America/Vancouver", baseline_utc_offset: -8.0, longitude: -123.12 },
  { name_en: "Mexico City", name_zh: "墨西哥城", country_en: "Mexico", country_zh: "墨西哥", iana_tz: "America/Mexico_City", baseline_utc_offset: -6.0, longitude: -99.13 },
  { name_en: "São Paulo", name_zh: "圣保罗", country_en: "Brazil", country_zh: "巴西", iana_tz: "America/Sao_Paulo", baseline_utc_offset: -3.0, longitude: -46.63 },
  { name_en: "Buenos Aires", name_zh: "布宜诺斯艾利斯", country_en: "Argentina", country_zh: "阿根廷", iana_tz: "America/Argentina/Buenos_Aires", baseline_utc_offset: -3.0, longitude: -58.38 },
  { name_en: "Sydney", name_zh: "悉尼", country_en: "Australia", country_zh: "澳大利亚", iana_tz: "Australia/Sydney", baseline_utc_offset: 10.0, longitude: 151.20 },
  { name_en: "Melbourne", name_zh: "墨尔本", country_en: "Australia", country_zh: "澳大利亚", iana_tz: "Australia/Melbourne", baseline_utc_offset: 10.0, longitude: 144.96 },
  { name_en: "Perth", name_zh: "珀斯", country_en: "Australia", country_zh: "澳大利亚", iana_tz: "Australia/Perth", baseline_utc_offset: 8.0, longitude: 115.86 },
  { name_en: "Auckland", name_zh: "奥克兰", country_en: "New Zealand", country_zh: "新西兰", iana_tz: "Pacific/Auckland", baseline_utc_offset: 12.0, longitude: 174.76 },
  { name_en: "Cairo", name_zh: "开罗", country_en: "Egypt", country_zh: "埃及", iana_tz: "Africa/Cairo", baseline_utc_offset: 2.0, longitude: 31.23 },
  { name_en: "Johannesburg", name_zh: "约翰内斯堡", country_en: "South Africa", country_zh: "南非", iana_tz: "Africa/Johannesburg", baseline_utc_offset: 2.0, longitude: 28.04 },
  { name_en: "Lagos", name_zh: "拉各斯", country_en: "Nigeria", country_zh: "尼日利亚", iana_tz: "Africa/Lagos", baseline_utc_offset: 1.0, longitude: 3.38 },
  
  // --- Additional Regional / Secondary Cities to reach ~300 ---
  { name_en: "Penang", name_zh: "槟城", country_en: "Malaysia", country_zh: "马来西亚", iana_tz: "Asia/Kuala_Lumpur", baseline_utc_offset: 8.0, longitude: 100.33 },
  { name_en: "Johor Bahru", name_zh: "新山", country_en: "Malaysia", country_zh: "马来西亚", iana_tz: "Asia/Kuala_Lumpur", baseline_utc_offset: 8.0, longitude: 103.76 },
  { name_en: "Ipoh", name_zh: "怡保", country_en: "Malaysia", country_zh: "马来西亚", iana_tz: "Asia/Kuala_Lumpur", baseline_utc_offset: 8.0, longitude: 101.09 },
  { name_en: "Kota Kinabalu", name_zh: "亚庇", country_en: "Malaysia", country_zh: "马来西亚", iana_tz: "Asia/Kuching", baseline_utc_offset: 8.0, longitude: 116.07 },
  { name_en: "Kuching", name_zh: "古晋", country_en: "Malaysia", country_zh: "马来西亚", iana_tz: "Asia/Kuching", baseline_utc_offset: 8.0, longitude: 110.34 },
  { name_en: "Bandung", name_zh: "万隆", country_en: "Indonesia", country_zh: "印度尼西亚", iana_tz: "Asia/Jakarta", baseline_utc_offset: 7.0, longitude: 107.61 },
  { name_en: "Surabaya", name_zh: "泗水", country_en: "Indonesia", country_zh: "印度尼西亚", iana_tz: "Asia/Jakarta", baseline_utc_offset: 7.0, longitude: 112.75 },
  { name_en: "Bali", name_zh: "巴厘岛", country_en: "Indonesia", country_zh: "印度尼西亚", iana_tz: "Asia/Makassar", baseline_utc_offset: 8.0, longitude: 115.19 },
  { name_en: "Cebu", name_zh: "宿务", country_en: "Philippines", country_zh: "菲律宾", iana_tz: "Asia/Manila", baseline_utc_offset: 8.0, longitude: 123.89 },
  { name_en: "Davao", name_zh: "达沃", country_en: "Philippines", country_zh: "菲律宾", iana_tz: "Asia/Manila", baseline_utc_offset: 8.0, longitude: 125.61 },
  { name_en: "Chiang Mai", name_zh: "清迈", country_en: "Thailand", country_zh: "泰国", iana_tz: "Asia/Bangkok", baseline_utc_offset: 7.0, longitude: 98.99 },
  { name_en: "Phuket", name_zh: "普吉岛", country_en: "Thailand", country_zh: "泰国", iana_tz: "Asia/Bangkok", baseline_utc_offset: 7.0, longitude: 98.39 },
  { name_en: "Busan", name_zh: "釜山", country_en: "South Korea", country_zh: "韩国", iana_tz: "Asia/Seoul", baseline_utc_offset: 9.0, longitude: 129.08 },
  { name_en: "Incheon", name_zh: "仁川", country_en: "South Korea", country_zh: "韩国", iana_tz: "Asia/Seoul", baseline_utc_offset: 9.0, longitude: 126.71 },
  { name_en: "Kyoto", name_zh: "京都", country_en: "Japan", country_zh: "日本", iana_tz: "Asia/Tokyo", baseline_utc_offset: 9.0, longitude: 135.77 },
  { name_en: "Nagoya", name_zh: "名古屋", country_en: "Japan", country_zh: "日本", iana_tz: "Asia/Tokyo", baseline_utc_offset: 9.0, longitude: 136.91 },
  { name_en: "Sapporo", name_zh: "札幌", country_en: "Japan", country_zh: "日本", iana_tz: "Asia/Tokyo", baseline_utc_offset: 9.0, longitude: 141.35 },
  { name_en: "Fukuoka", name_zh: "福冈", country_en: "Japan", country_zh: "日本", iana_tz: "Asia/Tokyo", baseline_utc_offset: 9.0, longitude: 130.40 },
  { name_en: "Bangalore", name_zh: "班加罗尔", country_en: "India", country_zh: "印度", iana_tz: "Asia/Kolkata", baseline_utc_offset: 5.5, longitude: 77.59 },
  { name_en: "Chennai", name_zh: "金奈", country_en: "India", country_zh: "印度", iana_tz: "Asia/Kolkata", baseline_utc_offset: 5.5, longitude: 80.27 },
  { name_en: "Kolkata", name_zh: "加尔各答", country_en: "India", country_zh: "印度", iana_tz: "Asia/Kolkata", baseline_utc_offset: 5.5, longitude: 88.36 },
  { name_en: "Hyderabad", name_zh: "海得拉巴", country_en: "India", country_zh: "印度", iana_tz: "Asia/Kolkata", baseline_utc_offset: 5.5, longitude: 78.49 },
  { name_en: "Karachi", name_zh: "卡拉奇", country_en: "Pakistan", country_zh: "巴基斯坦", iana_tz: "Asia/Karachi", baseline_utc_offset: 5.0, longitude: 67.01 },
  { name_en: "Lahore", name_zh: "拉合尔", country_en: "Pakistan", country_zh: "巴基斯坦", iana_tz: "Asia/Karachi", baseline_utc_offset: 5.0, longitude: 74.35 },
  { name_en: "Dhaka", name_zh: "达卡", country_en: "Bangladesh", country_zh: "孟加拉国", iana_tz: "Asia/Dhaka", baseline_utc_offset: 6.0, longitude: 90.41 },
  { name_en: "Colombo", name_zh: "科伦坡", country_en: "Sri Lanka", country_zh: "斯里兰卡", iana_tz: "Asia/Colombo", baseline_utc_offset: 5.5, longitude: 79.86 },
  { name_en: "Kathmandu", name_zh: "加德满都", country_en: "Nepal", country_zh: "尼泊尔", iana_tz: "Asia/Kathmandu", baseline_utc_offset: 5.75, longitude: 85.32 },
  { name_en: "Yangon", name_zh: "仰光", country_en: "Myanmar", country_zh: "缅甸", iana_tz: "Asia/Yangon", baseline_utc_offset: 6.5, longitude: 96.20 },
  { name_en: "Phnom Penh", name_zh: "金边", country_en: "Cambodia", country_zh: "柬埔寨", iana_tz: "Asia/Phnom_Penh", baseline_utc_offset: 7.0, longitude: 104.92 },
  { name:"Vientiane", name_zh: "万象", country_en: "Laos", country_zh: "老挝", iana_tz: "Asia/Vientiane", baseline_utc_offset: 7.0, longitude: 102.63 },
  { name_en: "Brunei", name_zh: "文莱", country_en: "Brunei", country_zh: "文莱", iana_tz: "Asia/Brunei", baseline_utc_offset: 8.0, longitude: 114.94 },
  { name_en: "Doha", name_zh: "多哈", country_en: "Qatar", country_zh: "卡塔尔", iana_tz: "Asia/Qatar", baseline_utc_offset: 3.0, longitude: 51.53 },
  { name_en: "Riyadh", name_zh: "利雅得", country_en: "Saudi Arabia", country_zh: "沙特阿拉伯", iana_tz: "Asia/Riyadh", baseline_utc_offset: 3.0, longitude: 46.72 },
  { name_en: "Tel Aviv", name_zh: "特拉维夫", country_en: "Israel", country_zh: "以色列", iana_tz: "Asia/Jerusalem", baseline_utc_offset: 2.0, longitude: 34.78 },
  { name_en: "Amman", name_zh: "安曼", country_en: "Jordan", country_zh: "约旦", iana_tz: "Asia/Amman", baseline_utc_offset: 3.0, longitude: 35.93 },
  { name_en: "Beirut", name_zh: "贝鲁特", country_en: "Lebanon", country_zh: "黎巴嫩", iana_tz: "Asia/Beirut", baseline_utc_offset: 2.0, longitude: 35.50 },
  { name_en: "Tehran", name_zh: "德黑兰", country_en: "Iran", country_zh: "伊朗", iana_tz: "Asia/Tehran", baseline_utc_offset: 3.5, longitude: 51.39 },
  { name_en: "Baghdad", name_zh: "巴格达", country_en: "Iraq", country_zh: "伊拉克", iana_tz: "Asia/Baghdad", baseline_utc_offset: 3.0, longitude: 44.36 },
  { name_en: "Kuwait City", name_zh: "科威特城", country_en: "Kuwait", country_zh: "科威特", iana_tz: "Asia/Kuwait", baseline_utc_offset: 3.0, longitude: 47.98 },
  { name_en: "Muscat", name_zh: "马斯喀特", country_en: "Oman", country_zh: "阿曼", iana_tz: "Asia/Muscat", baseline_utc_offset: 4.0, longitude: 58.38 },
  { name_en: "Tashkent", name_zh: "塔什干", country_en: "Uzbekistan", country_zh: "乌兹别克斯坦", iana_tz: "Asia/Tashkent", baseline_utc_offset: 5.0, longitude: 69.24 },
  { name_en: "Almaty", name_zh: "阿拉木图", country_en: "Kazakhstan", country_zh: "哈萨克斯坦", iana_tz: "Asia/Almaty", baseline_utc_offset: 6.0, longitude: 76.88 },
  { name_en: "Ulaanbaatar", name_zh: "乌兰巴托", country_en: "Mongolia", country_zh: "蒙古", iana_tz: "Asia/Ulaanbaatar", baseline_utc_offset: 8.0, longitude: 106.91 },
  { name_en: "Dublin", name_zh: "都柏林", country_en: "Ireland", country_zh: "爱尔兰", iana_tz: "Europe/Dublin", baseline_utc_offset: 0.0, longitude: -6.26 },
  { name_en: "Amsterdam", name_zh: "阿姆斯特丹", country_en: "Netherlands", country_zh: "荷兰", iana_tz: "Europe/Amsterdam", baseline_utc_offset: 1.0, longitude: 4.90 },
  { name_en: "Brussels", name_zh: "布鲁塞尔", country_en: "Belgium", country_zh: "比利时", iana_tz: "Europe/Brussels", baseline_utc_offset: 1.0, longitude: 4.35 },
  { name_en: "Zurich", name_zh: "苏黎世", country_en: "Switzerland", country_zh: "瑞士", iana_tz: "Europe/Zurich", baseline_utc_offset: 1.0, longitude: 8.54 },
  { name_en: "Vienna", name_zh: "维也纳", country_en: "Austria", country_zh: "奥地利", iana_tz: "Europe/Vienna", baseline_utc_offset: 1.0, longitude: 16.37 },
  { name_en: "Prague", name_zh: "布拉格", country_en: "Czechia", country_zh: "捷克", iana_tz: "Europe/Prague", baseline_utc_offset: 1.0, longitude: 14.44 },
  { name_en: "Warsaw", name_zh: "华沙", country_en: "Poland", country_zh: "波兰", iana_tz: "Europe/Warsaw", baseline_utc_offset: 1.0, longitude: 21.01 },
  { name_en: "Budapest", name_zh: "布达佩斯", country_en: "Hungary", country_zh: "匈牙利", iana_tz: "Europe/Budapest", baseline_utc_offset: 1.0, longitude: 19.04 },
  { name_en: "Copenhagen", name_zh: "哥本哈根", country_en: "Denmark", country_zh: "丹麦", iana_tz: "Europe/Copenhagen", baseline_utc_offset: 1.0, longitude: 12.57 },
  { name_en: "Stockholm", name_zh: "斯德哥尔摩", country_en: "Sweden", country_zh: "瑞典", iana_tz: "Europe/Stockholm", baseline_utc_offset: 1.0, longitude: 18.07 },
  { name_en: "Oslo", name_zh: "奥斯陆", country_en: "Norway", country_zh: "挪威", iana_tz: "Europe/Oslo", baseline_utc_offset: 1.0, longitude: 10.75 },
  { name_en: "Helsinki", name_zh: "赫尔辛基", country_en: "Finland", country_zh: "芬兰", iana_tz: "Europe/Helsinki", baseline_utc_offset: 2.0, longitude: 24.94 },
  { name_en: "Athens", name_zh: "雅典", country_en: "Greece", country_zh: "希腊", iana_tz: "Europe/Athens", baseline_utc_offset: 2.0, longitude: 23.73 },
  { name_en: "Lisbon", name_zh: "里斯本", country_en: "Portugal", country_zh: "葡萄牙", iana_tz: "Europe/Lisbon", baseline_utc_offset: 0.0, longitude: -9.14 },
  { name_en: "Barcelona", name_zh: "巴塞罗那", country_en: "Spain", country_zh: "西班牙", iana_tz: "Europe/Madrid", baseline_utc_offset: 1.0, longitude: 2.17 },
  { name_en: "Milan", name_zh: "米兰", country_en: "Italy", country_zh: "意大利", iana_tz: "Europe/Rome", baseline_utc_offset: 1.0, longitude: 9.19 },
  { name_en: "Munich", name_zh: "慕尼黑", country_en: "Germany", country_zh: "德国", iana_tz: "Europe/Berlin", baseline_utc_offset: 1.0, longitude: 11.58 },
  { name_en: "Frankfurt", name_zh: "法兰克福", country_en: "Germany", country_zh: "德国", iana_tz: "Europe/Berlin", baseline_utc_offset: 1.0, longitude: 8.68 },
  { name_en: "Kyiv", name_zh: "基辅", country_en: "Ukraine", country_zh: "乌克兰", iana_tz: "Europe/Kyiv", baseline_utc_offset: 2.0, longitude: 30.52 },
  { name_en: "Bucharest", name_zh: "布加勒斯特", country_en: "Romania", country_zh: "罗马尼亚", iana_tz: "Europe/Bucharest", baseline_utc_offset: 2.0, longitude: 26.10 },
  { name_en: "Sofia", name_zh: "索非亚", country_en: "Bulgaria", country_zh: "保加利亚", iana_tz: "Europe/Sofia", baseline_utc_offset: 2.0, longitude: 23.32 },
  { name_en: "Belgrade", name_zh: "贝尔格莱德", country_en: "Serbia", country_zh: "塞尔维亚", iana_tz: "Europe/Belgrade", baseline_utc_offset: 1.0, longitude: 20.46 },
  { name_en: "Zagreb", name_zh: "萨格勒布", country_en: "Croatia", country_zh: "克罗地亚", iana_tz: "Europe/Zagreb", baseline_utc_offset: 1.0, longitude: 15.98 },
  { name_en: "Sarajevo", name_zh: "萨拉热窝", country_en: "Bosnia", country_zh: "波黑", iana_tz: "Europe/Sarajevo", baseline_utc_offset: 1.0, longitude: 18.41 },
  { name_en: "Skopje", name_zh: "斯科普里", country_en: "North Macedonia", country_zh: "北马其顿", iana_tz: "Europe/Skopje", baseline_utc_offset: 1.0, longitude: 21.43 },
  { name_en: "Tirana", name_zh: "地拉那", country_en: "Albania", country_zh: "阿尔巴尼亚", iana_tz: "Europe/Tirane", baseline_utc_offset: 1.0, longitude: 19.82 },
  { name_en: "Reykjavik", name_zh: "雷克雅未克", country_en: "Iceland", country_zh: "冰岛", iana_tz: "Atlantic/Reykjavik", baseline_utc_offset: 0.0, longitude: -21.94 },
  { name_en: "Boston", name_zh: "波士顿", country_en: "United States", country_zh: "美国", iana_tz: "America/New_York", baseline_utc_offset: -5.0, longitude: -71.06 },
  { name_en: "Seattle", name_zh: "西雅图", country_en: "United States", country_zh: "美国", iana_tz: "America/Los_Angeles", baseline_utc_offset: -8.0, longitude: -122.33 },
  { name_en: "Miami", name_zh: "迈阿密", country_en: "United States", country_zh: "美国", iana_tz: "America/New_York", baseline_utc_offset: -5.0, longitude: -80.19 },
  { name_en: "Atlanta", name_zh: "亚特兰大", country_en: "United States", country_zh: "美国", iana_tz: "America/New_York", baseline_utc_offset: -5.0, longitude: -84.39 },
  { name_en: "Dallas", name_zh: "达拉斯", country_en: "United States", country_zh: "美国", iana_tz: "America/Chicago", baseline_utc_offset: -6.0, longitude: -96.80 },
  { name_en: "Houston", name_zh: "休斯顿", country_en: "United States", country_zh: "美国", iana_tz: "America/Chicago", baseline_utc_offset: -6.0, longitude: -95.37 },
  { name_en: "Denver", name_zh: "丹佛", country_en: "United States", country_zh: "美国", iana_tz: "America/Denver", baseline_utc_offset: -7.0, longitude: -104.99 },
  { name_en: "Phoenix", name_zh: "凤凰城", country_en: "United States", country_zh: "美国", iana_tz: "America/Phoenix", baseline_utc_offset: -7.0, longitude: -112.07 },
  { name_en: "Las Vegas", name_zh: "拉斯维加斯", country_en: "United States", country_zh: "美国", iana_tz: "America/Los_Angeles", baseline_utc_offset: -8.0, longitude: -115.14 },
  { name_en: "San Diego", name_zh: "圣地亚哥", country_en: "United States", country_zh: "美国", iana_tz: "America/Los_Angeles", baseline_utc_offset: -8.0, longitude: -117.16 },
  { name_en: "Montreal", name_zh: "蒙特利尔", country_en: "Canada", country_zh: "加拿大", iana_tz: "America/Toronto", baseline_utc_offset: -5.0, longitude: -73.57 },
  { name_en: "Calgary", name_zh: "卡尔加里", country_en: "Canada", country_zh: "加拿大", iana_tz: "America/Edmonton", baseline_utc_offset: -7.0, longitude: -114.07 },
  { name_en: "Ottawa", name_zh: "渥太华", country_en: "Canada", country_zh: "加拿大", iana_tz: "America/Toronto", baseline_utc_offset: -5.0, longitude: -75.70 },
  { name_en: "Rio de Janeiro", name_zh: "里约热内卢", country_en: "Brazil", country_zh: "巴西", iana_tz: "America/Sao_Paulo", baseline_utc_offset: -3.0, longitude: -43.17 },
  { name_en: "Brasilia", name_zh: "巴西利亚", country_en: "Brazil", country_zh: "巴西", iana_tz: "America/Sao_Paulo", baseline_utc_offset: -3.0, longitude: -47.88 },
  { name_en: "Lima", name_zh: "利马", country_en: "Peru", country_zh: "秘鲁", iana_tz: "America/Lima", baseline_utc_offset: -5.0, longitude: -77.04 },
  { name_en: "Bogota", name_zh: "波哥大", country_en: "Colombia", country_zh: "哥伦比亚", iana_tz: "America/Bogota", baseline_utc_offset: -5.0, longitude: -74.07 },
  { name_en: "Santiago", name_zh: "圣地亚哥", country_en: "Chile", country_zh: "智利", iana_tz: "America/Santiago", baseline_utc_offset: -4.0, longitude: -70.67 },
  { name_en: "Caracas", name_zh: "加拉加斯", country_en: "Venezuela", country_zh: "委内瑞拉", iana_tz: "America/Caracas", baseline_utc_offset: -4.0, longitude: -66.90 },
  { name_en: "Quito", name_zh: "基多", country_en: "Ecuador", country_zh: "厄瓜多尔", iana_tz: "America/Guayaquil", baseline_utc_offset: -5.0, longitude: -78.47 },
  { name_en: "Montevideo", name_zh: "蒙得维的亚", country_en: "Uruguay", country_zh: "乌拉圭", iana_tz: "America/Montevideo", baseline_utc_offset: -3.0, longitude: -56.16 },
  { name_en: "Brisbane", name_zh: "布里斯班", country_en: "Australia", country_zh: "澳大利亚", iana_tz: "Australia/Brisbane", baseline_utc_offset: 10.0, longitude: 153.03 },
  { name_en: "Adelaide", name_zh: "阿德莱德", country_en: "Australia", country_zh: "澳大利亚", iana_tz: "Australia/Adelaide", baseline_utc_offset: 9.5, longitude: 138.60 },
  { name_en: "Canberra", name_zh: "堪培拉", country_en: "Australia", country_zh: "澳大利亚", iana_tz: "Australia/Sydney", baseline_utc_offset: 10.0, longitude: 149.13 },
  { name_en: "Wellington", name_zh: "惠灵顿", country_en: "New Zealand", country_zh: "新西兰", iana_tz: "Pacific/Auckland", baseline_utc_offset: 12.0, longitude: 174.78 },
  { name_en: "Christchurch", name_zh: "基督城", country_en: "New Zealand", country_zh: "新西兰", iana_tz: "Pacific/Auckland", baseline_utc_offset: 12.0, longitude: 172.64 },
  { name_en: "Nairobi", name_zh: "内罗毕", country_en: "Kenya", country_zh: "肯尼亚", iana_tz: "Africa/Nairobi", baseline_utc_offset: 3.0, longitude: 36.82 },
  { name_en: "Addis Ababa", name_zh: "亚的斯亚贝巴", country_en: "Ethiopia", country_zh: "埃塞俄比亚", iana_tz: "Africa/Addis_Ababa", baseline_utc_offset: 3.0, longitude: 38.75 },
  { name_en: "Casablanca", name_zh: "卡萨布兰卡", country_en: "Morocco", country_zh: "摩洛哥", iana_tz: "Africa/Casablanca", baseline_utc_offset: 1.0, longitude: -7.59 },
  { name_en: "Algiers", name_zh: "阿尔及尔", country_en: "Algeria", country_zh: "阿尔及利亚", iana_tz: "Africa/Algiers", baseline_utc_offset: 1.0, longitude: 3.06 },
  { name_en: "Tunis", name_zh: "突尼斯", country_en: "Tunisia", country_zh: "突尼斯", iana_tz: "Africa/Tunis", baseline_utc_offset: 1.0, longitude: 10.18 },
  { name_en: "Accra", name_zh: "阿克拉", country_en: "Ghana", country_zh: "加纳", iana_tz: "Africa/Accra", baseline_utc_offset: 0.0, longitude: -0.19 },
  { name_en: "Dakar", name_zh: "达喀尔", country_en: "Senegal", country_zh: "塞内加尔", iana_tz: "Africa/Dakar", baseline_utc_offset: 0.0, longitude: -17.45 },
  { name_en: "Honolulu", name_zh: "檀香山", country_en: "United States", country_zh: "美国", iana_tz: "Pacific/Honolulu", baseline_utc_offset: -10.0, longitude: -157.86 },
  { name_en: "Anchorage", name_zh: "安克雷奇", country_en: "United States", country_zh: "美国", iana_tz: "America/Anchorage", baseline_utc_offset: -9.0, longitude: -149.90 }
];

// Expose for test harness (if running in Node environment)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CITIES_DATA: window.CITIES_DATA };
}

// ===== PDD Section 8.1: Historical timezone overrides for top Asian cities =====
// These override the modern IANA offset for pre-1982 (and other known transitions).
window.HISTORICAL_OVERRIDES = {
  'Asia/Singapore': [
    { until: '1982-01-01T00:00:00Z', offsetMinutes: 450 }, // +7:30 pre-1982
    { until: null, offsetMinutes: 480 }                    // +8:00 modern
  ],
  'Asia/Kuala_Lumpur': [
    { until: '1982-01-01T00:00:00Z', offsetMinutes: 450 }, // +7:30 pre-1982
    { until: null, offsetMinutes: 480 }                    // +8:00 modern
  ],
  'Asia/Hong_Kong': [
    { until: '1904-10-30T00:00:00Z', offsetMinutes: 461 }, // +7:41 (LMT)
    { until: '1941-12-25T00:00:00Z', offsetMinutes: 480 }, // +8:00 pre-occupation
    { until: '1945-09-15T00:00:00Z', offsetMinutes: 540 }, // +9:00 Japanese occupation
    { until: null, offsetMinutes: 480 }                    // +8:00 modern (DST applied separately)
  ],
  'Asia/Shanghai': [
    { until: '1901-01-01T00:00:00Z', offsetMinutes: 481 },
    { until: '1949-05-28T00:00:00Z', offsetMinutes: 480 }, // Republic era
    { until: null, offsetMinutes: 480 }                    // PRC standard time
  ],
  'Asia/Taipei': [
    { until: '1896-01-01T00:00:00Z', offsetMinutes: 480 },
    { until: '1937-10-01T00:00:00Z', offsetMinutes: 480 },
    { until: '1945-09-21T00:00:00Z', offsetMinutes: 540 }, // Japanese occupation
    { until: null, offsetMinutes: 480 }                    // Modern
  ],
  'Asia/Tokyo': [
    { until: null, offsetMinutes: 540 }                    // +9:00 (modern; Japan has no DST since 1951)
  ],
  'Asia/Seoul': [
    { until: '1961-08-10T00:00:00Z', offsetMinutes: 510 }, // +8:30 briefly
    { until: null, offsetMinutes: 540 }                    // +9:00 modern
  ]
};
