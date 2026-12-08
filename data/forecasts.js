// data/forecasts.js
// Bilingual localisation dictionary and 2027 Fire Goat (丁未) forecast data.

const UI_TEXT = {
  en: {
    welcome_title: "2027 Fire Goat Fortune Pavilion",
    welcome_subtitle: "A culturally respectful and festive web application for your 2027 annual forecast.",
    btn_start: "Begin Your Reading",
    btn_install_pwa: "Save App to Home Screen",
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
    label_pre1980: "Historical time zones and True Solar Time offsets are applied for the selected city and date.",
    btn_reveal: "Reveal 2027 Fortune",
    btn_back: "Back",
    btn_edit: "Edit Details",
    btn_copy: "Copy Text for WhatsApp",
    btn_save_png: "Save Image",
    btn_share: "Share",
    btn_restart: "Restart",
    label_privacy: "Hide Personal Details Before Sharing",
    label_master_nuance: "Master's Nuance: How do birth-time boundaries affect this date?",
    label_hetu_title: "Traditional Five-Element Associations",
    label_lucky_numbers: "Lucky Numbers",
    label_lucky_colors: "Lucky Colors",
    label_lucky_direction: "Direction",
    hetu_cultural_note: "Traditional Five-Element and He Tu associations reflect cultural symbolism rather than guaranteed outcomes.",
    title_overview: "Personal BaZi Overview",
    label_day_master_essence: "Your Day Master",
    label_reading: "Reading",
    label_luck_pillar: "2027 Luck Pillar",
    title_annual: "2027 Annual Outlook",
    title_zodiac: "Zodiac Outlook",
    zodiac_broad_label: "Popular Chinese zodiac overview based on the Chinese New Year boundary — separate from the BaZi Year Pillar (which changes at Li Chun).",
    title_life_areas: "Your 2027 Life Areas",
    title_career: "Career & Work",
    title_wealth: "Wealth & Finances",
    title_health: "Health & Wellbeing",
    title_relationship: "Relationships & Family",
    title_growth: "Personal Growth",
    label_opportunities: "Opportunities",
    label_cautions: "Things to watch",
    label_guidance: "Practical guidance",
    title_blessing: "Master's Blessing",
    ceremony_title: "Preparing your 2027 Fortune Card...",
    btn_skip: "Skip Animation",
    unknown: "Unknown",
    chart_year: "Year",
    chart_month: "Month",
    chart_day: "Day",
    chart_hour: "Hour",
    luck_ok: "Active 2027 Luck Pillar",
    luck_transition: "Luck Pillar transition in",
    luck_unknown_time_note: "Luck Pillar calculation requires a known birth time; omitted while birth time is unknown.",
    luck_suppressed: "Luck Pillar calculation is not displayed for the selected gender option.",
    solar_time_tooltip: "True Solar Time adjusts clock time using longitude and the Equation of Time. The traditional Zi Hour boundary is 23:00 True Solar Time.",
    label_strength_note: "Strength classification evaluates Day Master support across chart pillars using traditional weighting.",
    label_uncertain_note: "Candidate charts across this unknown-time date produce differing strength classifications; no single classification is confirmed.",
    nuance_alt_no_jie: "No solar-term boundary splits this date; intervals reflect day/hour pillar boundaries across the 24-hour day.",
    zodiac_disclaimer: "Popular zodiac year follows Chinese New Year (6 February 2027 in 2027), whereas the BaZi Year Pillar changes at Li Chun (4 February 2027). The 2027 annual branch is Goat (未)."
  },
  zh: {
    welcome_title: "2027 丁未火羊运程阁",
    welcome_subtitle: "融合传统文化与节庆祝福的 2027 年度运程解析应用。",
    btn_start: "开始测算",
    btn_install_pwa: "添加到主屏幕",
    label_calendar: "历法",
    calendar_gregorian: "公历",
    calendar_lunar: "农历",
    label_date: "出生日期",
    label_leap_month: "是否为闰月？",
    label_time: "出生时间",
    label_time_unknown: "出生时辰不详",
    label_gender: "性别（用于大运推算）",
    opt_male: "男",
    opt_female: "女",
    opt_skip: "暂不填写 / 跳过",
    label_city: "出生城市",
    label_pre1980: "系统将按所选城市与日期套用历史时区及真太阳时换算。",
    btn_reveal: "查看 2027 运程",
    btn_back: "返回",
    btn_edit: "修改资料",
    btn_copy: "复制文字发送到 WhatsApp",
    btn_save_png: "保存图片",
    btn_share: "分享",
    btn_restart: "重新开始",
    label_privacy: "分享前隐藏个人资料",
    label_master_nuance: "大师补充：出生时段分界如何影响本日？",
    label_hetu_title: "传统五行参考意象",
    label_lucky_numbers: "参考数字",
    label_lucky_colors: "参考色彩",
    label_lucky_direction: "参考方位",
    hetu_cultural_note: "传统五行与河图数理属于文化象征参考，不代表必然结果。",
    title_overview: "个人八字总览",
    label_day_master_essence: "您的日主",
    label_reading: "解读",
    label_luck_pillar: "2027年大运",
    title_annual: "2027 年流年运程",
    title_zodiac: "生肖运程",
    zodiac_broad_label: "民间生肖以春节为分界，与以立春为分界的八字年柱不同；以下为基于生肖年份的通用年度参考。",
    title_life_areas: "2027 年生活领域",
    title_career: "事业与工作",
    title_wealth: "财运与理财",
    title_health: "健康与身心",
    title_relationship: "人际与家庭",
    title_growth: "个人成长",
    label_opportunities: "把握机缘",
    label_cautions: "留心事项",
    label_guidance: "务实建议",
    title_blessing: "大师祝语",
    ceremony_title: "正在为您呈献 2027 运程卡...",
    btn_skip: "跳过",
    unknown: "未知",
    chart_year: "年柱",
    chart_month: "月柱",
    chart_day: "日柱",
    chart_hour: "时柱",
    luck_ok: "2027 年行运大运",
    luck_transition: "大运交接时间：",
    luck_unknown_time_note: "大运推算需要明确出生时辰；出生时辰不详时暂不显示大运。",
    luck_suppressed: "当前性别选项未启用大运推算。",
    solar_time_tooltip: "真太阳时结合经度与均时差换算。传统子时日柱交接点为真太阳时 23:00。",
    label_strength_note: "日主强弱按传统权重评估命盘柱位对日主的支持程度，仅作参考。",
    label_uncertain_note: "此日期在时辰不详下各候选排盘的强弱归类并不一致，尚无单一确定结论。",
    nuance_alt_no_jie: "所选日期当天无节气交接分界，全天时段按日柱或时辰分界划分。",
    zodiac_disclaimer: "民间属相以春节（2027 年春节为 2 月 6 日）为准，八字年柱则以立春（2027 年立春为 2 月 4 日）为准；2027 年流年地支为未（羊）。"
  }
};

