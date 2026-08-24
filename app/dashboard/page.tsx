"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth, useLanguage } from "@/app/providers";
import { AppShell } from "@/components/app-shell";

export default function DashboardPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/");
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading || !isAuthenticated) {
    return null;
  }

  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-display font-bold text-secondary">{t("welcomeDashboard")}</h1>
        <p className="mt-2 text-body text-muted-foreground">{t("pfJourneySubtitle")}</p>
      </motion.div>
    </AppShell>
  );
}
