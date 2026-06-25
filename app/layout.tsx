import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const SITE_URL = "https://faradaybess.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "FaradayBESS | BESS Malaysia for TNB Maximum Demand & Peak Shaving",
  description:
    "Reduce TNB Maximum Demand charges with FaradayBESS. We help Malaysian commercial and industrial customers audit energy usage, optimize peak demand, and deploy intelligent BESS solutions where they create measurable savings.",
  keywords: [
    "BESS Malaysia",
    "Battery Energy Storage System",
    "TNB Maximum Demand",
    "peak shaving Malaysia",
    "energy audit Malaysia",
    "C&I energy optimization",
  ],
  openGraph: {
    title: "FaradayBESS | BESS Malaysia for TNB Maximum Demand & Peak Shaving",
    description:
      "Audit energy usage, control peak demand, and deploy intelligent Battery Energy Storage Systems where they create measurable savings.",
    url: SITE_URL,
    siteName: "FaradayBESS",
    locale: "en_MY",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FaradayBESS | BESS Malaysia for Peak Shaving",
    description:
      "Cut TNB Maximum Demand charges with intelligent BESS peak shaving.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0B0D",
  width: "device-width",
  initialScale: 1,
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FaradayBESS",
  url: SITE_URL,
  description:
    "Malaysian C&I energy optimization company helping businesses audit energy usage, control TNB Maximum Demand charges, and deploy Battery Energy Storage Systems where they create measurable savings.",
  areaServed: { "@type": "Country", name: "Malaysia" },
  knowsAbout: [
    "Battery Energy Storage Systems",
    "Peak shaving",
    "TNB Maximum Demand charges",
    "Energy audit",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-ink text-snow">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
