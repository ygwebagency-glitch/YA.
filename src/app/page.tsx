import ContactCTA from "@/features/contact/ContactCTA";
import FAQ from "@/features/faq/FAQ";
import Testimonials from "@/features/testimonials/Testimonials";
import { Skills } from "@/features/skills";
import { Work } from "@/features/work";
import JsonLd from "@/lib/seo/JsonLd";
import { getHomeStructuredData } from "@/lib/seo/structured-data";
import { Services } from "@/features/services";
import { About } from "@/features/about";
import { Hero } from "@/features/hero";
import PlatformExpertise from "@/features/homepage/PlatformExpertise";

export default function HomePage() {
  return (
    <main id="main-content">
      <JsonLd data={getHomeStructuredData()} />
      <Hero />
      <PlatformExpertise />
      <About />
      <Services />
      <Work />
      <Skills />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </main>
  );
}



