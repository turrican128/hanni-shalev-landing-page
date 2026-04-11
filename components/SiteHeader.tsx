"use client";

import { cn } from "@/lib/utils";

const navLinks = [
  { label: "בית", href: "#hero" },
  { label: "למה אנחנו", href: "#problem" },
  { label: "היתרונות", href: "#modules" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />

      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Right: Brand */}
        <div className="flex flex-col leading-none gap-0.5 select-none">
          <span className="font-assistant text-[11px] tracking-wide uppercase text-secondary font-medium">
            בריאות וטעם
          </span>
          <span className="font-assistant font-black text-2xl tracking-tight text-primary">
            קפואים מהבית
          </span>
        </div>

        {/* Center: nav links */}
        <nav aria-label="ניווט ראשי" className="hidden gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-[15px] font-medium text-foreground/60 hover:text-primary transition-colors duration-300 py-1.5"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-0 group-hover:w-full transition-all duration-300 ease-out bg-primary" />
            </a>
          ))}
        </nav>

        {/* Left: CTA */}
        <a
          href="#lead-form"
          className="font-assistant text-sm font-bold px-6 py-2.5 rounded-full bg-primary text-white transition-all duration-300 hover:bg-leaf-green shadow-organic"
        >
          הזמינו עכשיו
        </a>
      </div>
    </header>
  );
}
