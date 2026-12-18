import { Award, Heart, Target, Users } from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { CTASection } from "@/components/marketing/CTASection";
import { marketingConfig } from "@/config/marketing";

const icons = [Target, Heart, Users, Award];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container px-4 pb-20 pt-32">
        <section className="mx-auto max-w-4xl text-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
            About HRMS Pro
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            HR and payroll, connected
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            HRMS Pro is an enterprise multi-tenant HR and payroll platform covering core HR, attendance and leave, payroll, performance management, recruitment, and AI-assisted HR workflows.
          </p>
        </section>

        <section className="mx-auto mt-20 grid max-w-5xl gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-border bg-card/60 p-8">
            <h2 className="text-2xl font-bold text-foreground">Our focus</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Bring everyday people operations into one platform, helping teams manage employee information and connected HR workflows.
            </p>
          </article>
          <article className="rounded-3xl border border-border bg-card/60 p-8">
            <h2 className="text-2xl font-bold text-foreground">The platform</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              HRMS Pro combines employee management, payroll, attendance and leave, performance reviews, recruitment, and an AI HR Copilot.
            </p>
          </article>
        </section>

        <section className="mx-auto mt-20 max-w-5xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-foreground">
            Product principles
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {marketingConfig.aboutPage.values.map((value, index) => {
              const Icon = icons[index];
              return (
                <article key={value.title} className="rounded-2xl border border-border bg-card/60 p-6 text-center">
                  <Icon className="mx-auto mb-4 h-7 w-7 text-green-600" />
                  <h3 className="font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <CTASection />
      <Footer />
    </div>
  );
}
