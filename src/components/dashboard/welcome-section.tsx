"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export function WelcomeSection({ className }: { className?: string }) {
  return (
    <section className={cn("relative px-4 py-12", className)}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-foreground tracking-tight md:text-4xl">
              Namaskar! Welcome to Farmer Voice AI
            </h1>
            <p className="text-lg text-muted-foreground">
              Ask anything about farming. We are here to help you grow better.
            </p>
          </div>
          <div className="relative flex justify-center">
            <div className="relative rounded-2xl overflow-hidden border border-background shadow-xl aspect-video h-[320px] md:h-[400px]">
              <Image
                src="/images/hero-farmer.svg"
                alt="Indian farmer in a green field"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white text-shadow">
                <p className="text-sm font-semibold">Indian Farmer • Green Field</p>
                <p className="text-xs opacity-90">Agriculture, Odisha, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
