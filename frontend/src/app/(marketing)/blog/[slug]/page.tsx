import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";

export default function BlogPostPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container px-4 pb-24 pt-32">
        <section className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Article not available here
          </h1>
          <p className="mt-5 text-muted-foreground">
            For current HRMS Pro articles, visit the official blog.
          </p>
          <div className="mt-8 flex justify-center gap-5">
            <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 dark:text-green-300">
              <ArrowLeft className="h-4 w-4" />
              Back to resources
            </Link>
            <a href="https://hrmspro.online/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 dark:text-green-300">
              Official blog
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
