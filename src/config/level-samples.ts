import type { ProficiencyLevel, UiLocale } from "@/types/domain";

export interface LevelSample {
  phrase: string;
  pronunciation: string;
  meaning: Record<UiLocale, string>;
  note: Record<UiLocale, string>;
}

export const LEVEL_ORDER: ProficiencyLevel[] = [
  "beginner",
  "elementary",
  "intermediate",
  "advanced",
];

export const LEVEL_SAMPLES: Record<string, Record<ProficiencyLevel, LevelSample>> = {
  en: {
    beginner: {
      phrase: "Hello! Nice to meet you.",
      pronunciation: "/həˈloʊ naɪs tə miːt juː/",
      meaning: {
        ja: "こんにちは！はじめまして。",
        en: "Simple, universal greeting when meeting someone.",
        ar: "مرحباً! سعيد بلقائك.",
      },
      note: {
        ja: "どの英語圏・年齢層にも通じる安全な基本表現。",
        en: "Safe and natural across regions and situations.",
        ar: "تعبير أساسي وآمن ومفهوم في جميع المناطق.",
      },
    },
    elementary: {
      phrase: "Could you speak a little more slowly, please?",
      pronunciation: "/kʊd juː spiːk ə ˈlɪt.əl mɔːr ˈsloʊ.li pliːz/",
      meaning: {
        ja: "もう少しゆっくり話していただけますか？",
        en: "Polite request when listening feels fast.",
        ar: "هل يمكنك التحدث ببطء أكثر من فضلك؟",
      },
      note: {
        ja: "Could you ~? と please を添えると丁寧な印象になります。",
        en: "Pairing 'Could you' with 'please' keeps it courteous.",
        ar: "استخدام Could you مع please يمنح الطلب طابعاً مهذباً.",
      },
    },
    intermediate: {
      phrase: "To be honest, I hadn't thought of it from that angle.",
      pronunciation: "/tə bi ˈɒn.ɪst aɪ ˈhæd.ənt θɔːt əv ɪt frəm ðæt ˈæŋ.ɡəl/",
      meaning: {
        ja: "正直に言うと、その視点からは考えていませんでした。",
        en: "Natural way to acknowledge a new perspective in discussion.",
        ar: "بصراحة، لم أفكر بالأمر من هذه الزاوية.",
      },
      note: {
        ja: "議論や会議で相手の意見を柔らかく受け止めるときに便利。",
        en: "Useful in meetings or debates to validate someone's point.",
        ar: "مفيد في النقاشات والاجتماعات لتقبّل وجهة نظر الآخر.",
      },
    },
    advanced: {
      phrase: "Cultural idioms rarely translate verbatim without losing their underlying nuance.",
      pronunciation: "/ˈkʌl.tʃər.əl ˈɪd.i.əmz ˈrɛər.li trænsˈleɪt vərˈbeɪ.tɪm/",
      meaning: {
        ja: "文化的な慣用表現は、本来のニュアンスを失わずに逐語訳できることは稀です。",
        en: "Idioms usually carry context that literal translation misses.",
        ar: "نادراً ما تُترجم التعابير الثقافية حرفياً دون فقدان دلالتها الدقيقة.",
      },
      note: {
        ja: "プレゼンや論文でも通用する抽象度・語彙レベルの表現。",
        en: "Formal, precise phrasing suitable for talks or essays.",
        ar: "صياغة رسمية ودقيقة مناسبة للعروض والمقالات.",
      },
    },
  },
  ja: {
    beginner: {
      phrase: "はじめまして、よろしくお願いします。",
      pronunciation: "Hajimemashite, yoroshiku onegai shimasu.",
      meaning: {
        ja: "初対面で丁寧に使う基本的なあいさつ。",
        en: "Nice to meet you; pleased to work with you.",
        ar: "تشرفت بمعرفتك، يسعدني التعامل معك.",
      },
      note: {
        ja: "丁寧語（です・ます）を添えると幅広い場面で安心。",
        en: "Standard polite phrasing works in almost any first meeting.",
        ar: "الصيغة المهذبة مناسبة لمعظم اللقاءات الأولى.",
      },
    },
    elementary: {
      phrase: "すみません、この近くに駅はありますか？",
      pronunciation: "Sumimasen, kono chikaku ni eki wa arimasu ka?",
      meaning: {
        ja: "すみません、この近くに駅はありますか？",
        en: "Excuse me, is there a station near here?",
        ar: "عذراً، هل توجد محطة بالقرب من هنا؟",
      },
      note: {
        ja: "「すみません」は呼びかけ・謝罪・軽いお礼に幅広く使えます。",
        en: "'Sumimasen' works as excuse me, sorry, and even light thanks.",
        ar: "تُستخدم «سوميماسين» للفت الانتباه والاعتذار وحتى الشكر البسيط.",
      },
    },
    intermediate: {
      phrase: "もしよろしければ、その件についてもう少し詳しく教えていただけますか。",
      pronunciation: "Moshi yoroshikereba, sono ken ni tsuite mō sukoshi kuwashiku oshiete itadakemasu ka.",
      meaning: {
        ja: "差し支えなければ詳細を伺う丁寧な依頼。",
        en: "If you don't mind, could you share a bit more detail on that?",
        ar: "إن أمكن، هل يمكنك توضيح هذا الأمر بمزيد من التفصيل؟",
      },
      note: {
        ja: "「もしよろしければ」で相手の負担に配慮するクッション表現。",
        en: "Adds a polite buffer before making a request.",
        ar: "تُضيف تمهيداً لطيفاً قبل طرح الطلب.",
      },
    },
    advanced: {
      phrase: "言葉の受け止め方は地域や世代によって異なるため、文脈を踏まえた配慮が欠かせません。",
      pronunciation: "Kotoba no uketomekata wa chiiki ya sedai ni yotte kotonaru tame, bunmyaku o fumaeta hairyo ga kakasemasen.",
      meaning: {
        ja: "表現の印象は地域や世代で異なるため、文脈への配慮が不可欠という説明。",
        en: "Because perception varies by region and generation, contextual sensitivity is essential.",
        ar: "تختلف دلالة الكلمات حسب المنطقة والجيل، لذا فمراعاة السياق أمر لا غنى عنه.",
      },
      note: {
        ja: "論説・ビジネス文書向けの自然な書き言葉・敬体。",
        en: "Formal register suited for essays, talks, and reports.",
        ar: "أسلوب رسمي مناسب للمقالات والتقارير والخطابات.",
      },
    },
  },
  ar: {
    beginner: {
      phrase: "أهلاً وسهلاً، يسعدني التعرف عليك!",
      pronunciation: "Ahlan wa sahlan, yus'iduni al-ta'arruf 'alayk!",
      meaning: {
        ja: "ようこそ！お会いできてうれしいです。",
        en: "Welcome! I am happy to meet you.",
        ar: "تحية ترحيب دافئة وشائعة عند التعارف.",
      },
      note: {
        ja: "右から左（RTL）の現代標準アラビア語での定番あいさつ。",
        en: "Warm Modern Standard Arabic greeting (written right-to-left).",
        ar: "تحية فصحى دافئة ومفهومة في العالم العربي.",
      },
    },
    elementary: {
      phrase: "من فضلك، هل يمكنك إعادة ذلك ببطء؟",
      pronunciation: "Min fadlik, hal yumkinuka i'ādatu dhālika bi-but'?",
      meaning: {
        ja: "恐れ入りますが、もう一度ゆっくり言っていただけますか？",
        en: "Please, could you repeat that slowly?",
        ar: "طلب مهذب لإعادة الكلام ببطء.",
      },
      note: {
        ja: "男性向け・女性向けで語尾の発音が少し変わります（地域方言差あり）。",
        en: "Verb/pronoun endings shift by gender; dialects differ widely.",
        ar: "تتغير النهايات حسب المخاطب، مع اختلاف اللهجات المحلية.",
      },
    },
    intermediate: {
      phrase: "أقدّر وجهة نظرك، لكن أعتقد أن السياق هنا مختلف قليلاً.",
      pronunciation: "Uqaddiru wijhata nazarik, lākin a'taqidu anna al-siyāqa hunā mukhtalifun qalīlan.",
      meaning: {
        ja: "ご意見は尊重しますが、ここでは文脈が少し異なると思います。",
        en: "I appreciate your view, though I think the context differs slightly here.",
        ar: "صيغة مهذبة للاختلاف في الرأي مع احترام الطرف الآخر.",
      },
      note: {
        ja: "相手を尊重しつつ異なる見解を伝える落ち着いた表現。",
        en: "Polite framing for respectful disagreement in discussions.",
        ar: "صياغة متزنة لطرح رأي مختلف بلباقة.",
      },
    },
    advanced: {
      phrase: "لا يقتصر فهم اللغة على مفرداتها فحسب، بل يشمل دلالاتها الثقافية والاجتماعية.",
      pronunciation: "Lā yaqtasiru fahmu al-lughati 'alā mufradātihā fahasb, bal yashmalu dalālātihā al-thaqāfiyya.",
      meaning: {
        ja: "言語の理解は語彙にとどまらず、文化的・社会的な含意にも及びます。",
        en: "Understanding a language goes beyond vocabulary to its cultural and social nuance.",
        ar: "تعبير فصيح يربط فهم اللغة بعمقها الثقافي والاجتماعي.",
      },
      note: {
        ja: "「لا يقتصر … فحسب، بل …」は論理的な文章でよく使う構文。",
        en: "'Not only … but also …' structure common in formal Arabic.",
        ar: "تركيب «لا يقتصر... فحسب، بل...» شائع في الأسلوب الفصيح.",
      },
    },
  },
  es: {
    beginner: {
      phrase: "¡Hola! ¿Qué tal? Mucho gusto.",
      pronunciation: "/ˈo.la ˈke ˈtal ˈmu.tʃo ˈɡus.to/",
      meaning: {
        ja: "やあ、元気？はじめまして。",
        en: "Hi! How are things? Nice to meet you.",
        ar: "مرحباً! كيف حالك؟ سررت بلقائك.",
      },
      note: {
        ja: "親しみやすい定番のあいさつ（国により別の表現も多用されます）。",
        en: "Friendly universal greeting (many countries add local variants).",
        ar: "تحية ودية شائعة مع وجود تنويعات محلية حسب الدولة.",
      },
    },
    elementary: {
      phrase: "Disculpa, ¿me podrías repetir eso más despacio?",
      pronunciation: "/disˈkul.pa me poˈðɾi.as re.peˈtiɾ ˈe.so mas desˈpa.sjo/",
      meaning: {
        ja: "すみません、もう少しゆっくり繰り返していただけますか？",
        en: "Excuse me, could you repeat that more slowly?",
        ar: "عذراً، هل يمكنك إعادة ذلك ببطء أكثر؟",
      },
      note: {
        ja: "初対面や年上の人には Disculpe（usted形）がより丁寧。",
        en: "Use 'Disculpe' (formal) with elders or in formal situations.",
        ar: "استخدم Disculpe للأسلوب الرسمي أو مع كبار السن.",
      },
    },
    intermediate: {
      phrase: "La verdad es que nunca lo había visto desde esa perspectiva.",
      pronunciation: "/la βeɾˈðað es ke ˈnuŋ.ka lo aˈβi.a ˈβis.to ˈdes.de ˈe.sa peɾs.pekˈti.βa/",
      meaning: {
        ja: "正直なところ、その視点からは見たことがありませんでした。",
        en: "Honestly, I had never looked at it from that perspective.",
        ar: "في الحقيقة، لم أنظر إلى الأمر من هذا المنظور من قبل.",
      },
      note: {
        ja: "会話の中で共感や新しい気づきを自然に伝えるフレーズ。",
        en: "Natural phrase to show openness during conversation.",
        ar: "عبارة طبيعية لإبداء الانفتاح في الحوار.",
      },
    },
    advanced: {
      phrase: "Una misma expresión coloquial puede resultar cariñosa en un país y ofensiva en otro.",
      pronunciation: "/ˈu.na ˈmiz.ma eks.pɾeˈsjon ko.loˈkjal/",
      meaning: {
        ja: "同じ口語表現でも、ある国では親しみがあり、別の国では失礼になり得ます。",
        en: "The same colloquial phrase can sound affectionate in one country and offensive in another.",
        ar: "قد يبدو التعبير العامي نفسه ودوداً في بلد ومسيئاً في بلد آخر.",
      },
      note: {
        ja: "スペイン語圏は国ごとにスラングの差が非常に大きいため重要。",
        en: "Especially relevant because slang varies sharply across Spanish-speaking countries.",
        ar: "ملاحظة مهمة لأن العامية تختلف بشدة بين الدول الناطقة بالإسبانية.",
      },
    },
  },
  ko: {
    beginner: {
      phrase: "안녕하세요, 만나서 반갑습니다!",
      pronunciation: "Annyeonghaseyo, mannaseo bangapseumnida!",
      meaning: {
        ja: "こんにちは、お会いできてうれしいです（丁寧）。",
        en: "Hello, nice to meet you! (polite)",
        ar: "مرحباً، سعدت بلقائك! (مهذب)",
      },
      note: {
        ja: "初対面ではヘヨ体・ハムニダ体が安心です。",
        en: "Polite speech levels are essential when meeting someone new.",
        ar: "مستوى الاحترام أساسي عند اللقاء الأول.",
      },
    },
    elementary: {
      phrase: "죄송하지만 조금만 천천히 말씀해 주시겠어요?",
      pronunciation: "Joesonghajiman jogeumman cheoncheonhi malsseumhae jusigesseoyo?",
      meaning: {
        ja: "恐れ入りますが、もう少しゆっくりお話しいただけますか？",
        en: "Excuse me, could you speak a little more slowly?",
        ar: "عذراً، هل يمكنك التحدث ببطء أكثر قليلاً؟",
      },
      note: {
        ja: "말씀하다（おっしゃる）を使うととても丁寧になります。",
        en: "Using 'malsseumhada' shows extra respect to the listener.",
        ar: "استخدام الصيغة المهذبة يُظهر احتراماً أكبر للمستمع.",
      },
    },
    intermediate: {
      phrase: "말씀하신 취지는 이해하지만, 상황에 따라 다르게 받아들여질 수 있을 것 같아요.",
      pronunciation: "Malsseumhasin chwijineun ihaehajiman, sanghwang-e ttara dareuge badadeuryeojil su isseul geot gatayo.",
      meaning: {
        ja: "おっしゃる趣旨は理解しますが、状況によっては違う受け止め方をされそうです。",
        en: "I understand your intent, though it may be received differently depending on context.",
        ar: "أفهم قصدك، لكن قد يُفهم الأمر بشكل مختلف حسب الموقف.",
      },
      note: {
        ja: "相手の意図を肯定してから柔らかく補足する表現。",
        en: "Respectful way to add nuance without sounding confrontational.",
        ar: "أسلوب لبق لإضافة ملاحظة دون حدة.",
      },
    },
    advanced: {
      phrase: "언어 속 뉘앙스는 시대적 배경과 세대 간 문화 차이를 함께 고려해야 정확히 이해할 수 있습니다.",
      pronunciation: "Eoneo sok nwiangseuneun sidaejeok baegyeonggwa sedae gan munhwa chaireul hamkke goryeohaeya jeonghwakhi ihaehal su isseumnida.",
      meaning: {
        ja: "言葉のニュアンスは時代背景と世代間の文化差も踏まえて初めて正確に理解できます。",
        en: "Nuance is only understood accurately alongside historical context and generational differences.",
        ar: "لا يُفهم الفارق الدقيق في اللغة إلا بمراعاة السياق التاريخي وفروق الأجيال.",
      },
      note: {
        ja: "発表・記事などのフォーマルな문語・敬体表現。",
        en: "Formal register suited for presentations or articles.",
        ar: "أسلوب رسمي مناسب للعروض والمقالات.",
      },
    },
  },
  fr: {
    beginner: {
      phrase: "Bonjour, ravi de faire votre connaissance.",
      pronunciation: "/bɔ̃.ʒuʁ ʁa.vi də fɛʁ vɔtʁ kɔ.nɛ.sɑ̃s/",
      meaning: {
        ja: "こんにちは、お知り合いになれて光栄です。",
        en: "Hello, pleased to make your acquaintance.",
        ar: "مرحباً، يسعدني التعرف إليك.",
      },
      note: {
        ja: "初対面では votre（vous形）を使うのが一般的です。",
        en: "Use formal 'vous' until invited to switch to 'tu'.",
        ar: "يُفضّل استخدام صيغة الاحترام vous في اللقاء الأول.",
      },
    },
    elementary: {
      phrase: "Pardon, pourriez-vous parler un peu plus lentement ?",
      pronunciation: "/paʁ.dɔ̃ pu.ʁje vu paʁ.le œ̃ pø ply lɑ̃t.mɑ̃/",
      meaning: {
        ja: "すみません、もう少しゆっくり話していただけますか？",
        en: "Excuse me, could you speak a little more slowly?",
        ar: "عذراً، هل يمكنك التحدث ببطء أكثر قليلاً؟",
      },
      note: {
        ja: "条件法 pourriez-vous は丁寧なお願いの定番。",
        en: "Conditional 'pourriez-vous' softens requests politely.",
        ar: "تُستخدم الصيغة الشرطية لإضفاء طابع مهذب على الطلب.",
      },
    },
    intermediate: {
      phrase: "À vrai dire, je n'avais pas envisagé la question sous cet angle.",
      pronunciation: "/a vʁɛ diʁ ʒə na.vɛ pa ɑ̃.vi.za.ʒe la kɛs.tjɔ̃ su sɛt ɑ̃ɡl/",
      meaning: {
        ja: "実を言うと、その角度から考えたことはありませんでした。",
        en: "To tell the truth, I hadn't considered the issue from that angle.",
        ar: "في الواقع، لم أنظر إلى المسألة من هذه الزاوية.",
      },
      note: {
        ja: "議論や対話で柔らかいリアクションとして自然に使えます。",
        en: "Thoughtful phrase for discussions and interviews.",
        ar: "تعبير مناسب للنقاشات والمقابلات.",
      },
    },
    advanced: {
      phrase: "La portée d'une expression dépend autant du contexte social que de l'intention du locuteur.",
      pronunciation: "/la pɔʁ.te dyn ɛks.pʁɛ.sjɔ̃ de.pɑ̃ o.tɑ̃ dy kɔ̃.tɛkst sɔ.sjal/",
      meaning: {
        ja: "表現の受け止められ方は、話し手の意図と同じくらい社会的文脈に左右されます。",
        en: "The impact of a phrase depends as much on social context as on speaker intent.",
        ar: "يعتمد أثر التعبير على السياق الاجتماعي بقدر اعتماده على نية المتحدث.",
      },
      note: {
        ja: "評論やプレゼンに向く洗練されたフランス語の構文。",
        en: "Balanced 'autant … que …' phrasing for formal discourse.",
        ar: "صياغة رسمية متوازنة للخطاب الثقافي.",
      },
    },
  },
  zh: {
    beginner: {
      phrase: "你好！很高兴认识你。",
      pronunciation: "Nǐ hǎo! Hěn gāoxìng rènshi nǐ.",
      meaning: {
        ja: "こんにちは！お知り合いになれてうれしいです。",
        en: "Hello! Nice to meet you.",
        ar: "مرحباً! سعيد بالتعرف عليك.",
      },
      note: {
        ja: "目上の人には「您好（Nín hǎo）」にするとさらに丁寧です。",
        en: "Use 'Nín hǎo' for added politeness with elders or clients.",
        ar: "استخدم Nín hǎo لمزيد من الاحترام مع كبار السن.",
      },
    },
    elementary: {
      phrase: "不好意思，请问能说慢一点吗？",
      pronunciation: "Bù hǎoyìsi, qǐngwèn néng shuō màn yìdiǎn ma?",
      meaning: {
        ja: "すみませんが、もう少しゆっくり話していただけますか？",
        en: "Excuse me, could you speak a little slower?",
        ar: "عذراً، هل يمكنك التحدث ببطء أكثر قليلاً؟",
      },
      note: {
        ja: "「不好意思」は日常でとても使いやすいクッション表現。",
        en: "'Bù hǎoyìsi' softens everyday requests gently.",
        ar: "عبارة لطيفة وشائعة لبدء الطلبات اليومية.",
      },
    },
    intermediate: {
      phrase: "说实话，我之前没有从这个角度考虑过。",
      pronunciation: "Shuō shíhuà, wǒ zhīqián méiyǒu cóng zhège jiǎodù kǎolǜ guo.",
      meaning: {
        ja: "正直なところ、これまでその視点からは考えたことがありませんでした。",
        en: "Honestly, I hadn't thought about it from this angle before.",
        ar: "بصراحة، لم أفكر بالأمر من هذه الزاوية من قبل.",
      },
      note: {
        ja: "相手の意見に関心を示しながら自分の考えを続ける表現。",
        en: "Smooth way to acknowledge another viewpoint.",
        ar: "أسلوب سلس لتقبّل وجهة نظر الآخر.",
      },
    },
    advanced: {
      phrase: "同一句网络用语在不同地区和世代之间，往往会产生截然不同的理解。",
      pronunciation: "Tóng yī jù wǎngluò yòngyǔ zài bùtóng dìqū hé shìdài zhī jiān, wǎngwǎng huì chǎnshēng jiérán bùtóng de lǐjiě.",
      meaning: {
        ja: "同じネットスラングでも、地域や世代が異なれば全く違う意味に受け取られがちです。",
        en: "The same internet slang often carries completely different meanings across regions and generations.",
        ar: "قد يُفهم تعبير الإنترنت نفسه بمعانٍ مختلفة تماماً حسب المنطقة والجيل.",
      },
      note: {
        ja: "「往往（往々にして）」「截然不同（全く異なる）」は中上級向けの語彙。",
        en: "High-register idioms ideal for analysis and writing.",
        ar: "مفردات متقدمة مناسبة للتحليل والكتابة.",
      },
    },
  },
  de: {
    beginner: {
      phrase: "Hallo! Schön, dich kennenzulernen.",
      pronunciation: "/ˈha.lo ʃøːn dɪç ˈkɛ.nən.tsuˌlɛʁ.nən/",
      meaning: {
        ja: "こんにちは！会えてうれしいよ（親しい表現）。",
        en: "Hello! Nice to meet you (informal).",
        ar: "مرحباً! سررت بالتعرف إليك (ودي).",
      },
      note: {
        ja: "初対面やビジネスでは Sie 形（Schön, Sie kennenzulernen.）を使います。",
        en: "Use formal 'Sie' in professional or unfamiliar contexts.",
        ar: "استخدم صيغة الاحترام Sie في السياقات الرسمية.",
      },
    },
    elementary: {
      phrase: "Entschuldigung, könnten Sie bitte etwas langsamer sprechen?",
      pronunciation: "/ɛntˈʃʊl.dɪ.ɡʊŋ ˈkœn.tən ziː ˈbɪ.tə ˈɛt.vas ˈlaŋ.zaː.mɐ ˈʃpʁɛ.çən/",
      meaning: {
        ja: "すみません、もう少しゆっくり話していただけますか？",
        en: "Excuse me, could you please speak a bit more slowly?",
        ar: "عذراً، هل يمكنك التحدث ببطء أكثر من فضلك؟",
      },
      note: {
        ja: "könnten Sie はとても丁寧な依頼の言い方です。",
        en: "'könnten Sie' is the standard polite request form.",
        ar: "صيغة könnten Sie هي الأسلوب المهذب المعتاد للطلب.",
      },
    },
    intermediate: {
      phrase: "Ehrlich gesagt habe ich das aus dieser Perspektive noch nicht betrachtet.",
      pronunciation: "/ˈeːɐ̯.lɪç ɡəˈzaːkt ˈhaː.bə ɪç das aʊs ˈdiː.zɐ pɛʁs.pɛkˈtiː.və/",
      meaning: {
        ja: "正直なところ、その視点からはまだ考えたことがありませんでした。",
        en: "Honestly, I haven't looked at it from that perspective yet.",
        ar: "بصراحة، لم أنظر إلى الأمر من هذا المنظور بعد.",
      },
      note: {
        ja: "副文や語順（動詞第2位）に注意したい自然な表現。",
        en: "Good model of natural German word order.",
        ar: "مثال جيد على ترتيب الكلمات الطبيعي في الألمانية.",
      },
    },
    advanced: {
      phrase: "Sprachliche Nuancen erschließen sich erst im Zusammenspiel von Kultur, Zeitgeist und Kontext.",
      pronunciation: "/ˈʃpʁaːx.lɪ.çə nuˈɑ̃ː.sən ɛɐ̯ˈʃliː.sən zɪç/",
      meaning: {
        ja: "言語のニュアンスは、文化・時代精神・文脈が組み合わさって初めて見えてきます。",
        en: "Linguistic nuance only reveals itself through culture, era, and context together.",
        ar: "لا تتضح الفروق اللغوية إلا بتفاعل الثقافة والعصر والسياق معاً.",
      },
      note: {
        ja: "学術・記事レベルの洗練された表現（再帰動詞 sich erschließen）。",
        en: "Academic register featuring the reflexive verb 'sich erschließen'.",
        ar: "أسلوب أكاديمي متقدم.",
      },
    },
  },
};

export function getLevelSample(langCode: string, level: ProficiencyLevel): LevelSample {
  const byLang = LEVEL_SAMPLES[langCode] ?? LEVEL_SAMPLES.en;
  return byLang[level] ?? byLang.beginner;
}
