import { CopyEmailButton } from "@/components/controls/CopyEmailButton";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type ContactProps = { locale: Locale; dict: Dictionary; index: number };

export function Contact({ locale, dict, index }: ContactProps) {
  const t = dict.contact;

  return (
    <Section id="contact" index={index} title={t.title}>
      <div data-reveal>
        <p className="max-w-xl leading-relaxed text-muted md:text-lg">
          {t.lead}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex min-h-11 max-w-full items-center gap-3 text-[clamp(1.5rem,5vw,3.25rem)] leading-tight font-semibold tracking-tight break-all transition-colors duration-200 hover:text-accent-text"
          >
            <span className="link-underline">{profile.email}</span>
            <Icon
              name="arrowUpRight"
              size={28}
              className="shrink-0 transition-transform duration-300 ease-out-soft motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
            />
            <span className="sr-only"> — {t.emailLabel}</span>
          </a>

          <CopyEmailButton
            email={profile.email}
            labels={{
              copy: t.copyEmail,
              copied: t.copied,
              failed: t.copyFailed,
            }}
          />
        </div>
      </div>

      <dl
        data-reveal
        className="mt-12 grid gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-3"
      >
        {t.details.map((item) => (
          <div key={item.label}>
            <dt className="font-mono text-xs tracking-wider text-subtle uppercase">
              {item.label}
            </dt>
            <dd className="mt-2 font-medium">{item.value}</dd>
          </div>
        ))}
      </dl>

      <ul
        data-reveal
        className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-8"
      >
        {profile.social.map((link) => (
          <li key={link.id}>
            <ExternalLink
              href={link.href}
              newTabHint={dict.a11y.opensInNewTab}
              className="inline-flex min-h-11 items-center gap-2.5 text-muted transition-colors duration-200 hover:text-fg"
            >
              <Icon name={link.id} size={18} />
              {link.label}
            </ExternalLink>
          </li>
        ))}
        <li>
          <a
            href={profile.cv[locale]}
            download
            className="inline-flex min-h-11 items-center gap-2.5 text-muted transition-colors duration-200 hover:text-fg"
          >
            <Icon name="download" size={18} />
            {dict.common.downloadCv}
          </a>
        </li>
      </ul>
    </Section>
  );
}
