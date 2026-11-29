// data/forecasts.js
// PDD Section 16: Modular bilingual content tables

const UI_TEXT = {
  en: {
    welcome_title: "2027 Fire Goat Fortune Pavilion",
    welcome_subtitle: "A culturally respectful and festive web application for your 2027 annual forecast.",
    btn_start: "Begin Your Reading",
    input_birth_date: "Birth Date",
    input_unknown_time: "Unknown birth time",
    master_blessing: "Master's Blessing",
    label_date: "Birth Date (Gregorian)",
    label_time: "Birth Time",
    label_time_unknown: "Unknown birth time",
    label_city: "Birth City",
    btn_reveal: "Reveal 2027 Fortune",
    btn_back: "Back"

  },
  zh: {
    welcome_title: "2027 丁未火羊年八字生肖运程馆",
    welcome_subtitle: "一个充满文化敬意与喜庆氛围的网页应用，为您呈献2027年运程解析。",
    btn_start: "开始排盘",
    input_birth_date: "出生日期",
    input_unknown_time: "未知出生时辰",
    master_blessing: "大师祝语",
    label_date: "出生日期 (公历)",
    label_time: "出生时辰",
    label_time_unknown: "未知出生时辰",
    label_city: "出生城市",
    btn_reveal: "揭秘 2027 运程",
    btn_back: "返回"
  }
};

const BAZI_PROFILES = {
  en: {
    jia_strong: {
      title: "Vibrant & Self-Directed (身强·蓄势待发)",
      description: "As a Jia Wood Day Master, you possess the strength of a mighty oak. 2027 brings a rich climate to channel your inner drive into meaningful creation and action."
    }
  },
  zh: {
    jia_strong: {
      title: "身强·蓄势待发",
      description: "作为甲木日主，您拥有参天大树的刚强。2027年为您带来丰富的氛围，适合将内在动力转化为有意义的创造与行动。"
    }
  }
};

const ZODIAC_PROFILES = {
  en: {
    ox: {
      title: "Ox (丑)",
      description: "Dynamic movement, change in routine or travel, and proactive adaptation are highlighted in 2027."
    }
  },
  zh: {
    ox: {
      title: "生肖牛 (丑)",
      description: "2027年强调动态的变动、常规或旅行的改变，以及主动适应。"
    }
  }
};

const WISH_GUIDANCE = {
  en: {
    career: {
      title: "Career & Work",
      guidance: "Focus on steady progress and collaboration. The Fire Goat year rewards adaptability."
    }
  },
  zh: {
    career: {
      title: "事业与工作",
      guidance: "专注于稳步进展与合作。火羊年奖励适应能力。"
    }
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
