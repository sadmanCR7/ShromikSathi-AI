'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShieldCheck,
  Menu,
  X,
  Globe,
  LayoutDashboard,
  ScanSearch,
  Clock,
  CreditCard,
  Scale,
  ShieldAlert,
  Building2,
  ArrowRight,
} from 'lucide-react';
import { APP_NAME, APP_NAME_BN, NAV_ITEMS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { useLanguage } from './LanguageProvider';
import { ThemeToggle } from '@/components/shared/ThemeToggle';

const ICON_MAP = {
  LayoutDashboard,
  ScanSearch,
  Clock,
  CreditCard,
  Scale,
  ShieldAlert,
  Building2,
} as const;

export function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isBn = language === 'bn';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-light bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-deep-navy transition-opacity hover:opacity-90"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-teal text-white shadow-sm">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-deep-navy leading-none">
              {isBn ? APP_NAME_BN : APP_NAME}
            </span>
            <span className="text-[11px] font-medium text-secondary-text mt-0.5">
              {isBn ? 'শ্রমিক আর্থিক পরিচয় প্ল্যাটফর্ম' : 'Worker Fintech Platform'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon];
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-soft-mint text-primary-teal'
                    : 'text-secondary-text hover:bg-neutral-bg hover:text-deep-navy'
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{isBn ? item.labelBn : item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-light bg-neutral-bg px-3 py-1.5 text-xs font-semibold text-deep-navy transition-colors hover:border-primary-teal/40 hover:bg-soft-mint cursor-pointer"
            aria-label={isBn ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
          >
            <Globe className="h-3.5 w-3.5 text-primary-teal" />
            <span>{isBn ? 'EN' : 'বাংলা'}</span>
          </button>

          {/* Primary Dashboard CTA */}
          <Link
            href="/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-primary-teal px-3.5 py-1.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-deep-navy"
          >
            <span>{isBn ? 'ড্যাশবোর্ড' : 'Dashboard'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex xl:hidden items-center justify-center rounded-lg border border-border-light p-2 text-deep-navy hover:bg-neutral-bg cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-border-light bg-white px-4 py-4 shadow-lg">
          <nav className="grid gap-1.5" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = ICON_MAP[item.icon];
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-soft-mint text-primary-teal'
                      : 'text-primary-text hover:bg-neutral-bg'
                  )}
                >
                  <Icon className="h-4 w-4 text-primary-teal" />
                  <span>{isBn ? item.labelBn : item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
