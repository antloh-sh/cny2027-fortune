// data/forecasts.js
// PDD Section 16: Modular bilingual content tables

const UI_TEXT = {
  en: {
    welcome_title: "2027 Fire Goat Fortune Pavilion",
    welcome_subtitle: "A culturally respectful and festive web application for your 2027 annual forecast.",
    btn_start: "Begin Your Reading",
    label_calendar: "Calendar",
    calendar_gregorian: "Gregorian",
    calendar_lunar: "Lunar",
    label_date: "Birth Date",
    label_leap_month: "Is this a Leap Month?",
    label_time: "Birth Time",
    label_time_unknown: "Unknown birth time",
    label_gender: "Gender (For Luck Pillars)",
    opt_male: "Male",
    opt_female: "Female",
    opt_skip: "Skip / Prefer not to say",
    label_city: "Birth City",
    label_pre1980: "Born before 1980? Your city's timezone may have shifted. If you know your exact historical offset, you can verify it here.",
    label_wishes: "2027 Intentions (Select all that apply)",
    wish_career: "Career & Work",
    wish_wealth: "Wealth & Finances",
    wish_health: "Health & Wellbeing",
    wish_relationship: "Relationships & Family",
    wish_growth: "Personal Growth",
    btn_reveal: "Reveal 2027 Fortune",
    btn_back: "Back",
    btn_copy: "Copy Text for WhatsApp",
    btn_save_png: "Save Image",
    btn_share: "Share",
    btn_restart: "Restart",
    label_privacy: "Hide Personal Details Before Sharing",
    label_master_nuance: "Master's Nuance: What if my birth hour was different?",
    label_hetu_title: "Suggested Balancing Elements",
    label_lucky_numbers: "Lucky Numbers",
    label_lucky_colors: "Lucky Colors",
    label_lucky_direction: "Direction",
    hetu_balanced_title: "Five-Element Harmony Overview",
    hetu_balanced_desc: "Your chart is beautifully balanced. All five elements circulate harmoniously in 2027, so no specific element is forced.",
    label_solar_time_tip: "ℹ️ A Note on Solar Time",
    solar_time_tooltip: "This app uses your birth city's standard local clock time for consistency across all guests. If you know your True Solar Time differs by more than 30 minutes (e.g., Singapore is 103.82°E vs. the 120°E standard meridian), you may manually adjust your birth hour above.",
    btn_install_pwa: "Save App to Home Screen",
    nuance_alt_no_jie: "On this date, the Sun does not cross a Solar Term, so the Year, Month, and Day pillars are identical before and after 23:00 except for the Day-pillar rollover at 23:00 itself.",
    nuance_alt_with_jie: "On this date, a Solar Term occurs mid-day. Your pillars may differ depending on whether you were born before or after that moment.",
    strong_label: "Vibrant & Self-Directed",
    weak_label: "Receptive & Adaptable",
    balanced_label: "Harmonious & Fluid",
    score_desc: "support score.",
    chart_year: "Year",
    chart_month: "Month",
    chart_day: "Day",
    chart_hour: "Hour",
    unknown: "Unknown",
    zodiac_std: "Standard year. Focus on your personal BaZi dynamics.",
    zodiac_horse: "Horse: Six Harmony. Supportive partnerships and smoother collaboration.",
    zodiac_ox: "Ox: Six Clash. Dynamic movement and proactive adaptation.",
    zodiac_rat: "Rat: Six Harm. Subtle friction requiring patience and clarity.",
    zodiac_dog: "Dog: Partial Punishment. A gentle reminder for patience and humility.",
    annual_prefix: "2027 is the Ding-Wei (Yin Fire Goat) year. "
  },
  zh: {
    welcome_title: "2027 丁未火羊年八字生肖运程馆",
    welcome_subtitle: "一个充满文化敬意与喜庆氛围的网页应用，为您呈献2027年运程解析。",
    btn_start: "开始排盘",
    label_calendar: "历法",
    calendar_gregorian: "公历",
    calendar_lunar: "农历",
    label_date: "出生日期",
    label_leap_month: "这是闰月吗？",
    label_time: "出生时辰",
    label_time_unknown: "未知出生时辰",
    label_gender: "性别 (用于大运排盘)",
    opt_male: "男",
    opt_female: "女",
    opt_skip: "跳过 / 不愿透露",
    label_city: "出生城市",
    label_pre1980: "1980年前出生？您所在城市的时区可能已发生变化。若您知道确切的历史时区偏移，可在此核实。",
    label_wishes: "2027 年祈愿 (可多选)",
    wish_career: "事业与工作",
    wish_wealth: "财富与财务",
    wish_health: "健康与身心",
    wish_relationship: "人际关系与家庭",
    wish_growth: "个人成长",
    btn_reveal: "揭秘 2027 运程",
    btn_back: "返回",
    btn_copy: "复制文字 (WhatsApp)",
    btn_save_png: "保存图片",
    btn_share: "分享",
    btn_restart: "重新开始",
    label_privacy: "分享前隐藏出生信息",
    label_master_nuance: "大师补充：若出生时辰不同有何变化？",
    label_hetu_title: "参考调和五行",
    label_lucky_numbers: "幸运数字",
    label_lucky_colors: "幸运颜色",
    label_lucky_direction: "方位",
    hetu_balanced_title: "五行平和参考",
    hetu_balanced_desc: "您的命盘五行平和，2027年五行流通顺畅，无需强行补充特定元素。",
    label_solar_time_tip: "ℹ️ 关于真太阳时",
    solar_time_tooltip: "本应用统一使用出生城市的标准本地时钟时间，以保证所有宾客数据一致。如果您确知自己的真太阳时与标准本地时间相差超过 30 分钟（例如新加坡位于东经 103.82°，而标准经线为东经 120°），可手动调整上方的出生时辰。",
    btn_install_pwa: "保存至手机主屏幕",
    nuance_alt_no_jie: "此日期太阳未跨越节气，故 23:00 前后除日柱于 23:00 翻篇外，其余柱相同。",
    nuance_alt_with_jie: "此日期有节气于白昼交节，出生时辰在节气前后可能导致四柱不同。",
    strong_label: "身强·蓄势待发",
    weak_label: "身弱·借势纳福",
    balanced_label: "中和·圆融通达",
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

const HETU_MAP = {
  en: {
    water: { numbers: "1, 6", colors: "Blue, Navy, Black", direction: "North" },
    fire:  { numbers: "2, 7", colors: "Red, Coral, Purple", direction: "South" },
    wood:  { numbers: "3, 8", colors: "Green, Teal, Emerald", direction: "East" },
    metal: { numbers: "4, 9", colors: "White, Gold, Silver", direction: "West" },
    earth: { numbers: "5, 10", colors: "Yellow, Ochre, Warm Beige", direction: "Center, Southwest, Northeast" }
  },
  zh: {
    water: { numbers: "1、6", colors: "蓝色、深蓝、玄黑", direction: "正北" },
    fire:  { numbers: "2、7", colors: "红色、珊瑚红、紫色", direction: "正南" },
    wood:  { numbers: "3、8", colors: "绿色、青色、翠绿", direction: "正东" },
    metal: { numbers: "4、9", colors: "白色、金色、银色", direction: "正西" },
    earth: { numbers: "5、10", colors: "黄色、赭石、暖米色", direction: "中央、西南、东北" }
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
    ding_bal: { title: "Ding Fire (Balanced)", description: "Your Ding Fire is perfectly aligned. You bring clarity and comfort to any space, navigating 2027 with calm and focused intention." },
    wu_strong: { title: "Wu Earth (Strong)", description: "As a strong Wu Earth, you are a towering mountain. 2027's Fire energy warms your soil, giving you the stability to support others and manifest your goals." },
    wu_weak: { title: "Wu Earth (Weak)", description: "As a gentle Wu Earth, you thrive with warmth. 2027 invites you to build your foundations steadily and trust your inner resilience." },
    wu_bal: { title: "Wu Earth (Balanced)", description: "Your Wu Earth is beautifully grounded. You provide a calm, steady presence in 2027, easily weathering life's changes." },
    ji_strong: { title: "Ji Earth (Strong)", description: "As a strong Ji Earth, you are rich and fertile soil. 2027 is a year for cultivating your ideas and nurturing meaningful projects." },
    ji_weak: { title: "Ji Earth (Weak)", description: "As a delicate Ji Earth, you need gentle tending. 2027 encourages you to prioritize self-care and surround yourself with supportive people." },
    ji_bal: { title: "Ji Earth (Balanced)", description: "Your Ji Earth is perfectly composed. You bring harmony and nourishment to your relationships and endeavors in 2027." },
    geng_strong: { title: "Geng Metal (Strong)", description: "As a strong Geng Metal, you are a forged sword. 2027's Fire refines your edge, helping you cut through obstacles with precision and purpose." },
    geng_weak: { title: "Geng Metal (Weak)", description: "As a gentle Geng Metal, you are unrefined ore. 2027 offers opportunities to learn, polish your skills, and discover your true strength." },
    geng_bal: { title: "Geng Metal (Balanced)", description: "Your Geng Metal is perfectly honed. You possess a clear mind and a sharp intuition, navigating 2027 with decisive action." },
    xin_strong: { title: "Xin Metal (Strong)", description: "As a strong Xin Metal, you are a gleaming jewel. 2027 allows you to shine, attracting appreciation for your refined skills and attention to detail." },
    xin_weak: { title: "Xin Metal (Weak)", description: "As a delicate Xin Metal, you are a precious gem. 2027 invites you to protect your energy and focus on quality over quantity." },
    xin_bal: { title: "Xin Metal (Balanced)", description: "Your Xin Metal is beautifully polished. You bring elegance and clarity to your interactions, making 2027 a year of graceful progress." },
    ren_strong: { title: "Ren Water (Strong)", description: "As a strong Ren Water, you are a powerful river. 2027's Earth energy provides banks to direct your immense flow toward meaningful goals." },
    ren_weak: { title: "Ren Water (Weak)", description: "As a gentle Ren Water, you are a stream. 2027 encourages you to seek out the right channels to express your creativity and wisdom." },
    ren_bal: { title: "Ren Water (Balanced)", description: "Your Ren Water is perfectly navigated. You adapt fluidly to 2027's currents, moving with wisdom and ease." },
    gui_strong: { title: "Gui Water (Strong)", description: "As a strong Gui Water, you are a deep ocean. 2027 invites you to explore your vast inner depths and support others with your abundant wisdom." },
    gui_weak: { title: "Gui Water (Weak)", description: "As a delicate Gui Water, you are morning mist. 2027 invites you to conserve your energy and seek clarity in peaceful, nurturing environments." },
    gui_bal: { title: "Gui Water (Balanced)", description: "Your Gui Water is perfectly clear. You possess a quiet, intuitive power that allows you to gently influence and nourish your surroundings." }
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
    ding_bal: { title: "丁火·中和", description: "您的丁火命局完美对齐。您为任何空间带来清晰与舒适，以平静和专注的意图驾驭2027年。" },
    wu_strong: { title: "戊土·身强", description: "身强的戊土如同巍峨高山。2027年的火能量温暖您的土壤，赋予您稳固的基础去支撑他人并实现目标。" },
    wu_weak: { title: "戊土·身弱", description: "柔和的戊土需要温暖。2027年邀请您稳步建立基础，相信内在的韧性。" },
    wu_bal: { title: "戊土·中和", description: "您的戊土命局完美扎根。您在2027年展现出平静稳健的存在感，能轻松应对生活的变化。" },
    ji_strong: { title: "己土·身强", description: "身强的己土如同肥沃的土壤。2027年是您耕耘思想、培育有意义项目的一年。" },
    ji_weak: { title: "己土·身弱", description: "柔弱的己土需要悉心照料。2027年鼓励您优先自我照顾，并与支持您的人为伴。" },
    ji_bal: { title: "己土·中和", description: "您的己土命局恰如其分。2027年，您为人际关系和事业带来和谐与滋养。" },
    geng_strong: { title: "庚金·身强", description: "身强的庚金如同锻造的利剑。2027年的火淬炼您的锋芒，助您以精准和目标斩断障碍。" },
    geng_weak: { title: "庚金·身弱", description: "柔和的庚金是未提炼的矿石。2027年提供机会让您学习、打磨技能，发现真正的力量。" },
    geng_bal: { title: "庚金·中和", description: "您的庚金命局完美打磨。您头脑清晰、直觉敏锐，以果断的行动驾驭2027年。" },
    xin_strong: { title: "辛金·身强", description: "身强的辛金如同闪耀的珠宝。2027年让您绽放光芒，以精致的技能和对细节的关注获得赏识。" },
    xin_weak: { title: "辛金·身弱", description: "柔弱的辛金是珍贵的宝石。2027年邀请您保护能量，注重质量而非数量。" },
    xin_bal: { title: "辛金·中和", description: "您的辛金命局光彩夺目。您在人际互动中带来优雅与清晰，让2027年成为优雅进步的一年。" },
    ren_strong: { title: "壬水·身强", description: "身强的壬水如同奔腾的江河。2027年的土能量为您的浩瀚水流提供堤岸，引导您走向有意义的目标。" },
    ren_weak: { title: "壬水·身弱", description: "柔和的壬水是涓涓细流。2027年鼓励您寻找正确的渠道，表达您的创造力与智慧。" },
    ren_bal: { title: "壬水·中和", description: "您的壬水命局完美导航。您从容顺应2027年的水流，以智慧与从容前行。" },
    gui_strong: { title: "癸水·身强", description: "身强的癸水如同深邃的海洋。2027年邀请您探索内在的深渊，以丰沛的智慧支持他人。" },
    gui_weak: { title: "癸水·身弱", description: "柔弱的癸水是清晨的薄雾。2027年邀请您保存能量，在宁静、滋养的环境中寻求清晰。" },
    gui_bal: { title: "癸水·中和", description: "您的癸水命局清澈透明。您拥有静谧的直觉力量，能温柔地影响并滋养周围的环境。" }
  }
};

const ZODIAC_PROFILES = {
  en: {
    ox: { title: "Ox", description: "Dynamic movement, change in routine or travel, and proactive adaptation are highlighted in 2027." },
    horse: { title: "Horse", description: "Supportive partnerships, smoother collaboration, and mutual assistance." },
    rat: { title: "Rat", description: "Subtle friction or miscommunication requiring patience and clarity." },
    dog: { title: "Dog", description: "A gentle reminder for patience, humility, and avoiding unnecessary overthinking." }
  },
  zh: {
    ox: { title: "生肖牛", description: "2027年强调动态的变动、常规或旅行的改变，以及主动适应。" },
    horse: { title: "生肖马", description: "利于合作与互助，人际关系顺遂，相互扶持。" },
    rat: { title: "生肖鼠", description: "易有细微摩擦或沟通不畅，需耐心与清晰。" },
    dog: { title: "生肖狗", description: "温和提醒您保持耐心与谦虚，避免过度思虑。" }
  }
};

const LUCK_PILLAR_PROFILES = {
  en: {
    wood: { title: "Wood Luck Pillar", description: "A cycle of growth, expansion, and new beginnings. Your energy is directed toward creativity and establishing roots." },
    fire: { title: "Fire Luck Pillar", description: "A cycle of visibility, passion, and recognition. Your energy is directed toward expression, leadership, and shining brightly." },
    earth: { title: "Earth Luck Pillar", description: "A cycle of stability, grounding, and consolidation. Your energy is directed toward building solid foundations and nurturing relationships." },
    metal: { title: "Metal Luck Pillar", description: "A cycle of refinement, discipline, and decisive action. Your energy is directed toward cutting away the unnecessary and achieving clarity." },
    water: { title: "Water Luck Pillar", description: "A cycle of wisdom, flow, and deep reflection. Your energy is directed toward adaptability, intuition, and inner growth." }
  },
  zh: {
    wood: { title: "木运", description: "成长、扩张与新开始的周期。您的能量将导向创造力与根基的建立。" },
    fire: { title: "火运", description: "展现、热情与认可的周期。您的能量将导向表达、领导力与光芒四射。" },
    earth: { title: "土运", description: "稳定、扎根与巩固的周期。您的能量将导向建立坚实基础与滋养关系。" },
    metal: { title: "金运", description: "精炼、自律与果断行动的周期。您的能量将导向摒弃多余，追求清晰。" },
    water: { title: "水运", description: "智慧、流动与深度反思的周期。您的能量将导向适应力、直觉与内在成长。" }
  }
};

const ANNUAL_2027 = {
  en: {
    jia: "The Ding Fire interacts with your Jia Wood as the 'Eating God'. This is a fantastic year for creative expression, enjoying life, and fruitful output.",
    yi: "The Ding Fire interacts with your Yi Wood as the 'Hurting Officer'. Expect a year of sharp insights, dynamic changes, and the urge to break free from routine.",
    bing: "The Ding Fire interacts with your Bing Fire as 'Rob Wealth'. Watch your finances, but you will find immense support from peers and siblings.",
    ding: "The Ding Fire interacts with your Ding Fire as a 'Friend'. A year of self-discovery, self-reliance, and standing your ground alongside supportive friends.",
    wu: "The Ding Fire interacts with your Wu Earth as an 'Indirect Resource'. Unconventional wisdom, sudden flashes of insight, and deep spiritual or academic focus are highlighted.",
    ji: "The Ding Fire interacts with your Ji Earth as a 'Direct Resource'. A supportive year for learning, receiving mentorship, and building strong documentation or credentials.",
    geng: "The Ding Fire interacts with your Geng Metal as a 'Direct Officer'. This is a year of career advancement, taking on responsibility, and structured authority.",
    xin: "The Ding Fire interacts with your Xin Metal as 'Seven Killings'. Expect pressure, dynamic challenges, and the opportunity to prove your immense resilience.",
    ren: "The Ding Fire interacts with your Ren Water as 'Direct Wealth'. Focus on steady income, practical results, and making long-term financial plans.",
    gui: "The Ding Fire interacts with your Gui Water as 'Indirect Wealth'. Opportunities for unexpected gains, business ventures, or windfalls may appear."
  },
  zh: {
    jia: "丁火对于甲木日主是「食神」。这是极佳的年份，适合发挥创造力、享受生活并取得丰硕成果。",
    yi: "丁火对于乙木日主是「伤官」。期待充满敏锐洞察、动态变化以及渴望打破常规的一年。",
    bing: "丁火对于丙火日主是「劫财」。需注意财务，但您会得到同辈及兄弟姐妹的巨大支持。",
    ding: "丁火对于丁火日主是「比肩」。适合自我发现、自立自强，并与支持您的朋友并肩前行。",
    wu: "丁火对于戊土日主是「偏印」。非传统的智慧、突如其来的灵感，以及深层的精神或学术专注将大放异彩。",
    ji: "丁火对于己土日主是「正印」。这是适合学习、接受指导，以及建立强大证明或资历的支持性年份。",
    geng: "丁火对于庚金日主是「正官」。这是职业晋升、承担责任和建立结构化权威的一年。",
    xin: "丁火对于辛金日主是「七杀」。期待压力、动态的挑战，以及证明您强大韧性的机会。",
    ren: "丁火对于壬水日主是「正财」。专注于稳定收入、实际结果以及制定长期财务计划。",
    gui: "丁火对于癸水日主是「偏财」。可能会出现意外收益、商业投资或意外之财的机会。"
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

function getDynamicWish(dayElement, wishKey, lang) {
  const wishes = WISH_GUIDANCE[lang][wishKey];
  if (!wishes) return "";
  return wishes.guidance;
}
