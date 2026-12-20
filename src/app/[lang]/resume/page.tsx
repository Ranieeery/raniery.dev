import type { Metadata } from "next";
import localFont from "next/font/local";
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

/**
 * Static Inter, only here: Chrome prints the site's variable Inter as Type3
 * glyphs, which some ATS parsers fail to read.
 */
const resumeFont = localFont({
  src: [
    {
      path: "../../../../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../../../../node_modules/@fontsource/inter/files/inter-latin-700-normal.woff2",
      weight: "700",
    },
  ],
  display: "swap",
});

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
    <main
      id="main"
      tabIndex={-1}
      className={`resume outline-none ${resumeFont.className}`}
    >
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

      <ResumeSection title={resume.experienceTitle}>
        <div className="space-y-[0.6em]">
          {experience.map((job) => {
            const copy = dict.experience.items[job.id];

            return (
              <article key={job.id}>
                <EntryHeading
                  title={copy.role}
                  period={formatPeriod(job.period, lang, dict.common.present)}
                />
                <p>
                  <ExternalLink
                    href={job.site}
                    newTabHint={newTabHint}
                    className="hit-area underline"
                  >
                    {copy.company}
                  </ExternalLink>
                  {` – ${copy.location}`}
                  {resume.companyAbout[job.id] &&
                    ` – ${resume.companyAbout[job.id]}`}
                </p>
                <ul className="mt-[0.2em] list-['-_'] space-y-[0.15em] pl-[0.6em]">
                  {resume.experience[job.id].map((item) => (
                    <li key={item}>
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </ResumeSection>

      <ResumeSection title={dict.projects.title}>
        <div className="space-y-[0.6em]">
          {projects.map((project) => {
            const text = resume.projects[project.id];
            if (!text) return null;
            const name = project.name ?? dict.projects.items[project.id].name;
            const href = project.site ?? project.repo;

            return (
              <article key={project.id} className="break-inside-avoid">
                <div className="flex flex-wrap justify-between gap-x-[1em]">
                  <h3 className="font-bold">
                    {name}
                    <TextSeparator />
                  </h3>
                  <ExternalLink
                    href={href}
                    newTabHint={newTabHint}
                    className="hit-area underline"
                  >
                    {displayUrl(href)}
                  </ExternalLink>
                </div>
                <p>{text}</p>
                <p className="text-left">
                  <strong>{`${dict.common.stackLabel}: `}</strong>
                  {project.stack.join(", ")}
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
              <strong>{`${dict.skills.groups[group.id]}: `}</strong>
              {group.items.join(", ")}
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection title={resume.educationTitle}>
        <ul className="text-left">
          {education.map((item) => (
            <li key={item.id} className="flex justify-between gap-x-[1em]">
              <span>
                <strong>{dict.education.items[item.id].degree}</strong>
                {` – ${item.shortName ?? item.institution}`}
                {item.formerName &&
                  ` (${dict.education.formerly} ${item.formerName})`}
                <TextSeparator />
              </span>
              <span className="shrink-0 font-bold">
                {formatPeriod(item.period, lang, dict.common.present)}
              </span>
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection title={resume.certificatesTitle}>
        <p className="text-left">
          {[...certificates, ...dict.education.certificates].join(" | ")}
        </p>
      </ResumeSection>

      <ResumeSection title={dict.education.languagesTitle}>
        <p className="text-left">
          {dict.education.languages
            .map((language) => `${language.name}: ${language.level}`)
            .join(" | ")}
        </p>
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
    <section className="mt-[0.6em]">
      <h2 className="mb-[0.25em] border-b-2 border-fg text-center font-bold uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

function EntryHeading({ title, period }: { title: string; period: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-[1em] font-bold">
      <h3>
        {title}
        <TextSeparator />
      </h3>
      <p>{period}</p>
    </div>
  );
}

/**
 * Invisible on paper. Keeps a heading apart from what sits at the other end of
 * its line (a period, a link) in the PDF's text, which ATS parsers read. The
 * no-break space survives at the end of the line, where a plain one collapses.
 */
function TextSeparator() {
  return (
    <span aria-hidden="true" className="text-transparent">
      {" |\u00a0"}
    </span>
  );
}
