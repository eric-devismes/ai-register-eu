import type { Metadata } from "next";
import { Merriweather, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import CookieConsent from "@/components/ui/CookieConsent";

// Self-hosted via next/font: no runtime request to Google (GDPR-friendly).
// latin-ext covers all currently active locales; add "greek"/"cyrillic"
// subsets when activating el/bg.
const merriweather = Merriweather({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
  variable: "--font-merriweather",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://vendorscope.eu"),
  title: {
    default: "VendorScope — AI Intelligence for European Decision-Makers",
    template: "%s | VendorScope",
  },
  description:
    "Search, compare, and evaluate AI tools rated for European enterprises. GDPR compliance, AI Act readiness, data sovereignty, and multilingual quality scores.",
  keywords: [
    "AI tools Europe",
    "EU AI Act compliance",
    "GDPR AI tools",
    "AI vendor comparison",
    "European AI database",
    "AI compliance ratings",
  ],
  openGraph: {
    type: "website",
    locale: "en_EU",
    siteName: "VendorScope",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased ${merriweather.variable} ${sourceSans.variable}`}>
      <head>
        {/* Plausible Analytics — replace YOUR_DOMAIN with your domain when ready */}
        {process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN && (
          <script
            defer
            data-domain={process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
          />
        )}
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
