import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { marketingConfig } from "@/config/marketing";

export function CTASection() {
  const cta = marketingConfig.ctaSection;

  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container px-4">
        <div className="mx-auto max-w-5xl rounded-3xl border border-green-500/20 bg-green-500/5 px-8 py-14 text-center md:px-16">
          <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
            {cta.badge}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {cta.title}{" "}
            <span className="text-green-600">{cta.titleAccent}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {cta.description}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://hrmspro.online/demo"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-green-600 px-7 font-semibold text-white hover:bg-green-700"
            >
              {cta.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/features"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-border px-7 font-semibold text-foreground hover:bg-muted"
            >
              {cta.secondaryCta}
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground">
            {cta.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
