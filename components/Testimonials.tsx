"use client";

import { motion } from "framer-motion";

interface Testimonial {
  name: string;
  city: string;
  role: string;
  text: string;
}

// TODO: replace with real quotes once חני collects 3 real customer testimonials
const TESTIMONIALS: Testimonial[] = [
  {
    name: "מיכל ל.",
    city: "רעננה",
    role: "אמא לשלושה על קיטו",
    text:
      "סוף סוף יכולתי להזמין עוגת יום הולדת לילד שלי בלי לפחד. הרד ולווט של לולו פשוט מדהים - אף אחד לא האמין שאין סוכר.",
  },
  {
    name: "יוסי ש.",
    city: "הוד השרון",
    role: "סוכרתי סוג 2",
    text:
      "גיליתי את MonkPureKeto דרך חני ומאז אני לא חוזר לגלידה רגילה. הסוכר שלי ביציבות הכי טובה שהייתה לי אי פעם.",
  },
  {
    name: "דנה ב.",
    city: "כפר סבא",
    role: "קיטו + משפחה",
    text:
      "הבורקיטס של גלית & גלבוע הצילו לי את ארוחות הבוקר. הילדים לא מרגישים שום הבדל, ואני רגועה שאני לא פוגעת באף אחד.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 px-4 max-w-5xl mx-auto">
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
          · ביקורות ·
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      <motion.h2
        className="font-serif-display text-4xl md:text-5xl text-center mb-3 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        מה הלקוחות שלנו מספרים.
      </motion.h2>

      <motion.p
        className="text-center font-assistant text-sm mb-14 text-foreground/60"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        על סמך ביקורות מלקוחות בישראל.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            className="relative rounded-2xl p-7 transition-all duration-300 flex flex-col overflow-hidden"
            style={{
              border: "1px solid rgba(45, 90, 39, 0.1)",
              borderTop: "3px solid var(--color-secondary)",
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
            {/* Decorative quote mark */}
            <span
              className="absolute top-3 end-4 font-serif-display text-6xl leading-none pointer-events-none select-none"
              style={{ color: "rgba(45, 90, 39, 0.07)" }}
              aria-hidden
            >
              &ldquo;
            </span>
            <p className="font-assistant text-sm md:text-base leading-relaxed text-foreground/80 mb-5 flex-1 relative">
              &ldquo;{t.text}&rdquo;
            </p>
            <footer
              className="pt-4 relative"
              style={{ borderTop: "1px solid rgba(45, 90, 39, 0.08)" }}
            >
              <div
                className="font-bold text-sm"
                style={{ color: "var(--color-primary)" }}
              >
                {t.name}
                <span className="font-normal text-foreground/50">
                  {" "}· {t.city}
                </span>
              </div>
              <div className="font-assistant text-[11px] text-foreground/50 uppercase tracking-wide mt-0.5">
                {t.role}
              </div>
            </footer>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
