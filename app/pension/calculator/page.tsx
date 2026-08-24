"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Bot, Download, Languages, Sparkles } from "lucide-react";
import { useAuth, useLanguage } from "@/app/providers";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import userData from "@/data/user.json";

const PENSIONABLE_SALARY_CAP = 15000;
const MAX_PENSION = 15000;
const EPS_FACTOR = 0.00833;

const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function yearsMonths(decimalYears: number) {
  const years = Math.floor(decimalYears);
  const months = Math.round((decimalYears - years) * 12);
  return `${years} years ${months} months`;
}

function calcPension(pensionableSalary: number, serviceYears: number) {
  const raw = pensionableSalary * EPS_FACTOR * serviceYears;
  return Math.min(raw, MAX_PENSION);
}

function buildInsight(currentService: number, pension: number, lang: "en" | "hi") {
  if (currentService < 10) {
    const moreYears = Math.ceil(10 - currentService);
    return lang === "en"
      ? `To qualify for pension, you need 10 years of service. You currently have ${currentService.toFixed(1)}. Keep contributing for ${moreYears} more years to unlock your monthly pension.`
      : `पेंशन के लिए पात्र होने के लिए, आपको 10 वर्ष की सेवा चाहिए. आपके पास वर्तमान में ${currentService.toFixed(1)} वर्ष हैं. अपनी मासिक पेंशन अनलॉक करने के लिए ${moreYears} और वर्षों तक योगदान जारी रखें.`;
  }
  if (currentService < 20) {
    return lang === "en"
      ? `Your pension will be ${fmt(pension)}. Working 5 more years increases it significantly.`
      : `आपकी पेंशन ${fmt(pension)} होगी. 5 और वर्ष काम करने से यह काफी बढ़ जाएगी.`;
  }
  return lang === "en"
    ? "You qualify for maximum pension. Consider deferring to age 60 for +4%."
    : "आप अधिकतम पेंशन के लिए पात्र हैं. +4% के लिए आयु 60 तक टालने पर विचार करें.";
}

export default function PensionCalculatorPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { t } = useLanguage();
  const { toast } = useToast();
  const router = useRouter();

  const [currentService, setCurrentService] = useState(userData.serviceYears);
  const [yearsToRetirement, setYearsToRetirement] = useState(26);
  const [expectedSalary, setExpectedSalary] = useState(75000);
  const [explainHindi, setExplainHindi] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isLoading, isAuthenticated, router]);

  const totalServiceYears = Math.floor(currentService + yearsToRetirement);
  const pensionableSalary = Math.min(expectedSalary, PENSIONABLE_SALARY_CAP);
  const pension = useMemo(
    () => calcPension(pensionableSalary, totalServiceYears),
    [pensionableSalary, totalServiceYears]
  );
  const deferredPension = Math.min(pension * 1.04, MAX_PENSION);
  const fiveMoreYearsPension = calcPension(pensionableSalary, totalServiceYears + 5);
  const showDoublesTip = totalServiceYears >= 10 && fiveMoreYearsPension >= pension * 1.8;

  if (isLoading || !isAuthenticated) return null;

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-2">
          <Bot className="h-7 w-7 text-primary" />
          <h1 className="text-h2 font-semibold">{t("pensionCalcTitle")}</h1>
        </div>
        <p className="mt-1 text-small text-muted-foreground">{t("pensionCalcSubtitle")}</p>

        <Card className="mt-6 flex flex-col gap-6 p-5">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-small font-medium">{t("sliderCurrentService")}</label>
              <span className="font-semibold text-primary">{yearsMonths(currentService)}</span>
            </div>
            <Slider
              value={[currentService]}
              min={0}
              max={40}
              step={1}
              onValueChange={([v]) => setCurrentService(v)}
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-small font-medium">{t("sliderYearsToRetirement")}</label>
              <span className="font-semibold text-primary">{yearsToRetirement} years</span>
            </div>
            <Slider
              value={[yearsToRetirement]}
              min={0}
              max={40}
              step={1}
              onValueChange={([v]) => setYearsToRetirement(v)}
            />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-small font-medium">{t("sliderExpectedSalary")}</label>
              <span className="font-semibold text-primary">{fmt(expectedSalary)}/mo</span>
            </div>
            <Slider
              value={[expectedSalary]}
              min={15000}
              max={200000}
              step={5000}
              onValueChange={([v]) => setExpectedSalary(v)}
            />
          </div>
        </Card>

        <motion.div key={pension} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
          <Card className="mt-4 border-2 border-primary bg-primary/5 p-6 text-center">
            <p className="text-small text-muted-foreground">{t("estimatedMonthlyPension")}</p>
            <p className="text-h1 font-bold text-primary">{fmt(pension)}</p>
            <p className="mt-1 text-small text-muted-foreground">{t("startingAtAge58")}</p>
          </Card>
        </motion.div>

        <Card className="mt-4 p-4">
          <p className="text-small text-muted-foreground">
            {pensionableSalary.toLocaleString("en-IN")} × {EPS_FACTOR} × {totalServiceYears} years = {fmt(pension)}/month
            <span className="block">(max monthly pension is capped at {fmt(MAX_PENSION)})</span>
          </p>
        </Card>

        <Card className="mt-4 flex items-start gap-3 border-primary/30 bg-primary/5 p-4">
          <Bot className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p className="text-small">{buildInsight(currentService, pension, explainHindi ? "hi" : "en")}</p>
        </Card>

        <Card className="mt-4 flex flex-col gap-2 p-4">
          <p className="flex items-center gap-2 text-small">
            <Sparkles className="h-4 w-4 text-warning" />
            Defer pension to age 60 → +4% = {fmt(deferredPension)}
          </p>
          {showDoublesTip && (
            <p className="flex items-center gap-2 text-small">
              <Sparkles className="h-4 w-4 text-warning" />
              Work 5 more years → pension doubles
            </p>
          )}
        </Card>

        <Card className="mt-4 p-4">
          <p className="mb-2 font-semibold">{t("requirementsTitle")}</p>
          <ul className="list-disc space-y-1 pl-5 text-small text-muted-foreground">
            <li>{t("reqServiceYears")}</li>
            <li>{t("reqAge")}</li>
            <li>{t("reqSalaryCap")}</li>
          </ul>
        </Card>

        <div className="mt-6 flex flex-col gap-2">
          <Button
            className="min-h-[48px] w-full"
            onClick={() => toast({ description: t("downloadStarted") })}
          >
            <Download className="h-4 w-4" /> {t("downloadProjection")}
          </Button>
          <Button variant="outline" className="min-h-[48px] w-full" onClick={() => setExplainHindi((v) => !v)}>
            <Languages className="h-4 w-4" /> {t("explainInHindi")}
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
