"use client";

import { motion } from "framer-motion";

interface Audience {
  icon: string;
  title: string;
  body: string;
}

const AUDIENCES: Audience[] = [
  {
    icon: "👩‍⚕️",
    title: "אתם על קיטו",
    body: "נמאס לכם לוותר על פינוקים? כאן תמצאו עשרות עוגות ומאפים טעימים באמת - בלי להפר את המצב הקיטוגני.",
  },
  {
    icon: "🩸",
    title: "אתם סוכרתיים",
    body: "כל מוצר שאנחנו מוכרים מתאים לתזונה דלת פחמימות. קינוח שלא מקפיץ את רמות הסוכר - סוף סוף.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "אתם מחפשים פינוק למשפחה",
    body: "עוגות יום הולדת, מאפים לארוחות בוקר, פינוקים לילדים - בלי סוכר לבן, בלי להתנצל.",
  },
];

export function ProblemSection() {
  return (
    <section id="audience" className="py-28 px-4 max-w-5xl mx-auto">
      {/* Section label */}
      <motion.div
        className="flex items-center justify-center gap-4 mb-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
        <span
          className="font-assistant text-[12px] tracking-wide uppercase font-semibold"
          style={{ color: "var(--color-primary)" }}
        >
          · הסקציה הזאת בשבילכם ·
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      <motion.h2
        className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-center mb-16 text-foreground leading-tight max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        אם אחד מהתיאורים האלה נשמע לכם מוכר - אתם יכולים להפסיק לחפש. הגעתם למקום הנכון❤️
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {AUDIENCES.map((audience, i) => (
          <motion.div
            key={audience.title}
            className="rounded-2xl p-7 transition-all duration-300 overflow-hidden"
            style={{
              border: "1px solid rgba(45, 90, 39, 0.1)",
              borderTop: "3px solid var(--color-primary)",
              background: "linear-gradient(to bottom, white 0%, var(--color-cream) 100%)",
              boxShadow: "var(--shadow-organic)",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{
              y: -4,
              boxShadow: "var(--shadow-organic-lg)",
            }}
          >
            <div className="text-4xl mb-4" aria-hidden>
              {audience.icon}
            </div>
            <h3
              className="font-bold text-xl mb-2"
              style={{ color: "var(--color-primary)" }}
            >
              {audience.title}
            </h3>
            <p className="font-assistant text-sm md:text-base text-foreground/70 leading-relaxed">
              {audience.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
