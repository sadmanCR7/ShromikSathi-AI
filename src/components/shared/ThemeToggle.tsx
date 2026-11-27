'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { useLanguage } from '@/components/layout/LanguageProvider';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { language } = useLanguage();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        language === 'bn'
          ? isDark ? 'লাইট মোডে পরিবর্তন করুন' : 'ডার্ক মোডে পরিবর্তন করুন'
          : isDark ? 'Switch to light mode' : 'Switch to dark mode'
      }
      title={
        language === 'bn'
          ? isDark ? 'লাইট মোড' : 'ডার্ক মোড'
          : isDark ? 'Light mode' : 'Dark mode'
      }
      className={`inline-flex items-center justify-center rounded-xl border border-border-light bg-white p-2 text-primary-text transition-colors hover:bg-neutral-bg cursor-pointer ${className ?? ''}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-amber-400" />
      ) : (
        <Moon className="h-4 w-4 text-slate-600" />
      )}
    </button>
  );
}
