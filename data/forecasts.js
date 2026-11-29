// data/forecasts.js
// PDD Section 16: Modular bilingual content tables

const UI_TEXT = {
  en: {
    welcome_title: "2027 Fire Goat Fortune Pavilion",
    welcome_subtitle: "A culturally respectful and festive web application for your 2027 annual forecast.",
    btn_start: "Begin Your Reading",
    label_date: "Birth Date",
    label_time: "Birth Time",
    label_time_unknown: "Unknown birth time",
    label_city: "Birth City",
    btn_reveal: "Reveal 2027 Fortune",
    btn_back: "Back",
    strong_label: "Vibrant & Self-Directed",
    weak_label: "Receptive & Adaptable",
    balanced_label: "Harmonious & Fluid",
    strong_balancing: "Suggested balancing elements: Metal / Water",
    weak_balancing: "Suggested balancing elements: Wood / Fire",
    balanced_desc: "Your chart is beautifully balanced. No specific element is forced.",
    score_desc: "support score.",
    chart_year: "Year",
    chart_month: "Month",
    chart_day: "Day",
    chart_hour: "Hour",
    unknown: "Unknown",
    zodiac_std: "Standard year. Focus on your personal BaZi dynamics.",
    zodiac_horse: "Horse: Six Harmony (午未六合). Supportive partnerships and smoother collaboration.",
    zodiac_ox: "Ox: Six Clash (丑未六冲). Dynamic movement and proactive adaptation.",
    zodiac_rat: "Rat: Six Harm (子未六害). Subtle friction requiring patience and clarity.",
    zodiac_dog: "Dog: Partial Punishment (未戌相刑). A gentle reminder for patience and humility.",
    annual_prefix: "2027 is the Ding-Wei (Yin Fire Goat) year. "
  },
  zh: {
    welcome_title: "2027 丁未火羊年八字生肖运程馆",
    welcome_subtitle: "一个充满文化敬意与喜庆氛围的网页应用，为您呈献2027年运程解析。",
    btn_start: "开始排盘",
    label_date: "出生日期",
    label_time: "出生时辰",
    label_time_unknown: "未知出生时辰",
    label_city: "出生城市",
    btn_reveal: "揭秘 2027 运程",
    btn_back: "返回",
    strong_label: "身强·蓄势待发",
    weak_label: "身弱·借势纳福",
    balanced_label: "中和·圆融通达",
    strong_balancing: "参考调和五行：金 / 水",
    weak_balancing: "参考调和五行：木 / 火",
    balanced_desc: "您的命盘五行平和，无需强行补充特定元素。",
    score_desc: "支持分数。",
    chart_year: "年柱",
    chart_month: "月柱",
    chart_day: "日柱",
    chart_hour: "时柱",
    unknown: "未知",
    zodiac_std: "平和流年。请专注于个人八字动态。",
    zodiac_horse: "生肖马：午未六合。利于合作与互助，人际关系顺遂。",
    zodiac_ox: "生肖牛：丑未六冲。流年多变动，宜主动适应，除旧布新。",
    zodiac_rat: "生肖鼠：子未六害。易有细微摩擦，需耐心沟通，保持清晰。",
    zodiac_dog: "生肖狗：未戌相刑。温和提醒您保持耐心与谦虚，避免过度思虑。",
    annual_prefix: "2027年是丁未火羊年。"
  }
};

