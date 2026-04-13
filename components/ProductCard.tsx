"use client";

import type { Product } from "@/lib/products";
import { assetUrl } from "@/lib/assetUrl";

interface ProductCardProps {
  product: Product;
  variant?: "full" | "mini";
  href: string;
  target?: "_blank" | "_self";
  eager?: boolean;
  showPrice?: boolean;
}

export function ProductCard({
  product,
  variant = "full",
  href,
  target = "_blank",
  eager = false,
  showPrice = true,
}: ProductCardProps) {
  const isMini = variant === "mini";
  const rel = target === "_blank" ? "noopener noreferrer" : undefined;
  const hasImage = product.imageFilename !== null;

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className="group block rounded-2xl bg-white border transition-all duration-300 hover:-translate-y-1"
      style={{
        borderColor: "rgba(45, 90, 39, 0.1)",
        fontFamily: "'Heebo', sans-serif",
        boxShadow: "var(--shadow-organic)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--color-primary)";
        e.currentTarget.style.boxShadow = "var(--shadow-organic-lg)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(45, 90, 39, 0.1)";
        e.currentTarget.style.boxShadow = "var(--shadow-organic)";
      }}
    >
      {/* Image area with artisan frame */}
      <div className="relative p-2.5 pb-0">
        {/* Rotated background shape — artisan "hand-placed" feel */}
        <div
          className="absolute inset-2 rounded-xl transition-transform duration-500 group-hover:rotate-0"
          style={{
            background: "linear-gradient(135deg, var(--color-cream) 0%, var(--color-secondary) 20%, var(--color-cream) 100%)",
            transform: "rotate(-2deg)",
            opacity: 0.5,
          }}
          aria-hidden
        />
        <div
          className="relative overflow-hidden rounded-xl flex items-center justify-center"
          style={{
            aspectRatio: isMini ? "1 / 1" : "1 / 1",
            background: "linear-gradient(135deg, #F5F5DC, #E8E4C9)",
            color: "rgba(45, 90, 39, 0.3)",
            fontSize: isMini ? "2.5rem" : "3rem",
            border: "2px solid var(--color-cream)",
            outline: "1px solid rgba(45, 90, 39, 0.12)",
          }}
          aria-hidden={hasImage ? undefined : true}
        >
          {hasImage ? (
            <img
              src={assetUrl(`/products/${product.imageFilename}`)}
              alt={product.name}
              loading={eager ? undefined : "lazy"}
              decoding="async"
              className={`absolute inset-0 h-full w-full ${product.imageFit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-500 group-hover:scale-[1.03]`}
              style={product.imagePosition ? { objectPosition: product.imagePosition } : undefined}
            />
          ) : (
            <>
              <span>{product.emoji}</span>
              <span
                className="font-assistant absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] tracking-wider"
                style={{ color: "rgba(45, 90, 39, 0.5)" }}
              >
                תמונה בקרוב
              </span>
            </>
          )}
        </div>
      </div>

      {/* Body */}
      <div className={isMini ? "p-3 text-center" : "px-4 pt-3 pb-4"}>
        <div
          className={
            isMini
              ? "font-bold text-sm text-foreground mb-1 leading-tight"
              : "font-bold text-base text-foreground mb-1 leading-tight"
          }
          style={{ color: "#2D3436" }}
        >
          {product.name}
        </div>

        {!isMini && product.producer && (
          <div
            className="font-assistant text-[11px] font-semibold tracking-wider uppercase mb-2"
            style={{ color: "var(--color-secondary)" }}
          >
            {product.producer}
          </div>
        )}

        {showPrice && (
          <div
            className="font-black block"
            style={{
              color: "var(--color-primary)",
              fontSize: isMini ? "1.1rem" : "1.35rem",
            }}
          >
            ₪{product.price}
            {product.priceSuffix && (
              <span className="text-xs font-bold me-1">
                {product.priceSuffix}
              </span>
            )}
          </div>
        )}

        {!isMini && product.tags.length > 0 && (
          <div className="flex gap-1.5 mt-2 flex-wrap">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="font-assistant text-[10px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: "rgba(45, 90, 39, 0.08)",
                  color: "var(--color-primary)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}
