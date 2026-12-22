import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/lib/site-config";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Tanah Origin Indonesia | Indonesian Commodity Sourcing Partner",
    template: "%s | Tanah Origin Indonesia",
  },
  description:
    "From Indonesian soil to your port. Direct sourcing and verification partner for Indonesian vanilla beans, natural rubber, cane molasses, and coconut shell charcoal briquettes.",
  keywords: [
    "Indonesia commodity sourcing partner",
    "Indonesian vanilla beans supplier",
    "Indonesian natural rubber SIR 20 export",
    "Indonesian cane molasses supplier",
    "coconut shell charcoal briquettes Indonesia",
    "Tanah Origin Indonesia",
  ],
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: "Tanah Origin Indonesia | Verified Indonesian Commodities",
    description:
      "From Indonesian soil to your port. Direct sourcing, batch QC, and export compliance for global industrial buyers.",
    images: [
      {
        url: "/brand/tanah-origin-logo.png",
        width: 1200,
        height: 1200,
        alt: "Tanah Origin Indonesia Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tanah Origin Indonesia | Verified Indonesian Commodities",
    description: "From Indonesian soil to your port.",
    images: ["/brand/tanah-origin-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/brand/tanah-origin-logo.png`,
    slogan: siteConfig.tagline,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressCountry: "ID",
      addressLocality: siteConfig.officeLocation,
    },
  };

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-[2px] focus:bg-[var(--surface-navy)] focus:text-[var(--ink-on-dark)] focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />

        {siteConfig.gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${siteConfig.gaMeasurementId}');`}
            </Script>
          </>
        )}

        {siteConfig.plausibleDomain && (
          <Script
            defer
            data-domain={siteConfig.plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}

        <LanguageProvider>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
