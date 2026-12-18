import { Mail } from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container px-4 pb-24 pt-32">
        <section className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
            Contact HRMS Pro
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Talk with the team
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Contact HRMS Pro for product questions or to request a walkthrough.
          </p>
          <a
            href="mailto:hello@hrmspro.online"
            className="mt-8 inline-flex items-center gap-3 rounded-xl border border-border bg-card px-6 py-4 font-medium text-foreground hover:border-green-500/40"
          >
            <Mail className="h-5 w-5 text-green-600" />
            hello@hrmspro.online
          </a>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://hrmspro.online/contact"
              className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
            >
              Visit HRMS Pro contact page
            </a>
            <a
              href="https://hrmspro.online/demo"
              className="rounded-xl border border-border px-6 py-3 font-semibold text-foreground hover:bg-muted"
            >
              Request a demo
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
