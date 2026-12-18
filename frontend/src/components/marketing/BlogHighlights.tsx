import { ArrowUpRight, CalendarDays } from "lucide-react";
import { marketingConfig } from "@/config/marketing";

export function BlogHighlights({ isPage = false }: { isPage?: boolean }) {
  const Heading = isPage ? "h1" : "h2";

  return (
    <section className="container px-4 py-24 md:py-32">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
          HRMS Pro Blog
        </p>
        <Heading className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
          Practical insights for modern HR teams
        </Heading>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Explore guides on payroll, employee onboarding, and workforce
          attendance from the HRMS Pro team.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {marketingConfig.blogPosts.map((post) => (
          <a
            key={post.href}
            href={post.href}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full flex-col rounded-2xl border border-border bg-card/70 p-6 transition-colors hover:border-green-500/40"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-700 dark:text-green-300">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="h-3.5 w-3.5" />
                {post.date}
              </span>
            </div>
            <h3 className="text-xl font-semibold leading-snug text-foreground">
              {post.title}
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-green-700 dark:text-green-300">
              Read article
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
        ))}
      </div>

      <div className="mt-9 text-center">
        <a
          href="https://hrmspro.online/blog"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 font-semibold text-foreground transition-colors hover:bg-muted"
        >
          View all articles
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
