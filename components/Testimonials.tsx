"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "מיכל ל.",
    role: "אימא לילדים",
    text: "סוף סוף מצאתי פתרון שמאפשר לי להגיש לארוחות של הילדים משהו בריא, ללא סוכר, ובכל זאת הם אוהבים את זה. פשוט מדהים.",
    id: "USER_001",
  },
  {
    name: "יוסי ש.",
    role: "חובב קיטו",
    text: "השילוב בין הנוחות של אוכל קפוא לבין רכיבים נקיים ללא סוכר הוא בדיוק מה שחיפשתי. הטעם ביתי ואותנטי.",
    id: "USER_002",
  },
  {
    name: "דנה ב.",
    role: "סוכרת",
    text: "אני יכולה לאכול בלב שקט בלי לדאוג מרמות הסוכר. השירות אדיב והמשלוחים מהירים. מומלץ בחום!",
    id: "USER_003",
  },
];

export function Testimonials() {
  return (
    <section className="py-28 px-4 max-w-4xl mx-auto">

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
          ביקורות
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      <motion.h2
        className="text-3xl md:text-4xl font-black text-center mb-16 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        מה הלקוחות שלנו{" "}
        <span className="text-primary">מספרים</span>
      </motion.h2>

      <div className="space-y-5">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            className="relative group overflow-hidden rounded-2xl"
            style={{
              background: "rgba(45, 90, 39, 0.02)",
              border: "1px solid rgba(45, 90, 39, 0.1)",
            }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
          >
            {/* Top bar */}
            <div
              className="flex items-center justify-between px-5 py-2 border-b"
              style={{
                borderColor: "rgba(45, 90, 39, 0.1)",
                background: "rgba(45, 90, 39, 0.03)",
              }}
            >
              <span
                className="font-assistant text-[10px] tracking-wide uppercase font-medium"
                style={{ color: "var(--color-primary)" }}
              >
                לקוח מאושר {t.id}
              </span>
              <span
                className="font-assistant text-[10px] tracking-wide uppercase"
                style={{ color: "var(--color-secondary)" }}
              >
                מאומת ✓
              </span>
            </div>

            <div className="relative px-6 py-5 ps-8">
              {/* Giant faded quote mark */}
              <span
                className="font-assistant font-black text-8xl leading-none absolute top-2 end-6 select-none pointer-events-none"
                style={{ color: "var(--color-primary)", opacity: 0.06 }}
              >
                "
              </span>

              <p className="text-foreground/80 text-base leading-relaxed mb-4 relative z-10 font-assistant">
                &quot;{t.text}&quot;
              </p>

              <footer className="flex items-center gap-3">
                <div
                  className="w-6 h-px"
                  style={{ background: "var(--color-primary)" }}
                />
                <span
                  className="font-bold text-sm text-primary"
                >
                  {t.name}
                </span>
                <span
                  className="font-assistant text-[10px] tracking-wide uppercase text-foreground/40"
                >
                  · {t.role}
                </span>
              </footer>
            </div>

            {/* Hover border glow */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ border: "1px solid rgba(45, 90, 39, 0.2)", boxShadow: "inset 0 0 20px rgba(45, 90, 39, 0.03)" }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
