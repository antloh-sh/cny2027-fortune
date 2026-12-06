// data/forecasts.js
// PDD Section 16: Modular bilingual content tables
// Stage 2.2 rewrite — corrects Ten Gods, completes Zodiac, rebuilds WISH_GUIDANCE
// as 5 life areas × 10 Day Masters with 4 sub-elements each.

// ============================================================
// UI_TEXT — interface strings
// ============================================================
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
    label_hetu_title: "Traditional Five-Element Associations",
    label_lucky_numbers: "Lucky Numbers",
    label_lucky_colors: "Lucky Colors",
    label_lucky_direction: "Direction",
    hetu_balanced_title: "Five-Element Harmony Overview",
    hetu_balanced_desc: "Your chart is beautifully balanced. All five elements circulate harmoniously in 2027, so no specific element is emphasized. The numbers, colors and directions below are shared as cultural associations for festive interest.",
    hetu_cultural_note: "These are traditional symbolic associations offered for cultural interest and celebration — not a guarantee of good fortune.",
    label_solar_time_tip: "ℹ️ A Note on Solar Time",
    solar_time_tooltip: "This app uses your birth city's standard local clock time for consistency across all guests. If you know your True Solar Time differs by more than 30 minutes (e.g., Singapore is 103.82°E vs. the 120°E standard meridian), you may manually adjust your birth hour above.",
    btn_install_pwa: "Save App to Home Screen",
    nuance_alt_no_jie: "On this date, the Sun does not cross a Solar Term, so the Year, Month, and Day pillars are identical before and after 23:00 except for the Day-pillar rollover at 23:00 itself.",
    nuance_alt_with_jie: "On this date, a Solar Term occurs mid-day. Your pillars may differ depending on whether you were born before or after that moment.",
    strong_label: "Vibrant & Self-Directed",
    weak_label: "Receptive & Adaptable",
    balanced_label: "Harmonious & Fluid",
    uncertain_label: "Poised & Adaptable",
    score_desc: "support score.",
    chart_year: "Year",
    chart_month: "Month",
    chart_day: "Day",
    chart_hour: "Hour",
    unknown: "Unknown",
    annual_prefix: "2027 is the Ding-Wei (Yin Fire Goat) year. ",
    // New section titles for Stage 3
    title_overview: "Personal BaZi Overview",
    title_annual: "2027 Annual Outlook",
    title_career: "Career & Work",
    title_wealth: "Wealth & Finances",
    title_health: "Health & Wellbeing",
    title_relationship: "Relationships & Family",
    title_growth: "Personal Growth",
    label_opportunities: "Opportunities",
    label_cautions: "Things to watch",
    label_guidance: "Practical guidance",
    label_day_master_essence: "Your Day Master",
    label_strength_note: "Note: This simplified strength reference is a heuristic guide, not a classical structural determination.",
    label_uncertain_note: "Because your birth hour is unknown, your chart could fall into more than one strength category. The reading below reflects the most likely interpretation.",
    // Luck pillar status messages
    luck_ok: "Your current 2027 Luck Pillar is",
    luck_transition: "A Luck Pillar transition occurs in",
    luck_suppressed: "Luck Pillar forecast is provisional and will be enhanced in a future version.",
    luck_unknown_time_note: "Birth time unknown — Luck Pillar is a range and cannot be calculated reliably.",
    // Zodiac disclaimer
    zodiac_broad_label: "Broad annual overview based on your birth-year animal — not a personalized BaZi reading.",    
    zodiac_disclaimer: "The Zodiac forecast is a broad annual overview based on your birth-year branch. Your full BaZi chart provides additional context."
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
    label_hetu_title: "传统五行文化象征",
    label_lucky_numbers: "幸运数字",
    label_lucky_colors: "幸运颜色",
    label_lucky_direction: "方位",
    hetu_balanced_title: "五行平和参考",
    hetu_balanced_desc: "您的命盘五行平和，2027年五行流通顺畅，无需强调特定元素。以下数字、颜色与方位仅作为文化象征分享，供节日娱乐参考。",
    hetu_cultural_note: "这些仅为传统象征性的文化联想，供节日趣味与庆祝之用，并非好运的保证。",
    label_solar_time_tip: "ℹ️ 关于真太阳时",
    solar_time_tooltip: "本应用统一使用出生城市的标准本地时钟时间，以保证所有宾客数据一致。如果您确知自己的真太阳时与标准本地时间相差超过 30 分钟（例如新加坡位于东经 103.82°，而标准经线为东经 120°），可手动调整上方的出生时辰。",
    btn_install_pwa: "保存至手机主屏幕",
    nuance_alt_no_jie: "此日期太阳未跨越节气，故 23:00 前后除日柱于 23:00 翻篇外，其余柱相同。",
    nuance_alt_with_jie: "此日期有节气于白昼交节，出生时辰在节气前后可能导致四柱不同。",
    strong_label: "身强·蓄势待发",
    weak_label: "身弱·借势纳福",
    balanced_label: "中和·圆融通达",
    uncertain_label: "从容·灵活应变",
    score_desc: "支持分数。",
    chart_year: "年柱",
    chart_month: "月柱",
    chart_day: "日柱",
    chart_hour: "时柱",
    unknown: "未知",
    annual_prefix: "2027年是丁未火羊年。",
    title_overview: "个人八字概述",
    title_annual: "2027 流年运势",
    title_career: "事业与工作",
    title_wealth: "财富与财务",
    title_health: "健康与身心",
    title_relationship: "人际关系与家庭",
    title_growth: "个人成长",
    label_opportunities: "机遇",
    label_cautions: "注意事项",
    label_guidance: "实用建议",
    label_day_master_essence: "您的日主",
    label_strength_note: "说明：本简化旺衰评分仅为启发式参考，并非传统格局的最终判定。",
    label_uncertain_note: "由于您的出生时辰未知，命局可能落入多种旺衰类别。以下解读反映最可能的诠释。",
    luck_ok: "您 2027 年的大运为",
    luck_transition: "大运交接发生于",
    luck_suppressed: "大运预测为暂定版本，未来版本将进一步优化。",
    luck_unknown_time_note: "出生时辰未知 — 大运为一个区间，无法可靠计算。",
    zodiac_broad_label: "基于出生生肖的年度概览 — 并非个人化八字解读。",    
    zodiac_disclaimer: "生肖运势为基于出生年地支的年度概览。完整八字命盘提供更多背景信息。"
  }
};

const BRANCH_INTERACTIONS = {
  en: {
    clash: {
      title: "Dynamic Movement (Clash with 2027 Goat)",
      text: "Your chart contains an Ox, which forms a Clash with the 2027 Goat. This emphasizes movement, change, and adaptation. It is a year for breaking old routines and proactively shifting direction, not a year for forcing things to stay the same."
    },
    harmony: {
      title: "Supportive Partnerships (Harmony with 2027 Goat)",
      text: "Your chart contains a Horse, which forms a Six Harmony with the 2027 Goat. This brings favorable relationship energy, smooth collaboration, and mutual assistance. It is an excellent year for teamwork and strengthening bonds."
    },
    harm: {
      title: "Mindful Communication (Harm with 2027 Goat)",
      text: "Your chart contains a Rat, which forms a Six Harm with the 2027 Goat. This can bring subtle friction or miscommunication. It is a year to be extra clear in your words, slow down before reacting, and avoid assumptions."
    },
    punishment: {
      title: "Patience & Humility (Partial Punishment with 2027 Goat)",
      text: "Your chart contains a Dog, which forms one component of the Earth Punishment with the 2027 Goat. This is traditionally a gentle reminder for patience, humility, and avoiding unnecessary overthinking. Approach complex situations with calm rather than over-analyzing."
    },
    partial_harmony: {
      title: "Growth & Creativity (Partial Wood Harmony with 2027 Goat)",
      text: "Your chart contains a Rabbit or Pig, which forms a partial Wood Harmony with the 2027 Goat. This is a supportive year for growth-oriented pursuits, learning, creativity, and relationships that nourish you."
    },
    same_year: {
      title: "Ben Ming Nian (Same Year as 2027 Goat)",
      text: "Your year of birth is the Goat, making 2027 your Ben Ming Nian. This is traditionally associated with heightened visibility, fresh starts, and the need for mindful self-care. Keep a steady pace, avoid overcommitting, and be kind to yourself during transitions."
    },
    neutral: {
      title: "Steady & Independent (Neutral with 2027 Goat)",
      text: "Your chart contains a Tiger, Dragon, Snake, Monkey, or Rooster. There is no major direct clash or harmony with the 2027 Goat. Your annual outlook depends primarily on your full BaZi chart rather than this branch alone. Focus on your personal dynamics."
    }
  },
  zh: {
    clash: {
      title: "动态与变动 (与流年羊相冲)",
      text: "您的命局包含牛，与2027年的羊形成丑未冲。这强调了变动、改变与适应。这是打破旧有常规、主动转变方向的一年，而不是强迫事物维持原状的一年。"
    },
    harmony: {
      title: "和谐与互助 (与流年羊相合)",
      text: "您的命局包含马，与2027年的羊形成午未六合。这带来了良好的人际能量、顺畅的合作与相互支持。这是利于团队协作与巩固人际关系的极佳年份。"
    },
    harm: {
      title: "谨言慎行 (与流年羊相害)",
      text: "您的命局包含鼠，与2027年的羊形成子未六害。这可能会带来细微的摩擦或沟通不畅。这一年您的言辞需要格外清晰，反应之前先慢下来，并避免做过多假设。"
    },
    punishment: {
      title: "耐心与谦逊 (与流年羊相刑)",
      text: "您的命局包含狗，与2027年的羊构成三刑的其中一个组成部分。传统上这是对耐心、谦逊和避免过度思虑的温和提醒。以平静的心态面对复杂的局面，避免过度分析。"
    },
    partial_harmony: {
      title: "成长与创造力 (与流年羊半合)",
      text: "您的命局包含兔或猪，与2027年的羊形成半合木局。这是支持成长、学习、创造力以及滋养您的人际关系的有利年份。"
    },
    same_year: {
      title: "本命年 (与流年羊同岁)",
      text: "您的出生年份为羊，这意味着2027年是您的本命年。传统上与关注度提升、新的开始以及需要自我关爱相关。保持稳定的步伐，避免过度承诺，并在过渡期善待自己。"
    },
    neutral: {
      title: "平稳与独立 (与流年羊平和)",
      text: "您的命局包含虎、龙、蛇、猴或鸡。与2027年的羊没有直接的冲合关系。您的年度运势主要取决于完整的八字命盘，而非单一的生肖。请专注于个人动态。"
    }
  }
};

// ============================================================
// HETU_MAP — Traditional Five-Element cultural associations
// ============================================================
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

// ============================================================
// TEN_GOD_MEANINGS — what each Ten God means practically
// (New in Stage 2.2, needed for the Personal BaZi Overview section)
// ============================================================
const TEN_GOD_MEANINGS = {
  en: {
    friend:           "Companion and peer energy — self-reliance, independence, and support from friends and equals.",
    robwealth:        "Competitive or shared wealth — dynamic peer relationships, but watch for financial overreach.",
    eatinggod:        "Creative expression and enjoyment — a natural flow of output, generosity, and artistry.",
    hurtingofficer:   "Sharp insight and innovation — the urge to express, reform, and break free from convention.",
    directwealth:     "Steady income and practical results — focus on long-term stability and earned rewards.",
    indirectwealth:   "Opportunity and expansion — unexpected gains, business ventures, and broad networks.",
    directofficer:    "Structure and responsibility — career advancement, discipline, and legitimate authority.",
    sevenkillings:    "Pressure and dynamic challenge — resilience, strategy, and proving your strength under fire.",
    directresource:   "Supportive learning — mentorship, documentation, credentials, and steady nourishment.",
    indirectresource: "Unconventional wisdom — flashes of insight, spiritual studies, and intuitive learning."
  },
  zh: {
    friend:           "同伴与同辈能量——自立、独立，以及来自朋友与同辈的支持。",
    robwealth:        "竞争或共享的财富——同辈关系活跃，但需留意财务过度。",
    eatinggod:        "创造性的表达与享受——自然的输出、慷慨与艺术感。",
    hurtingofficer:   "敏锐洞察与创新——渴望表达、改革，并打破常规。",
    directwealth:     "稳定收入与实际成果——专注于长期稳定与应得的回报。",
    indirectwealth:   "机遇与扩展——意外之财、商业投资与广泛人脉。",
    directofficer:    "结构性与责任感——事业晋升、自律与正当权威。",
    indirectresource: "非传统的智慧——灵光乍现、灵性学习与直觉式的学习。",
    sevenkillings:    "压力与动态挑战——韧性、策略，并在压力下证明自身实力。",
    directresource:   "支持性的学习——导师指导、文档、资历与稳定滋养。"
  }
};

