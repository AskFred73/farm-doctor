"use client";

import { cn } from "@/lib/utils";
import { Leaf, Mic, ShieldCheck } from "lucide-react";

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
        <div className="relative">
          <Leaf className="h-4 w-4 text-secondary-foreground" />
          <Mic className="absolute inset-0 h-5 w-5 text-primary-foreground opacity-90" />
        </div>
      </div>
      <span className="text-xl font-bold text-foreground tracking-tight">
        Farmer Voice AI
      </span>
    </div>
  );
}

export function LogoIcon({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg bg-primary", className)}>
      <div className="relative">
        <Leaf className="h-4 w-4 text-secondary-foreground" />
        <Mic className="absolute inset-0 h-5 w-5 text-primary-foreground opacity-90" />
      </div>
    </div>
  );
}

export function ShieldIcon({ className }: { className?: string }) {
  return <ShieldCheck className={cn("h-4 w-4", className)} />;
}
