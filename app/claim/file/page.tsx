"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { z } from "zod";
import { CheckCircle2, ChevronRight, Landmark, ShieldCheck, Bot, ArrowRight, PartyPopper } from "lucide-react";
import { useAuth, useLanguage } from "@/app/providers";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import passbook from "@/data/passbook.json";
import userData from "@/data/user.json";
import type { WithdrawalReason } from "@/lib/withdrawal-rules";

const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const MOCK_CLAIM_ID = "CLM-2026-08-0042";
const MOCK_ETA = "2026-08-29";

type ClaimCategory = "PF Advance" | "Full Settlement" | "Pension Withdrawal";

const CATEGORIES: ClaimCategory[] = ["PF Advance", "Full Settlement", "Pension Withdrawal"];

const CATEGORY_DESC: Record<ClaimCategory, string> = {
  "PF Advance":
    "Partial withdrawal from your own PF balance for medical, education, marriage, or housing needs. Your account stays open.",
  "Full Settlement":
    "Withdraw your entire PF balance. Available if you've been unemployed for 2+ months, or have retired at 58+.",
  "Pension Withdrawal": "Withdraw your EPS pension corpus as a lump sum. Only available with under 10 years of pensionable service.",
};

const REASON_MAP: Partial<Record<WithdrawalReason, { category: ClaimCategory; subReason: string; purpose: string }>> = {
  medical: { category: "PF Advance", subReason: "Medical", purpose: "Medical emergency" },
  marriage: { category: "PF Advance", subReason: "Marriage", purpose: "Marriage expenses" },
  education: { category: "PF Advance", subReason: "Education", purpose: "Education expenses" },
  house: { category: "PF Advance", subReason: "House Purchase", purpose: "House purchase" },
  homeLoan: { category: "PF Advance", subReason: "Home Loan", purpose: "Home loan repayment" },
  renovation: { category: "PF Advance", subReason: "Renovation", purpose: "Home renovation" },
  special: { category: "PF Advance", subReason: "Special Circumstances", purpose: "Special circumstances" },
  unemployed: { category: "Full Settlement", subReason: "Unemployment", purpose: "Unemployment (job loss)" },
  fullWithdrawal: { category: "Full Settlement", subReason: "Retirement", purpose: "Retirement" },
};

function formatEta(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });
}