const BAZI_PROFILES = {
  en: {
    jia_strong: { title: "Jia Wood (Strong)", description: "As a strong Jia Wood, you are like a mighty oak. 2027's Fire Goat energy is perfect for channeling your immense drive into creative output and leadership." },
    jia_weak: { title: "Jia Wood (Weak)", description: "As a gentle Jia Wood, you thrive with support. 2027 invites you to seek partnerships and nurture your roots before reaching for the sky." },
    jia_bal: { title: "Jia Wood (Balanced)", description: "Your Jia Wood is beautifully balanced. You can adapt to 2027's changing rhythms with grace, neither overextending nor holding back." },
    yi_strong: { title: "Yi Wood (Strong)", description: "As a strong Yi Wood, you are resilient like a vine. 2027's warm climate helps you climb higher and expand your reach." },
    yi_weak: { title: "Yi Wood (Weak)", description: "As a delicate Yi Wood, you flourish in the right environment. 2027 encourages you to find your niche and grow steadily." },
    yi_bal: { title: "Yi Wood (Balanced)", description: "Your Yi Wood is perfectly poised. You can weave through 2027's challenges with flexibility and quiet strength." },
    bing_strong: { title: "Bing Fire (Strong)", description: "As a strong Bing Fire, you are a brilliant sun. 2027 allows you to shine brightly, illuminating the path for others and leading with warmth." },
    bing_weak: { title: "Bing Fire (Weak)", description: "As a gentle Bing Fire, your warmth is subtle. 2027 invites you to conserve your energy and focus on meaningful connections rather than burning out." },
    bing_bal: { title: "Bing Fire (Balanced)", description: "Your Bing Fire is beautifully balanced. You radiate just the right amount of warmth and light, naturally attracting positive energy in 2027." },
    ding_strong: { title: "Ding Fire (Strong)", description: "As a strong Ding Fire, you are a guiding flame. 2027 is a year for you to focus your inner light on specific goals and inspire those around you." },
    ding_weak: { title: "Ding Fire (Weak)", description: "As a gentle Ding Fire, you are like a candle. 2027 invites you to protect your spark, seeking supportive environments where your light can grow." },
    ding_bal: { title: "Ding Fire (Balanced)", description: "Your Ding Fire is perfectly aligned. You bring clarity and comfort to any space, navigating 2027 with calm and focused intention." }
  },
  zh: {
    jia_strong: { title: "甲木·身强", description: "身强的甲木如同参天大树。2027年的火羊能量非常适合您将强大的动力转化为创造力与领导力。" },
    jia_weak: { title: "甲木·身弱", description: "身弱的甲木需要滋养。2027年邀请您寻求合作伙伴，先稳固根基，再向天空伸展。" },
    jia_bal: { title: "甲木·中和", description: "您的甲木命局非常平衡。您可以优雅地适应2027年变化的节奏，既不过度扩张，也不退缩。" },
    yi_strong: { title: "乙木·身强", description: "身强的乙木如同坚韧的藤蔓。2027年温暖的气候有助于您攀得更高，扩展您的触及范围。" },
    yi_weak: { title: "乙木·身弱", description: "柔弱的乙木需要适宜的环境。2027年鼓励您找到属于自己的位置，稳步成长。" },
    yi_bal: { title: "乙木·中和", description: "您的乙木命局恰如其分。您能以灵活与宁静的力量，穿过2027年的种种挑战。" },
    bing_strong: { title: "丙火·身强", description: "身强的丙火如同耀眼的太阳。2027年让您光芒四射，用温暖照亮他人的道路，引领前行。" },
    bing_weak: { title: "丙火·身弱", description: "温和的丙火温暖而细腻。2027年邀请您保存能量，专注于有意义的连接，而非过度消耗。" },
    bing_bal: { title: "丙火·中和", description: "您的丙火命局完美平衡。您散发着恰到好处的温暖与光芒，在2027年自然吸引正能量。" },
    ding_strong: { title: "丁火·身强", description: "身强的丁火如同指路明灯。2027年是您将内心的光芒聚焦于特定目标，并启发周围人的一年。" },
    ding_weak: { title: "丁火·身弱", description: "柔弱的丁火宛如烛光。2027年邀请您保护内心的火花，寻找能助您光大的支持性环境。" },
    ding_bal: { title: "丁火·中和", description: "您的丁火命局完美对齐。您为任何空间带来清晰与舒适，以平静和专注的意图驾驭2027年。" }
  }
};

