"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { getLanguageByCode } from "@/config/languages";
import { getMiniLesson } from "@/config/mini-lessons";
import { useAppPreferences } from "@/components/providers/AppPreferencesProvider";
import { Badge } from "@/components/ui/Badge";
import { CheckCircleIcon, StopIcon, VolumeIcon } from "@/components/ui/Icons";
import { speakText, stopSpeaking } from "@/lib/speech/web-speech";

const PROGRESS_KEY = "globallingo.lesson-count.v1";
const PROGRESS_EVENT = "globallingo:lesson-count-change";

function readCompletedCount(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    const parsed = Number.parseInt(raw ?? "0", 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function incrementCompletedCount(): void {
  try {
    const next = readCompletedCount() + 1;
    window.localStorage.setItem(PROGRESS_KEY, String(next));
    window.dispatchEvent(new Event(PROGRESS_EVENT));
  } catch {
    // Ignore storage quota/privacy restrictions gracefully.
  }
}

function subscribeCount(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === PROGRESS_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(PROGRESS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(PROGRESS_EVENT, callback);
  };
}

const COPY = {
  ja: {
    badge: "今日のミニレッスン（無料・API不要）",
    completedPrefix: "累計完了",
    completedUnit: "回",
    title: "3分で覚える・使えるフレーズ＋3択クイズ",
    subtitle: "まずは音声を聞きながら3つの基本表現を覚え、最後に3択クイズで確認できます。",
    modeLearn: "① フレーズ学習",
    modeQuiz: "② 3択クイズ",
    modeResult: "③ 結果",
    listenBtn: "音声を聞く",
    stopBtn: "停止",
    prevBtn: "前へ",
    nextBtn: "次へ",
    startQuizBtn: "3択クイズに挑戦する",
    quizPrompt: "この表現の意味はどれでしょう？",
    correctMsg: "正解！",
    wrongMsg: "おしい！正解は：",
    nextQuestionBtn: "次の問題",
    seeResultBtn: "結果を見る",
    resultPerfect: "パーフェクト！よく覚えています",
    resultGood: "おつかれさま！もう一度聞くと定着します",
    retryBtn: "もう一度レッスンする",
    backToLearnBtn: "フレーズを見直す",
  },
  en: {
    badge: "Today's Mini Lesson (Free · No API key)",
    completedPrefix: "Completed",
    completedUnit: "",
    title: "3 Practical Phrases + Quick Quiz",
    subtitle: "Listen to three essential phrases, then check your memory with a 3-choice quiz.",
    modeLearn: "1. Learn",
    modeQuiz: "2. Quiz",
    modeResult: "3. Result",
    listenBtn: "Listen",
    stopBtn: "Stop",
    prevBtn: "Back",
    nextBtn: "Next",
    startQuizBtn: "Start 3-choice quiz",
    quizPrompt: "What does this phrase mean?",
    correctMsg: "Correct!",
    wrongMsg: "Not quite! Correct answer:",
    nextQuestionBtn: "Next question",
    seeResultBtn: "See score",
    resultPerfect: "Perfect score! Great job",
    resultGood: "Nice work! Replay the audio to lock it in",
    retryBtn: "Practice again",
    backToLearnBtn: "Review phrases",
  },
  ar: {
    badge: "درس اليوم المصغّر (مجاني · بلا مفتاح API)",
    completedPrefix: "المكتمل",
    completedUnit: "",
    title: "3 عبارات عملية + اختبار سريع",
    subtitle: "استمع إلى ثلاث عبارات أساسية ثم اختبر تذكّرك عبر اختبار من 3 خيارات.",
    modeLearn: "1. تعلّم",
    modeQuiz: "2. اختبار",
    modeResult: "3. النتيجة",
    listenBtn: "استماع",
    stopBtn: "إيقاف",
    prevBtn: "السابق",
    nextBtn: "التالي",
    startQuizBtn: "ابدأ الاختبار السريع",
    quizPrompt: "ما معنى هذه العبارة؟",
    correctMsg: "إجابة صحيحة!",
    wrongMsg: "ليست هذه. الإجابة الصحيحة:",
    nextQuestionBtn: "السؤال التالي",
    seeResultBtn: "عرض النتيجة",
    resultPerfect: "نتيجة كاملة! عمل رائع",
    resultGood: "أحسنت! أعد الاستماع لترسيخها",
    retryBtn: "إعادة الدرس",
    backToLearnBtn: "مراجعة العبارات",
  },
} as const;

export function MiniLessonCard() {
  const { targetLanguage, uiLocale } = useAppPreferences();
  const t = COPY[uiLocale];
  const language = getLanguageByCode(targetLanguage);
  const phrases = getMiniLesson(targetLanguage);
  const completedCount = useSyncExternalStore(subscribeCount, readCompletedCount, () => 0);

  const [state, setState] = useState<{
    lang: string;
    phase: "learn" | "quiz" | "result";
    step: number;
    selectedId: string | null;
    score: number;
  }>({
    lang: targetLanguage,
    phase: "learn",
    step: 0,
    selectedId: null,
    score: 0,
  });

  const [speakingId, setSpeakingId] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, [targetLanguage]);

  const current =
    state.lang === targetLanguage
      ? state
      : { lang: targetLanguage, phase: "learn" as const, step: 0, selectedId: null, score: 0 };

  const currentPhrase = phrases[current.step] ?? phrases[0];

  // Deterministic option order per question so UI never flickers across renders.
  const quizChoices = useMemo(() => {
    const offset = current.step % phrases.length;
    return [...phrases.slice(offset), ...phrases.slice(0, offset)];
  }, [phrases, current.step]);

  const speakPhrase = (id: string, text: string) => {
    stopSpeaking();
    setSpeakingId(id);
    speakText({
      text,
      lang: language.speechTag,
      rate: 1.0,
      onStart: () => setSpeakingId(id),
      onEnd: () => setSpeakingId(null),
      onError: () => setSpeakingId(null),
    });
  };

  const handleStop = () => {
    stopSpeaking();
    setSpeakingId(null);
  };

  const handleSelectAnswer = (choiceId: string) => {
    if (current.selectedId !== null) return;
    const isCorrect = choiceId === currentPhrase.id;
    setState({
      ...current,
      lang: targetLanguage,
      selectedId: choiceId,
      score: isCorrect ? current.score + 1 : current.score,
    });
  };

  const handleNextQuiz = () => {
    stopSpeaking();
    setSpeakingId(null);
    if (current.step + 1 >= phrases.length) {
      incrementCompletedCount();
      setState({
        ...current,
        lang: targetLanguage,
        phase: "result",
        selectedId: null,
      });
      return;
    }
    setState({
      ...current,
      lang: targetLanguage,
      step: current.step + 1,
      selectedId: null,
    });
  };

  const resetLesson = (phase: "learn" | "quiz") => {
    stopSpeaking();
    setSpeakingId(null);
    setState({
      lang: targetLanguage,
      phase,
      step: 0,
      selectedId: null,
      score: 0,
    });
  };

  const progressPercent =
    current.phase === "result"
      ? 100
      : Math.round(((current.step + 1) / phrases.length) * 100);

  return (
    <section
      id="mini-lesson"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
    >
      <div className="card-base rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">{t.badge}</Badge>
            <Badge variant="neutral">{language.name[uiLocale]}</Badge>
          </div>
          {completedCount > 0 ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--status-success-fg)]">
              <CheckCircleIcon className="h-4 w-4" />
              {t.completedPrefix}: {completedCount}
              {t.completedUnit}
            </span>
          ) : null}
        </div>

        <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          {t.title}
        </h2>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{t.subtitle}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold">
          {(["learn", "quiz", "result"] as const).map((tab) => {
            const label =
              tab === "learn" ? t.modeLearn : tab === "quiz" ? t.modeQuiz : t.modeResult;
            const active = current.phase === tab;
            return (
              <span
                key={tab}
                className={`rounded-full border px-3 py-1 ${
                  active
                    ? "border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas-alt)] text-[var(--text-tertiary)]"
                }`}
              >
                {label}
              </span>
            );
          })}
          <span className="ms-auto font-mono text-[11px] text-[var(--text-tertiary)]">
            {current.phase === "result" ? phrases.length : current.step + 1} / {phrases.length}
          </span>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-canvas-alt)]">
          <div
            className="brand-gradient-bg h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {current.phase === "learn" ? (
          <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5 sm:p-6">
            <p
              dir={language.direction}
              lang={language.code}
              className="text-2xl font-bold leading-relaxed text-[var(--text-primary)] sm:text-3xl"
            >
              {currentPhrase.phrase}
            </p>
            <p className="mt-2 font-mono text-xs text-[var(--brand-accent)]">
              {currentPhrase.pronunciation}
            </p>
            <p className="mt-3 text-base font-semibold text-[var(--text-primary)]">
              {currentPhrase.meaning[uiLocale]}
            </p>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
              {currentPhrase.tip[uiLocale]}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              {speakingId === currentPhrase.id ? (
                <button
                  type="button"
                  onClick={handleStop}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--status-danger-fg)]/40 bg-[var(--status-danger-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--status-danger-fg)]"
                >
                  <StopIcon className="h-4 w-4" />
                  {t.stopBtn}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => speakPhrase(currentPhrase.id, currentPhrase.phrase)}
                  className="brand-gradient-bg inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                >
                  <VolumeIcon className="h-4 w-4" />
                  {t.listenBtn}
                </button>
              )}

              <div className="flex items-center gap-2">
                {current.step > 0 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setState({
                        ...current,
                        lang: targetLanguage,
                        step: current.step - 1,
                      })
                    }
                    className="cursor-pointer rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  >
                    {t.prevBtn}
                  </button>
                ) : null}

                {current.step + 1 < phrases.length ? (
                  <button
                    type="button"
                    onClick={() =>
                      setState({
                        ...current,
                        lang: targetLanguage,
                        step: current.step + 1,
                      })
                    }
                    className="cursor-pointer rounded-xl border border-[var(--border-strong)] bg-[var(--brand-primary-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--brand-primary)] hover:opacity-90"
                  >
                    {t.nextBtn}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => resetLesson("quiz")}
                    className="brand-gradient-bg cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                  >
                    {t.startQuizBtn}
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : null}

        {current.phase === "quiz" ? (
          <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-semibold text-[var(--brand-accent)]">
                {t.quizPrompt}
              </p>
              <button
                type="button"
                onClick={() => speakPhrase(currentPhrase.id, currentPhrase.phrase)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <VolumeIcon className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                {t.listenBtn}
              </button>
            </div>

            <p
              dir={language.direction}
              lang={language.code}
              className="mt-3 text-2xl font-bold text-[var(--text-primary)]"
            >
              {currentPhrase.phrase}
            </p>

            <div className="mt-5 grid gap-2.5">
              {quizChoices.map((choice) => {
                const answered = current.selectedId !== null;
                const isSelected = current.selectedId === choice.id;
                const isCorrect = choice.id === currentPhrase.id;

                let style =
                  "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]";
                if (answered && isCorrect) {
                  style =
                    "border-[var(--status-success-fg)]/50 bg-[var(--status-success-bg)] text-[var(--status-success-fg)]";
                } else if (answered && isSelected && !isCorrect) {
                  style =
                    "border-[var(--status-danger-fg)]/50 bg-[var(--status-danger-bg)] text-[var(--status-danger-fg)]";
                }

                return (
                  <button
                    key={choice.id}
                    type="button"
                    disabled={answered}
                    onClick={() => handleSelectAnswer(choice.id)}
                    className={`cursor-pointer rounded-xl border px-4 py-3 text-start text-sm font-medium transition-colors disabled:cursor-default ${style}`}
                  >
                    {choice.meaning[uiLocale]}
                  </button>
                );
              })}
            </div>

            {current.selectedId !== null ? (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {current.selectedId === currentPhrase.id
                    ? t.correctMsg
                    : `${t.wrongMsg} ${currentPhrase.meaning[uiLocale]}`}
                </p>
                <button
                  type="button"
                  onClick={handleNextQuiz}
                  className="brand-gradient-bg cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
                >
                  {current.step + 1 >= phrases.length ? t.seeResultBtn : t.nextQuestionBtn}
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {current.phase === "result" ? (
          <div className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas-alt)] p-6 text-center">
            <p className="font-mono text-4xl font-extrabold brand-gradient-text">
              {current.score} / {phrases.length}
            </p>
            <p className="mt-2 text-base font-bold text-[var(--text-primary)]">
              {current.score === phrases.length ? t.resultPerfect : t.resultGood}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => resetLesson("quiz")}
                className="brand-gradient-bg cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95"
              >
                {t.retryBtn}
              </button>
              <button
                type="button"
                onClick={() => resetLesson("learn")}
                className="cursor-pointer rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                {t.backToLearnBtn}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
