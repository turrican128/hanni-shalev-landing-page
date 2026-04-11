"use client";

import { motion } from "framer-motion";

const problems = [
  {
    num: "01",
    title: "הקושי למצוא אוכל טעים ובריא",
    text: "רוב האוכל הקפוא בשוק מלא בסוכר, חומרים משמרים ופחמימות ריקות שגורמות לעייפות.",
  },
  {
    num: "02",
    title: "המאבק עם תזונת קיטו",
    text: "קשה להכין כל ארוחה מאפס בבית, והסחורה הקיימת בשוק לרוב אינה עומדת בסטנדרטים של קיטו אמיתי.",
  },
  {
    num: "03",
    title: "התחושה של 'אוכל דיאטה'",
    text: "רבים חושבים שאוכל בריא חייב להיות תפל. אנחנו מוכיחים שניתן לשלב בריאות עם טעמים ביתיים עשירים.",
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="py-28 px-4 max-w-4xl mx-auto">

      {/* Section label */}
      <motion.div
        className="flex items-center justify-center gap-4 mb-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
        <span
          className="font-assistant text-[12px] tracking-wide uppercase font-semibold"
          style={{ color: "var(--color-primary)" }}
        >
          האתגר שלנו
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      {/* Headline */}
      <motion.h2
        className="text-3xl md:text-4xl font-black text-center mb-4 text-foreground"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        אם אתם מרגישים{" "}
        <span className="text-primary">שזה הזמן לשנות</span> —
        אתם במקום הנכון
      </motion.h2>

      <motion.p
        className="text-center text-sm mb-16 font-assistant text-foreground/60"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        אנחנו כאן כדי להחזיר את הטעם לאוכל הבריא
      </motion.p>

      <div className="space-y-4">
        {problems.map((problem, i) => (
          <motion.div
            key={problem.title}
            className="relative group flex items-stretch overflow-hidden rounded-2xl"
            style={{
              background: "rgba(45, 90, 39, 0.03)",
              border: "1px solid rgba(45, 90, 39, 0.1)",
            }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
          >
            {/* Right accent bar (RTL) */}
            <div
              className="w-1 shrink-0"
              style={{
                background: "linear-gradient(to bottom, var(--color-primary), var(--color-leaf-green))",
              }}
            />

            <div className="relative flex flex-1 items-center gap-6 px-7 py-6">
              {/* Big faded number */}
              <span
                className="font-assistant font-black text-6xl md:text-7xl leading-none select-none shrink-0"
                style={{ color: "var(--color-primary)", opacity: 0.1 }}
              >
                {problem.num}
              </span>

              <div className="flex-1">
                <h3
                  className="font-bold text-lg md:text-xl mb-2 text-primary"
                >
                  {problem.title}
                </h3>
                <p className="text-foreground/70 leading-relaxed text-sm md:text-base font-assistant">
                  {problem.text}
                </p>
              </div>
            </div>

            {/* Hover glow overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-400"
              style={{
                border: "1px solid rgba(45, 90, 39, 0.2)",
                boxShadow: "inset 0 0 20px rgba(45, 90, 39, 0.05)",
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
