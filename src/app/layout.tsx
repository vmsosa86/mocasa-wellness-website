import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mocasa Wellness Center",
  description:
    "Modern Next.js rebuild for Mocasa Wellness Center with a cleaner brand presence, stronger local SEO foundations, and CMS-ready content structure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
