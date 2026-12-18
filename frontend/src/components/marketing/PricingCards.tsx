import { Check, Shield, Sparkles, Users } from "lucide-react";
import { marketingConfig } from "@/config/marketing";

const icons = [Users, Sparkles, Shield];

export function PricingCards() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-background py-24 md:py-32">
      <div className="container relative z-10 px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
            {marketingConfig.pricing.section.badge}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {marketingConfig.pricing.section.title}{" "}
            <span className="text-green-600">
              {marketingConfig.pricing.section.titleAccent}
            </span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            {marketingConfig.pricing.section.description}
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {marketingConfig.pricing.monthly.map((plan, index) => {
            const Icon = icons[index];
            const isEnterprise = plan.name === "Enterprise";
            return (
              <article
                key={plan.name}
                className={`relative flex flex-col rounded-3xl border p-8 ${
                  plan.isPopular
                    ? "border-green-500/60 bg-green-500/5 shadow-xl shadow-green-900/5"
                    : "border-border bg-card/60"
                }`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-green-600 px-4 py-1 text-xs font-bold text-white">
                    Popular
                  </span>
                )}
                <div className="mb-6 flex items-center gap-3">
                  <Icon className="h-5 w-5 text-green-600" />
                  <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                </div>
                <p className="min-h-12 text-sm leading-relaxed text-muted-foreground">
                  {plan.description}
                </p>
                <div className="my-7">
                  <span className="text-4xl font-black tracking-tight text-foreground">
                    {plan.price}
                  </span>
                  {plan.unit && (
                    <span className="ml-2 text-sm text-muted-foreground">
                      {plan.unit}
                    </span>
                  )}
                </div>
                <ul className="mb-8 flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-foreground/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="https://hrmspro.online/demo"
                  className={`inline-flex h-12 items-center justify-center rounded-xl px-5 text-sm font-semibold ${
                    plan.isPopular
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "border border-border text-foreground hover:bg-muted"
                  }`}
                >
                  {isEnterprise ? "Contact Sales" : "Get a Free Demo"}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
