import type { UiLocale } from "@/types/domain";

export interface LessonPhrase {
  id: string;
  phrase: string;
  pronunciation: string;
  meaning: Record<UiLocale, string>;
  tip: Record<UiLocale, string>;
}

export const MINI_LESSONS: Record<string, LessonPhrase[]> = {
  en: [
    {
      id: "en-1",
      phrase: "How much is this?",
      pronunciation: "/haʊ mʌtʃ ɪz ðɪs/",
      meaning: {
        ja: "これはいくらですか？",
        en: "Asking the price of an item",
        ar: "كم سعر هذا؟",
      },
      tip: {
        ja: "買い物でそのまま使える基本表現。指さしながらでも通じます。",
        en: "Essential shopping question that works anywhere.",
        ar: "سؤال أساسي ومباشر عند التسوق.",
      },
    },
    {
      id: "en-2",
      phrase: "Could I have the check, please?",
      pronunciation: "/kʊd aɪ hæv ðə tʃek pliːz/",
      meaning: {
        ja: "お会計をお願いします。",
        en: "Asking for the bill at a restaurant",
        ar: "هل يمكنني الحصول على الفاتورة من فضلك؟",
      },
      tip: {
        ja: "米国では check、英国では bill がよく使われます。",
        en: "US English favors 'check'; UK English favors 'bill'.",
        ar: "في أمريكا يُقال check وفي بريطانيا يُقال bill.",
      },
    },
    {
      id: "en-3",
      phrase: "Excuse me, where is the nearest station?",
      pronunciation: "/ɪkˈskjuːz miː wɛər ɪz ðə ˈnɪər.ɪst ˈsteɪ.ʃən/",
      meaning: {
        ja: "すみません、一番近い駅はどこですか？",
        en: "Asking directions to a station",
        ar: "عذراً، أين تقع أقرب محطة؟",
      },
      tip: {
        ja: "声をかけるときは Excuse me を最初に付けると丁寧です。",
        en: "Start with 'Excuse me' to get attention politely.",
        ar: "ابدأ بـ Excuse me للفت الانتباه بأسلوب مهذب.",
      },
    },
  ],
  ja: [
    {
      id: "ja-1",
      phrase: "これはいくらですか？",
      pronunciation: "Kore wa ikura desu ka?",
      meaning: {
        ja: "値段をたずねる基本表現",
        en: "How much is this?",
        ar: "كم سعر هذا؟",
      },
      tip: {
        ja: "「いくら」に「ですか」を添えると丁寧で自然です。",
        en: "Polite everyday question for shops and markets.",
        ar: "صيغة مهذبة وشائعة في المتاجر.",
      },
    },
    {
      id: "ja-2",
      phrase: "お会計をお願いします。",
      pronunciation: "Okaikei o onegai shimasu.",
      meaning: {
        ja: "飲食店で支払いを頼む表現",
        en: "The bill/check, please.",
        ar: "الحساب من فضلك.",
      },
      tip: {
        ja: "「お会計」の代わりに「お勘定」と言う地域・世代もあります。",
        en: "Standard polite phrase at restaurants and cafés.",
        ar: "تعبير مهذب ومعتاد في المطاعم والمقاهي.",
      },
    },
    {
      id: "ja-3",
      phrase: "写真を撮っていただけますか？",
      pronunciation: "Shashin o totte itadakemasu ka?",
      meaning: {
        ja: "写真撮影をお願いする丁寧な表現",
        en: "Could you take a photo for me?",
        ar: "هل يمكنك التقاط صورة لي من فضلك؟",
      },
      tip: {
        ja: "最初に「すみません」を付けるとさらに親切な印象です。",
        en: "Adding 'Sumimasen' first makes it extra polite.",
        ar: "إضافة «سوميماسين» في البداية تجعل الطلب أكثر لطفاً.",
      },
    },
  ],
  ar: [
    {
      id: "ar-1",
      phrase: "بكم هذا؟",
      pronunciation: "Bikam hādhā?",
      meaning: {
        ja: "これはいくらですか？",
        en: "How much is this?",
        ar: "السؤال عن سعر شيء",
      },
      tip: {
        ja: "「من فضلك（お願いします）」を添えるとより丁寧になります。",
        en: "Add 'min fadlik' (please) for extra politeness.",
        ar: "أضف «من فضلك» ليكون السؤال أكثر تهذيباً.",
      },
    },
    {
      id: "ar-2",
      phrase: "الحساب من فضلك.",
      pronunciation: "Al-ḥisāb min fadlik.",
      meaning: {
        ja: "お会計をお願いします。",
        en: "The bill, please.",
        ar: "طلب الفاتورة في المطعم",
      },
      tip: {
        ja: "アラビア語圏で広く通じる定番の表現です。",
        en: "Understood widely across Arabic-speaking regions.",
        ar: "عبارة مفهومة في معظم الدول العربية.",
      },
    },
    {
      id: "ar-3",
      phrase: "أين أقرب محطة؟",
      pronunciation: "Ayna aqrabu maḥaṭṭa?",
      meaning: {
        ja: "一番近い駅はどこですか？",
        en: "Where is the nearest station?",
        ar: "السؤال عن أقرب محطة",
      },
      tip: {
        ja: "現代標準アラビア語（RTL）なので右から左に読みます。",
        en: "Modern Standard Arabic reads right-to-left (RTL).",
        ar: "تُقرأ العربية من اليمين إلى اليسار.",
      },
    },
  ],
  es: [
    {
      id: "es-1",
      phrase: "¿Cuánto cuesta esto?",
      pronunciation: "/ˈkwan.to ˈkwes.ta ˈes.to/",
      meaning: {
        ja: "これはいくらですか？",
        en: "How much does this cost?",
        ar: "كم يكلف هذا؟",
      },
      tip: {
        ja: "「¿Cuánto es?」と短く聞くこともよくあります。",
        en: "You'll also hear the shorter '¿Cuánto es?' in shops.",
        ar: "يُستخدم أيضاً الشكل المختصر ¿Cuánto es?.",
      },
    },
    {
      id: "es-2",
      phrase: "La cuenta, por favor.",
      pronunciation: "/la ˈkwen.ta poɾ faˈβoɾ/",
      meaning: {
        ja: "お会計をお願いします。",
        en: "The bill, please.",
        ar: "الفاتورة من فضلك.",
      },
      tip: {
        ja: "スペインでも中南米でもそのまま通じる便利フレーズ。",
        en: "Works naturally across Spain and Latin America.",
        ar: "تعمل بشكل طبيعي في إسبانيا وأمريكا اللاتينية.",
      },
    },
    {
      id: "es-3",
      phrase: "¿Dónde está la estación más cercana?",
      pronunciation: "/ˈdon.de esˈta la es.taˈsjon mas seɾˈka.na/",
      meaning: {
        ja: "一番近い駅はどこですか？",
        en: "Where is the nearest station?",
        ar: "أين أقرب محطة؟",
      },
      tip: {
        ja: "文頭の逆さま疑問符 ¿ はスペイン語の特徴です。",
        en: "Spanish opens questions with an inverted '¿'.",
        ar: "تبدأ الأسئلة في الإسبانية بعلامة استفهام معكوسة ¿.",
      },
    },
  ],
  ko: [
    {
      id: "ko-1",
      phrase: "이거 얼마예요?",
      pronunciation: "Igeo eolmayeyo?",
      meaning: {
        ja: "これはいくらですか？",
        en: "How much is this?",
        ar: "كم سعر هذا؟",
      },
      tip: {
        ja: "買い物の定番。より丁寧にするなら 얼마입니까? とします。",
        en: "Polite everyday phrasing for shopping in Korea.",
        ar: "تعبير يومي مهذب للتسوق.",
      },
    },
    {
      id: "ko-2",
      phrase: "계산해 주세요.",
      pronunciation: "Gyesanhae juseyo.",
      meaning: {
        ja: "お会計をお願いします。",
        en: "The check, please.",
        ar: "الحساب من فضلك.",
      },
      tip: {
        ja: "レジへ向かうときにもそのまま使えます。",
        en: "Natural phrase to use when paying at restaurants.",
        ar: "عبارة طبيعية عند الدفع في المطاعم.",
      },
    },
    {
      id: "ko-3",
      phrase: "가장 가까운 역이 어디예요?",
      pronunciation: "Gajang gakkaun yeogi eodiyeyo?",
      meaning: {
        ja: "一番近い駅はどこですか？",
        en: "Where is the nearest station?",
        ar: "أين أقرب محطة؟",
      },
      tip: {
        ja: "前に 저기요（すみません）を添えると声をかけやすいです。",
        en: "Start with 'Jeogiyo' to get someone's attention politely.",
        ar: "ابدأ بـ Jeogiyo للفت الانتباه بلطف.",
      },
    },
  ],
  fr: [
    {
      id: "fr-1",
      phrase: "C'est combien ?",
      pronunciation: "/sɛ kɔ̃.bjɛ̃/",
      meaning: {
        ja: "これはいくらですか？",
        en: "How much is it?",
        ar: "كم سعره؟",
      },
      tip: {
        ja: "お店に入る前にまず Bonjour と挨拶するのが習慣です。",
        en: "Always greet with 'Bonjour' before asking in French shops.",
        ar: "من المعتاد البدء بـ Bonjour عند دخول المتاجر.",
      },
    },
    {
      id: "fr-2",
      phrase: "L'addition, s'il vous plaît.",
      pronunciation: "/la.di.sjɔ̃ sil vu plɛ/",
      meaning: {
        ja: "お会計をお願いします。",
        en: "The bill, please.",
        ar: "الفاتورة من فضلك.",
      },
      tip: {
        ja: "s'il vous plaît を添えて丁寧に頼みましょう。",
        en: "Always pair with 's'il vous plaît' for politeness.",
        ar: "أضف s'il vous plaît للطلب بأدب.",
      },
    },
    {
      id: "fr-3",
      phrase: "Où est la gare la plus proche ?",
      pronunciation: "/u ɛ la ɡaʁ la ply pʁɔʃ/",
      meaning: {
        ja: "一番近い駅はどこですか？",
        en: "Where is the nearest station?",
        ar: "أين أقرب محطة؟",
      },
      tip: {
        ja: "地下鉄の駅なら la station de métro に置き換えます。",
        en: "Use 'station de métro' specifically for subway stations.",
        ar: "استخدم station de métro لمحطات المترو.",
      },
    },
  ],
  zh: [
    {
      id: "zh-1",
      phrase: "这个多少钱？",
      pronunciation: "Zhège duōshao qián?",
      meaning: {
        ja: "これはいくらですか？",
        en: "How much is this?",
        ar: "كم سعر هذا؟",
      },
      tip: {
        ja: "指さしてそのまま使える旅行・日常の必須フレーズ。",
        en: "Super practical phrase for markets and shops.",
        ar: "عبارة عملية جداً في الأسواق والمتاجر.",
      },
    },
    {
      id: "zh-2",
      phrase: "请问，买单。",
      pronunciation: "Qǐngwèn, mǎidān.",
      meaning: {
        ja: "すみません、お会計をお願いします。",
        en: "Excuse me, the check please.",
        ar: "لو سمحت، الحساب من فضلك.",
      },
      tip: {
        ja: "中国本土や台湾でも広く通じる定番の表現です。",
        en: "Widely understood across Mandarin-speaking regions.",
        ar: "مفهومة على نطاق واسع في مناطق الماندرين.",
      },
    },
    {
      id: "zh-3",
      phrase: "最近的车站在哪里？",
      pronunciation: "Zuìjìn de chēzhàn zài nǎlǐ?",
      meaning: {
        ja: "一番近い駅はどこですか？",
        en: "Where is the nearest station?",
        ar: "أين أقرب محطة؟",
      },
      tip: {
        ja: "地下鉄なら 地铁站（dìtiězhàn）と言うと正確です。",
        en: "Say 'dìtiězhàn' when asking for a subway station.",
        ar: "استخدم dìtiězhàn لسؤال محطة المترو.",
      },
    },
  ],
  de: [
    {
      id: "de-1",
      phrase: "Wie viel kostet das?",
      pronunciation: "/viː fiːl ˈkɔs.tət das/",
      meaning: {
        ja: "これはいくらですか？",
        en: "How much does this cost?",
        ar: "كم يكلف هذا؟",
      },
      tip: {
        ja: "お店では最初に Hallo / Guten Tag を添えると自然です。",
        en: "A quick 'Hallo' or 'Guten Tag' before asking feels warm.",
        ar: "إلقاء التحية قبل السؤال يجعل الحوار أكثر لطفاً.",
      },
    },
    {
      id: "de-2",
      phrase: "Die Rechnung, bitte.",
      pronunciation: "/diː ˈʁɛç.nʊŋ ˈbɪ.tə/",
      meaning: {
        ja: "お会計をお願いします。",
        en: "The bill, please.",
        ar: "الفاتورة من فضلك.",
      },
      tip: {
        ja: "ドイツ語では名詞（Rechnung）の先頭を大文字で書きます。",
        en: "German always capitalizes nouns like 'Rechnung'.",
        ar: "تُكتب الأسماء الألمانية دائماً بحرف كبير في بدايتها.",
      },
    },
    {
      id: "de-3",
      phrase: "Wo ist der nächste Bahnhof?",
      pronunciation: "/voː ɪst deːɐ̯ ˈnɛːç.stə ˈbaːn.hoːf/",
      meaning: {
        ja: "一番近い駅はどこですか？",
        en: "Where is the nearest train station?",
        ar: "أين أقرب محطة قطار؟",
      },
      tip: {
        ja: "地下鉄駅の場合は die nächste U-Bahn-Station と聞きます。",
        en: "Use 'U-Bahn-Station' for subway stops.",
        ar: "استخدم U-Bahn-Station لمحطات المترو.",
      },
    },
  ],
};

export function getMiniLesson(langCode: string): LessonPhrase[] {
  return MINI_LESSONS[langCode] ?? MINI_LESSONS.en;
}
