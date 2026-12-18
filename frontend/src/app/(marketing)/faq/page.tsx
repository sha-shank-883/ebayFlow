"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { CTASection } from "@/components/marketing/CTASection";
import { marketingConfig } from "@/config/marketing";

export default function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container px-4 pb-20 pt-32">
        <section className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
            HRMS Pro Help
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Frequently asked questions
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            Answers about the HRMS Pro platform and its published pricing.
          </p>
        </section>
        <section className="mx-auto mt-14 max-w-3xl space-y-3">
          {marketingConfig.faqPage.categories.flatMap((category) =>
            category.questions.map((item) => (
              <article key={item.q} className="rounded-2xl border border-border bg-card/60">
                <button
                  type="button"
                  aria-expanded={openQuestion === item.q}
                  onClick={() =>
                    setOpenQuestion(openQuestion === item.q ? null : item.q)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-foreground"
                >
                  {item.q}
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
                      openQuestion === item.q ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openQuestion === item.q && (
                  <p className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                )}
              </article>
            )),
          )}
        </section>
      </main>
      <CTASection />
      <Footer />
    </div>
  );
}
