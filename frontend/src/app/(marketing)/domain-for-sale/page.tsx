import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { marketingConfig } from "@/config/marketing";

export const metadata: Metadata = {
  title: "Domain for Sale",
  description:
    "Interested in acquiring ebayflow.com? Contact HRMS Pro to discuss a purchase.",
};

export default function DomainForSalePage() {
  const subject = encodeURIComponent("Domain purchase inquiry: ebayflow.com");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container px-4 pb-24 pt-36">
        <section className="mx-auto max-w-3xl rounded-3xl border border-border bg-card/60 px-6 py-12 text-center md:px-12 md:py-16">
          <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
            Domain opportunity
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Buy this domain
          </h1>
          <p className="mt-5 text-2xl font-semibold text-green-700 dark:text-green-300">
            ebayflow.com
          </p>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            The domain is available for acquisition. Contact us to discuss
            purchase details.
          </p>
          <a
            href={`mailto:${marketingConfig.contact.email}?subject=${subject}`}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700"
          >
            <Mail className="h-5 w-5" />
            Make a purchase inquiry
          </a>
          <p className="mt-4 text-sm text-muted-foreground">
            {marketingConfig.contact.email}
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