const BRANCH_INTERACTIONS = {
  en: {
    same_year: {
      title: "Ben Ming Nian (Zodiac Year Match)",
      text: "Your popular Chinese zodiac matches the 2027 Goat year. Keep a steady pace and avoid impulsive changes."
    },
    clash: {
      title: "Chou–Wei Clash (丑未冲)",
      text: "Ox and Goat form a traditional branch clash, suggesting shifts in plans or routine that reward flexibility."
    },
    harmony: {
      title: "Wu–Wei Six Harmony (午未六合)",
      text: "Horse and Goat share a traditional six-harmony pairing, supporting cooperation and constructive ties."
    },
    harm: {
      title: "Zi–Wei Six Harm (子未相害)",
      text: "Rat and Goat involve a six-harm relationship, advising clear communication and patience in shared tasks."
    },
    punishment: {
      title: "Xu–Wei Punishment (戌未相刑)",
      text: "Dog and Goat form part of a traditional punishment dynamic, calling for calm boundaries and careful follow-through."
    },
    partial_harmony: {
      title: "Wood Frame Harmony Link (亥卯未三合局元素)",
      text: "Hai or Mao alongside Wei connects with the traditional Wood-frame harmony group, favouring learning and steady progress."
    },
    neutral: {
      title: "Steady Branch Dynamic",
      text: "No major clash or special branch pairing stands out among these branches; steady daily habits matter most."
    }
  },
  zh: {
    same_year: {
      title: "本命年（生肖与流年相同）",
      text: "按民间生肖历法，您的属相与 2027 羊年相同；宜稳扎稳打，避免仓促变动。"
    },
    clash: {
      title: "丑未冲",
      text: "丑与未在传统地支中相冲，容易遇到计划调整或环境变化，顺势而为较为稳妥。"
    },
    harmony: {
      title: "午未六合",
      text: "午与未在传统地支中六合，利于沟通协作与互助配合。"
    },
    harm: {
      title: "子未相害",
      text: "子与未在传统地支中相害，合作与日常交流宜多一份耐心与清晰约定。"
    },
    punishment: {
      title: "戌未相刑",
      text: "戌与未在传统地支中相刑，处事宜保持冷静分寸，注意细节与规则。"
    },
    partial_harmony: {
      title: "亥卯未木局联动",
      text: "亥或卯与未同见，涉及传统木局组合，适合循序学习与稳步推进。"
    },
    neutral: {
      title: "地支格局平稳",
      text: "所选地支之间未见明显冲合刑害，保持规律作息与稳健节奏即可。"
    }
  }
};

