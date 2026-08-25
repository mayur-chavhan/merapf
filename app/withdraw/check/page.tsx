"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle, Languages, ArrowRight, Bot, RotateCcw } from "lucide-react";
import { useAuth, useLanguage } from "@/app/providers";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { TranslationKey } from "@/lib/translations";
import { checkEligibility, REASON_META, type WithdrawalReason, type WithdrawalResult } from "@/lib/withdrawal-rules";
import passbook from "@/data/passbook.json";
import userData from "@/data/user.json";

const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const REASON_LABEL_KEY: Record<WithdrawalReason, TranslationKey> = {
  medical: "reasonMedical",
  marriage: "reasonMarriage",
  education: "reasonEducation",
  house: "reasonHouse",
  homeLoan: "reasonHomeLoan",
  renovation: "reasonRenovation",
  unemployed: "reasonUnemployed",
  fullWithdrawal: "reasonFullWithdrawal",
  special: "reasonSpecial",
};

function monthsBetween(from: Date, to: Date) {
  return Math.max(0, (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth()));
}

function ageFromDob(dob: string) {
  const birth = new Date(dob);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now.getMonth() < birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age;
}

function buildExplanation(reason: WithdrawalReason, result: WithdrawalResult, lang: "en" | "hi") {
  if (!result.eligible) {
    return lang === "en" ? result.requirement : translateRequirementHi(reason, result.requirement);
  }
  const amount = fmt(result.maxAmount);
  const en: Record<WithdrawalReason, string> = {
    medical: `Medical advances have no minimum service requirement. Your limit is the lower of your own contribution and 6 months' salary — that comes to ${amount}.`,
    marriage: `Marriage advances allow up to 50% of your own contribution. Half of your contribution is ${amount}.`,
    education: `Education advances allow up to 50% of your own contribution. Half of your contribution is ${amount}.`,
    house: `House purchase advances allow up to 24 months' salary, capped at 75% of your total balance. That works out to ${amount}.`,
    homeLoan: `Home loan repayment allows up to 90% of your total balance — that's ${amount}.`,
    renovation: `Renovation advances allow up to 12 months' salary — that's ${amount}.`,
    unemployed: `Based on how long you've been unemployed, you can withdraw ${amount} of your total balance.`,
    fullWithdrawal: `As a retiree (58+), you can withdraw your full balance of ${amount}.`,
    special: `Special circumstance withdrawals allow up to your full own contribution, capped by the 25% minimum-balance rule — that's ${amount}.`,
  };
  const hi: Record<WithdrawalReason, string> = {
    medical: `चिकित्सा अग्रिम के लिए न्यूनतम सेवा आवश्यक नहीं है. आपकी सीमा आपके स्वयं के योगदान और 6 महीने के वेतन में से जो कम हो — यानी ${amount}.`,
    marriage: `विवाह अग्रिम में आपके स्वयं के योगदान का 50% तक मिलता है — यानी ${amount}.`,
    education: `शिक्षा अग्रिम में आपके स्वयं के योगदान का 50% तक मिलता है — यानी ${amount}.`,
    house: `घर खरीदने के लिए 24 महीने के वेतन तक, जो आपकी कुल शेष राशि के 75% तक सीमित है — यानी ${amount}.`,
    homeLoan: `होम लोन चुकाने के लिए आपकी कुल शेष राशि का 90% तक — यानी ${amount}.`,
    renovation: `नवीनीकरण के लिए 12 महीने के वेतन तक — यानी ${amount}.`,
    unemployed: `आपकी बेरोज़गारी अवधि के आधार पर, आप अपनी कुल शेष राशि में से ${amount} निकाल सकते हैं.`,
    fullWithdrawal: `58+ आयु में सेवानिवृत्त सदस्य के रूप में, आप अपनी पूरी शेष राशि ${amount} निकाल सकते हैं.`,
    special: `विशेष परिस्थिति में निकासी आपके पूरे स्वयं के योगदान तक, 25% न्यूनतम शेष नियम के अधीन — यानी ${amount}.`,
  };
  return lang === "en" ? en[reason] : hi[reason];
}

