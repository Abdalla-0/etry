import Footer from "@/components/layouts/Footer/Footer";
import Header from "@/components/layouts/Header/Header";
import ReduxProvider from "@/components/shared/providers/ReduxProvider";
import { ThemeProvider } from "@/components/shared/providers/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { Directions, Languages } from "@/constants/enums";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import "@/styles/globals.css";
import { SessionProvider } from "next-auth/react";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Cairo, Nunito, Poppins, Tajawal } from "next/font/google";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const brandName = t("brandName");

  return {
    title: {
      template: `%s | ${brandName}`,
      default: brandName,
    },
    description: t("defaultDescription"),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// arabic fonts
const cairo = Cairo({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-cairo",
});

const tajawal = Tajawal({
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
  variable: "--font-tajawal",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const nunito = Nunito({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-nunito",
});

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={locale === Languages.ARABIC ? Directions.RTL : Directions.LTR}
      suppressHydrationWarning
    >
      <body
        className={cn(
          locale === Languages.ARABIC
            ? `${cairo.variable} ${tajawal.variable}`
            : `${poppins.variable} ${nunito.variable}`,
          locale === Languages.ARABIC && "ar",
          "flex flex-col min-h-screen mb-13 md:mb-0",
        )}
      >
        <ReduxProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <NextIntlClientProvider>
              <SessionProvider>
                <Header />
                <main className="flex-1">{children}</main>
                <Toaster closeButton position="top-center" />
                <Footer />
              </SessionProvider>
            </NextIntlClientProvider>
          </ThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
