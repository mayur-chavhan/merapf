"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles, MapPin, Phone, Loader2, FileText } from "lucide-react";
import { useLanguage } from "@/app/providers";
import { AppShell } from "@/components/app-shell";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { TranslationKey } from "@/lib/translations";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_QUESTIONS: { key: TranslationKey }[] = [
  { key: "qqEpfVsEps" },
  { key: "qqWithdraw" },
  { key: "qqEdli" },
  { key: "qqTransfer" },
  { key: "qqPension" },
  { key: "qqClaimStatus" },
  { key: "qqInterest" },
  { key: "qqNominee" },
];

const ESCALATIONS = [
  {
    icon: FileText,
    labelKey: "escalateGrievance" as TranslationKey,
    href: "https://epfigms.gov.in/",
    external: true,
  },
  {
    icon: MapPin,
    labelKey: "escalateOffice" as TranslationKey,
    href: "https://www.epfindia.gov.in/site_en/Contact_us.php",
    external: true,
  },
  {
    icon: Phone,
    labelKey: "escalateCall" as TranslationKey,
    href: "tel:1800118005",
    external: false,
  },
];

const userContext = {
  uan: "100123456789",
  name: "Rajesh Kumar",
  pfBalance: 324580,
  serviceYears: 3.2,
  epsBalance: 35580,
  hasNominee: true,
  nomineeName: "Sunita Devi",
  nomineeRelationship: "Spouse",
};

export default function HelpPage() {
  const { t, lang } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: t("chatWelcome") },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (message: string) => {
    if (!message.trim() || isLoading) return;

    const userMessage = message.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage, lang, userContext }),
      });

      const data = await res.json();
      const aiResponse = data.response || t("chatError");
      setMessages((prev) => [...prev, { role: "assistant", content: aiResponse }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: t("chatError") }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleQuickQuestion = (key: TranslationKey) => {
    sendMessage(t(key));
  };

  return (
    <AppShell>
      <div className="flex flex-col h-[calc(100vh-var(--header-height))]">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto w-full max-w-2xl px-4 py-3">
          <p className="text-sm text-muted-foreground">{t("helpSubtitle")}</p>
          <h1 className="text-2xl font-bold text-foreground">{t("helpTitle")}</h1>
        </motion.div>

        {/* Chat Messages */}
        <motion.div
          ref={scrollAreaRef}
          className="mx-auto w-full max-w-2xl flex-1 overflow-y-auto px-4 pb-4 space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                  msg.role === "user"
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                {msg.role === "user" ? "R" : <Sparkles className="h-4 w-4" />}
              </div>
              <div
                className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-tr-sm"
                    : "bg-muted/50 text-foreground rounded-tl-sm"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="max-w-[75%] px-4 py-2.5 rounded-2xl bg-muted/50 text-foreground rounded-tl-sm">
                <div className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="h-2 w-2 rounded-full bg-muted-foreground/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </motion.div>

        {/* Quick Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto w-full max-w-2xl px-4 pb-3 border-t"
        >
          <p className="mb-2 text-sm font-medium text-muted-foreground">{t("quickQuestionsTitle")}</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {QUICK_QUESTIONS.map(({ key }) => (
              <button
                key={key}
                type="button"
                className="shrink-0 whitespace-nowrap rounded-full border px-3 py-2 text-sm font-medium transition-colors hover:bg-muted active:scale-95 disabled:pointer-events-none disabled:opacity-50"
                onClick={() => handleQuickQuestion(key)}
                disabled={isLoading}
              >
                {t(key)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Input Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mx-auto w-full max-w-2xl border-t px-4 py-3"
        >
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t("chatPlaceholder")}
              className="flex-1 min-h-[44px] rounded-full"
              disabled={isLoading}
              aria-label={t("chatPlaceholder")}
            />
            <Button
              type="submit"
              size="icon"
              className="h-10 w-10 min-h-[44px] min-w-[44px] rounded-full"
              disabled={!input.trim() || isLoading}
              aria-label={t("chatSend")}
            >
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
        </motion.form>

        {/* Escalation Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="border-t bg-muted/30 px-4 pb-6"
        >
          <div className="mx-auto w-full max-w-2xl">
            <p className="mb-3 text-sm font-medium text-muted-foreground">{t("needMoreHelpTitle")}</p>
            <div className="grid grid-cols-3 gap-3">
              {ESCALATIONS.map(({ icon: Icon, labelKey, href, external }) => (
                <a
                  key={labelKey}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center text-sm transition-colors hover:bg-background"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  <span className="font-medium">{t(labelKey)}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AppShell>
  );
}