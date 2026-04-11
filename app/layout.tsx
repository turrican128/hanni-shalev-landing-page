import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "קפואים מהבית | אוכל בריא, ללא סוכר וקיטו",
  description: "הדרך הטעימה והבריאה ביותר לאכול. מאכלים קפואים ביתיים, ללא סוכר, דלי פחמימות ומתאימים לתזונה קיטו.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Assistant:wght@300;400;600;700;800&family=Frank+Ruhl+Libre:wght@500;700;900&family=Heebo:wght@300;400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-white antialiased font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
