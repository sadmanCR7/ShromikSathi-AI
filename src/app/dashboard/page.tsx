'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  FileWarning,
  HelpCircle,
  IdCard,
  Layers,
  ScanSearch,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  demoFinancialPassport,
  demoMonthlyEarnings,
  demoSalaryRecords,
  demoWorker,
} from '@/data/demo-data';
import { CURRENCY } from '@/lib/constants';
import { cn, formatCurrency, formatDate } from '@/lib/utils';
import { useLanguage } from '@/components/layout/LanguageProvider';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { DemoDataBanner } from '@/components/shared/DemoDataBanner';

const MONTH_BN_MAP: Record<string, string> = {
  May: 'মে',
  Jun: 'জুন',
  June: 'জুন',
  Jul: 'জুলাই',
  July: 'জুলাই',
  Aug: 'আগস্ট',
  August: 'আগস্ট',
  Sep: 'সেপ্টেম্বর',
  September: 'সেপ্টেম্বর',
  Oct: 'অক্টোবর',
  October: 'অক্টোবর',
};

interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{
    name?: string;
    value?: number;
    color?: string;
    dataKey?: string;
  }>;
  label?: string;
  language: 'en' | 'bn';
}

function EarningsTooltip({ active, payload, label, language }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const baseValue = payload.find((item) => item.dataKey === 'amount')?.value ?? 0;
  const overtimeValue = payload.find((item) => item.dataKey === 'overtime')?.value ?? 0;
  const totalValue = baseValue + overtimeValue;
  const displayMonth =
    language === 'bn' && label ? `${MONTH_BN_MAP[label] ?? label} ২০২৬` : `${label} 2026`;

  return (
    <div className="rounded-xl border border-border-light bg-white p-3 shadow-lg text-xs">
      <p className="mb-2 font-semibold text-deep-navy">{displayMonth}</p>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-5">
          <span className="flex items-center gap-1.5 text-secondary-text">
            <span className="h-2.5 w-2.5 rounded-xs bg-deep-navy" />
            {language === 'bn' ? 'মূল বেতন ও ভাতা' : 'Base Salary'}
          </span>
          <span className="font-semibold tabular-nums text-primary-text">
            {formatCurrency(baseValue)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-5">
          <span className="flex items-center gap-1.5 text-secondary-text">
            <span className="h-2.5 w-2.5 rounded-xs bg-primary-teal" />
            {language === 'bn' ? 'ওভারটাইম' : 'Overtime'}
          </span>
          <span className="font-semibold tabular-nums text-primary-teal">
            {formatCurrency(overtimeValue)}
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-5 border-t border-border-light pt-1.5">
          <span className="font-semibold text-primary-text">
            {language === 'bn' ? 'মোট আয়' : 'Total'}
          </span>
          <span className="font-bold tabular-nums text-deep-navy">
            {formatCurrency(totalValue)}
          </span>
        </div>
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function WorkerDashboardPage() {
  const { language } = useLanguage();
  const chartMounted = useIsClient();

  const isBn = language === 'bn';

  const latestSalary = demoSalaryRecords[0];
  const discrepancyRecord = demoSalaryRecords.find((r) => r.status === 'discrepancy');
  const recentRecords = demoSalaryRecords.slice(0, 4);
  const discrepancyDiff = discrepancyRecord
    ? discrepancyRecord.netSalary - discrepancyRecord.amountReceived
    : 500;

  const workerInitials = demoWorker.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const chartData = demoMonthlyEarnings.map((item) => ({
    ...item,
    label: isBn ? MONTH_BN_MAP[item.month] ?? item.month : item.month,
  }));

  const shortcuts = [
    {
      href: '/wage-check',
      title: isBn ? 'বেতন বিশ্লেষণ করুন' : 'Analyze Salary',
      description: isBn
        ? 'পে স্লিপ ও প্রকৃত প্রাপ্ত অর্থ যাচাই করুন'
        : 'Verify pay slips against received MFS wages',
      icon: ScanSearch,
      iconBg: 'bg-soft-mint text-primary-teal',
      badge: isBn ? '১টি অমিল' : '1 Alert',
    },
    {
      href: '/overtime',
      title: isBn ? 'ওভারটাইম ট্র্যাক করুন' : 'Track Overtime',
      description: isBn
        ? 'দৈনিক অতিরিক্ত কর্মঘণ্টা ও হার হিসাব রাখুন'
        : 'Log daily overtime hours and rate calculations',
      icon: Clock,
      iconBg: 'bg-teal-50 text-primary-teal',
      badge: isBn ? '১৩ ঘণ্টা' : '13 hrs',
    },
    {
      href: '/financial-passport',
      title: isBn ? 'আর্থিক পাসপোর্ট দেখুন' : 'View Passport',
      description: isBn
        ? 'ঋণ ও ব্যাংকিংয়ের জন্য যাচাইকৃত আয় প্রোফাইল'
        : 'Verified income readiness for financial access',
      icon: CreditCard,
      iconBg: 'bg-slate-100 text-deep-navy',
      badge: `${demoFinancialPassport.completionPercentage}%`,
    },
    {
      href: '/rights-assistant',
      title: isBn ? 'সহায়তা নিন' : 'Get Help',
      description: isBn
        ? 'শ্রম অধিকার ও মজুরি সংক্রান্ত নির্দেশনা পান'
        : 'Ask about labour rights, overtime & deductions',
      icon: HelpCircle,
      iconBg: 'bg-amber-50 text-warning-amber',
      badge: isBn ? 'AI সহায়ক' : '24/7 Guide',
    },
  ];

  const recentActivities = [
    {
      id: 'act-1',
      title: isBn
        ? 'অক্টোবর ২০২৬-এর বেতন যাচাইকৃত হয়েছে'
        : 'October 2026 salary verified',
      detail: isBn
        ? `${formatCurrency(latestSalary.netSalary)} ${demoWorker.mfsProvider}-এ প্রাপ্ত`
        : `${formatCurrency(latestSalary.netSalary)} matched via ${demoWorker.mfsProvider}`,
      time: isBn ? '৫ নভেম্বর, ২০২৬' : 'Nov 5, 2026',
      icon: CheckCircle2,
      iconClass: 'bg-emerald-50 text-success-green',
    },
    {
      id: 'act-2',
      title: isBn
        ? 'নভেম্বরের ওভারটাইম রেকর্ড সংযুক্ত হয়েছে'
        : 'Overtime hours logged & synced',
      detail: isBn
        ? 'নভেম্বর ০১–০৮ পর্যন্ত কাজের ঘণ্টা আপডেট করা হয়েছে'
        : '13 hrs verified across recent line shifts',
      time: isBn ? '৮ নভেম্বর, ২০২৬' : 'Nov 8, 2026',
      icon: Clock,
      iconClass: 'bg-soft-mint text-primary-teal',
    },
    {
      id: 'act-3',
      title: isBn
        ? 'সেপ্টেম্বরের ওভারটাইম অমিল চিহ্নিত হয়েছে'
        : 'Discrepancy flagged for September',
      detail: isBn
        ? `ওভারটাইম পেমেন্টে ${formatCurrency(discrepancyDiff)} পার্থক্য পাওয়া গেছে`
        : `${formatCurrency(discrepancyDiff)} shortfall detected in overtime payment`,
      time: isBn ? '৬ অক্টোবর, ২০২৬' : 'Oct 6, 2026',
      icon: AlertTriangle,
      iconClass: 'bg-amber-50 text-warning-amber',
    },
    {
      id: 'act-4',
      title: isBn
        ? 'আর্থিক পাসপোর্ট ৭২% সম্পূর্ণ হয়েছে'
        : 'Financial Passport reached 72%',
      detail: isBn
        ? 'NID যাচাই সম্পন্ন; নিয়োগপত্র আপলোড বাকি'
        : 'NID verified; upload appointment letter for 100%',
      time: isBn ? '১৫ অক্টোবর, ২০২৬' : 'Oct 15, 2026',
      icon: ShieldCheck,
      iconClass: 'bg-slate-100 text-deep-navy',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Area with DemoDataBanner & Welcome */}
      <div className="space-y-4">
        <DemoDataBanner />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-soft-mint px-3 py-1 text-xs font-semibold text-primary-teal mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {isBn ? 'শ্রমিক আর্থিক ও মজুরি ড্যাশবোর্ড' : 'Worker Wage & Financial Overview'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-deep-navy">
              {isBn ? 'স্বাগতম, ফাতেমা!' : 'Welcome back, Fatema!'}
            </h1>
            <p className="mt-1 text-sm text-secondary-text">
              {isBn
                ? 'আপনার মাসিক আয়, ওভারটাইম এবং আর্থিক পাসপোর্টের সর্বশেষ অবস্থা এখানে দেখুন।'
                : 'Track your verified wages, overtime records, and Financial Passport readiness in one place.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/wage-check"
              className="inline-flex items-center gap-2 rounded-xl border border-border-light bg-white px-4 py-2.5 text-sm font-semibold text-deep-navy shadow-2xs transition-colors hover:bg-neutral-bg"
            >
              <ScanSearch className="h-4 w-4 text-primary-teal" />
              <span>{isBn ? 'বেতন যাচাই' : 'Check Wage Slip'}</span>
            </Link>
            <Link
              href="/financial-passport"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-teal px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-deep-navy"
            >
              <CreditCard className="h-4 w-4" />
              <span>{isBn ? 'পাসপোর্ট খুলুন' : 'Open Passport'}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Worker Profile Card */}
      <section
        aria-label={isBn ? 'শ্রমিক প্রোফাইল' : 'Worker Profile'}
        className="relative overflow-hidden rounded-2xl border border-border-light bg-white p-5 sm:p-6 shadow-sm"
      >
        <div className="absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-soft-mint/70 blur-2xl pointer-events-none" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {/* Avatar Placeholder with Initials */}
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-deep-navy to-primary-teal text-xl font-bold text-white shadow-md ring-4 ring-soft-mint">
              {workerInitials}
              <span
                className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-xs"
                title={isBn ? 'যাচাইকৃত কর্মী' : 'Verified Worker'}
              >
                <BadgeCheck className="h-4.5 w-4.5 text-primary-teal" />
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-lg sm:text-xl font-bold text-deep-navy">
                  {isBn ? demoWorker.nameBn : demoWorker.name}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-soft-mint px-2.5 py-0.5 text-xs font-semibold text-primary-teal">
                  <IdCard className="h-3.5 w-3.5" />
                  {demoWorker.employeeId}
                </span>
              </div>
              <p className="text-sm font-medium text-primary-text">
                {isBn ? demoWorker.designationBn : demoWorker.designation}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary-text">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-primary-teal" />
                  {isBn ? demoWorker.factoryBn : demoWorker.factory}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-primary-teal" />
                  {isBn ? demoWorker.sectionBn : demoWorker.section}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-primary-teal" />
                  {isBn ? 'যোগদান:' : 'Joined:'} {formatDate(demoWorker.joiningDate)}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center gap-3 border-t border-border-light pt-4 lg:border-t-0 lg:pt-0">
            <div className="rounded-xl bg-neutral-bg px-3.5 py-2.5 border border-border-light/80">
              <p className="text-[11px] font-medium uppercase tracking-wider text-secondary-text">
                {isBn ? 'কারখানা আইডি' : 'Worker ID'}
              </p>
              <p className="mt-0.5 text-xs sm:text-sm font-semibold text-deep-navy tabular-nums">
                {demoWorker.id}
              </p>
            </div>
            <div className="rounded-xl bg-neutral-bg px-3.5 py-2.5 border border-border-light/80">
              <p className="text-[11px] font-medium uppercase tracking-wider text-secondary-text">
                {isBn ? 'বেতন মাধ্যম' : 'MFS Payout'}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-deep-navy">
                <Smartphone className="h-3.5 w-3.5 text-primary-teal" />
                {demoWorker.mfsProvider}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 KPI Cards Grid */}
      <section
        aria-label={isBn ? 'মূল সূচক' : 'Key Performance Indicators'}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 lg:gap-5"
      >
        {/* KPI 1: Monthly Income */}
        <div className="rounded-2xl border border-border-light bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary-text">
                {isBn ? 'মাসিক আয়' : 'Monthly Income'}
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-deep-navy tabular-nums">
                {CURRENCY}23,500
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-mint text-primary-teal">
              <Wallet className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-success-green">
              <TrendingUp className="h-3.5 w-3.5" />
              <ArrowUpRight className="h-3.5 w-3.5 -ml-0.5" />
              {isBn ? '+৳৪০০ গত মাসের চেয়ে' : '+৳400 vs Sep'}
            </span>
            <span className="font-medium text-secondary-text">
              {isBn ? 'অক্টোবর ২০২৬' : 'October 2026'}
            </span>
          </div>
        </div>

        {/* KPI 2: Overtime Hours */}
        <div className="rounded-2xl border border-border-light bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary-text">
                {isBn ? 'ওভারটাইম ঘণ্টা' : 'Overtime Hours'}
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-deep-navy tabular-nums">
                {isBn ? '১৩ ঘণ্টা' : '13 hrs'}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-primary-teal">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-success-green">
              <span className="h-1.5 w-1.5 rounded-full bg-success-green" />
              {isBn ? 'সক্রিয় ট্র্যাকিং' : 'Logged & Synced'}
            </span>
            <span className="font-medium text-secondary-text tabular-nums">
              {formatCurrency(latestSalary.overtimePayment)} {isBn ? 'আয়' : 'earned'}
            </span>
          </div>
        </div>

        {/* KPI 3: Wage Review */}
        <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary-text">
                {isBn ? 'মজুরি পর্যালোচনা' : 'Wage Review'}
              </p>
              <p className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-deep-navy">
                {isBn ? '১টি অমিল পাওয়া গেছে' : '1 Discrepancy Found'}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-warning-amber">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-warning-amber">
              <AlertTriangle className="h-3.5 w-3.5" />
              {isBn ? 'সেপ্টেম্বর ২০২৬ পর্যালোচনা' : 'September 2026 Flag'}
            </span>
            <Link
              href="/wage-check"
              className="font-semibold text-primary-teal hover:underline"
            >
              {isBn ? 'পর্যালোচনা' : 'Review'}
            </Link>
          </div>
        </div>

        {/* KPI 4: Financial Passport */}
        <div className="rounded-2xl border border-border-light bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-secondary-text">
                {isBn ? 'আর্থিক পাসপোর্ট' : 'Financial Passport'}
              </p>
              <p className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-deep-navy tabular-nums">
                {isBn
                  ? `${demoFinancialPassport.completionPercentage}% সম্পূর্ণ`
                  : `${demoFinancialPassport.completionPercentage}% Complete`}
              </p>
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-deep-navy">
              <CreditCard className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 space-y-1.5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-border-light">
              <div
                className="h-full rounded-full bg-primary-teal transition-all duration-500"
                style={{ width: `${demoFinancialPassport.completionPercentage}%` }}
                role="progressbar"
                aria-valuenow={demoFinancialPassport.completionPercentage}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-secondary-text">
              <span>{isBn ? 'প্রস্তুতি: মধ্যম' : 'Readiness: Medium'}</span>
              <Link
                href="/financial-passport"
                className="font-semibold text-primary-teal hover:underline"
              >
                {isBn ? 'সম্পূর্ণ করুন' : 'Complete'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Analytics + Discrepancy Alert Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Monthly Earnings Chart (2/3 width on lg) */}
        <section className="lg:col-span-2 rounded-2xl border border-border-light bg-white p-5 sm:p-6 shadow-sm">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-deep-navy">
                {isBn ? 'মাসিক আয়ের বিবরণ (গত ৬ মাস)' : 'Monthly Earnings Breakdown'}
              </h3>
              <p className="text-xs sm:text-sm text-secondary-text">
                {isBn
                  ? 'মূল বেতন ও ভাতা বনাম ওভারটাইম আয় (মে – অক্টোবর ২০২৬)'
                  : 'Base salary & allowances vs. overtime earnings (May – Oct 2026)'}
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-xl bg-neutral-bg px-3 py-1.5 text-xs font-medium text-secondary-text border border-border-light">
              <Briefcase className="h-3.5 w-3.5 text-primary-teal" />
              <span>{isBn ? 'মুদ্রা: BDT (৳)' : 'Currency: BDT (৳)'}</span>
            </div>
          </div>

          <div className="h-72 sm:h-80 w-full">
            {chartMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 8, right: 12, left: 0, bottom: 4 }}
                  barGap={6}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={{ stroke: '#E2E8F0' }}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(val: number) => `${CURRENCY}${(val / 1000).toFixed(0)}k`}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    width={52}
                  />
                  <Tooltip
                    content={<EarningsTooltip language={language} />}
                    cursor={{ fill: '#F7F9FA' }}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
                    iconType="circle"
                  />
                  <Bar
                    dataKey="amount"
                    name={isBn ? 'মূল বেতন ও ভাতা' : 'Base Salary'}
                    stackId="earnings"
                    fill="#142B3B"
                    radius={[0, 0, 6, 6]}
                    maxBarSize={42}
                  />
                  <Bar
                    dataKey="overtime"
                    name={isBn ? 'ওভারটাইম' : 'Overtime'}
                    stackId="earnings"
                    fill="#0F766E"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={42}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-xl bg-neutral-bg text-sm text-secondary-text">
                {isBn ? 'চার্ট লোড হচ্ছে...' : 'Loading earnings chart...'}
              </div>
            )}
          </div>
        </section>

        {/* Potential Discrepancies Card (1/3 width on lg) */}
        <section className="flex flex-col justify-between rounded-2xl border border-amber-200 bg-gradient-to-b from-amber-50/70 to-white p-5 sm:p-6 shadow-sm">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-warning-amber">
                <FileWarning className="h-3.5 w-3.5" />
                {isBn ? 'সম্ভাব্য অমিল' : 'Potential Discrepancy'}
              </span>
              <StatusBadge status="discrepancy" />
            </div>

            <h3 className="mt-4 text-lg font-bold text-deep-navy">
              {isBn
                ? 'সেপ্টেম্বর ২০২৬ মজুরি পর্যালোচনা'
                : 'September 2026 Wage Alert'}
            </h3>

            <p className="mt-2 rounded-xl border border-amber-200/80 bg-white px-3.5 py-3 text-sm font-semibold text-warning-amber">
              {isBn
                ? 'ওভারটাইম পেমেন্টে ৳৫০০ পার্থক্য'
                : '৳500 difference in overtime payment'}
            </p>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-secondary-text">
              {isBn
                ? 'আপনার রেকর্ডকৃত ওভারটাইম ঘণ্টার ভিত্তিতে প্রাপ্য ওভারটাইম পেমেন্ট এবং প্রাপ্ত অর্থের মধ্যে অসামঞ্জস্য পাওয়া গেছে।'
                : 'Based on your logged overtime hours, the overtime component received in September is lower than expected on your wage slip.'}
            </p>

            {discrepancyRecord && (
              <div className="mt-4 space-y-2 rounded-xl border border-border-light bg-neutral-bg p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-secondary-text">
                    {isBn ? 'প্রত্যাশিত নিট বেতন' : 'Expected Net Salary'}
                  </span>
                  <span className="font-semibold tabular-nums text-primary-text">
                    {formatCurrency(discrepancyRecord.netSalary)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-secondary-text">
                    {isBn ? 'প্রাপ্ত অর্থ' : 'Amount Received'}
                  </span>
                  <span className="font-semibold tabular-nums text-primary-text">
                    {formatCurrency(discrepancyRecord.amountReceived)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-border-light pt-2">
                  <span className="font-semibold text-warning-amber">
                    {isBn ? 'পার্থক্য' : 'Difference'}
                  </span>
                  <span className="font-bold tabular-nums text-error-red">
                    -{formatCurrency(discrepancyDiff)}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-2">
            <Link
              href="/wage-check"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-deep-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-teal"
            >
              <span>{isBn ? 'বিস্তারিত বিশ্লেষণ দেখুন' : 'Inspect Wage Discrepancy'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/complaints"
              className="inline-flex w-full items-center justify-center rounded-xl border border-border-light bg-white px-4 py-2 text-xs font-semibold text-secondary-text transition-colors hover:bg-neutral-bg hover:text-primary-text"
            >
              {isBn ? 'অভিযোগ নথিভুক্ত করুন' : 'Document Concern Confidentially'}
            </Link>
          </div>
        </section>
      </div>

      {/* Recent Salary Records Table + Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Salary Records Table */}
        <section className="lg:col-span-2 rounded-2xl border border-border-light bg-white p-5 sm:p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-deep-navy">
                {isBn ? 'সাম্প্রতিক বেতন রেকর্ড' : 'Recent Salary Records'}
              </h3>
              <p className="text-xs sm:text-sm text-secondary-text">
                {isBn
                  ? 'সর্বশেষ ৪ মাসের বেতন ও যাচাই অবস্থা'
                  : 'Last 4 monthly pay cycles and verification status'}
              </p>
            </div>
            <Link
              href="/wage-check"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary-teal hover:underline"
            >
              <span>{isBn ? 'সব দেখুন' : 'View All'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto -mx-2 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-light text-xs font-semibold uppercase tracking-wider text-secondary-text">
                  <th className="px-3 py-3">{isBn ? 'মাস' : 'Month'}</th>
                  <th className="px-3 py-3">{isBn ? 'নিট বেতন' : 'Net Salary'}</th>
                  <th className="px-3 py-3">{isBn ? 'অবস্থা' : 'Status'}</th>
                  <th className="px-3 py-3 text-right">{isBn ? 'পেমেন্টের তারিখ' : 'Pay Date'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light/70">
                {recentRecords.map((record) => {
                  const monthLabel = isBn
                    ? `${MONTH_BN_MAP[record.month] ?? record.month} ${record.year}`
                    : `${record.month} ${record.year}`;
                  const hasShortfall = record.netSalary !== record.amountReceived;

                  return (
                    <tr
                      key={record.id}
                      className="transition-colors hover:bg-neutral-bg/80"
                    >
                      <td className="px-3 py-3.5">
                        <p className="font-semibold text-deep-navy">{monthLabel}</p>
                        <p className="text-xs text-secondary-text">
                          {isBn ? 'ওভারটাইম:' : 'OT:'} {formatCurrency(record.overtimePayment)}
                        </p>
                      </td>
                      <td className="px-3 py-3.5 tabular-nums">
                        <p className="font-bold text-primary-text">
                          {formatCurrency(record.netSalary)}
                        </p>
                        {hasShortfall && (
                          <p className="text-xs font-medium text-warning-amber">
                            {isBn ? 'প্রাপ্ত:' : 'Rec:'} {formatCurrency(record.amountReceived)}
                          </p>
                        )}
                      </td>
                      <td className="px-3 py-3.5">
                        <StatusBadge status={record.status} />
                      </td>
                      <td className="px-3 py-3.5 text-right text-xs sm:text-sm text-secondary-text tabular-nums">
                        {formatDate(record.payDate)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="rounded-2xl border border-border-light bg-white p-5 sm:p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-deep-navy">
                {isBn ? 'সাম্প্রতিক কার্যক্রম' : 'Recent Activity'}
              </h3>
              <p className="text-xs sm:text-sm text-secondary-text">
                {isBn ? 'সাম্প্রতিক যাচাই ও আপডেট' : 'Latest verifications & logs'}
              </p>
            </div>
          </div>

          <ul className="space-y-4">
            {recentActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <li key={activity.id} className="flex items-start gap-3">
                  <div
                    className={cn(
                      'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
                      activity.iconClass
                    )}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-primary-text leading-snug">
                      {activity.title}
                    </p>
                    <p className="mt-0.5 text-xs text-secondary-text leading-relaxed">
                      {activity.detail}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-secondary-text/80">
                      {activity.time}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      {/* Quick Access Shortcuts */}
      <section aria-label={isBn ? 'দ্রুত অ্যাক্সেস' : 'Quick Access Shortcuts'}>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-deep-navy">
              {isBn ? 'দ্রুত অ্যাক্সেস শর্টকাট' : 'Quick Access Shortcuts'}
            </h3>
            <p className="text-xs sm:text-sm text-secondary-text">
              {isBn
                ? 'প্রয়োজনীয় টুলগুলোতে সরাসরি প্রবেশ করুন'
                : 'Jump directly to your wage, overtime, passport, and support tools'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {shortcuts.map((shortcut) => {
            const Icon = shortcut.icon;
            return (
              <Link
                key={shortcut.href}
                href={shortcut.href}
                className="group flex flex-col justify-between rounded-2xl border border-border-light bg-white p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-primary-teal/40 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={cn(
                        'flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:scale-105',
                        shortcut.iconBg
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-neutral-bg px-2.5 py-1 text-xs font-semibold text-deep-navy border border-border-light">
                      {shortcut.badge}
                    </span>
                  </div>
                  <h4 className="mt-4 text-base font-bold text-deep-navy group-hover:text-primary-teal transition-colors">
                    {shortcut.title}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-secondary-text leading-relaxed">
                    {shortcut.description}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-teal">
                  <span>{isBn ? 'খুলুন' : 'Open module'}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
