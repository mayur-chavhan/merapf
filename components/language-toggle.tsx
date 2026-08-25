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
      className="flex items-center gap-0.5 rounded-full bg-muted p-0.5 sm:gap-1 sm:p-1"
    >
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          role="radio"
          aria-checked={lang === l.code}
          onClick={() => setLang(l.code)}
          className={cn(
            "min-h-[32px] rounded-full px-1.5 py-1 text-caption font-medium transition-colors sm:min-h-[36px] sm:px-3 sm:py-1.5 sm:text-small",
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