const ZODIAC_PROFILES = {
  en: {
    ox: { title: "Ox", description: "Dynamic movement, change in routine or travel, and proactive adaptation are highlighted in 2027." },
    horse: { title: "Horse", description: "Supportive partnerships, smoother collaboration, and mutual assistance." },
    rat: { title: "Rat", description: "Subtle friction or miscommunication requiring patience and clarity." },
    dog: { title: "Dog", description: "A gentle reminder for patience, humility, and avoiding unnecessary overthinking." },
    tiger: { title: "Tiger", description: "A standard year focusing on personal dynamics." },
    rabbit: { title: "Rabbit", description: "A year of partial affinity, favorable for growth." },
    dragon: { title: "Dragon", description: "A stable year for building foundations." },
    snake: { title: "Snake", description: "A year to focus on inner wisdom and steady progress." },
    goat: { title: "Goat", description: "Your Ben Ming Nian. Heightened visibility, fresh starts, and mindful self-care." },
    monkey: { title: "Monkey", description: "A year for clever adaptation and seizing opportunities." },
    rooster: { title: "Rooster", description: "A year for precision, organization, and clear communication." },
    pig: { title: "Pig", description: "A year of partial affinity, favorable for relationships." }
  },
  zh: {
    ox: { title: "生肖牛", description: "2027年强调动态的变动、常规或旅行的改变，以及主动适应。" },
    horse: { title: "生肖马", description: "利于合作与互助，人际关系顺遂，相互扶持。" },
    rat: { title: "生肖鼠", description: "易有细微摩擦或沟通不畅，需耐心与清晰。" },
    dog: { title: "生肖狗", description: "温和提醒您保持耐心与谦虚，避免过度思虑。" },
    tiger: { title: "生肖虎", description: "平和流年，专注于个人动态。" },
    rabbit: { title: "生肖兔", description: "半合之年，利于成长。" },
    dragon: { title: "生肖龙", description: "稳定之年，适合建立基础。" },
    snake: { title: "生肖蛇", description: "专注内在智慧与稳步进展的一年。" },
    goat: { title: "生肖羊", description: "本命年。关注度提升，新的开始，注意自我照顾。" },
    monkey: { title: "生肖猴", description: "灵活应变，把握机遇的一年。" },
    rooster: { title: "生肖鸡", description: "注重精确、条理与清晰沟通的一年。" },
    pig: { title: "生肖猪", description: "半合之年，利于人际关系。" }
  }
};

const WISH_GUIDANCE = {
  en: {
    career: { title: "Career & Work", guidance: "Focus on steady progress and collaboration. The Fire Goat year rewards adaptability." },
    wealth: { title: "Wealth & Finances", guidance: "Exercise prudence. Moderate spending and seek steady investments." },
    health: { title: "Health & Wellbeing", guidance: "Prioritize rest and balance. Avoid burnout." },
    relationship: { title: "Relationships & Family", guidance: "Communicate clearly and nurture your bonds." },
    growth: { title: "Personal Growth", guidance: "Learn a new skill and reflect on your inner journey." }
  },
  zh: {
    career: { title: "事业与工作", guidance: "专注于稳步进展与合作。火羊年奖励适应能力。" },
    wealth: { title: "财富与财务", guidance: "保持谨慎。适度消费，寻求稳健投资。" },
    health: { title: "健康与身心", guidance: "优先休息与平衡。避免过度疲劳。" },
    relationship: { title: "人际关系与家庭", guidance: "清晰沟通，滋养您的人际纽带。" },
    growth: { title: "个人成长", guidance: "学习新技能，反思内心旅程。" }
  }
};

const MASTERS_BLESSINGS = {
  en: {
    ding_wei: "Ding-Wei Auspiciousness",
    shun_sui: "Smooth & Peaceful",
    rui_qi: "Auspicious Energy Fills the Home",
    he_qi: "Harmony Brings Blessings"
  },
  zh: {
    ding_wei: "丁未吉庆",
    shun_sui: "顺遂安康",
    rui_qi: "瑞气盈门",
    he_qi: "和气致祥"
  }
};
