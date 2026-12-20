import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import { notFound } from "next/navigation";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { RichText } from "@/components/ui/RichText";
import {
  certificates,
  education,
  experience,
  profile,
  projects,
  siteUrl,
  skills,
} from "@/content/profile";
import { getResume } from "@/content/resume";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { formatPeriod } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

/**
 * Source of the resume PDFs (`npm run resume`). Nothing links here and it is
 * not indexed: visitors download the PDF.
 */

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/resume">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  return buildMetadata(lang, getDictionary(lang), {
    path: "/resume",
    title: getResume(lang).metaTitle,
    index: false,
  });
}

/** Links are printed, so they show the address itself. */
function displayUrl(url: string): string {
  return url.replace(/^https:\/\/(www\.)?/, "");
}

export default async function ResumePage({
  params,
}: PageProps<"/[lang]/resume">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const resume = getResume(lang);
  const newTabHint = dict.a11y.opensInNewTab;
  const contactLinks = [
    ...profile.social.map((link) => link.href),
    `${siteUrl}/${lang}`,
  ];

  return (
    <main id="main" tabIndex={-1} className="resume outline-none">
      <header className="text-center">
        <h1 className="text-[1.7em] leading-tight font-bold">{profile.name}</h1>
        <p>
          {dict.hero.role} | {resume.location}
        </p>
        <p>
          <a href={`mailto:${profile.email}`} className="hit-area">
            {profile.email}
          </a>
          {contactLinks.map((href) => (
            <Fragment key={href}>
              {" | "}
              <ExternalLink
                href={href}
                newTabHint={newTabHint}
                className="hit-area"
              >
                {displayUrl(href)}
              </ExternalLink>
            </Fragment>
          ))}
        </p>
      </header>

      <ResumeSection title={resume.summaryTitle}>
        <p>{resume.summary}</p>
      </ResumeSection>

      <ResumeSection title={dict.experience.title}>
        <div className="space-y-[0.8em]">
          {experience.map((job) => {
            const copy = dict.experience.items[job.id];

            return (
              <article key={job.id}>
                <EntryHeading
                  title={copy.role}
                  period={formatPeriod(job.period, lang, dict.common.present)}
                />
                <p>
                  {copy.company} – {copy.location}
                  {copy.companyAbout && ` – ${copy.companyAbout}`}
                </p>
                <ul className="mt-[0.2em] list-['-_'] space-y-[0.15em] pl-[0.6em]">
                  {resume.experience[job.id].map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
                <p className="mt-[0.2em] text-left">
                  <strong>{dict.common.stackLabel}:</strong>{" "}
                  {job.stack.join(", ")}
                </p>
              </article>
            );
          })}
        </div>
      </ResumeSection>

      <ResumeSection title={dict.projects.title}>
        <div className="space-y-[0.8em]">
          {projects.map((project) => {
            const name = project.name ?? dict.projects.items[project.id].name;
            const href = project.site ?? project.repo;

            return (
              <article key={project.id} className="break-inside-avoid">
                <h3 className="font-bold">{name}</h3>
                <p>{resume.projects[project.id]}</p>
                <p className="text-left">
                  <strong>{dict.common.stackLabel}:</strong>{" "}
                  {project.stack.join(", ")}
                </p>
                <p>
                  <strong>
                    {project.site ? dict.projects.site : dict.projects.repo}:
                  </strong>{" "}
                  <ExternalLink
                    href={href}
                    newTabHint={newTabHint}
                    className="hit-area underline"
                  >
                    {displayUrl(href)}
                  </ExternalLink>
                </p>
              </article>
            );
          })}
        </div>
      </ResumeSection>

      <ResumeSection title={dict.skills.title}>
        <ul className="text-left">
          {skills.map((group) => (
            <li key={group.id}>
              <strong>{dict.skills.groups[group.id]}:</strong>{" "}
              {group.items.join(", ")}
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection title={dict.education.title}>
        <div className="space-y-[0.5em]">
          {education.map((item) => (
            <article key={item.id} className="break-inside-avoid">
              <EntryHeading
                title={
                  item.formerName
                    ? `${item.institution} (${dict.education.formerly} ${item.formerName})`
                    : item.institution
                }
                period={formatPeriod(item.period, lang, dict.common.present)}
              />
              <p>
                {dict.education.items[item.id].degree}
                {item.inProgress && ` – ${dict.education.inProgress}`}
              </p>
            </article>
          ))}
        </div>
      </ResumeSection>

      <ResumeSection title={dict.education.certificatesTitle}>
        <ul className="list-['-_'] pl-[0.6em] text-left">
          {[...certificates, ...dict.education.certificates].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection title={dict.education.languagesTitle}>
        <ul className="list-['-_'] pl-[0.6em] text-left">
          {dict.education.languages.map((language) => (
            <li key={language.name}>
              {language.name}: {language.level}
            </li>
          ))}
        </ul>
      </ResumeSection>
    </main>
  );
}

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-[1em]">
      <h2 className="mb-[0.4em] border-b-2 border-fg text-center font-bold uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

function EntryHeading({ title, period }: { title: string; period: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-[1em] font-bold">
      <h3>{title}</h3>
      <p>{period}</p>
    </div>
  );
}
