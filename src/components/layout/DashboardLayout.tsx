'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2,
  Clock,
  CreditCard,
  Globe,
  LayoutDashboard,
  Menu,
  Scale,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { APP_NAME, APP_NAME_BN, NAV_ITEMS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/components/layout/LanguageProvider';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { demoWorker } from '@/data/demo-data';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  ScanSearch,
  Clock,
  CreditCard,
  Scale,
  ShieldAlert,
  Building2,
};

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const initials = demoWorker.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-neutral-bg text-primary-text flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-68 lg:flex-col lg:fixed lg:inset-y-0 bg-deep-navy text-white shadow-xl z-30">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-teal text-white shadow-md">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-base font-bold tracking-tight text-white">
              {language === 'bn' ? APP_NAME_BN : APP_NAME}
            </p>
            <p className="truncate text-xs text-teal-200/80">
              {language === 'bn' ? 'শ্রমিক আর্থিক পোর্টাল' : 'Worker Financial Portal'}
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-1.5" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon] ?? LayoutDashboard;
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150',
                  isActive
                    ? 'bg-primary-teal text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                )}
              >
                <Icon
                  className={cn(
                    'h-4.5 w-4.5 shrink-0 transition-colors',
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                  )}
                />
                <span className="truncate">
                  {language === 'bn' ? item.labelBn : item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer Worker Summary */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-teal/90 text-xs font-bold text-white">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {language === 'bn' ? demoWorker.nameBn : demoWorker.name}
              </p>
              <p className="truncate text-xs text-slate-300">{demoWorker.employeeId}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-deep-navy/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Sidebar Drawer */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-72 bg-deep-navy text-white shadow-2xl transition-transform duration-200 ease-out lg:hidden flex flex-col',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-teal text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="text-base font-bold">
              {language === 'bn' ? APP_NAME_BN : APP_NAME}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label={language === 'bn' ? 'মেনু বন্ধ করুন' : 'Close menu'}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon] ?? LayoutDashboard;
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-teal text-white'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                )}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                <span>{language === 'bn' ? item.labelBn : item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 lg:pl-68 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border-light bg-white/95 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex items-center justify-center rounded-xl border border-border-light bg-white p-2 text-primary-text hover:bg-neutral-bg lg:hidden"
              aria-label={language === 'bn' ? 'নেভিগেশন খুলুন' : 'Open navigation'}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 lg:hidden">
              <span className="text-sm font-bold text-deep-navy">
                {language === 'bn' ? APP_NAME_BN : APP_NAME}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-secondary-text">
              <span className="inline-block h-2 w-2 rounded-full bg-success-green" />
              <span>
                {language === 'bn'
                  ? `${demoWorker.factoryBn} • যাচাইকৃত প্রোফাইল`
                  : `${demoWorker.factory} • Verified Profile`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Language Switcher */}
            <div
              className="inline-flex items-center rounded-xl border border-border-light bg-neutral-bg p-1"
              role="group"
              aria-label="Language switcher"
            >
              <Globe className="ml-2 mr-1.5 h-3.5 w-3.5 text-secondary-text hidden sm:block" />
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-xs font-semibold transition-all',
                  language === 'en'
                    ? 'bg-deep-navy text-white shadow-xs'
                    : 'text-secondary-text hover:text-primary-text'
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('bn')}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-xs font-semibold transition-all',
                  language === 'bn'
                    ? 'bg-deep-navy text-white shadow-xs'
                    : 'text-secondary-text hover:text-primary-text'
                )}
              >
                বাংলা
              </button>
            </div>

            {/* Worker Pill */}
            <div className="hidden md:flex items-center gap-2.5 rounded-xl border border-border-light bg-white px-3 py-1.5 shadow-2xs">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-soft-mint text-xs font-bold text-primary-teal">
                {initials}
              </div>
              <div className="text-left leading-tight">
                <p className="text-xs font-semibold text-primary-text">
                  {language === 'bn' ? demoWorker.nameBn : demoWorker.name}
                </p>
                <p className="text-[11px] text-secondary-text">{demoWorker.mfsProvider}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
