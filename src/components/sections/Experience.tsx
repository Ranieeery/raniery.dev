import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { RichText } from "@/components/ui/RichText";
import { Section } from "@/components/ui/Section";
import { TechList } from "@/components/ui/TechList";
import { experience } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatPeriod } from "@/lib/format";
import { ExperienceTimeline } from "./ExperienceTimeline";

type ExperienceProps = { locale: Locale; dict: Dictionary; index: number };

export function Experience({ locale, dict, index }: ExperienceProps) {
  const t = dict.experience;

  return (
    <Section id="experience" index={index} title={t.title}>
      <ExperienceTimeline>
        {experience.map((job) => {
          const copy = t.items[job.id];
          const isCurrent = job.period.end === null;

          return (
            <li
              key={job.id}
              data-reveal
              className="relative grid gap-4 lg:grid-cols-[11rem_1fr] lg:gap-8"
            >
              <span
                aria-hidden
                data-timeline-dot
                className={`absolute top-[0.55rem] -left-7 size-2.25 rounded-full sm:-left-9 ${
                  isCurrent
                    ? "current-dot"
                    : "border border-subtle bg-bg transition-colors duration-200 data-lit:border-accent data-lit:bg-accent"
                }`}
              />
              <p className="font-mono text-xs leading-7 text-subtle">
                {formatPeriod(job.period, locale, dict.common.present)}
              </p>

              <article>
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                  {copy.role}
                </h3>
                <p className="mt-1 text-muted">
                  {job.site ? (
                    <ExternalLink
                      href={job.site}
                      newTabHint={dict.a11y.opensInNewTab}
                      className="hit-area inline-flex items-center gap-1 font-medium text-fg transition-colors duration-200 hover:text-accent-text"
                    >
                      <span className="link-underline">{copy.company}</span>
                      <Icon
                        name="arrowUpRight"
                        size={14}
                        className="text-subtle"
                      />
                    </ExternalLink>
                  ) : (
                    <span className="font-medium text-fg">{copy.company}</span>
                  )}
                  <span aria-hidden> · </span>
                  <span className="sr-only">, </span>
                  {copy.location}
                </p>
                {copy.companyAbout && (
                  <p className="mt-1 text-sm text-subtle">
                    {copy.companyAbout}
                  </p>
                )}

                <ul className="dash-list mt-6 space-y-3 leading-relaxed text-muted">
                  {copy.highlights.map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>

                <TechList
                  items={job.stack}
                  label={dict.common.stackLabel}
                  className="mt-6"
                />
              </article>
            </li>
          );
        })}
      </ExperienceTimeline>
    </Section>
  );
}
