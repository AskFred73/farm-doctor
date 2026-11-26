"use client";

import * as React from "react";

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ElementType;
  comingSoonLabel?: string;
}

export function ServiceCard({
  title,
  description,
  icon: Icon,
  comingSoonLabel = "Coming Soon",
}: ServiceCardProps) {
  return (
    <div className="flex flex-col rounded-xl border border-background bg-background p-6 hover:border-primary transition-colors group">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
      <p className="mb-4 text-sm text-muted-foreground line-clamp-2">{description}</p>
      <span className="mt-auto inline-flex items-center rounded-md border border-primary bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
        {comingSoonLabel}
      </span>
    </div>
  );
}
