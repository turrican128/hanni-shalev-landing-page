"use client";

import { motion } from "framer-motion";

const modules = [
  {
    num: "01",
    title: "ללא סוכר מעובד",
    desc: "שימוש בממתיקים טבעיים ובריאים ששומרים על טעם עשיר בלי להקפיץ את רמות הסוכר בדם.",
    color: "var(--color-primary)",
  },
  {
    num: "02",
    title: "מתאים לקיטו (Keto)",
    desc: "דגש על שומנים בריאים ומינימום פחמימות, כדי שתוכלו להישאר במצב קיטו בלי להתפשר על הטעם.",
    color: "var(--color-leaf-green)",
  },
  {
    num: "03",
    title: "רכיבים טבעיים בלבד",
    desc: "בלי חומרים משמרים, צבעים מלאכותיים או תוספים כימיים. רק מה שהטבע נתן לנו.",
    color: "var(--color-secondary)",
  },
  {
    num: "04",
    title: "בישול ביתי מסורתי",
    desc: "שומרים על התחושה של אוכל של אמא - הכנה ידנית, אהבה והרבה תשומת לב לפרטים הקטנים.",
    color: "var(--color-primary)",
  },
  {
    num: "05",
    title: "נוחות מקסימלית",
    desc: "אוכל בריא שמוכן לדקות ספורות. פשוט להוציא מהמקפיא, לחמם וליהנות מארוחה שלמה.",
    color: "var(--color-leaf-green)",
  },
  {
    num: "06",
    title: "איכות ללא פשרות",
    desc: "כל מנה עוברת בקרת איכות קפדנית כדי להבטיח שהיא בריאה, טעימה ובטוחה לצריכה.",
    color: "var(--color-secondary)",
  },
];

export function CourseModules() {
  return (
    <section id="modules" className="py-28 px-4 max-w-5xl mx-auto">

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
          הערכים שלנו
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      <motion.h2
        className="text-3xl md:text-4xl font-black text-center mb-3 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        למה לבחור ב{" "}
        <span className="text-primary">קפואים מהבית?</span>
      </motion.h2>

      <motion.p
        className="text-center text-sm mb-16 font-assistant text-foreground/60"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        שילוב מושלם של בריאות, נוחות וטעם ביתי
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((mod, i) => (
          <motion.div
            key={mod.title}
            className="group relative overflow-hidden rounded-2xl pill-shape-lg"
            style={{
              background: "rgba(45, 90, 39, 0.03)",
              border: `1px solid rgba(45, 90, 39, 0.1)`,
              borderRadius: "1.5rem"
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ borderColor: "var(--color-primary)" }}
          >
            {/* Top accent bar */}
            <div
              className="flex items-center gap-2 px-4 py-2 border-b"
              style={{
                borderColor: "rgba(45, 90, 39, 0.1)",
                background: "rgba(45, 90, 39, 0.05)",
              }}
            >
              <span
                className="font-assistant text-[10px] tracking-wide uppercase font-medium"
                style={{ color: mod.color }}
              >
                יתרון_{mod.num}
              </span>
              <div className="flex-1" />
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-primary/30" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              </div>
            </div>

            <div className="p-6 pt-5">
              {/* Module number - large faded */}
              <span
                className="font-assistant font-black text-5xl leading-none select-none block mb-3 opacity-10"
                style={{ color: mod.color }}
              >
                {mod.num}
              </span>

              <h3
                className="font-bold text-lg mb-2"
                style={{ color: mod.color }}
              >
                {mod.title}
              </h3>
              <p className="text-foreground/70 text-sm leading-relaxed font-assistant">{mod.desc}</p>
            </div>

            {/* Organic bottom accent */}
            <div
              className="absolute bottom-0 right-0 w-12 h-1"
              style={{ background: mod.color }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
