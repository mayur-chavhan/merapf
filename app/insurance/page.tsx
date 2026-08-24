"use client";

import { motion } from "framer-motion";
import { Users, FileText, Download, Info, ShieldCheck, AlertCircle } from "lucide-react";
import userData from "@/data/user.json";
import { useLanguage } from "@/app/providers";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { TranslationKey } from "@/lib/translations";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const CLAIM_ITEMS = [
  {
    icon: Wallet,
    titleKey: "claimItemEpfTitle" as TranslationKey,
    descKey: "claimItemEpfDesc" as TranslationKey,
  },
  {
    icon: ShieldCheck,
    titleKey: "claimItemEdliTitle" as TranslationKey,
    descKey: "claimItemEdliDesc" as TranslationKey,
  },
  {
    icon: Users,
    titleKey: "claimItemPensionTitle" as TranslationKey,
    descKey: "claimItemPensionDesc" as TranslationKey,
  },
];

const DOCUMENTS = [
  { icon: FileText, labelKey: "docDeathCertificate" as TranslationKey },
  { icon: Users, labelKey: "docNomineeId" as TranslationKey },
  { icon: AlertCircle, labelKey: "docSuccessionCertificate" as TranslationKey },
  { icon: FileText, labelKey: "docFormsFilled" as TranslationKey },
];

import { Wallet } from "lucide-react";

export default function InsurancePage() {
  const { t } = useLanguage();
  const nominee = userData.nominee;

  return (
    <AppShell>
      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-4">
        {/* Hero Card - EDLI Coverage */}
        <motion.div variants={item}>
          <Card className="overflow-hidden border-none bg-gradient-to-br from-primary/15 via-card to-card p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge className="mb-2 bg-primary/20 text-primary border-primary/30">{t("insuranceHeroTag")}</Badge>
                <p className="text-3xl font-bold text-secondary">{fmt(700000)}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t("insuranceCoverageNote")}</p>
              </div>
              <ShieldCheck className="h-16 w-16 text-primary/30 shrink-0 mt-2" />
            </div>
            <p className="mt-4 text-sm font-medium text-success">{t("insuranceComparison")}</p>
          </Card>
        </motion.div>

        {/* Nominee Card */}
        <motion.div variants={item}>
          <Card className="p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold">{t("nomineeCardTitle")}</p>
                  <p className="text-sm text-muted-foreground">
                    {nominee.name} · {t("nomineeRelationLabel")}: {nominee.relationship}
                  </p>
                </div>
              </div>
              <span className="text-xs text-muted-foreground">{t("nomineeUpdatedLabel")}: {nominee.updated}</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="outline" size="sm">
                {t("updateNominee")}
              </Button>
              <Button variant="secondary" size="sm">
                {t("addNominee")}
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* How to Claim Section */}
        <motion.div variants={item}>
          <Card className="p-4 shadow-sm">
            <p className="flex items-center gap-2 font-semibold text-lg">
              <Info className="h-5 w-5 text-primary" />
              {t("howToClaimTitle")}
            </p>
            <div className="mt-4 space-y-4">
              {CLAIM_ITEMS.map(({ icon: Icon, titleKey, descKey }) => (
                <motion.div key={titleKey} variants={item} className="flex gap-3 p-3 rounded-lg bg-muted/30">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold">{t(titleKey)}</p>
                    <p className="text-sm text-muted-foreground">{t(descKey)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Required Documents */}
        <motion.div variants={item}>
          <Card className="p-4 shadow-sm">
            <p className="flex items-center gap-2 font-semibold">
              <FileText className="h-5 w-5" />
              {t("requiredDocumentsTitle")}
            </p>
            <ul className="mt-3 space-y-2">
              {DOCUMENTS.map(({ icon: Icon, labelKey }) => (
                <motion.li key={labelKey} variants={item} className="flex items-start gap-2 text-sm">
                  <Icon className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                  <span>{t(labelKey)}</span>
                </motion.li>
              ))}
            </ul>
          </Card>
        </motion.div>

        {/* Download for Family + AI Tip */}
        <motion.div variants={item}>
          <Card className="p-4 shadow-sm border-primary/20 bg-primary/5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex-1">
                <p className="font-semibold">{t("downloadFamilyInfo")}</p>
                <p className="text-sm text-muted-foreground">{t("insuranceAiTip")}</p>
              </div>
              <Button className="w-full sm:w-auto">
                <Download className="mr-2 h-4 w-4" />
                {t("downloadFamilyInfo")}
              </Button>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}