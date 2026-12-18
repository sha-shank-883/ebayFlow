import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { CTASection } from "@/components/marketing/CTASection";
import { PricingCards } from "@/components/marketing/PricingCards";
import { marketingConfig } from "@/config/marketing";
import { FAQPageJsonLd } from "@/components/marketing/JsonLd";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <FAQPageJsonLd faqs={marketingConfig.pricing.faqs} />
      <Navbar />
      <main className="pt-20">
        <section className="container px-4 py-16 text-center md:py-24">
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            HRMS Pro pricing
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Compare the currently published Starter and Growth rates, or contact the HRMS Pro team for Enterprise pricing.
          </p>
        </section>
        <PricingCards />
        <section className="container max-w-4xl px-4 py-16">
          <h2 className="mb-8 text-center text-3xl font-bold text-foreground">
            Pricing questions
          </h2>
          <div className="space-y-5">
            {marketingConfig.pricing.faqs.map((faq) => (
              <article key={faq.q} className="rounded-2xl border border-border bg-card/60 p-6">
                <h3 className="font-semibold text-foreground">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              </article>
            ))}
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
