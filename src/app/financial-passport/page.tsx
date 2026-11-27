'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertCircle,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  CircleDot,
  CreditCard,
  Eye,
  FileText,
  Lock,
  Share2,
  ShieldCheck,
  TrendingUp,
  User,
  X,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '@/components/layout/LanguageProvider';
import { DemoDataBanner } from '@/components/shared/DemoDataBanner';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { demoFinancialPassport, demoWorker } from '@/data/demo-data';
import { COLORS } from '@/lib/constants';
import { cn, formatCurrency, getStatusLabel } from '@/lib/utils';
import type { MonthlyIncome, PassportSection } from '@/types';

const READINESS_CONFIG = {
  low: {
    labelEn: 'Low',
    labelBn: 'কম',
    badgeClass: 'bg-red-50 text-error-red border-red-200',
    dotClass: 'bg-error-red',
  },
  medium: {
    labelEn: 'Medium',
    labelBn: 'মাঝারি',
    badgeClass: 'bg-amber-50 text-warning-amber border-amber-200',
    dotClass: 'bg-warning-amber',
  },
  high: {
    labelEn: 'High',
    labelBn: 'উচ্চ',
    badgeClass: 'bg-emerald-50 text-success-green border-emerald-200',
    dotClass: 'bg-success-green',
  },
} as const;

const SHAREABLE_RECORDS = [
  {
    id: 'employment',
    labelEn: 'Employment Information',
    labelBn: 'কর্মসংস্থান তথ্য',
    descEn: 'Factory, designation, and tenure since March 2021',
    descBn: 'কারখানা, পদবি এবং মার্চ ২০২১ থেকে চাকরির মেয়াদ',
  },
  {
    id: 'salary',
    labelEn: 'Salary Records',
    labelBn: 'বেতন রেকর্ড',
    descEn: '5 of 6 months verified wage history',
    descBn: '৬ মাসের মধ্যে ৫ মাসের যাচাইকৃত মজুরির ইতিহাস',
  },
  {
    id: 'overtime',
    labelEn: 'Overtime History',
    labelBn: 'ওভারটাইম ইতিহাস',
    descEn: 'Documented overtime hours and payments',
    descBn: 'নথিভুক্ত ওভারটাইম ঘণ্টা এবং পেমেন্ট',
  },
] as const;

function CircularProgress({
  percentage,
  label,
}: {
  percentage: number;
  label: string;
}) {
  const radius = 50;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
      <svg
        className="h-full w-full -rotate-90"
        viewBox="0 0 120 120"
        role="img"
        aria-label={`${clamped}% ${label}`}
      >
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={COLORS.borderLight}
          strokeWidth={strokeWidth}
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={COLORS.primaryTeal}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-3xl font-bold text-deep-navy">{clamped}%</span>
        <span className="text-xs font-medium text-secondary-text">{label}</span>
      </div>
    </div>
  );
}

function SectionStatusIcon({ status }: { status: PassportSection['status'] }) {
  if (status === 'complete') {
    return <CheckCircle2 className="h-5 w-5 shrink-0 text-success-green" />;
  }
  if (status === 'partial') {
    return <CircleDot className="h-5 w-5 shrink-0 text-warning-amber" />;
  }
  return <XCircle className="h-5 w-5 shrink-0 text-error-red" />;
}

