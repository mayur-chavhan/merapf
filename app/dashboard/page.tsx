"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wallet,
  Landmark,
  ShieldCheck,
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

/**
 * Two-layer ("duotone") icon treatment for quick actions — the Guided
 * Journey direction's icon signature (.scratch/010), distinct from UX4G's
 * own flat Outlined icon font used in structural nav.
 */
function DuotoneIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="relative flex h-6 w-6 items-center justify-center">
      <Icon className="absolute h-6 w-6 text-primary/25" strokeWidth={2} />
      <Icon className="relative h-[18px] w-[18px] text-primary" strokeWidth={2.25} />
    </span>
  );
}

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

        {/* Guided Journey: balance → schemes → AI guidance → actions → claims,
            connected by the tricolor journey-path motif (.scratch/010) */}
        <div className="journey-path flex flex-col gap-4">
          {/* Hero balance card */}
          <motion.div variants={item} className="journey-step">
            <Card className="relative overflow-hidden border-none bg-gradient-to-br from-primary via-primary/50 to-white p-6 shadow-card-lg">
              <p className="text-small text-muted-foreground">{t("totalBalance")}</p>
              <p className="mt-1 text-[2rem] font-bold leading-tight text-secondary">{fmt(passbook.totalBalance)}</p>
              <p className="mt-1 flex items-center gap-1 text-small font-medium text-success">
                <ArrowUpRight className="h-4 w-4" />+{fmt(MONTHLY_INCREASE)} {t("thisMonth")}
              </p>
              <Link href="/passbook" className="mt-3 inline-block text-small font-medium text-primary hover:underline">
                {t("viewPassbook")} →
              </Link>
            </Card>
          </motion.div>

          {/* Scheme cards */}
          <motion.div
            variants={item}
            className="journey-step -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0"
          >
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

            <Card className="relative min-w-[75%] shrink-0 snap-start border-success/30 bg-success/5 p-4 shadow-glow-green md:min-w-0">
              <span className="ux4g-tag-tonal-primary ux4g-tag-s absolute -top-2.5 right-3">{t("edliTipTag")}</span>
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

          {/* AI Assistant — guidance entry points, folded into the journey rather than a standalone bar */}
          <motion.div variants={item} className="journey-step">
            <Card className="p-4 shadow-sm">
              <p className="flex items-center gap-2 font-semibold">
                <Bot className="h-4 w-4 text-primary" />
                {t("aiAssistantTitle")}
              </p>
              <p className="mt-1 text-small text-muted-foreground">{t("aiAssistantPrompt")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {AI_ACTIONS.map(({ labelKey, icon: Icon, href }) => {
                  const className =
                    "inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-small font-medium text-foreground transition-colors hover:bg-accent";
                  return href ? (
                    <Link key={labelKey} href={href} className={className}>
                      <Icon className="h-4 w-4" />
                      {t(labelKey)}
                    </Link>
                  ) : (
                    <button key={labelKey} type="button" className={className}>
                      <Icon className="h-4 w-4" />
                      {t(labelKey)}
                    </button>
                  );
                })}
              </div>
            </Card>
          </motion.div>

          {/* Quick actions grid — duotone icon treatment, no emoji */}
          <motion.div variants={item} className="journey-step grid grid-cols-3 gap-4 md:grid-cols-6">
            {QUICK_ACTIONS.map(({ labelKey, href, icon }) => (
              <Link key={href} href={href}>
                <Card className="flex flex-col items-center gap-1 p-4 text-center shadow-sm transition-all duration-200 hover:scale-[1.02] hover:shadow-md">
                  <DuotoneIcon icon={icon} />
                  <span className="text-caption font-medium">{t(labelKey)}</span>
                </Card>
              </Link>
            ))}
          </motion.div>

          {/* Active claims */}
          {activeClaim && (
            <motion.div variants={item} className="journey-step">
              <Card className="p-4 shadow-sm">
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
          <motion.div variants={item} className="journey-step">
            <Card className="border-none bg-warning/10 p-4 shadow-sm">
              <p className="flex items-center gap-2 font-semibold">
                <Lightbulb className="h-4 w-4 text-warning" />
                {t("didYouKnow")}
              </p>
              <p className="mt-2 text-small text-foreground">{t(TIP_KEYS[tipIndex])}</p>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </AppShell>
  );
}
