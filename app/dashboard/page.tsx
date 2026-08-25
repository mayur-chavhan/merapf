"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wallet,
  Landmark,
  ShieldCheck,
  Sparkles,
  Bot,
  BookOpen,
  Home,
  RefreshCw,
  FileText,
  Shield,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { useAuth, useLanguage } from "@/app/providers";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import type { TranslationKey } from "@/lib/translations";
import passbook from "@/data/passbook.json";
import claimsData from "@/data/claims.json";
import userData from "@/data/user.json";

const MONTHLY_INCREASE = 4210;
const EPS_MONTHLY_PENSION = 680;

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const AI_ACTIONS: { labelKey: TranslationKey; icon: LucideIcon; href?: string }[] = [
  { labelKey: "actionWithdraw", icon: Home, href: "/withdraw/check" },
  { labelKey: "actionTransfer", icon: RefreshCw, href: "/transfer" },
  { labelKey: "actionCheckClaim", icon: FileText, href: "/claims" },
  { labelKey: "actionUpdateKyc", icon: CheckCircle2 },
  { labelKey: "actionFileGrievance", icon: Bot },
];

const QUICK_ACTIONS: { labelKey: TranslationKey; icon: LucideIcon; href: string }[] = [
  { labelKey: "navPassbook", icon: BookOpen, href: "/passbook" },
  { labelKey: "qaWithdraw", icon: Home, href: "/withdraw/check" },
  { labelKey: "qaTransfer", icon: RefreshCw, href: "/transfer" },
  { labelKey: "navClaims", icon: FileText, href: "/claims" },
  { labelKey: "qaInsurance", icon: Shield, href: "/insurance" },
  { labelKey: "navHelp", icon: HelpCircle, href: "/help" },
];

const TIP_KEYS: TranslationKey[] = ["tipEdli", "tipTransfer", "tipInterest"];
const TIP_INTERVAL_MS = 6000;

function formatShortDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function DashboardPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isLoading, isAuthenticated, router]);

  useEffect(() => {
    const id = setInterval(() => setTipIndex((i) => (i + 1) % TIP_KEYS.length), TIP_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  if (isLoading || !isAuthenticated) {
    return null;
  }

  const kycVerified =
    userData.kyc.aadhaar === "verified" &&
    userData.kyc.pan === "verified" &&
    userData.kyc.bank === "verified";

  const activeClaim = claimsData.activeClaims[0];

  return (
    <AppShell>
      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-4">
        <motion.div variants={item} className="flex flex-wrap items-center gap-x-4 gap-y-1 text-small text-muted-foreground">
          <span>
            {t("uanShort")}: {userData.uan}
          </span>
          {kycVerified && (
            <span className="inline-flex items-center gap-1 text-success">
              <CheckCircle2 className="h-4 w-4" />
              {t("kycVerified")}
            </span>
          )}
        </motion.div>

        {/* Hero balance card */}
        <motion.div variants={item}>
          <Card className="relative overflow-hidden border-none bg-gradient-primary p-6 shadow-card-lg">
            <p className="text-small text-muted-foreground">{t("totalBalance")}</p>
            <p className="mt-1 text-[2rem] font-bold leading-tight text-primary">{fmt(passbook.totalBalance)}</p>
            <p className="mt-1 flex items-center gap-1 text-small font-medium text-success">
              <ArrowUpRight className="h-4 w-4" />+{fmt(MONTHLY_INCREASE)} {t("thisMonth")}
            </p>
            <Link href="/passbook" className="mt-3 inline-block text-small font-medium text-primary hover:underline">
              {t("viewPassbook")} →
            </Link>
          </Card>
        </motion.div>

        {/* Scheme cards */}
        <motion.div variants={item} className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          <Card className="min-w-[75%] shrink-0 snap-start p-4 shadow-sm md:min-w-0">
            <div className="flex items-center gap-2 text-secondary">
              <Wallet className="h-5 w-5" />
              <span className="font-semibold">{t("epfTitle")}</span>
            </div>
            <p className="mt-2 text-heading font-bold">{fmt(passbook.employeeShare + passbook.employerShare)}</p>
            <p className="text-small text-muted-foreground">{t("epfSubtitle")}</p>
          </Card>

          <Card className="min-w-[75%] shrink-0 snap-start p-4 shadow-sm md:min-w-0">
            <div className="flex items-center gap-2 text-secondary">
              <Landmark className="h-5 w-5" />
              <span className="font-semibold">{t("epsTitle")}</span>
            </div>
            <p className="mt-2 text-heading font-bold">{fmt(passbook.epsShare)}</p>
            <p className="text-small text-muted-foreground">{t("epsSubtitle")}</p>
            <p className="mt-1 text-caption text-muted-foreground">
              {fmt(EPS_MONTHLY_PENSION)}/mo {t("epsEstMonthly")}
            </p>
            <span className="mt-1 inline-block text-small font-medium text-primary">{t("calculate")} →</span>
          </Card>

          <Card className="min-w-[75%] shrink-0 snap-start border-success/30 bg-success/5 p-4 shadow-glow-green ring-2 ring-success/20 md:min-w-0">
            <div className="flex items-center gap-2 text-secondary">
              <ShieldCheck className="h-5 w-5 text-success" />
              <span className="font-semibold">{t("edliTitle")}</span>
            </div>
            <p className="mt-2 text-heading font-bold">{fmt(700000)}</p>
            <p className="text-small text-muted-foreground">{t("edliSubtitle")}</p>
            <Link href="/insurance" className="mt-1 inline-block text-small font-medium text-primary hover:underline">
              {t("knowMore")} →
            </Link>
          </Card>
        </motion.div>

        {/* AI Assistant bar */}
        <motion.div variants={item}>
          <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 p-4 shadow-sm">
            <p className="flex items-center gap-2 font-semibold text-primary">
              <Sparkles className="h-5 w-5" />
              {t("aiAssistantTitle")}
            </p>
            <p className="mt-1 text-small text-muted-foreground">{t("aiAssistantPrompt")}</p>
            <div className="-mx-4 mt-3 flex gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
              {AI_ACTIONS.map(({ labelKey, icon: Icon, href }) => {
                const className =
                  "flex min-w-[84px] shrink-0 flex-col items-center gap-2 rounded-xl border border-border/50 bg-white p-3 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-95 md:min-w-0";
                const content = (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <span className="text-caption font-medium text-foreground">{t(labelKey)}</span>
                  </>
                );
                return href ? (
                  <Link key={labelKey} href={href} className={className}>
                    {content}
                  </Link>
                ) : (
                  <button key={labelKey} type="button" className={className}>
                    {content}
                  </button>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* Quick actions grid */}
        <motion.div variants={item} className="grid grid-cols-3 gap-4 md:grid-cols-6">
          {QUICK_ACTIONS.map(({ labelKey, href, icon: Icon }) => (
            <Link key={href} href={href}>
              <Card className="flex flex-col items-center gap-1 p-4 text-center shadow-sm transition-all duration-200 hover:scale-[1.02] hover:shadow-md">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="text-caption font-medium">{t(labelKey)}</span>
              </Card>
            </Link>
          ))}
        </motion.div>

        {/* Active claims */}
        {activeClaim && (
          <motion.div variants={item}>
            <Card className="border-l-4 border-warning bg-gradient-warm p-4 shadow-sm">
              <p className="flex items-center gap-2 font-semibold text-warning">
                <Clock className="h-4 w-4" />
                {activeClaim.type} — {formatShortDate(activeClaim.filedDate)}
              </p>
              <p className="mt-1 text-small text-muted-foreground">
                {t("expectedSettlement")}: {formatShortDate(activeClaim.eta)}
              </p>
              <Link href="/claims" className="mt-2 inline-block text-small font-medium text-primary hover:underline">
                {t("track")} →
              </Link>
            </Card>
          </motion.div>
        )}

        {/* Did you know? */}
        <motion.div variants={item}>
          <Card className="border-none bg-warning/10 p-4 shadow-sm">
            <p className="flex items-center gap-2 font-semibold">
              <Lightbulb className="h-4 w-4 text-warning" />
              {t("didYouKnow")}
            </p>
            <p className="mt-2 text-small text-foreground">{t(TIP_KEYS[tipIndex])}</p>
          </Card>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
