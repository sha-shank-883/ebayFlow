import { CalendarDays, Users } from "lucide-react";
import { marketingConfig } from "@/config/marketing";
import { LeadForm } from "./LeadForm";

export function AuditSection() {
  const section = marketingConfig.audit;

  return (
    <section id="demo" className="bg-background py-20 md:py-28">
      <div className="container grid items-center gap-12 px-4 lg:grid-cols-2">
        <div>
          <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
            {section.badge}
          </p>
          <h2 className="text-3xl font-bold leading-tight text-foreground md:text-5xl">
            {section.title}{" "}
            <span className="text-green-600">{section.titleAccent}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {section.description}
          </p>
          <div className="mt-8 space-y-6">
            {section.features.map((feature, index) => {
              const Icon = index === 0 ? Users : CalendarDays;
              return (
                <div key={feature.title} className="flex gap-4">
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-green-600" />
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}
