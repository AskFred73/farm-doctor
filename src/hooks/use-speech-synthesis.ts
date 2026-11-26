"use client";

import * as React from "react";

export interface UseSpeechSynthesisReturn {
  isSpeaking: boolean;
  isPaused: boolean;
  voices: SpeechSynthesisVoice[];
  isAvailable: boolean;
  error: string | null;
  speak: (text: string, lang?: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

const SpeechSynthesis =
  typeof window !== "undefined" ? window.speechSynthesis : undefined;

const findVoice = (
  voices: SpeechSynthesisVoice[],
  lang?: string,
): SpeechSynthesisVoice | undefined => {
  if (!lang) return undefined;
  return voices.find(
    (v) => v.lang === lang || v.lang.startsWith(lang.split("-")[0]),
  );
};

export function useSpeechSynthesis(): UseSpeechSynthesisReturn {
  const [voices, setVoices] = React.useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = React.useState(false);
  const [isPaused, setIsPaused] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const isAvailable = !!SpeechSynthesis;
  const utteranceRef = React.useRef<SpeechSynthesisUtterance | null>(null);

  // Load voices
  React.useEffect(() => {
    if (!SpeechSynthesis) return;

    const loadVoices = () => {
      setVoices(SpeechSynthesis.getVoices());
    };

    loadVoices();
    SpeechSynthesis.addEventListener("voiceschanged", loadVoices as EventListener);

    return () => {
      SpeechSynthesis.removeEventListener("voiceschanged", loadVoices as EventListener);
    };
  }, []);

  // Track speaking state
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

  const speak = React.useCallback(
    (text: string, lang?: string) => {
      if (!SpeechSynthesis) {
        setError("Speech synthesis is not supported in this browser.");
        return;
      }

      // Stop any existing speech
      SpeechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      const voice = findVoice(voices, lang);
      if (voice) {
        utterance.voice = voice;
      }
      utterance.lang = lang || "";

      utteranceRef.current = utterance;
      SpeechSynthesis.speak(utterance);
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
    isAvailable,
    error,
    speak,
    pause,
    resume,
    stop,
  };
}
