import { Hero } from "@/components/Hero";
import { ConceptSection } from "@/components/ConceptSection";
import { LatestProducts } from "@/components/LatestProducts";
import { SEOSection } from "@/components/SEOSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <ConceptSection />
      <LatestProducts />
      <SEOSection />
      <ContactSection />
    </main>
  );
}
