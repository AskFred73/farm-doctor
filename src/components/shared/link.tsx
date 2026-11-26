"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export const Link = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(
  ({ className, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(
        "rounded-md bg-transparent px-3 py-2 text-sm font-medium transition-colors hover:underline-offset-4 hover:underline",
        className
      )}
      {...props}
    />
  )
);
Link.displayName = "Link";
