"use client";

import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/layout/LanguageProvider";

interface PrototypeBannerProps {
  message?: string;
  messageBn?: string;
  className?: string;
}

export function PrototypeBanner({
  message = "Prototype Preview — AI-powered features are simulated for demonstration",
  messageBn = "প্রোটোটাইপ প্রিভিউ — প্রদর্শনের জন্য AI-চালিত বৈশিষ্ট্যগুলো সিমুলেট করা হয়েছে",
  className,
}: PrototypeBannerProps) {
  const { language } = useLanguage();

  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-xl border border-teal-200 bg-soft-mint px-4 py-3 text-sm text-deep-navy",
        className
      )}
      role="status"
    >
      <Sparkles className="h-4 w-4 shrink-0 text-primary-teal" />
      <p className="font-medium leading-snug">
        {language === "bn" ? messageBn : message}
      </p>
    </div>
  );
}
