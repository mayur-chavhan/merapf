"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, ArrowRight, Bot, CheckCircle2, PartyPopper } from "lucide-react";
import { useAuth, useLanguage } from "@/app/providers";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import passbook from "@/data/passbook.json";
import userData from "@/data/user.json";

const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const MOCK_TRANSFER_ID = "TRF-2026-08-0007";

const BENEFIT_KEYS = ["benefitPensionYears", "benefitEdli", "benefitTds", "benefitSimpler"] as const;

export default function TransferPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();

  const [confirmed, setConfirmed] = useState(false);
  const [confirmError, setConfirmError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) return null;

  const oldAccount = passbook.oldAccounts[0];
  const newTotalBalance = passbook.totalBalance + oldAccount.balance;
  const newServiceYears = userData.serviceYears + oldAccount.serviceYears;

  function submit() {
    if (!confirmed) {
      setConfirmError(true);
      return;
    }
    setConfirmError(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <AppShell>
        <div className="mx-auto max-w-lg text-center">
          <motion.div
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success/10 text-success"
          >
            <PartyPopper className="h-10 w-10" />
          </motion.div>
          <h1 className="mt-6 text-h2 font-semibold">{t("transferSubmittedTitle")}</h1>

          <Card className="mt-6 p-6 text-left">
            <div className="flex items-center justify-between">
              <span className="text-small text-muted-foreground">{t("transferIdLabel")}</span>
              <span className="font-mono font-semibold">{MOCK_TRANSFER_ID}</span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-small text-muted-foreground">{t("expectedSettlementLabel")}</span>
              <span className="font-semibold">{t("transferEtaValue")}</span>
            </div>
          </Card>

          <Card className="mt-4 flex items-start gap-3 border-primary/30 bg-primary/5 p-4 text-left">
            <Bot className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <p className="text-small">
              After transfer, your total balance will be {fmt(newTotalBalance)} and your service years will count as{" "}
              {yearsMonths(newServiceYears)}.
            </p>
          </Card>

          <div className="mt-6 flex flex-col gap-2">
            <Button asChild className="min-h-[48px] w-full">
              <Link href="/dashboard">
                {t("backToDashboard")} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="text-h2 font-semibold">{t("actionTransfer")}</h1>

        <Card className="mt-6 border-2 border-primary bg-primary/5 p-5">
          <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <h2 className="text-h3 font-semibold">{t("aiFoundTitle")}</h2>
          </div>
          <p className="mt-3 text-small">{t("oldAccountIntro")}</p>

          <div className="mt-3 flex flex-col gap-2 rounded-lg bg-card p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-small text-muted-foreground">{t("previousEmployerLabel")}</span>
              <span className="font-medium">{oldAccount.employer}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-small text-muted-foreground">{t("pfAccountLabel")}</span>
              <span className="font-mono font-medium">{oldAccount.pfAccount}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-small text-muted-foreground">{t("balanceLabel")}</span>
              <span className="font-semibold text-primary">{fmt(oldAccount.balance)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-small text-muted-foreground">{t("lastContributionLabel")}</span>
              <span className="font-medium">
                {new Date(oldAccount.lastContribution).toLocaleDateString("en-IN", { year: "numeric", month: "long" })}
              </span>
            </div>
          </div>

          <p className="mt-3 flex items-start gap-2 rounded-md bg-warning/10 p-3 text-small text-warning-foreground">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            {t("inactiveWarning")}
          </p>
        </Card>

        <Card className="mt-4 p-5">
          <p className="mb-3 font-semibold">{t("transferBenefitsTitle")}</p>
          <ul className="flex flex-col gap-2">
            {BENEFIT_KEYS.map((key) => (
              <li key={key} className="flex items-start gap-2 text-small">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                {t(key)}
              </li>
            ))}
          </ul>
        </Card>

        <Card className="mt-4 p-5">
          <p className="mb-3 font-semibold">{t("transferFormTitle")}</p>
          <div className="flex flex-col gap-3">
            <div>
              <label className="mb-1 block text-small font-medium text-muted-foreground">{t("transferFromLabel")}</label>
              <p className="min-h-[48px] rounded-md border bg-muted px-3 py-3 font-medium">{oldAccount.employer}</p>
            </div>
            <div>
              <label className="mb-1 block text-small font-medium text-muted-foreground">{t("transferToLabel")}</label>
              <p className="min-h-[48px] rounded-md border bg-muted px-3 py-3 font-medium">{userData.currentEmployer}</p>
            </div>
            <div>
              <label className="mb-1 block text-small font-medium text-muted-foreground">{t("amountToTransferLabel")}</label>
              <p className="min-h-[48px] rounded-md border bg-muted px-3 py-3 font-medium">{fmt(oldAccount.balance)}</p>
            </div>
            <div>
              <label className="mb-1 block text-small font-medium text-muted-foreground">{t("pensionServiceAddedLabel")}</label>
              <p className="min-h-[48px] rounded-md border bg-muted px-3 py-3 font-medium">{oldAccount.serviceYears} years</p>
            </div>
          </div>

          <label className="mt-4 flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border bg-card p-4 shadow-sm has-[:checked]:border-primary has-[:checked]:bg-primary/5">
            <input
              type="checkbox"
              className="mt-0.5 h-5 w-5 accent-primary"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
            />
            <span className="text-small">{t("confirmDetailsCheckbox")}</span>
          </label>
          {confirmError && <p className="mt-1 text-small text-destructive">{t("confirmDetailsCheckbox")}</p>}

          <Button className="mt-4 min-h-[48px] w-full" onClick={submit}>
            {t("submitTransfer")} <ArrowRight className="h-4 w-4" />
          </Button>
        </Card>
      </div>
    </AppShell>
  );
}

function yearsMonths(decimalYears: number) {
  const years = Math.floor(decimalYears);
  const months = Math.round((decimalYears - years) * 12);
  return `${years} years, ${months} months`;
}