function translateRequirementHi(reason: WithdrawalReason, requirement: string) {
  if (reason === "unemployed") return "आपको कम से कम 1 महीने से बेरोज़गार होना चाहिए.";
  if (reason === "fullWithdrawal") return requirement.replace(/You must be 58 or older\. You're (\d+)\./, "आपकी आयु 58 वर्ष या उससे अधिक होनी चाहिए. आपकी आयु $1 वर्ष है.");
  const match = requirement.match(/at least (\d+) years?.*have ([\d.]+) years/);
  if (match) return `आपको कम से कम ${match[1]} वर्ष की सेवा चाहिए. आपके पास वर्तमान में ${match[2]} वर्ष हैं.`;
  return requirement;
}

export default function WithdrawCheckPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [reason, setReason] = useState<WithdrawalReason | null>(null);
  const [isEmployed, setIsEmployed] = useState<boolean | null>(null);
  const [leftMonth, setLeftMonth] = useState("");
  const [explainHindi, setExplainHindi] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isLoading, isAuthenticated, router]);

  const serviceYears = userData.serviceYears;
  const age = useMemo(() => ageFromDob(userData.dob), []);

  const monthsSinceLeaving = useMemo(() => {
    if (isEmployed !== false || !leftMonth) return 0;
    const [y, m] = leftMonth.split("-").map(Number);
    return monthsBetween(new Date(y, m - 1, 1), new Date());
  }, [isEmployed, leftMonth]);

  const result = useMemo(() => {
    if (!reason || isEmployed === null) return null;
    return checkEligibility({
      reason,
      serviceYears,
      monthlySalary: passbook.monthlySalary,
      employeeShare: passbook.employeeShare,
      totalBalance: passbook.totalBalance,
      isEmployed,
      monthsSinceLeaving,
      age,
    });
  }, [reason, isEmployed, monthsSinceLeaving, serviceYears, age]);

  if (isLoading || !isAuthenticated) return null;

  const canContinueQ3 = isEmployed === true || (isEmployed === false && leftMonth !== "");

  function selectReason(r: WithdrawalReason) {
    setReason(r);
    setStep(1);
  }

  function reset() {
    setStep(0);
    setReason(null);
    setIsEmployed(null);
    setLeftMonth("");
    setExplainHindi(false);
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="text-h2 font-semibold">{t("withdrawCheckTitle")}</h1>
        <p className="mt-1 text-small text-muted-foreground">{t("withdrawCheckSubtitle")}</p>

        {step < 3 && (
          <div className="mt-6">
            <p className="mb-2 text-caption font-medium text-muted-foreground">
              {t("questionLabel")} {step + 1} {t("ofLabel")} 3
            </p>
            <Progress value={((step + 1) / 3) * 100} />
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="q1"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <h2 className="mb-4 text-h3 font-semibold">{t("q1Title")}</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {REASON_META.map(({ id, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => selectReason(id)}
                    className="flex min-h-[96px] flex-col items-center justify-center gap-2 rounded-xl border bg-card p-4 text-center shadow-sm transition-colors hover:border-primary hover:bg-primary/5"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <span className="text-small font-medium">{t(REASON_LABEL_KEY[id])}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="q2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <h2 className="mb-4 text-h3 font-semibold">{t("q2Title")}</h2>
              <Card className="flex items-center justify-between p-5">
                <div>
                  <p className="text-h2 font-bold text-primary">{serviceYears} yrs</p>
                  <p className="mt-1 flex items-center gap-1 text-small text-success">
                    <CheckCircle2 className="h-4 w-4" /> {t("q2Confirmed")}
                  </p>
                </div>
              </Card>
              <Button className="mt-4 min-h-[48px] w-full" onClick={() => setStep(2)}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="ghost" className="mt-2 w-full" onClick={() => setStep(0)}>
                {t("backButton")}
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="q3"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25 }}
              className="mt-6"
            >
              <h2 className="mb-4 text-h3 font-semibold">{t("q3Title")}</h2>
              <div className="flex flex-col gap-3">
                <label className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border bg-card p-4 shadow-sm has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input
                    type="radio"
                    name="employed"
                    className="h-5 w-5 accent-primary"
                    checked={isEmployed === true}
                    onChange={() => setIsEmployed(true)}
                  />
                  {t("q3Employed")}
                </label>
                <label className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border bg-card p-4 shadow-sm has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input
                    type="radio"
                    name="employed"
                    className="h-5 w-5 accent-primary"
                    checked={isEmployed === false}
                    onChange={() => setIsEmployed(false)}
                  />
                  {t("q3NotEmployed")}
                </label>

                {isEmployed === false && (
                  <div>
                    <label className="mb-1 block text-small font-medium">{t("q3WhenLeft")}</label>
                    <input
                      type="month"
                      value={leftMonth}
                      max={new Date().toISOString().slice(0, 7)}
                      onChange={(e) => setLeftMonth(e.target.value)}
                      className="min-h-[48px] w-full rounded-md border bg-background px-3"
                    />
                  </div>
                )}
              </div>

              <Button className="mt-4 min-h-[48px] w-full" disabled={!canContinueQ3} onClick={() => setStep(3)}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="ghost" className="mt-2 w-full" onClick={() => setStep(1)}>
                {t("backButton")}
              </Button>
            </motion.div>
          )}

          {step === 3 && result && reason && (
            <motion.div
              key="result"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="mt-6"
            >
              <Card
                className={`border-2 p-6 ${result.eligible ? "border-success" : "border-destructive"}`}
              >
                <div className="flex items-center gap-3">
                  {result.eligible ? (
                    <CheckCircle2 className="h-8 w-8 text-success" />
                  ) : (
                    <XCircle className="h-8 w-8 text-destructive" />
                  )}
                  <h2 className="text-h3 font-semibold">
                    {result.eligible ? t("resultEligibleTitle") : t("resultNotEligibleTitle")}
                  </h2>
                </div>

                {result.eligible && (
                  <div className="mt-4">
                    <p className="text-small text-muted-foreground">{t("maxWithdrawalLabel")}</p>
                    <p className="text-h1 font-bold text-primary">{fmt(result.maxAmount)}</p>
                  </div>
                )}

                <p className="mt-4 text-body">
                  {buildExplanation(reason, result, explainHindi ? "hi" : "en")}
                </p>

                {result.frequencyNote && (
                  <p className="mt-2 text-small text-muted-foreground">{result.frequencyNote}</p>
                )}

                {result.eligible && result.minBalanceRequired > 0 && (
                  <p className="mt-3 rounded-md bg-muted p-3 text-small">
                    {fmt(result.balanceAfterWithdrawal)} {t("balanceRemainingLabel")}
                  </p>
                )}

                {result.tdsApplies && (
                  <p className="mt-3 rounded-md bg-warning/10 p-3 text-small text-warning-foreground">
                    {t("tdsNote")}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-2">
                  {result.eligible && (
                    <Button asChild className="min-h-[48px] w-full">
                      <Link href={`/claim/file?reason=${reason}&amount=${result.maxAmount}`}>
                        {t("startWithdrawal")} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    className="min-h-[48px] w-full"
                    onClick={() => setExplainHindi((v) => !v)}
                  >
                    <Languages className="h-4 w-4" /> {t("explainInHindi")}
                  </Button>
                  <Button asChild variant="outline" className="min-h-[48px] w-full">
                    <Link href="/help">
                      <Bot className="h-4 w-4" /> {t("talkToAiAssistant")}
                    </Link>
                  </Button>
                  <Button variant="ghost" className="min-h-[48px] w-full" onClick={reset}>
                    <RotateCcw className="h-4 w-4" /> {t("startOver")}
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppShell>
  );
}
