"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Link } from "@/components/shared/link";
import { LogoIcon } from "@/components/shared/logo";
import { LanguageSelector } from "@/components/shared/language-selector";
import { ProfileMenu } from "@/components/layout/profile-menu";
import { Menu, Home, Leaf, Briefcase, Clock, User, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Crop Advisor", href: "/crop-advisor", icon: Leaf },
  { name: "Calculators", href: "/calculators", icon: Briefcase },
  { name: "My Farm", href: "/my-farm", icon: User },
  { name: "History", href: "/history", icon: Clock },
];

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className={cn("sticky top-0 z-40 border-b border-background bg-background/95 backdrop-blur supports-[backdrop-blur]:bg-background/80", className)}>
      <div className="flex h-16 shrink-0 items-center gap-4 px-4">
        <button
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Open main menu"
          className="md:hidden flex items-center justify-center rounded-md p-2 text-foreground hover:bg-accent"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <Link href="/" className="flex items-center gap-1">
          <LogoIcon />
          <span className="font-bold text-xl tracking-tight text-foreground">
            Farmer Voice AI
          </span>
        </Link>

        <nav className="ml-auto hidden md:flex items-center gap-6 text-sm font-medium">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-2 text-foreground transition-colors",
                  isActive(item.href)
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent hover:text-primary"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSelector className="md:w-48" />
          <ProfileMenu />
        </div>
      </div>

      {/* Mobile sidebar drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-full max-w-xs h-full bg-background border-l border-background flex flex-col">
            <div className="flex h-16 items-center justify-between px-4 border-b border-background">
              <Link href="/" className="flex items-center gap-1">
                <LogoIcon />
                <span className="font-bold text-xl tracking-tight text-foreground">
                  Farmer Voice AI
                </span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="rounded-md p-2 text-foreground hover:bg-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 px-4 py-4 overflow-y-auto">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-accent"
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    {item.name}
                    <ChevronRight className="ml-auto h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>
            <div className="p-4 border-t border-background">
              <LanguageSelector className="w-full" />
              <ProfileMenu className="mt-3" />
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
