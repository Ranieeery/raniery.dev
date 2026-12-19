import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { profile } from "@/content/profile";
import { defaultLocale, htmlLang, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { fontVariables } from "@/lib/fonts";
import { notFoundLocaleScript } from "@/lib/locale-script";
import { themeScript } from "@/lib/theme-script";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 | ${profile.shortName}`,
};

/**
 * One static page serves every unmatched URL, so it carries the message in
 * all languages and an inline script keeps only the visitor's. Without
 * JavaScript, all of them stay visible.
 */
export default function GlobalNotFound() {
  return (
    <html
      lang={htmlLang[defaultLocale]}
      className={fontVariables}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col justify-center">
        <main className="mx-auto w-full max-w-6xl space-y-20 px-5 py-20 sm:px-8">
          {locales.map((locale) => {
            const dict = getDictionary(locale);
            const t = dict.notFound;

            return (
              <div
                key={locale}
                lang={htmlLang[locale]}
                data-not-found={locale}
                suppressHydrationWarning
              >
                <Logo />
                <p className="mt-12 font-mono text-xs font-medium tracking-[0.18em] text-accent-text">
                  404
                </p>
                <h1 className="mt-4 text-[clamp(2.5rem,8vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.03em]">
                  {t.title}
                </h1>
                <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted">
                  {t.lead}
                </p>
                <a
                  href={`/${locale}`}
                  className="mt-10 inline-flex h-12 items-center gap-2 rounded-full bg-accent-text px-6 text-sm font-medium text-on-accent transition-[background-color,transform] duration-200 motion-safe:hover:-translate-y-px hover:bg-accent-strong dark:bg-accent dark:hover:bg-accent-strong"
                >
                  {t.backHome}
                  <Icon name="arrowRight" size={16} />
                </a>
              </div>
            );
          })}
        </main>
        <script dangerouslySetInnerHTML={{ __html: notFoundLocaleScript }} />
      </body>
    </html>
  );
}
