"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Circle, Download, Bot, FileText, ShieldCheck } from "lucide-react";
import { useAuth, useLanguage } from "@/app/providers";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import claimsData from "@/data/claims.json";

const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });

type Filter = "all" | "active" | "past";

function ActiveClaimCard({ claim }: { claim: (typeof claimsData.activeClaims)[number] }) {
  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-mono text-small text-muted-foreground">{claim.id}</p>
          <p className="text-h3 font-semibold">{claim.type}</p>
        </div>
        <p className="text-h3 font-bold text-primary">{fmt(claim.amount)}</p>
      </div>

      <div className="mt-5 flex items-center overflow-x-auto pb-2">
        {claim.stages.map((stageName, idx) => {
          const stageNum = idx + 1;
          const done = stageNum < claim.stage;
          const current = stageNum === claim.stage;
          return (
            <div key={stageName} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1 text-center">
                {done ? (
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-success" />
                ) : (
                  <Circle className={`h-6 w-6 shrink-0 ${current ? "fill-primary text-primary" : "text-muted-foreground/40"}`} />
                )}
                <span className={`text-caption ${current ? "font-semibold text-primary" : "text-muted-foreground"}`}>{stageName}</span>
              </div>
              {stageNum < claim.stages.length && (
                <div className={`mx-1 h-0.5 min-w-[16px] flex-1 ${done ? "bg-success" : "bg-muted"}`} />
              )}
            </div>
          );
        })}
      </div>

      <Card className="mt-4 flex items-start gap-3 border-primary/30 bg-primary/5 p-4">
        <Bot className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <p className="text-small">
          Your claim is being processed. Since it&apos;s under ₹5 lakh, it qualifies for auto-settlement. Expected in
          your account by {fmtDate(claim.eta)}. No action needed from you.
        </p>
      </Card>

      {claim.autoSettlement && (
        <p className="mt-3 flex items-center gap-2 text-small text-success">
          <ShieldCheck className="h-4 w-4" /> Auto-settlement for claims under ₹5 lakh
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-small text-muted-foreground">
        <span>
          Filed: {fmtDate(claim.filedDate)} · ETA: {fmtDate(claim.eta)}
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Button variant="outline" className="min-h-[48px] flex-1">
          View Details
        </Button>
        <Button variant="outline" className="min-h-[48px] flex-1">
          <Download className="h-4 w-4" /> Download Receipt
        </Button>
      </div>
    </Card>
  );
}

function PastClaimCard({ claim }: { claim: (typeof claimsData.pastClaims)[number] }) {
  return (
    <Card className="flex flex-wrap items-center justify-between gap-3 p-5">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-success" />
        <div>
          <p className="font-mono text-small text-muted-foreground">{claim.id}</p>
          <p className="font-semibold">{claim.type}</p>
          <p className="text-small text-muted-foreground">
            Settled {fmtDate(claim.settledDate)} · {claim.settlementDays} days
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <p className="font-semibold">{fmt(claim.amount)}</p>
        <Button variant="ghost" size="icon" aria-label="Download Receipt">
          <Download className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}

function EmptyState({ t }: { t: (key: "noClaimsYet" | "noClaimsSubtitle" | "fileClaimCta") => string }) {
  return (
    <Card className="flex flex-col items-center gap-3 p-10 text-center">
      <FileText className="h-10 w-10 text-muted-foreground" />
      <p className="text-h3 font-semibold">{t("noClaimsYet")}</p>
      <p className="text-small text-muted-foreground">{t("noClaimsSubtitle")}</p>
      <Button asChild className="mt-2 min-h-[48px]">
        <Link href="/withdraw/check">{t("fileClaimCta")}</Link>
      </Button>
    </Card>
  );
}

export default function ClaimsPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) return null;

  const { activeClaims, pastClaims } = claimsData;
  const isEmpty = activeClaims.length === 0 && pastClaims.length === 0;

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="text-h2 font-semibold">{t("claimsTitle")}</h1>
        <p className="mt-1 text-small text-muted-foreground">{t("claimsSubtitle")}</p>

        {isEmpty ? (
          <div className="mt-6">
            <EmptyState t={t} />
          </div>
        ) : (
          <Tabs value={filter} onValueChange={(v) => setFilter(v as Filter)} className="mt-6">
            <TabsList>
              <TabsTrigger value="all">{t("filterAll")}</TabsTrigger>
              <TabsTrigger value="active">{t("filterActive")}</TabsTrigger>
              <TabsTrigger value="past">{t("filterPast")}</TabsTrigger>
            </TabsList>

            <TabsContent value={filter} className="mt-6 flex flex-col gap-8">
              {(filter === "all" || filter === "active") && activeClaims.length > 0 && (
                <section>
                  <h2 className="mb-3 text-h3 font-semibold">{t("activeClaimsHeading")}</h2>
                  <div className="flex flex-col gap-4">
                    {activeClaims.map((claim) => (
                      <ActiveClaimCard key={claim.id} claim={claim} />
                    ))}
                  </div>
                </section>
              )}

              {(filter === "all" || filter === "past") && pastClaims.length > 0 && (
                <section>
                  <h2 className="mb-3 text-h3 font-semibold">{t("pastClaimsHeading")}</h2>
                  <div className="flex flex-col gap-3">
                    {pastClaims.map((claim) => (
                      <PastClaimCard key={claim.id} claim={claim} />
                    ))}
                  </div>
                </section>
              )}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </AppShell>
  );
}
