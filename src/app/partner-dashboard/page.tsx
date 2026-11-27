'use client';

import React, { useState, useSyncExternalStore } from 'react';
import {
  Banknote,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  FileCheck2,
  Info,
  Languages,
  Share2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useLanguage } from '@/components/layout/LanguageProvider';
import { DemoDataBanner } from '@/components/shared/DemoDataBanner';
import { StatusBadge } from '@/components/shared/StatusBadge';
import {
  demoConsentedProfiles,
  demoMonthlyEarnings,
  demoPartnerIncomeTrend,
  demoPartnerStats,
} from '@/data/demo-data';
import { cn, formatCurrency, formatDate } from '@/lib/utils';
import { ConsentedProfile } from '@/types';

const emptySubscribe = () => () => {};

const CONSISTENCY_STYLES: Record<
  ConsentedProfile['incomeConsistency'],
  { className: string; labelEn: string; labelBn: string }
> = {
  stable: {
    className: 'border-emerald-200 bg-emerald-50 text-success-green',
    labelEn: 'Stable',
    labelBn: 'স্থিতিশীল',
  },
  variable: {
    className: 'border-amber-200 bg-amber-50 text-warning-amber',
    labelEn: 'Variable',
    labelBn: 'পরিবর্তনশীল',
  },
  irregular: {
    className: 'border-red-200 bg-red-50 text-error-red',
    labelEn: 'Irregular',
    labelBn: 'অনিয়মিত',
  },
};

