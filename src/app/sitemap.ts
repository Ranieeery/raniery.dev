import type { MetadataRoute } from "next";
import { caseStudySlugs, siteUrl } from "@/content/profile";
import { defaultLocale, htmlLang, locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", ...caseStudySlugs.map((slug) => `/projects/${slug}`)];
  const lastModified = new Date();

  return routes.flatMap((path) => {
    const languages = Object.fromEntries(
      locales.map((l) => [htmlLang[l], `${siteUrl}/${l}${path}`])
    );

    return locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path === "" ? (locale === defaultLocale ? 1 : 0.9) : 0.8,
      alternates: { languages },
    }));
  });
}
