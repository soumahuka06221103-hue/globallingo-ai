import type { UiLocale } from "@/types/domain";

export interface UiDictionary {
  brandTagline: string;
  navRoadmap: string;
  navVoice: string;
  navCulture: string;
  navPrivacy: string;
  themeToLight: string;
  themeToDark: string;
  heroBadge: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  nativeLangLabel: string;
  targetLangLabel: string;
  levelLabel: string;
  levels: Record<"beginner" | "elementary" | "intermediate" | "advanced", string>;
  ctaTryVoice: string;
  ctaExploreModules: string;
  honestyBannerTitle: string;
  honestyBannerBody: string;
  voiceCardTitle: string;
  voiceCardBadge: string;
  voiceCardSubtitle: string;
  voiceSampleLabel: string;
  voiceSpeakBtn: string;
  voiceStopBtn: string;
  voiceSpeakingLabel: string;
  voiceUnsupported: string;
  voiceError: string;
  voiceFallbackNote: string;
  voicePrivacyTitle: string;
  voicePrivacyItems: string[];
  cultureTitle: string;
  cultureBadge: string;
  cultureSubtitle: string;
  cultureRiskLabels: Record<"casual" | "caution" | "sensitive", string>;
  cultureRegionLabel: string;
  cultureBackgroundLabel: string;
  cultureCautionLabel: string;
  cultureSafeAltLabel: string;
  cultureShowDetails: string;
  cultureHideDetails: string;
  culturePolicyNote: string;
  roadmapTitle: string;
  roadmapSubtitle: string;
  statusLabels: Record<"available" | "preview" | "planned", string>;
  freeReadyBadge: string;
  serverAiBadge: string;
  phaseLabel: string;
  privacySectionTitle: string;
  privacySectionSubtitle: string;
  privacyPillars: Array<{ title: string; body: string }>;
  modalClose: string;
  modalPlannedNotice: string;
  modalFeaturesHeading: string;
  footerNote: string;
  footerGithubNote: string;
  rtlIndicator: string;
  ltrIndicator: string;
}

