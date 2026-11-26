"use client";

import * as React from "react";
import {
  SpeechRecognition,
  SpeechRecognitionEvent,
  SpeechRecognitionErrorEvent,
} from "@/types/speech";

export type RecognitionStatus =
  | "idle"
  | "requesting-permission"
  | "listening"
  | "processing"
  | "recognised"
  | "error"
  | "unavailable";

export interface UseSpeechRecognitionReturn {
  status: RecognitionStatus;
  transcript: string;
  interimTranscript: string;
  isListening: boolean;
  isAvailable: boolean;
  error: string | null;
  start: () => void;
  stop: () => void;
  reset: () => void;
}

const SpeechRecognitionCtor =
  typeof window !== "undefined"
    ? (window.SpeechRecognition || window.webkitSpeechRecognition)
    : undefined;

export function useSpeechRecognition(
  lang: string,
): UseSpeechRecognitionReturn {
  const [status, setStatus] = React.useState<RecognitionStatus>("idle");
  const [transcript, setTranscript] = React.useState("");
  const [interimTranscript, setInterimTranscript] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [isAvailable, setIsAvailable] = React.useState(false);

  // Use a ref for status so callbacks always read the latest value
  // without needing to recreate them on every status change.
  const statusRef = React.useRef<RecognitionStatus>(status);

  // Keep the ref in sync after each render (no re-render triggered).
  React.useEffect(() => {
    statusRef.current = status;
  });

  const recognitionRef = React.useRef<SpeechRecognition | null>(null);

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsAvailable(
      typeof window !== "undefined" &&
        !!(window.SpeechRecognition || window.webkitSpeechRecognition),
    );
  }, []);

  const stopRecognition = React.useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore errors on stop
      }
      recognitionRef.current = null;
    }
  }, []);

  const startRecognition = React.useCallback(() => {
    if (!SpeechRecognitionCtor) {
      setStatus("unavailable");
      setError("Speech recognition is not supported in this browser.");
      return;
    }

    setError(null);
    setStatus("requesting-permission");

    try {
      const recognition = new SpeechRecognitionCtor();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = lang;

      recognition.onstart = () => {
        setStatus("listening");
        setInterimTranscript("");
      };

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let finalTranscript = "";
        let interim = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcriptPart = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcriptPart;
          } else {
            interim += transcriptPart;
          }
        }

        if (finalTranscript) {
          setTranscript((prev) => (prev ? prev + " " : "") + finalTranscript);
          setStatus("processing");
        }

        if (interim) {
          setInterimTranscript(interim);
        }
      };

      recognition.onend = () => {
        // Use the ref to read the latest status, avoiding stale closures
        const currentStatus = statusRef.current;
        if (currentStatus === "listening" || currentStatus === "processing") {
          setStatus("idle");
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        let errorMessage = "Speech recognition failed.";
        switch (event.error) {
          case "not-allowed":
          case "permission-denied":
            errorMessage =
              "Microphone permission was denied. Please allow microphone access.";
            break;
          case "no-speech":
            errorMessage = "No speech was detected. Please try again.";
            break;
          case "aborted":
            errorMessage = "Recognition was aborted.";
            break;
          case "audio-capture":
            errorMessage = "Microphone is not available.";
            break;
          case "network":
            errorMessage = "Network error during speech recognition.";
            break;
          case "service-not-allowed":
            errorMessage =
              "Speech recognition service is not available for this language.";
            break;
          case "not-supported":
          case "language-not-supported":
            errorMessage =
              "Speech recognition is not supported for the selected language.";
            break;
          default:
            errorMessage = "Speech recognition error. Please try again.";
        }
        setError(errorMessage);
        setStatus("error");
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setError("Unable to start speech recognition.");
      setStatus("error");
    }
  }, [lang]);

  // When the language changes, stop any active recognition session and
  // restart with the new language so recognition uses the correct lang.
  React.useEffect(() => {
    if (!SpeechRecognitionCtor) return;

    // Stop any active recognition before switching languages
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore errors on stop
      }
      recognitionRef.current = null;
    }

    // Only auto-restart if we were actively listening or processing
    if (statusRef.current === "listening" || statusRef.current === "processing") {
      setStatus("requesting-permission");
      startRecognition();
    } else {
      setStatus("idle");
    }
  }, [lang, startRecognition]);

  // Cleanup on unmount
  React.useEffect(() => {
    return () => {
      stopRecognition();
    };
  }, [stopRecognition]);

  const stop = React.useCallback(() => {
    stopRecognition();
    setStatus("idle");
    setInterimTranscript("");
  }, [stopRecognition]);

  const reset = React.useCallback(() => {
    stopRecognition();
    setTranscript("");
    setInterimTranscript("");
    setError(null);
    setStatus("idle");
  }, [stopRecognition]);

  return {
    status,
    transcript,
    interimTranscript,
    isListening: status === "listening",
    isAvailable,
    error,
    start: startRecognition,
    stop,
    reset,
  };
}
