"use client";

export interface SpeakOptions {
  text: string;
  lang: string;
  voiceURI?: string;
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: "unsupported" | "error") => void;
}

const NOVELTY_VOICE_PATTERN =
  /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|eddy|flo|fred|good news|grandma|grandpa|hysterical|jester|junior|kathy|organ|pipe organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox)\b/i;

const PREFERRED_VOICE_PATTERNS: Array<{ pattern: RegExp; bonus: number }> = [
  { pattern: /\b(natural|neural|online)\b/i, bonus: 50 },
  { pattern: /\b(premium|enhanced)\b/i, bonus: 45 },
  { pattern: /\bgoogle\b/i, bonus: 40 },
  { pattern: /\bsiri\b/i, bonus: 38 },
  { pattern: /\b(microsoft|azure)\b/i, bonus: 30 },
  { pattern: /\b(samantha|ava|allison|alex|karen|daniel|moira|tessa|kyoko|o-ren|otoya|hattori|yuna|ting-ting|mei-jia|maged|tarik|laila|amira|amelie|thomas|monica|paulina|anna)\b/i, bonus: 20 },
];

export function scoreVoiceQuality(voice: SpeechSynthesisVoice, targetLang: string): number {
  const targetLower = targetLang.toLowerCase();
  const targetPrefix = targetLower.split("-")[0];
  const voiceLang = voice.lang.toLowerCase();

  if (voiceLang !== targetLower && !voiceLang.startsWith(`${targetPrefix}-`) && voiceLang !== targetPrefix) {
    return -1000;
  }

  let score = voiceLang === targetLower ? 100 : 60;

  if (NOVELTY_VOICE_PATTERN.test(voice.name)) {
    score -= 200;
  }
  for (const { pattern, bonus } of PREFERRED_VOICE_PATTERNS) {
    if (pattern.test(voice.name)) {
      score += bonus;
    }
  }
  if (/\bcompact\b/i.test(voice.name)) {
    score -= 25;
  }
  if (voice.default) {
    score += 5;
  }
  return score;
}

export function getRankedVoicesForLang(targetLang: string): SpeechSynthesisVoice[] {
  if (!isSpeechSynthesisSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  return voices
    .map((voice) => ({ voice, score: scoreVoiceQuality(voice, targetLang) }))
    .filter((entry) => entry.score > -500 && !NOVELTY_VOICE_PATTERN.test(entry.voice.name))
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.voice);
}

export function subscribeVoicesChanged(callback: () => void): () => void {
  if (!isSpeechSynthesisSupported()) return () => {};
  const synth = window.speechSynthesis;
  synth.addEventListener("voiceschanged", callback);
  return () => synth.removeEventListener("voiceschanged", callback);
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance !== "undefined"
  );
}

export function stopSpeaking(): void {
  if (!isSpeechSynthesisSupported()) return;
  window.speechSynthesis.cancel();
}

export function speakText(options: SpeakOptions): boolean {
  if (!isSpeechSynthesisSupported()) {
    options.onError?.("unsupported");
    return false;
  }

  const trimmed = options.text.trim();
  if (!trimmed) {
    options.onError?.("error");
    return false;
  }

  try {
    window.speechSynthesis.cancel();

    const utterance = new window.SpeechSynthesisUtterance(trimmed);
    utterance.lang = options.lang;
    utterance.rate = options.rate ?? 1.0;
    utterance.pitch = options.pitch ?? 1;

    const ranked = getRankedVoicesForLang(options.lang);
    const chosenVoice = options.voiceURI
      ? ranked.find((v) => v.voiceURI === options.voiceURI) ?? ranked[0]
      : ranked[0];

    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    }

    utterance.onstart = () => options.onStart?.();
    utterance.onend = () => options.onEnd?.();
    utterance.onerror = () => options.onError?.("error");

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options.onError?.("error");
    return false;
  }
}

/**
 * Planned Phase 2 contract:
 * Speech recognition / recording MUST always:
 * 1) Obtain explicit user consent before requesting getUserMedia / SpeechRecognition.
 * 2) Show an unambiguous active recording indicator.
 * 3) Keep audio local by default and allow immediate user deletion.
 * 4) Disclose before any external transcription/AI upload.
 */
export function isSpeechRecognitionAvailable(): boolean {
  if (typeof window === "undefined") return false;
  const win = window as unknown as Record<string, unknown>;
  return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
}
