"use client";

import { Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/layout/LanguageProvider";

interface DemoDataBannerProps {
  message?: string;
  messageBn?: string;
  className?: string;
}

export function DemoDataBanner({
  message = "Showing illustrative demo data for Fatema Akter (EMP-GF-2847).",
  messageBn = "ফাতেমা আক্তার (EMP-GF-2847)-এর জন্য উদাহরণমূলক ডেমো ডেটা দেখানো হচ্ছে।",
  className,
}: DemoDataBannerProps) {
  const { language } = useLanguage();

  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-xl border border-border-light bg-white px-4 py-2.5 text-xs sm:text-sm text-secondary-text",
        className
      )}
    >
      <Info className="h-4 w-4 shrink-0 text-primary-teal" />
      <span>{language === "bn" ? messageBn : message}</span>
    </div>
  );
}
