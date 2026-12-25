import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aknexus.co"),
  title: "AK Nexus | Your Right-Hand Team for Getting the Work Done",
  description:
    "Flexible monthly execution support for founders, small businesses and agencies: websites, project management, operations, marketing, SEO and customer success. Plans from $1,699/month.",
  keywords:
    "fractional operations support, project management retainer, website support retainer, outsourced execution partner, small business operations, agency white-label delivery",
  authors: [{ name: "AK Nexus" }],
  icons: {
    icon: [
      { url: "/logo-square.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/logo-square.png",
  },
  openGraph: {
    title: "AK Nexus | Your Right-Hand Team for Getting the Work Done",
    description:
      "Flexible monthly execution support for founders, small businesses and agencies: websites, project management, operations, marketing, SEO and customer success. Plans from $1,699/month.",
    url: "https://aknexus.co",
    siteName: "AK Nexus",
    type: "website",
    images: [{ url: "/logo-512.png", width: 512, height: 512, alt: "AK Nexus" }],
  },
};


const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "AK Nexus",
  url: "https://aknexus.co",
  logo: "https://aknexus.co/logo-512.png",
  email: "hello@mail.aknexus.co",
  description:
    "Flexible monthly execution support for founders, small businesses and agencies across websites, project management, business operations, marketing, SEO and customer success.",
  founder: { "@type": "Person", name: "Ayaz Chishti" },
  areaServed: ["US", "CA", "AU", "DE", "AE"],
  priceRange: "$1,699–$7,799+ per month",
};

const GA_ID = "AW-XXXXXXXXXX"; // TODO: Replace with your actual Google Ads ID

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className={inter.className}>
        {/* Google Ads Tag */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <StickyMobileCTA />

      </body>
    </html>
  );
}
