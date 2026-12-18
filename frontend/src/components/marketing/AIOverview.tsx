import Link from "next/link";
import {
  BarChart3,
  CalendarDays,
  CheckCircle,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { marketingConfig } from "@/config/marketing";

const iconMap = {
  BarChart3,
  CalendarDays,
  CheckCircle,
  MessageSquare,
};

export function AIOverview() {
  return (
    <section className="border-y border-border bg-muted/20 py-24 md:py-32">
      <div className="container px-4">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-green-700 dark:text-green-300">
            <Sparkles className="h-4 w-4" />
            {marketingConfig.aiSection.badge}
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {marketingConfig.aiSection.title}{" "}
            <span className="text-green-600">
              {marketingConfig.aiSection.titleAccent}
            </span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {marketingConfig.aiSection.description}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {marketingConfig.aiSection.capabilities.map((capability) => {
            const Icon =
              iconMap[capability.icon as keyof typeof iconMap] || Sparkles;

            return (
              <article
                key={capability.title}
                className="rounded-2xl border border-border bg-card/70 p-6 md:p-8"
              >
                <Icon className="mb-5 h-7 w-7 text-green-600" />
                <h3 className="text-lg font-semibold text-foreground">
                  {capability.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {capability.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-9 text-center">
          <Link
            href="/features#ai-copilot"
            className="font-semibold text-green-700 hover:underline dark:text-green-300"
          >
            Explore HRMS Pro AI features
          </Link>
        </div>
      </div>
    </section>
  );
}
