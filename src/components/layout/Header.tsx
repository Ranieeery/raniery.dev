import { LanguageSwitcher } from "@/components/controls/LanguageSwitcher";
import { ThemeToggle } from "@/components/controls/ThemeToggle";
import { Logo } from "@/components/ui/Logo";
import { profile } from "@/content/profile";
import { locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { DesktopNav } from "./DesktopNav";
import { HomeLink } from "./HomeLink";
import { MobileMenu } from "./MobileMenu";
import { getNavItems } from "./nav-items";
import { ReadingProgress } from "./ReadingProgress";

type HeaderProps = { locale: Locale; dict: Dictionary };

export function Header({ locale, dict }: HeaderProps) {
  const items = getNavItems(dict);
  const otherLocale = locales.find((l) => l !== locale) ?? locale;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg print:hidden">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <HomeLink
          locale={locale}
          label={`${profile.name}, ${dict.a11y.homeLink}`}
        >
          <Logo />
        </HomeLink>

        <div className="flex items-center gap-1">
          <DesktopNav
            locale={locale}
            items={items}
            label={dict.a11y.primaryNav}
          />

          <LanguageSwitcher
            target={otherLocale}
            short={dict.language.short}
            label={dict.language.switchLabel}
          />
          <ThemeToggle
            labels={{
              toDark: dict.a11y.switchToDark,
              toLight: dict.a11y.switchToLight,
            }}
          />
          <MobileMenu
            locale={locale}
            items={items}
            labels={{
              open: dict.a11y.openMenu,
              close: dict.a11y.closeMenu,
              nav: dict.a11y.primaryNav,
            }}
          />
        </div>
      </div>
      <ReadingProgress />
    </header>
  );
}
