"use client";

import { useLanguage } from "@/app/providers";
import { languages } from "@/lib/translations";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="radiogroup"
      aria-label="Select language"
      className="flex items-center gap-1 rounded-full bg-muted p-1"
    >
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          role="radio"
          aria-checked={lang === l.code}
          onClick={() => setLang(l.code)}
          className={cn(
            "rounded-full px-3 py-1.5 text-small font-medium transition-colors min-h-[36px]",
            lang === l.code
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
