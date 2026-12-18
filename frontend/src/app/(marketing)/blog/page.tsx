import type { Metadata } from "next";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { BlogHighlights } from "@/components/marketing/BlogHighlights";

export const metadata: Metadata = {
  title: "HR Insights & Guides",
  description:
    "Explore HRMS Pro articles on payroll automation, employee onboarding, and workforce attendance.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <BlogHighlights isPage />
      </main>
      <Footer />
    </div>
  );
}
