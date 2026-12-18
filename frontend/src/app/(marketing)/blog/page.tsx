import { ExternalLink } from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container px-4 pb-24 pt-32">
        <section className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
            HRMS Pro Resources
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Articles and HR insights
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Visit the official HRMS Pro blog for current articles and resources.
          </p>
          <a
            href="https://hrmspro.online/blog"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
          >
            Visit the HRMS Pro blog
            <ExternalLink className="h-4 w-4" />
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
