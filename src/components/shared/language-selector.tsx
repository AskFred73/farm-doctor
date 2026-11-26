"use client";

import * as React from "react";
import { ChevronDown, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_LANGUAGE,
  getLanguageById,
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
  type Language,
} from "@/types";

// Render the default language on both server and client so hydration HTML
// matches. The persisted language is synced from localStorage after mount.
function getDefaultLanguage(): Language {
  return getLanguageById(DEFAULT_LANGUAGE);
}

function readPersistedLanguage(): Language {
  if (typeof window === "undefined") {
    return getDefaultLanguage();
  }
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && SUPPORTED_LANGUAGES.some((l) => l.id === saved)) {
      return getLanguageById(saved as Language["id"]);
    }
  } catch {
    // localStorage unavailable
  }
  return getDefaultLanguage();
}

interface LanguageSelectorProps {
  className?: string;
}

export function LanguageSelector({ className }: LanguageSelectorProps) {
  const [selected, setSelected] = React.useState<Language>(getDefaultLanguage);
  const [open, setOpen] = React.useState(false);

  // Sync the persisted language once the component has hydrated. Rendering the
  // default during SSR avoids a hydration mismatch.
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelected(readPersistedLanguage());
  }, []);

  const handleSelect = (id: string) => {
    const lang = getLanguageById(id as Language["id"]);
    setSelected(lang);
    setOpen(false);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang.id);
    } catch {
      // localStorage unavailable
    }
  };

  return (
    <div className={cn("relative inline-block text-foreground", className)}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Select language"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm font-medium transition-colors hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        <Globe className="h-4 w-4" aria-hidden="true" />
        <span>{selected.nativeLabel}</span>
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          className="absolute z-50 mt-2 w-56 rounded-md border border-input bg-background p-1 shadow-lg animate-in fade-in zoom-in duration-200"
          role="menu"
          aria-orientation="vertical"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              onClick={() => handleSelect(lang.id)}
              role="menuitem"
              className={cn(
                "relative flex w-full cursor-pointer select-none items-center rounded-md px-2 py-1.5 text-sm outline-none transition-colors",
                lang.id === selected.id
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <span className="pl-8">{lang.nativeLabel}</span>
              {lang.id === selected.id && (
                <span className="absolute left-2 flex items-center">
                  <span className="h-3.5 w-3.5 rounded-full bg-primary">
                    <span className="text-[10px] text-primary-foreground">✓</span>
                  </span>
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
