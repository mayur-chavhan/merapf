"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { CheckCircle2, Download, Lightbulb, TrendingUp } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useAuth, useLanguage } from "@/app/providers";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import passbook from "@/data/passbook.json";

const COLORS = {
  employee: "hsl(var(--chart-1))",
  employer: "hsl(var(--chart-2))",
  eps: "hsl(var(--chart-3))",
};

const TRANSACTIONS_PAGE_SIZE = 6;

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

interface BarTooltipProps {
  active?: boolean;
  label?: string;
  payload?: { dataKey: string; name: string; value: number; color: string }[];
}

function BarTooltip({ active, payload, label }: BarTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border bg-card p-3 text-small shadow-md">
      <p className="mb-1 font-semibold">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="flex items-center gap-2" style={{ color: p.color }}>
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
          {p.name}: {fmt(p.value)}
        </p>
      ))}
    </div>
  );
}

export default function PassbookPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const { toast } = useToast();
  const [visibleCount, setVisibleCount] = useState(TRANSACTIONS_PAGE_SIZE);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return null;
  }

  const breakdown = [
    { key: "employeeShareLabel" as const, value: passbook.employeeShare, color: COLORS.employee },
    { key: "employerShareLabel" as const, value: passbook.employerShare, color: COLORS.employer },
    { key: "epsShareLabel" as const, value: passbook.epsShare, color: COLORS.eps },
  ];

  const chartData = [...passbook.contributions].reverse().map((c) => ({
    month: c.month,
    [t("employeeShareLabel")]: c.employee,
    [t("employerShareLabel")]: c.employer,
    [t("epsShareLabel")]: c.eps,
  }));

  const visibleTransactions = passbook.contributions.slice(0, visibleCount);
  const hasMore = visibleCount < passbook.contributions.length;

  return (
    <AppShell>
      <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-4">
        <motion.div variants={item} className="flex items-center justify-between">
          <h1 className="text-heading font-bold text-secondary">{t("passbookTitle")}</h1>
          <Button
            variant="outline"
            size="sm"
            onClick={() => toast({ description: t("downloadStarted") })}
          >
            <Download className="mr-2 h-4 w-4" />
            {t("downloadStatement")}
          </Button>
        </motion.div>

        {/* Balance breakdown donut */}
        <motion.div variants={item}>
          <Card className="p-4 shadow-sm">
            <p className="font-semibold">{t("balanceBreakdown")}</p>
            <div className="relative mx-auto mt-2 h-64 w-full max-w-xs">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={breakdown}
                    dataKey="value"
                    nameKey="key"
                    innerRadius="65%"
                    outerRadius="100%"
                    paddingAngle={2}
                    stroke="hsl(var(--card))"
                    strokeWidth={2}
                  >
                    {breakdown.map((b) => (
                      <Cell key={b.key} fill={b.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => fmt(Number(value))} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-caption text-muted-foreground">{t("total")}</p>
                <p className="text-heading font-bold text-secondary">{fmt(passbook.totalBalance)}</p>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {breakdown.map((b) => (
                <div key={b.key} className="flex items-center justify-between text-small">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: b.color }} />
                    {t(b.key)}
                  </span>
                  <span className="font-medium">
                    {fmt(b.value)} ({Math.round((b.value / passbook.totalBalance) * 100)}%)
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Interest earned */}
        <motion.div variants={item}>
          <Card className="flex items-center justify-between border-none bg-success/10 p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-success" />
              <span className="font-semibold">{t("interestEarnedLabel")}</span>
            </div>
            <span className="text-subheading font-bold text-success">
              {fmt(passbook.interestEarned)}{" "}
              <span className="text-small font-medium text-muted-foreground">
                @ {passbook.interestRate}% {t("interestRateAnnum")}
              </span>
            </span>
          </Card>
        </motion.div>

        {/* 12-month contribution bar chart */}
        <motion.div variants={item}>
          <Card className="p-4 shadow-sm">
            <p className="font-semibold">{t("monthlyContributions")}</p>
            <div className="mt-2 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `₹${v / 1000}k`} width={40} />
                  <Tooltip content={<BarTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey={t("employeeShareLabel")} stackId="a" fill={COLORS.employee} radius={[0, 0, 0, 0]} />
                  <Bar dataKey={t("employerShareLabel")} stackId="a" fill={COLORS.employer} />
                  <Bar dataKey={t("epsShareLabel")} stackId="a" fill={COLORS.eps} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </motion.div>

        {/* AI Insight */}
        <motion.div variants={item}>
          <Card className="border-none bg-primary/10 p-4 shadow-sm">
            <p className="flex items-center gap-2 font-semibold">
              <Lightbulb className="h-4 w-4 text-primary" />
              {t("aiInsightTitle")}
            </p>
            <p className="mt-2 text-small text-foreground">{t("aiInsightText")}</p>
          </Card>
        </motion.div>

        {/* Transaction list */}
        <motion.div variants={item}>
          <Card className="p-4 shadow-sm">
            <p className="font-semibold">{t("transactionHistory")}</p>
            <div className="mt-3 flex max-h-[420px] flex-col divide-y overflow-y-auto">
              {visibleTransactions.map((tx) => (
                <div key={tx.month} className="flex items-center justify-between gap-2 py-3 text-small">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                    <div>
                      <p className="font-medium">{tx.month}</p>
                      <p className="text-caption text-success">{t("credited")}</p>
                    </div>
                  </div>
                  <div className="text-right text-caption text-muted-foreground">
                    <p>
                      {t("employeeShareLabel")}: <span className="font-medium text-foreground">{fmt(tx.employee)}</span>
                    </p>
                    <p>
                      {t("employerShareLabel")}: <span className="font-medium text-foreground">{fmt(tx.employer)}</span>
                    </p>
                    <p>
                      {t("epsShareLabel")}: <span className="font-medium text-foreground">{fmt(tx.eps)}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
            {hasMore && (
              <Button
                variant="outline"
                className="mt-3 w-full"
                onClick={() => setVisibleCount((c) => c + TRANSACTIONS_PAGE_SIZE)}
              >
                {t("loadMore")}
              </Button>
            )}
          </Card>
        </motion.div>
      </motion.div>
    </AppShell>
  );
}
