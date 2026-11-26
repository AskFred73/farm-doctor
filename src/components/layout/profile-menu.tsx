"use client";

import * as React from "react";
import { User, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileMenuProps {
  className?: string;
}

export function ProfileMenu({ className }: ProfileMenuProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div className={cn("relative inline-block", className)}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Profile menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-sm font-medium text-foreground hover:bg-accent transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
          F
        </div>
        <span className="hidden sm:inline">Profile</span>
        <ChevronRight
          className={cn("h-4 w-4 transition-transform", open && "rotate-90")}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-md border border-input bg-background p-1 shadow-lg animate-in fade-in zoom-in duration-200">
          <div className="flex flex-col border-b border-input last:border-0">
            <div className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground">
              <User className="h-4 w-4" aria-hidden="true" />
              <span>My Profile</span>
              <ChevronRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            </div>
            <div className="cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground">
              <span className="h-4 w-4 flex items-center justify-center rounded bg-muted text-muted-foreground">
                ?
              </span>
              <span>Help</span>
              <ChevronRight className="ml-auto h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
