"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth, useLanguage } from "@/app/providers";
import { LanguageToggle } from "@/components/language-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

export default function LoginPage() {
  const [uan, setUan] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState(false);
  const { login } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();

  function handleLogin() {
    if (login(uan, otp)) {
      router.push("/dashboard");
    } else {
      setError(true);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-primary/10 via-background to-secondary/10 px-4 py-6">
      <div className="flex justify-end">
        <LanguageToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-6"
      >
        <div className="text-center">
          <h1 className="text-display font-bold text-primary">{t("appName")}</h1>
          <p className="mt-2 text-body text-muted-foreground">{t("tagline")}</p>
        </div>

        <Card>
          <CardContent className="flex flex-col gap-4 pt-6">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="uan" className="text-small font-medium">
                {t("uanLabel")}
              </label>
              <Input
                id="uan"
                inputMode="numeric"
                placeholder="100123456789"
                value={uan}
                onChange={(e) => {
                  setUan(e.target.value);
                  setError(false);
                }}
                className="h-12"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="otp" className="text-small font-medium">
                {t("passwordLabel")}
              </label>
              <Input
                id="otp"
                type="password"
                inputMode="numeric"
                placeholder="1234"
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value);
                  setError(false);
                }}
                className="h-12"
              />
            </div>

            {error && (
              <p className="text-small text-destructive" role="alert">
                {t("loginError")}
              </p>
            )}

            <Button onClick={handleLogin} className="h-12 text-body">
              {t("loginButton")}
            </Button>

            <div className="flex flex-col items-center gap-2 text-small">
              <a href="#" className="text-secondary hover:underline">
                {t("findUan")}
              </a>
              <a href="#" className="text-secondary hover:underline">
                {t("learnPf")}
              </a>
            </div>
          </CardContent>
        </Card>

        <div className="rounded-lg border border-dashed border-warning/50 bg-warning/10 px-4 py-3 text-center text-small">
          {t("demoCreds")}
        </div>

        <p className="text-center text-caption text-muted-foreground">{t("mockDisclaimer")}</p>
      </motion.div>
    </div>
  );
}