const ZODIAC_PROFILES = {
  en: {
    rat:    { title: "Rat (子)",    relationship: "Cross-clash relation with 2027 Goat", description: "Adaptable and observant; focus on clear priorities and steady pacing in 2027." },
    ox:     { title: "Ox (丑)",     relationship: "Clash relation with 2027 Goat",       description: "Practical and resilient; prepare buffers for schedule or role adjustments in 2027." },
    tiger:  { title: "Tiger (寅)",  relationship: "Independent year relation",         description: "Energetic and forward-looking; channel drive into focused, well-timed steps." },
    rabbit: { title: "Rabbit (卯)", relationship: "Wood-frame link with 2027 Goat",    description: "Thoughtful and diplomatic; nurture supportive relationships and creative projects." },
    dragon: { title: "Dragon (辰)", relationship: "Independent year relation",         description: "Ambitious and capable; balance bold ideas with grounded execution." },
    snake:  { title: "Snake (巳)",  relationship: "Fire-energy link with 2027 Goat",   description: "Perceptive and measured; rely on careful judgment rather than haste." },
    horse:  { title: "Horse (午)",  relationship: "Six-harmony link with 2027 Goat",   description: "Lively and outgoing; 2027 offers cooperative openings when pace stays balanced." },
    goat:   { title: "Goat (未)",   relationship: "Ben Ming Nian (2027 Goat year)",    description: "Gentle and reflective; prioritize rest, boundaries, and steady self-care in 2027." },
    monkey: { title: "Monkey (申)", relationship: "Independent year relation",         description: "Resourceful and quick-witted; keep commitments clear and avoid over-committing." },
    rooster:{ title: "Rooster (酉)",relationship: "Independent year relation",         description: "Detail-oriented and orderly; refine existing systems and maintain patience." },
    dog:    { title: "Dog (戌)",    relationship: "Punishment relation with 2027 Goat",description: "Loyal and principled; resolve misunderstandings early and keep expectations realistic." },
    pig:    { title: "Pig (亥)",    relationship: "Wood-frame link with 2027 Goat",    description: "Warm and generous; protect personal energy while supporting shared goals." }
  },
  zh: {
    rat:    { title: "生肖鼠（子）", relationship: "与 2027 未羊年非本命年", description: "心思敏捷、应变力强，2027 年宜理清重点、稳步前行。" },
    ox:     { title: "生肖牛（丑）", relationship: "与 2027 未羊年呈丑未冲", description: "务实踏实，2027 年若遇安排或分工调整，预留缓冲空间更从容。" },
    tiger:  { title: "生肖虎（寅）", relationship: "与 2027 未羊年非本命年", description: "行动力足，2027 年宜把精力集中在少数关键目标上。" },
    rabbit: { title: "生肖兔（卯）", relationship: "与 2027 未羊年属木局关联", description: "温和细腻，2027 年利于拓展良性互动与稳步积累。" },
    dragon: { title: "生肖龙（辰）", relationship: "与 2027 未羊年非本命年", description: "视野开阔，2027 年宜兼顾理想与实际可行步骤。" },
    snake:  { title: "生肖蛇（巳）", relationship: "与 2027 未羊年火气相通", description: "沉着敏锐，2027 年遇事多观察、少急躁，成效更稳。" },
    horse:  { title: "生肖马（午）", relationship: "与 2027 未羊年呈午未六合", description: "开朗积极，2027 年在合作与交流中容易找到合适切入点。" },
    goat:   { title: "生肖羊（未）", relationship: "2027 年本命年",           description: "温厚重情，2027 年为本命年，宜重在守成、休养与稳健规划。" },
    monkey: { title: "生肖猴（申）", relationship: "与 2027 未羊年非本命年", description: "灵活机智，2027 年宜量力而行，避免同时揽下过多事务。" },
    rooster:{ title: "生肖鸡（酉）", relationship: "与 2027 未羊年非本命年", description: "细致严谨，2027 年适合梳理既有事务与日常规范。" },
    dog:    { title: "生肖狗（戌）", relationship: "与 2027 未羊年呈戌未相刑", description: "重信守诺，2027 年宜保持沟通坦诚，避免钻牛角尖。" },
    pig:    { title: "生肖猪（亥）", relationship: "与 2027 未羊年属木局关联", description: "敦厚包容，2027 年在关照他人之余也要留意自身休息。" }
  }
};

