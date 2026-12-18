import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { marketingConfig } from "@/config/marketing";

const groupLabels: Record<string, string> = {
  platform: "Platform",
  engine: "Resources",
  company: "Company",
  compliance: "Legal",
};

export function Footer() {
  const groups = marketingConfig.footer.links;
  const address = [
    marketingConfig.contact.address.line1,
    marketingConfig.contact.address.city,
    marketingConfig.contact.address.postcode,
    marketingConfig.contact.address.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">
      <div className="container relative z-10 px-4 py-16">
        <div className="mb-14 grid grid-cols-2 gap-10 md:grid-cols-6">
          <div className="col-span-2">
            <Link href="/" className="mb-5 inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-sm font-black text-white">
                H
              </span>
              <span className="text-2xl font-black tracking-tight text-foreground">
                HRMS <span className="text-green-600">Pro</span>
              </span>
            </Link>
            <p className="mb-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {marketingConfig.footer.description}
            </p>
            <div className="space-y-3">
              <a
                href={`mailto:${marketingConfig.contact.email}`}
                className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-green-700 dark:hover:text-green-300"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {marketingConfig.contact.email}
              </a>
              {marketingConfig.contact.phone && (
                <a
                  href={`tel:${marketingConfig.contact.phone}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-green-700 dark:hover:text-green-300"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {marketingConfig.contact.phone}
                </a>
              )}
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                {address}
              </p>
            </div>
          </div>

          {Object.entries(groups).map(([group, links]) => (
            <nav key={group} aria-label={groupLabels[group]}>
              <h2 className="mb-5 text-xs font-bold uppercase tracking-widest text-foreground">
                {groupLabels[group]}
              </h2>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-green-700 dark:hover:text-green-300"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mb-8 rounded-xl border border-border bg-muted/20 px-5 py-4 text-sm text-muted-foreground">
          Interested in acquiring <span className="font-semibold text-foreground">ebayflow.com</span>?{" "}
          <Link
            href="/domain-for-sale"
            className="font-semibold text-green-700 underline-offset-4 hover:underline dark:text-green-300"
          >
            View domain information
          </Link>
        </div>

        <div className="border-t border-border pt-6 text-center text-xs font-medium text-muted-foreground">
          {marketingConfig.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