export default function PartnerDashboardPage() {
  const { language, toggleLanguage } = useLanguage();
  const isBn = language === 'bn';

  const [selectedProfile, setSelectedProfile] = useState<ConsentedProfile>(
    demoConsentedProfiles[0]
  );
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const kpiCards = [
    {
      labelEn: 'Total Participating Workers',
      labelBn: 'মোট অংশগ্রহণকারী শ্রমিক',
      value: demoPartnerStats.totalWorkers.toLocaleString('en-US'),
      icon: Users,
      accent: 'bg-soft-mint text-primary-teal',
    },
    {
      labelEn: 'Active Financial Profiles',
      labelBn: 'সক্রিয় আর্থিক প্রোফাইল',
      value: demoPartnerStats.activeProfiles.toLocaleString('en-US'),
      icon: UserCheck,
      accent: 'bg-blue-50 text-deep-navy',
    },
    {
      labelEn: 'Consent-Based Shares',
      labelBn: 'সম্মতি-ভিত্তিক শেয়ার',
      value: demoPartnerStats.consentedShares.toLocaleString('en-US'),
      icon: Share2,
      accent: 'bg-soft-mint text-primary-teal',
    },
    {
      labelEn: 'Verified Income Records',
      labelBn: 'যাচাইকৃত আয় রেকর্ড',
      value: demoPartnerStats.verifiedIncomes.toLocaleString('en-US'),
      icon: CheckCircle2,
      accent: 'bg-emerald-50 text-success-green',
    },
    {
      labelEn: 'Average Monthly Income',
      labelBn: 'গড় মাসিক আয়',
      value: formatCurrency(demoPartnerStats.avgMonthlyIncome),
      icon: Banknote,
      accent: 'bg-soft-mint text-primary-teal',
    },
    {
      labelEn: 'Profile Completion Rate',
      labelBn: 'প্রোফাইল সম্পূর্ণতার হার',
      value: `${demoPartnerStats.completionRate}%`,
      icon: TrendingUp,
      accent: 'bg-amber-50 text-warning-amber',
    },
  ];

  // Scale mini chart data relative to Fatema A. (demoMonthlyEarnings) when inspecting another row
  const baselineIncome = demoConsentedProfiles[0].avgMonthlyIncome;
  const scaleFactor = selectedProfile.avgMonthlyIncome / baselineIncome;
  const previewTrendData = demoMonthlyEarnings.map((item) => ({
    month: item.month,
    total:
      selectedProfile.workerId === demoConsentedProfiles[0].workerId
        ? item.total
        : Math.round((item.total * scaleFactor) / 100) * 100,
  }));

  const selectedConsistency = CONSISTENCY_STYLES[selectedProfile.incomeConsistency];

  return (
    <div className="min-h-screen bg-neutral-bg text-primary-text">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-deep-navy px-3 py-1 text-xs font-semibold text-white">
              <Building2 className="h-3.5 w-3.5 text-light-teal" />
              <span>{isBn ? 'আর্থিক প্রতিষ্ঠান পোর্টাল' : 'Financial Institution Portal'}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-deep-navy sm:text-3xl">
              {isBn
                ? 'আর্থিক প্রতিষ্ঠান পার্টনার ড্যাশবোর্ড'
                : 'Financial Institution Partner Dashboard'}
            </h1>
            <p className="mt-1 text-sm text-secondary-text">
              {isBn
                ? 'অন্তর্ভুক্তিমূলক আর্থিক সেবা প্রদানে শ্রমিকসাথী কীভাবে সহায়তা করে তার প্রদর্শনী'
                : 'Demonstrating how ShromikSathi supports inclusive financial services'}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-border-light bg-white px-3.5 py-2 text-xs font-semibold text-deep-navy shadow-xs transition hover:border-primary-teal hover:text-primary-teal"
          >
            <Languages className="h-4 w-4 text-primary-teal" />
            <span>{isBn ? 'English' : 'বাংলা'}</span>
          </button>
        </header>

        <DemoDataBanner
          className="mb-4"
          message="Illustrative Demo Data — Aggregated partner metrics and consented sample profiles are shown for demonstration purposes."
          messageBn="উদাহরণমূলক ডেমো ডেটা — প্রদর্শনের উদ্দেশ্যে সমষ্টিগত পার্টনার পরিসংখ্যান ও সম্মতিপ্রাপ্ত নমুনা প্রোফাইল দেখানো হয়েছে।"
        />

        {/* Info Banner */}
        <div className="mb-8 flex items-start gap-3 rounded-xl border border-primary-teal/25 bg-soft-mint px-4 py-3.5 text-sm text-deep-navy">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary-teal" />
          <p className="leading-relaxed">
            {isBn
              ? 'এই ড্যাশবোর্ড দেখায় কীভাবে অংশগ্রহণকারী আর্থিক প্রতিষ্ঠানগুলো সম্মতি-ভিত্তিক ও সমষ্টিগত শ্রমিক আয়ের তথ্য দেখতে পারে। ব্যক্তিগত অভিযোগ এবং গোপনীয় কর্মক্ষেত্র প্রতিবেদন এখানে কখনোই প্রদর্শিত হয় না।'
              : 'This dashboard shows how participating financial institutions could access aggregated, consent-based worker income information. Individual complaints and confidential workplace reports are never displayed here.'}
          </p>
        </div>

        {/* 6 KPI Cards */}
        <section aria-label="Key Performance Indicators" className="mb-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {kpiCards.map((card) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={card.labelEn}
                  className="flex flex-col justify-between rounded-2xl border border-border-light bg-white p-4 shadow-xs transition hover:border-primary-teal/40"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-medium leading-snug text-secondary-text">
                      {isBn ? card.labelBn : card.labelEn}
                    </span>
                    <div
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                        card.accent
                      )}
                    >
                      <IconComponent className="h-4 w-4" />
                    </div>
                  </div>
                  <p className="mt-3 text-2xl font-bold tracking-tight text-deep-navy">
                    {card.value}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Chart + Sample Consented Profile Preview */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Monthly Income Trend Chart */}
          <section className="rounded-2xl border border-border-light bg-white p-6 shadow-xs lg:col-span-7">
            <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-deep-navy">
                  {isBn ? 'মাসিক আয় ও সক্রিয় প্রোফাইল প্রবণতা' : 'Monthly Income Trend'}
                </h2>
                <p className="text-xs text-secondary-text">
                  {isBn
                    ? 'সম্মতিপ্রাপ্ত প্রোফাইলের গড় মাসিক আয় (৳) বনাম প্রোফাইল সংখ্যা'
                    : 'Average monthly worker income (BDT) and consented profile growth'}
                </p>
              </div>
              <span className="inline-flex items-center self-start rounded-full bg-neutral-bg px-2.5 py-1 text-xs font-medium text-secondary-text">
                {isBn ? 'মে – অক্টোবর ২০২৬' : 'May – Oct 2026'}
              </span>
            </div>

            <div className="h-72 w-full">
              {isMounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={demoPartnerIncomeTrend}
                    margin={{ top: 8, right: 12, left: 4, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: '#64748B', fontSize: 12 }}
                      axisLine={{ stroke: '#E2E8F0' }}
                      tickLine={false}
                    />
                    <YAxis
                      yAxisId="left"
                      domain={[18000, 26000]}
                      tickFormatter={(val: number) => `৳${(val / 1000).toFixed(0)}k`}
                      tick={{ fill: '#0F766E', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      domain={[750, 880]}
                      tick={{ fill: '#142B3B', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E2E8F0',
                        borderRadius: '12px',
                        fontSize: '12px',
                        boxShadow: '0 4px 12px rgba(20,43,59,0.08)',
                      }}
                      formatter={(value, name) => {
                        const num = Number(value ?? 0);
                        if (name === 'avgIncome' || name === 'Avg Income (৳)') {
                          return [formatCurrency(num), isBn ? 'গড় আয়' : 'Avg Income'];
                        }
                        return [num.toLocaleString('en-US'), isBn ? 'সক্রিয় প্রোফাইল' : 'Consented Profiles'];
                      }}
                    />
                    <Legend
                      wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="avgIncome"
                      name={isBn ? 'গড় আয় (৳)' : 'Avg Income (৳)'}
                      stroke="#0F766E"
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#0F766E', strokeWidth: 2, stroke: '#FFFFFF' }}
                      activeDot={{ r: 6 }}
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="profiles"
                      name={isBn ? 'সম্মতিপ্রাপ্ত প্রোফাইল' : 'Consented Profiles'}
                      stroke="#142B3B"
                      strokeWidth={2.5}
                      strokeDasharray="5 4"
                      dot={{ r: 3.5, fill: '#142B3B' }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center rounded-xl bg-neutral-bg text-xs text-secondary-text">
                  {isBn ? 'চার্ট লোড হচ্ছে...' : 'Loading chart...'}
                </div>
              )}
            </div>
          </section>

          {/* Sample Consented Profile Preview */}
          <section className="flex flex-col justify-between rounded-2xl border border-border-light bg-white p-6 shadow-xs lg:col-span-5">
            <div>
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary-teal">
                    {isBn ? 'নমুনা সম্মতিপ্রাপ্ত প্রোফাইল প্রিভিউ' : 'Sample Consented Profile Preview'}
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-deep-navy">
                    {selectedProfile.name}
                  </h2>
                  <p className="font-mono text-xs text-secondary-text">
                    {selectedProfile.workerId}
                  </p>
                </div>
                <StatusBadge status={selectedProfile.status} />
              </div>

              {/* Employment Summary */}
              <div className="mb-4 grid grid-cols-2 gap-3 rounded-xl bg-neutral-bg p-3.5 text-sm">
                <div className="flex items-start gap-2">
                  <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-primary-teal" />
                  <div>
                    <p className="text-xs text-secondary-text">
                      {isBn ? 'কর্মসংস্থানের মেয়াদ' : 'Employment'}
                    </p>
                    <p className="font-semibold text-deep-navy">
                      {selectedProfile.employmentMonths}{' '}
                      {isBn ? 'মাস' : 'months'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Banknote className="mt-0.5 h-4 w-4 shrink-0 text-primary-teal" />
                  <div>
                    <p className="text-xs text-secondary-text">
                      {isBn ? 'গড় মাসিক আয়' : 'Avg Monthly Income'}
                    </p>
                    <p className="font-semibold text-deep-navy">
                      {formatCurrency(selectedProfile.avgMonthlyIncome)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary-teal" />
                  <div>
                    <p className="text-xs text-secondary-text">
                      {isBn ? 'সম্মতির তারিখ' : 'Consent Date'}
                    </p>
                    <p className="font-semibold text-deep-navy">
                      {formatDate(selectedProfile.consentDate)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-primary-teal" />
                  <div>
                    <p className="text-xs text-secondary-text">
                      {isBn ? 'আয়ের ধারাবাহিকতা' : 'Income Consistency'}
                    </p>
                    <span
                      className={cn(
                        'mt-0.5 inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium',
                        selectedConsistency.className
                      )}
                    >
                      {isBn ? selectedConsistency.labelBn : selectedConsistency.labelEn}
                    </span>
                  </div>
                </div>
              </div>

              {/* Income Trend Mini Chart */}
              <div className="mb-4">
                <p className="mb-2 text-xs font-semibold text-deep-navy">
                  {isBn ? '৬-মাসের আয়ের ধারা (নমুনা)' : '6-Month Income Trend (Sample)'}
                </p>
                <div className="h-32 w-full rounded-xl border border-border-light bg-neutral-bg/50 p-2">
                  {isMounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={previewTrendData} margin={{ top: 6, right: 8, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis
                          dataKey="month"
                          tick={{ fill: '#64748B', fontSize: 10 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          hide
                          domain={['dataMin - 2000', 'dataMax + 2000']}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#FFFFFF',
                            borderColor: '#E2E8F0',
                            borderRadius: '8px',
                            fontSize: '11px',
                          }}
                          formatter={(value) => [
                            formatCurrency(Number(value ?? 0)),
                            isBn ? 'মোট আয়' : 'Total Income',
                          ]}
                        />
                        <Line
                          type="monotone"
                          dataKey="total"
                          stroke="#0F766E"
                          strokeWidth={2.5}
                          dot={{ r: 3, fill: '#0F766E' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  ) : null}
                </div>
              </div>

              {/* Document Completeness Bar */}
              <div className="mb-4">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-deep-navy">
                    {isBn ? 'নথিপত্র সম্পূর্ণতা' : 'Document Completeness'}
                  </span>
                  <span className="font-semibold text-primary-teal">
                    {selectedProfile.documentCompleteness}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-border-light">
                  <div
                    className="h-full rounded-full bg-primary-teal transition-all duration-300"
                    style={{ width: `${selectedProfile.documentCompleteness}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Responsibility Note */}
            <div className="flex items-start gap-2 rounded-xl border border-border-light bg-neutral-bg px-3.5 py-2.5 text-xs text-secondary-text">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-deep-navy" />
              <p>
                {isBn
                  ? 'ঋণ বা আর্থিক সেবার যোগ্যতা সংক্রান্ত যেকোনো সিদ্ধান্তের সম্পূর্ণ দায়িত্ব সংশ্লিষ্ট আর্থিক প্রতিষ্ঠানের।'
                  : 'Financial institution retains full responsibility for any lending or service eligibility decisions.'}
              </p>
            </div>
          </section>
        </div>

        {/* Consented Worker Profiles Table */}
        <section className="mb-8 rounded-2xl border border-border-light bg-white shadow-xs">
          <div className="flex flex-col gap-1 border-b border-border-light px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-deep-navy">
                {isBn ? 'সম্মতিপ্রাপ্ত শ্রমিক প্রোফাইলসমূহ' : 'Consented Worker Profiles'}
              </h2>
              <p className="text-xs text-secondary-text">
                {isBn
                  ? 'উপরে প্রিভিউ দেখতে যেকোনো সারিতে ক্লিক করুন (ডিফল্ট: Fatema A.)'
                  : 'Click any row to inspect the consented profile summary above (default: Fatema A.)'}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-soft-mint px-3 py-1 text-xs font-medium text-primary-teal">
              <FileCheck2 className="h-3.5 w-3.5" />
              <span>
                {demoConsentedProfiles.length}{' '}
                {isBn ? 'টি নমুনা রেকর্ড' : 'sample records'}
              </span>
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-light bg-neutral-bg text-xs font-semibold uppercase tracking-wider text-secondary-text">
                  <th className="px-6 py-3.5">{isBn ? 'শ্রমিক আইডি' : 'Worker ID'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'নাম' : 'Name'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'কর্মসংস্থান (মাস)' : 'Employment (months)'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'গড় মাসিক আয়' : 'Avg Monthly Income'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'আয়ের ধারাবাহিকতা' : 'Income Consistency'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'নথি সম্পূর্ণতা (%)' : 'Document Completeness (%)'}</th>
                  <th className="px-4 py-3.5">{isBn ? 'সম্মতির তারিখ' : 'Consent Date'}</th>
                  <th className="px-6 py-3.5">{isBn ? 'অবস্থা' : 'Status'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light">
                {demoConsentedProfiles.map((profile) => {
                  const consistency = CONSISTENCY_STYLES[profile.incomeConsistency];
                  const isSelected = selectedProfile.workerId === profile.workerId;

                  return (
                    <tr
                      key={profile.workerId}
                      onClick={() => setSelectedProfile(profile)}
                      className={cn(
                        'cursor-pointer transition-colors',
                        isSelected ? 'bg-soft-mint/50' : 'hover:bg-neutral-bg'
                      )}
                    >
                      <td className="px-6 py-3.5 font-mono text-xs font-semibold text-deep-navy">
                        {profile.workerId}
                      </td>
                      <td className="px-4 py-3.5 font-medium text-deep-navy">
                        {profile.name}
                      </td>
                      <td className="px-4 py-3.5 text-primary-text">
                        {profile.employmentMonths} {isBn ? 'মাস' : 'mos'}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-deep-navy">
                        {formatCurrency(profile.avgMonthlyIncome)}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={cn(
                            'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
                            consistency.className
                          )}
                        >
                          {isBn ? consistency.labelBn : consistency.labelEn}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-20 overflow-hidden rounded-full bg-border-light">
                            <div
                              className="h-full rounded-full bg-primary-teal"
                              style={{ width: `${profile.documentCompleteness}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-deep-navy">
                            {profile.documentCompleteness}%
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-secondary-text">
                        {formatDate(profile.consentDate)}
                      </td>
                      <td className="px-6 py-3.5">
                        <StatusBadge status={profile.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Financial Inclusion Impact */}
        <section className="rounded-2xl border border-border-light bg-white p-6 shadow-xs">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-soft-mint text-primary-teal">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-deep-navy">
                  {isBn ? 'আর্থিক অন্তর্ভুক্তি প্রভাব' : 'Financial Inclusion Impact'}
                </h2>
                <p className="text-xs text-secondary-text">
                  {isBn
                    ? 'SDG ৮.১০ লক্ষ্যমাত্রার সাথে সামঞ্জস্যপূর্ণ প্রাতিষ্ঠানিক আর্থিক প্রবেশাধিকার সূচক'
                    : 'Aligned with SDG 8.10 indicators for expanding formal financial access'}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center self-start rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-warning-amber">
              {isBn ? 'উদাহরণমূলক ডেমো ডেটা' : 'Illustrative Demo Data'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-border-light bg-neutral-bg p-5">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-medium text-deep-navy">
                  {isBn
                    ? 'আনুষ্ঠানিক আয়ের নথিপত্রসহ শ্রমিক'
                    : 'Workers with formal income documentation'}
                </p>
                <span className="text-2xl font-bold text-primary-teal">
                  {demoPartnerStats.completionRate}%
                </span>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-border-light">
                <div
                  className="h-full rounded-full bg-primary-teal"
                  style={{ width: `${demoPartnerStats.completionRate}%` }}
                />
              </div>
              <p className="mt-2.5 text-xs text-secondary-text">
                {isBn
                  ? 'যাচাইকৃত বেতন ও ওভারটাইম রেকর্ডসহ আর্থিক পাসপোর্ট সম্পন্নকারী শ্রমিকদের অনুপাত (উদাহরণমূলক)।'
                  : 'Proportion of participating workers holding verified wage and overtime records in their Financial Passport (illustrative).'}
              </p>
            </div>

            <div className="rounded-xl border border-border-light bg-neutral-bg p-5">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-medium text-deep-navy">
                  {isBn
                    ? 'প্রথমবার আর্থিক সেবা গ্রহণকারী শ্রমিক (উদাহরণমূলক)'
                    : 'Workers accessing financial services for the first time'}
                </p>
                <span className="text-2xl font-bold text-deep-navy">64%</span>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-border-light">
                <div className="h-full rounded-full bg-deep-navy" style={{ width: '64%' }} />
              </div>
              <p className="mt-2.5 text-xs text-secondary-text">
                {isBn
                  ? 'সম্মতি-ভিত্তিক প্রোফাইল ব্যবহার করে প্রথমবারের মতো আনুষ্ঠানিক ব্যাংকিং বা ক্ষুদ্রঋণ সেবার সুযোগ পাচ্ছেন (~১,২৩০+ শ্রমিক, উদাহরণমূলক)।'
                  : 'Illustrative share of consented workers (~1,230+) able to demonstrate documented earnings to formal financial institutions for the first time.'}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
