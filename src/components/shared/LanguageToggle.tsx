"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { cn } from "@/lib/utils";

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={
        language === "en" ? "Switch language to Bengali" : "Switch language to English"
      }
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-border-light bg-white px-3 py-1.5 text-xs font-medium text-secondary-text transition-colors hover:border-primary-teal/40 hover:bg-soft-mint/50 focus:outline-none focus:ring-2 focus:ring-primary-teal/30 cursor-pointer",
        className
      )}
    >
      <Globe className="h-3.5 w-3.5 text-primary-teal shrink-0" />
      <span className={cn(language === "en" ? "font-semibold text-deep-navy" : "text-secondary-text")}>
        English
      </span>
      <span className="text-border-light">|</span>
      <span className={cn(language === "bn" ? "font-semibold text-deep-navy" : "text-secondary-text")}>
        বাংলা
      </span>
    </button>
  );
}

export default LanguageToggle;
