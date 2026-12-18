import { Navbar } from "@/components/marketing/Navbar";
import { Hero } from "@/components/marketing/Hero";
import { Logos } from "@/components/marketing/Logos";
import { Features } from "@/components/marketing/Features";
import { AIOverview } from "@/components/marketing/AIOverview";
import { BlogHighlights } from "@/components/marketing/BlogHighlights";
import { PricingCards } from "@/components/marketing/PricingCards";
import { CTASection } from "@/components/marketing/CTASection";
import { AuditSection } from "@/components/marketing/AuditSection";
import { Footer } from "@/components/marketing/Footer";
import {
  OrganizationJsonLd,
  ProductJsonLd,
  SoftwareApplicationJsonLd,
  WebSiteJsonLd,
} from "@/components/marketing/JsonLd";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <WebSiteJsonLd />
      <SoftwareApplicationJsonLd />
      <OrganizationJsonLd />
      <ProductJsonLd />
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <Features />
        <AIOverview />
        <BlogHighlights />
        <PricingCards />
        <CTASection />
        <AuditSection />
      </main>
      <Footer />
    </div>
  );
}
