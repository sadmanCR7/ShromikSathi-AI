"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  FileText,
  Loader2,
  ScanSearch,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { DemoDataBanner } from "@/components/shared/DemoDataBanner";
import { PrototypeBanner } from "@/components/shared/PrototypeBanner";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { SalarySlipGenerator } from "@/components/wage/SalarySlipGenerator";
import { demoWageAnalysis } from "@/data/demo-data";
import { cn, formatCurrency } from "@/lib/utils";

const SALARY_PERIODS = [
  { value: "2026-09", label: "September 2026", labelBn: "সেপ্টেম্বর ২০২৬" },
  { value: "2026-10", label: "October 2026", labelBn: "অক্টোবর ২০২৬" },
  { value: "2026-08", label: "August 2026", labelBn: "আগস্ট ২০২৬" },
  { value: "2026-07", label: "July 2026", labelBn: "জুলাই ২০২৬" },
  { value: "2026-06", label: "June 2026", labelBn: "জুন ২০২৬" },
  { value: "2026-05", label: "May 2026", labelBn: "মে ২০২৬" },
] as const;

const ACCEPTED_TYPES = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
]);

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isSupportedFile(file: File): boolean {
  if (ACCEPTED_TYPES.has(file.type)) return true;
  const lower = file.name.toLowerCase();
  return (
    lower.endsWith(".pdf") ||
    lower.endsWith(".jpg") ||
    lower.endsWith(".jpeg") ||
    lower.endsWith(".png")
  );
}

