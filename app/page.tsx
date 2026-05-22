import { CTASection } from "@/components/dripai/cta-section";
import { Features } from "@/components/dripai/features";
import { Footer } from "@/components/dripai/footer";
import { Hero } from "@/components/dripai/hero";
import { HowItWorks } from "@/components/dripai/how-it-works";
import { Navbar } from "@/components/dripai/navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <CTASection />
      <Footer />
    </>
  );
}
