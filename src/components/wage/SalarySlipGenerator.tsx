'use client';

import React, { useState } from 'react';
import { FileText, Printer, Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/layout/LanguageProvider';
import { demoWorker, demoSalaryRecords } from '@/data/demo-data';
import { formatCurrency } from '@/lib/utils';

interface SalarySlipGeneratorProps {
  onSelectSlip?: (slipFile: { name: string; size: number; content?: string }) => void;
}

export function SalarySlipGenerator({ onSelectSlip }: SalarySlipGeneratorProps) {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const [selectedRecordId, setSelectedRecordId] = useState<string>('SAL-002'); // Default to Sep (with discrepancy)

  const currentRecord = demoSalaryRecords.find((r) => r.id === selectedRecordId) || demoSalaryRecords[0];

  const handleGenerateAndAttach = () => {
    const filename = `salary_slip_${currentRecord.month.toLowerCase()}_${currentRecord.year}_${demoWorker.name.toLowerCase().replace(/\s+/g, '_')}.pdf`;
    if (onSelectSlip) {
      onSelectSlip({
        name: filename,
        size: 142800,
      });
    }
  };

  const handlePrintSlip = () => {
    window.print();
  };

  return (
    <div className="rounded-2xl border border-border-light bg-white p-5 shadow-xs sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border-light pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-soft-mint text-primary-teal">
              <FileText className="h-4 w-4" />
            </span>
            <h3 className="text-base font-bold text-deep-navy">
              {isBn ? 'ডিজিটাল বেতন স্লিপ জেনারেটর' : 'Digital Salary Slip Generator'}
            </h3>
          </div>
          <p className="mt-1 text-xs text-secondary-text">
            {isBn
              ? 'AI মজুরি বিশ্লেষকে তাৎক্ষণিক পরীক্ষার জন্য একটি বাস্তবসম্মত কারখানা বেতন স্লিপ তৈরি করুন'
              : 'Generate an authentic garment factory payslip for direct testing in the AI Wage Analyzer'}
          </p>
        </div>

        {/* Month Selector */}
        <div className="flex items-center gap-2">
          <label htmlFor="slip-month" className="text-xs font-semibold text-secondary-text whitespace-nowrap">
            {isBn ? 'মাস নির্বাচন:' : 'Select Cycle:'}
          </label>
          <select
            id="slip-month"
            value={selectedRecordId}
            onChange={(e) => setSelectedRecordId(e.target.value)}
            className="rounded-xl border border-border-light bg-neutral-bg px-3 py-1.5 text-xs font-semibold text-deep-navy outline-none focus:border-primary-teal cursor-pointer"
          >
            {demoSalaryRecords.map((r) => (
              <option key={r.id} value={r.id}>
                {r.month} {r.year} {r.status === 'discrepancy' ? (isBn ? '⚠️ (অমিলসহ)' : '⚠️ (Has Discrepancy)') : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Payslip Document Preview */}
      <div className="mt-4 rounded-xl border border-border-light bg-neutral-bg/40 p-4 sm:p-5 font-mono text-xs">
        {/* Factory Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-dashed border-border-light pb-3 gap-2">
          <div>
            <p className="text-sm font-bold text-deep-navy tracking-tight">
              {isBn ? demoWorker.factoryBn : demoWorker.factory}
            </p>
            <p className="text-[11px] text-secondary-text">
              Plot 42-48, Sector 3, EPZ Industrial Area, Dhaka, Bangladesh
            </p>
          </div>
          <div className="text-left sm:text-right">
            <span className="inline-block rounded-md bg-deep-navy px-2 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider">
              {isBn ? 'বেতন বিবরণী' : 'PAYSLIP'}
            </span>
            <p className="mt-1 text-[11px] font-semibold text-primary-teal">
              {currentRecord.month} {currentRecord.year}
            </p>
          </div>
        </div>

        {/* Worker Info Row */}
        <div className="my-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-primary-text border-b border-dashed border-border-light pb-3">
          <div>
            <span className="text-secondary-text block">{isBn ? 'নাম:' : 'Name:'}</span>
            <span className="font-semibold">{isBn ? demoWorker.nameBn : demoWorker.name}</span>
          </div>
          <div>
            <span className="text-secondary-text block">{isBn ? 'আইডি:' : 'Worker ID:'}</span>
            <span className="font-semibold">{demoWorker.employeeId}</span>
          </div>
          <div>
            <span className="text-secondary-text block">{isBn ? 'পদবি:' : 'Designation:'}</span>
            <span className="font-semibold">{isBn ? demoWorker.designationBn : demoWorker.designation}</span>
          </div>
          <div>
            <span className="text-secondary-text block">{isBn ? 'শাখা:' : 'Section:'}</span>
            <span className="font-semibold">{demoWorker.section}</span>
          </div>
        </div>

        {/* Earnings & Deductions Table */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <p className="font-bold text-deep-navy mb-2 border-b border-border-light pb-1">
              {isBn ? 'আয় ও ভাতাসমূহ (Earnings)' : 'Earnings & Allowances'}
            </p>
            <div className="space-y-1.5 text-secondary-text">
              <div className="flex justify-between">
                <span>{isBn ? 'মূল বেতন (Basic Pay):' : 'Basic Salary:'}</span>
                <span className="font-semibold text-primary-text">{formatCurrency(currentRecord.basicSalary)}</span>
              </div>
              <div className="flex justify-between">
                <span>{isBn ? 'বাড়ি ভাড়া (House Rent 50%):' : 'House Rent Allowance:'}</span>
                <span className="font-semibold text-primary-text">{formatCurrency(currentRecord.houseRent)}</span>
              </div>
              <div className="flex justify-between">
                <span>{isBn ? 'চিকিৎসা ভাতা (Medical):' : 'Medical Allowance:'}</span>
                <span className="font-semibold text-primary-text">{formatCurrency(currentRecord.medical)}</span>
              </div>
              <div className="flex justify-between">
                <span>{isBn ? 'যাতায়াত ভাতা (Transport):' : 'Transport Allowance:'}</span>
                <span className="font-semibold text-primary-text">{formatCurrency(currentRecord.transport)}</span>
              </div>
              <div className="flex justify-between text-primary-teal font-semibold">
                <span>{isBn ? 'ওভারটাইম মজুরি (OT Pay):' : 'Overtime Payment:'}</span>
                <span>{formatCurrency(currentRecord.overtimePayment)}</span>
              </div>
              {currentRecord.bonus > 0 && (
                <div className="flex justify-between text-success-green font-semibold">
                  <span>{isBn ? 'উৎসব বোনাস (Festival Bonus):' : 'Bonus:'}</span>
                  <span>{formatCurrency(currentRecord.bonus)}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <p className="font-bold text-deep-navy mb-2 border-b border-border-light pb-1">
              {isBn ? 'কর্তন ও নিট প্রদেয় (Deductions & Net)' : 'Deductions & Net Payout'}
            </p>
            <div className="space-y-1.5 text-secondary-text">
              <div className="flex justify-between">
                <span>{isBn ? 'কল্যাণ তহবিল ও অগ্রিম:' : 'Welfare & Advances:'}</span>
                <span className="font-semibold text-error-red">-{formatCurrency(currentRecord.otherDeductions)}</span>
              </div>
              <div className="flex justify-between border-t border-border-light pt-2 font-bold text-deep-navy">
                <span>{isBn ? 'হিসাবকৃত নিট মজুরি:' : 'Calculated Net Wages:'}</span>
                <span className="text-sm">{formatCurrency(currentRecord.netSalary)}</span>
              </div>
              <div className="flex justify-between text-xs pt-1">
                <span>{isBn ? 'MFS-এ প্রেরিত প্রকৃত অর্থ:' : 'Amount Credited via MFS:'}</span>
                <span className={`font-bold ${currentRecord.status === 'discrepancy' ? 'text-warning-amber' : 'text-success-green'}`}>
                  {formatCurrency(currentRecord.amountReceived)}
                </span>
              </div>
              {currentRecord.status === 'discrepancy' && (
                <div className="rounded-md bg-amber-50 p-2 text-[10px] text-warning-amber border border-amber-200">
                  ⚠️ {isBn ? 'ঘাটতি: ৳৫০০ অপরিশোধিত' : 'Gap: ৳500 shortfall detected'}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Verification Footer */}
        <div className="mt-4 pt-3 border-t border-dashed border-border-light flex flex-wrap items-center justify-between text-[10px] text-secondary-text gap-2">
          <span>MFS Transaction: TXN-8947-{currentRecord.id}</span>
          <span>Disbursed: {currentRecord.payDate}</span>
          <span className="text-primary-teal font-semibold">Digital Seal: SHA256-RMG-VERIFIED</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-secondary-text">
          {isBn
            ? 'এই তৈরি স্লিপটি সরাসরি অ্যানালাইজারে সংযুক্ত করুন'
            : 'Load this generated payslip directly into the Wage Analyzer'}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrintSlip}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-light bg-neutral-bg px-3.5 py-2 text-xs font-semibold text-deep-navy hover:bg-soft-mint transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5 text-primary-teal" />
            <span>{isBn ? 'প্রিন্ট / সেভ PDF' : 'Print / Save PDF'}</span>
          </button>

          <button
            type="button"
            onClick={handleGenerateAndAttach}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary-teal px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-deep-navy transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{isBn ? 'অ্যানালাইজারে লোড করুন' : 'Load Into Wage Analyzer'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
