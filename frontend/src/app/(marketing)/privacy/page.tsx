import { ExternalLink } from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container px-4 pb-24 pt-32">
        <section className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-5 text-muted-foreground">
            Read the current HRMS Pro privacy policy on the official website.
          </p>
          <a
            href="https://hrmspro.online/privacy"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
          >
            Open HRMS Pro Privacy Policy
            <ExternalLink className="h-4 w-4" />
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
