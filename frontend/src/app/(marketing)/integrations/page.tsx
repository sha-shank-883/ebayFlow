import { BarChart3, Clock, Code, FileText, Link2, Mail } from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { CTASection } from "@/components/marketing/CTASection";
import { marketingConfig } from "@/config/marketing";

const iconMap = { BarChart3, Clock, Code, FileText, Link2, Mail };

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="container px-4 py-16 md:py-24">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
              APIs & Integrations
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
              Connect your HR workflows
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              HRMS Pro’s published integration options include APIs, webhooks, data exports, email, biometric device connections, and analytics tools.
            </p>
          </div>

          <div className="space-y-14">
            {marketingConfig.integrationsPage.categories.map((category) => (
              <section key={category.title}>
                <h2 className="mb-6 text-2xl font-bold text-foreground">
                  {category.title}
                </h2>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item) => {
                    const Icon = iconMap[item.icon as keyof typeof iconMap] || Code;
                    return (
                      <article
                        key={item.name}
                        className="rounded-2xl border border-border bg-card/60 p-7"
                      >
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-green-700 dark:text-green-300">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-bold text-foreground">{item.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                        <ul className="mt-5 space-y-2">
                          {item.features.map((feature) => (
                            <li key={feature} className="text-xs font-medium text-foreground/70">
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
