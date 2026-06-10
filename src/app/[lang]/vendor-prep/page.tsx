/**
 * Vendor Meeting Prep Page
 *
 * URL: /[lang]/vendor-prep
 *
 * Tier-gated: Free users see a blurred preview with upgrade CTA.
 * Pro/Enterprise users get the full interactive prep generator.
 */

export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getEffectiveTier } from "@/lib/tier-access";
import { getDictionary, getPageMetadata, type Locale, isValidLocale } from "@/lib/i18n";
import { prisma } from "@/lib/db";
import { VendorPrepClient } from "./VendorPrepClient";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : "en";
  return getPageMetadata(locale as Locale, "vendorPrep", "/vendor-prep");
}

export default async function VendorPrepPage({ params }: PageProps) {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : "en";
  const dict = await getDictionary(locale as Locale);
  const t = (key: string) => {
    const [section, ...rest] = key.split(".");
    const field = rest.join(".");
    return dict?.[section]?.[field] || key;
  };

  const tier = await getEffectiveTier();

  // Fetch systems list for the dropdown (lightweight — only slug, vendor, name)
  const systems = await prisma.aISystem.findMany({
    where: { status: "active" },
    orderBy: [{ vendor: "asc" }, { name: "asc" }],
    select: { slug: true, vendor: true, name: true },
  });

  return (
    <>
      <Header />
      <main className="flex-1 bg-gray-50 min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#0d1b3e] to-[#003399] text-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-blue-200">
                {t("vendorPrep.badge")}
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl font-serif">
                {t("vendorPrep.heroTitle")}
              </h1>
              <p className="mt-2 text-sm font-medium text-blue-200/80 tracking-wide uppercase">
                {t("vendorPrep.heroSubLabel")}
              </p>
              <p className="mt-4 text-lg text-blue-100 max-w-2xl">
                {t("vendorPrep.heroSubtitle")}
              </p>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <VendorPrepClient tier={tier} systems={systems} />
        </div>
      </main>
      <Footer />
    </>
  );
}
