import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "sonner";
import { marketingConfig } from "@/config/marketing";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(marketingConfig.url),
  title: {
    default: "HRMS Pro | Enterprise HR & Payroll Platform",
    template: "%s | HRMS Pro",
  },
  description: marketingConfig.description,
  keywords: [
    "HRMS",
    "HR platform",
    "payroll management",
    "attendance and leave management",
    "performance management",
    "recruitment",
    "AI HR Copilot",
  ],
  authors: [{ name: "HRMS Pro" }],
  creator: "HRMS Pro",
  publisher: "HRMS Pro",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: marketingConfig.url,
    title: "HRMS Pro | Enterprise HR & Payroll Platform",
    description:
      "Manage core HR, payroll, attendance and leave, performance, and recruitment with HRMS Pro and its AI HR Copilot.",
    siteName: "HRMS Pro",
    images: [
      {
        url: marketingConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "HRMS Pro dashboard preview with sample data",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HRMS Pro | Enterprise HR & Payroll Platform",
    description:
      "Manage core HR, payroll, attendance and leave, performance, and recruitment with HRMS Pro and its AI HR Copilot.",
    images: [marketingConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
  alternates: {
    canonical: marketingConfig.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#16a34a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            richColors
            closeButton
            toastOptions={{
              duration: 4000,
              style: {
                borderRadius: "12px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