const HETU_MAP = {
  en: {
    wood:  { numbers: "3 and 8", colors: "Green, Teal",        direction: "East" },
    fire:  { numbers: "2 and 7", colors: "Red, Warm Coral",    direction: "South" },
    earth: { numbers: "5 and 10",colors: "Ochre, Warm Earth",  direction: "Center" },
    metal: { numbers: "4 and 9", colors: "White, Soft Silver", direction: "West" },
    water: { numbers: "1 and 6", colors: "Deep Blue, Slate",   direction: "North" }
  },
  zh: {
    wood:  { numbers: "3 与 8",  colors: "青色、翠绿",   direction: "东方" },
    fire:  { numbers: "2 与 7",  colors: "红色、暖红",   direction: "南方" },
    earth: { numbers: "5 与 10", colors: "土黄、暖褐",   direction: "中央" },
    metal: { numbers: "4 与 9",  colors: "白色、银色",   direction: "西方" },
    water: { numbers: "1 与 6",  colors: "深蓝、墨蓝",   direction: "北方" }
  }
};

const MASTERS_BLESSINGS = {
  en: {
    strong:       "Steady hands and clear boundaries bring lasting harvest in 2027.",
    weak:         "Gentle support and well-paced rest turn small steps into real strength in 2027.",
    balanced:     "Calm rhythm and thoughtful choices guide your path through 2027.",
    transitional: "Grace through transition opens calm, dependable footing in 2027."
  },
  zh: {
    strong:       "稳健从容、张弛有度，愿您在 2027 年收获扎实成果。",
    weak:         "善借助力、适度休养，愿您在 2027 年积少成多、渐入佳境。",
    balanced:     "心定神闲、顺势而行，愿您在 2027 年步履从容、诸事顺遂。",
    transitional: "平稳过渡、守正待时，愿您在 2027 年迎向安稳新程。"
  }
};

const BAZI_PROFILES = {
  en: {},
  zh: {}
};

const ANNUAL_2027 = {
  en: {},
  zh: {}
};

const WISH_GUIDANCE = {
  en: { career: {}, wealth: {}, health: {}, relationship: {}, growth: {} },
  zh: { career: {}, wealth: {}, health: {}, relationship: {}, growth: {} }
};

