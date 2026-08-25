"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth, useLanguage } from "@/app/providers";
import { LanguageToggle } from "@/components/language-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/lib/translations";

const NAV_ITEMS: { href: string; labelKey: TranslationKey; icon: string }[] = [
  { href: "/dashboard", labelKey: "navDashboard", icon: "dashboard" },
  { href: "/passbook", labelKey: "navPassbook", icon: "receipt_long" },
  { href: "/claims", labelKey: "navClaims", icon: "fact_check" },
  { href: "/help", labelKey: "navHelp", icon: "help" },
];

function Ux4gIcon({ name, className }: { name: string; className?: string }) {
  return (
    <i className={cn("ux4g-icon-outlined", className)} aria-hidden="true">
      {name}
    </i>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { t, lang } = useLanguage();

  const currentNavItem = NAV_ITEMS.find((item) => item.href === pathname);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Institutional shell: brand row, primary nav, breadcrumb — no sidebar */}
      <header className="sticky top-0 z-10 border-b bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-success text-sm font-extrabold text-white">
              M
            </span>
            <span className="font-heading text-lg font-bold text-secondary">MeraPF</span>
            {/* UX4G groups shared layout rules under :is(...) selectors (e.g.
                :is(.ux4g-tag-tonal-primary,.ux4g-tag-tonal-warning){display:flex}),
                which beats Tailwind's `hidden` the same way .ux4g-icon-btn does
                above — visibility utilities go on a plain wrapper, never on the
                ux4g-classed element itself. */}
            <span className="hidden sm:inline-flex">
              <span className="ux4g-tag-tonal-warning ux4g-tag-s">{t("unofficialDemo")}</span>
            </span>
          </div>

          <div className="flex items-center gap-1">
            <LanguageToggle />
            {/* UX4G's own component classes (e.g. .ux4g-icon-btn) set `display`
                explicitly, which can beat Tailwind's `hidden`/`md:*` utilities
                depending on stylesheet load order — verified in #011. Keep
                responsive visibility on a plain wrapper, never on the same
                element as a ux4g-* class. */}
            <span className="hidden md:inline-flex">
              <button
                type="button"
                aria-label="Notifications"
                className="ux4g-icon-btn ux4g-icon-btn-text-primary ux4g-icon-btn-md"
              >
                <Ux4gIcon name="notifications" />
              </button>
            </span>
            {/* Dark/light toggle, placed next to the profile name per the
                design ask — visible at every breakpoint, unlike the
                notification bell, since it's a real control not a decoration. */}
            <ThemeToggle />
            <span className="ml-1 hidden text-small text-muted-foreground md:inline">
              {lang === "hi" ? user?.nameHindi : user?.name}
            </span>
          </div>
        </div>

        <nav className="ux4g-navbar hidden border-t md:block">
          <div className="mx-auto flex max-w-5xl items-center gap-1 px-4">
            {NAV_ITEMS.map(({ href, labelKey, icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "ux4g-btn-md my-1.5 inline-flex items-center gap-2",
                  pathname === href ? "ux4g-btn-tonal-primary" : "ux4g-btn-text-primary"
                )}
              >
                <Ux4gIcon name={icon} className="text-[18px]" />
                {t(labelKey)}
              </Link>
            ))}
          </div>
        </nav>

        {/* UX4G's own README breadcrumb example (<nav><a/><a/><span/></nav>) is
            simpler than what its divider CSS actually targets
            (.ux4g-breadcrumb-item + .ux4g-breadcrumb-item::before) — use the
            structure the compiled CSS expects, not the README's shorthand. */}
        <nav className="ux4g-breadcrumb ux4g-breadcrumb-divider hidden max-w-5xl px-4 py-1.5 text-caption md:mx-auto md:flex">
          <ul className="ux4g-breadcrumb-list flex items-center">
            <li className="ux4g-breadcrumb-item">
              <Link href="/dashboard" className="ux4g-breadcrumb-link">
                {t("navDashboard")}
              </Link>
            </li>
            {currentNavItem && currentNavItem.href !== "/dashboard" && (
              <li className="ux4g-breadcrumb-item active">
                <span className="ux4g-breadcrumb-link">{t(currentNavItem.labelKey)}</span>
              </li>
            )}
          </ul>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-24 md:pb-6">{children}</main>

      {/* ux4g-footer-primary reads --ux4g-bg-primary-strong (our brand-color
          override) — too loud for a footer. A fixed navy keeps the "trust"
          role from docs/adr/002's color mapping; hardcoded rather than
          bg-secondary because --secondary intentionally lightens in dark
          mode for text-contrast elsewhere, which made this footer turn
          bright violet instead of staying a dark trust bar — a footer wants
          the same dark navy regardless of theme. ux4g-footer-wrapper still
          supplies UX4G's spacing/structure. */}
      <footer className="ux4g-footer-wrapper hidden bg-[#1a237e] text-white dark:bg-[#11154a] md:block">
        <div className="ux4g-footer-row mx-auto max-w-5xl px-4 py-3 text-caption">
          <p>MeraPF — {t("footerDisclaimer")}</p>
        </div>
      </footer>

      {/* Mobile: sticky bottom nav, not an off-canvas menu — 6 or fewer destinations */}
      <nav className="fixed bottom-0 left-0 right-0 z-10 border-t bg-card md:hidden">
        <div className="mx-auto flex max-w-5xl items-stretch justify-around">
          {NAV_ITEMS.map(({ href, labelKey, icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex min-h-[48px] flex-1 flex-col items-center justify-center gap-1 py-2 text-caption font-medium transition-colors",
                pathname === href ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Ux4gIcon name={icon} className="text-[20px]" />
              {t(labelKey)}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
