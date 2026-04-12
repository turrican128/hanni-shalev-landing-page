"use client";

import { motion } from "framer-motion";
import { JOTFORM_URL, WHATSAPP_URL } from "@/lib/links";
import { assetUrl } from "@/lib/assetUrl";

const PRESENT_IMAGES = [
  "present_a.jpeg",
  "present_b.jpeg",
  "present_c.jpeg",
  "present_e.jpeg",
];

export function HeroSection() {

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 text-center organic-gradient pt-24 pb-20"
    >
      {/* Organic background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], x: [0, -30, 0], y: [0, 50, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto w-full">
        {/* Brand logo — hero centerpiece */}
        <motion.div
          className="mx-auto mb-4 w-fit rounded-3xl bg-white/80 p-4 shadow-organic backdrop-blur-sm"
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <img
            src={assetUrl("/brand/logo.png")}
            alt="קפואים מהבית"
            width={520}
            height={312}
            className="h-32 md:h-40 w-auto"
          />
        </motion.div>

        {/* Tiny tagline */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="h-px w-10 bg-primary/30" />
          <span className="font-assistant text-[12px] tracking-wide uppercase text-primary font-semibold">
            ❄ יצרנים קטנים ❄ כחול־לבן ❄ איכות ❄
          </span>
          <span className="h-px w-10 bg-primary/30" />
        </motion.div>

        {/* Headline (serif) */}
        <motion.h1
          className="font-serif-display text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 text-foreground"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <span style={{ color: "var(--color-primary)" }}>
            יש לנו פינוק לכל אחד
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          className="text-foreground/70 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto font-assistant"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          פינוקים קלאסיים לכל המשפחה ופינוקים דלי פחמימה קטוגניים
        </motion.p>

        {/* CTA pair */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a
            href={JOTFORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-assistant text-base md:text-lg font-bold px-10 py-4 rounded-full text-white shadow-organic w-full sm:w-auto text-center transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background:
                "linear-gradient(135deg, var(--color-primary) 0%, var(--color-leaf-green) 100%)",
            }}
          >
            הזמינו עכשיו בטופס ↗
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-assistant text-base md:text-lg font-bold px-10 py-4 rounded-full w-full sm:w-auto text-center bg-transparent transition-all duration-300 hover:bg-primary/5"
            style={{
              color: "var(--color-primary)",
              border: "1.5px solid var(--color-primary)",
            }}
          >
            שלחו הודעה בוואטסאפ ←
          </a>
        </motion.div>

        {/* Present images strip */}
        <motion.div
          className="grid grid-cols-4 gap-3 sm:gap-4 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          {PRESENT_IMAGES.map((filename) => (
            <div
              key={filename}
              className="overflow-hidden rounded-2xl shadow-organic aspect-square border-2 border-white outline outline-1 outline-primary/15"
            >
              <img
                src={assetUrl(`/products/${filename}`)}
                alt=""
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