// ============================================================
// BAZI_PROFILES — 30 Day Master profiles with "essence" added
// (essence = what the Day Master represents; description = how it applies
// to 2027 specifically)
// ============================================================
const BAZI_PROFILES = {
  en: {
    jia_strong: { title: "Jia Wood (Strong)", essence: "Jia Wood is like a towering tree — ambitious, resilient, and forward-growing. You naturally take the long view.", description: "As a strong Jia Wood, you are like a mighty oak. 2027's Fire Goat energy is perfect for channeling your immense drive into creative output and leadership. Your strength allows you to act decisively, but be mindful not to overwhelm those around you with your intensity." },
    jia_weak: { title: "Jia Wood (Weak)", essence: "Jia Wood is like a towering tree — ambitious, resilient, and forward-growing.", description: "As a gentle Jia Wood, you thrive with support. 2027 invites you to seek partnerships and nurture your roots before reaching for the sky. Your sensitivity is a strength — use it to build alliances rather than standing alone." },
    jia_bal: { title: "Jia Wood (Balanced)", essence: "Jia Wood is like a towering tree — ambitious, resilient, and forward-growing.", description: "Your Jia Wood is beautifully balanced. You can adapt to 2027's changing rhythms with grace, neither overextending nor holding back. This is a year for steady progress and measured ambition." },
    jia_uncertain: { title: "Jia Wood (Uncertain)", essence: "Jia Wood is like a towering tree — ambitious, resilient, and forward-growing.", description: "Your birth hour is unknown, so your strength falls into an uncertain range. Your Jia Wood nature is strong in essence — approach 2027 with flexibility and you will find your footing regardless of your final classification." },
    yi_strong: { title: "Yi Wood (Strong)", essence: "Yi Wood is like a climbing vine — flexible, resourceful, and quietly determined. You thrive by adapting to whatever structure surrounds you.", description: "As a strong Yi Wood, you are resilient like a vine. 2027's warm climate helps you climb higher and expand your reach. Use your versatility to navigate complex situations, but don't forget to rest between climbs." },
    yi_weak: { title: "Yi Wood (Weak)", essence: "Yi Wood is like a climbing vine — flexible, resourceful, and quietly determined.", description: "As a delicate Yi Wood, you flourish in the right environment. 2027 encourages you to find your niche and grow steadily. Seek mentors and supportive communities — you bloom best when planted where you're understood." },
    yi_bal: { title: "Yi Wood (Balanced)", essence: "Yi Wood is like a climbing vine — flexible, resourceful, and quietly determined.", description: "Your Yi Wood is perfectly poised. You can weave through 2027's challenges with flexibility and quiet strength. Trust your ability to find a way through — it rarely fails you." },
    yi_uncertain: { title: "Yi Wood (Uncertain)", essence: "Yi Wood is like a climbing vine — flexible, resourceful, and quietly determined.", description: "With your birth hour unknown, your Yi Wood may sit in either a supportive or challenging structure. Approach 2027 with the vine's adaptability — you will find the right support through observation." },
    bing_strong: { title: "Bing Fire (Strong)", essence: "Bing Fire is the Sun itself — radiant, generous, and illuminating. You warm everyone in your presence and shine brightest in the open.", description: "As a strong Bing Fire, you are a brilliant sun. 2027 allows you to shine brightly, illuminating the path for others and leading with warmth. Your generosity is a gift — just remember the Sun also needs to rest." },
    bing_weak: { title: "Bing Fire (Weak)", essence: "Bing Fire is the Sun itself — radiant, generous, and illuminating.", description: "As a gentle Bing Fire, your warmth is subtle. 2027 invites you to conserve your energy and focus on meaningful connections rather than burning out. Small, consistent light often travels further than a sudden flare." },
    bing_bal: { title: "Bing Fire (Balanced)", essence: "Bing Fire is the Sun itself — radiant, generous, and illuminating.", description: "Your Bing Fire is beautifully balanced. You radiate just the right amount of warmth and light, naturally attracting positive energy in 2027. This is a year for authentic presence, not performance." },
    bing_uncertain: { title: "Bing Fire (Uncertain)", essence: "Bing Fire is the Sun itself — radiant, generous, and illuminating.", description: "Your Bing Fire essence remains warm and generous, though your chart's structure is uncertain. In 2027, let your light lead the way — your natural radiance will attract the right people and opportunities." },
    ding_strong: { title: "Ding Fire (Strong)", essence: "Ding Fire is a guiding flame — intimate, focused, and illuminating. You bring clarity to those who gather near, and your light is steady rather than dramatic.", description: "As a strong Ding Fire, you are a guiding flame. 2027 is a year for you to focus your inner light on specific goals and inspire those around you. Your quiet intensity can light up an entire room — trust it." },
    ding_weak: { title: "Ding Fire (Weak)", essence: "Ding Fire is a guiding flame — intimate, focused, and illuminating.", description: "As a gentle Ding Fire, you are like a candle. 2027 invites you to protect your spark, seeking supportive environments where your light can grow. You do not need to illuminate a stadium — the right handful of people will always find you." },
    ding_bal: { title: "Ding Fire (Balanced)", essence: "Ding Fire is a guiding flame — intimate, focused, and illuminating.", description: "Your Ding Fire is perfectly aligned. You bring clarity and comfort to any space, navigating 2027 with calm and focused intention. Your presence is a stabilizing force for others." },
    ding_uncertain: { title: "Ding Fire (Uncertain)", essence: "Ding Fire is a guiding flame — intimate, focused, and illuminating.", description: "Your Ding Fire essence remains steady despite the unknown hour. In 2027, focus on what's clearly in front of you — small acts of clarity will compound into something meaningful." },
    wu_strong: { title: "Wu Earth (Strong)", essence: "Wu Earth is a towering mountain — stable, reliable, and deeply grounded. Others naturally lean on you, and you carry weight without complaint.", description: "As a strong Wu Earth, you are a towering mountain. 2027's Fire energy warms your soil, giving you the stability to support others and manifest your goals. Remember that even mountains benefit from tending their own inner soil." },
    wu_weak: { title: "Wu Earth (Weak)", essence: "Wu Earth is a towering mountain — stable, reliable, and deeply grounded.", description: "As a gentle Wu Earth, you thrive with warmth. 2027 invites you to build your foundations steadily and trust your inner resilience. You don't need to be the biggest mountain — even foothills offer shelter." },
    wu_bal: { title: "Wu Earth (Balanced)", essence: "Wu Earth is a towering mountain — stable, reliable, and deeply grounded.", description: "Your Wu Earth is beautifully grounded. You provide a calm, steady presence in 2027, easily weathering life's changes. Those around you feel safer because you are here." },
    wu_uncertain: { title: "Wu Earth (Uncertain)", essence: "Wu Earth is a towering mountain — stable, reliable, and deeply grounded.", description: "Your Wu Earth essence remains stable even without the hour. In 2027, trust your reliable nature — let others come to you, and you will not be disappointed." },
    ji_strong: { title: "Ji Earth (Strong)", essence: "Ji Earth is rich, fertile soil — nurturing, receptive, and quietly generative. Life springs up from where you are.", description: "As a strong Ji Earth, you are rich and fertile soil. 2027 is a year for cultivating your ideas and nurturing meaningful projects. Your patience and warmth allow others to grow — just don't forget to plant something for yourself too." },
    ji_weak: { title: "Ji Earth (Weak)", essence: "Ji Earth is rich, fertile soil — nurturing, receptive, and quietly generative.", description: "As a delicate Ji Earth, you need gentle tending. 2027 encourages you to prioritize self-care and surround yourself with supportive people. Your fertility is not diminished by needing care — it is enhanced by it." },
    ji_bal: { title: "Ji Earth (Balanced)", essence: "Ji Earth is rich, fertile soil — nurturing, receptive, and quietly generative.", description: "Your Ji Earth is perfectly composed. You bring harmony and nourishment to your relationships and endeavors in 2027. This is a fertile year for what you choose to cultivate." },
    ji_uncertain: { title: "Ji Earth (Uncertain)", essence: "Ji Earth is rich, fertile soil — nurturing, receptive, and quietly generative.", description: "Your Ji Earth nature remains nurturing, regardless of the hour. In 2027, plant what you love — your soil will do the rest, even when the exact structure is unclear." },
    geng_strong: { title: "Geng Metal (Strong)", essence: "Geng Metal is a forged blade — decisive, direct, and unyielding in pursuit of what's right. You cut through confusion.", description: "As a strong Geng Metal, you are a forged sword. 2027's Fire refines your edge, helping you cut through obstacles with precision and purpose. Choose your targets wisely — your blade is sharp." },
    geng_weak: { title: "Geng Metal (Weak)", essence: "Geng Metal is a forged blade — decisive, direct, and unyielding in pursuit of what's right.", description: "As a gentle Geng Metal, you are unrefined ore. 2027 offers opportunities to learn, polish your skills, and discover your true strength. The refinement is the point — don't rush the process." },
    geng_bal: { title: "Geng Metal (Balanced)", essence: "Geng Metal is a forged blade — decisive, direct, and unyielding in pursuit of what's right.", description: "Your Geng Metal is perfectly honed. You possess a clear mind and a sharp intuition, navigating 2027 with decisive action. Trust your judgment — it is well-forged." },
    geng_uncertain: { title: "Geng Metal (Uncertain)", essence: "Geng Metal is a forged blade — decisive, direct, and unyielding in pursuit of what's right.", description: "Your Geng Metal essence is clear even if the hour is unknown. In 2027, let decisive action guide you — you can refine the details as you go." },
    xin_strong: { title: "Xin Metal (Strong)", essence: "Xin Metal is a precious jewel — refined, elegant, and detail-oriented. Your value lies in precision and beauty.", description: "As a strong Xin Metal, you are a gleaming jewel. 2027 allows you to shine, attracting appreciation for your refined skills and attention to detail. Be seen — your worth is real." },
    xin_weak: { title: "Xin Metal (Weak)", essence: "Xin Metal is a precious jewel — refined, elegant, and detail-oriented.", description: "As a delicate Xin Metal, you are a precious gem. 2027 invites you to protect your energy and focus on quality over quantity. Small and exceptional beats large and ordinary." },
    xin_bal: { title: "Xin Metal (Balanced)", essence: "Xin Metal is a precious jewel — refined, elegant, and detail-oriented.", description: "Your Xin Metal is beautifully polished. You bring elegance and clarity to your interactions, making 2027 a year of graceful progress. Precision is your gift — share it generously." },
    xin_uncertain: { title: "Xin Metal (Uncertain)", essence: "Xin Metal is a precious jewel — refined, elegant, and detail-oriented.", description: "Your Xin Metal essence shines regardless of the hour. In 2027, let quality guide you — the right details will open the right doors." },
    ren_strong: { title: "Ren Water (Strong)", essence: "Ren Water is a powerful river — flowing, expansive, and unstoppable. You move with momentum toward distant seas.", description: "As a strong Ren Water, you are a powerful river. 2027's Earth energy provides banks to direct your immense flow toward meaningful goals. Without direction, water floods; with it, water powers cities. Choose your banks." },
    ren_weak: { title: "Ren Water (Weak)", essence: "Ren Water is a powerful river — flowing, expansive, and unstoppable.", description: "As a gentle Ren Water, you are a stream. 2027 encourages you to seek out the right channels to express your creativity and wisdom. Small streams still reach the sea — the journey matters." },
    ren_bal: { title: "Ren Water (Balanced)", essence: "Ren Water is a powerful river — flowing, expansive, and unstoppable.", description: "Your Ren Water is perfectly navigated. You adapt fluidly to 2027's currents, moving with wisdom and ease. This is a year for wise flow, not forced direction." },
    ren_uncertain: { title: "Ren Water (Uncertain)", essence: "Ren Water is a powerful river — flowing, expansive, and unstoppable.", description: "Your Ren Water essence remains fluid even without the hour. In 2027, let wisdom — not urgency — guide your choices. The right channel will reveal itself." },
    gui_strong: { title: "Gui Water (Strong)", essence: "Gui Water is morning mist — soft, pervasive, and penetrating. You reach places that force cannot reach.", description: "As a strong Gui Water, you are a deep ocean. 2027 invites you to explore your vast inner depths and support others with your abundant wisdom. Still waters indeed run deep — your depth is a gift." },
    gui_weak: { title: "Gui Water (Weak)", essence: "Gui Water is morning mist — soft, pervasive, and penetrating.", description: "As a delicate Gui Water, you are morning mist. 2027 invites you to conserve your energy and seek clarity in peaceful, nurturing environments. Softness is not weakness — mist enters everywhere." },
    gui_bal: { title: "Gui Water (Balanced)", essence: "Gui Water is morning mist — soft, pervasive, and penetrating.", description: "Your Gui Water is perfectly clear. You possess a quiet, intuitive power that allows you to gently influence and nourish your surroundings. Your subtlety is your strength." },
    gui_uncertain: { title: "Gui Water (Uncertain)", essence: "Gui Water is morning mist — soft, pervasive, and penetrating.", description: "Your Gui Water essence remains penetrating and wise despite the unknown hour. In 2027, trust intuition over force — clarity will come naturally." }
  },
  zh: {
    jia_strong: { title: "甲木·身强", essence: "甲木如同参天大树——有抱负、坚韧、向上生长。您天生具有长远眼光。", description: "身强的甲木如同参天大树。2027年的火羊能量非常适合您将强大的动力转化为创造力与领导力。您的力量让您能果断行动，但请留意不要以强烈气势压过身边的人。" },
    jia_weak: { title: "甲木·身弱", essence: "甲木如同参天大树——有抱负、坚韧、向上生长。", description: "身弱的甲木需要滋养。2027年邀请您寻求合作伙伴，先稳固根基，再向天空伸展。您的敏感是一种力量——用它来建立联盟，而不是独自站立。" },
    jia_bal: { title: "甲木·中和", essence: "甲木如同参天大树——有抱负、坚韧、向上生长。", description: "您的甲木命局非常平衡。您可以优雅地适应2027年变化的节奏，既不过度扩张，也不退缩。这是稳步前行、合理施展抱负的一年。" },
    jia_uncertain: { title: "甲木·不确定", essence: "甲木如同参天大树——有抱负、坚韧、向上生长。", description: "由于出生时辰未知，您的旺衰落在不确定区间。您的甲木本质依然强大——以灵活的态度面对2027，无论最终分类如何，您都能找到立足之处。" },
    yi_strong: { title: "乙木·身强", essence: "乙木如同攀藤——灵活、机敏、悄然坚定。您善于依附结构生长。", description: "身强的乙木如同坚韧的藤蔓。2027年温暖的气候有助于您攀得更高，扩展您的触及范围。善用您的灵活性应对复杂局面，但别忘了在攀爬之间休息。" },
    yi_weak: { title: "乙木·身弱", essence: "乙木如同攀藤——灵活、机敏、悄然坚定。", description: "柔弱的乙木需要适宜的环境。2027年鼓励您找到属于自己的位置，稳步成长。寻求导师与支持性社群——您在被理解的环境中绽放得最好。" },
    yi_bal: { title: "乙木·中和", essence: "乙木如同攀藤——灵活、机敏、悄然坚定。", description: "您的乙木命局恰如其分。您能以灵活与宁静的力量，穿过2027年的种种挑战。相信自己寻找出路的能力——它很少令您失望。" },
    yi_uncertain: { title: "乙木·不确定", essence: "乙木如同攀藤——灵活、机敏、悄然坚定。", description: "由于出生时辰未知，您的乙木可能处于支持性或挑战性的结构中。以藤蔓的适应性面对2027——通过观察，您会找到合适的支撑。" },
    bing_strong: { title: "丙火·身强", essence: "丙火如同太阳——光明、慷慨、普照。您温暖身边的每一个人，在开放中最为闪耀。", description: "身强的丙火如同耀眼的太阳。2027年让您光芒四射，用温暖照亮他人的道路，引领前行。您的慷慨是一份礼物——只是记得太阳也需要休息。" },
    bing_weak: { title: "丙火·身弱", essence: "丙火如同太阳——光明、慷慨、普照。", description: "温和的丙火温暖而细腻。2027年邀请您保存能量，专注于有意义的连接，而非过度消耗。小而持续的光往往比骤然一闪走得更远。" },
    bing_bal: { title: "丙火·中和", essence: "丙火如同太阳——光明、慷慨、普照。", description: "您的丙火命局完美平衡。您散发着恰到好处的温暖与光芒，在2027年自然吸引正能量。这是真诚存在、而非表演的一年。" },
    bing_uncertain: { title: "丙火·不确定", essence: "丙火如同太阳——光明、慷慨、普照。", description: "您的丙火本质依然温暖慷慨，尽管命局结构不确定。2027年，让您的光芒引路——您的自然光辉会吸引合适的人与机会。" },
    ding_strong: { title: "丁火·身强", essence: "丁火如同指路明灯——亲切、专注、照亮。您为靠近的人带来清晰，光芒沉稳而不张扬。", description: "身强的丁火如同指路明灯。2027年是您将内心的光芒聚焦于特定目标，并启发周围人的一年。您内敛的强度可以照亮整个房间——相信它。" },
    ding_weak: { title: "丁火·身弱", essence: "丁火如同指路明灯——亲切、专注、照亮。", description: "柔弱的丁火宛如烛光。2027年邀请您保护内心的火花，寻找能助您光大的支持性环境。您无需照亮体育场——合适的一小群人总会找到您。" },
    ding_bal: { title: "丁火·中和", essence: "丁火如同指路明灯——亲切、专注、照亮。", description: "您的丁火命局完美对齐。您为任何空间带来清晰与舒适，以平静和专注的意图驾驭2027年。您的存在是稳定他人的力量。" },
    ding_uncertain: { title: "丁火·不确定", essence: "丁火如同指路明灯——亲切、专注、照亮。", description: "尽管出生时辰未知，您的丁火本质依然沉稳。2027年，专注于眼前清晰可见的事——小小的清晰之举会累积成有意义的事物。" },
    wu_strong: { title: "戊土·身强", essence: "戊土如同巍峨高山——稳定、可靠、扎根深厚。他人自然依靠您，您负重而不抱怨。", description: "身强的戊土如同巍峨高山。2027年的火能量温暖您的土壤，赋予您稳固的基础去支撑他人并实现目标。请记住，即使高山也需要照料自己内在的土壤。" },
    wu_weak: { title: "戊土·身弱", essence: "戊土如同巍峨高山——稳定、可靠、扎根深厚。", description: "柔和的戊土需要温暖。2027年邀请您稳步建立基础，相信内在的韧性。您不必是最大的山——即使是山麓，也能提供庇护。" },
    wu_bal: { title: "戊土·中和", essence: "戊土如同巍峨高山——稳定、可靠、扎根深厚。", description: "您的戊土命局完美扎根。您在2027年展现出平静稳健的存在感，能轻松应对生活的变化。因为您在这里，身边的人感到更安全。" },
    wu_uncertain: { title: "戊土·不确定", essence: "戊土如同巍峨高山——稳定、可靠、扎根深厚。", description: "即使没有时辰，您的戊土本质依然稳定。2027年，信任您可靠的本性——让他人来到您身边，您不会失望。" },
    ji_strong: { title: "己土·身强", essence: "己土如同肥沃土壤——滋养、包容、悄然孕育。生命从您所在之处萌发。", description: "身强的己土如同肥沃的土壤。2027年是您耕耘思想、培育有意义项目的一年。您的耐心与温暖让他人得以成长——只是别忘了也为自己种下些什么。" },
    ji_weak: { title: "己土·身弱", essence: "己土如同肥沃土壤——滋养、包容、悄然孕育。", description: "柔弱的己土需要悉心照料。2027年鼓励您优先自我照顾，并与支持您的人为伴。您的丰饶不会因需要照料而减少——反而因此增强。" },
    ji_bal: { title: "己土·中和", essence: "己土如同肥沃土壤——滋养、包容、悄然孕育。", description: "您的己土命局恰如其分。2027年，您为人际关系和事业带来和谐与滋养。这是您所选择耕耘之物的丰收之年。" },
    ji_uncertain: { title: "己土·不确定", essence: "己土如同肥沃土壤——滋养、包容、悄然孕育。", description: "无论时辰如何，您的己土本质依然滋养。2027年，种下您所爱之物——即使确切结构未明，您的土壤会完成其余的一切。" },
    geng_strong: { title: "庚金·身强", essence: "庚金如同锻造的利剑——果断、直接、为正义不屈。您能斩断迷惑。", description: "身强的庚金如同锻造的利剑。2027年的火淬炼您的锋芒，助您以精准和目标斩断障碍。谨慎选择目标——您的剑锋锐利。" },
    geng_weak: { title: "庚金·身弱", essence: "庚金如同锻造的利剑——果断、直接、为正义不屈。", description: "柔和的庚金是未提炼的矿石。2027年提供机会让您学习、打磨技能，发现真正的力量。打磨本身就是目的——不要急于求成。" },
    geng_bal: { title: "庚金·中和", essence: "庚金如同锻造的利剑——果断、直接、为正义不屈。", description: "您的庚金命局完美打磨。您头脑清晰、直觉敏锐，以果断的行动驾驭2027年。信任您的判断——它已经经过良好锻造。" },
    geng_uncertain: { title: "庚金·不确定", essence: "庚金如同锻造的利剑——果断、直接、为正义不屈。", description: "即使时辰未知，您的庚金本质依然清晰。2027年，让果断的行动引领您——细节可以在过程中完善。" },
    xin_strong: { title: "辛金·身强", essence: "辛金如同珍贵珠宝——精致、优雅、注重细节。您的价值在于精准与美感。", description: "身强的辛金如同闪耀的珠宝。2027年让您绽放光芒，以精致的技能和对细节的关注获得赏识。让世界看见您——您的价值是真实的。" },
    xin_weak: { title: "辛金·身弱", essence: "辛金如同珍贵珠宝——精致、优雅、注重细节。", description: "柔弱的辛金是珍贵的宝石。2027年邀请您保护能量，注重质量而非数量。小而卓越胜过庞大而平凡。" },
    xin_bal: { title: "辛金·中和", essence: "辛金如同珍贵珠宝——精致、优雅、注重细节。", description: "您的辛金命局光彩夺目。您在人际互动中带来优雅与清晰，让2027年成为优雅进步的一年。精准是您的天赋——慷慨分享它。" },
    xin_uncertain: { title: "辛金·不确定", essence: "辛金如同珍贵珠宝——精致、优雅、注重细节。", description: "无论时辰如何，您的辛金本质依然闪耀。2027年，让质量引导您——正确的细节会开启正确的门。" },
    ren_strong: { title: "壬水·身强", essence: "壬水如同奔流江河——流动、广阔、势不可挡。您携带势能流向远方的海洋。", description: "身强的壬水如同奔腾的江河。2027年的土能量为您的浩瀚水流提供堤岸，引导您走向有意义的目标。无方向的洪水泛滥，有方向的江河滋养城市。请选择您的堤岸。" },
    ren_weak: { title: "壬水·身弱", essence: "壬水如同奔流江河——流动、广阔、势不可挡。", description: "柔和的壬水是涓涓细流。2027年鼓励您寻找正确的渠道，表达您的创造力与智慧。细流终能入海——旅程本身很重要。" },
    ren_bal: { title: "壬水·中和", essence: "壬水如同奔流江河——流动、广阔、势不可挡。", description: "您的壬水命局完美导航。您从容顺应2027年的水流，以智慧与从容前行。这是智慧流动、不强求方向的一年。" },
    ren_uncertain: { title: "壬水·不确定", essence: "壬水如同奔流江河——流动、广阔、势不可挡。", description: "即使没有时辰，您的壬水本质依然流动。2027年，让智慧而非紧迫引导您的选择。合适的渠道会自行显现。" },
    gui_strong: { title: "癸水·身强", essence: "癸水如同晨雾——柔和、渗透、无处不在。您能进入力量无法抵达之处。", description: "身强的癸水如同深邃的海洋。2027年邀请您探索内在的深渊，以丰沛的智慧支持他人。静水流深——您的深度是一份礼物。" },
    gui_weak: { title: "癸水·身弱", essence: "癸水如同晨雾——柔和、渗透、无处不在。", description: "柔弱的癸水是清晨的薄雾。2027年邀请您保存能量，在宁静、滋养的环境中寻求清晰。柔和不是软弱——薄雾无处不在。" },
    gui_bal: { title: "癸水·中和", essence: "癸水如同晨雾——柔和、渗透、无处不在。", description: "您的癸水命局清澈透明。您拥有静谧的直觉力量，能温柔地影响并滋养周围的环境。您的微妙正是您的力量。" },
    gui_uncertain: { title: "癸水·不确定", essence: "癸水如同晨雾——柔和、渗透、无处不在。", description: "尽管时辰未知，您的癸水本质依然渗透且智慧。2027年，信任直觉而非强求——清晰会自然显现。" }
  }
};

