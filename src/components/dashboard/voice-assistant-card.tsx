"use client";

import * as React from "react";
import { Mic2, Mic, X, Play, Pause, RefreshCw, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_LANGUAGE,
  getLanguageById,
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  type Language,
} from "@/types";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import { useSpeechSynthesis } from "@/hooks/use-speech-synthesis";

const TEST_RESPONSES: Record<string, string> = {
  en: "I heard your question. Your AI farming assistant will answer in Milestone 3.",
  hi: "मैंने आपका सवाल सुन लिया है। आपका AI कृषि सहायक Milestone 3 में जवाब देगा।",
  or: "ମୁଁ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଶୁଣିଛି। ଆପଣଙ୍କ AI କୃଷି ସହାୟକ Milestone 3 ରେ ଉତ୍ତର ଦେବ।",
};

const STATUS_LABELS: Record<string, { label: string; hint: string }> = {
  idle: {
    label: "Ready to listen",
    hint: "Tap the microphone to speak your farming question",
  },
  "requesting-permission": {
    label: "Requesting microphone permission",
    hint: "Please allow microphone access when prompted",
  },
  listening: {
    label: "Listening",
    hint: "Speak now — your question is being captured",
  },
  processing: {
    label: "Processing speech",
    hint: "Your words are being recognised",
  },
  recognised: {
    label: "Speech recognised",
    hint: "Your question has been captured",
  },
  error: {
    label: "Recognition failed",
    hint: "Please try again",
  },
  unavailable: {
    label: "Speech recognition unavailable",
    hint: "Your browser does not support speech recognition",
  },
};

function getDefaultVoiceLanguage(): Language {
  return getLanguageById(DEFAULT_LANGUAGE);
}

function readPersistedVoiceLanguage(): Language {
  if (typeof window === "undefined") {
    return getDefaultVoiceLanguage();
  }
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.some((l) => l.id === saved)) {
      return getLanguageById(saved as Language["id"]);
    }
  } catch {
    // localStorage unavailable
  }
  return getDefaultVoiceLanguage();
}

interface VoiceAssistantCardProps {
  className?: string;
}