export const DICTIONARIES: Record<UiLocale, UiDictionary> = {
  ja: {
    brandTagline: "言葉のその先、文化まで学ぶ",
    navRoadmap: "機能構成",
    navVoice: "音声体験",
    navCulture: "文化・スラング",
    navPrivacy: "プライバシー",
    themeToLight: "ライトモードに切替",
    themeToDark: "ダークモードに切替",
    heroBadge: "Phase 1 · 動作する基盤UI（無料機能優先・APIキー不要）",
    heroTitleStart: "世界中の言語を、",
    heroTitleAccent: "文化・文脈・スラングまで",
    heroSubtitle:
      "単語や文法だけでなく、地域や世代によるニュアンス、ネットスラング、タブーや安全な言い換えまで理解できる多言語AI語学学習プラットフォームのホーム画面基盤です。",
    nativeLangLabel: "母語（UI・説明の基準）",
    targetLangLabel: "学びたい言語",
    levelLabel: "学習レベル",
    levels: {
      beginner: "初心者",
      elementary: "初級",
      intermediate: "中級",
      advanced: "上級",
    },
    ctaTryVoice: "無料音声プレビューを試す",
    ctaExploreModules: "全10画面の実装状況を見る",
    honestyBannerTitle: "開発状況について（透明性ポリシー）",
    honestyBannerBody:
      "現在はホーム画面と拡張基盤を構築した段階です。言語切替・RTL表示・Web Speech API読み上げ・文化ノートのプレビューは実際に動作します。AIチャット・単語/文法レッスン・Supabase同期などは「開発予定」として正直に表示しています。",
    voiceCardTitle: "無料・ブラウザ標準の音声プレビュー",
    voiceCardBadge: "動作確認済（ローカル処理）",
    voiceCardSubtitle:
      "有料APIや外部送信を使わず、Web Speech API（speechSynthesis）で選択中の学習言語を読み上げます。",
    voiceSampleLabel: "サンプルあいさつ",
    voiceSpeakBtn: "音声を再生",
    voiceStopBtn: "停止",
    voiceSpeakingLabel: "再生中…",
    voiceUnsupported:
      "このブラウザでは Web Speech API（音声読み上げ）が利用できません。対応ブラウザ（Chrome / Edge / Safari等）をお試しください。",
    voiceError: "音声の再生中にエラーが発生しました。端末の音声パック設定をご確認ください。",
    voiceFallbackNote: "※ 音声データや文字は外部サーバーへ送信されません。",
    voicePrivacyTitle: "今後の録音・音声入力（Phase 2）で徹底するプライバシー原則",
    voicePrivacyItems: [
      "マイク使用前に必ずユーザーの明示的な許可を取得",
      "録音中インジケーターを画面上に明確に表示",
      "音声を不要に保存せず、保存時は目的と期間を明示",
      "外部AIサービスへ送信する場合は事前通知し、ユーザーによる削除を可能に",
    ],
    cultureTitle: "Culture & Slang プレビュー",
    cultureBadge: "文脈・非断定アプローチ",
    cultureSubtitle:
      "問題になり得る表現やタブーも学習目的で原文と背景を整理。文化をひとくくりに断定せず、地域・時代・世代の違いと安全な言い換えを示します。",
    cultureRiskLabels: {
      casual: "日常表現",
      caution: "文脈注意",
      sensitive: "文化的タブー・強い注意",
    },
    cultureRegionLabel: "地域・時代・世代",
    cultureBackgroundLabel: "背景・ニュアンス",
    cultureCautionLabel: "使用上の注意",
    cultureSafeAltLabel: "安全な言い換え",
    cultureShowDetails: "背景・注意・言い換えを開く",
    cultureHideDetails: "詳細を閉じる",
    culturePolicyNote:
      "※ 文化や表現の受け止め方は地域・時代・個人によって異なります。",
    roadmapTitle: "全10画面の設計と実装ステータス",
    roadmapSubtitle:
      "未実装の機能を完成済みのように偽りません。各カードをクリックすると設計内容とセキュリティ方針を確認できます。",
    statusLabels: {
      available: "公開中",
      preview: "一部体験可",
      planned: "開発予定",
    },
    freeReadyBadge: "無料機能で動作",
    serverAiBadge: "将来のサーバー側AI連携",
    phaseLabel: "Phase",
    privacySectionTitle: "セキュリティと無料ファースト設計",
    privacySectionSubtitle:
      "GitHub公開を前提に、秘密情報の排除・クライアント非露出・将来のSupabase/AI拡張を分離設計しています。",
    privacyPillars: [
      {
        title: "APIキーを一切埋め込まない",
        body: "AI API呼び出しはサーバー側アダプタ経由で設計し、NEXT_PUBLIC_に秘密情報を入れません。",
      },
      {
        title: "有料APIを必須にしない",
        body: "ブラウザ標準のWeb Speech APIやローカルデータで基本学習ができる構成を優先します。",
      },
      {
        title: "多言語・RTLネイティブ対応",
        body: "CSS論理プロパティを採用し、日本語・英語に加えてアラビア語（RTL）でもレイアウトが崩れません。",
      },
      {
        title: "Supabase移行しやすい構成",
        body: "将来的に認証・学習履歴・辞典データを接続できるよう、データ層と設定契約を分離済みです。",
      },
    ],
    modalClose: "閉じる",
    modalPlannedNotice:
      "この画面は現在設計済み・未実装です。次の開発ステップで順次実装し、動作確認した上でステータスを更新します。",
    modalFeaturesHeading: "予定している主な仕様",
    footerNote:
      "GlobalLingo AI — 多言語・文化理解のためのAI語学学習プラットフォーム（Phase 1 基盤UI）",
    footerGithubNote: "ローカル保存のみ · 外部送信なし · 秘密情報ゼロ",
    rtlIndicator: "RTL（右→左）表示中",
    ltrIndicator: "LTR（左→右）表示中",
  },
  en: {
    brandTagline: "Beyond words, understand culture",
    navRoadmap: "Modules",
    navVoice: "Voice Preview",
    navCulture: "Culture & Slang",
    navPrivacy: "Privacy",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    heroBadge: "Phase 1 · Working Foundation UI (Free-first · No API key required)",
    heroTitleStart: "Learn world languages with ",
    heroTitleAccent: "culture, context & slang",
    heroSubtitle:
      "The foundational home screen of GlobalLingo AI—designed to teach not just vocabulary and grammar, but regional nuance, internet slang, taboos, and respectful alternatives.",
    nativeLangLabel: "Native language",
    targetLangLabel: "Target language",
    levelLabel: "Proficiency level",
    levels: {
      beginner: "Beginner",
      elementary: "Elementary",
      intermediate: "Intermediate",
      advanced: "Advanced",
    },
    ctaTryVoice: "Try free voice preview",
    ctaExploreModules: "View 10-screen roadmap",
    honestyBannerTitle: "Development status (Transparency policy)",
    honestyBannerBody:
      "This is the Phase 1 foundation. Language switching, RTL layout, browser Web Speech TTS preview, and culture samples work right now. AI chat, vocabulary/grammar lessons, and Supabase sync are honestly marked as planned.",
    voiceCardTitle: "Free Browser-Native Voice Preview",
    voiceCardBadge: "Working (Local processing)",
    voiceCardSubtitle:
      "Speaks your selected target language using Web Speech API (speechSynthesis) with zero paid APIs or external uploads.",
    voiceSampleLabel: "Sample greeting",
    voiceSpeakBtn: "Speak phrase",
    voiceStopBtn: "Stop",
    voiceSpeakingLabel: "Speaking…",
    voiceUnsupported:
      "Web Speech synthesis is not available in this browser. Try a modern browser such as Chrome, Edge, or Safari.",
    voiceError: "Could not play speech. Please check your device voice settings.",
    voiceFallbackNote: "Audio and text remain local in your browser—nothing is uploaded.",
    voicePrivacyTitle: "Privacy commitments for Phase 2 recording & STT",
    voicePrivacyItems: [
      "Request explicit microphone permission before any recording",
      "Display a clear visual indicator whenever recording is active",
      "Avoid storing audio unnecessarily; disclose purpose & retention if saved",
      "Notify before sending to any external AI service and allow user deletion",
    ],
    cultureTitle: "Culture & Slang Preview",
    cultureBadge: "Context-first · Non-absolute",
    cultureSubtitle:
      "Even sensitive expressions and taboos are explained educationally—never generalizing an entire culture, always distinguishing region, era, and safer alternatives.",
    cultureRiskLabels: {
      casual: "Casual",
      caution: "Use with caution",
      sensitive: "Cultural taboo / Sensitive",
    },
    cultureRegionLabel: "Region, era & generation",
    cultureBackgroundLabel: "Background & nuance",
    cultureCautionLabel: "Usage caution",
    cultureSafeAltLabel: "Safe alternative",
    cultureShowDetails: "Show background, caution & alternative",
    cultureHideDetails: "Hide details",
    culturePolicyNote:
      "Perceptions vary by region, generation, history, and individual context.",
    roadmapTitle: "10-Screen Architecture & Honest Status",
    roadmapSubtitle:
      "We never mark unbuilt features as complete. Click any card to inspect its planned scope and free-tier/security design.",
    statusLabels: {
      available: "Available",
      preview: "Preview live",
      planned: "Planned",
    },
    freeReadyBadge: "Free-tier ready",
    serverAiBadge: "Server-side AI adapter",
    phaseLabel: "Phase",
    privacySectionTitle: "Security & Free-First Foundation",
    privacySectionSubtitle:
      "Built for safe public GitHub hosting with zero hardcoded secrets, strict client/server boundaries, and future Supabase modularity.",
    privacyPillars: [
      {
        title: "Zero embedded API keys",
        body: "AI providers live behind a server-side adapter contract; secrets never use NEXT_PUBLIC_.",
      },
      {
        title: "No mandatory paid APIs",
        body: "Core learning prioritizes browser-native Web Speech API and local resources.",
      },
      {
        title: "Multilingual & RTL ready",
        body: "Built with CSS logical properties so Arabic (RTL), Japanese, and Latin scripts render cleanly.",
      },
      {
        title: "Supabase-ready layering",
        body: "Clean database and env contracts allow seamless migration to auth and synced progress later.",
      },
    ],
    modalClose: "Close",
    modalPlannedNotice:
      "This screen is architected but not yet implemented. It will be built step by step and verified before changing its status.",
    modalFeaturesHeading: "Planned capabilities",
    footerNote:
      "GlobalLingo AI — Multilingual & cultural AI language platform (Phase 1 foundation)",
    footerGithubNote: "Local-only state · No external uploads · Zero secrets",
    rtlIndicator: "RTL active",
    ltrIndicator: "LTR active",
  },
  ar: {
    brandTagline: "تعلّم اللغة بعمقها الثقافي",
    navRoadmap: "الوحدات",
    navVoice: "معاينة الصوت",
    navCulture: "الثقافة والعامية",
    navPrivacy: "الخصوصية",
    themeToLight: "التبديل إلى الوضع الفاتح",
    themeToDark: "التبديل إلى الوضع الداكن",
    heroBadge: "المرحلة 1 · واجهة تأسيسية عاملة (مجانية أولاً · بلا مفاتيح API)",
    heroTitleStart: "تعلّم لغات العالم مع ",
    heroTitleAccent: "الثقافة والسياق والعامية",
    heroSubtitle:
      "الشاشة التأسيسية لمنصة GlobalLingo AI المصممة لتعليم المفردات والقواعد إضافةً إلى الفروق الإقليمية ولغة الإنترنت والمحظورات الثقافية والبدائل المهذبة.",
    nativeLangLabel: "اللغة الأم",
    targetLangLabel: "اللغة المستهدفة",
    levelLabel: "المستوى",
    levels: {
      beginner: "مبتدئ",
      elementary: "أساسي",
      intermediate: "متوسط",
      advanced: "متقدم",
    },
    ctaTryVoice: "جرّب النطق المجاني",
    ctaExploreModules: "عرض حالة الشاشات العشر",
    honestyBannerTitle: "حالة التطوير (سياسة الشفافية)",
    honestyBannerBody:
      "هذه هي المرحلة التأسيسية الأولى. يعمل الآن تبديل اللغة وتخطيط RTL ومعاينة النطق عبر المتصفح وعينات الثقافة. أما محادثة الذكاء الاصطناعي ودروس المفردات والقواعد ومزامنة Supabase فهي موضحة بصدق كميزات مخططة.",
    voiceCardTitle: "معاينة نطق مجانية مدمجة بالمتصفح",
    voiceCardBadge: "يعمل الآن (معالجة محلية)",
    voiceCardSubtitle:
      "ينطق اللغة المختارة باستخدام Web Speech API دون أي واجهات مدفوعة أو رفع للبيانات.",
    voiceSampleLabel: "عبارة ترحيبية",
    voiceSpeakBtn: "تشغيل النطق",
    voiceStopBtn: "إيقاف",
    voiceSpeakingLabel: "جارٍ التشغيل…",
    voiceUnsupported:
      "واجهة النطق غير مدعومة في هذا المتصفح. جرّب متصفحاً حديثاً مثل Chrome أو Edge أو Safari.",
    voiceError: "تعذّر تشغيل الصوت. تحقّق من إعدادات الأصوات على جهازك.",
    voiceFallbackNote: "تبقى البيانات محلية في متصفحك ولا يتم إرسال أي شيء للخارج.",
    voicePrivacyTitle: "التزامات الخصوصية لميزة التسجيل في المرحلة الثانية",
    voicePrivacyItems: [
      "طلب إذن صريح لاستخدام الميكروفون قبل أي تسجيل",
      "إظهار مؤشر مرئي واضح أثناء التسجيل",
      "عدم تخزين الصوت بلا داعٍ وتوضيح الغرض والمدة عند الحفظ",
      "الإشعار المسبق قبل أي إرسال خارجي مع إمكانية الحذف",
    ],
    cultureTitle: "معاينة الثقافة والعامية",
    cultureBadge: "سياقية · بلا تعميم",
    cultureSubtitle:
      "تُشرح التعبيرات الحساسة والمحظورات لأغراض تعليمية مع التمييز بين المنطقة والعصر والجيل واقتراح بدائل آمنة.",
    cultureRiskLabels: {
      casual: "تعبير يومي",
      caution: "استخدم بحذر",
      sensitive: "محظور ثقافي / حساسية عالية",
    },
    cultureRegionLabel: "المنطقة والعصر والجيل",
    cultureBackgroundLabel: "الخلفية والفروق",
    cultureCautionLabel: "تنبيه الاستخدام",
    cultureSafeAltLabel: "البديل الآمن",
    cultureShowDetails: "عرض الخلفية والتنبيه والبديل",
    cultureHideDetails: "إخفاء التفاصيل",
    culturePolicyNote:
      "تختلف الدلالات والقبول حسب المنطقة والجيل والتاريخ والسياق الشخصي.",
    roadmapTitle: "مخطط الشاشات العشر والحالة الفعلية",
    roadmapSubtitle:
      "لا نُظهر الميزات غير المنفذة كمكتملة. انقر على أي بطاقة للاطلاع على نطاقها وتصميم الأمان.",
    statusLabels: {
      available: "متاح",
      preview: "معاينة جزئية",
      planned: "مخطط له",
    },
    freeReadyBadge: "متاح مجاناً",
    serverAiBadge: "ذكاء عبر الخادم مستقبلاً",
    phaseLabel: "المرحلة",
    privacySectionTitle: "الأمان وتصميم المجانية أولاً",
    privacySectionSubtitle:
      "مبني ليكون جاهزاً للنشر الآمن على GitHub بلا أسرار مضمّنة وبنية قابلة للربط مع Supabase لاحقاً.",
    privacyPillars: [
      {
        title: "لا مفاتيح API مضمّنة",
        body: "تُدار أي واجهات ذكاء اصطناعي عبر الخادم فقط دون تعريضها للمتصفح.",
      },
      {
        title: "بلا اشتراكات إلزامية",
        body: "أولوية لميزات المتصفح المجانية مثل Web Speech API والتعلم المحلي.",
      },
      {
        title: "دعم أصلي للتعدد اللغوي وRTL",
        body: "استخدام خصائص CSS المنطقية يضمن سلامة التخطيط للعربية واليابانية والإنجليزية.",
      },
      {
        title: "جاهزية للانتقال إلى Supabase",
        body: "فصل واضح لعقود البيانات والإعدادات لتسهيل إضافة الحسابات والمزامنة لاحقاً.",
      },
    ],
    modalClose: "إغلاق",
    modalPlannedNotice:
      "هذه الشاشة مصممة معمارياً ولم تُنفّذ بعد. سيتم بناؤها والتحقق منها تدريجياً.",
    modalFeaturesHeading: "الميزات المخطط لها",
    footerNote:
      "GlobalLingo AI — منصة تعلم اللغات والثقافات (المرحلة التأسيسية الأولى)",
    footerGithubNote: "حالة محلية فقط · بلا رفع خارجي · بلا أسرار",
    rtlIndicator: "اتجاه RTL نشط",
    ltrIndicator: "اتجاه LTR نشط",
  },
};
