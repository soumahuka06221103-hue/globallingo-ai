import type { LanguageOption, UiLocale } from "@/types/domain";

export const UI_LOCALES: Array<{
  code: UiLocale;
  nativeLabel: string;
  dir: "ltr" | "rtl";
  shortCode: string;
}> = [
  { code: "ja", nativeLabel: "日本語", dir: "ltr", shortCode: "JA" },
  { code: "en", nativeLabel: "English", dir: "ltr", shortCode: "EN" },
  { code: "ar", nativeLabel: "العربية", dir: "rtl", shortCode: "AR" },
];

export const LANGUAGES: LanguageOption[] = [
  {
    code: "en",
    nativeName: "English",
    name: { ja: "英語", en: "English", ar: "الإنجليزية" },
    speechTag: "en-US",
    direction: "ltr",
    regionHint: {
      ja: "北米・英国・豪州ほか（地域差あり）",
      en: "North America, UK, Oceania & global (varies by region)",
      ar: "أمريكا الشمالية والمملكة المتحدة وأستراليا (تختلف اللهجات)",
    },
    samplePhrase: "How's it going? Good to meet you!",
    samplePronunciation: "/haʊz ɪt ˈɡoʊ.ɪŋ/",
    sampleMeaning: {
      ja: "調子はどう？会えてうれしいよ！",
      en: "Friendly casual greeting when meeting someone.",
      ar: "كيف الحال؟ سعيد بلقائك!",
    },
    scriptNote: {
      ja: "ラテン文字・左から右（LTR）",
      en: "Latin script · Left-to-right (LTR)",
      ar: "الأبجدية اللاتينية · من اليسار إلى اليمين (LTR)",
    },
  },
  {
    code: "ja",
    nativeName: "日本語",
    name: { ja: "日本語", en: "Japanese", ar: "اليابانية" },
    speechTag: "ja-JP",
    direction: "ltr",
    regionHint: {
      ja: "日本国内（標準語・方言・世代差あり）",
      en: "Japan (standard, regional dialects & generational nuance)",
      ar: "اليابان (الفصحى واللهجات المحلية واختلافات الأجيال)",
    },
    samplePhrase: "はじめまして、よろしくお願いします。",
    samplePronunciation: "Hajimemashite, yoroshiku onegai shimasu.",
    sampleMeaning: {
      ja: "初対面で丁寧に使われる基本的なあいさつ。",
      en: "Nice to meet you; I look forward to working with you.",
      ar: "تشرفت بمعرفتك، أتطلع للتعامل معك بلطف.",
    },
    scriptNote: {
      ja: "ひらがな・カタカナ・漢字・LTR",
      en: "Hiragana, Katakana & Kanji · LTR",
      ar: "هيراغانا وكاتاكانا وكانجي · LTR",
    },
  },
  {
    code: "ar",
    nativeName: "العربية",
    name: { ja: "アラビア語", en: "Arabic", ar: "العربية" },
    speechTag: "ar-SA",
    direction: "rtl",
    regionHint: {
      ja: "中東・北アフリカ（現代標準語と各国方言に差あり）",
      en: "MENA region (Modern Standard vs. regional dialects)",
      ar: "الشرق الأوسط وشمال أفريقيا (الفصحى واللهجات المحلية)",
    },
    samplePhrase: "أهلاً وسهلاً، يسعدني التعرف عليك!",
    samplePronunciation: "Ahlan wa sahlan, yus'iduni al-ta'arruf 'alayk!",
    sampleMeaning: {
      ja: "ようこそ！お会いできてうれしいです。",
      en: "Welcome! I am happy to get to know you.",
      ar: "تحية ترحيب دافئة وشائعة عند التعارف.",
    },
    scriptNote: {
      ja: "アラビア文字・右から左（RTL）対応",
      en: "Arabic script · Right-to-left (RTL) supported",
      ar: "الخط العربي · دعم كامل من اليمين إلى اليسار (RTL)",
    },
  },
  {
    code: "es",
    nativeName: "Español",
    name: { ja: "スペイン語", en: "Spanish", ar: "الإسبانية" },
    speechTag: "es-ES",
    direction: "ltr",
    regionHint: {
      ja: "スペイン・中南米（国ごとに語彙やスラングが大きく異なる）",
      en: "Spain & Latin America (vocabulary differs widely by country)",
      ar: "إسبانيا وأمريكا اللاتينية (تختلف المفردات حسب البلد)",
    },
    samplePhrase: "¡Hola! ¿Qué tal? Mucho gusto.",
    samplePronunciation: "/ˈo.la ˈke ˈtal ˈmu.tʃo ˈɡus.to/",
    sampleMeaning: {
      ja: "やあ、元気？はじめまして。",
      en: "Hi! How are things? Nice to meet you.",
      ar: "مرحباً! كيف حالك؟ سررت بلقائك.",
    },
    scriptNote: {
      ja: "ラテン文字・LTR",
      en: "Latin script · LTR",
      ar: "الأبجدية اللاتينية · LTR",
    },
  },
  {
    code: "ko",
    nativeName: "한국어",
    name: { ja: "韓国語", en: "Korean", ar: "الكورية" },
    speechTag: "ko-KR",
    direction: "ltr",
    regionHint: {
      ja: "韓国ほか（敬語レベルと若者言葉の使い分けが重要）",
      en: "Korea & diaspora (speech levels & honorifics matter)",
      ar: "كوريا (مستويات الاحترام والخطاب مهمة جداً)",
    },
    samplePhrase: "안녕하세요, 만나서 반갑습니다!",
    samplePronunciation: "Annyeonghaseyo, mannaseo bangapseumnida!",
    sampleMeaning: {
      ja: "こんにちは、お会いできてうれしいです（丁寧）。",
      en: "Hello, nice to meet you! (polite)",
      ar: "مرحباً، سعدت بلقائك! (بأسلوب مهذب)",
    },
    scriptNote: {
      ja: "ハングル・LTR",
      en: "Hangul script · LTR",
      ar: "أبجدية الهانغل · LTR",
    },
  },
  {
    code: "fr",
    nativeName: "Français",
    name: { ja: "フランス語", en: "French", ar: "الفرنسية" },
    speechTag: "fr-FR",
    direction: "ltr",
    regionHint: {
      ja: "フランス・カナダ・アフリカ圏ほか（地域差あり）",
      en: "France, Quebec, Francophone Africa & more",
      ar: "فرنسا وكندا وأفريقيا الفرنكوفونية وغيرها",
    },
    samplePhrase: "Bonjour, ravi de faire votre connaissance.",
    samplePronunciation: "/bɔ̃.ʒuʁ ʁa.vi də fɛʁ vɔtʁ kɔ.nɛ.sɑ̃s/",
    sampleMeaning: {
      ja: "こんにちは、お知り合いになれて光栄です。",
      en: "Hello, pleased to make your acquaintance.",
      ar: "مرحباً، يسعدني التعرف إليك.",
    },
    scriptNote: {
      ja: "ラテン文字・LTR",
      en: "Latin script · LTR",
      ar: "الأبجدية اللاتينية · LTR",
    },
  },
  {
    code: "zh",
    nativeName: "中文",
    name: { ja: "中国語（普通話）", en: "Chinese (Mandarin)", ar: "الصينية (الماندرين)" },
    speechTag: "zh-CN",
    direction: "ltr",
    regionHint: {
      ja: "中国本土・台湾・シンガポール等（簡体/繁体・表現差あり）",
      en: "Mainland China, Taiwan, Singapore (Simplified/Traditional)",
      ar: "الصين وتايوان وسنغافورة (مبسطة/تقليدية)",
    },
    samplePhrase: "你好！很高兴认识你。",
    samplePronunciation: "Nǐ hǎo! Hěn gāoxìng rènshi nǐ.",
    sampleMeaning: {
      ja: "こんにちは！お知り合いになれてうれしいです。",
      en: "Hello! Nice to meet you.",
      ar: "مرحباً! سعيد بالتعرف عليك.",
    },
    scriptNote: {
      ja: "漢字（声調あり）・LTR",
      en: "Hanzi with tones · LTR",
      ar: "الرموز الصينية مع النغمات · LTR",
    },
  },
  {
    code: "de",
    nativeName: "Deutsch",
    name: { ja: "ドイツ語", en: "German", ar: "الألمانية" },
    speechTag: "de-DE",
    direction: "ltr",
    regionHint: {
      ja: "ドイツ・オーストリア・スイス（地域差・敬称区別あり）",
      en: "Germany, Austria, Switzerland (regional & Sie/du nuance)",
      ar: "ألمانيا والنمسا وسويسرا (فروق إقليمية وأسلوب رسمي/ودي)",
    },
    samplePhrase: "Hallo! Schön, dich kennenzulernen.",
    samplePronunciation: "/ˈha.lo ʃøːn dɪç ˈkɛ.nən.tsuˌlɛʁ.nən/",
    sampleMeaning: {
      ja: "こんにちは！会えてうれしいよ（親しい表現）。",
      en: "Hello! Nice to meet you (informal).",
      ar: "مرحباً! سررت بالتعرف إليك (ودي).",
    },
    scriptNote: {
      ja: "ラテン文字・LTR",
      en: "Latin script · LTR",
      ar: "الأبجدية اللاتينية · LTR",
    },
  },
];

export const LANGUAGE_CODE_SET = new Set(LANGUAGES.map((lang) => lang.code));

export function getLanguageByCode(code: string): LanguageOption {
  return LANGUAGES.find((lang) => lang.code === code) ?? LANGUAGES[0];
}
