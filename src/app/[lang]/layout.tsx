import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { CursorFollower } from "@/components/ui/CursorFollower";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { htmlLang, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { fontVariables } from "@/lib/fonts";
import { buildMetadata } from "@/lib/seo";
import { themeColors } from "@/lib/theme-colors";
import { themeScript } from "@/lib/theme-script";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return buildMetadata(lang, getDictionary(lang));
}

export const viewport: Viewport = {
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: themeColors.light.background,
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: themeColors.dark.background,
    },
  ],
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);

  return (
    <html
      lang={htmlLang[lang]}
      data-scroll-behavior="smooth"
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top" className="min-h-dvh">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 print:hidden"
        >
          {dict.a11y.skipToContent}
        </a>
        <Header locale={lang} dict={dict} />
        {children}
        <Footer dict={dict} />
        <RevealObserver />
        <CursorFollower />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
