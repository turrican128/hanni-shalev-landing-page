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
    title: "נבחרת הקיטו (Keto Friendly)",
    body: "ללא סוכר, ללא קמח, ממתיקים וקמחים מאושרים לתזונה. מינימום פחמימות, עבודת יד באהבה וללא פשרה, עם מקסימום טעם.",
  },
  {
    icon: "💚",
    title: "נבחרת המאוזנים - מושלם לסוכרתיים וציליאקים (Sugar Free & Gluten Free)",
    body: "כל הטעם, בלי הסוכר, בלי הקמח ובלי גלוטן. כאן תמצאו קינוחים ומאפים, פתרון מושלם לסוכרתיים ולנמנעים מגלוטן שרוצים ליהנות בביטחון מלא ובלי פשרות. זה פשוט טעים.",
  },
  {
    icon: "👨‍👩‍👧",
    title: "הנבחרת הקלאסית - פינוק לכל המשפחה (Family Friendly)",
    body: "מוצרים האהובים על כולם, בגרסה האיכותית ביותר. כי כשמפנקים את המשפחה - מגיע להם את הכי טוב שיש.",
  },
];

export function ProblemSection() {
  return (
    <section id="audience" className="py-16 px-4 max-w-5xl mx-auto">
      <motion.h2
        className="font-serif-display text-3xl md:text-4xl lg:text-5xl text-center mb-16 text-foreground leading-tight max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        אם אחד מהתיאורים האלה נשמע לכם מוכר - אתם יכולים להפסיק לחפש! הגעתם למקום הנכון❤️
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
