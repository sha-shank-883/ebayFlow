import { marketingConfig } from "@/config/marketing";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function WebSiteJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: marketingConfig.name,
        url: marketingConfig.url,
        description: marketingConfig.description,
      }}
    />
  );
}

export function SoftwareApplicationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: marketingConfig.name,
        operatingSystem: "Web",
        applicationCategory: "BusinessApplication",
        description: marketingConfig.description,
        url: marketingConfig.url,
      }}
    />
  );
}

export function FAQPageJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: marketingConfig.name,
        url: marketingConfig.url,
        logo: "https://hrmspro.online/favicon.svg",
        email: marketingConfig.contact.email,
        ...(marketingConfig.contact.phone
          ? { telephone: marketingConfig.contact.phone }
          : {}),
        address: {
          "@type": "PostalAddress",
          streetAddress: marketingConfig.contact.address.line1,
          addressLocality: marketingConfig.contact.address.city,
          addressCountry: marketingConfig.contact.address.country,
        },
      }}
    />
  );
}

export function ProductJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: `${marketingConfig.name} HR Platform`,
        description: marketingConfig.description,
        brand: {
          "@type": "Brand",
          name: marketingConfig.name,
        },
      }}
    />
  );
}