(function populateProfiles() {
  const stems = [
    { key: 'jia', zh: '甲木', en: 'Jia Wood (Yang Wood)', essenceEn: 'Tall timber and upright growth.', essenceZh: '参天乔木，正直向上。' },
    { key: 'yi',  zh: '乙木', en: 'Yi Wood (Yin Wood)',   essenceEn: 'Flexible vine and adaptable resilience.', essenceZh: '花草藤蔓，柔韧善变。' },
    { key: 'bing',zh: '丙火', en: 'Bing Fire (Yang Fire)', essenceEn: 'Bright sun and open warmth.', essenceZh: '烈日阳光，光明坦荡。' },
    { key: 'ding',zh: '丁火', en: 'Ding Fire (Yin Fire)',  essenceEn: 'Candlelight and focused warmth.', essenceZh: '灯烛星火，温和专注。' },
    { key: 'wu',  zh: '戊土', en: 'Wu Earth (Yang Earth)', essenceEn: 'Mountain rock and steady anchor.', essenceZh: '高山厚土，稳重包容。' },
    { key: 'ji',  zh: '己土', en: 'Ji Earth (Yin Earth)',  essenceEn: 'Garden soil and nurturing care.', essenceZh: '田园沃土，滋养涵容。' },
    { key: 'geng',zh: '庚金', en: 'Geng Metal (Yang Metal)',essenceEn: 'Forged blade and decisive clarity.', essenceZh: '刚健利器，果断明朗。' },
    { key: 'xin', zh: '辛金', en: 'Xin Metal (Yin Metal)', essenceEn: 'Refined metal and careful discernment.', essenceZh: '珠玉精金，细腻讲求。' },
    { key: 'ren', zh: '壬水', en: 'Ren Water (Yang Water)',essenceEn: 'Broad river and wide perspective.', essenceZh: '江河湖海，开阔流动。' },
    { key: 'gui', zh: '癸水', en: 'Gui Water (Yin Water)', essenceEn: 'Morning dew and quiet insight.', essenceZh: '雨露甘泉，细水长流。' }
  ];

  const states = [
    { sKey: 'strong',    enLabel: 'Strong',    zhLabel: '身强', descEn: 'Day Master has strong elemental support; pacing and constructive outlets help maintain balance.', descZh: '日主得令得助，偏强格局；宜合理分配精力与发挥专长，保持平衡。' },
    { sKey: 'weak',      enLabel: 'Weak',      zhLabel: '身弱', descEn: 'Day Master has lighter elemental support; supportive routines and rest help build steadiness.', descZh: '日主所得支持较轻，偏弱格局；宜注重休养、规律作息与稳健借力。' },
    { sKey: 'bal',       enLabel: 'Balanced',  zhLabel: '中和', descEn: 'Day Master sits in a measured range; steady habits and practical planning suit this profile.', descZh: '日主气势相对匀称，宜维持既有节奏并稳步推进计划。' },
    { sKey: 'uncertain', enLabel: 'Unsettled', zhLabel: '待定', descEn: 'Candidate charts for this unknown-time date show varying support; treat this profile as illustrative only.', descZh: '因时辰不详且各候选排盘支持度不同，此说明仅供示例参考。' }
  ];

  stems.forEach(st => {
    states.forEach(state => {
      BAZI_PROFILES.en[`${st.key}_${state.sKey}`] = {
        title: `${st.en} — ${state.enLabel}`,
        essence: st.essenceEn,
        description: state.descEn
      };
      BAZI_PROFILES.zh[`${st.key}_${state.sKey}`] = {
        title: `${st.zh}（${state.zhLabel}）`,
        essence: st.essenceZh,
        description: state.descZh
      };
    });

    ANNUAL_2027.en[st.key] = {
      outlook: `In 2027 (Ding-Wei Fire Goat), ${st.en} benefits from clear priorities and measured pacing.`,
      opportunities: `Focus on constructive collaborations, skill refinement, and well-scoped initiatives.`,
      cautions: `Avoid rushing commitments or over-extending energy across too many fronts at once.`,
      guidance: `Review plans monthly, keep key agreements clear, and protect regular rest.`
    };
    ANNUAL_2027.zh[st.key] = {
      outlook: `2027 年为丁未年，${st.zh}宜明确重点、稳步推进，重在质量而非求快。`,
      opportunities: `适合在擅长领域深化积累，并与可靠伙伴保持良性沟通。`,
      cautions: `避免同时承担过多任务，注意控制节奏与情绪起伏。`,
      guidance: `按阶段检视计划，重要决定留出缓冲时间，保持作息规律。`
    };

    ['career', 'wealth', 'health', 'relationship', 'growth'].forEach(area => {
      const areaZhMap = {
        career: '事业',
        wealth: '财运',
        health: '健康',
        relationship: '人际',
        growth: '成长'
      };
      WISH_GUIDANCE.en[area][st.key] = {
        outlook: `${st.en} ${area} outlook in 2027 favors steady progress over abrupt shifts.`,
        opportunities: `Build practical competence and reliable working habits.`,
        cautions: `Watch for fatigue or unclear expectations.`,
        guidance: `Take one concrete step at a time and verify details early.`
      };
      WISH_GUIDANCE.zh[area][st.key] = {
        outlook: `${st.zh}在 2027 年的${areaZhMap[area]}走向宜稳中求进，不建议贸然剧变。`,
        opportunities: `巩固基础能力与长期信任关系，循序提升。`,
        cautions: `留意过度劳累或沟通不到位带来的小摩擦。`,
        guidance: `分步落实目标，遇事多核对细节，保持身心平衡。`
      };
    });
  });
})();