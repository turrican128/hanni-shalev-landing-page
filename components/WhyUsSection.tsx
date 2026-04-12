"use client";

import { motion } from "framer-motion";

interface Value {
  icon: string;
  title: string;
  body: string;
}

const VALUES: Value[] = [
  {
    icon: "🇮🇱",
    title: "100% כחול־לבן",
    body: "כל המוצרים מיוצרים בישראל על ידי יצרני בוטיק נבחרים אישית על ידי חני.",
  },
  {
    icon: "👐",
    title: "עבודת יד",
    body: "אין כאן שום דבר מייצור המוני. כל עוגה, כל מאפה, כל בייגל - נעשו ביד של אדם אמיתי.",
  },
  {
    icon: "🔬",
    title: "קיטו אמיתי",
    body: "לא \"דל סוכר\" ולא \"ללא תוספת סוכר\". 0 סוכרים פשוטים. מתאים לסוכרתיים ולקיטוגנים אמיתיים.",
  },
  {
    icon: "🚚",
    title: "ישר למקפיא",
    body: "איסוף ממרכז חלוקה בשרון או משלוח אישי לערי הסביבה. תוך ~48 שעות מההזמנה.",
  },
];

export function WhyUsSection() {
  return (
    <section id="why-us" className="py-28 px-4 max-w-5xl mx-auto">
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
          · הערכים שלנו ·
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      <motion.h2
        className="font-serif-display text-4xl md:text-5xl text-center mb-16 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        למה לבחור בקפואים מהבית?
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {VALUES.map((value, i) => (
          <motion.div
            key={value.title}
            className="rounded-2xl p-7 transition-all duration-300 overflow-hidden"
            style={{
              border: "1px solid rgba(45, 90, 39, 0.1)",
              borderTop: "3px solid var(--color-accent)",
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
              {value.icon}
            </div>
            <h3
              className="font-bold text-xl mb-2"
              style={{ color: "var(--color-primary)" }}
            >
              {value.title}
            </h3>
            <p className="font-assistant text-sm md:text-base text-foreground/70 leading-relaxed">
              {value.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
