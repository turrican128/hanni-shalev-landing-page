import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { AboutHani } from "@/components/AboutHani";
import { ProblemSection } from "@/components/ProblemSection";
import { ProductsSection } from "@/components/ProductsSection";
import { WhyUsSection } from "@/components/WhyUsSection";
import { Testimonials } from "@/components/Testimonials";
import { OrderCTA } from "@/components/OrderCTA";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutHani />
        <ProblemSection />
        <ProductsSection />
        <WhyUsSection />
        <Testimonials />
        <OrderCTA />
      </main>
      <SiteFooter />
    </>
  );
}
