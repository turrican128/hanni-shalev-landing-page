"use client";

import { JOTFORM_URL } from "@/lib/links";
import { assetUrl } from "@/lib/assetUrl";

const navLinks = [
  { label: "בית", href: "#hero" },
  { label: "עלינו", href: "#about" },
  { label: "המוצרים", href: "#products" },
  { label: "הזמנה", href: "#order" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md" />

      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Right: Brand logo */}
        <a href="#hero" className="block select-none" aria-label="קפואים מהבית - חזרה לראש העמוד">
          <img
            src={assetUrl("/brand/logo_transparent.png")}
            alt="קפואים מהבית"
            width={520}
            height={312}
            className="h-12 md:h-14 w-auto"
          />
        </a>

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

        {/* Left: CTA → JotForm (new tab) */}
        <a
          href={JOTFORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-assistant text-sm font-bold px-6 py-2.5 rounded-full bg-primary text-white transition-all duration-300 hover:bg-leaf-green shadow-organic"
        >
          הזמינו עכשיו
        </a>
      </div>
    </header>
  );
}