// ============================================================
// ZODIAC_PROFILES — all 12 signs, complete
// ============================================================
const ZODIAC_PROFILES = {
  en: {
    rat:     { title: "Rat",     relationship: "Six Harm", description: "A subtle Six Harm relationship with the 2027 Goat. Traditionally associated with minor friction or miscommunication — patience and clarity are your allies this year. Slow down before reacting, and confirm understanding rather than assuming it." },
    ox:      { title: "Ox",      relationship: "Six Clash", description: "A direct Six Clash with the 2027 Goat. Traditionally associated with movement, change and renewal — a year for proactive adaptation. This is not a year to force things; it is a year to redirect. Travel, restructuring and letting go of outdated routines may feature strongly." },
    tiger:   { title: "Tiger",   relationship: "Neutral", description: "No direct clash or harmony with the 2027 Goat. Your annual outlook depends primarily on your full BaZi chart rather than the Zodiac alone. Focus on your personal dynamics." },
    rabbit:  { title: "Rabbit",  relationship: "Partial Wood Harmony", description: "A partial Wood Harmony with the 2027 Goat. This is a supportive year for growth-oriented pursuits — especially learning, creativity and relationships that nourish you. Note that a full Wood combination also requires the Pig." },
    dragon:  { title: "Dragon",  relationship: "Neutral", description: "No direct clash or harmony with the 2027 Goat. Your annual outlook depends primarily on your full BaZi chart. Steady, focused effort pays off this year." },
    snake:   { title: "Snake",   relationship: "Neutral", description: "No direct clash or harmony with the 2027 Goat. Your annual outlook depends primarily on your full BaZi chart. This is a year for quiet growth and inner cultivation." },
    horse:   { title: "Horse",   relationship: "Six Harmony", description: "A direct Six Harmony with the 2027 Goat. Traditionally one of the most supportive branch relationships — associated with partnerships, collaboration and mutual assistance. This is an excellent year for cooperation, teamwork and strengthening important relationships." },
    goat:    { title: "Goat",    relationship: "Same Year (Ben Ming Nian)", description: "This is your Ben Ming Nian — the same zodiac year as 2027. Traditionally associated with heightened visibility, fresh starts, and the need for mindful self-care. Keep a steady pace, avoid overcommitting, and be kind to yourself during transitions." },
    monkey:  { title: "Monkey",  relationship: "Neutral", description: "No direct clash or harmony with the 2027 Goat. Your annual outlook depends primarily on your full BaZi chart. Use your natural cleverness to adapt to whatever the year brings." },
    rooster: { title: "Rooster", relationship: "Neutral", description: "No direct clash or harmony with the 2027 Goat. Your annual outlook depends primarily on your full BaZi chart. Precision and clear communication will serve you well." },
    dog:     { title: "Dog",     relationship: "Partial Punishment", description: "The Goat and Dog form one component of the three-branch Earth Punishment. Traditionally a gentle reminder for patience, humility and avoiding unnecessary overthinking. Note that a full three-branch punishment also requires the Ox." },
    pig:     { title: "Pig",     relationship: "Partial Wood Harmony", description: "A partial Wood Harmony with the 2027 Goat. This is a supportive year for growth, generosity and creative pursuits. Note that a full Wood combination also requires the Rabbit." }
  },
  zh: {
    rat:     { title: "生肖鼠", relationship: "子未六害", description: "与2027年羊年形成六害关系。传统上与细微摩擦或沟通不畅相关——耐心与清晰是您今年的盟友。反应之前先慢下来，确认理解而非想当然。" },
    ox:      { title: "生肖牛", relationship: "丑未六冲", description: "与2027年羊年形成六冲。传统上与变动、变化与除旧布新相关——适合主动适应的一年。这不是强求的一年，而是转向的一年。旅行、结构调整、放下过时的常规，可能会显著出现。" },
    tiger:   { title: "生肖虎", relationship: "平和", description: "与2027年羊年无直接冲合。您的年度运势主要取决于完整八字命盘，而非仅看生肖。请专注于个人动态。" },
    rabbit:  { title: "生肖兔", relationship: "卯未半合", description: "与2027年羊年形成半合木局。这是支持成长型追求的一年——尤其是学习、创造力与滋养您的人际关系。请注意，完整的木局还需要生肖猪的参与。" },
    dragon:  { title: "生肖龙", relationship: "平和", description: "与2027年羊年无直接冲合。您的年度运势主要取决于完整八字命盘。稳健专注的努力今年会有回报。" },
    snake:   { title: "生肖蛇", relationship: "平和", description: "与2027年羊年无直接冲合。您的年度运势主要取决于完整八字命盘。这是适合静心成长与内在修养的一年。" },
    horse:   { title: "生肖马", relationship: "午未六合", description: "与2027年羊年形成六合。传统上最支持性的地支关系之一——与合作伙伴、协作与互助相关。这是合作、团队配合与强化重要关系的极佳年份。" },
    goat:    { title: "生肖羊", relationship: "值太岁 / 本命年", description: "这是您的本命年——与2027年同生肖。传统上与关注度提升、新的开始以及需要自我关爱相关。保持稳定的步伐，避免过度承诺，在过渡期善待自己。" },
    monkey:  { title: "生肖猴", relationship: "平和", description: "与2027年羊年无直接冲合。您的年度运势主要取决于完整八字命盘。善用您天生的机敏来适应这一年带来的任何变化。" },
    rooster: { title: "生肖鸡", relationship: "平和", description: "与2027年羊年无直接冲合。您的年度运势主要取决于完整八字命盘。精准与清晰沟通将对您大有裨益。" },
    dog:     { title: "生肖狗", relationship: "未戌相刑", description: "羊与狗构成三刑（丑未戌三刑）的一个组成部分。传统上是关于耐心、谦逊与避免过度思虑的温和提醒。请注意，完整的三刑还需要生肖牛的参与。" },
    pig:     { title: "生肖猪", relationship: "亥未半合", description: "与2027年羊年形成半合木局。这是支持成长、慷慨与创意追求的一年。请注意，完整的木局还需要生肖兔的参与。" }
  }
};