function ClaimFileWizard() {
  const { isAuthenticated, isLoading } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();

  const incoming = useMemo(() => {
    const reasonParam = searchParams.get("reason") as WithdrawalReason | null;
    const mapped = (reasonParam && REASON_MAP[reasonParam]) || REASON_MAP.medical!;
    const amountParam = Number(searchParams.get("amount"));
    return {
      ...mapped,
      maxAmount: amountParam > 0 ? amountParam : passbook.employeeShare,
      autoSelected: Boolean(reasonParam),
    };
  }, [searchParams]);

  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<ClaimCategory>(incoming.category);
  const [subReason, setSubReason] = useState<string | undefined>(incoming.subReason);
  const [purpose, setPurpose] = useState(incoming.purpose);
  const [changingType, setChangingType] = useState(false);
  const [amount, setAmount] = useState(incoming.maxAmount);
  const [amountError, setAmountError] = useState<string | null>(null);
  const [declared, setDeclared] = useState(false);
  const [declarationError, setDeclarationError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) return null;

  const maxAmount = incoming.maxAmount;
  const interestImpact = amount * 0.0825;
  const declarationText =
    subReason === "Medical" ? "I declare this is for medical treatment" : `I declare this claim is for ${purpose.toLowerCase()}`;

  function selectCategory(next: ClaimCategory) {
    setCategory(next);
    if (next !== incoming.category) {
      setSubReason(undefined);
      setPurpose("General purpose");
    } else {
      setSubReason(incoming.subReason);
      setPurpose(incoming.purpose);
    }
    setChangingType(false);
  }

  function goToStep3() {
    const parsed = z
      .number()
      .positive("Enter an amount greater than ₹0")
      .max(maxAmount, `Amount cannot exceed ${fmt(maxAmount)}`)
      .safeParse(amount);
    if (!parsed.success) {
      setAmountError(parsed.error.issues[0]?.message ?? "Invalid amount");
      return;
    }
    setAmountError(null);
    setStep(3);
  }

  function submitClaim() {
    if (!z.literal(true).safeParse(declared).success) {
      setDeclarationError("Please confirm the declaration to continue");
      return;
    }
    setDeclarationError(null);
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
          <h1 className="mt-6 text-h2 font-semibold">{t("claimSubmittedTitle")}</h1>

          <Card className="mt-6 p-6 text-left">
            <div className="flex items-center justify-between">
              <span className="text-small text-muted-foreground">{t("claimIdLabel")}</span>
              <span className="font-mono font-semibold">{MOCK_CLAIM_ID}</span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-small text-muted-foreground">{t("expectedSettlementLabel")}</span>
              <span className="font-semibold">{formatEta(MOCK_ETA)}</span>
            </div>
          </Card>

          <p className="mt-4 text-small text-muted-foreground">{t("notifyPromise")}</p>

          <div className="mt-6 flex flex-col gap-2">
            <Button asChild className="min-h-[48px] w-full">
              <Link href="/claims">
                {t("trackClaimButton")} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="min-h-[48px] w-full">
              <Link href="/dashboard">{t("backToDashboard")}</Link>
            </Button>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="text-h2 font-semibold">{t("claimFileTitle")}</h1>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-caption font-medium text-muted-foreground">
              {t("stepLabel")} {step + 1} {t("ofLabel")} 4
            </p>
            <p className="tracking-widest text-primary">
              {"●".repeat(step + 1)}
              <span className="text-muted-foreground/40">{"○".repeat(3 - step)}</span>
            </p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }} className="mt-6">
              <h2 className="mb-4 text-h3 font-semibold">{t("step1Title")}</h2>

              <Card className="border-2 border-success/40 bg-success/5 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-success" />
                    <div>
                      <p className="text-h3 font-semibold">
                        {category}
                        {subReason ? ` (${subReason})` : ""}
                      </p>
                      {incoming.autoSelected && category === incoming.category && (
                        <p className="mt-1 text-small text-muted-foreground">{t("claimTypeAutoSelected")}</p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setChangingType((v) => !v)}
                    className="text-small font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {t("changeLabel")}
                  </button>
                </div>
              </Card>

              {changingType && (
                <div className="mt-4 flex flex-col gap-3">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => selectCategory(c)}
                      className={`flex min-h-[48px] flex-col items-start gap-1 rounded-xl border bg-card p-4 text-left shadow-sm transition-colors hover:border-primary hover:bg-primary/5 ${
                        category === c ? "border-primary bg-primary/5" : ""
                      }`}
                    >
                      <span className="font-medium">
                        {c === "PF Advance" ? t("claimTypePfAdvance") : c === "Full Settlement" ? t("claimTypeFullSettlement") : t("claimTypePensionWithdrawal")}
                      </span>
                      <span className="text-small text-muted-foreground">{CATEGORY_DESC[c]}</span>
                    </button>
                  ))}
                </div>
              )}

              <Button className="mt-6 min-h-[48px] w-full" onClick={() => setStep(1)}>
                {t("continueButton")} <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }} className="mt-6">
              <h2 className="mb-4 text-h3 font-semibold">{t("step2Title")}</h2>

              <div className="flex flex-col gap-3">
                <Card className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <Landmark className="h-5 w-5 text-success" />
                    <div>
                      <p className="text-small text-muted-foreground">{t("bankLabel")}</p>
                      <p className="font-medium">
                        {userData.kyc.bankAccount} ({userData.kyc.bankName})
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success" />
                    <button type="button" className="text-small font-medium text-primary underline-offset-4 hover:underline">
                      {t("changeLabel")}
                    </button>
                  </div>
                </Card>

                <Card className="flex items-center justify-between p-4">
                  <div>
                    <p className="text-small text-muted-foreground">{t("aadhaarLabel")}</p>
                    <p className="font-medium">{userData.kyc.aadhaarNumber}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-success text-success-foreground">{t("linkedBadge")}</Badge>
                    <button type="button" className="text-small font-medium text-primary underline-offset-4 hover:underline">
                      {t("changeLabel")}
                    </button>
                  </div>
                </Card>

                <Card className="flex items-center justify-between p-4">
                  <div>
                    <p className="text-small text-muted-foreground">{t("panLabel")}</p>
                    <p className="font-medium">{userData.kyc.panNumber}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-success text-success-foreground">{t("linkedBadge")}</Badge>
                    <button type="button" className="text-small font-medium text-primary underline-offset-4 hover:underline">
                      {t("changeLabel")}
                    </button>
                  </div>
                </Card>
              </div>

              <Card className="mt-4 flex items-start gap-3 border-primary/30 bg-primary/5 p-4">
                <Bot className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-small">{t("kycAllVerified")}</p>
              </Card>

              <Button className="mt-6 min-h-[48px] w-full" onClick={() => setStep(2)}>
                {t("continueButton")} <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="ghost" className="mt-2 w-full" onClick={() => setStep(0)}>
                {t("backButton")}
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }} className="mt-6">
              <h2 className="mb-4 text-h3 font-semibold">{t("step3Title")}</h2>

              <label className="mb-1 block text-small font-medium">
                {t("amountLabel")} <span className="text-muted-foreground">({t("maxAmountLabel")}: {fmt(maxAmount)})</span>
              </label>
              <div className="flex items-center gap-2 rounded-md border bg-background px-3">
                <span className="text-muted-foreground">₹</span>
                <input
                  type="number"
                  min={0}
                  max={maxAmount}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="min-h-[48px] w-full bg-transparent outline-none"
                />
              </div>
              {amountError && <p className="mt-1 text-small text-destructive">{amountError}</p>}

              <div className="mt-4">
                <Slider value={[Math.min(amount, maxAmount)]} max={maxAmount} step={1000} onValueChange={([v]) => setAmount(v)} />
              </div>

              <div className="mt-4">
                <p className="text-small text-muted-foreground">{t("purposeLabel")}</p>
                <p className="font-medium">{purpose}</p>
              </div>

              {amount > 0 && (
                <Card className="mt-4 flex items-start gap-3 border-warning/30 bg-warning/10 p-4">
                  <Bot className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
                  <p className="text-small">
                    Withdrawing {fmt(amount)} will reduce your annual interest by {fmt(interestImpact)}. Consider a smaller amount if possible.
                  </p>
                </Card>
              )}

              <Button className="mt-6 min-h-[48px] w-full" onClick={goToStep3}>
                {t("continueButton")} <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="ghost" className="mt-2 w-full" onClick={() => setStep(1)}>
                {t("backButton")}
              </Button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="s4" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }} className="mt-6">
              <h2 className="mb-4 text-h3 font-semibold">{t("step4Title")}</h2>

              <Card className="p-5">
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="text-small text-muted-foreground">{t("summaryTypeLabel")}</span>
                  <span className="font-medium">
                    {category}
                    {subReason ? ` (${subReason})` : ""}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b py-3">
                  <span className="text-small text-muted-foreground">{t("amountLabel")}</span>
                  <span className="font-semibold text-primary">{fmt(amount)}</span>
                </div>
                <div className="flex items-center justify-between border-b py-3">
                  <span className="text-small text-muted-foreground">{t("bankLabel")}</span>
                  <span className="font-medium">
                    {userData.kyc.bankAccount} ({userData.kyc.bankName})
                  </span>
                </div>
                <div className="flex items-center justify-between pt-3">
                  <span className="text-small text-muted-foreground">{t("summaryEtaLabel")}</span>
                  <span className="font-medium">{t("etaValue")}</span>
                </div>
              </Card>

              {amount < 500000 && (
                <Card className="mt-4 flex items-center gap-2 border-success/30 bg-success/5 p-3 text-small text-success">
                  <ShieldCheck className="h-4 w-4" /> {t("autoSettlementNote")}
                </Card>
              )}

              <label className="mt-4 flex min-h-[48px] cursor-pointer items-start gap-3 rounded-xl border bg-card p-4 shadow-sm has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                <input
                  type="checkbox"
                  className="mt-0.5 h-5 w-5 accent-primary"
                  checked={declared}
                  onChange={(e) => setDeclared(e.target.checked)}
                />
                <span className="text-small">{declarationText}</span>
              </label>
              {declarationError && <p className="mt-1 text-small text-destructive">{declarationError}</p>}

              <Button className="mt-6 min-h-[48px] w-full" onClick={submitClaim}>
                {t("submitClaim")} <ChevronRight className="h-4 w-4" />
              </Button>
              <Button variant="ghost" className="mt-2 w-full" onClick={() => setStep(2)}>
                {t("backButton")}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppShell>
  );
}

export default function ClaimFilePage() {
  return (
    <Suspense fallback={null}>
      <ClaimFileWizard />
    </Suspense>
  );
}
