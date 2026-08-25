"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Settings,
  LayoutDashboard,
  BookOpen,
  FileText,
  HelpCircle,
  MoreHorizontal,
  ShieldCheck,
  Calculator,
  RefreshCw,
  Banknote,
  LogOut,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { useAuth, useLanguage } from "@/app/providers";
import { LanguageToggle } from "@/components/language-toggle";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { TranslationKey } from "@/lib/translations";
import userData from "@/data/user.json";

const NAV_ITEMS: { href: string; labelKey: TranslationKey; icon: LucideIcon }[] = [
  { href: "/dashboard", labelKey: "navDashboard", icon: LayoutDashboard },
  { href: "/passbook", labelKey: "navPassbook", icon: BookOpen },
  { href: "/claims", labelKey: "navClaims", icon: FileText },
  { href: "/help", labelKey: "navHelp", icon: HelpCircle },
];

const MORE_ITEMS: { href: string; labelKey: TranslationKey; icon: LucideIcon }[] = [
  { href: "/insurance", labelKey: "qaInsurance", icon: ShieldCheck },
  { href: "/pension/calculator", labelKey: "pensionCalcTitle", icon: Calculator },
  { href: "/transfer", labelKey: "qaTransfer", icon: RefreshCw },
  { href: "/withdraw/check", labelKey: "qaWithdraw", icon: Banknote },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { t, lang } = useLanguage();
  const [moreOpen, setMoreOpen] = useState(false);

  const kycVerified =
    userData.kyc.aadhaar === "verified" &&
    userData.kyc.pan === "verified" &&
    userData.kyc.bank === "verified";

  function handleLogout() {
    setMoreOpen(false);
    logout();
    router.push("/");
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r bg-card md:flex">
        <div className="flex items-center gap-2 px-5 py-5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <span className="text-h3 font-bold">{t("appName")}</span>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3">
          {NAV_ITEMS.map(({ href, labelKey, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-small font-medium transition-colors",
                pathname === href
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {t(labelKey)}
            </Link>
          ))}
        </nav>

        <div className="border-t px-3 py-4">
          <div className="flex items-center justify-between px-2 pb-3">
            <LanguageToggle />
            <button
              type="button"
              aria-label={t("settingsLabel")}
              className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>
          <div className="rounded-lg bg-muted/50 px-3 py-3">
            <p className="truncate font-semibold">{lang === "hi" ? user?.nameHindi : user?.name}</p>
            <p className="mt-0.5 text-caption text-muted-foreground">
              {t("uanShort")}: {user?.uan}
            </p>
            {kycVerified && (
              <span className="mt-1.5 inline-flex items-center gap-1 text-caption text-success">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t("kycVerified")}
              </span>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-card px-4 md:hidden">
        <span className="font-bold">{t("appName")}</span>
        <div className="flex items-center gap-1">
          <LanguageToggle />
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
          >
            <Bell className="h-5 w-5" />
          </button>
        </div>
      </header>

      <main className="w-full flex-1 px-4 py-6 pb-24 md:ml-64 md:pb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mx-auto max-w-5xl"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-10 border-t bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
        <div className="flex items-stretch justify-around">
          {NAV_ITEMS.map(({ href, labelKey, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 py-2 text-caption font-medium transition-colors",
                  active ? "text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="h-5 w-5" fill={active ? "currentColor" : "none"} fillOpacity={active ? 0.15 : 0} />
                {active && t(labelKey)}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            className="flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 py-2 text-caption font-medium text-muted-foreground transition-colors"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile "More" bottom sheet */}
      <Dialog open={moreOpen} onOpenChange={setMoreOpen}>
        <DialogContent className="fixed inset-x-0 bottom-0 top-auto left-0 z-50 w-full max-w-none translate-x-0 translate-y-0 rounded-t-xl rounded-b-none border-x-0 border-b-0 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:rounded-t-xl sm:rounded-b-none data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-left-0 data-[state=open]:slide-in-from-left-0 data-[state=open]:zoom-in-100 data-[state=closed]:zoom-out-100">
          <DialogTitle className="sr-only">{t("navMore")}</DialogTitle>
          <div className="flex flex-col gap-1">
            {MORE_ITEMS.map(({ href, labelKey, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMoreOpen(false)}
                className="flex min-h-[48px] items-center gap-3 rounded-lg px-3 text-body font-medium hover:bg-muted"
              >
                <Icon className="h-5 w-5 text-primary" />
                {t(labelKey)}
              </Link>
            ))}
          </div>

          <div className="my-2 border-t" />

          <div className="flex flex-col gap-1">
            <button
              type="button"
              className="flex min-h-[48px] items-center gap-3 rounded-lg px-3 text-body font-medium hover:bg-muted"
            >
              <Settings className="h-5 w-5 text-muted-foreground" />
              {t("settingsLabel")}
            </button>
            <div className="flex min-h-[48px] items-center gap-3 rounded-lg px-3 text-body font-medium hover:bg-muted">
              <LanguageToggle />
              <span className="sr-only">{t("languageLabel")}</span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-[48px] items-center gap-3 rounded-lg px-3 text-body font-medium text-destructive hover:bg-muted"
            >
              <LogOut className="h-5 w-5" />
              {t("logout")}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