export default function WageCheckPage() {
  const { language } = useLanguage();
  const isBn = language === "bn";

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    size: number;
  } | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [salaryPeriod, setSalaryPeriod] = useState<string>("2026-09");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleFileSelection = (file: File | undefined) => {
    if (!file) return;
    if (!isSupportedFile(file)) {
      setFileError(
        isBn
          ? "অসমর্থিত ফাইল ফরম্যাট। অনুগ্রহ করে PDF, JPG, বা PNG আপলোড করুন।"
          : "Unsupported file format. Please upload a PDF, JPG, or PNG file."
      );
      return;
    }
    setFileError(null);
    setSelectedFile({ name: file.name, size: file.size });
    setShowResults(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelection(e.target.files?.[0]);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileSelection(e.dataTransfer.files?.[0]);
  };

  const handleLoadSampleSlip = () => {
    setFileError(null);
    setSelectedFile({
      name: "salary_slip_sep_2026_fatema.pdf",
      size: 248640,
    });
    setShowResults(false);
  };

  const handleClearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    setFileError(null);
    setShowResults(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAnalyze = () => {
    if (isAnalyzing) return;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setIsAnalyzing(true);
    setShowResults(false);

    timerRef.current = setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2000);
  };

  const selectedPeriodObj =
    SALARY_PERIODS.find((p) => p.value === salaryPeriod) ?? SALARY_PERIODS[0];

  const breakdownRows = [
    {
      label: isBn ? "মূল বেতন" : "Basic Salary",
      amount: demoWageAnalysis.basicSalary,
      isDeduction: false,
    },
    {
      label: isBn ? "বাড়ি ভাড়া" : "House Rent",
      amount: demoWageAnalysis.houseRent,
      isDeduction: false,
    },
    {
      label: isBn ? "চিকিৎসা ভাতা" : "Medical",
      amount: demoWageAnalysis.medical,
      isDeduction: false,
    },
    {
      label: isBn ? "যাতায়াত ভাতা" : "Transport",
      amount: demoWageAnalysis.transport,
      isDeduction: false,
    },
    {
      label: isBn ? "ওভারটাইম" : "Overtime",
      amount: demoWageAnalysis.overtimePayment,
      isDeduction: false,
    },
    {
      label: isBn ? "বোনাস" : "Bonus",
      amount: demoWageAnalysis.bonus,
      isDeduction: false,
    },
    {
      label: isBn ? "কর্তন" : "Deductions",
      amount: demoWageAnalysis.otherDeductions,
      isDeduction: true,
    },
  ];

  const receivedPercentage = Math.min(
    100,
    Math.round(
      (demoWageAnalysis.actualAmountReceived /
        demoWageAnalysis.expectedNetSalary) *
        100
    )
  );

  return (
    <div className="min-h-screen bg-neutral-bg text-primary-text">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Prototype Banner */}
        <PrototypeBanner
          message="Prototype Preview — AI-powered document processing is planned for the Build Phase"
          messageBn="প্রোটোটাইপ প্রিভিউ — AI-চালিত নথি প্রক্রিয়াকরণ বিল্ড ফেজের জন্য পরিকল্পিত"
        />

        {/* Page Header */}
        <header className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-mint text-primary-teal">
                <ScanSearch className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-deep-navy">
                  {isBn ? "AI মজুরি বিশ্লেষক" : "AI Wage Analyzer"}
                </h1>
                <p className="text-sm text-secondary-text">
                  {isBn
                    ? "আপনার বেতন স্লিপ পরীক্ষা করুন এবং সম্ভাব্য অমিল শনাক্ত করুন"
                    : "Inspect your salary slip and identify potential wage discrepancies"}
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Generator Section */}
        <SalarySlipGenerator
          onSelectSlip={(slip) => {
            setFileError(null);
            setSelectedFile({
              name: slip.name,
              size: slip.size,
            });
            setShowResults(false);
          }}
        />

        {/* Upload Section */}
        <section className="rounded-2xl border border-border-light bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-deep-navy">
                {isBn ? "বেতন স্লিপ আপলোড করুন" : "Upload Salary Slip"}
              </h2>
              <p className="text-xs text-secondary-text">
                {isBn
                  ? "সমর্থিত ফরম্যাট: PDF, JPG, PNG"
                  : "Supported formats: PDF, JPG, PNG"}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLoadSampleSlip}
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-border-light bg-neutral-bg px-3 py-1.5 text-xs font-medium text-primary-teal transition-colors hover:bg-soft-mint"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {isBn ? "নমুনা স্লিপ ব্যবহার করুন" : "Use Sample Salary Slip"}
            </button>
          </div>

          {/* Drag and drop zone */}
          <div
            role="button"
            tabIndex={0}
            aria-label={
              isBn
                ? "বেতন স্লিপ আপলোড এলাকা"
                : "Salary slip upload dropzone"
            }
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
              "group flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-10 text-center transition-all",
              isDragging
                ? "border-primary-teal bg-soft-mint/70"
                : "border-border-light bg-neutral-bg/60 hover:border-primary-teal hover:bg-soft-mint/40"
            )}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
              onChange={handleInputChange}
              className="hidden"
            />

            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-soft-mint text-primary-teal transition-transform group-hover:scale-105">
              <Upload className="h-6 w-6" />
            </div>

            <p className="text-sm font-medium text-deep-navy">
              {isBn
                ? "আপনার বেতন স্লিপ এখানে ড্রপ করুন অথবা ব্রাউজ করতে ক্লিক করুন"
                : "Drop your salary slip here or click to browse"}
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {["PDF", "JPG", "PNG"].map((fmt) => (
                <span
                  key={fmt}
                  className="rounded-md border border-border-light bg-white px-2.5 py-0.5 text-xs font-semibold text-secondary-text"
                >
                  {fmt}
                </span>
              ))}
            </div>

            {selectedFile && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="mt-5 flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-left shadow-xs"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <FileText className="h-5 w-5 shrink-0 text-primary-teal" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-deep-navy">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-secondary-text">
                      {formatFileSize(selectedFile.size)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClearFile}
                  aria-label="Remove selected file"
                  className="rounded-lg p-1 text-secondary-text transition-colors hover:bg-neutral-bg hover:text-error-red"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {fileError && (
            <p className="mt-2 text-xs font-medium text-error-red">
              {fileError}
            </p>
          )}

          {/* Salary Period & Analyze CTA */}
          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-full sm:max-w-xs">
              <label
                htmlFor="salary-period"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-secondary-text"
              >
                <Calendar className="h-3.5 w-3.5 text-primary-teal" />
                {isBn ? "বেতন সময়কাল (মাস/বছর)" : "Salary Period (Month / Year)"}
              </label>
              <select
                id="salary-period"
                value={salaryPeriod}
                onChange={(e) => setSalaryPeriod(e.target.value)}
                className="w-full rounded-xl border border-border-light bg-white px-3.5 py-2.5 text-sm font-medium text-deep-navy outline-none transition-colors focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/20"
              >
                {SALARY_PERIODS.map((period) => (
                  <option key={period.value} value={period.value}>
                    {isBn ? period.labelBn : period.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleAnalyze}
              disabled={isAnalyzing}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-teal px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-deep-navy disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>
                    {isBn ? "বিশ্লেষণ করা হচ্ছে..." : "Analyzing Salary Slip..."}
                  </span>
                </>
              ) : (
                <>
                  <ScanSearch className="h-4 w-4" />
                  <span>
                    {isBn
                      ? "বেতন স্লিপ বিশ্লেষণ করুন"
                      : "Analyze Salary Slip"}
                  </span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Loading State */}
        {isAnalyzing && (
          <section className="flex flex-col items-center justify-center rounded-2xl border border-border-light bg-white px-6 py-12 text-center shadow-xs">
            <Loader2 className="mb-3 h-9 w-9 animate-spin text-primary-teal" />
            <p className="text-sm font-semibold text-deep-navy">
              {isBn
                ? "AI দ্বারা বেতন স্লিপ উপাদানগুলো পরীক্ষা করা হচ্ছে..."
                : "Extracting and verifying wage components..."}
            </p>
            <p className="mt-1 text-xs text-secondary-text">
              {isBn
                ? "অনুগ্রহ করে অপেক্ষা করুন"
                : "Simulating AI salary slip analysis (2s demo preview)"}
            </p>
          </section>
        )}

        {/* Results Section */}
        {showResults && !isAnalyzing && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg font-bold text-deep-navy">
                  {isBn ? "বিশ্লেষণের ফলাফল" : "Analysis Results"}
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-soft-mint px-2.5 py-0.5 text-xs font-semibold text-primary-teal">
                  <Sparkles className="h-3 w-3" />
                  {isBn ? "ডেমো ফলাফল" : "Demo Results"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-secondary-text">
                <span>
                  {isBn ? "সময়কাল:" : "Period:"}{" "}
                  <strong className="text-deep-navy">
                    {isBn ? selectedPeriodObj.labelBn : selectedPeriodObj.label}
                  </strong>
                </span>
                <StatusBadge status={demoWageAnalysis.status} />
              </div>
            </div>

            <DemoDataBanner
              message="Demo Results — Illustrative breakdown shown for prototype demonstration."
              messageBn="ডেমো ফলাফল — প্রোটোটাইপ প্রদর্শনের জন্য উদাহরণমূলক বিশ্লেষণ দেখানো হয়েছে।"
            />

            {/* Discrepancy Alert Card */}
            <section className="rounded-2xl border border-amber-300 bg-amber-50/80 p-5 shadow-xs sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-warning-amber">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="text-base font-bold text-deep-navy">
                      {isBn
                        ? "⚠️ সম্ভাব্য মজুরি অমিল — পর্যালোচনার পরামর্শ দেওয়া হচ্ছে"
                        : "⚠️ Potential Wage Discrepancy — Review Recommended"}
                    </h3>
                    <p className="mt-0.5 text-xs text-secondary-text">
                      {isBn
                        ? "আপনার রেকর্ড এবং প্রত্যাশিত পেমেন্টের মধ্যে পার্থক্য পাওয়া গেছে"
                        : "A difference was detected between expected net earnings and the amount received."}
                    </p>
                  </div>

                  {demoWageAnalysis.discrepancyItems.map((item) => (
                    <div
                      key={item.field}
                      className="rounded-xl border border-amber-200 bg-white p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-deep-navy">
                          {isBn ? item.fieldBn : item.field}
                        </span>
                        <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-warning-amber">
                          {isBn ? "পার্থক্য:" : "Difference:"}{" "}
                          {formatCurrency(item.difference)}
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                        <div className="rounded-lg bg-neutral-bg p-2.5">
                          <p className="text-xs text-secondary-text">
                            {isBn ? "প্রত্যাশিত" : "Expected"}
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-deep-navy">
                            {formatCurrency(item.expected)}
                          </p>
                        </div>
                        <div className="rounded-lg bg-neutral-bg p-2.5">
                          <p className="text-xs text-secondary-text">
                            {isBn ? "প্রাপ্ত" : "Actual"}
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-warning-amber">
                            {formatCurrency(item.actual)}
                          </p>
                        </div>
                        <div className="col-span-2 rounded-lg bg-amber-50 p-2.5 sm:col-span-1">
                          <p className="text-xs text-secondary-text">
                            {isBn ? "ঘাটতি" : "Shortfall"}
                          </p>
                          <p className="mt-0.5 text-sm font-bold text-warning-amber">
                            -{formatCurrency(item.difference)}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-primary-text">
                        {isBn ? item.noteBn : item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Salary Breakdown & Visual Comparison Grid */}
            <div className="grid gap-6 lg:grid-cols-5">
              {/* Salary Breakdown Table */}
              <section className="rounded-2xl border border-border-light bg-white p-5 shadow-xs lg:col-span-3">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-base font-semibold text-deep-navy">
                    {isBn ? "বেতন বিবরণী" : "Salary Breakdown"}
                  </h3>
                  <span className="text-xs font-medium text-secondary-text">
                    {isBn ? "ডেমো ফলাফল" : "Demo Results"}
                  </span>
                </div>

                <div className="overflow-hidden rounded-xl border border-border-light">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-neutral-bg text-xs uppercase tracking-wide text-secondary-text">
                      <tr>
                        <th className="px-4 py-3 font-semibold">
                          {isBn ? "উপাদান" : "Component"}
                        </th>
                        <th className="px-4 py-3 text-right font-semibold">
                          {isBn ? "পরিমাণ" : "Amount"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-light">
                      {breakdownRows.map((row) => (
                        <tr key={row.label} className="hover:bg-neutral-bg/50">
                          <td className="px-4 py-3 font-medium text-primary-text">
                            {row.label}
                          </td>
                          <td
                            className={cn(
                              "px-4 py-3 text-right font-medium tabular-nums",
                              row.isDeduction
                                ? "text-error-red"
                                : "text-deep-navy"
                            )}
                          >
                            {row.isDeduction
                              ? `-${formatCurrency(row.amount)}`
                              : formatCurrency(row.amount)}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-soft-mint/60 font-bold">
                        <td className="px-4 py-3.5 text-deep-navy">
                          {isBn ? "নিট বেতন" : "Net Salary"}
                        </td>
                        <td className="px-4 py-3.5 text-right text-deep-navy tabular-nums">
                          {formatCurrency(demoWageAnalysis.expectedNetSalary)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Visual Comparison Card */}
              <section className="flex flex-col justify-between rounded-2xl border border-border-light bg-white p-5 shadow-xs lg:col-span-2">
                <div>
                  <h3 className="text-base font-semibold text-deep-navy">
                    {isBn ? "প্রাপ্ত বনাম প্রত্যাশিত তুলনা" : "Visual Comparison"}
                  </h3>
                  <p className="mt-1 text-xs text-secondary-text">
                    {isBn
                      ? "হিসাবকৃত নিট বেতন এবং প্রাপ্ত পরিমাণের তুলনা"
                      : "Expected net salary vs. actual payment received"}
                  </p>

                  <div className="mt-5 space-y-4">
                    <div className="rounded-xl border border-border-light bg-neutral-bg p-4">
                      <div className="flex items-center justify-between text-xs font-medium text-secondary-text">
                        <span>{isBn ? "প্রত্যাশিত" : "Expected"}</span>
                        <CheckCircle2 className="h-4 w-4 text-success-green" />
                      </div>
                      <p className="mt-1 text-2xl font-bold text-deep-navy tabular-nums">
                        {formatCurrency(demoWageAnalysis.expectedNetSalary)}
                      </p>
                    </div>

                    <div className="rounded-xl border border-border-light bg-neutral-bg p-4">
                      <div className="flex items-center justify-between text-xs font-medium text-secondary-text">
                        <span>{isBn ? "প্রাপ্ত" : "Received"}</span>
                        <span className="font-semibold text-primary-teal">
                          {receivedPercentage}%
                        </span>
                      </div>
                      <p className="mt-1 text-2xl font-bold text-primary-teal tabular-nums">
                        {formatCurrency(demoWageAnalysis.actualAmountReceived)}
                      </p>
                      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-border-light">
                        <div
                          className="h-full rounded-full bg-primary-teal transition-all"
                          style={{ width: `${receivedPercentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                      <div className="flex items-center justify-between text-xs font-medium text-warning-amber">
                        <span>{isBn ? "পার্থক্য" : "Difference"}</span>
                        <AlertTriangle className="h-4 w-4 text-warning-amber" />
                      </div>
                      <p className="mt-1 text-2xl font-bold text-warning-amber tabular-nums">
                        {formatCurrency(demoWageAnalysis.difference)}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-[11px] leading-relaxed text-secondary-text">
                  {isBn
                    ? "উদাহরণমূলক ডেমো তুলনা। চূড়ান্ত বিল্ড ফেজে OCR এবং প্রযোজ্য নিয়ম অনুযায়ী স্বয়ংক্রিয় যাচাইকরণ যুক্ত হবে।"
                    : "Illustrative demo comparison. Automated OCR extraction and configurable rule checks will be implemented in the build phase."}
                </p>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
