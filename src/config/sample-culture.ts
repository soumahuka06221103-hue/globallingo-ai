import type { CultureEntry } from "@/types/domain";

export const SAMPLE_CULTURE_ENTRIES: CultureEntry[] = [
  {
    id: "jp-yabai",
    languageCode: "ja",
    category: "youth",
    riskLevel: "casual",
    expression: "やばい (Yabai)",
    reading: "やばい",
    regionAndEra: {
      ja: "日本国内 · 現代の若者〜成人層（時代により意味が変化）",
      en: "Japan · Modern youth & casual adult speech (meaning shifted over decades)",
      ar: "اليابان · خطاب الشباب الحديث والودي (تغيّر المعنى عبر العقود)",
    },
    meaning: {
      ja: "文脈により「危険・まずい」から「すごい・おいしい・最高」まで正反対の意味を持つ。",
      en: "Ranges from 'risky/awful' to 'amazing/delicious' depending on tone and context.",
      ar: "يتراوح معناه من «خطير/سيئ» إلى «مذهل/لذيذ» حسب السياق ونبرة الصوت.",
    },
    background: {
      ja: "もともと否定的な警告表現として使われていましたが、1990〜2000年代以降、感嘆・強調のポジティブなスラングとしても広く定着しました。すべての地域や世代が同じ頻度で使うわけではありません。",
      en: "Historically negative, it expanded from the 1990s–2000s into a positive intensifier. Usage frequency still differs by generation, region, and workplace.",
      ar: "بدأ كتعبير سلبي، ثم توسع منذ التسعينيات ليُستخدم للإعجاب والمبالغة. يختلف استخدامه حسب الجيل والمنطقة والموقف.",
    },
    caution: {
      ja: "ビジネス・目上の人・フォーマルな場では幼い印象を与えるため避けるのが一般的です。",
      en: "Generally avoided in formal settings, interviews, or when addressing elders/clients.",
      ar: "يُفضّل تجنبه في بيئات العمل الرسمية أو عند مخاطبة كبار السن.",
    },
    safeAlternative: "すごいですね / 大変ですね（文脈に応じて）",
    safeAlternativeNote: {
      ja: "良い意味は「素晴らしい・感動しました」、悪い意味は「困りました・急ぎです」と言い換えると安心です。",
      en: "Use 'subarashii' (wonderful) for positive meaning or 'taihen' (difficult/urgent) for negative.",
      ar: "استخدم «ممتاز» للإيجابية أو «مشكلة/أمر عاجل» للسلبية.",
    },
  },
  {
    id: "en-break-a-leg",
    languageCode: "en",
    category: "slang",
    riskLevel: "caution",
    expression: "Break a leg!",
    regionAndEra: {
      ja: "英語圏（主に北米・英国の舞台文化由来 · 地域・業界差あり）",
      en: "Anglosphere theater tradition (mainly US/UK; may confuse non-native listeners)",
      ar: "تقليد مسرحي في الدول الناطقة بالإنجليزية (قد يُربك غير الناطقين بها)",
    },
    meaning: {
      ja: "字義どおりは「脚を折れ」だが、慣用表現としては「頑張って！成功を祈る！」の意味。",
      en: "Literally sounds harmful, yet idiomatically means 'Good luck!' before a performance.",
      ar: "حرفياً يبدو مؤذياً، لكنه اصطلاحاً يعني «بالتوفيق!» قبل العرض.",
    },
    background: {
      ja: "舞台関係者の間で「good luckと言うと不吉」という迷信から生まれたとされる説など諸説あり、起源は一つに断定されません。",
      en: "Several theatrical origin theories exist (including superstition around wishing 'good luck' directly). Its exact origin is debated.",
      ar: "توجد عدة فرضيات حول أصله في المسرح، ولا يُجزم بمصدر واحد قاطع.",
    },
    caution: {
      ja: "慣用句を知らない相手や、医療・怪我に関わる文脈、厳粛な場面では誤解を招く可能性があります。",
      en: "Avoid when speaking to someone unfamiliar with the idiom, or in sensitive medical contexts.",
      ar: "تجنبه مع من لا يعرفون الاصطلاح أو في السياقات الطبية والحساسة.",
    },
    safeAlternative: "Good luck! / Wishing you the best!",
    safeAlternativeNote: {
      ja: "国や文化背景が異なる国際会議・初対面では、直接的で明確な応援表現が安全です。",
      en: "Clear, direct encouragement works best across international and diverse audiences.",
      ar: "التعبير المباشر أوضح وأكثر أماناً في التواصل الدولي.",
    },
  },
  {
    id: "global-hand-gesture-taboo",
    languageCode: "ar",
    category: "taboo",
    riskLevel: "sensitive",
    expression: "👌 / 👍 / 特定の insulting gesture（ジェスチャー・文化的タブー）",
    regionAndEra: {
      ja: "地域・宗教・世代・文脈により意味が大きく逆転する非言語表現",
      en: "Non-verbal gestures whose meaning reverses sharply across regions, faiths & generations",
      ar: "إيماءات غير لفظية تختلف دلالتها جذرياً حسب المنطقة والثقافة والجيل",
    },
    meaning: {
      ja: "ある地域で「OK・良い」を意味するサインや表現が、別の地域や場面では侮辱的・不敬と受け取られることがあります。",
      en: "A sign viewed as friendly in one country can be offensive or taboo in another region or setting.",
      ar: "إشارة تبدو ودية في بلد ما قد تُعدّ مسيئة أو غير لائقة في بلد أو سياق آخر.",
    },
    background: {
      ja: "GlobalLingo AIでは差別表現・侮辱表現・宗教や歴史的タブーも「学習目的の原文・事実ベース」で取り上げますが、特定の文化圏全体をひとくくりに断定せず、地域差・時代差・文脈を分けて説明します。",
      en: "GlobalLingo AI documents slurs, insults, and religious/historical taboos strictly for education—never generalizing an entire culture, always distinguishing region, era, and context.",
      ar: "يُقدّم GlobalLingo AI التعبيرات الحساسة والمحظورات الثقافية لأغراض تعليمية فقط دون تعميم على أي ثقافة، مع توضيح المنطقة والعصر والسياق.",
    },
    caution: {
      ja: "旅先やオンライン交流では、親しい間柄でも誤解や強い不快感につながり得ます。実際に使用する前に現地の文脈を確認してください。",
      en: "Even among friends online or abroad, gestures and harsh slang can cause serious offense. Check local context before using.",
      ar: "قد تُسبّب الإيماءات أو العبارات الحادة سوء فهم أو إساءة بالغة حتى بين الأصدقاء. تحقّق من السياق المحلي دائماً.",
    },
    safeAlternative: "言葉で丁寧に伝える（例：Thank you / Great / ممتاز / شكرًا）",
    safeAlternativeNote: {
      ja: "ジェスチャーや強いスラングに頼らず、短い肯定的な言葉や相手の文化に合わせたあいさつを選ぶのが最も安全です。",
      en: "Relying on clear, respectful words avoids unintended offense across cultures.",
      ar: "الاعتماد على كلمات واضحة ومهذبة يقلّل احتمالية سوء الفهم بين الثقافات.",
    },
  },
];
