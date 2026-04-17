import type { Metadata } from "next";
import "./globals.css";

const siteName = "Mocasa Wellness Center";
const siteUrl = "https://mocasawc.com";
const description =
  "Miami med spa offering injectables, Botox, dermal fillers, laser treatments, medical weight loss, and IV therapy. Led by board-certified physicians and nurse practitioners. Located near Miami International Airport. Bilingual English & Spanish.";

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description,
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    siteName,
    title: siteName,
    description,
    url: siteUrl,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description,
  },
  alternates: {
    canonical: siteUrl,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: siteName,
  description,
  url: siteUrl,
  telephone: "+17865348535",
  address: {
    "@type": "PostalAddress",
    streetAddress: "330 SW 27th Ave, Suite 506",
    addressLocality: "Miami",
    addressRegion: "FL",
    postalCode: "33135",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.7666,
    longitude: -80.2376,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "16:00",
    },
  ],
  priceRange: "$$",
  currenciesAccepted: "USD",
  paymentAccepted: "Cash, Credit Card",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