function IncomeChartTooltip({
  active,
  payload,
  language,
}: {
  active?: boolean;
  payload?: Array<{ payload: MonthlyIncome }>;
  language: 'en' | 'bn';
}) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const item = payload[0].payload;
  const isBn = language === 'bn';

  return (
    <div className="rounded-lg border border-border-light bg-white p-3 text-xs shadow-md">
      <p className="mb-1.5 font-semibold text-deep-navy">
        {item.month} {item.year}
      </p>
      <div className="space-y-1 text-secondary-text">
        <div className="flex items-center justify-between gap-4">
          <span>{isBn ? 'মূল ও ভাতা:' : 'Base & Allowances:'}</span>
          <span className="font-medium text-primary-text">
            {formatCurrency(item.amount)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span>{isBn ? 'ওভারটাইম:' : 'Overtime:'}</span>
          <span className="font-medium text-primary-text">
            {formatCurrency(item.overtime)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-border-light pt-1 font-semibold text-primary-teal">
          <span>{isBn ? 'মোট আয়:' : 'Total Income:'}</span>
          <span>{formatCurrency(item.total)}</span>
        </div>
      </div>
    </div>
  );
}

const emptySubscribe = () => () => {};

function IncomeAreaChart({
  data,
  language,
  gradientId,
  heightClass = 'h-64',
}: {
  data: MonthlyIncome[];
  language: 'en' | 'bn';
  gradientId: string;
  heightClass?: string;
}) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient) {
    return (
      <div
        className={cn(
          'w-full animate-pulse rounded-xl bg-neutral-bg',
          heightClass
        )}
      />
    );
  }

  return (
    <div className={cn('w-full', heightClass)}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 10, right: 12, left: 4, bottom: 0 }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor={COLORS.primaryTeal}
                stopOpacity={0.32}
              />
              <stop
                offset="95%"
                stopColor={COLORS.primaryTeal}
                stopOpacity={0.02}
              />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke={COLORS.borderLight}
          />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: COLORS.secondaryText }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: COLORS.secondaryText }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(val: number) => `৳${Math.round(val / 1000)}k`}
            width={48}
          />
          <Tooltip content={<IncomeChartTooltip language={language} />} />
          <Area
            type="monotone"
            dataKey="total"
            stroke={COLORS.primaryTeal}
            strokeWidth={2.5}
            fillOpacity={1}
            fill={`url(#${gradientId})`}
            activeDot={{ r: 5, fill: COLORS.primaryTeal, stroke: '#fff', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function FinancialPassportPage() {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isConsentOpen, setIsConsentOpen] = useState(false);
  const [selectedRecords, setSelectedRecords] = useState<string[]>([
    'employment',
    'salary',
    'overtime',
  ]);
  const [consentChecked, setConsentChecked] = useState(false);
  const [shareConfirmed, setShareConfirmed] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const passport = demoFinancialPassport;
  const readiness = READINESS_CONFIG[passport.readinessScore];

  const totalSixMonthIncome = passport.incomeHistory.reduce(
    (sum, item) => sum + item.total,
    0
  );
  const avgMonthlyIncome = Math.round(
    totalSixMonthIncome / passport.incomeHistory.length
  );
  const latestIncome =
    passport.incomeHistory[passport.incomeHistory.length - 1]?.total ?? 0;

  const completeCount = passport.sections.filter(
    (s) => s.status === 'complete'
  ).length;
  const partialCount = passport.sections.filter(
    (s) => s.status === 'partial'
  ).length;
  const missingCount = passport.sections.filter(
    (s) => s.status === 'missing'
  ).length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPreviewOpen(false);
        setIsConsentOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!showToast) return;
    const timer = setTimeout(() => setShowToast(false), 6000);
    return () => clearTimeout(timer);
  }, [showToast]);

  const toggleRecordSelection = (id: string) => {
    setSelectedRecords((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openConsentModal = () => {
    setConsentChecked(false);
    setIsPreviewOpen(false);
    setIsConsentOpen(true);
  };

  const handleConfirmShare = () => {
    if (!consentChecked || selectedRecords.length === 0) return;
    setIsConsentOpen(false);
    setConsentChecked(false);
    setShareConfirmed(true);
    setShowToast(true);
  };

  return (
    <div className="min-h-screen bg-neutral-bg px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-mint text-primary-teal">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-deep-navy sm:text-3xl">
                  {isBn
                    ? 'শ্রমিক আর্থিক পাসপোর্ট'
                    : 'Worker Financial Passport'}
                </h1>
                <p className="text-sm text-secondary-text">
                  {isBn
                    ? 'আপনার যাচাইকৃত কর্মসংস্থান ও আয়ের প্রোফাইল'
                    : 'Your verified employment and income readiness profile'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-border-light bg-white px-4 py-2.5 text-sm font-medium text-deep-navy shadow-xs transition hover:bg-soft-mint/60 cursor-pointer"
            >
              <Eye className="h-4 w-4 text-primary-teal" />
              {isBn
                ? 'আর্থিক পাসপোর্ট প্রিভিউ'
                : 'Preview Financial Passport'}
            </button>
            <button
              type="button"
              onClick={openConsentModal}
              className="inline-flex items-center gap-2 rounded-lg bg-primary-teal px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-deep-navy cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
              {isBn
                ? 'আর্থিক প্রতিষ্ঠানের সাথে শেয়ার করুন'
                : 'Share with Financial Institution'}
            </button>
          </div>
        </div>

        {/* Demo Data Banner */}
        <DemoDataBanner />

        {/* Confirmation Banner after Consent */}
        {shareConfirmed && (
          <div
            role="status"
            className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-soft-mint p-4 text-deep-navy"
          >
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-success-green" />
              <div>
                <p className="text-sm font-semibold">
                  {isBn
                    ? 'সম্মতি রেকর্ড করা হয়েছে (ডেমো)'
                    : 'Consent Recorded (Demo)'}
                </p>
                <p className="mt-0.5 text-sm text-primary-text">
                  {isBn
                    ? 'শুধুমাত্র ডেমো — কোনো প্রতিষ্ঠানে প্রকৃত কোনো তথ্য পাঠানো হয়নি।'
                    : 'Demo only — No actual information has been transmitted to any organization.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShareConfirmed(false)}
              aria-label={isBn ? 'বন্ধ করুন' : 'Dismiss'}
              className="rounded-md p-1 text-secondary-text hover:bg-white/70 hover:text-deep-navy cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Passport Overview Card */}
        <section className="rounded-2xl border border-border-light bg-white p-6 shadow-xs">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
              <CircularProgress
                percentage={passport.completionPercentage}
                label={isBn ? 'সম্পূর্ণ' : 'Complete'}
              />

              <div className="space-y-3 text-center sm:text-left">
                <div>
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                    <h2 className="text-xl font-bold text-deep-navy">
                      {isBn ? demoWorker.nameBn : demoWorker.name}
                    </h2>
                    <span className="rounded-full bg-soft-mint px-2.5 py-0.5 text-xs font-semibold text-primary-teal">
                      {demoWorker.id}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-secondary-text">
                    {isBn ? demoWorker.designationBn : demoWorker.designation} •{' '}
                    {demoWorker.employeeId}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 sm:gap-x-6">
                  <div className="flex items-center justify-center gap-2 text-primary-text sm:justify-start">
                    <Building2 className="h-4 w-4 shrink-0 text-primary-teal" />
                    <span>
                      <span className="text-secondary-text">
                        {isBn ? 'কর্মসংস্থান: ' : 'Employment: '}
                      </span>
                      <strong className="font-medium">
                        {isBn ? demoWorker.factoryBn : demoWorker.factory}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-primary-text sm:justify-start">
                    <Calendar className="h-4 w-4 shrink-0 text-primary-teal" />
                    <span>
                      <span className="text-secondary-text">
                        {isBn ? 'সদস্য হয়েছেন: ' : 'Member since: '}
                      </span>
                      <strong className="font-medium">
                        {isBn ? 'মার্চ ২০২১' : 'March 2021'}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Readiness Indicator */}
            <div className="flex flex-col items-center rounded-xl border border-border-light bg-neutral-bg px-5 py-4 md:items-end">
              <span className="text-xs font-medium tracking-wide text-secondary-text uppercase">
                {isBn ? 'আর্থিক প্রস্তুতি' : 'Financial Readiness'}
              </span>
              <div
                className={cn(
                  'mt-2 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-sm font-semibold',
                  readiness.badgeClass
                )}
              >
                <span className={cn('h-2.5 w-2.5 rounded-full', readiness.dotClass)} />
                {isBn ? readiness.labelBn : readiness.labelEn}
              </div>
              <p className="mt-2 text-center text-xs text-secondary-text md:text-right">
                {isBn
                  ? 'নিয়োগপত্র যোগ করলে স্কোর বাড়বে'
                  : 'Upload appointment letter to improve score'}
              </p>
            </div>
          </div>
        </section>

        {/* Main Content Grid: Chart + Checklist */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Income History Chart */}
          <section className="rounded-2xl border border-border-light bg-white p-6 shadow-xs lg:col-span-7">
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-semibold text-deep-navy">
                  <TrendingUp className="h-5 w-5 text-primary-teal" />
                  {isBn
                    ? '৬ মাসের আয়ের ইতিহাস'
                    : '6-Month Income History'}
                </h2>
                <p className="text-xs text-secondary-text">
                  {isBn
                    ? 'মাসিক মোট আয় (মূল বেতন, ভাতা এবং ওভারটাইমসহ)'
                    : 'Monthly total earnings including regular pay and overtime'}
                </p>
              </div>
              <div className="rounded-lg bg-soft-mint px-3 py-1.5 text-right">
                <p className="text-[11px] font-medium text-secondary-text">
                  {isBn ? 'গড় মাসিক আয়' : 'Avg. Monthly'}
                </p>
                <p className="text-sm font-bold text-primary-teal">
                  {formatCurrency(avgMonthlyIncome)}
                </p>
              </div>
            </div>

            <IncomeAreaChart
              data={passport.incomeHistory}
              language={language}
              gradientId="passportIncomeGradient"
              heightClass="h-72"
            />

            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-border-light pt-4">
              <div className="rounded-lg bg-neutral-bg p-3">
                <p className="text-xs text-secondary-text">
                  {isBn ? 'সর্বশেষ মাস' : 'Latest Month'}
                </p>
                <p className="mt-0.5 text-base font-bold text-deep-navy">
                  {formatCurrency(latestIncome)}
                </p>
              </div>
              <div className="rounded-lg bg-neutral-bg p-3">
                <p className="text-xs text-secondary-text">
                  {isBn ? '৬ মাসের গড়' : '6-Mo Average'}
                </p>
                <p className="mt-0.5 text-base font-bold text-deep-navy">
                  {formatCurrency(avgMonthlyIncome)}
                </p>
              </div>
              <div className="rounded-lg bg-neutral-bg p-3">
                <p className="text-xs text-secondary-text">
                  {isBn ? 'MFS মাধ্যম' : 'MFS Channel'}
                </p>
                <p className="mt-0.5 text-base font-bold text-primary-teal">
                  {demoWorker.mfsProvider}
                </p>
              </div>
            </div>
          </section>

          {/* Passport Sections & Document Checklist */}
          <section className="rounded-2xl border border-border-light bg-white p-6 shadow-xs lg:col-span-5">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-semibold text-deep-navy">
                  <FileText className="h-5 w-5 text-primary-teal" />
                  {isBn
                    ? 'পাসপোর্ট ও নথি চেকলিস্ট'
                    : 'Passport & Document Checklist'}
                </h2>
                <p className="text-xs text-secondary-text">
                  {isBn
                    ? `${completeCount}টি সম্পূর্ণ • ${partialCount}টি আংশিক • ${missingCount}টি অনুপস্থিত`
                    : `${completeCount} Complete • ${partialCount} Partial • ${missingCount} Missing`}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {passport.sections.map((section) => (
                <div
                  key={section.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-border-light bg-neutral-bg/60 p-3.5 transition hover:border-primary-teal/30"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      <SectionStatusIcon status={section.status} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-deep-navy">
                        {isBn ? section.nameBn : section.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-secondary-text">
                        {isBn ? section.detailsBn : section.details}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    <StatusBadge status={section.status} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Preview Financial Passport Modal */}
      {isPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/50 p-4 backdrop-blur-xs"
          onClick={() => setIsPreviewOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-light bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-light pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-mint px-2.5 py-0.5 text-xs font-semibold text-primary-teal">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isBn ? 'পাসপোর্ট সারসংক্ষেপ' : 'Passport Summary Preview'}
                </span>
                <h2
                  id="preview-modal-title"
                  className="mt-2 text-xl font-bold text-deep-navy"
                >
                  {isBn
                    ? 'শ্রমিক আর্থিক পাসপোর্ট'
                    : 'Worker Financial Passport'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
                className="rounded-lg p-1.5 text-secondary-text hover:bg-neutral-bg hover:text-deep-navy cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              {/* Worker & Employment Summary */}
              <div className="grid grid-cols-1 gap-4 rounded-xl border border-border-light bg-neutral-bg p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-secondary-text">
                    {isBn ? 'শ্রমিকের তথ্য' : 'Worker Information'}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-deep-navy">
                    <User className="h-4 w-4 text-primary-teal" />
                    {isBn ? demoWorker.nameBn : demoWorker.name}
                  </p>
                  <p className="mt-0.5 text-xs text-secondary-text">
                    ID: {demoWorker.id} • {demoWorker.employeeId}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-secondary-text">
                    {isBn ? 'কর্মসংস্থানের সারসংক্ষেপ' : 'Employment Summary'}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-deep-navy">
                    <Building2 className="h-4 w-4 text-primary-teal" />
                    {isBn ? demoWorker.factoryBn : demoWorker.factory}
                  </p>
                  <p className="mt-0.5 text-xs text-secondary-text">
                    {isBn ? demoWorker.designationBn : demoWorker.designation} •{' '}
                    {isBn ? 'মার্চ ২০২১ থেকে' : 'Since March 2021'}
                  </p>
                </div>
              </div>

              {/* Income Summary Chart inside Modal */}
              <div className="rounded-xl border border-border-light p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-deep-navy">
                    {isBn
                      ? 'আয়ের সারসংক্ষেপ (৬ মাস)'
                      : 'Income Summary (6 Months)'}
                  </h3>
                  <span className="text-xs font-semibold text-primary-teal">
                    {isBn ? 'গড়: ' : 'Avg: '}
                    {formatCurrency(avgMonthlyIncome)}
                  </span>
                </div>
                <IncomeAreaChart
                  data={passport.incomeHistory}
                  language={language}
                  gradientId="previewIncomeGradient"
                  heightClass="h-48"
                />
              </div>

              {/* Document Status Summary */}
              <div>
                <h3 className="mb-2.5 text-sm font-semibold text-deep-navy">
                  {isBn ? 'নথির অবস্থা' : 'Document Verification Status'}
                </h3>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {passport.sections.map((section) => (
                    <div
                      key={section.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-border-light px-3 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <SectionStatusIcon status={section.status} />
                        <span className="truncate font-medium text-primary-text">
                          {isBn ? section.nameBn : section.name}
                        </span>
                      </div>
                      <span className="shrink-0 text-secondary-text">
                        {getStatusLabel(section.status, language)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-border-light pt-4">
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                className="rounded-lg border border-border-light px-4 py-2 text-sm font-medium text-secondary-text hover:bg-neutral-bg cursor-pointer"
              >
                {isBn ? 'বন্ধ করুন' : 'Close'}
              </button>
              <button
                type="button"
                onClick={openConsentModal}
                className="inline-flex items-center gap-2 rounded-lg bg-primary-teal px-4 py-2 text-sm font-medium text-white hover:bg-deep-navy cursor-pointer"
              >
                <Share2 className="h-4 w-4" />
                {isBn
                  ? 'আর্থিক প্রতিষ্ঠানের সাথে শেয়ার করুন'
                  : 'Share with Financial Institution'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Consent Modal */}
      {isConsentOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-navy/50 p-4 backdrop-blur-xs"
          onClick={() => setIsConsentOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-modal-title"
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border-light bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border-light pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-soft-mint text-primary-teal">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h2
                    id="consent-modal-title"
                    className="text-lg font-bold text-deep-navy"
                  >
                    {isBn
                      ? 'আর্থিক তথ্য শেয়ার করুন'
                      : 'Share Financial Information'}
                  </h2>
                  <p className="text-xs text-secondary-text">
                    {isBn
                      ? 'শেয়ার করার আগে অনুগ্রহ করে বিবরণ পর্যালোচনা করুন'
                      : 'Please review the details carefully before consenting'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsConsentOpen(false)}
                aria-label={isBn ? 'বন্ধ করুন' : 'Close'}
                className="rounded-lg p-1.5 text-secondary-text hover:bg-neutral-bg hover:text-deep-navy cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {/* Which records will be shared */}
              <div>
                <p className="mb-2 text-xs font-semibold tracking-wide text-secondary-text uppercase">
                  {isBn
                    ? 'কোন রেকর্ডগুলো শেয়ার করা হবে'
                    : 'Records to be Shared'}
                </p>
                <div className="space-y-2">
                  {SHAREABLE_RECORDS.map((record) => {
                    const checked = selectedRecords.includes(record.id);
                    return (
                      <label
                        key={record.id}
                        className={cn(
                          'flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition',
                          checked
                            ? 'border-primary-teal bg-soft-mint/40'
                            : 'border-border-light bg-white'
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleRecordSelection(record.id)}
                          className="mt-0.5 h-4 w-4 rounded accent-primary-teal"
                        />
                        <div>
                          <p className="text-sm font-medium text-deep-navy">
                            {isBn ? record.labelBn : record.labelEn}
                          </p>
                          <p className="text-xs text-secondary-text">
                            {isBn ? record.descBn : record.descEn}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Who will receive */}
              <div className="rounded-xl border border-border-light bg-neutral-bg p-3.5">
                <p className="text-xs font-semibold tracking-wide text-secondary-text uppercase">
                  {isBn ? 'কে তথ্য পাবেন' : 'Recipient Institution'}
                </p>
                <p className="mt-1 text-sm font-semibold text-deep-navy">
                  {isBn
                    ? 'অংশগ্রহণকারী আর্থিক প্রতিষ্ঠান — গ্রামীণ সঞ্চয় ও ক্রেডিট পার্টনার (ডেমো)'
                    : 'Participating Financial Institution — Sromik Partner MFI & Bank (Demo)'}
                </p>
              </div>

              {/* Why */}
              <div className="rounded-xl border border-border-light bg-neutral-bg p-3.5">
                <p className="text-xs font-semibold tracking-wide text-secondary-text uppercase">
                  {isBn ? 'শেয়ার করার উদ্দেশ্য' : 'Purpose of Sharing'}
                </p>
                <p className="mt-1 text-sm text-primary-text">
                  {isBn
                    ? 'ক্ষুদ্রঋণ, সঞ্চয় বা বেতন-ভিত্তিক আর্থিক সেবার জন্য আপনার আবেদনে সহায়তা করতে।'
                    : 'To support your application for financial services such as savings, micro-credit, or salary-linked accounts.'}
                </p>
              </div>

              {/* Explicit Consent Checkbox */}
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded accent-primary-teal"
                />
                <span className="text-sm font-medium text-deep-navy">
                  {isBn
                    ? 'আমি নির্বাচিত আর্থিক ও কর্মসংস্থান তথ্য শেয়ার করতে স্পষ্টভাবে সম্মতি দিচ্ছি।'
                    : 'I consent to sharing the selected information with the participating financial institution.'}
                </span>
              </label>

              {selectedRecords.length === 0 && (
                <p className="flex items-center gap-1.5 text-xs text-error-red">
                  <AlertCircle className="h-4 w-4" />
                  {isBn
                    ? 'অনুগ্রহ করে অন্তত একটি রেকর্ড নির্বাচন করুন।'
                    : 'Please select at least one record to share.'}
                </p>
              )}
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-border-light pt-4">
              <button
                type="button"
                onClick={() => setIsConsentOpen(false)}
                className="rounded-lg border border-border-light px-4 py-2 text-sm font-medium text-secondary-text hover:bg-neutral-bg cursor-pointer"
              >
                {isBn ? 'বাতিল করুন' : 'Cancel'}
              </button>
              <button
                type="button"
                disabled={!consentChecked || selectedRecords.length === 0}
                onClick={handleConfirmShare}
                className={cn(
                  'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-white transition',
                  consentChecked && selectedRecords.length > 0
                    ? 'bg-primary-teal hover:bg-deep-navy cursor-pointer'
                    : 'cursor-not-allowed bg-slate-300'
                )}
              >
                <Check className="h-4 w-4" />
                {isBn ? 'নিশ্চিত করুন ও শেয়ার করুন' : 'Confirm & Share'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex max-w-md items-start gap-3 rounded-xl border border-emerald-200 bg-deep-navy p-4 text-white shadow-lg sm:right-6 sm:bottom-6"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div className="text-sm">
            <p className="font-semibold">
              {isBn ? 'শেয়ারিং নিশ্চিত হয়েছে' : 'Sharing Confirmed'}
            </p>
            <p className="mt-0.5 text-xs text-slate-200">
              {isBn
                ? 'শুধুমাত্র ডেমো — কোনো প্রতিষ্ঠানে প্রকৃত কোনো তথ্য পাঠানো হয়নি।'
                : 'Demo only — No actual information has been transmitted to any organization.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowToast(false)}
            aria-label={isBn ? 'বন্ধ করুন' : 'Dismiss'}
            className="rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
