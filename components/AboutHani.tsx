"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { assetUrl } from "@/lib/assetUrl";

export function AboutHani() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="about" className="py-28 px-4 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14 items-center">
        {/* Photo — takes 2 of 5 columns on desktop, appears on right in RTL */}
        <motion.div
          className="md:col-span-2 order-1 md:order-2"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            {/* Accent shape behind photo — sage green, offset & rotated */}
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: "var(--color-secondary)",
                transform: "rotate(-3deg)",
                insetInlineStart: "8px",
                top: "8px",
                opacity: 0.4,
              }}
              initial={{ opacity: 0, rotate: 0 }}
              whileInView={{ opacity: 0.4, rotate: -3 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              aria-hidden
            />
            <div
              className="relative aspect-square rounded-2xl overflow-hidden shadow-organic"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-cream) 0%, #E8E4C9 100%)",
                border: "3px solid white",
                outline: "1px solid rgba(45, 90, 39, 0.1)",
              }}
            >
              {!imageFailed && (
                <img
                  src={assetUrl("/about/hani-shalev.jpeg")}
                  alt="חני שלו - מייסדת קפואים מהבית"
                  className="absolute inset-0 w-full h-full object-cover"
                  onError={() => setImageFailed(true)}
                />
              )}
              {imageFailed && (
                <div
                  className="absolute inset-0 flex items-center justify-center font-assistant text-sm"
                  style={{ color: "rgba(45, 90, 39, 0.5)" }}
                >
                  תמונה של חני
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Text — 3 of 5 columns on desktop, appears on left in RTL */}
        <motion.div
          className="md:col-span-3 order-2 md:order-1"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-10 bg-primary/30" />
            <span
              className="font-assistant text-[12px] tracking-wide uppercase font-semibold"
              style={{ color: "var(--color-primary)" }}
            >
              · הכירו את חני ·
            </span>
          </div>

          <h2 className="font-serif-display text-3xl md:text-4xl lg:text-5xl mb-6 leading-tight text-foreground">
            אוכל שבא מהלב - ומיצרנים
            <br />
            שבוחרים כל פרט בעבודת יד.
          </h2>

          <p className="font-assistant text-base md:text-lg text-foreground/75 leading-relaxed mb-4">
            הקמתי את &quot;קפואים מהבית&quot; מתוך רצון פשוט: שכל מי שנמצא בתזונה
            מיוחדת - בין אם ללא גלוטן, ללא סוכר, דל פחמימה, קטוגני, תמודדות עם
            סוכרת - יוכל ליהנות מקינוח מצוין בלי פשרות. במטרה שמוצר לא ירגיש כמו
            &quot;תחליף&quot; או משהו ש&quot;מותר&quot; לאכול, שפשוט יהיה מושלם וטעים.
          </p>
          <p className="font-assistant text-base md:text-lg text-foreground/75 leading-relaxed mb-6">
            אני עובדת באופן אישי עם כל יצרן ויצרן, טועמת כל מוצר לפני שהוא נכנס
            לקטלוג, ומאשרת רק את מה שהייתי מגישה בלב שלם לבן זוגי תומר (תומר עם
            סוכרת טייפ1) ולהדר ואור הבנות שלי. עבורי, זו לא מטרה נעלה - זה סטנדרט.
          </p>

          <ul className="space-y-2 mb-6">
            {[
              "בחירה אישית של כל יצרן ויצרנית",
              "עבודת יד · ישראלי · בלי פשרות",
              "משלוחים אישיים בערי השרון",
            ].map((line) => (
              <li
                key={line}
                className="flex items-center gap-3 font-assistant text-sm md:text-base text-foreground/80"
              >
                <span
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-white text-xs font-bold shrink-0"
                  style={{ background: "var(--color-primary)" }}
                  aria-hidden
                >
                  ✓
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div
            className="font-assistant text-sm italic"
            style={{ color: "var(--color-primary)" }}
          >
            - חני שלו, מייסדת
          </div>
        </motion.div>
      </div>
    </section>
  );
}
