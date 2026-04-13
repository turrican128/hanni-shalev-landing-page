"use client";

import { WHATSAPP_URL, WHATSAPP_DISPLAY, INSTAGRAM_URL, FACEBOOK_URL } from "@/lib/links";

export function SiteFooter() {
  return (
    <footer
      className="mt-10 pt-16 pb-8 px-4"
      style={{
        background: "rgba(45, 90, 39, 0.04)",
        borderTop: "1px solid rgba(45, 90, 39, 0.1)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Brand row */}
        <div className="text-center mb-12">
          <div
            className="font-assistant font-black text-2xl mb-1"
            style={{ color: "var(--color-primary)" }}
          >
            קפואים מהבית 🩵❄️
          </div>
          <div className="font-assistant text-sm text-foreground/60">
            אוכל ביתי מיצרנים קטנים בישראל
          </div>
        </div>

        {/* 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Contact */}
          <div>
            <h3
              className="font-assistant font-bold text-sm mb-4 uppercase tracking-wide"
              style={{ color: "var(--color-primary)" }}
            >
              צרו קשר
            </h3>
            <ul className="space-y-2 font-assistant text-sm text-foreground/70">
              <li className="flex items-center gap-2">
                <span aria-hidden>📞</span>
                <a href={`tel:+972544953990`} className="hover:text-primary">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden>💬</span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  שלחו הודעה בוואטסאפ
                </a>
              </li>
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h3
              className="font-assistant font-bold text-sm mb-4 uppercase tracking-wide"
              style={{ color: "var(--color-primary)" }}
            >
              עקבו
            </h3>
            <ul className="space-y-2 font-assistant text-sm text-foreground/70">
              <li className="flex items-center gap-2">
                <span aria-hidden>📸</span>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  Instagram
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden>📘</span>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3
              className="font-assistant font-bold text-sm mb-4 uppercase tracking-wide"
              style={{ color: "var(--color-primary)" }}
            >
              מידע
            </h3>
            <ul className="space-y-2 font-assistant text-sm text-foreground/70">
              <li>
                <a href="#order" className="hover:text-primary">
                  איסוף ומשלוח
                </a>
              </li>
              <li className="text-foreground/40">שאלות נפוצות (בקרוב)</li>
              <li className="text-foreground/40">תנאי שימוש (בקרוב)</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="pt-8 text-center font-assistant text-xs text-foreground/50"
          style={{ borderTop: "1px solid rgba(45, 90, 39, 0.08)" }}
        >
          © 2026 קפואים מהבית · חני שלו · כל הזכויות שמורות
          <div className="mt-1">נבנה באהבה 🌱</div>
        </div>
      </div>
    </footer>
  );
}