export function VoiceAssistantCard({ className }: VoiceAssistantCardProps) {
  const [language, setLanguage] = React.useState<Language>(
    getDefaultVoiceLanguage,
  );

  // Read persisted language on mount and whenever the language selector
  // in the header updates localStorage (storage event fires across tabs).
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLanguage(readPersistedVoiceLanguage());

    const handleStorage = (event: StorageEvent) => {
      if (event.key === LANGUAGE_STORAGE_KEY) {
        setLanguage(readPersistedVoiceLanguage());
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const {
    status,
    transcript,
    interimTranscript,
    isListening,
    isAvailable,
    error: recognitionError,
    start: startRecognition,
    stop: stopRecognition,
    reset: resetRecognition,
  } = useSpeechRecognition(language.speechCode);

  const {
    isSpeaking,
    isPaused,
    isAvailable: synthesisAvailable,
    voicesLoaded,
    error: synthesisError,
    speak,
    resume,
    stop: stopSynthesis,
    voiceForLanguage,
  } = useSpeechSynthesis();

  const hasMatchingVoice = voiceForLanguage(language.speechCode);

  const [responseText, setResponseText] = React.useState<string | null>(null);
  const [responseSpoken, setResponseSpoken] = React.useState(false);

  const languageLabel = SUPPORTED_LANGUAGES.find(
    (l) => l.id === language.id,
  )?.nativeLabel;
  const languageShortCode = language.speechCode.split("-")[0];
  const statusInfo = STATUS_LABELS[status];
  const hasTranscript = transcript.trim().length > 0 || interimTranscript.trim().length > 0;

  // When recognition finishes with a transcript, generate test response
  React.useEffect(() => {
    if (status === "processing" && transcript.trim().length > 0 && !responseText) {
      const testResponse = TEST_RESPONSES[languageShortCode] ?? TEST_RESPONSES.en;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResponseText(testResponse);
      setResponseSpoken(false);
    }
  }, [status, transcript, languageShortCode, responseText]);

  // Speak the test response when it appears (only when a matching voice exists).
  React.useEffect(() => {
    if (
      responseText &&
      !responseSpoken &&
      synthesisAvailable &&
      voicesLoaded &&
      hasMatchingVoice
    ) {
      const testResponse = TEST_RESPONSES[languageShortCode] ?? TEST_RESPONSES.en;
      speak(testResponse, language.speechCode);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResponseSpoken(true);
    }
  }, [
    responseText,
    responseSpoken,
    synthesisAvailable,
    voicesLoaded,
    hasMatchingVoice,
    speak,
    language.speechCode,
    languageShortCode,
  ]);

  // Reset transcript and response when language changes
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setResponseText(null);
    setResponseSpoken(false);
  }, [language.id]);

  const handleStartListening = () => {
    if (!isAvailable) return;
    resetRecognition();
    setResponseText(null);
    setResponseSpoken(false);
    startRecognition();
  };

  const handleTryAgain = () => {
    resetRecognition();
    setResponseText(null);
    setResponseSpoken(false);
    startRecognition();
  };

  const handleClear = () => {
    stopRecognition();
    resetRecognition();
    setResponseText(null);
    setResponseSpoken(false);
  };

  const handlePlayResponse = () => {
    if (responseText) {
      speak(responseText, language.speechCode);
    }
  };

  const handleStopAudio = () => {
    stopSynthesis();
  };

  const getStatusColor = () => {
    switch (status) {
      case "listening":
        return "text-primary bg-primary/10 border-primary/20";
      case "processing":
        return "text-primary bg-primary/10 border-primary/20";
      case "recognised":
        return "text-green-600 bg-green-50 border-green-100";
      case "error":
        return "text-red-600 bg-red-50 border-red-100";
      case "unavailable":
        return "text-amber-600 bg-amber-50 border-amber-100";
      default:
        return "text-muted-foreground bg-muted border-muted";
    }
  };

  const statusColorClass = getStatusColor();

  return (
    <section className={cn("px-4 py-16", className)}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Voice Assistant
          </h2>
          <p className="mt-4 text-muted-foreground">
            Speak your farming question and receive guidance in your language.
          </p>
        </div>

        <div className="rounded-2xl border border-background bg-background p-8 md:p-12 shadow-sm">
          <div className="flex flex-col items-center justify-center text-center gap-6">

            {/* Language selector */}
            <div className="flex items-center justify-center gap-3 text-sm">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <span className="text-[10px] font-semibold">
                  {language.nativeLabel[0]?.toUpperCase() ?? "O"}
                </span>
              </span>
              <span className="font-medium text-foreground">
                {languageLabel ?? language.nativeLabel}
              </span>
              <span className="text-[10px] text-muted-foreground">
                ({language.speechCode})
              </span>
            </div>

            {/* Status indicator */}
            <div
              className={cn(
                "flex items-center justify-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium",
                statusColorClass,
              )}
            >
              {status === "listening" && (
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              )}
              <span>{statusInfo.label}</span>
            </div>

            <p className="text-sm text-muted-foreground">
              {statusInfo.hint}
            </p>

            {/* Microphone button */}
            <button
              onClick={handleStartListening}
              disabled={!isAvailable || isListening || status === "requesting-permission"}
              aria-label={isListening ? "Stop listening" : "Tap to speak"}
              className={cn(
                "flex h-24 w-24 items-center justify-center rounded-full transition-all duration-300 shadow-lg",
                isListening || status === "requesting-permission"
                  ? "bg-red-500 text-white ring-4 ring-red-200"
                  : "bg-primary text-primary-foreground ring-2 ring-primary/30 hover:bg-primary-hover hover:scale-105",
                !isAvailable && "opacity-50 cursor-not-allowed",
              )}
            >
              {isListening || status === "requesting-permission" ? (
                <Mic className="h-10 w-10 animate-pulse" aria-hidden="true" />
              ) : (
                <Mic2 className="h-10 w-10" aria-hidden="true" />
              )}
            </button>

            {/* Recognised text */}
            {hasTranscript && (
              <div className="w-full max-w-md">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Recognised question
                  </span>
                  <button
                    onClick={handleClear}
                    className="text-xs text-primary hover:underline"
                  >
                    Clear
                  </button>
                </div>
                <div className="rounded-lg border border-background bg-muted p-4 text-left text-foreground">
                  {transcript}{interimTranscript && <span className="text-muted-foreground">{interimTranscript}</span>}
                </div>
              </div>
            )}

            {/* Recognition error */}
            {!isAvailable && (
              <div className="rounded-lg border border-amber-100 bg-amber-50 p-4 text-center">
                <AlertCircle className="h-5 w-5 text-amber-600 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-amber-800 font-medium">
                  Speech recognition is not available in this browser.
                </p>
              </div>
            )}

            {recognitionError && status === "error" && (
              <div className="rounded-lg border border-red-100 bg-red-50 p-4 text-center">
                <AlertCircle className="h-5 w-5 text-red-600 mx-auto mb-2" aria-hidden="true" />
                <p className="text-sm text-red-800 font-medium">{recognitionError}</p>
              </div>
            )}

            {/* Action buttons for recognised state */}
            {(status === "recognised" || hasTranscript) && !isListening && (
              <div className="flex flex-wrap justify-center gap-3 w-full">
                <button
                  onClick={handleTryAgain}
                  className="flex items-center gap-2 rounded-lg border border-background bg-background px-5 py-3 text-sm font-medium transition-colors hover:bg-accent"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  Try Again
                </button>
              </div>
            )}

            {/* Test response area */}
            {responseText && (
              <div className="w-full max-w-md mt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                    Test Response — Not Agricultural Advice
                  </span>
                  {synthesisAvailable && hasMatchingVoice && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleStopAudio}
                        disabled={!isSpeaking && !isPaused}
                        className="rounded-lg border border-background bg-background px-3 py-2 text-xs font-medium transition-colors hover:bg-accent"
                        aria-label="Stop audio"
                      >
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                      {isPaused ? (
                        <button
                          onClick={resume}
                          className="rounded-lg border border-background bg-background px-3 py-2 text-xs font-medium transition-colors hover:bg-accent"
                          aria-label="Resume audio"
                        >
                          <Play className="h-3 w-3" aria-hidden="true" />
                        </button>
                      ) : (
                        <button
                          onClick={handlePlayResponse}
                          disabled={isSpeaking}
                          className="rounded-lg border border-background bg-background px-3 py-2 text-xs font-medium transition-colors hover:bg-accent"
                          aria-label="Play audio"
                        >
                          {isSpeaking ? (
                            <Pause className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <Play className="h-3 w-3" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </div>
                  )}
                  {synthesisAvailable &&
                    voicesLoaded &&
                    !hasMatchingVoice && (
                      <div className="flex items-center justify-center gap-2 mt-1">
                        <AlertCircle className="h-3 w-3 text-amber-600" aria-hidden="true" />
                        <span className="text-[10px] text-amber-800 font-medium leading-none">
                          No voice for {language.speechCode} on this device
                        </span>
                      </div>
                    )}
                </div>
                <div className="rounded-lg border border-primary bg-primary/5 p-4 text-left text-foreground">
                  <p className="text-sm leading-relaxed">
                    <span className="font-semibold text-primary">Test:</span>{" "}
                    {responseText}
                  </p>
                  {!synthesisAvailable && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      Speech synthesis is not available in this browser.
                    </p>
                  )}
                </div>
              </div>
            )}

            {synthesisError && (
              <div className="rounded-lg border border-red-100 bg-red-50 p-3 text-center">
                <p className="text-sm text-red-800">{synthesisError}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
