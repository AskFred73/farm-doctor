"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Link } from "@/components/shared/link";
import { Home, Leaf, Briefcase, User, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Crop Advisor", href: "/crop-advisor", icon: Leaf },
  { name: "Calculators", href: "/calculators", icon: Briefcase },
  { name: "My Farm", href: "/my-farm", icon: User },
  { name: "History", href: "/history", icon: Clock },
];

export function MobileNav({ className }: { className?: string }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav
      className={cn(
        "fixed bottom-0 z-40 flex w-full items-center justify-around rounded-t-xl border-t border-background bg-background/95 backdrop-blur-md supports-[backdrop-blur]:bg-background/80 p-2 md:hidden",
        className
      )}
      aria-label="Bottom navigation"
    >
      {navigation.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        return (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-md p-2 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-primary hover:bg-accent"
            )}
            aria-current={active ? "page" : undefined}
          >
            <Icon className={cn("h-5 w-5", active && "text-primary-foreground")} aria-hidden="true" />
            <span className={cn("leading-none", active && "font-semibold")}>
              {item.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
