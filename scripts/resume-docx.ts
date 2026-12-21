/**
 * Writes the resume as Word files to `out/cv/`, for the rare application form
 * that asks for .docx. Local only: nothing here is served or committed.
 * Run it through `npm run resume:docx`. Same content as `/[lang]/resume`.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  LevelFormat,
  Packer,
  Paragraph,
  TabStopType,
  TextRun,
  type ParagraphChild,
} from "docx";
import type { Period } from "@/content/profile";
import type { Locale } from "@/i18n/config";

// `profile.ts` imports screenshots; the resume doesn't need them.
registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith(".png")) {
      return {
        format: "module",
        source: "export default {};",
        shortCircuit: true,
      };
    }
    return nextLoad(url, context);
  },
});

/** A4 with the PDF's side margins, in twentieths of a point. */
const page = { width: 11906, height: 16838, marginX: 850, marginY: 680 };
const textWidth = page.width - 2 * page.marginX;
const font = "Arial";
/** Half-points: 10pt. */
const size = 20;
const outputDir = "out/cv";

const displayUrl = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");

function link(text: string, href: string): ExternalHyperlink {
  return new ExternalHyperlink({
    link: href,
    children: [new TextRun({ text, color: "0563C1", underline: {} })],
  });
}

/** `**bold**` segments, as `RichText` renders them on the site. */
function richText(text: string): TextRun[] {
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("**") && part.endsWith("**")
        ? new TextRun({ text: part.slice(2, -2), bold: true })
        : new TextRun(part)
    );
}

function heading(title: string): Paragraph {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 120, after: 60 },
    border: {
      bottom: {
        style: BorderStyle.SINGLE,
        size: 12,
        color: "000000",
        space: 1,
      },
    },
    children: [new TextRun({ text: title.toUpperCase(), bold: true })],
  });
}

/** Left text, then the right-hand text pushed to the margin by a tab. */
function split(
  left: ParagraphChild[],
  right: ParagraphChild,
  before = 0
): Paragraph {
  return new Paragraph({
    spacing: { before },
    tabStops: [{ type: TabStopType.RIGHT, position: textWidth }],
    children: [...left, new TextRun({ text: "\t" }), right],
  });
}

/** A real Word list, which ATS parsers read as one item per highlight. */
const highlights = {
  reference: "highlights",
  levels: [
    {
      level: 0,
      format: LevelFormat.BULLET,
      text: "-",
      alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 170, hanging: 170 } } },
    },
  ],
};

function bullet(text: string): Paragraph {
  return new Paragraph({
    numbering: { reference: highlights.reference, level: 0 },
    children: richText(text),
  });
}

function labelled(label: string, text: string): Paragraph {
  return new Paragraph({
    children: [
      new TextRun({ text: `${label}: `, bold: true }),
      new TextRun(text),
    ],
  });
}

/** Imported here, after the hook above is in place. */
async function main() {
  const {
    certificates,
    education,
    experience,
    profile,
    projects,
    siteUrl,
    skills,
  } = await import("@/content/profile");
  const { getResume } = await import("@/content/resume");
  const { locales } = await import("@/i18n/config");
  const { getDictionary } = await import("@/i18n/get-dictionary");
  const { formatPeriod } = await import("@/lib/format");

  function build(lang: Locale): Document {
    const dict = getDictionary(lang);
    const resume = getResume(lang);
    /** No-break spaces: a period that doesn't fit moves to the next line whole. */
    const period = (value: Period) =>
      formatPeriod(value, lang, dict.common.present).replaceAll(" ", "\u00a0");
    const contacts: ParagraphChild[] = [
      link(profile.email, `mailto:${profile.email}`),
    ];
    for (const href of [
      ...profile.social.map((item) => item.href),
      `${siteUrl}/${lang}`,
    ]) {
      contacts.push(new TextRun(" | "), link(displayUrl(href), href));
    }

    const children: Paragraph[] = [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: profile.name, bold: true, size: 34 })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun(`${dict.hero.role} | ${resume.location}`)],
      }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: contacts }),

      heading(resume.summaryTitle),
      new Paragraph({ children: [new TextRun(resume.summary)] }),

      heading(resume.experienceTitle),
    ];

    experience.forEach((job, index) => {
      const copy = dict.experience.items[job.id];
      const about = resume.companyAbout[job.id];
      children.push(
        split(
          [new TextRun({ text: copy.role, bold: true })],
          new TextRun({ text: period(job.period), bold: true }),
          index === 0 ? 0 : 120
        ),
        new Paragraph({
          children: [
            job.site ? link(copy.company, job.site) : new TextRun(copy.company),
            new TextRun(` – ${copy.location}${about ? ` – ${about}` : ""}`),
          ],
        }),
        ...resume.experience[job.id].map(bullet)
      );
    });

    children.push(heading(dict.projects.title));
    projects
      .filter((project) => resume.projects[project.id])
      .forEach((project, index) => {
        const text = resume.projects[project.id] ?? "";
        const name = project.name ?? dict.projects.items[project.id].name;
        const href = project.site ?? project.repo;
        children.push(
          split(
            [new TextRun({ text: name, bold: true })],
            link(displayUrl(href), href),
            index === 0 ? 0 : 120
          ),
          new Paragraph({ children: [new TextRun(text)] }),
          labelled(dict.common.stackLabel, project.stack.join(", "))
        );
      });

    children.push(
      heading(dict.skills.title),
      ...skills.map((group) =>
        labelled(dict.skills.groups[group.id], group.items.join(", "))
      ),

      heading(resume.educationTitle),
      ...education.map((item) =>
        split(
          [
            new TextRun({
              text:
                dict.education.items[item.id].degree +
                (item.inProgress ? ` (${dict.education.inProgress})` : ""),
              bold: true,
            }),
            new TextRun(
              ` – ${item.shortName ?? item.institution}` +
                (item.formerName
                  ? ` (${dict.education.formerly} ${item.formerName})`
                  : "")
            ),
          ],
          new TextRun({ text: period(item.period), bold: true })
        )
      ),

      heading(resume.certificatesTitle),
      new Paragraph({
        children: [
          new TextRun(
            [...certificates, ...dict.education.certificates].join(" | ")
          ),
        ],
      }),

      heading(dict.education.languagesTitle),
      new Paragraph({
        children: [
          new TextRun(
            dict.education.languages
              .map((language) => `${language.name}: ${language.level}`)
              .join(" | ")
          ),
        ],
      })
    );

    return new Document({
      numbering: { config: [highlights] },
      creator: profile.name,
      title: resume.metaTitle,
      styles: {
        default: {
          document: {
            run: { font, size },
            paragraph: { spacing: { line: 240, before: 0, after: 0 } },
          },
        },
      },
      sections: [
        {
          properties: {
            page: {
              size: { width: page.width, height: page.height },
              margin: {
                top: page.marginY,
                bottom: page.marginY,
                left: page.marginX,
                right: page.marginX,
              },
            },
          },
          children,
        },
      ],
    });
  }

  mkdirSync(outputDir, { recursive: true });
  for (const lang of locales) {
    const target = `${outputDir}/raniery-goulart-cv-${lang}.docx`;
    writeFileSync(target, await Packer.toBuffer(build(lang)));
    console.log(target);
  }
}

void main();