// ============================================================
// WISH_GUIDANCE — 5 life areas × 10 Day Masters
// Each entry has: outlook, opportunities, cautions, guidance
// ============================================================
const WISH_GUIDANCE = {
  en: {
    career: {
      jia: { outlook: "For a Jia Wood Day Master, 2027 brings the Hurting Officer influence to your career. This is traditionally associated with independent thinking, innovative ideas, and a desire to express yourself more freely in your work.", opportunities: "You may find a stronger voice for proposing new approaches, challenging outdated processes, or taking on work that rewards autonomy. Projects where you can visibly author the outcome suit you well.", cautions: "A strong desire to express your views can sometimes create friction with colleagues or people in authority. An otherwise good idea may be poorly received if communicated too forcefully.", guidance: "Put your ideas into clear proposals. Explain their benefits before criticizing existing systems. Choose your disagreements carefully — express creativity to improve outcomes rather than simply to prove a point." },
      yi: { outlook: "For a Yi Wood Day Master, 2027 brings the Eating God influence. This is traditionally associated with creativity, satisfaction in output, and a supportive environment for skill development.", opportunities: "A strong year for producing excellent work, learning new skills, and enjoying the process of creation. Quality of output is likely to be recognized.", cautions: "Complacency is the main risk. Satisfaction in your work can become a reluctance to stretch beyond your comfort zone.", guidance: "Continue to produce, but deliberately seek one new challenge. Ask for feedback you wouldn't normally ask for. Growth comes from pushing slightly beyond comfort." },
      bing: { outlook: "For a Bing Fire Day Master, 2027 brings the Rob Wealth influence. This is traditionally associated with strong peer relationships and energetic competition.", opportunities: "Collaboration with colleagues or peers may be particularly fruitful. Team-based work, joint ventures, or friendly competition can energize your career.", cautions: "Rob Wealth can signal financial or reputational competition. Be careful about entering arrangements where boundaries aren't clear.", guidance: "Use competition as motivation rather than division. Clarify terms before collaborating. Choose teammates whose strengths complement yours." },
      ding: { outlook: "For a Ding Fire Day Master, 2027 brings the Friend influence. This is traditionally associated with self-reliance, personal initiative, and steady progress under your own direction.", opportunities: "A favorable year for independent projects, self-directed work, and consolidating your professional identity. You can make progress on your own terms.", cautions: "Too much independence can become isolation. Don't dismiss helpful input just because it comes from outside your usual circle.", guidance: "Take ownership of one project that is fully yours. Simultaneously, invite one trusted advisor to comment on your direction. Balance self-reliance with openness." },
      wu: { outlook: "For a Wu Earth Day Master, 2027 brings the Direct Resource influence. This is traditionally associated with structured learning, mentorship, and credential-building.", opportunities: "An excellent year for formal study, certifications, courses, or deepening expertise. Formal recognition of your knowledge may open doors.", cautions: "Too much focus on credentials can delay action. Balance preparation with execution.", guidance: "Commit to one concrete learning goal with a defined completion date. Then apply it — don't let study become a substitute for progress." },
      ji: { outlook: "For a Ji Earth Day Master, 2027 brings the Indirect Resource influence. This is traditionally associated with unconventional wisdom, intuition, and self-directed learning.", opportunities: "A year for exploring new fields, trusting your instincts on career direction, and following curiosity where formal paths don't exist.", cautions: "Indirect Resource can be scattered. You may flit between interests without mastering any.", guidance: "Choose one unconventional path and commit to it for at least six months. Document what you learn so scattered insights can compound." },
      geng: { outlook: "For a Geng Metal Day Master, 2027 brings the Direct Officer influence. This is traditionally associated with career advancement, legitimate authority, and structured responsibility.", opportunities: "A favorable year for promotion, leadership roles, or formal recognition of your competence. This is a strong year to take on visible responsibility.", cautions: "Officer pressure can be intense. Watch for perfectionism or overwork when you feel you must prove yourself.", guidance: "Say yes to one stretch responsibility, but protect your recovery time. Excellence under pressure is admirable — excellence under exhaustion is unsustainable." },
      xin: { outlook: "For a Xin Metal Day Master, 2027 brings the Seven Killings influence. This is traditionally associated with pressure, challenges, and the opportunity to prove resilience under dynamic conditions.", opportunities: "A year for handling high-stakes challenges, rapid problem-solving, and demonstrating what you're made of. Difficult tasks suit you.", cautions: "Seven Killings is genuinely intense. Burnout is a real risk if you take on too many simultaneous battles.", guidance: "Choose your battles deliberately. Pick two hard things, not ten. Delegate what doesn't require your specific strengths." },
      ren: { outlook: "For a Ren Water Day Master, 2027 brings the Direct Wealth influence. This is traditionally associated with steady income, practical results, and long-term financial planning.", opportunities: "A strong year for building wealth methodically, negotiating fair compensation, and turning effort into stable outcomes.", cautions: "Wealth focus can become over-attachment. Don't sacrifice relationships or health for increments of income.", guidance: "Set one clear financial goal for the year. Automate the boring parts of wealth-building. Spend at least 10% on something that makes life meaningful." },
      gui: { outlook: "For a Gui Water Day Master, 2027 brings the Indirect Wealth influence. This is traditionally associated with business ventures, opportunities, and unexpected financial openings.", opportunities: "A favorable year for entrepreneurial activity, side projects, or exploration of new revenue streams. The unexpected may present opportunities.", cautions: "Indirect Wealth implies volatility. Windfalls and losses can both appear suddenly.", guidance: "Explore opportunities with a fixed risk budget — spend only what you can afford to lose. When you win, bank it before reinvesting." }
    },
    wealth: {
      jia: { outlook: "For a Jia Wood Day Master, 2027's Hurting Officer influence brings creative energy to wealth. Your income may come through innovation and independent work.", opportunities: "New ideas may open new revenue streams. Royalties, consulting, or creative projects could be stronger than usual.", cautions: "Hurting Officer years can also tempt overspending on things that express identity — the new gadget, the art piece, the statement purchase.", guidance: "Channel creativity into income-generating activities. Before any expressive purchase over your normal range, wait 48 hours." },
      yi: { outlook: "For a Yi Wood Day Master, 2027's Eating God influence supports steady wealth through quality output.", opportunities: "Consistent excellent work tends to be rewarded this year. Repeat income and referrals may expand.", cautions: "Complacent wealth management is the risk. Don't neglect reviewing your financial position because things feel fine.", guidance: "Do a quarterly financial review. Automate savings. Reward yourself with one thoughtful luxury, not a thousand small indulgences." },
      bing: { outlook: "For a Bing Fire Day Master, 2027's Rob Wealth influence brings competitive financial dynamics.", opportunities: "Joint ventures and shared investments may be fruitful if terms are clear. Group financial planning can serve you well.", cautions: "Rob Wealth years are famously associated with financial competition. Be careful with shared resources and unclear arrangements.", guidance: "Formalize any financial arrangement in writing. Keep your own savings separate from shared funds. Say no to vague money ventures." },
      ding: { outlook: "For a Ding Fire Day Master, 2027's Friend influence supports self-directed wealth building.", opportunities: "A year for consolidating your own finances without external complication. Solo financial decisions may feel clearer than group ones.", cautions: "Self-reliance can become stubbornness. Don't refuse good financial advice simply because you want to do it alone.", guidance: "Set your financial plan independently, then ask one trusted advisor to review it. Own the decisions, but borrow wisdom." },
      wu: { outlook: "For a Wu Earth Day Master, 2027's Direct Resource influence favors stable, gradual wealth accumulation.", opportunities: "An excellent year for systematic saving, long-term investments, and putting money into education or assets that appreciate.", cautions: "Over-preparation can delay investment. Perfect timing never arrives.", guidance: "Define your investment thesis in writing, then act on it. Don't wait for certainty — it won't come." },
      ji: { outlook: "For a Ji Earth Day Master, 2027's Indirect Resource influence supports unconventional wealth approaches.", opportunities: "Non-traditional income streams may open — consulting, intellectual property, or niche expertise monetization.", cautions: "Scattered focus can result in many small bets and no meaningful position.", guidance: "Commit to one alternative income stream and give it twelve months. Document progress monthly." },
      geng: { outlook: "For a Geng Metal Day Master, 2027's Direct Officer influence connects career advancement to wealth.", opportunities: "Salary increases, promotions, or formal bonuses are likely financial themes this year.", cautions: "Officer pressure can tempt overwork that undermines health — a wealth loss in disguise.", guidance: "Negotiate clearly when compensation opportunities arise. Protect sleep as if it were money — because it is." },
      xin: { outlook: "For a Xin Metal Day Master, 2027's Seven Killings influence brings financial volatility and pressure.", opportunities: "High-stakes opportunities may appear. The right calculated risk could pay well.", cautions: "Seven Killings years carry real financial risk. Losses can be larger than expected.", guidance: "Only take financial risks you can survive losing 100% of. Diversify. Keep an emergency fund untouched." },
      ren: { outlook: "For a Ren Water Day Master, 2027's Direct Wealth influence is exceptionally aligned with your wealth potential.", opportunities: "A strong year for building substantial wealth through effort and discipline. Career and finance may compound.", cautions: "Abundance can seduce into overconfidence. Markets and fortunes turn.", guidance: "Set clear savings targets. Increase charitable giving by 10% as you increase income. Abundance is easier to sustain when shared." },
      gui: { outlook: "For a Gui Water Day Master, 2027's Indirect Wealth influence supports entrepreneurial and unexpected gains.", opportunities: "A year for opportunistic investments, side businesses, and windfall-friendly positioning.", cautions: "What comes unexpectedly can go unexpectedly. Don't build your budget on variable income.", guidance: "Budget on your baseline income alone. Treat windfalls as bonus capital — allocate 70% to savings, 20% to investments, 10% to enjoyment." }
    },
    health: {
      jia: { outlook: "For a Jia Wood Day Master, 2027's Hurting Officer influence may bring mental restlessness that affects sleep and digestion.", opportunities: "A year to channel restlessness into physical activity — hiking, climbing, or martial arts may be particularly beneficial.", cautions: "Mental overactivity can disrupt sleep and digestion. Don't ignore persistent signals.", guidance: "Establish a consistent sleep schedule. Move your body daily. Limit caffeine after noon." },
      yi: { outlook: "For a Yi Wood Day Master, 2027's Eating God influence supports generally stable wellbeing.", opportunities: "A good year for establishing healthy habits — particularly around food, as Eating God is associated with nourishment.", cautions: "Complacency. Good years are when habits solidify; don't skip the preventive care.", guidance: "Use this year to establish one sustainable health habit. Make it small enough that you'd do it even on a bad day." },
      bing: { outlook: "For a Bing Fire Day Master, 2027's Rob Wealth influence may bring social overcommitment that strains energy.", opportunities: "Social engagement is beneficial this year — but needs pacing. Group fitness may be enjoyable.", cautions: "Saying yes to everything is a fast path to exhaustion.", guidance: "Schedule recovery time as if it were an appointment. You don't have to attend every gathering." },
      ding: { outlook: "For a Ding Fire Day Master, 2027's Friend influence supports self-directed health efforts.", opportunities: "A year for personal health initiatives done your way. Solo exercise, meditation, and journaling may be particularly effective.", cautions: "Isolation can become unhealthy. Health is not always a solo journey.", guidance: "Design your own routine, but join one group or partner activity. Balance self-reliance with community." },
      wu: { outlook: "For a Wu Earth Day Master, 2027's Direct Resource influence supports stable, gradual health improvements.", opportunities: "A favorable year for structured health plans, working with practitioners, and building sustainable routines.", cautions: "Over-preparation and delayed action can waste the year.", guidance: "Start your health plan this week — not next month. Perfection of the plan is not the point; consistency is." },
      ji: { outlook: "For a Ji Earth Day Master, 2027's Indirect Resource influence may bring unusual health signals.", opportunities: "A year to explore holistic approaches, integrative medicine, and body-mind practices.", cautions: "Don't ignore standard medical advice in favor of alternative approaches.", guidance: "Combine conventional and alternative — do not replace one with the other. Keep a health journal to track subtle patterns." },
      geng: { outlook: "For a Geng Metal Day Master, 2027's Direct Officer influence may bring work-related health pressure.", opportunities: "A year when discipline in health yields compound results — particularly strength training and structured routines.", cautions: "Officer pressure can tempt overwork that eats into sleep and recovery.", guidance: "Non-negotiable: 7-8 hours of sleep, even during busy weeks. Protect this like a meeting with your boss." },
      xin: { outlook: "For a Xin Metal Day Master, 2027's Seven Killings influence may bring health challenges that demand attention.", opportunities: "A year for addressing chronic issues you've been putting off. Take action now.", cautions: "Stress-related symptoms may be more noticeable this year.", guidance: "Book the health check you've been delaying. Address one nagging issue at a time. Reduce stress where you can." },
      ren: { outlook: "For a Ren Water Day Master, 2027's Direct Wealth influence supports stable health through good management.", opportunities: "A year for setting up systems that support long-term health — meal planning, exercise scheduling, routine healthcare.", cautions: "Focus on wealth-building can crowd out health. Don't trade the vehicle for the destination.", guidance: "Schedule health appointments as far in advance as your financial planning. Treat health as your most important asset." },
      gui: { outlook: "For a Gui Water Day Master, 2027's Indirect Wealth influence may bring health variability.", opportunities: "A year for flexible health approaches — adjusting to what your body needs each week.", cautions: "Variable health requires consistent monitoring.", guidance: "Track energy levels daily. When energy dips, rest rather than pushing through. When it rises, use it wisely." }
    },
    relationship: {
      jia: { outlook: "For a Jia Wood Day Master, 2027's Hurting Officer influence can sharpen communication in relationships — for better and for worse.", opportunities: "Honest conversations may be more possible this year. Long-standing issues can finally be addressed.", cautions: "Sharper language can be perceived as criticism. What you intend as feedback may land as attack.", guidance: "Before speaking on sensitive topics, ask yourself: 'Is this helpful, or is this just true?' Both can be, but not always." },
      yi: { outlook: "For a Yi Wood Day Master, 2027's Eating God influence supports warm, generous relationships.", opportunities: "A good year for deepening existing bonds, hosting, and enjoying company. Comfort and warmth flow easily.", cautions: "Complacency can cause relationships to drift. Warmth requires attention.", guidance: "Reach out to someone you've been meaning to call. Small consistent gestures over grand ones." },
      bing: { outlook: "For a Bing Fire Day Master, 2027's Rob Wealth influence brings social energy and potential competition in relationships.", opportunities: "Active social life may bring new connections. Group gatherings will be productive.", cautions: "Rob Wealth can create comparison with peers. Don't measure your relationships against others'.", guidance: "Enjoy your communities, but invest deliberately in one or two deep relationships rather than many shallow ones." },
      ding: { outlook: "For a Ding Fire Day Master, 2027's Friend influence supports independent relationships built on mutual respect.", opportunities: "A year for clarifying relationship expectations and choosing companions carefully.", cautions: "Excessive independence can become emotional distance.", guidance: "Honor your need for autonomy — but actively express care to those you love. Independence doesn't mean distance." },
      wu: { outlook: "For a Wu Earth Day Master, 2027's Direct Resource influence supports stable, supportive relationships.", opportunities: "A good year for mentorship, family traditions, and reliable partnerships.", cautions: "Comfort can become stagnation. Established relationships need periodic refreshment.", guidance: "Plan one meaningful experience with people you take for granted. Novelty strengthens even stable bonds." },
      ji: { outlook: "For a Ji Earth Day Master, 2027's Indirect Resource influence brings curiosity to relationships.", opportunities: "A year for exploring unusual connections, meeting unconventional people, and deepening intuition about others.", cautions: "Curiosity can become inconsistency — flitting between people without commitment.", guidance: "Prioritize three relationships this year. Say yes to curiosity but no to neglect." },
      geng: { outlook: "For a Geng Metal Day Master, 2027's Direct Officer influence connects responsibility and relationship.", opportunities: "A year for taking commitment seriously — formalizing partnerships, addressing family responsibilities, and being reliable.", cautions: "Duty can become rigidity. Not every moment requires formality.", guidance: "Meet your responsibilities fully, then give yourself permission for lightness. Duty without joy becomes resentment." },
      xin: { outlook: "For a Xin Metal Day Master, 2027's Seven Killings influence can create intense relationship dynamics.", opportunities: "A year for honest, high-stakes conversations. What emerges is real.", cautions: "Intensity can be perceived as pressure. Watch for conflict seeking.", guidance: "When conflict arises, ask: 'Do I want to be right, or do I want this relationship to work?' The answer may not be the same." },
      ren: { outlook: "For a Ren Water Day Master, 2027's Direct Wealth influence supports practical, grounded relationships.", opportunities: "A good year for building shared plans — financial, domestic, or long-term.", cautions: "Practicality can crowd out playfulness. Relationships need joy, not just plans.", guidance: "Make one boring thing together (budget, calendar) and one fun thing together (trip, hobby). Both build partnership." },
      gui: { outlook: "For a Gui Water Day Master, 2027's Indirect Wealth influence supports fluid, dynamic relationships.", opportunities: "A year for spontaneous connections and unexpected meetings that matter.", cautions: "What feels fluid can also feel unstable. Some relationships need anchors.", guidance: "Welcome the unexpected. When something meaningful emerges, invest in it deliberately rather than assuming it will maintain itself." }
    },
    growth: {
      jia: { outlook: "For a Jia Wood Day Master, 2027's Hurting Officer influence invites you to express your authentic voice and challenge outdated beliefs.", opportunities: "A strong year for creative writing, public speaking, or any expressive discipline.", cautions: "Expression without listening becomes monologue.", guidance: "Commit to a creative practice. Then commit equally to listening — to feedback, to those who disagree, to your own inner response." },
      yi: { outlook: "For a Yi Wood Day Master, 2027's Eating God influence supports joyful learning and skill refinement.", opportunities: "A year for deepening an existing passion or discovering a new one. Pure enjoyment is a valid growth path.", cautions: "Comfort in the familiar can prevent deeper stretch.", guidance: "Study something you love — deliberately outside your current skill level. Growth comes from the edge of comfort." },
      bing: { outlook: "For a Bing Fire Day Master, 2027's Rob Wealth influence brings growth through competition and peer learning.", opportunities: "A year for finding teachers among peers, joining learning communities, and benefiting from friendly challenge.", cautions: "Comparison to peers can demoralize if unchecked.", guidance: "Join a peer learning group. Measure yourself against your own past self, not against others' peaks." },
      ding: { outlook: "For a Ding Fire Day Master, 2027's Friend influence supports independent inner work.", opportunities: "A year for reflection, personal projects, and solo growth paths.", cautions: "Inner work without external check can become self-referential.", guidance: "Maintain a practice (journaling, meditation, reading). Balance it with one external conversation monthly to test your growth." },
      wu: { outlook: "For a Wu Earth Day Master, 2027's Direct Resource influence strongly supports learning and study.", opportunities: "An exceptional year for formal study, mentorship, and credential-building.", cautions: "Learning can delay application. Perpetual student syndrome is a risk.", guidance: "Pick one thing to truly master this year. Then teach it to someone — teaching is the test of learning." },
      ji: { outlook: "For a Ji Earth Day Master, 2027's Indirect Resource influence supports unconventional learning paths.", opportunities: "A year for self-directed exploration, spiritual study, and trusting intuition.", cautions: "Unconventional paths can become scattered.", guidance: "Follow curiosity but document everything. Create a system to synthesize scattered learning into something usable." },
      geng: { outlook: "For a Geng Metal Day Master, 2027's Direct Officer influence brings structured growth through discipline.", opportunities: "A year for achieving defined goals, passing exams, or completing hard things.", cautions: "Discipline without purpose becomes drudgery.", guidance: "Set three defined goals with deadlines. Achieve them. But ask why each matters — purpose powers discipline." },
      xin: { outlook: "For a Xin Metal Day Master, 2027's Seven Killings influence brings growth through challenge and transformation.", opportunities: "A year for breakthrough insight and meaningful shifts in self-understanding.", cautions: "Intensity can overwhelm. Sustainable growth requires pacing.", guidance: "Take one meaningful challenge. Give yourself twice the timeline you think you need. Depth over speed." },
      ren: { outlook: "For a Ren Water Day Master, 2027's Direct Wealth influence supports practical growth through tangible results.", opportunities: "A year for translating learning into measurable outcomes — projects, publications, completed works.", cautions: "Over-focus on outcomes can suppress the enjoyment of the process.", guidance: "Ship one thing. Then ship another. But celebrate the doing, not only the done." },
      gui: { outlook: "For a Gui Water Day Master, 2027's Indirect Wealth influence supports opportunistic learning and expansive growth.", opportunities: "A year for wide reading, diverse experiences, and cross-pollination of ideas.", cautions: "Breadth without depth can become superficial.", guidance: "Explore widely — but return to one subject repeatedly. Depth emerges from revisits." }
    }
  },
  zh: {
    career: {
      jia: { outlook: "对于甲木日主，2027年带来伤官影响至您的事业。传统上与独立思考、创新想法，以及更自由表达自我相关。", opportunities: "您可能会发现更有力的声音来提出新方法、挑战过时流程，或承担奖励自主性的工作。让您能显著地主导成果的项目会特别适合您。", cautions: "强烈的表达欲有时会与同事或权威产生摩擦。一个本来不错的想法如果沟通过于强势，可能会被负面接收。", guidance: "将您的想法转化为清晰的提案。先解释其好处，再批评现有体系。谨慎选择您的分歧——用创造力改善结果，而不仅仅是证明观点。" },
      yi: { outlook: "对于乙木日主，2027年带来食神影响。传统上与创造力、对成果的满足感，以及支持技能发展的环境相关。", opportunities: "这是产出优秀工作、学习新技能、享受创作过程的强年。成果质量可能会被认可。", cautions: "自满是主要风险。对工作的满足感可能变成不愿走出舒适区。", guidance: "继续产出，但刻意寻求一个新挑战。主动请求您通常不会请求的反馈。成长来自略微超出舒适区。" },
      bing: { outlook: "对于丙火日主，2027年带来劫财影响。传统上与强劲的同辈关系和充满活力的竞争相关。", opportunities: "与同事或同辈的合作可能特别丰硕。团队工作、合资项目或友好的竞争可以为您的事业注入活力。", cautions: "劫财可能意味着财务或声誉上的竞争。进入边界不清晰的安排时要小心。", guidance: "将竞争作为动力而非分裂。合作前明确条款。选择强项与您互补的队友。" },
      ding: { outlook: "对于丁火日主，2027年带来比肩影响。传统上与自立、个人主动性和自我主导下的稳步进展相关。", opportunities: "利于独立项目、自主工作和巩固职业身份的一年。您可以按自己的方式取得进展。", cautions: "过度独立可能变成孤立。不要因为建议来自您圈子之外就忽视有益的意见。", guidance: "完全拥有一个属于您的项目。同时邀请一位值得信赖的顾问对您的方向发表评论。平衡自立与开放。" },
      wu: { outlook: "对于戊土日主，2027年带来正印影响。传统上与结构化学习、导师指导与资历积累相关。", opportunities: "利于正式学习、认证、课程或深化专业知识的极佳年份。您的知识获得正式认可可能会打开大门。", cautions: "过分专注于资历可能会延迟行动。平衡准备与执行。", guidance: "承诺一个具体的学习目标，并设定明确的完成日期。然后应用它——不要让学习成为进展的替代品。" },
      ji: { outlook: "对于己土日主，2027年带来偏印影响。传统上与非传统的智慧、直觉与自主学习相关。", opportunities: "探索新领域、在事业方向上信任直觉、追随好奇心的一年，即使没有正式路径存在。", cautions: "偏印可能导致精力分散。您可能在兴趣间跳跃，却没有精通任何一项。", guidance: "选择一个非传统路径，并承诺至少六个月。记录您所学的，以便零散的洞见能够累积。" },
      geng: { outlook: "对于庚金日主，2027年带来正官影响。传统上与事业晋升、正当权威与结构化的责任相关。", opportunities: "利于晋升、领导角色或对您能力的正式认可的年份。这是承担显著责任的有力年份。", cautions: "正官压力可能很强烈。当您感到必须证明自己时，要留意完美主义或过度工作。", guidance: "对一个拓展性责任说「是」，但保护您的恢复时间。压力下的卓越令人钦佩——疲惫下的卓越不可持续。" },
      xin: { outlook: "对于辛金日主，2027年带来七杀影响。传统上与压力、挑战及在动态条件下证明韧性的机会相关。", opportunities: "处理高风险挑战、快速解决问题并展示您真实实力的一年。困难的任务适合您。", cautions: "七杀确实激烈。如果同时应对太多战斗，疲劳过度是真实的风险。", guidance: "刻意选择您的战斗。选择两件难事，而不是十件。把不需要您特定优势的事情委托出去。" },
      ren: { outlook: "对于壬水日主，2027年带来正财影响。传统上与稳定收入、实际成果和长期财务规划相关。", opportunities: "有条不紊地建立财富、协商公平报酬、将努力转化为稳定成果的有力年份。", cautions: "对财富的关注可能变成过度执着。不要为了收入的增量而牺牲关系或健康。", guidance: "为这一年设定一个明确的财务目标。将财富积累中枯燥的部分自动化。至少花 10% 在让生活有意义的事物上。" },
      gui: { outlook: "对于癸水日主，2027年带来偏财影响。传统上与商业投资、机遇与意外的财务开端相关。", opportunities: "利于创业活动、副业项目或探索新收入来源的年份。意外之事可能带来机遇。", cautions: "偏财意味着波动性。意外之财与损失都可能突然出现。", guidance: "以固定的风险预算探索机遇——只花您能承受损失的部分。当您获胜时，先存入银行，再考虑再投资。" }
    },
    wealth: {
      jia: { outlook: "对于甲木日主，2027年伤官影响为财富带来创造性能量。您的收入可能通过创新与独立工作而来。", opportunities: "新想法可能开启新的收入来源。版税、咨询或创意项目可能比平常更强。", cautions: "伤官之年也可能诱使您在表达身份的事物上超支——新设备、艺术品、宣示性的购物。", guidance: "将创造力引导到产生收入的活动中。对任何超出您正常范围的表达性购物，先等待 48 小时。" },
      yi: { outlook: "对于乙木日主，2027年食神影响通过优质成果支持稳定财富。", opportunities: "一贯的优秀工作今年通常会获得回报。重复收入与推荐可能会扩展。", cautions: "自满的财富管理是主要风险。不要因为感觉良好就忽略财务审视。", guidance: "做季度财务审视。自动化储蓄。用一个用心的奢侈品奖励自己，而不是一千次小的放纵。" },
      bing: { outlook: "对于丙火日主，2027年劫财影响带来竞争的财务动态。", opportunities: "如果条款清晰，合资与共享投资可能丰硕。团体财务规划可以很好地服务于您。", cautions: "劫财之年闻名于财务竞争。对共享资源与不清晰的安排要小心。", guidance: "将任何财务安排书面化。将您自己的储蓄与共同资金分开。对模糊的财务合作说「不」。" },
      ding: { outlook: "对于丁火日主，2027年比肩影响支持自主的财富积累。", opportunities: "没有外部复杂性下巩固自身财务的一年。独立的财务决策可能比团体决策更清晰。", cautions: "自立可能变成固执。不要因为想独立完成就拒绝好的财务建议。", guidance: "独立设定您的财务计划，然后请一位信任的顾问审核。自主决策，但借用智慧。" },
      wu: { outlook: "对于戊土日主，2027年正印影响有利于稳定、渐进的财富积累。", opportunities: "利于系统性储蓄、长期投资、将资金投入教育或增值资产的极佳年份。", cautions: "过度准备可能延迟投资。完美的时机永远不会到来。", guidance: "以书面形式定义您的投资理论，然后付诸行动。不要等待确定性——它不会来。" },
      ji: { outlook: "对于己土日主，2027年偏印影响支持非传统的财富方法。", opportunities: "非传统的收入来源可能打开——咨询、知识产权或细分专业知识的变现。", cautions: "分散的专注可能导致许多小赌注，但没有有意义的仓位。", guidance: "承诺一个替代收入来源，并给它十二个月的时间。每月记录进展。" },
      geng: { outlook: "对于庚金日主，2027年正官影响将事业晋升与财富联系起来。", opportunities: "加薪、晋升或正式的奖金很可能是今年的财务主题。", cautions: "正官压力可能诱使过度工作，损害健康——这其实是变相的财富损失。", guidance: "当报酬机会出现时，清晰地协商。将睡眠当作金钱一样保护——因为它确实是。" },
      xin: { outlook: "对于辛金日主，2027年七杀影响带来财务波动与压力。", opportunities: "高风险机遇可能出现。正确的计算风险可能带来丰厚回报。", cautions: "七杀之年承载真实的财务风险。损失可能大于预期。", guidance: "只承担您能承受损失 100% 的财务风险。分散投资。保持一个不动的应急基金。" },
      ren: { outlook: "对于壬水日主，2027年正财影响与您的财富潜力特别契合。", opportunities: "通过努力与自律建立实质财富的有力年份。事业与财务可能复利增长。", cautions: "丰盛可能诱使过度自信。市场与运势都会转向。", guidance: "设定明确的储蓄目标。收入增加时，将慈善捐赠增加 10%。分享时，丰盛更容易持续。" },
      gui: { outlook: "对于癸水日主，2027年偏财影响支持创业与意外收获。", opportunities: "机会性投资、副业与有利意外收益定位的一年。", cautions: "意外而来的也可能意外而去。不要将预算建立在可变收入之上。", guidance: "仅以基线收入预算。将意外之财视为额外资本——分配 70% 储蓄、20% 投资、10% 享受。" }
    },
    health: {
      jia: { outlook: "对于甲木日主，2027年伤官影响可能带来影响睡眠与消化的精神躁动。", opportunities: "将躁动引导至体育活动的年份——远足、攀岩或武术可能特别有益。", cautions: "精神过度活动可能扰乱睡眠与消化。不要忽视持续的信号。", guidance: "建立一致的睡眠时间表。每天活动身体。中午后限制咖啡因。" },
      yi: { outlook: "对于乙木日主，2027年食神影响支持总体稳定的身心健康。", opportunities: "建立健康习惯的好年份——特别是与饮食相关，因为食神与滋养相关。", cautions: "自满。好年份是习惯巩固之时；不要跳过预防性护理。", guidance: "利用这一年建立一个可持续的健康习惯。使它小到即使在糟糕的日子您也会去做。" },
      bing: { outlook: "对于丙火日主，2027年劫财影响可能带来消耗能量的社交过度承诺。", opportunities: "今年的社交参与是有益的——但需要节奏把控。团体健身可能令人愉快。", cautions: "对一切都说是，是通往疲惫的高速路。", guidance: "将恢复时间视为预约一样安排。您不必参加每一次聚会。" },
      ding: { outlook: "对于丁火日主，2027年比肩影响支持自主的健康努力。", opportunities: "以您的方式进行的个人健康举措之年。单独锻炼、冥想与写日记可能特别有效。", cautions: "孤立可能变得不健康。健康并不总是独自的旅程。", guidance: "设计您自己的日常，但加入一个团体或伙伴活动。平衡自立与社群。" },
      wu: { outlook: "对于戊土日主，2027年正印影响支持稳定、渐进的身心健康改善。", opportunities: "利于结构化健康计划、与从业者合作、建立可持续日常的年份。", cautions: "过度准备与延迟行动可能浪费这一年。", guidance: "本周开始您的健康计划——不是下个月。计划的完美不是重点；一致性才是。" },
      ji: { outlook: "对于己土日主，2027年偏印影响可能带来不寻常的健康信号。", opportunities: "探索整体疗法、整合医学与身心实践的一年。", cautions: "不要为了替代疗法而忽视标准医疗建议。", guidance: "结合常规与替代疗法——不要用一个替代另一个。保持健康日记以跟踪细微的模式。" },
      geng: { outlook: "对于庚金日主，2027年正官影响可能带来与工作相关的健康压力。", opportunities: "健康方面的自律产生复利效果的一年——特别是力量训练与结构化日常。", cautions: "正官压力可能诱使过度工作，侵占睡眠与恢复。", guidance: "不可协商：7-8 小时的睡眠，即使在忙碌的周也不例外。像保护与老板的会议一样保护它。" },
      xin: { outlook: "对于辛金日主，2027年七杀影响可能带来需要关注的健康挑战。", opportunities: "处理您一直拖延的慢性问题的一年。现在就采取行动。", cautions: "压力相关的症状今年可能更明显。", guidance: "预约您一直拖延的健康检查。一次处理一个困扰您的问题。尽可能地减少压力。" },
      ren: { outlook: "对于壬水日主，2027年正财影响通过良好的管理支持稳定健康。", opportunities: "建立支持长期健康的系统的一年——膳食计划、运动安排、常规医疗护理。", cautions: "专注于财富积累可能挤占健康。不要为了目的地而交易交通工具。", guidance: "像财务规划一样提前安排健康预约。将健康视为您最重要的资产。" },
      gui: { outlook: "对于癸水日主，2027年偏财影响可能带来健康的波动性。", opportunities: "灵活健康方法的一年——调整到身体每周所需。", cautions: "变化的健康需要一致的监测。", guidance: "每天记录能量水平。能量下降时，休息而非硬撑。能量上升时，善加利用。" }
    },
    relationship: {
      jia: { outlook: "对于甲木日主，2027年伤官影响可能使人际沟通更加锋利——无论好坏。", opportunities: "今年可能更可能进行诚实的对话。长期未解的问题终于可以面对。", cautions: "锋利的语言可能被感知为批评。您想表达的反馈可能落地为攻击。", guidance: "在谈论敏感话题前，问自己：『这有帮助吗，还是只是真的？』两者可以兼得，但不总是。" },
      yi: { outlook: "对于乙木日主，2027年食神影响支持温暖、慷慨的人际关系。", opportunities: "深化现有纽带、待客、享受陪伴的好年份。温暖与舒适自然流动。", cautions: "自满可能使关系漂移。温暖需要关注。", guidance: "联系一个您一直想联系的人。小而一致的动作胜过宏大之举。" },
      bing: { outlook: "对于丙火日主，2027年劫财影响带来社交活力与关系中潜在的竞争。", opportunities: "活跃的社交生活可能带来新的连接。聚会将富有成果。", cautions: "劫财可能与同辈产生比较。不要用他人的关系衡量您自己的。", guidance: "享受您的社群，但有意地投入一两个深厚的关系，而非许多浅层关系。" },
      ding: { outlook: "对于丁火日主，2027年比肩影响支持基于相互尊重的独立关系。", opportunities: "澄清关系期望并仔细选择伴侣的一年。", cautions: "过度独立可能变成情感距离。", guidance: "尊重您对自主的需求——但主动向您所爱的人表达关爱。独立并不意味着疏远。" },
      wu: { outlook: "对于戊土日主，2027年正印影响支持稳定、支持性的人际关系。", opportunities: "利于导师指导、家庭传统与可靠伙伴关系的好年份。", cautions: "舒适可能变成停滞。已有的关系需要定期刷新。", guidance: "与您视为理所当然的人计划一次有意义的体验。新颖性可以强化稳定的纽带。" },
      ji: { outlook: "对于己土日主，2027年偏印影响为关系带来好奇心。", opportunities: "探索不寻常连接、遇见非传统的人、深化对他人直觉的一年。", cautions: "好奇心可能变成不一致——在人与人之间跳跃而无承诺。", guidance: "今年优先三个关系。对好奇心说是，但对忽视说不。" },
      geng: { outlook: "对于庚金日主，2027年正官影响将责任与关系联系起来。", opportunities: "认真对待承诺的一年——正式化伙伴关系、处理家庭责任、可靠。", cautions: "责任可能变成僵化。并非每一刻都需要形式。", guidance: "充分履行您的责任，然后给自己允许轻松。没有喜悦的责任会变成怨恨。" },
      xin: { outlook: "对于辛金日主，2027年七杀影响可能创造强烈的关系动态。", opportunities: "诚实、高风险的对话之年。浮现出来的是真实的。", cautions: "强度可能被感知为压力。留意寻求冲突。", guidance: "当冲突出现时，问：『我想正确，还是想这段关系运转？』答案可能不一样。" },
      ren: { outlook: "对于壬水日主，2027年正财影响支持务实、扎根的关系。", opportunities: "建立共同计划的好年份——财务、家庭或长期。", cautions: "务实可能挤占玩乐。关系需要喜悦，不仅仅是计划。", guidance: "一起做一件无趣的事（预算、日历），一起做一件有趣的事（旅行、爱好）。两者都建立伙伴关系。" },
      gui: { outlook: "对于癸水日主，2027年偏财影响支持流动、动态的关系。", opportunities: "自发连接与有意义的不期而遇的一年。", cautions: "流动的感觉也可能感觉不稳定。有些关系需要锚。", guidance: "欢迎意外。当有意义的事物浮现时，刻意投入，而不是假设它会自我维持。" }
    },
    growth: {
      jia: { outlook: "对于甲木日主，2027年伤官影响邀请您表达真实的声音，挑战过时的信念。", opportunities: "创意写作、公开演讲或任何表达性学科的强年。", cautions: "没有倾听的表达会变成独白。", guidance: "承诺一项创意实践。然后同等地承诺倾听——对反馈、对不同意的人、对您自己内在的反应。" },
      yi: { outlook: "对于乙木日主，2027年食神影响支持喜悦的学习与技能精炼。", opportunities: "深化现有热情或发现新热情的年份。纯粹的享受本身就是有效的成长路径。", cautions: "熟悉中的舒适可能阻止更深的拓展。", guidance: "学习您所爱的事物——刻意地略超出您现有技能水平。成长来自舒适的边缘。" },
      bing: { outlook: "对于丙火日主，2027年劫财影响通过竞争与同辈学习带来成长。", opportunities: "在同辈中寻找老师、加入学习社群、从友好挑战中受益的年份。", cautions: "不加约束地与同辈比较可能使您沮丧。", guidance: "加入一个同辈学习小组。以您过去的自己为衡量标准，而不是他人的巅峰。" },
      ding: { outlook: "对于丁火日主，2027年比肩影响支持独立的内在工作。", opportunities: "反思、个人项目与独自成长路径的年份。", cautions: "没有外部检验的内心工作可能变得自我参照。", guidance: "保持一项实践（写日记、冥想、阅读）。每月与一次外部对话平衡，以检验您的成长。" },
      wu: { outlook: "对于戊土日主，2027年正印影响强烈支持学习与研习。", opportunities: "利于正式学习、导师指导与资历积累的极佳年份。", cautions: "学习可能延迟应用。永久学生症是风险。", guidance: "挑选一件真正要掌握的事。然后教给某人——教学是学习的检验。" },
      ji: { outlook: "对于己土日主，2027年偏印影响支持非传统的学习路径。", opportunities: "自我导向的探索、灵性学习与信任直觉的年份。", cautions: "非传统路径可能变得零散。", guidance: "追随好奇心，但记录一切。建立一个系统，将零散的学习综合成可用的东西。" },
      geng: { outlook: "对于庚金日主，2027年正官影响通过自律带来结构化的成长。", opportunities: "实现明确目标、通过考试或完成难事的一年。", cautions: "没有目的的自律变成苦差事。", guidance: "设定三个有截止日期的明确目标。实现它们。但问为什么每一个重要——目的驱动自律。" },
      xin: { outlook: "对于辛金日主，2027年七杀影响通过挑战与转化带来成长。", opportunities: "突破性洞见与自我理解上有意义转变的一年。", cautions: "强度可能压倒您。可持续成长需要节奏。", guidance: "接受一个有意义挑战。给自己您认为需要两倍的时间。深度优先于速度。" },
      ren: { outlook: "对于壬水日主，2027年正财影响通过具体成果支持务实的成长。", opportunities: "将学习转化为可衡量成果的一年——项目、出版物、完成的作品。", cautions: "过度关注成果可能压抑过程的乐趣。", guidance: "交付一件事。然后交付另一件。但庆祝所做，而不仅仅是完成。" },
      gui: { outlook: "对于癸水日主，2027年偏财影响支持机会主义的学习与扩展性成长。", opportunities: "广泛阅读、多元体验与思想交叉授粉的一年。", cautions: "没有深度的广度可能变得肤浅。", guidance: "广泛探索——但反复回到一个主题。深度来自重访。" }
    }
  }
};

