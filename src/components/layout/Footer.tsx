import { BackToTop } from "@/components/ui/BackToTop";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/i18n/get-dictionary";

type FooterProps = { dict: Dictionary };

export function Footer({ dict }: FooterProps) {
  const buildYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-subtle sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div className="flex flex-col gap-2">
          <Logo variant="closing" className="text-fg opacity-80" />
          <p className="flex flex-col items-start gap-x-2 gap-y-1 md:flex-row md:items-center">
            <span>
              © <CurrentYear fallback={buildYear} /> {profile.name}.{" "}
              {dict.footer.note}
            </span>
            <span aria-hidden className="hidden md:inline">
              ·
            </span>
            <ExternalLink
              href={profile.repo}
              newTabHint={dict.a11y.opensInNewTab}
              className="inline-flex min-h-11 items-center gap-1 text-muted transition-colors duration-200 hover:text-fg"
            >
              <span className="link-underline">{dict.footer.sourceCode}</span>
              <Icon name="arrowUpRight" size={14} />
            </ExternalLink>
          </p>
        </div>
        <a
          href="#top"
          className="inline-flex min-h-11 items-center gap-2 self-start transition-colors duration-200 hover:text-fg sm:self-auto print:hidden"
        >
          {dict.a11y.backToTop}
          <Icon name="arrowUp" size={16} />
        </a>
      </div>
      <BackToTop label={dict.a11y.backToTop} />
    </footer>
  );
}
