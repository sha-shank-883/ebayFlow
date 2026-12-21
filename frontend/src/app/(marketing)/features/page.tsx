import {
  BarChart3,
  CalendarDays,
  CheckCircle,
  Clock,
  FileText,
  MessageSquare,
  Sparkles,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { CTASection } from "@/components/marketing/CTASection";
import { marketingConfig } from "@/config/marketing";

const iconMap = {
  Users,
  Wallet,
  CalendarDays,
  Sparkles,
  BarChart3,
  UserPlus,
  FileText,
  Clock,
  CheckCircle,
  MessageSquare,
};

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="container max-w-7xl px-4 py-16 md:py-24">
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
              HRMS Pro Capabilities
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
              HR and payroll workflows, connected
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Explore the core modules in HRMS Pro, from employee management and payroll to attendance, performance, and hiring.
            </p>
          </div>

          <div className="space-y-16">
            {marketingConfig.featurePage.sections.map((section) => {
              const SectionIcon = iconMap[section.icon as keyof typeof iconMap] || Sparkles;
              return (
                <section key={section.id} id={section.id}>
                  <div className="mb-8 flex items-start gap-4 md:gap-5">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-500/10 text-green-700 dark:text-green-300">
                      <SectionIcon className="h-7 w-7" />
                    </span>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground md:text-3xl">
                        {section.title}
                      </h2>
                      <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                        {section.description}
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {section.features.map((feature) => {
                      const FeatureIcon = iconMap[feature.icon as keyof typeof iconMap] || CheckCircle;
                      return (
                        <article key={feature.title} className="h-full rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-green-500/40">
                          <FeatureIcon className="mb-4 h-6 w-6 text-green-600" />
                          <h3 className="font-semibold text-foreground">{feature.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {feature.description}
                          </p>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          <section className="mt-24">
            <h2 className="mb-3 text-center text-3xl font-bold text-foreground">
              Published plan features
            </h2>
            <p className="mb-10 text-center text-muted-foreground">
              See the plan comparison on the pricing page.
            </p>
            <div className="mx-auto max-w-5xl overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[600px] text-left">
                <thead className="bg-muted/50">
                  <tr>
                    {marketingConfig.featurePage.comparison.headers.map((header) => (
                      <th key={header} className="px-5 py-4 text-sm font-semibold text-foreground">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {marketingConfig.featurePage.comparison.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) => (
                        <td key={`${row[0]}-${index}`} className="px-5 py-4 text-sm text-muted-foreground">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
