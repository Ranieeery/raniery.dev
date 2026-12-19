import Link from "next/link";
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

  return (
    <Section id="projects" index={index} title={t.title}>
      <p data-reveal className="max-w-xl leading-relaxed text-muted md:text-lg">
        {t.intro}
      </p>

      <ol className="mt-10 border-t border-line">
        {projects.map((project, i) => {
          const copy = t.items[project.id];
          const name = copy.name ?? project.name ?? project.id;
          const caseHref = project.caseStudy
            ? `/${locale}/projects/${project.caseStudy}`
            : null;
          const externalHref = project.site ?? project.repo;
          const isLinked = Boolean(caseHref ?? externalHref);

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
                {String(i + 1).padStart(2, "0")}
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
                  {caseHref && (
                    <span className="text-accent-text">{t.caseStudy}</span>
                  )}
                  {caseHref && project.site && (
                    <ExternalLink
                      href={project.site}
                      newTabHint={dict.a11y.opensInNewTab}
                      className="link-underline relative z-10 -my-2.5 inline-flex min-h-11 items-center gap-1 py-2.5 transition-colors duration-200 hover:text-accent-text"
                    >
                      {t.site}
                      <Icon name="arrowUpRight" size={12} />
                    </ExternalLink>
                  )}
                  {!project.repo && <span>{t.privateRepo}</span>}
                  {!caseHref && project.site && project.repo && (
                    <ExternalLink
                      href={project.repo}
                      newTabHint={dict.a11y.opensInNewTab}
                      className="link-underline relative z-10 -my-2.5 inline-flex min-h-11 items-center gap-1 py-2.5 transition-colors duration-200 hover:text-accent-text"
                    >
                      {t.repo}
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
