"use client";

import { cn, getStatusColor, getStatusLabel } from "@/lib/utils";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { Language } from "@/types";

interface StatusBadgeProps {
  status: string;
  lang?: Language;
  className?: string;
}

export function StatusBadge({ status, lang, className }: StatusBadgeProps) {
  const { language } = useLanguage();
  const activeLang = lang ?? language;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        getStatusColor(status),
        className
      )}
    >
      {getStatusLabel(status, activeLang)}
    </span>
  );
}
