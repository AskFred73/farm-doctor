import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-background bg-background py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
              F
            </span>
            <span className="font-bold text-foreground tracking-tight">
              Farmer Voice AI
            </span>
          </div>

          <nav className="flex items-center gap-6 text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Help
            </Link>
            <Link href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
          </nav>

          <div className="text-muted-foreground flex items-center gap-1">
            <span>Version 0.1.0</span>
            <span className="ml-2 inline-flex items-center rounded-md border border-primary bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground uppercase tracking-wider">
              Prototype
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
