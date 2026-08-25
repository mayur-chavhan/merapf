"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Settings, LayoutDashboard, BookOpen, FileText, HelpCircle, type LucideIcon } from "lucide-react";
import { useAuth, useLanguage } from "@/app/providers";
import { LanguageToggle } from "@/components/language-toggle";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/lib/translations";

const NAV_ITEMS: { href: string; labelKey: TranslationKey; icon: LucideIcon }[] = [
  { href: "/dashboard", labelKey: "navDashboard", icon: LayoutDashboard },
  { href: "/passbook", labelKey: "navPassbook", icon: BookOpen },
  { href: "/claims", labelKey: "navClaims", icon: FileText },
  { href: "/help", labelKey: "navHelp", icon: HelpCircle },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const { t, lang } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-10 border-b bg-card">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <div>
            <p className="text-small text-muted-foreground">{t("greeting")}</p>
            <p className="font-semibold">{lang === "hi" ? user?.nameHindi : user?.name}</p>
          </div>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ href, labelKey, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2 text-small font-medium transition-colors",
                  pathname === href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {t(labelKey)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              type="button"
              aria-label="Notifications"
              className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
            >
              <Bell className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Settings"
              className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 pb-24 md:pb-6">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-10 border-t bg-card md:hidden">
        <div className="mx-auto flex max-w-5xl items-stretch justify-around">
          {NAV_ITEMS.map(({ href, labelKey, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex min-h-[48px] flex-1 flex-col items-center justify-center gap-1 py-2 text-caption font-medium transition-colors",
                pathname === href ? "text-primary" : "text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {t(labelKey)}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
