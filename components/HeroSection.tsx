"use client";

import { motion } from "framer-motion";
import { ProductCard } from "./ProductCard";
import { productById } from "@/lib/products";
import { JOTFORM_URL, WHATSAPP_URL } from "@/lib/links";
import { assetUrl } from "@/lib/assetUrl";

const STRIP_PRODUCT_IDS = [
  "red-velvet-lulu",
  "tiramisu-pistachio-bar-lulu",
  "burekas-cheese-galit",
];

export function HeroSection() {
  const stripProducts = STRIP_PRODUCT_IDS
    .map((id) => productById(id))
    .filter((p): p is NonNullable<ReturnType<typeof productById>> => Boolean(p));

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 text-center organic-gradient pt-24 pb-20"
    >
      {/* Organic background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], x: [0, -30, 0], y: [0, 50, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto w-full">
        {/* Brand logo — hero centerpiece */}
        <motion.img
          src={assetUrl("/brand/logo.png")}
          alt="קפואים מהבית"
          width={520}
          height={312}
          className="mx-auto mb-4 h-32 md:h-40 w-auto drop-shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />

        {/* Tiny tagline */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="h-px w-10 bg-primary/30" />
          <span className="font-assistant text-[12px] tracking-wide uppercase text-primary font-semibold">
            ❄ יצרנים קטנים ❄ כחול־לבן ❄ איכות ❄
          </span>
          <span className="h-px w-10 bg-primary/30" />
        </motion.div>

        {/* Headline (serif) */}
        <motion.h1
          className="font-serif-display text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 text-foreground"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          סוף סוף פינוק שאפשר
          <br />
          <span style={{ color: "var(--color-primary)" }}>
            לאכול בלב שקט.
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          className="text-foreground/70 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto font-assistant"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          עוגות, פסי קיטו ומאפים בעבודת יד - ללא סוכר, ללא קמח, טעם של פעם.
        </motion.p>

        {/* CTA pair */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-16"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a
            href={JOTFORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-assistant text-base md:text-lg font-bold px-10 py-4 rounded-full text-white shadow-organic w-full sm:w-auto text-center transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background:
                "linear-gradient(135deg, var(--color-primary) 0%, var(--color-leaf-green) 100%)",
            }}
          >
            הזמינו עכשיו בטופס ↗
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-assistant text-base md:text-lg font-bold px-10 py-4 rounded-full w-full sm:w-auto text-center bg-transparent transition-all duration-300 hover:bg-primary/5"
            style={{
              color: "var(--color-primary)",
              border: "1.5px solid var(--color-primary)",
            }}
          >
            שלחו הודעה בוואטסאפ ←
          </a>
        </motion.div>

        {/* Floating product strip — scrolls to #products on click */}
        <motion.div
          className="grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
        >
          {stripProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="mini"
              href="#products"
              target="_self"
              eager
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
