import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { CursorGlow } from "@/components/effects/cursor-glow";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { CapabilitiesSection } from "@/components/sections/capabilities";
import { ProductsSection } from "@/components/sections/products";
import { ProcessSection } from "@/components/sections/process";
import { VisionSection } from "@/components/sections/vision";
import { FounderSection } from "@/components/sections/founder";
import { CtaSection } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main className="relative overflow-hidden bg-[#030712]">
        <HeroSection />
        <AboutSection />
        <CapabilitiesSection />
        <ProductsSection />
        <ProcessSection />
        <VisionSection />
        <FounderSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
