import { AboutSection } from "@/components/AboutSection";
import { BusinessCapabilities } from "@/components/BusinessCapabilities";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Industries } from "@/components/Industries";
import { Navbar } from "@/components/Navbar";
import { ProductRange } from "@/components/ProductRange";
import { TeamSection } from "@/components/TeamSection";
import { WhyHornvin } from "@/components/WhyHornvin";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-w-0 flex-1">
        <Hero />
        <AboutSection />
        <BusinessCapabilities />
        <ProductRange />
        <WhyHornvin />
        <TeamSection />
        <Industries />
      </main>
      <Footer />
    </>
  );
}