// ============================================================
// ANNUAL_2027 — expanded to 3-paragraph structure with corrected Ten Gods
// ============================================================
const ANNUAL_2027 = {
  en: {
    jia: {
      tenGod: "Hurting Officer",
      outlook: "In traditional BaZi, the 2027 Ding Fire meets a Jia Wood Day Master as the Hurting Officer — an influence associated with independent thinking, creative self-expression, and a willingness to challenge existing structures. You may find yourself more inclined to voice opinions and pursue work on your own terms. Whether this feels liberating or friction-prone depends on the rest of your chart.",
      opportunities: "Creative expression and independent thinking are highlighted.",
      cautions: "The urge to reform can ruffle feathers.",
      guidance: "Express ideas clearly and listen as much as you speak."
    },
    yi: {
      tenGod: "Eating God",
      outlook: "In traditional BaZi, the 2027 Ding Fire meets a Yi Wood Day Master as the Eating God — an influence associated with creativity, ease, and steady output. Some Yi Wood charts experience this as a supportive, pleasant year; others may find it tempts complacency. Balance depends on the full chart.",
      opportunities: "Skills deepen naturally; effort feels lighter.",
      cautions: "Comfort can slip into complacency.",
      guidance: "Take on one challenge beyond your current comfort zone."
    },
    bing: {
      tenGod: "Rob Wealth",
      outlook: "In traditional BaZi, the 2027 Ding Fire meets a Bing Fire Day Master as Rob Wealth — an influence associated with peer dynamics, shared resources, and energetic competition. This can be collaborative or financially challenging depending on how the chart handles shared energy.",
      opportunities: "Team-based work and joint ventures are energized.",
      cautions: "Financial competition is a real theme.",
      guidance: "Formalize shared arrangements in writing before starting."
    },
    ding: {
      tenGod: "Friend",
      outlook: "In traditional BaZi, the 2027 Ding Fire meets a Ding Fire Day Master as a Friend — an influence associated with self-reliance, personal initiative, and standing your ground alongside supportive equals. Charts that benefit from independence tend to find this year constructive.",
      opportunities: "Independent projects move forward.",
      cautions: "Independence can slide into isolation.",
      guidance: "Own your direction while inviting trusted input."
    },
    wu: {
      tenGod: "Direct Resource",
      outlook: "In traditional BaZi, the 2027 Ding Fire meets a Wu Earth Day Master as Direct Resource — one of the more supportive annual influences, associated with learning, mentorship, and building strong foundations. Strong charts may find it too comfortable; weak charts may benefit enormously.",
      opportunities: "Formal study, credentials, and mentorship are favored.",
      cautions: "Over-focus on preparation can delay action.",
      guidance: "Apply what you learn as you learn it."
    },
    ji: {
      tenGod: "Indirect Resource",
      outlook: "In traditional BaZi, the 2027 Ding Fire meets a Ji Earth Day Master as Indirect Resource — an influence associated with unconventional wisdom, sudden insight, and self-directed learning. This tends to be a quieter, more intuitive year than Direct Resource.",
      opportunities: "Exploration and introspection deepen.",
      cautions: "Scattered curiosity can become unfocused.",
      guidance: "Commit to one unconventional path for at least six months."
    },
    geng: {
      tenGod: "Direct Officer",
      outlook: "In traditional BaZi, the 2027 Ding Fire meets a Geng Metal Day Master as Direct Officer — an influence associated with career advancement, legitimate authority, and structured responsibility. Strong charts may find this year rewarding; weaker charts may find it demanding.",
      opportunities: "Career advancement and formal recognition are favored.",
      cautions: "Pressure and perfectionism are real risks.",
      guidance: "Accept one stretch responsibility while protecting your recovery."
    },
    xin: {
      tenGod: "Seven Killings",
      outlook: "In traditional BaZi, the 2027 Ding Fire meets a Xin Metal Day Master as Seven Killings — an influence associated with pressure, challenges, and the opportunity to prove resilience. Some charts channel this into breakthrough; others may find it genuinely taxing. Context matters.",
      opportunities: "Breakthroughs are possible under pressure.",
      cautions: "Burnout is a real risk if battles multiply.",
      guidance: "Choose two hard things, not ten. Delegate the rest."
    },
    ren: {
      tenGod: "Direct Wealth",
      outlook: "In traditional BaZi, the 2027 Ding Fire meets a Ren Water Day Master as Direct Wealth — an influence traditionally associated with steady income, practical results, and long-term financial planning. Whether this manifests as financial gain depends on whether the chart can comfortably manage Wealth.",
      opportunities: "Stable income and financial planning are favored.",
      cautions: "Over-attachment to money can strain what matters more.",
      guidance: "Set one clear financial goal and automate its progress."
    },
    gui: {
      tenGod: "Indirect Wealth",
      outlook: "In traditional BaZi, the 2027 Ding Fire meets a Gui Water Day Master as Indirect Wealth — an influence associated with business ventures, opportunities, and unexpected financial openings. This tends to be more volatile than Direct Wealth — more dynamic, less guaranteed.",
      opportunities: "Entrepreneurial and opportunistic openings appear.",
      cautions: "Volatility is the price of opportunity.",
      guidance: "Invest with a fixed risk budget; bank wins before reinvesting."
    }
  },
  zh: {
    jia: {
      tenGod: "伤官",
      outlook: "传统八字中，2027 年丁火与您的甲木日主相会，为「伤官」。这通常与独立思考、创造性自我表达，以及挑战既有结构的愿望相关。您可能会发现自己更倾向于表达观点，按自己的方式工作。这究竟带来解放感还是摩擦，取决于您命局的其他因素。",
      opportunities: "创意表达与独立思考受到突出。",
      cautions: "渴望改革容易引起摩擦。",
      guidance: "清晰表达想法，同时倾听不少于表达。"
    },
    yi: {
      tenGod: "食神",
      outlook: "传统八字中，2027 年丁火与您的乙木日主相会，为「食神」。这通常与创造力、轻松与稳定的产出相关。有些乙木命局会体验到这是支持性与愉悦的一年；有些则可能感到容易陷入自满。平衡取决于完整命局。",
      opportunities: "技能自然深化，努力感觉更轻松。",
      cautions: "舒适容易滑向自满。",
      guidance: "主动接受一个超出舒适区的挑战。"
    },
    bing: {
      tenGod: "劫财",
      outlook: "传统八字中，2027 年丁火与您的丙火日主相会，为「劫财」。这通常与同辈动态、共享资源与充满活力的竞争相关。这究竟是协作性还是财务压力，取决于命局如何处理共享的能量。",
      opportunities: "团队工作与合资项目被激活。",
      cautions: "财务竞争是本年度的真实主题。",
      guidance: "启动任何共享安排前，务必书面明确条款。"
    },
    ding: {
      tenGod: "比肩",
      outlook: "传统八字中，2027 年丁火与您的丁火日主相会，为「比肩」。这通常与自立、个人主动性与与同辈并肩而立相关。从独立中受益的命局往往觉得这一年富有建设性。",
      opportunities: "独立项目得以推进。",
      cautions: "独立可能滑入孤立。",
      guidance: "拥有您的方向，同时邀请值得信赖的意见。"
    },
    wu: {
      tenGod: "正印",
      outlook: "传统八字中，2027 年丁火与您的戊土日主相会，为「正印」。这是较具支持性的年度影响之一，与学习、导师指导与建立坚实基础相关。身强的命局可能觉得太舒适，身弱的命局则可能受益极大。",
      opportunities: "正式学习、资格认证与导师指导被青睐。",
      cautions: "过度专注于准备可能延迟行动。",
      guidance: "边学边用，学习的同时付诸实践。"
    },
    ji: {
      tenGod: "偏印",
      outlook: "传统八字中，2027 年丁火与您的己土日主相会，为「偏印」。这通常与非传统的智慧、突如其来的灵感与自主学习相关。这往往比正印更安静、更凭直觉。",
      opportunities: "探索与内省加深。",
      cautions: "分散的好奇心可能变得不专注。",
      guidance: "承诺一条非传统路径，至少坚持六个月。"
    },
    geng: {
      tenGod: "正官",
      outlook: "传统八字中，2027 年丁火与您的庚金日主相会，为「正官」。这通常与事业晋升、正当权威与结构化的责任相关。身强的命局可能觉得这一年收获颇丰；身弱的命局则可能感到压力较大。",
      opportunities: "事业晋升与正式认可被青睐。",
      cautions: "压力与完美主义是真实风险。",
      guidance: "接受一个拓展性的责任，同时保护您的恢复时间。"
    },
    xin: {
      tenGod: "七杀",
      outlook: "传统八字中，2027 年丁火与您的辛金日主相会，为「七杀」。这通常与压力、挑战及证明韧性的机会相关。有些命局会将其转化为突破；有些则可能感到相当吃力。背景很重要。",
      opportunities: "压力之下也可能出现突破。",
      cautions: "若战斗不断累积，疲劳过度是真实风险。",
      guidance: "选择两件难事，而非十件。其余交托他人。"
    },
    ren: {
      tenGod: "正财",
      outlook: "传统八字中，2027 年丁火与您的壬水日主相会，为「正财」。传统上与稳定收入、实际成果与长期财务规划相关。这是否会表现为财务收益，取决于命局是否能舒适地驾驭财星。",
      opportunities: "稳定收入与财务规划被青睐。",
      cautions: "对财富的过度执着可能伤害更重要之事。",
      guidance: "设定一个明确的财务目标，并使其进展自动化。"
    },
    gui: {
      tenGod: "偏财",
      outlook: "传统八字中，2027 年丁火与您的癸水日主相会，为「偏财」。这通常与商业投资、机遇与意外的财务开端相关。这往往比正财更具波动性——更动态，更少保证。",
      opportunities: "创业与机会性的开端出现。",
      cautions: "波动性是机遇的代价。",
      guidance: "以固定风险预算进行投资；所得先入袋，再考虑再投。"
    }
  }
};

