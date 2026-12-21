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
import { ArrowRight } from "lucide-react";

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
        <section className="relative overflow-hidden border-b border-border/70">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.12),transparent_35%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.10),transparent_30%)]" />
          <div className="container relative mx-auto max-w-7xl px-4 py-16 text-center md:py-24">
            <p className="mx-auto mb-5 w-fit rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-green-700 dark:text-green-300">
              HRMS Pro Capabilities
            </p>
            <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-6xl">
              HR and payroll workflows,{" "}
              <span className="text-green-600">connected</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Explore the core modules in HRMS Pro, from employee management and payroll to attendance, performance, and hiring.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="https://hrmspro.online/demo"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-green-600 px-7 font-semibold text-white shadow-lg shadow-green-600/15 transition-colors hover:bg-green-700"
              >
                Get a Free Demo
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#feature-plan"
                className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background px-7 font-semibold text-foreground transition-colors hover:bg-muted"
              >
                Compare plans
              </a>
            </div>
          </div>
        </section>

        <section className="container mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="space-y-20 md:space-y-24">
            {marketingConfig.featurePage.sections.map((section, sectionIndex) => {
              const SectionIcon = iconMap[section.icon as keyof typeof iconMap] || Sparkles;
              return (
                <section key={section.id} id={section.id} className="scroll-mt-28">
                  <div className="mb-8 grid gap-5 rounded-3xl border border-border/80 bg-card/70 p-6 md:grid-cols-[1fr_auto] md:items-center md:p-8">
                    <div className="flex items-start gap-4 md:gap-5">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-500/10 text-green-700 ring-1 ring-inset ring-green-500/15 dark:text-green-300">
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
                    <span className="hidden rounded-full border border-border px-4 py-2 text-sm font-semibold text-muted-foreground md:block">
                      0{sectionIndex + 1}
                    </span>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {section.features.map((feature) => {
                      const FeatureIcon = iconMap[feature.icon as keyof typeof iconMap] || CheckCircle;
                      return (
                        <article key={feature.title} className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-500/40 hover:shadow-lg">
                          <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-green-500/10 text-green-600 transition-colors group-hover:bg-green-600 group-hover:text-white">
                            <FeatureIcon className="h-5 w-5" />
                          </span>
                          <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">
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

          <section id="feature-plan" className="scroll-mt-28 mt-24 rounded-3xl border border-border bg-muted/20 p-4 md:p-8">
            <h2 className="mb-3 text-center text-3xl font-bold tracking-tight text-foreground">
              Published plan features
            </h2>
            <p className="mb-8 text-center text-muted-foreground">
              See the plan comparison on the pricing page.
            </p>
            <div className="mx-auto max-w-5xl overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
              <table className="w-full min-w-[620px] text-left">
                <thead className="bg-muted/50">
                  <tr>
                    {marketingConfig.featurePage.comparison.headers.map((header) => (
                      <th key={header} className="border-b border-border px-5 py-4 text-sm font-semibold text-foreground">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {marketingConfig.featurePage.comparison.rows.map((row) => (
                    <tr key={row[0]} className="transition-colors hover:bg-green-500/[0.04]">
                      {row.map((cell, index) => (
                        <td key={`${row[0]}-${index}`} className={`px-5 py-4 text-sm ${index === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}>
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
