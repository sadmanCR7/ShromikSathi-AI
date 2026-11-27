'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  FileCheck2,
  FileQuestion,
  FileSearch,
  FileSpreadsheet,
  Fingerprint,
  Globe,
  HandCoins,
  Landmark,
  Layers,
  Lock,
  Scale,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Upload,
  UserCheck,
  Wallet,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { useLanguage } from '@/components/layout/LanguageProvider';
import {
  APP_NAME,
  APP_NAME_BN,
  SDG_TARGETS,
  TAGLINE,
  TAGLINE_BN,
} from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';

export default function LandingPage() {
  const { language, t } = useLanguage();
  const isBn = language === 'bn';

  const problems = [
    {
      icon: FileQuestion,
      accent: 'text-error-red bg-red-50 border-red-100',
      title: 'Wage Transparency',
      titleBn: 'মজুরির স্বচ্ছতার অভাব',
      description:
        'Complex payslips, unfamiliar deductions, and unitemized allowances make it difficult for workers to confirm they received their full legal pay.',
      descriptionBn:
        'জটিল বেতন স্লিপ, অপরিচিত কর্তন এবং অস্পষ্ট ভাতার কারণে শ্রমিকদের জন্য পূর্ণ আইনি বেতন নিশ্চিত করা কঠিন হয়ে পড়ে।',
    },
    {
      icon: Clock,
      accent: 'text-warning-amber bg-amber-50 border-amber-100',
      title: 'Overtime Confusion',
      titleBn: 'ওভারটাইম হিসাবের অস্পষ্টতা',
      description:
        'Workers often lack clear, day-by-day visibility into how overtime hours, shift breaks, and double-rate formulas translate into monthly payouts.',
      descriptionBn:
        'দৈনিক ওভারটাইম ঘণ্টা, বিরতি এবং দ্বিগুণ হারের সূত্র কীভাবে মাসিক পেমেন্টে রূপান্তরিত হয় সে সম্পর্কে শ্রমিকদের স্পষ্ট ধারণা থাকে না।',
    },
    {
      icon: Layers,
      accent: 'text-primary-teal bg-soft-mint border-teal-100',
      title: 'No Portable Records',
      titleBn: 'পোর্টেবল রেকর্ডের অভাব',
      description:
        'When changing factories or dealing with paper slips, months of employment history and earnings proof are lost or fragmented.',
      descriptionBn:
        'কারখানা পরিবর্তন বা কাগজের স্লিপ হারিয়ে গেলে মাসের পর মাস কর্মসংস্থানের ইতিহাস এবং আয়ের প্রমাণ নষ্ট বা বিচ্ছিন্ন হয়ে যায়।',
    },
    {
      icon: Landmark,
      accent: 'text-deep-navy bg-slate-100 border-slate-200',
      title: 'Limited Financial Access',
      titleBn: 'সীমিত আর্থিক সেবা প্রবেশাধিকার',
      description:
        'Without verifiable income records, millions of RMG workers remain excluded from formal bank accounts, fair credit, and protective micro-insurance.',
      descriptionBn:
        'যাচাইযোগ্য আয়ের নথি না থাকায় লক্ষ লক্ষ পোশাক শ্রমিক আনুষ্ঠানিক ব্যাংক হিসাব, ন্যায্য ঋণ এবং সুরক্ষামূলক বীমা থেকে বঞ্চিত হন।',
    },
  ];

  const solutions = [
    {
      icon: ScanSearch,
      href: '/wage-check',
      title: 'AI Wage Analyzer',
      titleBn: 'AI মজুরি বিশ্লেষক',
      badge: 'Instant Verification',
      badgeBn: 'তাৎক্ষণিক যাচাই',
      description:
        'Break down salary components—basic pay, house rent, medical, transport, and overtime—to spot discrepancies automatically in seconds.',
      descriptionBn:
        'মূল বেতন, বাড়ি ভাড়া, চিকিৎসা, যাতায়াত এবং ওভারটাইম আলাদাভাবে বিশ্লেষণ করে কয়েক সেকেন্ডে বেতনের অমিল শনাক্ত করুন।',
    },
    {
      icon: Clock,
      href: '/overtime',
      title: 'Fair Overtime Tracker',
      titleBn: 'ন্যায্য ওভারটাইম ট্র্যাকার',
      badge: 'Daily Logs',
      badgeBn: 'দৈনিক হিসাব',
      description:
        'Log shift entry, exit, and break minutes to calculate exact statutory overtime hours and compare them against actual disbursements.',
      descriptionBn:
        'শিফটের শুরু, শেষ এবং বিরতির সময় রেকর্ড করে সঠিক আইনি ওভারটাইম ঘণ্টা হিসাব করুন এবং প্রাপ্ত টাকার সাথে মিলিয়ে দেখুন।',
    },
    {
      icon: CreditCard,
      href: '/financial-passport',
      title: 'Worker Financial Passport',
      titleBn: 'শ্রমিক আর্থিক পাসপোর্ট',
      badge: 'Portable Identity',
      badgeBn: 'পোর্টেবল পরিচয়',
      description:
        'Transform verified payslips, overtime logs, and mobile financial receipts into a portable, worker-owned financial credential.',
      descriptionBn:
        'যাচাইকৃত বেতন স্লিপ, ওভারটাইম লগ এবং মোবাইল আর্থিক রসিদকে শ্রমিকের নিজস্ব মালিকানাধীন পোর্টেবল আর্থিক পরিচয়ে রূপান্তর করুন।',
    },
    {
      icon: Scale,
      href: '/rights-assistant',
      title: 'Rights Assistant',
      titleBn: 'অধিকার সহায়ক',
      badge: 'Bilingual Guidance',
      badgeBn: 'দ্বিভাষিক সহায়তা',
      description:
        'Ask questions in Bangla or English about Bangladesh Labour Act wage rules, overtime formulas, maternity benefits, and leave entitlements.',
      descriptionBn:
        'বাংলাদেশ শ্রম আইনের মজুরি নিয়ম, ওভারটাইম সূত্র, মাতৃত্বকালীন সুবিধা এবং ছুটির অধিকার সম্পর্কে বাংলা বা ইংরেজিতে প্রশ্ন করুন।',
    },
    {
      icon: ShieldAlert,
      href: '/complaints',
      title: 'Confidential Complaints',
      titleBn: 'গোপনীয় অভিযোগ ব্যবস্থা',
      badge: 'Anonymous Option',
      badgeBn: 'পরিচয় গোপন সুবিধা',
      description:
        'Document wage delays, unfair deductions, or workplace concerns securely with timestamped case references and optional anonymity.',
      descriptionBn:
        'বেতন বিলম্ব, অন্যায় কর্তন বা কর্মক্ষেত্রের সমস্যাগুলো সময়-নির্ধারিত কেস রেফারেন্সসহ নিরাপদে ও প্রয়োজনে পরিচয় গোপন রেখে জমা দিন।',
    },
    {
      icon: Building2,
      href: '/partner-dashboard',
      title: 'Partner Dashboard',
      titleBn: 'পার্টনার ড্যাশবোর্ড',
      badge: 'Consent-First',
      badgeBn: 'সম্মতি-ভিত্তিক',
      description:
        'Enable banks, MFIs, and compliance partners to review consented income consistency and readiness metrics without raw data exposure.',
      descriptionBn:
        'ব্যাংক, ক্ষুদ্রঋণ সংস্থা এবং কমপ্লায়েন্স অংশীদারদের শ্রমিকের সম্মতি সাপেক্ষে আয়ের ধারাবাহিকতা ও প্রস্তুতিকরণ মেট্রিক্স দেখার সুযোগ দিন।',
    },
  ];

  const steps = [
    {
      step: '01',
      icon: Upload,
      title: 'Upload',
      titleBn: 'আপলোড করুন',
      subtitle: 'Payslip or MFS SMS',
      subtitleBn: 'বেতন স্লিপ বা MFS তথ্য',
      description:
        'Capture your monthly wage slip, salary breakdown, or mobile financial service payout record.',
      descriptionBn:
        'আপনার মাসিক বেতন স্লিপ, বেতনের বিবরণ বা মোবাইল ব্যাংকিং পেমেন্ট তথ্য যোগ করুন।',
    },
    {
      step: '02',
      icon: FileSearch,
      title: 'Analyze',
      titleBn: 'বিশ্লেষণ করুন',
      subtitle: 'AI Wage Check',
      subtitleBn: 'AI মজুরি যাচাই',
      description:
        'Our engine verifies basic pay, allowances, and deductions against expected statutory calculations.',
      descriptionBn:
        'আমাদের সিস্টেম মূল বেতন, ভাতা এবং কর্তনগুলো প্রত্যাশিত আইনি হিসাবের সাথে যাচাই করে।',
    },
    {
      step: '03',
      icon: Clock,
      title: 'Track',
      titleBn: 'ট্র্যাক করুন',
      subtitle: 'Overtime & Payouts',
      subtitleBn: 'ওভারটাইম ও পেমেন্ট',
      description:
        'Record daily work hours and flag underpayments early with clear, itemized evidence.',
      descriptionBn:
        'দৈনিক কাজের ঘণ্টা সংরক্ষণ করুন এবং সুস্পষ্ট প্রমাণসহ কম পেমেন্ট দ্রুত চিহ্নিত করুন।',
    },
    {
      step: '04',
      icon: FileCheck2,
      title: 'Build Passport',
      titleBn: 'পাসপোর্ট তৈরি করুন',
      subtitle: 'Verified History',
      subtitleBn: 'যাচাইকৃত ইতিহাস',
      description:
        'Each verified month strengthens your portable Worker Financial Passport and readiness score.',
      descriptionBn:
        'প্রতিটি যাচাইকৃত মাস আপনার পোর্টেবল শ্রমিক আর্থিক পাসপোর্ট এবং প্রস্তুতিকরণ স্কোরকে শক্তিশালী করে।',
    },
    {
      step: '05',
      icon: Wallet,
      title: 'Access Services',
      titleBn: 'সেবা গ্রহণ করুন',
      subtitle: 'Consent-Based Finance',
      subtitleBn: 'সম্মতি-ভিত্তিক অর্থায়ন',
      description:
        'Share verified income proof selectively with partner banks and MFIs to unlock formal financial services.',
      descriptionBn:
        'আনুষ্ঠানিক আর্থিক সেবা পেতে অংশীদার ব্যাংক ও প্রতিষ্ঠানের সাথে বেছে বেছে যাচাইকৃত আয়ের প্রমাণ শেয়ার করুন।',
    },
  ];

  const passportContents = [
    {
      icon: UserCheck,
      title: 'Verified Employment & Tenure',
      titleBn: 'যাচাইকৃত চাকরি ও মেয়াদ',
      detail: 'Factory role, joining date, and continuity across shifts or workplaces.',
      detailBn: 'কারখানার পদবি, যোগদানের তারিখ এবং কর্মস্থলের ধারাবাহিকতার প্রমাণ।',
    },
    {
      icon: FileSpreadsheet,
      title: 'Multi-Month Salary Ledger',
      titleBn: 'বহু-মাসের বেতন খতিয়ান',
      detail: 'Structured history of basic salary, allowances, bonuses, and net pay.',
      detailBn: 'মূল বেতন, ভাতা, বোনাস এবং নিট বেতনের সুশৃঙ্খল মাসিক ইতিহাস।',
    },
    {
      icon: Clock,
      title: 'Overtime & Attendance Proof',
      titleBn: 'ওভারটাইম ও উপস্থিতির প্রমাণ',
      detail: 'Verified extra hours and payout accuracy across production cycles.',
      detailBn: 'উৎপাদন মৌসুম জুড়ে যাচাইকৃত অতিরিক্ত ঘণ্টা এবং পেমেন্টের নির্ভুলতা।',
    },
    {
      icon: Smartphone,
      title: 'Digital MFS Payout Trail',
      titleBn: 'ডিজিটাল MFS পেমেন্ট রেকর্ড',
      detail: 'Corroborated mobile money deposits from bKash, Nagad, or bank accounts.',
      detailBn: 'বিকাশ, নগদ বা ব্যাংক অ্যাকাউন্টে প্রাপ্ত ডিজিটাল বেতনের সমন্বিত প্রমাণ।',
    },
  ];

  const passportControls = [
    {
      title: '100% Worker-Owned Consent',
      titleBn: '১০০% শ্রমিক-নিয়ন্ত্রিত সম্মতি',
      detail: 'No bank or institution can view your profile unless you explicitly approve sharing.',
      detailBn: 'আপনার স্পষ্ট অনুমোদন ছাড়া কোনো ব্যাংক বা প্রতিষ্ঠান আপনার তথ্য দেখতে পারবে না।',
    },
    {
      title: 'Revocable & Time-Bound Access',
      titleBn: 'বাতিলযোগ্য ও সময়সীমাবদ্ধ অ্যাক্সেস',
      detail: 'Grant temporary verification access for a loan or account application and revoke anytime.',
      detailBn: 'ঋণ বা অ্যাকাউন্ট আবেদনের জন্য নির্দিষ্ট সময়ের অ্যাক্সেস দিন এবং যেকোনো সময় বাতিল করুন।',
    },
    {
      title: 'Portable Across Employers',
      titleBn: 'কারখানা পরিবর্তনেও অটুট',
      detail: 'Your financial credibility stays with you even if you switch factories or regions.',
      detailBn: 'কারখানা বা এলাকা পরিবর্তন করলেও আপনার আর্থিক বিশ্বাসযোগ্যতা আপনার সাথেই থাকে।',
    },
  ];

  const revenueStreams = [
    {
      icon: Building2,
      number: '01',
      title: 'Institutional SaaS Subscription',
      titleBn: 'প্রাতিষ্ঠানিক SaaS সাবস্ক্রিপশন',
      audience: 'Factories, Buyers & Compliance Bodies',
      audienceBn: 'কারখানা, ক্রেতা ও কমপ্লায়েন্স সংস্থা',
      description:
        'Recurring B2B platform subscriptions for verified digital wage transparency, grievance analytics, and ESG compliance reporting.',
      descriptionBn:
        'ডিজিটাল মজুরির স্বচ্ছতা, অভিযোগ বিশ্লেষণ এবং ESG কমপ্লায়েন্স রিপোর্টিংয়ের জন্য প্রাতিষ্ঠানিক সাবস্ক্রিপশন।',
    },
    {
      icon: BarChart3,
      number: '02',
      title: 'Payroll Reconciliation Analytics',
      titleBn: 'পেরোল রিকনসিলিয়েশন অ্যানালিটিক্স',
      audience: 'RMG Exporters & Global Brands',
      audienceBn: 'পোশাক রপ্তানিকারক ও গ্লোবাল ব্র্যান্ড',
      description:
        'Automated audit tools that reduce payroll disputes, detect overtime calculation gaps early, and strengthen buyer trust.',
      descriptionBn:
        'স্বয়ংক্রিয় অডিট টুল যা বেতন সংক্রান্ত বিরোধ কমায়, ওভারটাইম হিসাবের ভুল দ্রুত ধরে এবং ক্রেতাদের আস্থা বাড়ায়।',
    },
    {
      icon: HandCoins,
      number: '03',
      title: 'Consented Financial Institution Integrations',
      titleBn: 'সম্মতি-ভিত্তিক আর্থিক প্রতিষ্ঠান সংযোগ',
      audience: 'Banks, MFIs & Insurtechs',
      audienceBn: 'ব্যাংক, ক্ষুদ্রঋণ সংস্থা ও বীমা প্রতিষ্ঠান',
      description:
        'API access fees when financial partners onboard verified workers—strictly gated by explicit worker consent.',
      descriptionBn:
        'শ্রমিকের স্পষ্ট সম্মতি সাপেক্ষে যাচাইকৃত শ্রমিকদের ব্যাংকিং ও ঋণ সেবায় যুক্ত করার জন্য API সংযোগ ফি।',
    },
    {
      icon: BookOpen,
      number: '04',
      title: 'Sponsored Financial Literacy Programs',
      titleBn: 'পৃষ্ঠপোষকতায় আর্থিক সাক্ষরতা কর্মসূচি',
      audience: 'NGOs, Development Partners & Brands',
      audienceBn: 'এনজিও, উন্নয়ন সহযোগী ও ব্র্যান্ড',
      description:
        'Co-funded multilingual training modules on savings, digital payments, and labour rights delivered inside the worker app.',
      descriptionBn:
        'সঞ্চয়, ডিজিটাল পেমেন্ট এবং শ্রম অধিকার বিষয়ক বহুভাষিক প্রশিক্ষণ মডিউল, যা অংশীদারদের সহায়তায় পরিচালিত হয়।',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-primary-text">
      {/* Top Navigation Bar (Landing page uses Navbar directly, not DashboardLayout) */}
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-b from-soft-mint via-soft-mint/45 to-white border-b border-border-light/70">
          {/* Subtle decorative radial highlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary-teal/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl"
          />

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Hero Left Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary-teal/20 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-primary-teal shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {t(
                      'Fintech & Financial Inclusion for Bangladesh RMG Workers',
                      'বাংলাদেশের পোশাক শ্রমিকদের জন্য ফিনটেক ও আর্থিক অন্তর্ভুক্তি প্ল্যাটফর্ম'
                    )}
                  </span>
                </div>

                <div className="space-y-3">
                  <h1 className="text-4xl font-extrabold tracking-tight text-deep-navy sm:text-5xl lg:text-6xl">
                    {isBn ? APP_NAME_BN : APP_NAME}
                  </h1>
                  <p className="text-lg font-semibold text-primary-teal sm:text-xl">
                    {isBn ? TAGLINE_BN : TAGLINE}
                  </p>
                </div>

                <p className="max-w-2xl text-base leading-relaxed text-secondary-text sm:text-lg">
                  {t(
                    'Empowering over 4 million garment workers in Bangladesh with AI-powered wage verification, transparent overtime tracking, labour rights guidance, and a worker-controlled Financial Passport that unlocks formal banking and fair credit.',
                    'বাংলাদেশের ৪০ লক্ষাধিক পোশাক শ্রমিককে AI-ভিত্তিক মজুরি যাচাই, স্বচ্ছ ওভারটাইম হিসাব, শ্রম অধিকার নির্দেশিকা এবং শ্রমিক-নিয়ন্ত্রিত আর্থিক পাসপোর্টের মাধ্যমে আনুষ্ঠানিক ব্যাংকিং ও ন্যায্য ঋণ সুবিধার সাথে যুক্ত করছি।'
                  )}
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-teal px-6 py-3.5 text-base font-semibold text-white shadow-md shadow-primary-teal/20 transition-all hover:bg-deep-navy hover:shadow-lg"
                  >
                    <span>
                      {t('Explore Worker Dashboard', 'শ্রমিক ড্যাশবোর্ড দেখুন')}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="#how-it-works"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-light bg-white px-6 py-3.5 text-base font-semibold text-deep-navy shadow-sm transition-all hover:border-primary-teal/40 hover:bg-soft-mint/60"
                  >
                    <span>{t('How It Works', 'কীভাবে কাজ করে')}</span>
                    <ChevronRight className="h-4 w-4 text-primary-teal" />
                  </a>
                </div>

                {/* Trust Highlights */}
                <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-3 border-t border-border-light/80 max-w-xl">
                  <div>
                    <p className="text-xl font-bold text-deep-navy">4M+</p>
                    <p className="text-xs text-secondary-text">
                      {t('RMG Workforce Served', 'পোশাক খাতের শ্রমিক')}
                    </p>
                  </div>
                  <div>
                    <p className="text-xl font-bold text-primary-teal">100%</p>
                    <p className="text-xs text-secondary-text">
                      {t('Worker-Controlled Consent', 'শ্রমিক-নিয়ন্ত্রিত সম্মতি')}
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-xl font-bold text-deep-navy">EN / বাংলা</p>
                    <p className="text-xs text-secondary-text">
                      {t('Bilingual Experience', 'দ্বিভাষিক অভিজ্ঞতা')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hero Right: Fintech Preview Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-border-light bg-white p-6 shadow-xl shadow-deep-navy/5">
                  <div className="flex items-center justify-between border-b border-border-light pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-deep-navy text-white">
                        <CreditCard className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary-teal">
                          {t('Worker Financial Passport', 'শ্রমিক আর্থিক পাসপোর্ট')}
                        </p>
                        <p className="text-sm font-bold text-deep-navy">
                          {t('Fatema Akter • Sewing Line 7', 'ফাতেমা আক্তার • সেলাই লাইন ৭')}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-success-green">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      {t('Verified', 'যাচাইকৃত')}
                    </span>
                  </div>

                  {/* Sample Verified Metrics */}
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-neutral-bg p-3.5 border border-border-light/70">
                      <p className="text-xs text-secondary-text">
                        {t('Verified Net Pay (Oct)', 'যাচাইকৃত নিট বেতন (অক্টোবর)')}
                      </p>
                      <p className="mt-1 text-xl font-bold text-deep-navy">
                        {formatCurrency(23500)}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-success-green">
                        <CheckCircle2 className="h-3 w-3" />
                        {t('100% Matched MFS', 'MFS-এর সাথে সম্পূর্ণ মিলেছে')}
                      </p>
                    </div>
                    <div className="rounded-xl bg-neutral-bg p-3.5 border border-border-light/70">
                      <p className="text-xs text-secondary-text">
                        {t('Passport Completeness', 'পাসপোর্ট সম্পূর্ণতা')}
                      </p>
                      <p className="mt-1 text-xl font-bold text-primary-teal">72%</p>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border-light">
                        <div className="h-full w-[72%] rounded-full bg-primary-teal" />
                      </div>
                    </div>
                  </div>

                  {/* Mini Discrepancy Alert Preview */}
                  <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5">
                    <div className="flex items-start gap-2.5">
                      <ScanSearch className="mt-0.5 h-4 w-4 shrink-0 text-warning-amber" />
                      <div>
                        <p className="text-xs font-semibold text-deep-navy">
                          {t(
                            'AI Wage Check Detected Earlier Gap',
                            'AI মজুরি যাচাইয়ে পূর্বের অমিল শনাক্ত'
                          )}
                        </p>
                        <p className="mt-0.5 text-xs text-secondary-text">
                          {t(
                            `September overtime was ${formatCurrency(500)} short — flagged with itemized breakdown.`,
                            `সেপ্টেম্বরের ওভারটাইম ${formatCurrency(500)} কম ছিল — বিস্তারিত হিসাবসহ চিহ্নিত করা হয়েছে।`
                          )}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Consent Bar */}
                  <div className="mt-4 flex items-center justify-between rounded-xl bg-soft-mint px-3.5 py-2.5">
                    <div className="flex items-center gap-2 text-xs font-medium text-deep-navy">
                      <Lock className="h-3.5 w-3.5 text-primary-teal" />
                      <span>
                        {t(
                          'Shared only with your explicit consent',
                          'শুধুমাত্র আপনার স্পষ্ট সম্মতিতে শেয়ার করা হয়'
                        )}
                      </span>
                    </div>
                    <Link
                      href="/financial-passport"
                      className="text-xs font-semibold text-primary-teal hover:underline"
                    >
                      {t('Preview →', 'দেখুন →')}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROBLEM SECTION */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-mint px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-teal">
                {t('The Challenge', 'মূল চ্যালেঞ্জ')}
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-deep-navy sm:text-4xl">
                {t(
                  'Why Millions of Garment Workers Remain Financially Invisible',
                  'কেন লক্ষ লক্ষ পোশাক শ্রমিক এখনো আর্থিক ব্যবস্থার বাইরে রয়েছেন'
                )}
              </h2>
              <p className="mt-3 text-base text-secondary-text">
                {t(
                  'Despite powering Bangladesh’s largest export sector, factory workers face daily barriers in verifying wages and proving their real earning history.',
                  'বাংলাদেশের বৃহত্তম রপ্তানি খাতের চালিকাশক্তি হওয়া সত্ত্বেও কারখানার শ্রমিকরা মজুরি যাচাই এবং আয়ের প্রমাণ উপস্থাপনে প্রতিদিন বাধার সম্মুখীন হন।'
                )}
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {problems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-xl border border-border-light bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${item.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-deep-navy">
                      {isBn ? item.titleBn : item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                      {isBn ? item.descriptionBn : item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. SOLUTION / FEATURES SECTION */}
        <section className="py-16 sm:py-20 bg-neutral-bg border-y border-border-light">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-teal border border-border-light">
                  {t('Our Solution', 'আমাদের সমাধান')}
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-deep-navy sm:text-4xl">
                  {t(
                    'Six Integrated Modules Built for Worker Empowerment',
                    'শ্রমিক ক্ষমতায়নের জন্য নির্মিত ছয়টি সমন্বিত মডিউল'
                  )}
                </h2>
                <p className="mt-3 text-base text-secondary-text">
                  {t(
                    'From checking a single monthly payslip to building verified financial credibility across banks and institutions.',
                    'মাসিক বেতন স্লিপ যাচাই থেকে শুরু করে ব্যাংক ও প্রতিষ্ঠানের কাছে যাচাইকৃত আর্থিক বিশ্বাসযোগ্যতা তৈরি পর্যন্ত প্রতিটি ধাপে সহায়তা।'
                  )}
                </p>
              </div>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-teal hover:text-deep-navy"
              >
                <span>{t('Open Full Platform', 'সম্পূর্ণ প্ল্যাটফর্ম দেখুন')}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {solutions.map((mod) => {
                const Icon = mod.icon;
                return (
                  <Link
                    key={mod.title}
                    href={mod.href}
                    className="group flex flex-col justify-between rounded-xl border border-border-light bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary-teal/40 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-mint text-primary-teal transition-colors group-hover:bg-primary-teal group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full bg-neutral-bg px-2.5 py-1 text-[11px] font-semibold text-secondary-text border border-border-light">
                          {isBn ? mod.badgeBn : mod.badge}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-deep-navy group-hover:text-primary-teal transition-colors">
                        {isBn ? mod.titleBn : mod.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                        {isBn ? mod.descriptionBn : mod.description}
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-primary-teal">
                      <span>{t('Try Module', 'মডিউল দেখুন')}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. HOW IT WORKS SECTION */}
        <section id="how-it-works" className="py-16 sm:py-20 bg-white scroll-mt-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-mint px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-teal">
                {t('How It Works', 'কার্যপ্রণালী')}
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-deep-navy sm:text-4xl">
                {t(
                  'From Daily Wage Slip to Verified Financial Access',
                  'দৈনিক বেতন স্লিপ থেকে যাচাইকৃত আর্থিক সেবায় পৌঁছানোর ধাপ'
                )}
              </h2>
              <p className="mt-3 text-base text-secondary-text">
                {t(
                  'A simple five-step journey designed for ease of use on any smartphone, in English or Bangla.',
                  'বাংলা বা ইংরেজিতে যেকোনো স্মার্টফোনে সহজে ব্যবহারের জন্য তৈরি পাঁচটি ধাপ।'
                )}
              </p>
            </div>

            <div className="relative mt-12">
              {/* Connecting line on large screens */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-soft-mint via-primary-teal/40 to-soft-mint"
              />

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
                {steps.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="relative flex flex-col rounded-xl border border-border-light bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-deep-navy text-white shadow-sm">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-lg font-bold text-primary-teal/80">
                          {item.step}
                        </span>
                      </div>

                      <h3 className="mt-4 text-base font-bold text-deep-navy">
                        {isBn ? item.titleBn : item.title}
                      </h3>
                      <p className="text-xs font-semibold text-primary-teal">
                        {isBn ? item.subtitleBn : item.subtitle}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-secondary-text">
                        {isBn ? item.descriptionBn : item.description}
                      </p>

                      {idx < steps.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="hidden lg:flex absolute -right-4 top-9 z-20 h-6 w-6 items-center justify-center rounded-full border border-border-light bg-white text-primary-teal shadow-xs"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. FINANCIAL PASSPORT EXPLANATION */}
        <section className="py-16 sm:py-20 bg-soft-mint/55 border-y border-border-light">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Narrative + Contents */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-teal border border-primary-teal/20">
                    <Fingerprint className="h-3.5 w-3.5" />
                    {t('Worker Financial Passport', 'শ্রমিক আর্থিক পাসপোর্ট')}
                  </span>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-deep-navy sm:text-4xl">
                    {t(
                      'Your Verified Work History, Owned and Controlled by You',
                      'আপনার যাচাইকৃত কর্ম-ইতিহাস, সম্পূর্ণ আপনার মালিকানা ও নিয়ন্ত্রণে'
                    )}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-secondary-text">
                    {t(
                      'A Worker Financial Passport turns fragmented factory payslips and mobile money messages into a standardized, tamper-evident record of steady income—helping workers qualify for fair financial products without collateral.',
                      'শ্রমিক আর্থিক পাসপোর্ট কারখানার বিচ্ছিন্ন বেতন স্লিপ ও মোবাইল মানি বার্তাকে নিয়মিত আয়ের একটি সুসংগঠিত ও নির্ভরযোগ্য রেকর্ডে রূপান্তর করে—যা জামানত ছাড়াই ন্যায্য আর্থিক সেবা পেতে সাহায্য করে।'
                    )}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {passportContents.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-xl border border-border-light bg-white p-4 shadow-xs"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-soft-mint text-primary-teal">
                            <Icon className="h-4 w-4" />
                          </div>
                          <h3 className="text-sm font-bold text-deep-navy">
                            {isBn ? item.titleBn : item.title}
                          </h3>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-secondary-text">
                          {isBn ? item.detailBn : item.detail}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Worker Control & Benefits Panel */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-deep-navy p-6 sm:p-8 text-white shadow-xl">
                  <div className="flex items-center gap-2.5 text-teal-300">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {t('Privacy & Worker Control First', 'গোপনীয়তা ও শ্রমিক নিয়ন্ত্রণ অগ্রাধিকার')}
                    </span>
                  </div>
                  <h3 className="mt-3 text-2xl font-bold">
                    {t(
                      'How It Helps & Protects Workers',
                      'এটি কীভাবে শ্রমিকদের সাহায্য ও সুরক্ষা দেয়'
                    )}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    {t(
                      'Built on consent-by-design architecture so workers never lose control of their personal income data.',
                      'সম্মতি-ভিত্তিক নকশায় তৈরি, যাতে শ্রমিকরা কখনোই তাদের ব্যক্তিগত আয়ের তথ্যের নিয়ন্ত্রণ না হারান।'
                    )}
                  </p>

                  <div className="mt-6 space-y-4">
                    {passportControls.map((ctrl) => (
                      <div
                        key={ctrl.title}
                        className="rounded-xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                          <div>
                            <h4 className="text-sm font-semibold text-white">
                              {isBn ? ctrl.titleBn : ctrl.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-slate-300">
                              {isBn ? ctrl.detailBn : ctrl.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-teal-200">
                      {t(
                        'Unlocks savings, emergency credit & insurance',
                        'সঞ্চয়, জরুরি ঋণ ও বীমা সুবিধা উন্মুক্ত করে'
                      )}
                    </span>
                    <Link
                      href="/financial-passport"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary-teal px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-600"
                    >
                      <span>{t('View Sample Passport', 'নমুনা পাসপোর্ট দেখুন')}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. SDG IMPACT SECTION */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-mint px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-teal">
                  <Globe className="h-3.5 w-3.5" />
                  {t('Global Development Alignment', 'টেকসই উন্নয়ন লক্ষ্যমাত্রা')}
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-deep-navy sm:text-4xl">
                  {t(
                    'Measurable Impact Aligned with UN SDG 8',
                    'জাতিসংঘ SDG ৮-এর সাথে সামঞ্জস্যপূর্ণ প্রভাব'
                  )}
                </h2>
                <p className="mt-3 text-base text-secondary-text">
                  {t(
                    'ShromikSathi AI directly advances decent work, fair compensation, and inclusive financial access across Bangladesh’s garment supply chain.',
                    'শ্রমিকসাথী AI বাংলাদেশের পোশাক খাতে শোভন কাজ, ন্যায্য মজুরি এবং অন্তর্ভুক্তিমূলক আর্থিক সেবা নিশ্চিত করতে সরাসরি অবদান রাখে।'
                  )}
                </p>
              </div>

              {/* Styled SDG 8 Badge */}
              <div className="inline-flex items-center gap-4 self-start rounded-2xl border border-rose-200 bg-rose-50/70 px-5 py-4 shadow-sm">
                <div className="flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-[#A21942] text-white shadow-sm">
                  <span className="text-[10px] font-bold uppercase tracking-wider">SDG</span>
                  <span className="text-2xl font-extrabold leading-none">8</span>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#A21942]">
                    {t('UN Sustainable Development Goal 8', 'জাতিসংঘ টেকসই উন্নয়ন লক্ষ্য ৮')}
                  </p>
                  <p className="text-sm font-bold text-deep-navy">
                    {t(
                      'Decent Work & Economic Growth',
                      'শোভন কাজ ও অর্থনৈতিক প্রবৃদ্ধি'
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Primary vs Supporting SDG Targets */}
            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              {/* Primary Target: SDG 8.8 */}
              <div className="lg:col-span-7 rounded-2xl border-2 border-primary-teal bg-gradient-to-br from-deep-navy to-[#1b3a4f] p-7 sm:p-8 text-white shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-teal px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {t('Primary Target', 'প্রধান লক্ষ্যমাত্রা')}
                  </span>
                  <span className="rounded-lg bg-white/10 px-3 py-1 font-mono text-sm font-bold text-teal-200">
                    SDG {SDG_TARGETS.primary.number}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-white">
                  {isBn ? SDG_TARGETS.primary.titleBn : SDG_TARGETS.primary.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-200">
                  {isBn
                    ? SDG_TARGETS.primary.descriptionBn
                    : SDG_TARGETS.primary.description}
                </p>

                <div className="mt-6 rounded-xl border border-teal-400/25 bg-white/10 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-200">
                    {t('Key Tracking Indicator', 'মূল সূচক')}
                  </p>
                  <p className="mt-1 text-sm text-white">
                    {isBn
                      ? SDG_TARGETS.primary.indicatorBn
                      : SDG_TARGETS.primary.indicator}
                  </p>
                </div>
              </div>

              {/* Supporting Targets: SDG 8.10 and 8.5 */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                {SDG_TARGETS.supporting.map((target) => (
                  <div
                    key={target.number}
                    className="flex-1 rounded-xl border border-border-light bg-neutral-bg p-6 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center rounded-full bg-soft-mint px-2.5 py-1 text-xs font-semibold text-primary-teal">
                        {t('Supporting Target', 'সহায়ক লক্ষ্যমাত্রা')}
                      </span>
                      <span className="font-mono text-sm font-bold text-deep-navy">
                        SDG {target.number}
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-deep-navy">
                      {isBn ? target.titleBn : target.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                      {isBn ? target.descriptionBn : target.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. BUSINESS MODEL SECTION */}
        <section className="py-16 sm:py-20 bg-neutral-bg border-t border-border-light">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-teal border border-border-light">
                {t('Sustainable Business Model', 'টেকসই ব্যবসায়িক মডেল')}
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-deep-navy sm:text-4xl">
                {t(
                  'B2B2C Architecture: Institutional Value, Zero Cost Barrier for Workers',
                  'B2B2C মডেল: প্রাতিষ্ঠানিক মূল্য, শ্রমিকদের জন্য বিনামূল্যে মূল সেবা'
                )}
              </h2>
              <p className="mt-3 text-base text-secondary-text">
                {t(
                  'ShromikSathi AI serves garment workers directly at no cost for core wage checking and passport tools, while monetizing compliance, payroll analytics, and consented financial onboarding for institutional partners.',
                  'শ্রমিকসাথী AI মূল মজুরি যাচাই ও আর্থিক পাসপোর্ট সেবা শ্রমিকদের জন্য বিনামূল্যে প্রদান করে এবং কারখানা, ক্রেতা ও আর্থিক প্রতিষ্ঠানের জন্য কমপ্লায়েন্স ও অ্যানালিটিক্স সেবার মাধ্যমে আয় করে।'
                )}
              </p>
            </div>

            {/* Worker Principle Callout */}
            <div className="mt-8 rounded-xl border border-primary-teal/25 bg-soft-mint p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-teal text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-deep-navy">
                    {t(
                      'Worker-First Principle: Basic Features Always Free for Workers',
                      'শ্রমিক-প্রথম নীতি: মূল সুবিধাসমূহ শ্রমিকদের জন্য সর্বদা বিনামূল্যে'
                    )}
                  </h3>
                  <p className="mt-1 text-sm text-secondary-text">
                    {t(
                      'Wage slip verification, overtime logging, rights guidance, confidential complaint filing, and personal Financial Passport creation never charge workers a fee.',
                      'বেতন স্লিপ যাচাই, ওভারটাইম হিসাব, অধিকার সহায়তা, গোপনীয় অভিযোগ এবং ব্যক্তিগত আর্থিক পাসপোর্ট তৈরিতে শ্রমিকদের কোনো ফি দিতে হয় না।'
                    )}
                  </p>
                </div>
              </div>
              <span className="shrink-0 self-start sm:self-center rounded-full bg-white px-4 py-1.5 text-xs font-bold text-primary-teal border border-primary-teal/20 shadow-xs">
                {t('৳0 for Core Worker Tools', 'মূল শ্রমিক টুলে ৳০ খরচ')}
              </span>
            </div>

            {/* 4 Revenue Source Cards */}
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {revenueStreams.map((rev) => {
                const Icon = rev.icon;
                return (
                  <div
                    key={rev.number}
                    className="rounded-xl border border-border-light bg-white p-6 shadow-sm transition-all hover:shadow-md flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-mint text-primary-teal">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="font-mono text-xs font-bold text-secondary-text">
                          {rev.number}
                        </span>
                      </div>
                      <h3 className="mt-5 text-base font-bold text-deep-navy">
                        {isBn ? rev.titleBn : rev.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-primary-teal">
                        {isBn ? rev.audienceBn : rev.audience}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-secondary-text">
                        {isBn ? rev.descriptionBn : rev.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="bg-deep-navy text-slate-300 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand & Tagline */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-teal text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="text-lg font-bold text-white">
                  {isBn ? APP_NAME_BN : APP_NAME}
                </span>
              </div>
              <p className="text-sm font-medium text-teal-300">
                {isBn ? TAGLINE_BN : TAGLINE}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white">
                  {t(
                    'Category: Fintech and Financial Inclusion',
                    'বিভাগ: ফিনটেক এবং আর্থিক অন্তর্ভুক্তি'
                  )}
                </span>
                <span className="inline-flex items-center rounded-full bg-primary-teal/30 border border-teal-400/30 px-3 py-1 text-xs font-semibold text-teal-200">
                  {t('Competition: Aethermind 2026', 'প্রতিযোগিতা: Aethermind 2026')}
                </span>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                {t('Quick Links', 'দ্রুত লিংক')}
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/dashboard" className="hover:text-teal-300 transition-colors">
                    {t('Worker Dashboard', 'শ্রমিক ড্যাশবোর্ড')}
                  </Link>
                </li>
                <li>
                  <Link href="/wage-check" className="hover:text-teal-300 transition-colors">
                    {t('AI Wage Analyzer', 'AI মজুরি বিশ্লেষক')}
                  </Link>
                </li>
                <li>
                  <Link href="/overtime" className="hover:text-teal-300 transition-colors">
                    {t('Overtime Tracker', 'ওভারটাইম ট্র্যাকার')}
                  </Link>
                </li>
                <li>
                  <Link href="/financial-passport" className="hover:text-teal-300 transition-colors">
                    {t('Financial Passport', 'আর্থিক পাসপোর্ট')}
                  </Link>
                </li>
                <li>
                  <Link href="/rights-assistant" className="hover:text-teal-300 transition-colors">
                    {t('Rights Assistant', 'অধিকার সহায়ক')}
                  </Link>
                </li>
                <li>
                  <Link href="/partner-dashboard" className="hover:text-teal-300 transition-colors">
                    {t('Partner Dashboard', 'পার্টনার ড্যাশবোর্ড')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Privacy & Fictional Data Notice */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                {t('Privacy Commitment', 'গোপনীয়তার অঙ্গীকার')}
              </h4>
              <p className="text-xs leading-relaxed text-slate-300">
                {t(
                  'Worker data belongs strictly to the worker. ShromikSathi AI enforces consent-first sharing, encrypted storage, and anonymous grievance options with zero unauthorized third-party access.',
                  'শ্রমিকের তথ্য সম্পূর্ণভাবে শ্রমিকের নিজের। শ্রমিকসাথী AI সম্মতি-ভিত্তিক শেয়ারিং, সুরক্ষিত সংরক্ষণ এবং বেনামী অভিযোগের সুবিধা নিশ্চিত করে।'
                )}
              </p>
              <div className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-amber-200">
                {t(
                  'Notice: All sample data is fictional and created strictly for demonstration purposes.',
                  'বিজ্ঞপ্তি: প্রদর্শিত সকল নমুনা তথ্য কাল্পনিক এবং শুধুমাত্র প্রদর্শনের উদ্দেশ্যে তৈরি।'
                )}
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>
              © 2026 {APP_NAME}.{' '}
              {t('Built for Aethermind 2026.', 'Aethermind 2026-এর জন্য নির্মিত।')}
            </p>
            <p>{t('All sample data is fictional.', 'সকল নমুনা তথ্য কাল্পনিক।')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
