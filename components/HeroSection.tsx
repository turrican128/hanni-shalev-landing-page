"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  const scrollToForm = () => {
    document.getElementById("lead-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 text-center organic-gradient">

      {/* Organic shapes in background */}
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

      {/* ── Content ── */}
      <div className="relative z-10 max-w-3xl mx-auto">

        {/* Section label */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="h-px w-10 bg-primary/30" />
          <span className="font-assistant text-[12px] tracking-wide uppercase text-primary font-semibold">
            בריאות · טעם · איכות
          </span>
          <span className="h-px w-10 bg-primary/30" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 text-foreground"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <span className="text-primary">הדרך הטעימה</span>{" "}
          <span className="text-foreground">לאכילה בריאה.</span>
          <br />
          <span className="text-secondary">ללא סוכר. ללא פשרות.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="text-foreground/70 text-lg md:text-xl mb-12 leading-relaxed max-w-2xl mx-auto font-assistant"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          מגלים מחדש את העונג של אוכל ביתי קפוא ששומר על הבריאות שלכם.
          מתאים לתזונה קיטו, לסוכרתיים ולכל מי שרוצה לאכול נכון בלי לוותר על הטעם.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <button
            onClick={scrollToForm}
            className="font-assistant text-lg font-bold px-12 py-4 transition-all duration-300 cursor-pointer rounded-full text-white shadow-organic"
            style={{
              background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-leaf-green) 100%)",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLButtonElement;
              el.style.transform = "scale(1)";
            }}
          >
            אני רוצה להזמין עכשיו
          </button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="mt-16 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <span className="font-assistant text-[10px] tracking-widest uppercase text-foreground/30">
            גללו למטה
          </span>
          <motion.div
            className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent"
            animate={{ scaleY: [0.3, 1, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

      </div>
    </section>
  );
}
