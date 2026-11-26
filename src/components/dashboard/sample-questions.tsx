"use client";

import { cn } from "@/lib/utils";

const QUESTIONS = [
  "Which vegetables can I grow this season?",
  "How much onion seed is required for one acre?",
  "Why are my tomato leaves turning yellow?",
  "How can I improve my crop yield?",
  "How much profit can I earn from beetroot?",
];

export function SampleQuestions({ className }: { className?: string }) {
  return (
    <section className={cn("px-4 py-16", className)}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Ask Your Farming Assistant
          </h2>
          <p className="mt-4 text-muted-foreground">
            Try asking one of these sample questions (demonstration only).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {QUESTIONS.map((question, index) => (
            <button
              key={index}
              type="button"
              disabled
              aria-label="Sample question - not connected to AI"
              className="flex items-center justify-between rounded-xl border border-background bg-background p-4 text-left text-sm text-foreground hover:border-primary transition-colors disabled:opacity-100"
            >
              <span>{question}</span>
              <span className="text-muted-foreground">Coming Soon</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
