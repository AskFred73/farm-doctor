"use client";

import * as React from "react";

export interface UseSpeechSynthesisReturn {
  isSpeaking: boolean;
  isPaused: boolean;
  voices: SpeechSynthesisVoice[];
  voicesLoaded: boolean;
  isAvailable: boolean;
  error: string | null;
  voiceForLanguage: (lang: string) => SpeechSynthesisVoice | undefined;
  speak: (text: string, lang?: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

const SpeechSynthesis =
  typeof window !== "undefined" ? window.speechSynthesis : undefined;

// Prefer an exact language match (e.g. hi-IN), then fall back to a
// base-language match (e.g. any voice whose lang starts with "hi").
// Never return a voice whose base language differs from the requested one.
const findVoice = (
  voices: SpeechSynthesisVoice[],
  lang?: string,
): SpeechSynthesisVoice | undefined => {
  if (!lang) return undefined;
  const baseLang = lang.split("-")[0];

  // 1. Exact match first (e.g. "hi-IN" === "hi-IN")
  const exact = voices.find((v) => v.lang === lang);
  if (exact) return exact;

  // 2. Base-language match (e.g. voice.lang starts with "hi")
  return voices.find((v) => v.lang.startsWith(baseLang));
};

export function useSpeechSynthesis(): UseSpeechSynthesisReturn {
  const [voices, setVoices] = React.useState<SpeechSynthesisVoice[]>([]);
  const [voicesLoaded, setVoicesLoaded] = React.useState(false);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [isPaused, setIsPaused] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const isAvailable = !!SpeechSynthesis;
  const utteranceRef = React.useRef<SpeechSynthesisUtterance | null>(null);

  // Load voices asynchronously, handling the voiceschanged event.
  React.useEffect(() => {
    if (!SpeechSynthesis) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVoicesLoaded(true);
      return;
    }

    const loadVoices = () => {
      setVoices(SpeechSynthesis.getVoices());
      setVoicesLoaded(true);
    };

    loadVoices();
    SpeechSynthesis.addEventListener("voiceschanged", loadVoices as EventListener);

    return () => {
      SpeechSynthesis.removeEventListener(
        "voiceschanged",
        loadVoices as EventListener,
      );
    };
  }, []);

  // Track speaking state via utterance-level events.
  React.useEffect(() => {
    if (!SpeechSynthesis) return;

    const onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
      setError(null);
    };

    const onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    const onpause = () => {
      setIsPaused(true);
    };

    const onresume = () => {
      setIsPaused(false);
    };

    const onerror = () => {
      setError("Speech synthesis error.");
      setIsSpeaking(false);
      setIsPaused(false);
    };

    SpeechSynthesis.addEventListener("start", onstart as EventListener);
    SpeechSynthesis.addEventListener("end", onend as EventListener);
    SpeechSynthesis.addEventListener("pause", onpause as EventListener);
    SpeechSynthesis.addEventListener("resume", onresume as EventListener);
    SpeechSynthesis.addEventListener("error", onerror as EventListener);

    return () => {
      SpeechSynthesis.removeEventListener("start", onstart as EventListener);
      SpeechSynthesis.removeEventListener("end", onend as EventListener);
      SpeechSynthesis.removeEventListener("pause", onpause as EventListener);
      SpeechSynthesis.removeEventListener("resume", onresume as EventListener);
      SpeechSynthesis.removeEventListener("error", onerror as EventListener);
    };
  }, []);

  // Look up a voice for a given language code (exact match preferred).
  const voiceForLanguage = React.useCallback(
    (lang?: string): SpeechSynthesisVoice | undefined => {
      if (!lang) return undefined;
      return findVoice(voices, lang);
    },
    [voices],
  );

  const speak = React.useCallback(
    (text: string, lang?: string) => {
      if (!SpeechSynthesis) {
        setError("Speech synthesis is not supported in this browser.");
        return;
      }

      // Stop any existing speech before starting a new response.
      SpeechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      const voice = findVoice(voices, lang);

      // Never silently use a voice whose language does not match.
      if (!voice) {
        setError(
          `No ${lang} voice is available on this device. The response is shown as text only.`,
        );
        utteranceRef.current = utterance;
        return;
      }

      utterance.voice = voice;
      utterance.lang = lang || "";

      utteranceRef.current = utterance;
      SpeechSynthesis.speak(utterance);
      setError(null);
    },
    [voices],
  );

  const pause = React.useCallback(() => {
    if (SpeechSynthesis && SpeechSynthesis.speaking) {
      SpeechSynthesis.pause();
    }
  }, []);

  const resume = React.useCallback(() => {
    if (SpeechSynthesis && SpeechSynthesis.paused) {
      SpeechSynthesis.resume();
    }
  }, []);

  const stop = React.useCallback(() => {
    if (SpeechSynthesis) {
      SpeechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);

  return {
    isSpeaking,
    isPaused,
    voices,
    voicesLoaded,
    isAvailable,
    error,
    voiceForLanguage,
    speak,
    pause,
    resume,
    stop,
  };
}