// ============================================================
// MASTERS_BLESSINGS — 4-character idioms
// ============================================================
const MASTERS_BLESSINGS = {
  en: {
    // For strong charts — confident, forward-moving
    strong: "May the 2027 Fire Goat year empower your strength and light your path forward.",
    // For weak charts — reassuring, steady
    weak: "May the 2027 Fire Goat year bring you steady support and peaceful progress.",
    // For balanced or uncertain charts — harmonious
    balanced: "May the 2027 Fire Goat year flow with you in harmony and joyful balance.",
    // For charts with branch clashes — protective
    transitional: "May the 2027 Fire Goat year turn every change into a door to good fortune."
  },
  zh: {
    strong: "愿丁未火羊年助您一展所长，前路光明。",
    weak: "愿丁未火羊年为您带来稳健的支持与安宁的进展。",
    balanced: "愿丁未火羊年与您和合相融，喜乐圆满。",
    transitional: "愿丁未火羊年将每一次变动化为通往好运的门。"
  }
};

// ============================================================
// DEPRECATED — getDynamicWish is no longer used
// (Stage 2.4 will wire the new WISH_GUIDANCE objects directly in index.html)
// Kept here as a no-op shim so older calls don't break.
// ============================================================
function getDynamicWish(dayElement, wishKey, lang) {
  // Deprecated. Stage 2.4 will render structured objects instead.
  return "";
}
