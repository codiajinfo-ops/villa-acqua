import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import { ThemeManager } from "@/components/ThemeManager";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { PrivacyToggle } from "@/components/PrivacyToggle";
import { OrderListDrawer } from "@/components/OrderListDrawer";
import "./globals.css";
import { APP_CONTENT } from "@/data/content";
import { BUSINESS_CONFIG } from "@/config/business";

export const viewport: Viewport = {
  themeColor: "#1e3a8a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nuevapecora.es"), // Adjusted to a placeholder domain or real one if known
  title: {
    default: APP_CONTENT.meta.title,
    template: `%s | ${BUSINESS_CONFIG.brandName}`,
  },
  description: APP_CONTENT.meta.description,
  keywords: BUSINESS_CONFIG.seo.keywords,
  authors: [
    {
      name: BUSINESS_CONFIG.developer.name,
      url: BUSINESS_CONFIG.developer.website,
    },
  ],
  creator: BUSINESS_CONFIG.developer.name,
  publisher: BUSINESS_CONFIG.brandName,
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: APP_CONTENT.meta.title,
    description: APP_CONTENT.meta.description,
    url: "/",
    siteName: BUSINESS_CONFIG.brandName,
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-image.png", // Fallback OG image
        width: 1200,
        height: 630,
        alt: BUSINESS_CONFIG.brandName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: APP_CONTENT.meta.title,
    description: APP_CONTENT.meta.description,
    images: ["/og-image.png"],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BUSINESS_CONFIG.brandName,
    image: "https://nuevapecora.es/hero.png",
    "@id": "https://nuevapecora.es",
    url: "https://nuevapecora.es",
    telephone: BUSINESS_CONFIG.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_CONFIG.address.street,
      addressLocality: BUSINESS_CONFIG.address.city.split(",")[0].trim(),
      addressRegion:
        BUSINESS_CONFIG.address.city.split(",")[1]?.trim() || "Madrid",
      postalCode: BUSINESS_CONFIG.address.zip,
      addressCountry: "ES",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 40.2676, // Approximate for Arroyomolinos, should be refined if possible
      longitude: -3.9189,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "08:00",
        closes: "23:59",
      },
    ],
    servesCuisine: ["Spanish", "Mediterranean", "Premium Meat"],
    priceRange: "€€",
  };

  return (
    <html lang="es" className="light scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg-light dark:bg-bg-dark text-text-primary-light dark:text-gray-100 font-sans antialiased">
        <Providers>
          <ThemeManager />
          <Header />
          {children}
          <Footer />
          <FloatingCTA />
          <WhatsAppCTA />
          <PrivacyToggle />
          <OrderListDrawer />
        </Providers>
      </body>
    </html>
  );
}
