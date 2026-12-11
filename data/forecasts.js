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
    annual_disclaimer: "These are traditional elemental and Ten Gods associations. Their actual influence depends on the complete BaZi chart and should not be interpreted as a standalone prediction.",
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
    zodiac_disclaimer: "Popular zodiac year follows Chinese New Year (6 February 2027 in 2027), whereas the BaZi Year Pillar changes at Li Chun (4 February 2027). The 2027 annual branch is Goat."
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
    annual_disclaimer: "以上为传统五行与十神关系的概括，其实际作用仍须结合完整八字命盘判断，不宜单独视为个人运势定论。",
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
      title: "Chou–Wei Clash",
      text: "Ox and Goat form a traditional branch clash, suggesting shifts in plans or routine that reward flexibility."
    },
    harmony: {
      title: "Wu–Wei Six Harmony",
      text: "Horse and Goat share a traditional six-harmony pairing, supporting cooperation and constructive ties."
    },
    harm: {
      title: "Zi–Wei Six Harm",
      text: "Rat and Goat involve a six-harm relationship, advising clear communication and patience in shared tasks."
    },
    punishment: {
      title: "Xu–Wei Punishment",
      text: "Dog and Goat form part of a traditional punishment dynamic, calling for calm boundaries and careful follow-through."
    },
    partial_harmony: {
      title: "Wood Frame Harmony Link",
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
    rat: {
      title: "Rat",
      relationship: "Six Harm relationship with the 2027 Goat year",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); Six Harm relationship with the 2027 Goat year. Adaptable and observant; focus on clear priorities, steady pacing, and clear communication when sharing plans."
    },
    ox: {
      title: "Ox",
      relationship: "Six Clash relationship with the 2027 Goat year",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); Six Clash relationship with the 2027 Goat year. Practical and steady; build extra time buffers around role or schedule changes and keep priorities clear."
    },
    tiger: {
      title: "Tiger",
      relationship: "No direct standalone pairing with the 2027 Goat year",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); no direct standalone pairing with the 2027 Goat year. Energetic and forward-looking; channel drive into focused, well-timed steps."
    },
    rabbit: {
      title: "Rabbit",
      relationship: "Partial Wood Three Harmony connection with the 2027 Goat year",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); partial Wood Three Harmony connection with the 2027 Goat year (not a complete combination on its own). Thoughtful and diplomatic; nurture supportive relationships and steady creative or learning habits."
    },
    dragon: {
      title: "Dragon",
      relationship: "No direct standalone pairing with the 2027 Goat year",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); no direct standalone pairing with the 2027 Goat year. Ambitious and capable; pair broad vision with grounded, step-by-step execution."
    },
    snake: {
      title: "Snake",
      relationship: "Shared Fire-element association with the 2027 Fire Goat year",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); shared Fire-element association with the 2027 Fire Goat year, not a formal branch pairing. Perceptive and measured; rely on careful observation and steady pacing rather than haste."
    },
    horse: {
      title: "Horse",
      relationship: "Six Harmony relationship with the 2027 Goat year",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); Six Harmony relationship with the 2027 Goat year. Lively and outgoing; cooperative openings come easily when pace and commitments stay balanced."
    },
    goat: {
      title: "Goat",
      relationship: "Ben Ming Nian (2027 Goat year)",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); Ben Ming Nian (matching the 2027 Goat year). Gentle and reflective; prioritize rest, clear boundaries, and steady self-care across the year."
    },
    monkey: {
      title: "Monkey",
      relationship: "No direct standalone pairing with the 2027 Goat year",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); no direct standalone pairing with the 2027 Goat year. Resourceful and quick-witted; keep commitments clear and avoid taking on too much at once."
    },
    rooster: {
      title: "Rooster",
      relationship: "No direct standalone pairing with the 2027 Goat year",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); no direct standalone pairing with the 2027 Goat year. Detail-oriented and orderly; refine existing routines and maintain patience with others."
    },
    dog: {
      title: "Dog",
      relationship: "Partial punishment relationship with the 2027 Goat branch",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); a partial punishment relationship with the 2027 Goat branch; the complete Ox–Dog–Goat punishment requires the Ox, Dog, and Goat branches together. Loyal and principled; keep communication clear and calm, and avoid holding onto rigid expectations."
    },
    pig: {
      title: "Pig",
      relationship: "No direct standalone clash or harmony pairing with the 2027 Goat year",
      description: "Popular zodiac follows the Chinese New Year boundary (distinct from the BaZi Year Pillar at Li Chun); no direct standalone clash or harmony pairing with the 2027 Goat year. Warm and generous; protect personal rest and boundaries while supporting shared goals."
    }
  },
  zh: {
    rat: {
      title: "生肖鼠（子）",
      relationship: "与 2027 未羊年呈子未相害关系",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；与 2027 未羊年呈子未相害关系。心思敏捷、应变力强，2027 年宜理清重点、稳步前行，沟通协作时多留耐心与清晰约定。"
    },
    ox: {
      title: "生肖牛（丑）",
      relationship: "与 2027 未羊年呈丑未相冲关系",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；与 2027 未羊年呈丑未相冲关系。务实踏实，2027 年若遇安排或分工调整，预留缓冲空间更从容。"
    },
    tiger: {
      title: "生肖虎（寅）",
      relationship: "单独与 2027 未羊年并无直接冲合关系",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；单独与 2027 未羊年并无直接冲合关系。行动力足，2027 年宜把精力集中在少数关键目标上，稳步推进。"
    },
    rabbit: {
      title: "生肖兔（卯）",
      relationship: "与 2027 未羊年属木局半合关联",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；与 2027 未羊年属木局半合关联（非单独成局）。温和细腻，2027 年利于拓展良性互动、稳步积累与专心学习。"
    },
    dragon: {
      title: "生肖龙（辰）",
      relationship: "单独与 2027 未羊年并无直接冲合关系",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；单独与 2027 未羊年并无直接冲合关系。视野开阔，2027 年宜兼顾长远想法与实际可行的步骤。"
    },
    snake: {
      title: "生肖蛇（巳）",
      relationship: "与 2027 丁未火羊年属火气相通",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；与 2027 丁未火羊年属火气相通，非正式地支配对。沉着敏锐，2027 年遇事多观察、少急躁，成效更稳。"
    },
    horse: {
      title: "生肖马（午）",
      relationship: "与 2027 未羊年呈午未六合关系",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；与 2027 未羊年呈午未六合关系。开朗积极，2027 年在合作与交流中容易找到合适切入点，保持节奏即可。"
    },
    goat: {
      title: "生肖羊（未）",
      relationship: "2027 年本命年",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；2027 年为本命年。温厚重情，2027 年为本命年，宜重在守成、休养与稳健规划。"
    },
    monkey: {
      title: "生肖猴（申）",
      relationship: "单独与 2027 未羊年并无直接冲合关系",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；单独与 2027 未羊年并无直接冲合关系。灵活机智，2027 年宜量力而行，避免同时揽下过多事务。"
    },
    rooster: {
      title: "生肖鸡（酉）",
      relationship: "单独与 2027 未羊年并无直接冲合关系",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；单独与 2027 未羊年并无直接冲合关系。细致严谨，2027 年适合梳理既有事务与日常规范，多一份耐心。"
    },
    dog: {
      title: "生肖狗（戌）",
      relationship: "与 2027 未羊年有戌未相刑的部分关系",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；与 2027 未羊年有戌未相刑的部分关系；完整的丑戌未三刑，则须丑、戌、未三支齐备。重信守诺，2027 年宜保持沟通坦诚、处事留有分寸，避免钻牛角尖。"
    },
    pig: {
      title: "生肖猪（亥）",
      relationship: "单独与 2027 未羊年并无直接冲合关系",
      description: "民间生肖以春节为分界（与以立春为分界的八字年柱不同）；单独与 2027 未羊年并无直接冲合关系。敦厚包容，2027 年在关照他人之余，也要留意自身休息与界限。"
    }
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
    strong:    "Steady hands and clear boundaries bring lasting harvest in 2027.",
    weak:      "Gentle support and well-paced rest turn small steps into real strength in 2027.",
    balanced:  "Calm rhythm and thoughtful choices guide your path through 2027.",
    uncertain: "Grace through shifting moments opens calm, dependable footing in 2027."
  },
  zh: {
    strong:    "稳健从容、张弛有度，愿您在 2027 年收获扎实成果。",
    weak:      "善借助力、适度休养，愿您在 2027 年积少成多、渐入佳境。",
    balanced:  "心定神闲、顺势而行，愿您在 2027 年步履从容、诸事顺遂。",
    uncertain: "平稳过渡、守正待时，愿您在 2027 年迎向安稳新程。"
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
    {
      key: 'jia',
      zh: '甲木',
      en: 'Jia Wood',
      essenceEn: 'Tall timber standing firm—upright, direct, and self-directed.',
      essenceZh: '如参天乔木，正直向上、富有担当。',
      strengthEn: {
        strong: 'With strong elemental support, Jia Wood has abundant forward push and determination; channel that drive into clear priorities and listen well so firmness does not harden into stubbornness.',
        weak: 'With lighter elemental support, Jia Wood thrives best when backed by steady routines, supportive peers, and manageable steps rather than trying to carry every heavy task alone.',
        bal: 'With a fairly even balance of support, Jia Wood can move forward steadily when goals are realistic and daily habits stay consistent.',
        uncertain: 'Because strength is uncertain—such as when birth time is unknown or candidate charts differ—this profile is an illustrative starting point rather than a confirmed personal reading, and should not be read as Balanced.'
      },
      strengthZh: {
        strong: '日主气势较旺时，行动力与主见突出，宜把劲头用在明确方向上，多听不同意见，避免过于固执。',
        weak: '日主支持较轻时，更适合借助稳妥节奏、同伴协作与循序步骤推进事务，不必独自硬扛所有重担。',
        bal: '日主支持相对匀称，在目标切合实际、作息规律的情况下，容易保持稳健步调。',
        uncertain: '因强弱尚不明确（如出生时辰不详或各候选盘存在差异），此说明仅供示例参考，并非已确认的个人解读，亦不等同于“中和”。'
      },
      annualEn: {
        outlook: 'In 2027 (Ding–Wei), Jia Wood meets Ding Fire—a Hurting Officer relationship—alongside Wei Earth with hidden stems Ji, Ding, and Yi. This pairing highlights self-expression, refinement of ideas, and balancing outward initiative with grounded follow-through.',
        opportunities: 'Refining creative or practical projects, sharing clear ideas constructively, and turning rough concepts into structured plans.',
        cautions: 'Speaking too sharply when impatient, starting too many new initiatives at once, or overlooking practical constraints.',
        guidance: 'Pair bold ideas with a concrete next step and pause before sending candid feedback.'
      },
      annualZh: {
        outlook: '2027 年为丁未年，对甲木而言，天干见 丁 火为“伤官”关系，地支 未 土藏干为 己、丁、乙。整体呈现出想表达、想改进的氛围，同时也需要兼顾现实落地。',
        opportunities: '适合打磨创意或工作方法、提出务实建议，并把零散想法整理成清晰方案。',
        cautions: '急躁时语气过直、同时铺开太多新事，或忽略现实条件与时间成本。',
        guidance: '想法先落到可执行的下一步，表达意见前多留半拍缓冲。'
      },
      careerNuanceEn: {
        strong: 'Let others weigh in before locking in decisions.',
        weak: 'Pace your workload so you are not carrying unshared pressure.',
        bal: '',
        uncertain: ''
      },
      careerNuanceZh: {
        strong: '多听他人视角再拍板。',
        weak: '合理控制任务量，避免独自承担过多压力。',
        bal: '',
        uncertain: ''
      },
      areasEn: {
        career: {
          outlook: 'Focuses on how you shape projects, solve problems, and communicate your approach.',
          opportunities: 'Proposing practical improvements and taking ownership of well-defined tasks.',
          cautions: 'Clashing over style or rushing ahead before alignment.',
          guidance: 'Clarify expectations early and back up ideas with clear facts.'
        },
        wealth: {
          outlook: 'Centers on steady household budgeting and intentional spending choices.',
          opportunities: 'Trimming recurring costs you no longer use and planning ahead for known expenses.',
          cautions: 'Impulse buys tied to mood swings or overcommitting to side projects.',
          guidance: 'Set a clear spending limit before shopping and review bills monthly.'
        },
        health: {
          outlook: 'Highlights keeping a steady daily rhythm and easing mental tension.',
          opportunities: 'Short outdoor walks, regular meal times, and simple stretching routines.',
          cautions: 'Skipping rest when absorbed in a project. (General wellbeing guidance only, not medical advice.)',
          guidance: 'Build brief breaks into long screen or desk blocks.'
        },
        relationship: {
          outlook: 'Emphasizes warmth, patience, and everyday reliability with family and friends.',
          opportunities: 'Having unhurried conversations and lending practical help where welcomed.',
          cautions: 'Taking a blunt tone with loved ones after a busy day.',
          guidance: 'Share what you need calmly and listen without rushing to fix everything.'
        },
        growth: {
          outlook: 'Supports learning new skills and testing fresh perspectives in a structured way.',
          opportunities: 'Taking on a focused course, reading outside your usual topic, or keeping brief reflection notes.',
          cautions: 'Losing interest midway or turning every lesson into a test of perfection.',
          guidance: 'Pick one skill to practice weekly and value steady progress.'
        }
      },
      areasZh: {
        career: {
          outlook: '侧重工作方式调整、问题解决与沟通表达。',
          opportunities: '优化现有流程、承担分工明确的专项任务。',
          cautions: '因做法不同产生摩擦，或未达成共识便急于推进。',
          guidance: '事先对齐目标与标准，用事实与条理支撑观点。'
        },
        wealth: {
          outlook: '重在日常预算管理与理性消费习惯。',
          opportunities: '清理不常用的固定支出，提前为已知开支做准备。',
          cautions: '情绪波动时冲动消费，或对副业与合作投入过多资金。',
          guidance: '消费前先设预算上限，每月定期核对账目。'
        },
        health: {
          outlook: '重在维持规律作息与舒缓紧绷感。',
          opportunities: '安排户外散步、固定用餐时间与简单伸展。',
          cautions: '投入事务时忽略休息与作息。（以上仅为一般身心保健参考，不构成医疗建议。）',
          guidance: '长时间伏案或用眼后，主动起身活动片刻。'
        },
        relationship: {
          outlook: '重在家人与朋友间的真诚沟通与日常照应。',
          opportunities: '趁空闲聊聊天、主动提供力所能及的协助。',
          cautions: '忙碌后把工作情绪带回家，说话过于直接。',
          guidance: '平和表达真实想法，耐心倾听对方感受。'
        },
        growth: {
          outlook: '适合有条理地学习新知与拓展视野。',
          opportunities: '参加短期课程、阅读跨领域内容或记录心得。',
          cautions: '三分钟热度，或把每件事都要求做到完美。',
          guidance: '每周选定一个小目标持续练习，重在积累。'
        }
      }
    },
    {
      key: 'yi',
      zh: '乙木',
      en: 'Yi Wood',
      essenceEn: 'Flexible vine and garden greenery—adaptable, perceptive, and persistent.',
      essenceZh: '如花草藤蔓，柔韧灵动、善解人意且具韧性。',
      strengthEn: {
        strong: 'With strong elemental support, Yi Wood has steady stamina and resourcefulness; balance flexibility with clear boundaries so you do not over-accommodate or scatter focus.',
        weak: 'With lighter elemental support, Yi Wood does best when leaning on supportive relationships, gentle routines, and realistic pacing rather than stretching thin for everyone.',
        bal: 'With balanced support, Yi Wood can adapt smoothly to changing conditions while keeping a dependable core routine.',
        uncertain: 'Because strength is uncertain—such as when birth time is unknown or candidate charts differ—this profile is illustrative only rather than a confirmed reading, and should not be treated as Balanced.'
      },
      strengthZh: {
        strong: '日主气势较旺时，耐力与应变力较足，宜把握边界，避免过度迁就他人或分散精力。',
        weak: '日主支持较轻时，更适合依靠良性助力、温和作息与适度节奏，不必勉强照顾所有人的需求。',
        bal: '日主支持相对匀称，顺应变化的同时也能守住自身节奏。',
        uncertain: '因强弱尚不明确（如出生时辰不详或各候选盘存在差异），此说明仅供示例参考，并非已确认的个人解读，亦不等同于“中和”。'
      },
      annualEn: {
        outlook: 'In 2027 (Ding–Wei), Yi Wood meets Ding Fire—an Eating God relationship—alongside Wei Earth with hidden stems Ji, Ding, and Yi. This points toward thoughtful craft, supportive exchanges, and patient cultivation over rushed showiness.',
        opportunities: 'Polishing a skill or craft, building cooperative goodwill, and working steadily on long-term habits.',
        cautions: 'Over-thinking minor details, hesitating when a simple choice is needed, or taking on too many side requests.',
        guidance: 'Keep your daily routine simple, set a clear decision window, and focus on what you can sustain.'
      },
      annualZh: {
        outlook: '2027 年为丁未年，对乙木而言，天干见 丁 火为“食神”关系，地支 未 土藏干为 己、丁、乙。整体更利于稳步耕耘、细水长流，而非急功近利。',
        opportunities: '适合打磨拿手技能、维持良好人际互动，并把长期习惯做实。',
        cautions: '过度纠结细枝末节、做决定时犹豫不决，或额外揽下过多事务。',
        guidance: '精简日常安排，为重要决定设定时间节点，专注可持续之事。'
      },
      careerNuanceEn: {
        strong: 'Channel steady energy into one clear deliverable at a time.',
        weak: 'Protect your time so helpfulness does not turn into exhaustion.',
        bal: '',
        uncertain: ''
      },
      careerNuanceZh: {
        strong: '把充沛耐力集中在一项明确产出上。',
        weak: '守住时间边界，避免热心过度导致疲惫。',
        bal: '',
        uncertain: ''
      },
      areasEn: {
        career: {
          outlook: 'Highlights steady execution, cooperation, and refining how work is presented.',
          opportunities: 'Supporting team coordination, improving presentation quality, and building trust over time.',
          cautions: 'Getting bogged down in perfectionism or saying yes to every extra request.',
          guidance: 'Prioritize high-value tasks first and state your capacity clearly.'
        },
        wealth: {
          outlook: 'Emphasizes careful pacing, comparing value, and avoiding unnecessary financial friction.',
          opportunities: 'Tracking small daily expenses and building a modest savings habit.',
          cautions: 'Small frequent spending adding up unnoticed or committing funds without clear terms.',
          guidance: 'Keep a simple ledger of daily spending and check terms carefully.'
        },
        health: {
          outlook: 'Centers on gentle movement, restful sleep, and easing quiet stress.',
          opportunities: 'Light walking or stretching, evening wind-down habits, and fresh air.',
          cautions: 'Holding tension inside without taking real downtime. (General wellbeing guidance only, not medical advice.)',
          guidance: 'Create a calm evening routine away from screens before bed.'
        },
        relationship: {
          outlook: 'Focuses on tact, empathy, and keeping family bonds warm through small gestures.',
          opportunities: 'Smooth mediation in group plans and thoughtful check-ins with relatives.',
          cautions: 'Bottling up unspoken wishes to keep peace.',
          guidance: 'Express preferences gently and clearly before resentment builds.'
        },
        growth: {
          outlook: 'Encourages gradual self-improvement, craft, and reflective learning.',
          opportunities: 'Practicing a skill regularly and learning from peers.',
          cautions: 'Second-guessing yourself after making a choice.',
          guidance: 'Treat each step as useful feedback rather than a final verdict.'
        }
      },
      areasZh: {
        career: {
          outlook: '侧重稳健配合、细致落实与成果呈现。',
          opportunities: '做好团队衔接、提升工作品质，积累长期口碑。',
          cautions: '陷入过度挑剔，或因为不好意思拒绝而接下过多额外工作。',
          guidance: '先抓核心任务，适度说明自身可承担的范围。'
        },
        wealth: {
          outlook: '重在量力而行、比较性价比与稳妥储蓄。',
          opportunities: '记录零碎开销，培养固定的储蓄习惯。',
          cautions: '小额支出积少成多，或在条件未明朗时仓促作资金承诺。',
          guidance: '养成记账习惯，付款或签约前多核对细节。'
        },
        health: {
          outlook: '重在温和运动、充足睡眠与舒缓内心压力。',
          opportunities: '进行散步、伸展等舒缓活动，调整晚间作息。',
          cautions: '把心事闷在心里，看似平静实则紧绷。（以上仅为一般身心保健参考，不构成医疗建议。）',
          guidance: '睡前留出安静时段，减少手机与工作信息干扰。'
        },
        relationship: {
          outlook: '重在体谅沟通与日常关怀。',
          opportunities: '协调家庭或聚会安排，主动问候长辈与亲友。',
          cautions: '为了顾全大局而委屈自己，事后感到不满。',
          guidance: '用温和清晰的语言表达需求，及早沟通。'
        },
        growth: {
          outlook: '适合循序学习、培养兴趣专长与自我觉察。',
          opportunities: '持续练习一项技能，向身边的经验者请教。',
          cautions: '做完决定后反复怀疑自己。',
          guidance: '把每次尝试当作经验积累，不必苛求一步到位。'
        }
      }
    },
    {
      key: 'bing',
      zh: '丙火',
      en: 'Bing Fire',
      essenceEn: 'Bright daylight and open warmth—expressive, visible, and generous with energy.',
      essenceZh: '如朗朗日光，开朗坦荡、富有感染力。',
      strengthEn: {
        strong: 'With strong elemental support, Bing Fire can shine brightly and energize a room, yet needs cool-down time and thoughtful pacing so enthusiasm does not burn out or overwhelm others.',
        weak: 'With lighter elemental support, Bing Fire benefits from steady encouragement, calm rest, and focused goals rather than trying to light up every situation at once.',
        bal: 'With balanced support, Bing Fire can combine lively engagement with steady follow-through when expectations are realistic.',
        uncertain: 'Because strength is uncertain—such as when birth time is unknown or candidate charts differ—this profile is illustrative only rather than a confirmed reading, and should not be read as Balanced.'
      },
      strengthZh: {
        strong: '日主气势较旺时，活力与表现力较强，宜注意留出沉淀与休整时间，避免精力过满、急于求成或盖过他人。',
        weak: '日主支持较轻时，更适合依靠稳定作息、同伴支持与聚焦目标，不必勉强在所有场合都撑全场。',
        bal: '日主支持相对匀称，在预期务实时，较能兼顾积极互动与稳步落实。',
        uncertain: '因强弱尚不明确（如出生时辰不详或各候选盘存在差异），此说明仅供示例参考，并非已确认的个人解读，亦不等同于“中和”。'
      },
      annualEn: {
        outlook: 'In 2027 (Ding–Wei), Bing Fire meets Ding Fire—a Rob Wealth relationship—alongside Wei Earth with hidden stems Ji, Ding, and Yi (where Fire relates to Earth as producing). The year brings lively interaction and shared momentum, calling for clear boundaries and grounded execution.',
        opportunities: 'Collaborating with peers, sharing visible work, and turning lively energy into practical output.',
        cautions: 'Over-promising out of enthusiasm, competing unnecessarily, or running on too little rest.',
        guidance: 'Keep commitments realistic, share credit generously, and schedule quiet recovery time.'
      },
      annualZh: {
        outlook: '2027 年为丁未年，对丙火而言，天干见 丁 火为“劫财”关系，地支 未 土藏干为 己、丁、乙（火与土呈火生土关系）。整体互动较多、节奏较快，关键在于稳住分寸与落地执行。',
        opportunities: '适合团队合作、公开展示成果，并把活跃状态转化为实际进展。',
        cautions: '热情上头时轻易允诺、无谓攀比，或作息失衡导致疲惫。',
        guidance: '量力接下承诺，乐于分享功劳，并为自己安排安静的放松时段。'
      },
      careerNuanceEn: {
        strong: 'Step back to let others share the floor.',
        weak: 'Pace your energy so you do not drain yourself early in the week.',
        bal: '',
        uncertain: ''
      },
      careerNuanceZh: {
        strong: '适当让出空间、倾听不同声音。',
        weak: '均匀分配精力，避免前紧后松、过度消耗。',
        bal: '',
        uncertain: ''
      },
      areasEn: {
        career: {
          outlook: 'Highlights teamwork, visibility, and coordinating effort with peers.',
          opportunities: 'Joint projects, presentations, and energizing group momentum.',
          cautions: 'Taking on too much at once or letting ego get in the way of listening.',
          guidance: 'Define roles clearly before starting and check progress regularly.'
        },
        wealth: {
          outlook: 'Focuses on keeping spending grounded and avoiding impulse commitments.',
          opportunities: 'Setting aside dedicated savings before discretionary spending and reviewing subscriptions.',
          cautions: 'Social or celebratory spending running ahead of budget, or hasty deals.',
          guidance: 'Wait a day on non-essential purchases and stick to a clear plan.'
        },
        health: {
          outlook: 'Centers on cooling down after busy days and protecting sleep quality.',
          opportunities: 'Regular hydration, calm evening routines, and moderate daily movement.',
          cautions: 'Pushing hard all week and resting only briefly at the end. (General wellbeing guidance only, not medical advice.)',
          guidance: 'Pace your effort evenly across the week rather than going all-out then stopping.'
        },
        relationship: {
          outlook: 'Emphasizes warmth, openness, and giving space to others\' feelings.',
          opportunities: 'Gathering family or friends and encouraging people around you.',
          cautions: 'Talking over others or reacting too quickly when tired.',
          guidance: 'Ask open questions and give others room to speak.'
        },
        growth: {
          outlook: 'Supports building patience, depth, and steady follow-through alongside curiosity.',
          opportunities: 'Sticking with a long-term topic and learning from quieter, detail-focused colleagues.',
          cautions: 'Jumping to the next exciting thing before finishing the current step.',
          guidance: 'Complete one small milestone before starting the next.'
        }
      },
      areasZh: {
        career: {
          outlook: '侧重团队协作、沟通曝光与多方配合。',
          opportunities: '参与集体项目、汇报分享，带动团队氛围。',
          cautions: '揽事太多、急于表现，或忽略他人意见。',
          guidance: '事前明确分工与边界，定期检视进度。'
        },
        wealth: {
          outlook: '重在控制冲动消费与守住预算底线。',
          opportunities: '先留出储蓄再安排弹性支出，检视日常订阅与开销。',
          cautions: '聚会请客或跟风消费超出预算，或仓促做资金决定。',
          guidance: '非必要开销先缓一天再定，按计划理财。'
        },
        health: {
          outlook: '重在舒缓紧绷、保证睡眠与规律活动。',
          opportunities: '注意补水、保持规律作息与适度运动。',
          cautions: '平日过度消耗、周末才匆忙补休。（以上仅为一般身心保健参考，不构成医疗建议。）',
          guidance: '把运动与休息分散到每一天，避免大起大落。'
        },
        relationship: {
          outlook: '重在真诚互动、倾听包容与家庭温暖。',
          opportunities: '组织家庭聚会，多给予家人朋友肯定与陪伴。',
          cautions: '表达过快、抢话，或在疲惫时情绪急躁。',
          guidance: '多问多听，给身边人留出表达空间。'
        },
        growth: {
          outlook: '适合培养耐心、定力与持续完成度。',
          opportunities: '深耕一个主题，向细心稳重的人学习。',
          cautions: '看到新事物就转移注意力，旧事半途而废。',
          guidance: '先完成一个小阶段目标，再开启下一项。'
        }
      }
    },
    {
      key: 'ding',
      zh: '丁火',
      en: 'Ding Fire',
      essenceEn: 'Candlelight and focused warmth—attentive, perceptive, and steady in a dedicated lane.',
      essenceZh: '如灯烛星火，细腻敏锐、专注执着。',
      strengthEn: {
        strong: 'With strong elemental support, Ding Fire has strong inner focus and sensitivity; pair that depth with clear boundaries and regular breaks so you do not carry quiet stress alone.',
        weak: 'With lighter elemental support, Ding Fire benefits from warm backing, calm environments, and paced effort rather than taking on heavy external strain.',
        bal: 'With balanced support, Ding Fire can maintain thoughtful focus and warm connections when pace is kept steady.',
        uncertain: 'Because strength is uncertain—such as when birth time is unknown or candidate charts differ—this profile is illustrative only rather than a confirmed reading, and should not be read as Balanced.'
      },
      strengthZh: {
        strong: '日主气势较旺时，心思与定力较足，宜注意留出放松空间，避免把压力闷在心里或过度较真。',
        weak: '日主支持较轻时，更适合依靠温和环境、可靠助力与适度步调，不宜承受过多额外负担。',
        bal: '日主支持相对匀称，在节奏平稳时，较能兼顾细心投入与人际温度。',
        uncertain: '因强弱尚不明确（如出生时辰不详或各候选盘存在差异），此说明仅供示例参考，并非已确认的个人解读，亦不等同于“中和”。'
      },
      annualEn: {
        outlook: 'In 2027 (Ding–Wei), Ding Fire meets Ding Fire—a Friend relationship—alongside Wei Earth with hidden stems Ji, Ding, and Yi (where Fire relates to Earth as producing). The year favors focused craft, dependable company, and calm consistency over noisy rush.',
        opportunities: 'Deepening specialized skills, working well with like-minded peers, and refining routines that support calm focus.',
        cautions: 'Quietly absorbing too much tension, over-analyzing small remarks, or neglecting rest.',
        guidance: 'Keep your day structured around clear priorities and talk through concerns early with trusted people.'
      },
      annualZh: {
        outlook: '2027 年为丁未年，对丁火而言，天干见 丁 火为“比肩”关系，地支 未 土藏干为 己、丁、乙（火与土呈火生土关系）。整体更适合踏实专研、稳健同行，而非盲目张扬。',
        opportunities: '适合深化专业细节、与理念相近的伙伴合作，并建立安静高效的日常习惯。',
        cautions: '默默积压情绪、对他人言语多虑，或作息不规律。',
        guidance: '按重点安排每日节奏，有困惑及时与可信赖的人坦诚交流。'
      },
      careerNuanceEn: {
        strong: 'Share responsibilities rather than holding everything tightly.',
        weak: 'Choose focused tasks that match your steady energy.',
        bal: '',
        uncertain: ''
      },
      careerNuanceZh: {
        strong: '适当分担事务，不必凡事亲力亲为。',
        weak: '聚焦擅长的具体事项，量力而行。',
        bal: '',
        uncertain: ''
      },
      areasEn: {
        career: {
          outlook: 'Emphasizes careful attention to detail, reliability, and steady collaboration.',
          opportunities: 'Analytical or specialized tasks, quiet problem-solving, and learning alongside peers.',
          cautions: 'Carrying unvoiced frustration or taking on extra work without clear credit or time.',
          guidance: 'Keep written notes of agreements and set realistic timelines.'
        },
        wealth: {
          outlook: 'Focuses on prudent planning, avoiding unnecessary risks, and keeping finances transparent.',
          opportunities: 'Reviewing budgets, building gradual reserves, and making well-researched choices.',
          cautions: 'Financial worry leading to inaction or making hasty choices to ease anxiety.',
          guidance: 'Review numbers calmly on a set schedule and avoid rushed decisions.'
        },
        health: {
          outlook: 'Centers on restorative rest, eye and posture care, and emotional calm.',
          opportunities: 'Quiet evenings, gentle walks, and consistent sleep hours.',
          cautions: 'Staying up late or letting subtle tension linger without release. (General wellbeing guidance only, not medical advice.)',
          guidance: 'Protect a wind-down window each night and step away from screens periodically.'
        },
        relationship: {
          outlook: 'Highlights genuine care, attentive listening, and steady presence.',
          opportunities: 'Meaningful one-on-one time and small acts of thoughtfulness.',
          cautions: 'Reading too much into silence or withdrawing when tired.',
          guidance: 'Ask directly when unsure and share how you are really feeling.'
        },
        growth: {
          outlook: 'Encourages thoughtful reflection, reading, and mastering a craft step by step.',
          opportunities: 'Journaling, studying a focused subject, and building calm habits.',
          cautions: 'Perfectionism delaying completion or isolating yourself too long.',
          guidance: 'Share your progress with a trusted friend or mentor and aim for steady completion.'
        }
      },
      areasZh: {
        career: {
          outlook: '侧重细致把关、稳妥配合与专业积累。',
          opportunities: '处理需要细心与耐心的事务，在团队中发挥稳定作用。',
          cautions: '默默扛下额外工作，或因担心出错而过度紧绷。',
          guidance: '重要事项留书面记录，合理评估完成时间。'
        },
        wealth: {
          outlook: '重在稳健规划、控制风险与清晰账目。',
          opportunities: '梳理收支结构、稳步累积储蓄，做足功课再作决定。',
          cautions: '因焦虑而草率决定，或因顾虑过多而迟迟不整理账目。',
          guidance: '固定时间平静盘点财务，不急不躁。'
        },
        health: {
          outlook: '重在充足休息、护眼舒缓与情绪平稳。',
          opportunities: '保持规律睡眠、晚间安静放松与温和散步。',
          cautions: '熬夜或长期处于轻微紧绷状态。（以上仅为一般身心保健参考，不构成医疗建议。）',
          guidance: '每晚留出放空与休整时间，定时离开电子屏幕。'
        },
        relationship: {
          outlook: '重在真诚倾听、细心体贴与长久陪伴。',
          opportunities: '多做一对一深入交流，用贴心小举动表达关心。',
          cautions: '过度揣测他人态度，或疲惫时选择封闭自己。',
          guidance: '有疑问直接沟通，适度表达真实感受。'
        },
        growth: {
          outlook: '适合静心阅读、深度思考与循序精进。',
          opportunities: '写反思笔记、专研感兴趣的课题，养成稳定习惯。',
          cautions: '追求完美拖慢进度，或长时间独自闷头摸索。',
          guidance: '适度与良师益友交流，重在稳步完成。'
        }
      }
    },
    {
      key: 'wu',
      zh: '戊土',
      en: 'Wu Earth',
      essenceEn: 'Mountain rock and broad ground—steady, dependable, and broad-shouldered.',
      essenceZh: '如高山厚土，稳重踏实、可靠包容。',
      strengthEn: {
        strong: 'With strong elemental support, Wu Earth offers strong stability and endurance; stay open to fresh ideas and movement so steadiness does not turn into rigidity or reluctance to change.',
        weak: 'With lighter elemental support, Wu Earth benefits from clear priorities, supportive backing, and paced steps rather than carrying every burden alone.',
        bal: 'With balanced support, Wu Earth can provide calm consistency while adapting sensibly when circumstances shift.',
        uncertain: 'Because strength is uncertain—such as when birth time is unknown or candidate charts differ—this profile is illustrative only rather than a confirmed reading, and should not be read as Balanced.'
      },
      strengthZh: {
        strong: '日主气势较旺时，耐力与定力较强，宜保持开放心态与适度变通，避免过于固守旧法或迟迟不愿调整。',
        weak: '日主支持较轻时，更适合明确重点、借助稳妥助力与适度步调，不必把所有重担都揽在身上。',
        bal: '日主支持相对匀称，在顺应变化的同时，较能维持沉稳与条理。',
        uncertain: '因强弱尚不明确（如出生时辰不详或各候选盘存在差异），此说明仅供示例参考，并非已确认的个人解读，亦不等同于“中和”。'
      },
      annualEn: {
        outlook: 'In 2027 (Ding–Wei), Wu Earth meets Ding Fire—a Direct Resource relationship—alongside Wei Earth with hidden stems Ji, Ding, and Yi. The year highlights supportive learning, steady consolidation, and practical follow-through.',
        opportunities: 'Strengthening foundational skills, receiving helpful guidance or mentorship, and consolidating existing plans.',
        cautions: 'Holding onto outdated habits out of comfort, moving too slowly when a timely adjustment helps, or over-burdening yourself.',
        guidance: 'Review what already works, stay open to helpful advice, and take steady, measured steps.'
      },
      annualZh: {
        outlook: '2027 年为丁未年，对戊土而言，天干见 丁 火为“正印”关系，地支 未 土藏干为 己、丁、乙。整体更利于巩固基础、学习借力与稳步推进，而非冒进折腾。',
        opportunities: '适合夯实基础能力、吸收有用经验，并把既有计划做扎实。',
        cautions: '习惯性抗拒改变、调整过慢，或无形中承担过多杂务。',
        guidance: '先理清现有基础，乐于听取务实建议，按步就班推进。'
      },
      careerNuanceEn: {
        strong: 'Stay flexible when plans evolve.',
        weak: 'Pace your commitments so you stay steady without strain.',
        bal: '',
        uncertain: ''
      },
      careerNuanceZh: {
        strong: '遇变化保持弹性，不硬顶。',
        weak: '量力安排事务，守住稳健节奏。',
        bal: '',
        uncertain: ''
      },
      areasEn: {
        career: {
          outlook: 'Emphasizes reliability, structured execution, and building on proven strengths.',
          opportunities: 'Long-term projects, organizing workflows, and learning useful frameworks.',
          cautions: 'Resisting helpful adjustments or taking on everyone else\'s loose ends.',
          guidance: 'Clarify priorities and welcome practical feedback early.'
        },
        wealth: {
          outlook: 'Centers on practical budgeting, asset care, and avoiding speculative leaps.',
          opportunities: 'Reviewing household plans, maintaining reserves, and budgeting for real needs.',
          cautions: 'Buying things just for comfort without checking value.',
          guidance: 'Keep spending practical and review major commitments carefully.'
        },
        health: {
          outlook: 'Focuses on regular meals, steady movement, and joint and posture care.',
          opportunities: 'Brisk walking, gentle mobility work, and consistent sleep and meal timing.',
          cautions: 'Sitting for long stretches or ignoring gradual stiffness. (General wellbeing guidance only, not medical advice.)',
          guidance: 'Add regular movement breaks into your day and keep meals on time.'
        },
        relationship: {
          outlook: 'Highlights loyalty, family stability, and calm reassurance.',
          opportunities: 'Supporting family milestones and keeping open, patient dialogue.',
          cautions: 'Being quiet to the point of seeming distant or stubborn.',
          guidance: 'Share your thoughts openly and check in on how others feel.'
        },
        growth: {
          outlook: 'Supports patient skill-building, reading, and turning experience into clear lessons.',
          opportunities: 'Structured courses, mentoring or being mentored, and consistent daily habits.',
          cautions: 'Staying in your comfort zone to the point of stalling growth.',
          guidance: 'Try one modest new habit or learning step at a time.'
        }
      },
      areasZh: {
        career: {
          outlook: '侧重稳健落实、制度梳理与发挥既有优势。',
          opportunities: '推进中长期事务、整理流程，学习实用方法。',
          cautions: '对合理变化过于抗拒，或替他人收尾过多琐事。',
          guidance: '先定核心优先级，及早听取实际反馈。'
        },
        wealth: {
          outlook: '重在务实预算、日常检视与稳妥守成。',
          opportunities: '检视日常与家庭开支、留足应急储备，按需消费。',
          cautions: '为面子或一时舒适而超支，或贸然做高风险尝试。',
          guidance: '消费重实用，重大支出前多核对细节。'
        },
        health: {
          outlook: '重在定时饮食、规律活动与筋骨舒展。',
          opportunities: '坚持散步、温和伸展，保持三餐与作息规律。',
          cautions: '久坐不动或忽略身体发出的疲惫与僵硬信号。（以上仅为一般身心保健参考，不构成医疗建议。）',
          guidance: '每坐一段时间起身走动，按时吃饭与休息。'
        },
        relationship: {
          outlook: '重在重信守诺、家庭安稳与平和陪伴。',
          opportunities: '参与家庭事务，与家人保持坦诚耐心的交流。',
          cautions: '过于沉默，让人误以为冷淡或固执。',
          guidance: '多表达真实想法，也多留意家人的感受。'
        },
        growth: {
          outlook: '适合循序进修、沉淀经验与养成好习惯。',
          opportunities: '系统学习一门知识，把过往经验总结成方法。',
          cautions: '停留在舒适区太久而缺乏新尝试。',
          guidance: '每次只迈出一小步新尝试，贵在持续。'
        }
      }
    },
    {
      key: 'ji',
      zh: '己土',
      en: 'Ji Earth',
      essenceEn: 'Garden soil and fertile ground—nurturing, practical, and adaptable to real needs.',
      essenceZh: '如田园沃土，务实包容、善于滋养与协调。',
      strengthEn: {
        strong: 'With strong elemental support, Ji Earth has steady patience and capacity; take care not to carry everyone else\'s worries or get bogged down in small details.',
        weak: 'With lighter elemental support, Ji Earth benefits from clear boundaries, supportive routines, and pacing so caring for others does not leave you depleted.',
        bal: 'With balanced support, Ji Earth can combine practical care with steady progress when daily tasks stay organized.',
        uncertain: 'Because strength is uncertain—such as when birth time is unknown or candidate charts differ—this profile is illustrative only rather than a confirmed reading, and should not be read as Balanced.'
      },
      strengthZh: {
        strong: '日主气势较旺时，耐心与承载力较足，宜注意避免过度操心琐事或把他人压力揽上身。',
        weak: '日主支持较轻时，更适合守住清晰边界、维持温和作息与适度节奏，避免照顾他人后耗尽自己。',
        bal: '日主支持相对匀称，在日常安排有条理时，较能兼顾务实照应与稳步前行。',
        uncertain: '因强弱尚不明确（如出生时辰不详或各候选盘存在差异），此说明仅供示例参考，并非已确认的个人解读，亦不等同于“中和”。'
      },
      annualEn: {
        outlook: 'In 2027 (Ding–Wei), Ji Earth meets Ding Fire—an Indirect Resource relationship—alongside Wei Earth with hidden stems Ji, Ding, and Yi. The year favors practical problem-solving, learning new approaches, and steady upkeep.',
        opportunities: 'Finding clever, practical solutions to everyday tasks, learning something fresh, and strengthening supportive networks.',
        cautions: 'Worrying over too many small details, second-guessing plans, or over-extending yourself to help others.',
        guidance: 'Focus on high-impact details first, set clear limits on extra tasks, and keep a calm routine.'
      },
      annualZh: {
        outlook: '2027 年为丁未年，对己土而言，天干见 丁 火为“偏印”关系，地支 未 土藏干为 己、丁、乙。整体适合务实变通、吸收新方法与稳固日常。',
        opportunities: '适合用巧劲解决实际问题、接触新知识，并维系互助关系。',
        cautions: '过度纠结小细节、反复犹豫，或为了帮忙而超负荷。',
        guidance: '先抓关键细节，对额外事务设定界限，保持平稳作息。'
      },
      careerNuanceEn: {
        strong: 'Delegate routine details where possible.',
        weak: 'Guard your energy so support stays sustainable.',
        bal: '',
        uncertain: ''
      },
      careerNuanceZh: {
        strong: '适当把常规琐事交由他人分担。',
        weak: '注意留出休息空间，让付出保持可持续。',
        bal: '',
        uncertain: ''
      },
      areasEn: {
        career: {
          outlook: 'Highlights practical coordination, adaptability, and steady problem-solving.',
          opportunities: 'Smoothing out daily operations, helping teams stay organized, and picking up useful tools.',
          cautions: 'Getting lost in minor tweaks or absorbing stress from others\' delays.',
          guidance: 'Confirm what matters most each day and keep expectations clear.'
        },
        wealth: {
          outlook: 'Centers on sensible budgeting, avoiding impulse spending, and steady planning.',
          opportunities: 'Reviewing household and personal budgets, organizing bills, and saving consistently.',
          cautions: 'Small emotional purchases or taking on uncertain financial commitments.',
          guidance: 'Keep a clear spending plan and take time before committing funds.'
        },
        health: {
          outlook: 'Focuses on meal comfort, regular rest, and gentle daily movement.',
          opportunities: 'Unhurried meals, regular timing, and calm walking or stretching.',
          cautions: 'Eating on the run or letting worry disrupt sleep. (General wellbeing guidance only, not medical advice.)',
          guidance: 'Keep meal and sleep times steady and take brief mental breaks.'
        },
        relationship: {
          outlook: 'Emphasizes warmth, attentiveness, and clear, honest communication.',
          opportunities: 'Caring for family routines and resolving small misunderstandings early.',
          cautions: 'Hinting rather than stating needs clearly, or taking on resentment quietly.',
          guidance: 'Speak plainly and kindly about what works for you.'
        },
        growth: {
          outlook: 'Supports practical learning, curiosity, and turning everyday routines into growth.',
          opportunities: 'Trying a new learning method, reading, and reflecting on what helps you stay grounded.',
          cautions: 'Spreading attention too thinly across too many ideas.',
          guidance: 'Choose one practical focus at a time and follow through steadily.'
        }
      },
      areasZh: {
        career: {
          outlook: '侧重务实协调、灵活应变与日常把关。',
          opportunities: '理顺日常事务、协助团队配合，学习实用技能。',
          cautions: '在细枝末节上耗费过多精力，或受他人进度影响而焦虑。',
          guidance: '每天先定核心事项，事先明确各方分工与预期。'
        },
        wealth: {
          outlook: '重在理性预算、稳健储蓄与避免盲目跟风。',
          opportunities: '整理账单与预算、稳步累积存款，按实际需要消费。',
          cautions: '情绪低落或顺手消费，或对未弄清细节的财务安排贸然投入。',
          guidance: '制定清晰预算，大额或长期支出前多核对。'
        },
        health: {
          outlook: '重在饮食规律、作息安稳与情绪舒缓。',
          opportunities: '细嚼慢咽、定时用餐，配合散步与温和伸展。',
          cautions: '匆忙进食、作息紊乱，或因思虑多影响睡眠。（以上仅为一般身心保健参考，不构成医疗建议。）',
          guidance: '固定用餐与入睡时间，忙中留出片刻放松。'
        },
        relationship: {
          outlook: '重在真诚沟通、温和照应与及时化解小误会。',
          opportunities: '用心经营家庭日常，多与家人朋友坦诚聊心。',
          cautions: '习惯拐弯抹角表达需求，或把委屈积在心底。',
          guidance: '温和直接地说出想法，及时沟通不拖延。'
        },
        growth: {
          outlook: '适合务实学习、尝试新做法与总结日常经验。',
          opportunities: '学习一门实用课程，阅读并记录有启发的内容。',
          cautions: '同时想做的太多，导致精力分散。',
          guidance: '一次专注一个学习重点，重在持续落实。'
        }
      }
    },
    {
      key: 'geng',
      zh: '庚金',
      en: 'Geng Metal',
      essenceEn: 'Forged metal and clear structure—direct, principled, and resilient under pressure.',
      essenceZh: '如刚健铸金，重义守信、条理分明且具韧性。',
      strengthEn: {
        strong: 'With strong elemental support, Geng Metal has firm resolve and high capacity; balance decisiveness with patience and openness so firmness does not turn into rigid friction.',
        weak: 'With lighter elemental support, Geng Metal does best with steady backing, realistic boundaries, and manageable steps rather than trying to carry heavy loads alone.',
        bal: 'With balanced support, Geng Metal can combine clear standards with steady progress when priorities are kept focused.',
        uncertain: 'Because strength is uncertain—such as when birth time is unknown or candidate charts differ—this profile is illustrative only rather than a confirmed reading, and should not be read as Balanced.'
      },
      strengthZh: {
        strong: '日主气势较旺时，决断力与行动力较强，宜兼顾耐心与弹性，避免过于刚硬或与人产生不必要的对立。',
        weak: '日主支持较轻时，更适合依靠稳妥助力、清晰边界与适度节奏推进事务，不必独自硬扛过多重担。',
        bal: '日主支持相对匀称，在目标明确、节奏适当时，较能稳步推进。',
        uncertain: '因强弱尚不明确（如出生时辰不详或各候选盘存在差异），此说明仅供示例参考，并非已确认的个人解读，亦不等同于“中和”。'
      },
      annualEn: {
        outlook: 'In 2027 (Ding–Wei), Geng Metal meets Ding Fire—a Direct Officer relationship—alongside Wei Earth with hidden stems Ji, Ding, and Yi (where Earth relates to Metal as producing). The year brings clear standards and structured expectations, rewarding disciplined effort and steady pacing.',
        opportunities: 'Clarifying rules and workflows, building reliable habits, and working constructively within structured goals.',
        cautions: 'Feeling overly constrained by strict expectations, pushing through fatigue, or taking on rigid conflict.',
        guidance: 'Keep agreements clear, pace demanding tasks in stages, and leave room for rest.'
      },
      annualZh: {
        outlook: '2027 年为丁未年，对庚金而言，天干见 丁 火为“正官”关系，地支 未 土藏干为 己、丁、乙（土与金呈土生金关系）。整体规范与要求较明确，适合稳扎稳打、循序落实。',
        opportunities: '适合梳理规则与流程、打磨专业能力，并与可靠伙伴稳步协作。',
        cautions: '避免同时接下过多高强度任务，留意因外界要求过高或休息不足带来的紧绷感。',
        guidance: '围绕少数核心事项安排重心，遇事多对齐预期，并为行程预留缓冲空间。'
      },
      careerNuanceEn: {
        strong: 'Pair decisive action with listening to colleagues.',
        weak: 'Pace your workload and lean on reliable support.',
        bal: '',
        uncertain: ''
      },
      careerNuanceZh: {
        strong: '果断推进的同时多听不同意见。',
        weak: '合理控制负荷，善用团队与稳妥助力。',
        bal: '',
        uncertain: ''
      },
      areasEn: {
        career: {
          outlook: 'Emphasizes clear responsibilities, standards, and dependable follow-through.',
          opportunities: 'Refining processes, structured collaborations, and steady skill development.',
          cautions: 'Scope creep or taking sole blame for delays outside your control.',
          guidance: 'Confirm deliverables clearly and break large tasks into stages.'
        },
        wealth: {
          outlook: 'Focuses on financial discipline, budgeting, and measured risk awareness.',
          opportunities: 'Reviewing recurring costs, building a sensible buffer, and comparing options before buying.',
          cautions: 'Impulse spending to unwind or committing funds without full review.',
          guidance: 'Do a monthly budget check and pause before non-essential purchases.'
        },
        health: {
          outlook: 'Centers on steady daily rhythm, recovery, and gentle movement suited to your energy.',
          opportunities: 'Consistent sleep hours, short walks, and calm wind-down habits.',
          cautions: 'Ignoring early signs of tiredness or squeezing out meals and rest. (General wellbeing guidance only, not medical advice.)',
          guidance: 'Keep routines sustainable with regular breaks and light exercise.'
        },
        relationship: {
          outlook: 'Highlights calm honesty, listening, and practical support with family and friends.',
          opportunities: 'Unhurried conversations, clear family plans, and steady encouragement.',
          cautions: 'Sounding overly blunt when tired or holding back needs until frustration builds.',
          guidance: 'State boundaries kindly and check in regularly with loved ones.'
        },
        growth: {
          outlook: 'Supports patient learning, adaptability, and refining habits without losing core values.',
          opportunities: 'Focused reading, short structured courses, and brief reflection notes.',
          cautions: 'Perfectionism slowing progress or comparing your pace against others.',
          guidance: 'Pick one meaningful learning goal at a time and value consistency.'
        }
      },
      areasZh: {
        career: {
          outlook: '侧重明确分工、稳步落实与团队配合。',
          opportunities: '参与权责清晰的协作项目、梳理工作流程，补充实用技能。',
          cautions: '警惕职责边界模糊、工作量无序增加，或把所有压力揽在自己身上。',
          guidance: '重要事项先对齐预期与节点，把大任务拆分成可完成的小步骤。'
        },
        wealth: {
          outlook: '重在稳健规划、量入为出与风险意识。',
          opportunities: '检视日常开销、整理储蓄与预算结构，在大件消费前多作比较。',
          cautions: '情绪不佳时冲动消费，或对条款与细节尚未看清便匆忙作财务决定。',
          guidance: '保持简单的每月收支盘点，非必要开支不妨多冷静一两天再决定。'
        },
        health: {
          outlook: '重在规律作息、充足休养与贴合自身状态的温和运动。',
          opportunities: '固定作息时间、安排日间短时活动，以及培养睡前放松习惯。',
          cautions: '忽视疲惫信号，或因忙碌而压缩饮食与休息时间。（以上仅为一般身心保健参考，不构成医疗建议。）',
          guidance: '选择容易坚持的温和活动，如散步或伸展，重在持续而非一时拼搏。'
        },
        relationship: {
          outlook: '重在坦诚温和、多倾听与日常照应。',
          opportunities: '趁闲暇与家人朋友聚餐交流，提前沟通家庭安排，在彼此需要时给予支持。',
          cautions: '疲惫时说话过于直率，或平时闷在心里、积压后才一次倾泻。',
          guidance: '表达界限与想法时保持平和语气，日常多一份耐心沟通。'
        },
        growth: {
          outlook: '适合开展有节奏的学习与自我觉察，在保持原则的同时提升应变能力。',
          opportunities: '阅读、进修感兴趣的课程，或记录让自己保持冷静与专注的做法。',
          cautions: '过度追求完美而迟迟不起步，或盲目与他人进度攀比。',
          guidance: '一次专注一两个成长主题，以稳定投入代替急于求成。'
        }
      }
    },
    {
      key: 'xin',
      zh: '辛金',
      en: 'Xin Metal',
      essenceEn: 'Refined metal and careful discernment—precise, perceptive, and attentive to quality.',
      essenceZh: '如珠玉精金，细腻敏锐、讲求品质与分寸。',
      strengthEn: {
        strong: 'With strong elemental support, Xin Metal has strong standards and clarity; keep room for ease and flexibility so high standards do not turn into self-criticism or friction.',
        weak: 'With lighter elemental support, Xin Metal benefits from steady encouragement, calm routines, and realistic expectations rather than carrying heavy pressure alone.',
        bal: 'With balanced support, Xin Metal can pair careful judgment with steady progress when daily habits stay grounded.',
        uncertain: 'Because strength is uncertain—such as when birth time is unknown or candidate charts differ—this profile is illustrative only rather than a confirmed reading, and should not be treated as Balanced.'
      },
      strengthZh: {
        strong: '日主气势较旺时，标准与洞察力较强，宜多留宽容与弹性，避免过于苛求自己或与他人较真。',
        weak: '日主支持较轻时，更适合依靠稳妥助力、温和作息与切合实际的预期，不必独自承担过多压力。',
        bal: '日主支持相对匀称，在节奏平稳时，较能兼顾细心判断与稳步推进。',
        uncertain: '因强弱尚不明确（如出生时辰不详或各候选盘存在差异），此说明仅供示例参考，并非已确认的个人解读，亦不等同于“中和”。'
      },
      annualEn: {
        outlook: 'In 2027 (Ding–Wei), Xin Metal meets Ding Fire—a Seven Killings relationship—alongside Wei Earth with hidden stems Ji, Ding, and Yi (where Earth relates to Metal as producing). The year may bring sharper demands or fast-moving tasks, making calm boundaries and steady pacing especially valuable.',
        opportunities: 'Sharpening core craft, handling high-care tasks methodically, and turning pressure into clear priorities.',
        cautions: 'Reacting defensively under pressure, over-working to prove a point, or letting stress build up quietly.',
        guidance: 'Stay calm when plans shift, clarify what is truly urgent, and protect your recovery time.'
      },
      annualZh: {
        outlook: '2027 年为丁未年，对辛金而言，天干见 丁 火为“七杀”关系，地支 未 土藏干为 己、丁、乙（土与金呈土生金关系）。整体节奏与要求可能较紧凑，关键在于稳住心态、理清轻重。',
        opportunities: '适合打磨核心技艺、处理讲究细致的任务，并在变化中理出清晰重点。',
        cautions: '遇事过度紧绷或防备心重、硬撑消耗，或把压力闷在心里。',
        guidance: '遇事先稳住呼吸与节奏，分清轻重缓急，留出休整时间。'
      },
      careerNuanceEn: {
        strong: 'Let go of minor flaws once a task meets its goal.',
        weak: 'Pace your effort so intense tasks do not leave you drained.',
        bal: '',
        uncertain: ''
      },
      careerNuanceZh: {
        strong: '达到合理标准即可收手，不必过度纠结小瑕疵。',
        weak: '合理安排节奏，避免高强度任务过度耗神。',
        bal: '',
        uncertain: ''
      },
      areasEn: {
        career: {
          outlook: 'Highlights precision, handling demanding tasks, and keeping standards clear.',
          opportunities: 'Quality review, detail-oriented work, and solving tricky practical snags.',
          cautions: 'Taking criticism too personally or carrying unshared pressure.',
          guidance: 'Focus on facts, confirm deadlines early, and ask for clarity when needed.'
        },
        wealth: {
          outlook: 'Centers on careful budgeting, avoiding rushed decisions, and steady saving.',
          opportunities: 'Checking hidden expenses, keeping a clear spending plan, and comparing value calmly.',
          cautions: 'Stress-driven spending or jumping into unfamiliar financial commitments.',
          guidance: 'Sleep on non-essential choices and keep financial steps transparent.'
        },
        health: {
          outlook: 'Focuses on relieving tension, steady movement, and restful sleep.',
          opportunities: 'Gentle stretching, walking, and regular sleep and meal rhythms.',
          cautions: 'Clenching tension or skipping rest when busy. (General wellbeing guidance only, not medical advice.)',
          guidance: 'Build calm transition moments between work and rest.'
        },
        relationship: {
          outlook: 'Emphasizes gentle phrasing, patience, and warm everyday connection.',
          opportunities: 'Clear, calm check-ins with family and appreciating small shared moments.',
          cautions: 'Sounding overly critical or withdrawing when stressed.',
          guidance: 'Lead with warmth and check in before assuming someone is upset.'
        },
        growth: {
          outlook: 'Supports refining skills, building emotional steadiness, and learning from experience.',
          opportunities: 'Focused study, practical skill-building, and reflective habits.',
          cautions: 'Harsh self-judgment when things take longer than planned.',
          guidance: 'Measure progress by steady effort rather than perfection.'
        }
      },
      areasZh: {
        career: {
          outlook: '侧重细致把关、应对紧凑任务与守住质量标准。',
          opportunities: '负责重细节的环节、理顺复杂问题，稳步提升专业度。',
          cautions: '把工作意见当作针对个人，或独自扛下过多紧迫任务。',
          guidance: '对事不对人，及早确认时间节点与分工。'
        },
        wealth: {
          outlook: '重在审慎预算、避免急躁决策与稳步累积。',
          opportunities: '检视日常开支、守住预算边界，多比较再作决定。',
          cautions: '因压力而冲动消费，或在不够了解的情况下匆忙投入。',
          guidance: '非必要开销多放一晚再决定，保持稳妥节奏。'
        },
        health: {
          outlook: '重在舒缓紧绷、规律作息与温和活动。',
          opportunities: '坚持散步、拉伸与固定睡眠时间。',
          cautions: '长期处于紧绷状态、忽略休息与饮食。（以上仅为一般身心保健参考，不构成医疗建议。）',
          guidance: '在工作与休息之间设立明确的过渡时段。'
        },
        relationship: {
          outlook: '重在温和表达、耐心倾听与日常温暖。',
          opportunities: '与家人朋友平和交流，多留意彼此的日常需要。',
          cautions: '压力大时说话带刺，或因顾虑而疏远沟通。',
          guidance: '多用平和语气表达，有误会及时澄清。'
        },
        growth: {
          outlook: '适合精进专长、提升情绪韧性与总结经验。',
          opportunities: '有计划地学习、练习核心技能，养成反思习惯。',
          cautions: '进度不如预期时过度自责。',
          guidance: '以稳步坚持为尺码，不必追求零失误。'
        }
      }
    },
    {
      key: 'ren',
      zh: '壬水',
      en: 'Ren Water',
      essenceEn: 'Broad river and wide perspective—open-minded, adaptable, and able to see the bigger picture.',
      essenceZh: '如江河湖海，视野开阔、灵活变通且具包容力。',
      strengthEn: {
        strong: 'With strong elemental support, Ren Water has plenty of flow and drive; anchor that breadth in clear boundaries and finish lines so energy does not scatter.',
        weak: 'With lighter elemental support, Ren Water benefits from clear focus, steady daily habits, and supportive structure rather than over-extending across too many fronts.',
        bal: 'With balanced support, Ren Water can keep an open view while staying grounded in practical steps.',
        uncertain: 'Because strength is uncertain—such as when birth time is unknown or candidate charts differ—this profile is illustrative only rather than a confirmed reading, and should not be read as Balanced.'
      },
      strengthZh: {
        strong: '日主气势较旺时，想法与行动力较充沛，宜守住边界与收口，避免精力发散、事事想抓却难收尾。',
        weak: '日主支持较轻时，更适合聚焦重点、维持规律作息与借助稳妥安排，不宜同时向太多方向铺开。',
        bal: '日主支持相对匀称，在兼顾开阔思路与踏实步骤时，较能保持稳健。',
        uncertain: '因强弱尚不明确（如出生时辰不详或各候选盘存在差异），此说明仅供示例参考，并非已确认的个人解读，亦不等同于“中和”。'
      },
      annualEn: {
        outlook: 'In 2027 (Ding–Wei), Ren Water meets Ding Fire—a Direct Wealth relationship—alongside Wei Earth with hidden stems Ji, Ding, and Yi (where Earth relates to Water as controlling). The year highlights practical resourcefulness and turning broad ideas into concrete arrangements.',
        opportunities: 'Focusing on practical results, organizing resources clearly, and building steady working relationships.',
        cautions: 'Spreading yourself across too many directions, overlooking routine details, or letting plans drift without clear dates.',
        guidance: 'Pick two or three clear priorities, set practical milestones, and review progress regularly.'
      },
      annualZh: {
        outlook: '2027 年为丁未年，对壬水而言，天干见 丁 火为“正财”关系，地支 未 土藏干为 己、丁、乙（土与水呈土克水关系）。整体更利于把想法落到实处、理顺资源与稳步经营。',
        opportunities: '适合聚焦具体成果、梳理现有资源，并在合作中稳步推进事务。',
        cautions: '战线拉得过长、忽略常规细节，或计划缺少明确节点而拖延。',
        guidance: '选定少数核心目标，设定具体时间节点，定期检视进展。'
      },
      careerNuanceEn: {
        strong: 'Narrow your focus so broad energy produces clear results.',
        weak: 'Keep commitments manageable so you do not run thin.',
        bal: '',
        uncertain: ''
      },
      careerNuanceZh: {
        strong: '收拢精力聚焦重点，让开阔思路转化为扎实成果。',
        weak: '控制事务数量，避免过度分散消耗。',
        bal: '',
        uncertain: ''
      },
      areasEn: {
        career: {
          outlook: 'Emphasizes practical deliverables, resource coordination, and clear follow-through.',
          opportunities: 'Connecting people or ideas around a clear goal and turning broad plans into actionable steps.',
          cautions: 'Starting many threads without closing them or skipping routine checks.',
          guidance: 'Write down concrete next steps and review completion regularly.'
        },
        wealth: {
          outlook: 'Centers on clear budgeting, practical value, and avoiding scattered spending.',
          opportunities: 'Organizing accounts, setting aside savings, and planning ahead for known costs.',
          cautions: 'Casual spending adding up across many small items or taking unverified risks.',
          guidance: 'Keep a simple spending plan and verify details before committing money.'
        },
        health: {
          outlook: 'Focuses on steady routines, adequate rest, and balanced pacing.',
          opportunities: 'Regular sleep times, outdoor walks, and calming habits that settle a busy mind.',
          cautions: 'Irregular hours when busy or ignoring fatigue. (General wellbeing guidance only, not medical advice.)',
          guidance: 'Keep a steady daily anchor even when your schedule is full.'
        },
        relationship: {
          outlook: 'Highlights warm connection, clear follow-through, and attentive listening.',
          opportunities: 'Making time for family and friends and keeping promises made in busy moments.',
          cautions: 'Being distracted or letting plans slip without updating others.',
          guidance: 'Give timely updates and stay present during conversations.'
        },
        growth: {
          outlook: 'Supports pairing curiosity with disciplined practice and reflection.',
          opportunities: 'Learning practical skills, reading broadly, and building steady habits.',
          cautions: 'Jumping between topics without consolidating what you have learned.',
          guidance: 'Summarize what you learn regularly and practice one skill consistently.'
        }
      },
      areasZh: {
        career: {
          outlook: '侧重实际产出、资源协调与稳妥收尾。',
          opportunities: '串联不同资源推进明确目标，把宏观构想拆解为具体步骤。',
          cautions: '开局多、收尾少，或忽略流程中的细节核对。',
          guidance: '列明清晰下一步，定期跟进完成情况。'
        },
        wealth: {
          outlook: '重在清晰预算、讲究实用与避免零散超支。',
          opportunities: '理顺收支账目、稳步留存储蓄，提前规划已知开支。',
          cautions: '日常零碎开销不知不觉增多，或对条款未清的安排贸然出手。',
          guidance: '保持简单预算表，涉及资金决定前多核对。'
        },
        health: {
          outlook: '重在规律作息、适度休息与舒缓奔波感。',
          opportunities: '固定作息、安排户外散步，建立让心神安定的习惯。',
          cautions: '忙碌时作息颠倒，或忽略疲惫信号。（以上仅为一般身心保健参考，不构成医疗建议。）',
          guidance: '即便行程紧凑，也守住基本的作息与休息节点。'
        },
        relationship: {
          outlook: '重在真诚互动、守信回应与耐心倾听。',
          opportunities: '抽空陪伴家人朋友，忙碌时也记得及时回应约定。',
          cautions: '分心走神，或行程变动时未及时告知他人。',
          guidance: '沟通时专心倾听，安排有变尽早说明。'
        },
        growth: {
          outlook: '适合把好奇心与持续练习结合，沉淀实用能力。',
          opportunities: '学习贴近实际的技能、广泛阅读并做总结。',
          cautions: '兴趣切换太快，难以深入积累。',
          guidance: '定期回顾所学，选定一项重点持续练习。'
        }
      }
    },
    {
      key: 'gui',
      zh: '癸水',
      en: 'Gui Water',
      essenceEn: 'Morning dew and quiet spring—intuitive, observant, and steady in subtle ways.',
      essenceZh: '如雨露甘泉，心思细腻、观察敏锐且具柔韧耐力。',
      strengthEn: {
        strong: 'With strong elemental support, Gui Water has strong inner perception and endurance; share your thoughts openly and stay grounded in practical steps so quiet depth does not turn into over-thinking.',
        weak: 'With lighter elemental support, Gui Water benefits from gentle routines, supportive company, and realistic pacing rather than taking on heavy strain alone.',
        bal: 'With balanced support, Gui Water can pair thoughtful observation with steady, everyday progress.',
        uncertain: 'Because strength is uncertain—such as when birth time is unknown or candidate charts differ—this profile is illustrative only rather than a confirmed reading, and should not be read as Balanced.'
      },
      strengthZh: {
        strong: '日主气势较旺时，感受力与定力较足，宜多把想法落到实际行动并适度表达，避免思虑过多或闷在心里。',
        weak: '日主支持较轻时，更适合依靠温和作息、可靠助力与适度节奏，不必独自扛下过多重担。',
        bal: '日主支持相对匀称，在节奏平稳时，较能兼顾细心观察与稳步推进。',
        uncertain: '因强弱尚不明确（如出生时辰不详或各候选盘存在差异），此说明仅供示例参考，并非已确认的个人解读，亦不等同于“中和”。'
      },
      annualEn: {
        outlook: 'In 2027 (Ding–Wei), Gui Water meets Ding Fire—an Indirect Wealth relationship—alongside Wei Earth with hidden stems Ji, Ding, and Yi (where Earth relates to Water as controlling). The year favors observant planning, steady budgeting, and taking sensible, measured steps.',
        opportunities: 'Spotting practical improvements, building steady savings habits, and working calmly on focused tasks.',
        cautions: 'Quiet worry over uncertain outcomes, over-extending on too many small options, or neglecting rest.',
        guidance: 'Keep your daily rhythm calm, choose practical options you can manage well, and talk things through early.'
      },
      annualZh: {
        outlook: '2027 年为丁未年，对癸水而言，天干见 丁 火为“偏财”关系，地支 未 土藏干为 己、丁、乙（土与水呈土克水关系）。整体适合细心观察、稳妥理财与循序推进。',
        opportunities: '适合发现实际可改进之处、养成稳步储蓄习惯，并在专注事务中积累进展。',
        cautions: '对尚未明朗的事过度担忧、选择过多小事务分散精力，或休息不足。',
        guidance: '保持平稳作息，挑选自己能稳妥驾驭的方向，有想法尽早交流。'
      },
      careerNuanceEn: {
        strong: 'Put your observations into clear, practical action.',
        weak: 'Pace your workload so quiet effort stays sustainable.',
        bal: '',
        uncertain: ''
      },
      careerNuanceZh: {
        strong: '把敏锐观察转化为务实行动，不必停留在空想。',
        weak: '合理安排工作量，让细水长流的付出更轻松。',
        bal: '',
        uncertain: ''
      },
      areasEn: {
        career: {
          outlook: 'Highlights careful observation, adaptability, and steady task completion.',
          opportunities: 'Quietly improving workflows, catching subtle issues early, and cooperating smoothly.',
          cautions: 'Second-guessing yourself or taking on extra tasks out of hesitation to say no.',
          guidance: 'Confirm clear expectations and focus on steady execution.'
        },
        wealth: {
          outlook: 'Centers on sensible budgeting, cautious choices, and steady accumulation.',
          opportunities: 'Reviewing expenses, setting aside modest savings, and comparing options carefully.',
          cautions: 'Worrying over money without a simple plan or making impulsive small purchases.',
          guidance: 'Keep a calm monthly check-in and avoid rushed financial moves.'
        },
        health: {
          outlook: 'Focuses on restful sleep, gentle movement, and easing quiet mental strain.',
          opportunities: 'Calm evening routines, walking, and steady meal and sleep habits.',
          cautions: 'Letting worry disturb sleep or staying indoors too long. (General wellbeing guidance only, not medical advice.)',
          guidance: 'Create a simple daily wind-down routine and get regular fresh air.'
        },
        relationship: {
          outlook: 'Emphasizes gentle care, attentive listening, and clear, reassuring communication.',
          opportunities: 'Unhurried chats, thoughtful check-ins, and supporting family routines.',
          cautions: 'Holding back feelings until they feel heavy or assuming others already know.',
          guidance: 'Share your thoughts gently and stay open in everyday talks.'
        },
        growth: {
          outlook: 'Supports reflective learning, patience, and building steady personal habits.',
          opportunities: 'Reading, learning a helpful skill at your own pace, and keeping brief notes.',
          cautions: 'Over-thinking without taking a simple first step.',
          guidance: 'Start with one small, repeatable habit and build from there.'
        }
      },
      areasZh: {
        career: {
          outlook: '侧重细心察觉、灵活配合与稳健落实。',
          opportunities: '及早发现细节问题、优化日常做法，与团队平稳协作。',
          cautions: '反复犹豫拿不定主意，或因不好意思拒绝而接下过多事务。',
          guidance: '先对齐清晰要求，稳步完成当前任务。'
        },
        wealth: {
          outlook: '重在务实预算、审慎选择与稳步累积。',
          opportunities: '检视日常收支、留存稳妥存款，多作比较再决定。',
          cautions: '因担心财务而焦虑，或零碎消费不知不觉增多。',
          guidance: '固定时间平静盘点收支，不急躁作决定。'
        },
        health: {
          outlook: '重在安稳睡眠、适度活动与舒缓内心思虑。',
          opportunities: '养成安静睡前习惯、坚持散步与规律三餐。',
          cautions: '思虑多影响入睡，或长期待在室内缺少活动。（以上仅为一般身心保健参考，不构成医疗建议。）',
          guidance: '每晚留出放空时段，每天保持适度户外走动。'
        },
        relationship: {
          outlook: '重在温和体贴、耐心倾听与坦诚沟通。',
          opportunities: '与家人朋友平静交流，多做贴心问候与日常陪伴。',
          cautions: '把想法藏在心里，或以为对方自然明白而未说清。',
          guidance: '用温和语言表达需求，保持日常互动顺畅。'
        },
        growth: {
          outlook: '适合静心学习、自我觉察与养成稳定习惯。',
          opportunities: '阅读、按自己节奏学习实用技能，写简短随笔。',
          cautions: '想得多、起步慢，或纠结于尚未发生的事。',
          guidance: '从一个容易坚持的小习惯开始，逐步累积。'
        }
      }
    }
  ];

  const states = [
    { sKey: 'strong',    enLabel: 'Strong',    zhLabel: '身强' },
    { sKey: 'weak',      enLabel: 'Weak',      zhLabel: '身弱' },
    { sKey: 'bal',       enLabel: 'Balanced',  zhLabel: '中和' },
    { sKey: 'uncertain', enLabel: 'Uncertain', zhLabel: '待定' }
  ];

  stems.forEach(st => {
    states.forEach(state => {
      BAZI_PROFILES.en[`${st.key}_${state.sKey}`] = {
        title: `${st.en} — ${state.enLabel}`,
        essence: st.essenceEn,
        description: st.strengthEn[state.sKey],
        careerStrengthNote: st.careerNuanceEn[state.sKey]
      };
      BAZI_PROFILES.zh[`${st.key}_${state.sKey}`] = {
        title: `${st.zh}（${state.zhLabel}）`,
        essence: st.essenceZh,
        description: st.strengthZh[state.sKey],
        careerStrengthNote: st.careerNuanceZh[state.sKey]
      };
    });

    ANNUAL_2027.en[st.key] = { ...st.annualEn };
    ANNUAL_2027.zh[st.key] = { ...st.annualZh };

    ['career', 'wealth', 'health', 'relationship', 'growth'].forEach(area => {
      WISH_GUIDANCE.en[area][st.key] = { ...st.areasEn[area] };
      WISH_GUIDANCE.zh[area][st.key] = { ...st.areasZh[area] };
    });
  });
})();