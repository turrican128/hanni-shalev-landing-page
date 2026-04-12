"use client";

import { motion } from "framer-motion";
import { ProductCard } from "./ProductCard";
import {
  CATEGORIES,
  CATEGORY_ORDER,
  productsByCategory,
} from "@/lib/products";
import { JOTFORM_URL } from "@/lib/links";

export function ProductsSection() {
  return (
    <section id="products" className="py-28 px-4 max-w-6xl mx-auto">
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
          · המוצרים שלנו ·
        </span>
        <span className="h-px flex-1 max-w-16 bg-primary/30" />
      </motion.div>

      {/* Headline */}
      <motion.h2
        className="font-serif-display text-4xl md:text-5xl text-center mb-3 text-foreground"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        טעימה ממה שיש.
      </motion.h2>

      <motion.p
        className="text-center text-sm md:text-base mb-16 font-assistant text-foreground/60 max-w-xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        תמיד אפשר לראות את הקטלוג המלא ולהזמין דרך הטופס.
      </motion.p>

      {/* Category blocks */}
      <div className="space-y-20">
        {CATEGORY_ORDER.map((categoryKey, blockIndex) => {
          const meta = CATEGORIES[categoryKey];
          const items = productsByCategory(categoryKey);
          return (
            <motion.div
              key={categoryKey}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: blockIndex * 0.05, duration: 0.5 }}
            >
              {/* Category header */}
              <div className="flex items-baseline justify-between mb-6 border-b pb-3"
                   style={{ borderColor: "rgba(45, 90, 39, 0.15)" }}>
                <h3
                  className="font-serif-display text-2xl md:text-3xl flex items-center gap-3"
                  style={{ color: "var(--color-primary)" }}
                >
                  <span aria-hidden>{meta.emoji}</span>
                  <span>{meta.label}</span>
                </h3>
                <a
                  href={JOTFORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-assistant text-xs md:text-sm font-semibold hover:underline whitespace-nowrap"
                  style={{ color: "var(--color-secondary)" }}
                >
                  כל ה{meta.label} ←
                </a>
              </div>

              {/* Cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant="full"
                    href={JOTFORM_URL}
                    showPrice={false}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <motion.div
        className="flex justify-center mt-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <a
          href={JOTFORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-assistant text-base md:text-lg font-bold px-10 py-4 rounded-full text-white shadow-organic transition-all duration-300 hover:-translate-y-0.5"
          style={{
            background:
              "linear-gradient(135deg, var(--color-primary) 0%, var(--color-leaf-green) 100%)",
          }}
        >
          ראו את כל המוצרים בטופס ההזמנה ↖
        </a>
      </motion.div>
    </section>
  );
}
