"use client";

import Link from "next/link";
import { Leaf } from "lucide-react";

interface ComingSoonProps {
  title: string;
  description: string;
  module?: string;
}

export function ComingSoon({
  title,
  description,
  module,
}: ComingSoonProps) {
  return (
    <div className="flex min-h-[calc(100vh-160px)] flex-col items-center justify-center px-6 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-6">
        <Leaf className="h-8 w-8" aria-hidden="true" />
      </div>
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      <p className="mt-4 text-muted-foreground max-w-md">
        {description}
      </p>
      {module && (
        <p className="mt-2 inline-flex items-center rounded-md border border-primary bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
          {module}
        </p>
      )}
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover transition-colors"
      >
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
