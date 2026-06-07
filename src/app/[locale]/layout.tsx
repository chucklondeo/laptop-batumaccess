import type { Metadata } from "next";
import { Inter, Noto_Sans_SC, Noto_Sans_Arabic } from "next/font/google";
import "../globals.css";
import { Providers } from "@/components/providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { InquiryCartButton } from "@/components/inquiry/InquiryCartButton";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, isRTL, type Locale } from "@/i18n/config";

const inter = Inter({ subsets: ["latin", "cyrillic", "latin-ext"], variable: "--font-inter" });
const notoSansSC = Noto_Sans_SC({ subsets: ["simplified-chinese"], weight: ["400", "500", "700"], variable: "--font-noto-sc" });
const notoSansArabic = Noto_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-noto-arabic" });

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return {
    title: {
      default: "Batum Technology — Smart Access Smart Parking",
      template: "%s | Batum Technology",
    },
    description: t("description"),
    keywords: [
      "parking barrier", "access control", "bollard", "LPR camera",
      "parking management", "smart parking", "Batum Technology",
    ],
    openGraph: {
      type: "website",
      siteName: "Batum Technology",
      title: "Batum Technology — Smart Access Smart Parking",
      description: t("description"),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();
  const rtl = isRTL(locale as Locale);

  const fontClass = locale === "zh"
    ? `${notoSansSC.variable} font-noto-sc`
    : locale === "ar"
    ? `${notoSansArabic.variable} font-noto-arabic`
    : inter.variable;

  return (
    <html lang={locale} dir={rtl ? "rtl" : "ltr"} suppressHydrationWarning>
      <body className={`${fontClass} font-sans`}>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <InquiryCartButton />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
