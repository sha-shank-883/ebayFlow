import type { Metadata } from "next";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { Footer } from "@/components/marketing/Footer";
import { marketingConfig } from "@/config/marketing";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact HRMS Pro by email or visit the team in Sector 4, Noida.",
};

export default function ContactPage() {
  const address = [
    marketingConfig.contact.address.line1,
    marketingConfig.contact.address.city,
    marketingConfig.contact.address.postcode,
    marketingConfig.contact.address.country,
  ]
    .filter(Boolean)
    .join(", ");

  const contactDetails = [
    {
      label: "Email Us",
      value: marketingConfig.contact.email,
      href: `mailto:${marketingConfig.contact.email}`,
      icon: Mail,
    },
    ...(marketingConfig.contact.phone
      ? [
          {
            label: "Call Us",
            value: marketingConfig.contact.phone,
            href: `tel:${marketingConfig.contact.phone}`,
            icon: Phone,
          },
        ]
      : []),
    {
      label: "Office Location",
      value: address,
      icon: MapPin,
    },
    {
      label: "Response Time",
      value: marketingConfig.contact.responseTime,
      icon: Clock3,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container px-4 pb-24 pt-32">
        <section className="mx-auto max-w-5xl text-center">
          <p className="mb-5 text-sm font-bold uppercase tracking-widest text-green-700 dark:text-green-300">
            Contact HRMS Pro
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Get in touch
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            We would love to hear from you. Our team typically responds within
            24 business hours.
          </p>
          <div className="mt-12 grid gap-4 text-left sm:grid-cols-2">
            {contactDetails.map((detail) => {
              const Icon = detail.icon;
              const content = (
                <>
                  <Icon className="mt-1 h-5 w-5 shrink-0 text-green-600" />
                  <span>
                    <span className="block text-sm text-muted-foreground">
                      {detail.label}
                    </span>
                    <span className="mt-1 block font-medium text-foreground">
                      {detail.value}
                    </span>
                  </span>
                </>
              );

              return detail.href ? (
                <a
                  key={detail.label}
                  href={detail.href}
                  className="flex gap-3 rounded-xl border border-border bg-card px-5 py-4 hover:border-green-500/40"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={detail.label}
                  className="flex gap-3 rounded-xl border border-border bg-card px-5 py-4"
                >
                  {content}
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://hrmspro.online/contact"
              className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
            >
              Send us a message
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
