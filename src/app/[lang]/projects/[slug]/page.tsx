import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LombadaDiagram } from "@/components/case-studies/LombadaDiagram";
import { BrowserPreview } from "@/components/ui/BrowserPreview";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { TechList } from "@/components/ui/TechList";
import { getCaseStudy, isCaseStudySlug } from "@/content/case-studies";
import { caseStudySlugs, projects } from "@/content/profile";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { articleJsonLd, buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    caseStudySlugs.map((slug) => ({ lang, slug }))
  );
}

type CaseStudyPageProps = {
  params: Promise<{ lang: string; slug: string }>;
};

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isCaseStudySlug(slug)) return {};

  const dict = getDictionary(lang);
  const study = getCaseStudy(slug, lang);

  return buildMetadata(lang, dict, {
    path: `/projects/${slug}`,
    title: study.metaTitle,
    description: study.metaDescription,
    type: "article",
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !isCaseStudySlug(slug)) notFound();

  const dict = getDictionary(lang);
  const t = dict.caseStudy;
  const study = getCaseStudy(slug, lang);
  const project = projects.find((item) => item.caseStudy === slug);

  const jsonLd = JSON.stringify(
    articleJsonLd(lang, {
      path: `/projects/${slug}`,
      title: study.metaTitle,
      description: study.metaDescription,
    })
  ).replace(/</g, "\\u003c");

  return (
    <>
      <main id="main" tabIndex={-1} className="outline-none">
        <article>
          <header className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 md:pt-20 md:pb-24">
            <Link
              href={`/${lang}#projects`}
              className="inline-flex min-h-11 items-center gap-2 font-mono text-xs tracking-wider text-muted transition-colors duration-200 hover:text-fg"
            >
              <Icon name="arrowLeft" size={14} />
              <span className="link-underline">{t.backToProjects}</span>
            </Link>

            <div className="hero-enter mt-8">
              <p className="font-mono text-xs font-medium tracking-[0.18em] text-accent-text uppercase">
                {t.eyebrow}
              </p>

              <h1 className="mt-4 text-[clamp(2.5rem,8vw,5.25rem)] leading-[0.98] font-semibold tracking-[-0.03em]">
                {study.title}
              </h1>

              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-muted md:text-2xl md:leading-relaxed">
                {study.subtitle}
              </p>

              {project && (
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  {project.site && (
                    <ExternalLink
                      href={project.site}
                      newTabHint={dict.a11y.opensInNewTab}
                      className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-text px-6 text-sm font-medium text-on-accent transition-[background-color,transform] duration-200 motion-safe:hover:-translate-y-px hover:bg-accent-strong dark:bg-accent dark:hover:bg-accent-strong"
                    >
                      {t.visitSite}
                      <Icon name="arrowUpRight" size={16} />
                    </ExternalLink>
                  )}
                  <TechList
                    items={project.stack}
                    label={dict.common.stackLabel}
                  />
                </div>
              )}

              <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-4">
                {study.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-xs tracking-wider text-subtle uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              {project?.preview && project.site && (
                <div className="mt-12">
                  <BrowserPreview
                    url={project.site}
                    lightSrc={project.preview.light}
                    darkSrc={project.preview.dark}
                    alt={
                      dict.projects.items[project.id].previewAlt ?? study.title
                    }
                    sizes="(min-width: 1152px) 1200px, 100vw"
                    priority
                  />
                </div>
              )}
            </div>
          </header>

          <Section id="problem" index={1} title={study.problem.title}>
            <div
              data-reveal
              className="max-w-2xl space-y-5 leading-relaxed text-muted md:text-lg md:leading-relaxed"
            >
              {study.problem.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>

          <Section id="architecture" index={2} title={study.architecture.title}>
            <div data-reveal>
              <p className="max-w-2xl leading-relaxed text-muted md:text-lg md:leading-relaxed">
                {study.architecture.intro}
              </p>

              <LombadaDiagram
                title={`${study.title} · ${study.architecture.title}`}
                ariaLabel={study.architecture.diagramAriaLabel}
                caption={study.architecture.diagramCaption}
                labels={study.architecture.diagram}
                controls={t.diagram}
              />

              <ul className="dash-list mt-8 max-w-2xl space-y-3 leading-relaxed text-muted">
                {study.architecture.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Section>

          <Section id="decisions" index={3} title={study.decisions.title}>
            <ol className="space-y-12">
              {study.decisions.items.map((item, i) => (
                <li
                  key={item.title}
                  data-reveal
                  className="border-t border-line pt-8 first:border-t-0 first:pt-0"
                >
                  <p className="font-mono text-xs text-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
                    {item.title}
                  </h3>
                  <dl className="mt-5 max-w-2xl space-y-4 leading-relaxed text-muted">
                    <div>
                      <dt className="font-mono text-xs tracking-wider text-subtle uppercase">
                        {t.contextLabel}
                      </dt>
                      <dd className="mt-1">{item.context}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs tracking-wider text-accent-text uppercase">
                        {t.decisionLabel}
                      </dt>
                      <dd className="mt-1 text-fg">{item.decision}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-xs tracking-wider text-subtle uppercase">
                        {t.tradeoffLabel}
                      </dt>
                      <dd className="mt-1">{item.tradeoff}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="quality" index={4} title={study.quality.title}>
            <div data-reveal className="max-w-2xl">
              <p className="leading-relaxed text-muted md:text-lg md:leading-relaxed">
                {study.quality.intro}
              </p>
              <ul className="dash-list mt-6 space-y-3 leading-relaxed text-muted">
                {study.quality.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Section>

          <section className="border-t border-line py-16 md:py-20">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                <p className="font-mono text-xs tracking-wider text-subtle uppercase">
                  {t.nextTitle}
                </p>
                <p className="mt-2 max-w-xl text-lg text-muted">{t.nextLead}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/${lang}#projects`}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-medium transition-[border-color,transform] duration-200 motion-safe:hover:-translate-y-px hover:border-fg"
                >
                  <Icon name="arrowLeft" size={16} />
                  {t.backToProjects}
                </Link>
                <Link
                  href={`/${lang}#contact`}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-accent-text px-6 text-sm font-medium text-on-accent transition-[background-color,transform] duration-200 motion-safe:hover:-translate-y-px hover:bg-accent-strong dark:bg-accent dark:hover:bg-accent-strong"
                >
                  {dict.hero.ctaContact}
                  <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </div>
          </section>
        </article>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
    </>
  );
}
