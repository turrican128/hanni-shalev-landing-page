"use client";

import { motion } from "framer-motion";

const JOTFORM_URL = "https://www.jotform.com/form/242925242856058";
const WHATSAPP_URL = "https://wa.me/972544953990";

const STEPS = [
  "ממלאים את הטופס עם המוצרים שבחרתם",
  "מאשרים איסוף או משלוח בערי השרון",
  "נכנסים למקפיא — ונהנים",
];

export function OrderCTA() {
  return (
    <section id="order" className="py-28 px-4">
      <motion.div
        className="mx-auto max-w-2xl rounded-3xl p-8 md:p-12 text-center shadow-organic"
        style={{
          background: "var(--color-cream)",
          border: "1px solid rgba(45, 90, 39, 0.25)",
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="h-px w-10 bg-primary/30" />
          <span
            className="font-assistant text-[12px] tracking-wide uppercase font-semibold"
            style={{ color: "var(--color-primary)" }}
          >
            · מוכנים להתחיל? ·
          </span>
          <span className="h-px w-10 bg-primary/30" />
        </div>

        <h2 className="font-serif-display text-3xl md:text-4xl text-foreground leading-tight mb-8">
          הדרך הקצרה ביותר לפינוק
          <br />
          שאתם יכולים לאכול בלב שקט.
        </h2>

        <ol className="space-y-3 mb-10 max-w-md mx-auto">
          {STEPS.map((step, i) => (
            <li
              key={step}
              className="flex items-center gap-4 font-assistant text-sm md:text-base text-foreground/80"
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white font-bold shrink-0"
                style={{ background: "var(--color-primary)" }}
              >
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <a
            href={JOTFORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-assistant font-bold px-8 py-3.5 rounded-full text-white shadow-organic w-full sm:w-auto text-center transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background:
                "linear-gradient(135deg, var(--color-primary) 0%, var(--color-leaf-green) 100%)",
            }}
          >
            הזמינו בטופס ↗
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-assistant font-bold px-8 py-3.5 rounded-full bg-transparent w-full sm:w-auto text-center transition-all duration-300 hover:bg-primary/5"
            style={{
              color: "var(--color-primary)",
              border: "1.5px solid var(--color-primary)",
            }}
          >
            שאלו בוואטסאפ →
          </a>
        </div>

        <div className="font-assistant text-xs text-foreground/50 mt-8">
          משלוחים ל: רעננה · כפר סבא · הוד השרון · רמת השרון · הרצליה
        </div>
      </motion.div>
    </section>
  );
}
