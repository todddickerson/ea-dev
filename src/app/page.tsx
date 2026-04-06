import { StarField } from "@/components/star-field";
import { HeroSection } from "@/components/hero-section";
import { WhatIBuild } from "@/components/what-i-build";
import { HowIWork } from "@/components/how-i-work";
import { Takes } from "@/components/takes";
import { StartOneCta } from "@/components/start-one-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <StarField />
      <HeroSection />
      <WhatIBuild />
      <HowIWork />
      <Takes />
      <StartOneCta />
      <Footer />
    </main>
  );
}
