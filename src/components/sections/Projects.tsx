import Link from "next/link";
import { BrowserPreview } from "@/components/ui/BrowserPreview";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { TechList } from "@/components/ui/TechList";
import { projects } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type ProjectsProps = { locale: Locale; dict: Dictionary; index: number };

export function Projects({ locale, dict, index }: ProjectsProps) {
  const t = dict.projects;
  const featured = projects.filter((p) => p.caseStudy && p.preview);
  const regular = projects.filter((p) => !(p.caseStudy && p.preview));

  return (
    <Section id="projects" index={index} title={t.title}>
      <p data-reveal className="max-w-xl leading-relaxed text-muted md:text-lg">
        {t.intro}
      </p>

      {featured.map((project, i) => {
        const copy = t.items[project.id];
        const name = copy.name ?? project.name ?? project.id;
        const caseHref = `/${locale}/projects/${project.caseStudy}`;

        return (
          <article
            key={project.id}
            data-reveal
            className="mt-10 grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:items-start"
          >
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-wider text-accent-text">
                {String(i + 1).padStart(2, "0")} · {t.caseStudy}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                <Link
                  href={caseHref}
                  className="hit-area transition-colors duration-200 hover:text-accent-text"
                >
                  <span className="link-underline">{name}</span>
                </Link>
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{copy.summary}</p>
              <TechList
                items={project.stack}
                label={dict.common.stackLabel}
                className="mt-5"
              />
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link
                  href={caseHref}
                  className="group/cta inline-flex min-h-11 items-center gap-2 text-sm font-medium text-fg transition-colors duration-200 hover:text-accent-text"
                >
                  <span className="link-underline">{t.readCaseStudy}</span>
                  <Icon
                    name="arrowRight"
                    size={16}
                    className="transition-transform duration-300 ease-out-soft motion-safe:group-hover/cta:translate-x-0.5"
                  />
                </Link>
                {project.site && (
                  <ExternalLink
                    href={project.site}
                    newTabHint={dict.a11y.opensInNewTab}
                    className="inline-flex min-h-11 items-center gap-1 font-mono text-xs text-muted transition-colors duration-200 hover:text-fg"
                  >
                    <span className="link-underline">{t.site}</span>
                    <Icon name="arrowUpRight" size={13} />
                  </ExternalLink>
                )}
              </div>
              {!project.repo && (
                <p className="mt-1 font-mono text-xs text-subtle">
                  {t.privateRepo}
                </p>
              )}
            </div>

            {project.preview && project.site && (
              <Link
                href={caseHref}
                aria-label={`${name} — ${t.readCaseStudy}`}
                className="group block rounded-md lg:col-span-7"
              >
                <BrowserPreview
                  url={project.site}
                  lightSrc={project.preview.light}
                  darkSrc={project.preview.dark}
                  alt={copy.previewAlt ?? name}
                  sizes="(min-width: 1024px) 460px, 100vw"
                />
              </Link>
            )}
          </article>
        );
      })}

      {featured.length > 0 && regular.length > 0 && (
        <p
          data-reveal
          className="mt-14 font-mono text-xs tracking-wider text-subtle uppercase"
        >
          {t.otherProjects}
        </p>
      )}

      <ol className="mt-4 border-t border-line">
        {regular.map((project, i) => {
          const copy = t.items[project.id];
          const name = copy.name ?? project.name ?? project.id;
          const caseHref = project.caseStudy
            ? `/${locale}/projects/${project.caseStudy}`
            : null;
          const externalHref = project.site ?? project.repo;
          const isLinked = Boolean(caseHref ?? externalHref);
          const number = featured.length + i + 1;

          return (
            <li
              key={project.id}
              data-reveal
              className={`group relative isolate grid grid-cols-[2.5rem_1fr_auto] gap-x-4 border-b border-line py-8 before:absolute before:inset-y-0 before:-inset-x-3 before:-z-10 before:rounded-sm before:bg-surface-hover before:opacity-0 before:transition-opacity before:duration-300 before:content-[''] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent sm:grid-cols-[3.5rem_1fr_auto] ${isLinked ? "hover:before:opacity-100" : ""}`}
            >
              <span
                aria-hidden
                className="pt-1.5 font-mono text-xs text-subtle"
              >
                {String(number).padStart(2, "0")}
              </span>

              <div>
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                  {caseHref ? (
                    <Link
                      href={caseHref}
                      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                    >
                      {name}
                      <span className="sr-only"> — {t.caseStudy}</span>
                    </Link>
                  ) : externalHref ? (
                    <ExternalLink
                      href={externalHref}
                      newTabHint={dict.a11y.opensInNewTab}
                      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
                    >
                      {name}
                      <span className="sr-only">
                        {" "}
                        — {project.site ? t.site : t.repo}
                      </span>
                    </ExternalLink>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      {name}
                      <Icon name="lock" size={18} className="text-subtle" />
                    </span>
                  )}
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-subtle">
                  {!project.repo && <span>{t.privateRepo}</span>}
                  {!caseHref && project.site && project.repo && (
                    <ExternalLink
                      href={project.repo}
                      newTabHint={dict.a11y.opensInNewTab}
                      className="relative z-10 -my-2.5 inline-flex min-h-11 items-center gap-1 py-2.5 transition-colors duration-200 hover:text-accent-text"
                    >
                      <span className="link-underline">{t.repo}</span>
                      <Icon name="arrowUpRight" size={12} />
                    </ExternalLink>
                  )}
                </div>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted">
                  {copy.summary}
                </p>
                <TechList
                  items={project.stack}
                  label={dict.common.stackLabel}
                  className="mt-4"
                />
              </div>

              {caseHref ? (
                <Icon
                  name="arrowRight"
                  className="mt-1 text-subtle transition-[color,transform] duration-300 ease-out-soft motion-safe:group-hover:translate-x-0.5 group-hover:text-accent-text"
                />
              ) : (
                externalHref && (
                  <Icon
                    name="arrowUpRight"
                    className="mt-1 text-subtle transition-[color,transform] duration-300 ease-out-soft motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 group-hover:text-accent-text"
                  />
                )
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
