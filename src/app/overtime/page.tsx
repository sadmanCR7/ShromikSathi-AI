"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import {
  AlertTriangle,
  Banknote,
  CheckCircle2,
  Clock,
  FileWarning,
  Hourglass,
  Plus,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { DemoDataBanner } from "@/components/shared/DemoDataBanner";
import { PrototypeBanner } from "@/components/shared/PrototypeBanner";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { demoOvertimeRecords } from "@/data/demo-data";
import { OvertimeRecord } from "@/types";
import { formatCurrency } from "@/lib/utils";

const REGULAR_DAILY_HOURS = 8;
const emptySubscribe = () => () => {};

function parseTimeToMinutes(timeStr: string): number | null {
  if (!timeStr || !timeStr.includes(":")) return null;
  const [hoursStr, minutesStr] = timeStr.split(":");
  const hours = Number(hoursStr);
  const minutes = Number(minutesStr);
  if (
    Number.isNaN(hours) ||
    Number.isNaN(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return null;
  }
  return hours * 60 + minutes;
}

function calculateOvertimeHours(
  startTime: string,
  endTime: string,
  breakMinutes: number,
  regularHours: number
): number {
  const start = parseTimeToMinutes(startTime);
  const end = parseTimeToMinutes(endTime);
  if (start === null || end === null) return 0;

  let totalMinutes = end - start;
  if (totalMinutes < 0) {
    // Support overnight shift crossing midnight
    totalMinutes += 24 * 60;
  }
  const safeBreak = Number.isFinite(breakMinutes) && breakMinutes > 0 ? breakMinutes : 0;
  const workedHours = (totalMinutes - safeBreak) / 60;
  const overtime = Math.max(0, workedHours - regularHours);
  return Math.round(overtime * 100) / 100;
}

function formatShortDate(dateStr: string): string {
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function OvertimePage() {
  const { language } = useLanguage();
  const isBn = language === "bn";

  const [records, setRecords] = useState<OvertimeRecord[]>(demoOvertimeRecords);
  const [isReconciling, setIsReconciling] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Form state
  const [date, setDate] = useState("2026-11-09");
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("19:30");
  const [breakMinutes, setBreakMinutes] = useState<string>("60");
  const [overtimeAmountReceived, setOvertimeAmountReceived] =
    useState<string>("375");
  const [formError, setFormError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Reconciliation logic: RMG statutory overtime rate = (Basic Salary / 208) * 2
  // For Grade 4 worker with Basic ~ ৳8,000, statutory OT rate is ~ ৳77-80/hr; with Grade 3 basic ~ ৳9,800, rate is ~ ৳94/hr.
  // In demo records, benchmark rate is ~ ৳130-150/hr including attendance incentives.
  // Standard benchmark: ~৳140-150/hr. If received amount deviates significantly (< 85% of expected), it's a discrepancy.
  const reconcileRecord = (record: OvertimeRecord): OvertimeRecord => {
    // benchmark: expected ~ 140 Taka/hr
    const expectedRate = 140;
    const expectedAmount = record.overtimeHours * expectedRate;
    // Allow slight variance within +/- 15% or +/- ৳20
    const diff = record.overtimeAmountReceived - expectedAmount;
    const isUnderpaid = diff < -35 && record.overtimeAmountReceived < expectedAmount * 0.88;
    return {
      ...record,
      status: isUnderpaid ? "discrepancy" : "matched",
    };
  };

  const handleReconcileAll = () => {
    setIsReconciling(true);
    setTimeout(() => {
      setRecords((prev) =>
        prev.map((r) => (r.status === "pending" ? reconcileRecord(r) : r))
      );
      setIsReconciling(false);
      setToastMessage(
        isBn
          ? "বেতন স্লিপের সাথে সমস্ত পেন্ডিং রেকর্ড সমন্বয় ও যাচাই করা হয়েছে।"
          : "All pending overtime records have been reconciled against the salary slip."
      );
    }, 600);
  };

  const handleToggleStatus = (id: string) => {
    setRecords((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const nextStatus: "matched" | "discrepancy" | "pending" =
          r.status === "pending"
            ? "matched"
            : r.status === "matched"
            ? "discrepancy"
            : "matched";
        return { ...r, status: nextStatus };
      })
    );
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timeout = setTimeout(() => setToastMessage(null), 4000);
    return () => clearTimeout(timeout);
  }, [toastMessage]);

  const parsedBreak = Math.max(0, Number(breakMinutes) || 0);
  const calculatedOvertimeHours = useMemo(
    () =>
      calculateOvertimeHours(
        startTime,
        endTime,
        parsedBreak,
        REGULAR_DAILY_HOURS
      ),
    [startTime, endTime, parsedBreak]
  );

  // Dynamic summary calculations (initially: 19.5 hours, ৳2,705, 2, 1)
  const summary = useMemo(() => {
    const totalHours = records.reduce((sum, r) => sum + r.overtimeHours, 0);
    const totalAmount = records.reduce(
      (sum, r) => sum + r.overtimeAmountReceived,
      0
    );
    const discrepancyCount = records.filter(
      (r) => r.status === "discrepancy"
    ).length;
    const pendingCount = records.filter((r) => r.status === "pending").length;

    return {
      totalHours: Math.round(totalHours * 100) / 100,
      totalAmount,
      discrepancyCount,
      pendingCount,
    };
  }, [records]);

  const chartData = useMemo(
    () =>
      records.map((record) => ({
        day: formatShortDate(record.date),
        overtimeHours: record.overtimeHours,
        amount: record.overtimeAmountReceived,
      })),
    [records]
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!date || !startTime || !endTime) {
      setFormError(
        isBn
          ? "অনুগ্রহ করে তারিখ, শুরুর সময় এবং শেষের সময় পূরণ করুন।"
          : "Please fill in the date, start time, and end time."
      );
      return;
    }

    const amountValue = Math.max(0, Number(overtimeAmountReceived) || 0);
    const newRecord: OvertimeRecord = {
      id: `OT-${String(records.length + 1).padStart(3, "0")}`,
      date,
      startTime,
      endTime,
      breakMinutes: parsedBreak,
      regularHours: REGULAR_DAILY_HOURS,
      overtimeHours: calculatedOvertimeHours,
      overtimeAmountReceived: amountValue,
      status: "pending",
    };

    setRecords((prev) => [...prev, newRecord]);
    setFormError(null);
    setToastMessage(
      isBn
        ? `${formatShortDate(date)} তারিখের ওভারটাইম রেকর্ড যোগ করা হয়েছে (${calculatedOvertimeHours} ঘণ্টা)।`
        : `Overtime record added for ${formatShortDate(date)} (${calculatedOvertimeHours} hrs).`
    );

    // Advance default date by 1 day for quick entry
    const current = new Date(date);
    if (!Number.isNaN(current.getTime())) {
      current.setDate(current.getDate() + 1);
      setDate(current.toISOString().slice(0, 10));
    }
    setOvertimeAmountReceived("0");
  };

  return (
    <div className="min-h-screen bg-neutral-bg text-primary-text">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Banners */}
        <div className="space-y-2.5">
          <PrototypeBanner
            message="Prototype Preview — Automated attendance sync and payroll verification are planned for the Build Phase"
            messageBn="প্রোটোটাইপ প্রিভিউ — স্বয়ংক্রিয় উপস্থিতি সিঙ্ক এবং বেতন যাচাইকরণ বিল্ড ফেজের জন্য পরিকল্পিত"
          />
          <DemoDataBanner />
        </div>

        {/* Page Header */}
        <header className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-soft-mint text-primary-teal">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-deep-navy">
              {isBn ? "ন্যায্য ওভারটাইম ট্র্যাকার" : "Fair Overtime Tracker"}
            </h1>
            <p className="text-sm text-secondary-text">
              {isBn
                ? "দৈনিক কর্মঘণ্টা রেকর্ড করুন এবং বেতন স্লিপের সাথে তুলনা করুন"
                : "Log your daily working hours and reconcile overtime pay with salary slips"}
            </p>
          </div>
        </header>

        {/* Success Toast */}
        {toastMessage && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-success-green shadow-xs"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage(null)}
              className="text-xs font-semibold underline-offset-2 hover:underline"
            >
              {isBn ? "বন্ধ করুন" : "Dismiss"}
            </button>
          </div>
        )}

        {/* Summary Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-border-light bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
                {isBn ? "এই মাসে মোট ওভারটাইম" : "Total Overtime This Month"}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-soft-mint text-primary-teal">
                <Clock className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-deep-navy tabular-nums">
              {summary.totalHours} {isBn ? "ঘণ্টা" : "hours"}
            </p>
          </div>

          <div className="rounded-2xl border border-border-light bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
                {isBn ? "প্রাপ্ত ওভারটাইম পেমেন্ট" : "Overtime Payment Received"}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-soft-mint text-success-green">
                <Banknote className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-deep-navy tabular-nums">
              {formatCurrency(summary.totalAmount)}
            </p>
          </div>

          <div className="rounded-2xl border border-border-light bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
                {isBn ? "অমিলযুক্ত রেকর্ড" : "Records with Discrepancies"}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-warning-amber">
                <FileWarning className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-warning-amber tabular-nums">
              {summary.discrepancyCount}
            </p>
          </div>

          <div className="rounded-2xl border border-border-light bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-secondary-text">
                {isBn ? "মুলতুবি রেকর্ড" : "Pending Records"}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Hourglass className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-3 text-2xl font-bold text-deep-navy tabular-nums">
              {summary.pendingCount}
            </p>
          </div>
        </section>

        {/* Add Overtime Entry Form + Weekly Chart */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Add Overtime Entry Form */}
          <section className="rounded-2xl border border-border-light bg-white p-5 shadow-xs sm:p-6 lg:col-span-5">
            <h2 className="text-base font-semibold text-deep-navy">
              {isBn ? "নতুন ওভারটাইম এন্ট্রি যোগ করুন" : "Add Overtime Entry"}
            </h2>
            <p className="mt-0.5 text-xs text-secondary-text">
              {isBn
                ? "শুরু ও শেষের সময় থেকে ওভারটাইম ঘণ্টা স্বয়ংক্রিয়ভাবে গণনা করা হয়"
                : "Overtime hours are auto-calculated from your shift times and break"}
            </p>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="ot-date"
                  className="mb-1 block text-xs font-semibold text-secondary-text"
                >
                  {isBn ? "তারিখ" : "Date"}
                </label>
                <input
                  id="ot-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full rounded-xl border border-border-light bg-white px-3 py-2 text-sm text-deep-navy outline-none transition-colors focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="ot-start"
                    className="mb-1 block text-xs font-semibold text-secondary-text"
                  >
                    {isBn ? "শুরুর সময়" : "Start Time"}
                  </label>
                  <input
                    id="ot-start"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    required
                    className="w-full rounded-xl border border-border-light bg-white px-3 py-2 text-sm text-deep-navy outline-none transition-colors focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ot-end"
                    className="mb-1 block text-xs font-semibold text-secondary-text"
                  >
                    {isBn ? "শেষের সময়" : "End Time"}
                  </label>
                  <input
                    id="ot-end"
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    required
                    className="w-full rounded-xl border border-border-light bg-white px-3 py-2 text-sm text-deep-navy outline-none transition-colors focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="ot-break"
                    className="mb-1 block text-xs font-semibold text-secondary-text"
                  >
                    {isBn ? "বিরতি (মিনিট)" : "Break (mins)"}
                  </label>
                  <input
                    id="ot-break"
                    type="number"
                    min={0}
                    max={240}
                    value={breakMinutes}
                    onChange={(e) => setBreakMinutes(e.target.value)}
                    className="w-full rounded-xl border border-border-light bg-white px-3 py-2 text-sm text-deep-navy outline-none transition-colors focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ot-regular"
                    className="mb-1 block text-xs font-semibold text-secondary-text"
                  >
                    {isBn ? "নিয়মিত ঘণ্টা" : "Regular Hrs"}
                  </label>
                  <input
                    id="ot-regular"
                    type="number"
                    value={REGULAR_DAILY_HOURS}
                    readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-border-light bg-neutral-bg px-3 py-2 text-sm font-semibold text-secondary-text outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ot-hours"
                    className="mb-1 block text-xs font-semibold text-secondary-text"
                  >
                    {isBn ? "ওভারটাইম ঘণ্টা" : "OT Hours"}
                  </label>
                  <input
                    id="ot-hours"
                    type="text"
                    value={calculatedOvertimeHours}
                    readOnly
                    className="w-full cursor-not-allowed rounded-xl border border-teal-200 bg-soft-mint px-3 py-2 text-sm font-bold text-primary-teal outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="ot-amount"
                  className="mb-1 block text-xs font-semibold text-secondary-text"
                >
                  {isBn
                    ? "প্রাপ্ত ওভারটাইম পরিমাণ (৳)"
                    : "Overtime Amount Received (৳)"}
                </label>
                <input
                  id="ot-amount"
                  type="number"
                  min={0}
                  step="1"
                  value={overtimeAmountReceived}
                  onChange={(e) => setOvertimeAmountReceived(e.target.value)}
                  className="w-full rounded-xl border border-border-light bg-white px-3 py-2 text-sm text-deep-navy outline-none transition-colors focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/20"
                />
              </div>

              {formError && (
                <p className="text-xs font-medium text-error-red">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-teal px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-deep-navy"
              >
                <Plus className="h-4 w-4" />
                <span>{isBn ? "রেকর্ড যোগ করুন" : "Add Record"}</span>
              </button>
            </form>
          </section>

          {/* Weekly Overtime Chart */}
          <section className="flex flex-col rounded-2xl border border-border-light bg-white p-5 shadow-xs sm:p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-deep-navy">
                  {isBn
                    ? "সাপ্তাহিক ওভারটাইম চার্ট"
                    : "Weekly Overtime Chart"}
                </h2>
                <p className="text-xs text-secondary-text">
                  {isBn
                    ? "প্রতিদিনের রেকর্ডকৃত ওভারটাইম ঘণ্টা"
                    : "Overtime hours recorded per day"}
                </p>
              </div>
              <span className="rounded-full bg-soft-mint px-2.5 py-0.5 text-xs font-semibold text-primary-teal">
                {records.length} {isBn ? "টি দিন" : "days"}
              </span>
            </div>

            <div className="h-72 w-full flex-1">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 10, right: 12, left: -12, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E2E8F0"
                    />
                    <XAxis
                      dataKey="day"
                      tick={{ fill: "#64748B", fontSize: 12 }}
                      axisLine={{ stroke: "#E2E8F0" }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: "#64748B", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                      unit="h"
                    />
                    <Tooltip
                      cursor={{ fill: "#E8F5F1" }}
                      contentStyle={{
                        borderRadius: "12px",
                        borderColor: "#E2E8F0",
                        fontSize: "12px",
                      }}
                      formatter={(value) => [
                        `${value ?? 0} hrs`,
                        isBn ? "ওভারটাইম" : "Overtime",
                      ]}
                    />
                    <Bar
                      dataKey="overtimeHours"
                      fill="#0F766E"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center rounded-xl bg-neutral-bg text-xs text-secondary-text">
                  {isBn ? "চার্ট লোড হচ্ছে..." : "Loading chart..."}
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Reconciliation Note */}
        <section className="rounded-2xl border border-amber-300 bg-amber-50/90 p-5 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-warning-amber">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-deep-navy sm:text-base">
                {isBn
                  ? `${summary.discrepancyCount}টি রেকর্ডে সমন্বয় প্রয়োজন — রেকর্ডকৃত ওভারটাইম ঘণ্টা বেতন স্লিপের সাথে মেলে না`
                  : `${summary.discrepancyCount} records require reconciliation — Overtime hours recorded do not match salary slip`}
              </h2>
              <p className="text-xs leading-relaxed text-amber-900/80 sm:text-sm">
                {isBn
                  ? "উদাহরণমূলক তুলনা। প্রকৃত হার এবং নিয়মগুলো বিল্ড ফেজে কনফিগারযোগ্য এবং সরকারি বিধিমালা অনুযায়ী যাচাইযোগ্য হবে।"
                  : "Illustrative comparison. Actual rates and rules will be configurable and verified against official regulations in the build phase."}
              </p>
            </div>
          </div>
        </section>

        {/* Overtime Records Table */}
        <section className="rounded-2xl border border-border-light bg-white shadow-xs">
          <div className="flex flex-col gap-1 border-b border-border-light px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-deep-navy">
                {isBn ? "ওভারটাইম রেকর্ডসমূহ" : "Overtime Records"}
              </h2>
              <p className="text-xs text-secondary-text">
                {isBn
                  ? "দৈনিক কাজের সময়, বিরতি এবং পেমেন্টের অবস্থা"
                  : "Daily shift logs, breaks, overtime hours, and reconciliation status"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {summary.pendingCount > 0 && (
                <button
                  type="button"
                  onClick={handleReconcileAll}
                  disabled={isReconciling}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-primary-teal px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-deep-navy disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${isReconciling ? "animate-spin" : ""}`}
                  />
                  <span>
                    {isBn
                      ? `বেতন স্লিপের সাথে সমন্বয় করুন (${summary.pendingCount})`
                      : `Reconcile with Salary Slip (${summary.pendingCount})`}
                  </span>
                </button>
              )}
              <span className="text-xs font-medium text-secondary-text">
                {records.length} {isBn ? "টি রেকর্ড" : "records"}
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-neutral-bg text-xs uppercase tracking-wide text-secondary-text">
                <tr>
                  <th className="px-4 py-3 font-semibold">
                    {isBn ? "তারিখ" : "Date"}
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    {isBn ? "শুরু" : "Start"}
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    {isBn ? "শেষ" : "End"}
                  </th>
                  <th className="px-4 py-3 font-semibold">
                    {isBn ? "বিরতি" : "Break"}
                  </th>
                  <th className="px-4 py-3 text-right font-semibold">
                    {isBn ? "নিয়মিত ঘণ্টা" : "Regular Hrs"}
                  </th>
                  <th className="px-4 py-3 text-right font-semibold">
                    {isBn ? "ওভারটাইম ঘণ্টা" : "OT Hrs"}
                  </th>
                  <th className="px-4 py-3 text-right font-semibold">
                    {isBn ? "ওভারটাইম পরিমাণ" : "OT Amount"}
                  </th>
                  <th className="px-4 py-3 text-center font-semibold">
                    {isBn ? "অবস্থা" : "Status"}
                  </th>
                  <th className="px-4 py-3 text-center font-semibold">
                    {isBn ? "পদক্ষেপ" : "Action"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light">
                {records.map((record) => (
                  <tr key={record.id} className="hover:bg-neutral-bg/60">
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-deep-navy">
                      {formatShortDate(record.date)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-secondary-text tabular-nums">
                      {record.startTime}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-secondary-text tabular-nums">
                      {record.endTime}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-secondary-text tabular-nums">
                      {record.breakMinutes} {isBn ? "মিনিট" : "min"}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right text-primary-text tabular-nums">
                      {record.regularHours}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-primary-teal tabular-nums">
                      {record.overtimeHours}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-deep-navy tabular-nums">
                      {formatCurrency(record.overtimeAmountReceived)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-center">
                      <StatusBadge status={record.status} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-center">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(record.id)}
                        title={
                          isBn
                            ? "অবস্থা সমন্বয়/পরিবর্তন করতে ক্লিক করুন"
                            : "Click to toggle/reconcile status"
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-border-light bg-white px-2 py-1 text-xs font-medium text-secondary-text transition-colors hover:border-primary-teal hover:text-primary-teal"
                      >
                        <Sparkles className="h-3 w-3" />
                        <span>
                          {record.status === "pending"
                            ? isBn
                              ? "যাচাই"
                              : "Verify"
                            : isBn
                            ? "পরিবর্তন"
                            : "Toggle"}
                        </span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
