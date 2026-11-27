'use client';

import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Banknote,
  Calendar,
  CheckCircle,
  Clock,
  EyeOff,
  FileText,
  HardHat,
  Languages,
  Lock,
  MinusCircle,
  MoreHorizontal,
  RotateCcw,
  Shield,
  Upload,
  UserCheck,
  Users,
  UserX,
  X,
} from 'lucide-react';
import { useLanguage } from '@/components/layout/LanguageProvider';
import { PrototypeBanner } from '@/components/shared/PrototypeBanner';
import { COMPLAINT_CATEGORIES } from '@/lib/constants';
import { cn, formatDate, generateCaseRef } from '@/lib/utils';
import { ComplaintCategory, ComplaintRecord } from '@/types';

const CATEGORY_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Banknote,
  Clock,
  MinusCircle,
  Users,
  AlertTriangle,
  HardHat,
  UserX,
  MoreHorizontal,
};

interface FormErrors {
  category?: string;
  description?: string;
  dateOfIncident?: string;
}

export default function ComplaintsPage() {
  const { language, toggleLanguage } = useLanguage();
  const isBn = language === 'bn';

  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [dateOfIncident, setDateOfIncident] = useState('');
  const [reportingPreference, setReportingPreference] = useState<'anonymous' | 'confidential'>('anonymous');
  const [evidenceFile, setEvidenceFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ComplaintRecord | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedCategory: ComplaintCategory | undefined = COMPLAINT_CATEGORIES.find(
    (cat) => cat.id === selectedCategoryId
  );

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setErrors((prev) => ({ ...prev, category: undefined }));
  };

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    setEvidenceFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0] ?? null;
    if (droppedFile) {
      handleFileChange(droppedFile);
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    const trimmedDesc = description.trim();

    if (!selectedCategory) {
      nextErrors.category = isBn
        ? 'অনুগ্রহ করে একটি অভিযোগের ধরন নির্বাচন করুন।'
        : 'Please select a complaint category.';
    }

    if (!trimmedDesc) {
      nextErrors.description = isBn
        ? 'ঘটনার বিবরণ আবশ্যক।'
        : 'Please provide a description of the incident.';
    } else if (trimmedDesc.length < 20) {
      nextErrors.description = isBn
        ? 'বিবরণ কমপক্ষে ২০ অক্ষরের হতে হবে।'
        : 'Description must be at least 20 characters.';
    }

    if (!dateOfIncident) {
      nextErrors.dateOfIncident = isBn
        ? 'ঘটনার তারিখ আবশ্যক।'
        : 'Please select the date of the incident.';
    } else if (dateOfIncident > new Date().toISOString().split('T')[0]) {
      nextErrors.dateOfIncident = isBn
        ? 'ঘটনার তারিখ ভবিষ্যতের হতে পারবে না।'
        : 'Date of incident cannot be in the future.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || !selectedCategory) return;

    const record: ComplaintRecord = {
      id: `CMP-${Date.now()}`,
      caseRef: generateCaseRef(),
      category: selectedCategory.name,
      categoryBn: selectedCategory.nameBn,
      description: description.trim(),
      dateOfIncident,
      submittedAt: new Date().toISOString(),
      isAnonymous: reportingPreference === 'anonymous',
      status: 'submitted',
      hasEvidence: Boolean(evidenceFile),
    };

    setSubmittedRecord(record);
  };

  const handleReset = () => {
    setSelectedCategoryId(null);
    setDescription('');
    setDateOfIncident('');
    setReportingPreference('anonymous');
    setEvidenceFile(null);
    setErrors({});
    setSubmittedRecord(null);
  };

  return (
    <div className="min-h-screen bg-neutral-bg text-primary-text">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-soft-mint px-3 py-1 text-xs font-semibold text-primary-teal">
              <Lock className="h-3.5 w-3.5" />
              <span>{isBn ? 'নিরাপদ ও গোপনীয়' : 'Safe & Confidential'}</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-deep-navy sm:text-3xl">
              {isBn ? 'গোপনীয় অভিযোগ নথিভুক্তকরণ' : 'Confidential Complaint Documentation'}
            </h1>
            <p className="mt-1 text-sm text-secondary-text">
              {isBn
                ? 'কর্মক্ষেত্রের যেকোনো সমস্যা নিরাপদে নথিভুক্ত করুন এবং আপনার রেকর্ডের জন্য একটি কেস রেফারেন্স পান।'
                : 'Safely document workplace concerns and receive a personal case reference for your records.'}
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

        <PrototypeBanner className="mb-6" />

        {/* Privacy Notice Card */}
        <section
          aria-label={isBn ? 'গোপনীয়তা বিজ্ঞপ্তি' : 'Privacy Notice'}
          className="mb-8 rounded-2xl border border-primary-teal/25 bg-soft-mint p-5 shadow-xs"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-teal text-white">
              <Shield className="h-5 w-5" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-base font-semibold text-deep-navy">
                {isBn ? 'আপনার গোপনীয়তা সুরক্ষিত' : 'Your Privacy Is Protected'}
              </h2>
              <p className="text-sm leading-relaxed text-primary-text">
                {isBn
                  ? 'আপনার গোপনীয়তা গুরুত্বপূর্ণ। অভিযোগের তথ্য সম্পূর্ণ গোপন রাখা হয় এবং কখনোই আপনার নিয়োগকর্তার সাথে শেয়ার করা হয় না বা আপনার আর্থিক পাসপোর্টে অন্তর্ভুক্ত করা হয় না।'
                  : 'Your privacy is important. Complaint information is kept confidential and is never shared with your employer or included in your financial passport.'}
              </p>
              <p className="text-xs text-secondary-text">
                {isBn
                  ? 'Your privacy is important. Complaint information is kept confidential and is never shared with your employer or included in your financial passport.'
                  : 'আপনার গোপনীয়তা গুরুত্বপূর্ণ। অভিযোগের তথ্য গোপন রাখা হয় এবং কখনোই নিয়োগকর্তা বা আর্থিক পাসপোর্টে প্রকাশ করা হয় না।'}
              </p>
            </div>
          </div>
        </section>

        {/* Confirmation View or Form Flow */}
        {submittedRecord ? (
          <section
            aria-live="polite"
            className="rounded-2xl border border-border-light bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="mx-auto max-w-2xl text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-soft-mint text-success-green">
                <CheckCircle className="h-9 w-9" />
              </div>

              <h2 className="text-2xl font-bold text-deep-navy">
                {isBn ? 'আপনার অভিযোগ নথিভুক্ত করা হয়েছে' : 'Your complaint has been documented'}
              </h2>
              <p className="mt-1 text-sm text-secondary-text">
                {isBn
                  ? 'Your complaint has been documented'
                  : 'আপনার অভিযোগ নথিভুক্ত করা হয়েছে'}
              </p>

              {/* Case Reference Badge */}
              <div className="mt-6 rounded-xl border border-primary-teal/30 bg-soft-mint/60 px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary-text">
                  {isBn ? 'কেস রেফারেন্স নম্বর' : 'Case Reference'}
                </p>
                <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-primary-teal">
                  {submittedRecord.caseRef}
                </p>
              </div>

              {/* Summary Details */}
              <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-border-light bg-neutral-bg p-4 text-left sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-secondary-text">
                    {isBn ? 'অভিযোগের ধরন' : 'Category'}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-deep-navy">
                    {isBn ? submittedRecord.categoryBn : submittedRecord.category}
                  </p>
                  <p className="text-xs text-secondary-text">
                    {isBn ? submittedRecord.category : submittedRecord.categoryBn}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-secondary-text">
                    {isBn ? 'ঘটনার তারিখ' : 'Date of Incident'}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-deep-navy">
                    {formatDate(submittedRecord.dateOfIncident)}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-secondary-text">
                    {isBn ? 'প্রতিবেদনের ধরন' : 'Reporting Preference'}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-deep-navy">
                    {submittedRecord.isAnonymous
                      ? isBn
                        ? 'বেনামী (Anonymous)'
                        : 'Anonymous'
                      : isBn
                        ? 'গোপনীয় (পরিচয়সহ)'
                        : 'Confidential (with my identity)'}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-secondary-text">
                    {isBn ? 'সংযুক্ত প্রমাণ' : 'Supporting Evidence'}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-deep-navy">
                    {submittedRecord.hasEvidence
                      ? evidenceFile?.name || (isBn ? 'সংযুক্ত করা হয়েছে' : 'Attached')
                      : isBn
                        ? 'কোনো ফাইল সংযুক্ত নয়'
                        : 'None attached'}
                  </p>
                </div>
              </div>

              {/* Important Demo Notice in Both Languages */}
              <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-left">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warning-amber" />
                  <div className="space-y-1 text-sm text-amber-950">
                    <p className="font-semibold">
                      {isBn ? 'গুরুত্বপূর্ণ বিজ্ঞপ্তি' : 'Important Notice'}
                    </p>
                    <p>
                      Demo submission only. Your complaint has not been transmitted to any organization.
                    </p>
                    <p className="text-amber-900">
                      শুধুমাত্র ডেমো জমা। আপনার অভিযোগ কোনো সংস্থার কাছে পাঠানো হয়নি।
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-teal px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-deep-navy"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{isBn ? 'আরেকটি অভিযোগ জমা দিন' : 'Submit Another Complaint'}</span>
              </button>
            </div>
          </section>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-8">
            {/* Step 1: Complaint Category Selection */}
            <section className="rounded-2xl border border-border-light bg-white p-6 shadow-xs">
              <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-deep-navy">
                    {isBn ? '১. অভিযোগের ধরন নির্বাচন করুন' : '1. Select Complaint Category'}
                  </h2>
                  <p className="text-sm text-secondary-text">
                    {isBn
                      ? 'আপনার পরিস্থিতির সাথে সবচেয়ে সামঞ্জস্যপূর্ণ ধরনটি বেছে নিন।'
                      : 'Choose the category that best describes your workplace concern.'}
                  </p>
                </div>
                {selectedCategory && (
                  <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-soft-mint px-3 py-1 text-xs font-medium text-primary-teal">
                    <CheckCircle className="h-3.5 w-3.5" />
                    {isBn ? selectedCategory.nameBn : selectedCategory.name}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {COMPLAINT_CATEGORIES.map((category) => {
                  const IconComponent = CATEGORY_ICON_MAP[category.icon] ?? MoreHorizontal;
                  const isSelected = selectedCategoryId === category.id;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleSelectCategory(category.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        'flex flex-col items-start rounded-xl border p-4 text-left transition-all',
                        isSelected
                          ? 'border-primary-teal bg-soft-mint ring-2 ring-primary-teal/20 shadow-xs'
                          : 'border-border-light bg-white hover:border-primary-teal/50 hover:bg-neutral-bg'
                      )}
                    >
                      <div
                        className={cn(
                          'mb-3 flex h-10 w-10 items-center justify-center rounded-lg transition-colors',
                          isSelected
                            ? 'bg-primary-teal text-white'
                            : 'bg-neutral-bg text-deep-navy'
                        )}
                      >
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="text-sm font-semibold text-deep-navy">
                        {isBn ? category.nameBn : category.name}
                      </span>
                      <span className="mt-1 text-xs text-secondary-text">
                        {isBn ? category.name : category.nameBn}
                      </span>
                    </button>
                  );
                })}
              </div>

              {errors.category && (
                <p className="mt-3 flex items-center gap-1.5 text-sm font-medium text-error-red">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errors.category}</span>
                </p>
              )}
            </section>

            {/* Step 2: Complaint Form (shown after category selection) */}
            {selectedCategory ? (
              <section className="rounded-2xl border border-border-light bg-white p-6 shadow-xs space-y-6">
                <div className="border-b border-border-light pb-4">
                  <h2 className="text-lg font-semibold text-deep-navy">
                    {isBn ? '২. অভিযোগের বিবরণ লিখুন' : '2. Document Incident Details'}
                  </h2>
                  <p className="mt-0.5 text-sm text-secondary-text">
                    {isBn
                      ? `নির্বাচিত ধরন: ${selectedCategory.nameBn} (${selectedCategory.name})`
                      : `Selected category: ${selectedCategory.name} (${selectedCategory.nameBn})`}
                  </p>
                </div>

                {/* Description */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label
                      htmlFor="complaint-description"
                      className="text-sm font-medium text-deep-navy"
                    >
                      {isBn ? 'ঘটনার বিস্তারিত বিবরণ *' : 'Incident Description *'}
                    </label>
                    <span
                      className={cn(
                        'text-xs font-medium',
                        description.trim().length >= 20
                          ? 'text-success-green'
                          : 'text-secondary-text'
                      )}
                    >
                      {description.trim().length} / 20 {isBn ? 'সর্বনিম্ন অক্ষর' : 'min chars'}
                    </span>
                  </div>
                  <textarea
                    id="complaint-description"
                    rows={5}
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (errors.description) {
                        setErrors((prev) => ({ ...prev, description: undefined }));
                      }
                    }}
                    placeholder={
                      isBn
                        ? 'কী ঘটেছে, কারা জড়িত ছিলেন এবং কোনো সহায়ক তথ্য থাকলে বিস্তারিত লিখুন (কমপক্ষে ২০ অক্ষর)...'
                        : 'Describe what happened, relevant dates or shifts, and any details you want documented (minimum 20 characters)...'
                    }
                    className={cn(
                      'w-full rounded-xl border bg-white px-4 py-3 text-sm text-primary-text placeholder:text-secondary-text/70 focus:outline-none focus:ring-2',
                      errors.description
                        ? 'border-error-red focus:border-error-red focus:ring-error-red/20'
                        : 'border-border-light focus:border-primary-teal focus:ring-primary-teal/20'
                    )}
                  />
                  {errors.description && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error-red">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.description}</span>
                    </p>
                  )}
                </div>

                {/* Date of Incident */}
                <div className="max-w-sm">
                  <label
                    htmlFor="incident-date"
                    className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-deep-navy"
                  >
                    <Calendar className="h-4 w-4 text-primary-teal" />
                    <span>{isBn ? 'ঘটনার তারিখ *' : 'Date of Incident *'}</span>
                  </label>
                  <input
                    id="incident-date"
                    type="date"
                    value={dateOfIncident}
                    onChange={(e) => {
                      setDateOfIncident(e.target.value);
                      if (errors.dateOfIncident) {
                        setErrors((prev) => ({ ...prev, dateOfIncident: undefined }));
                      }
                    }}
                    className={cn(
                      'w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-primary-text focus:outline-none focus:ring-2',
                      errors.dateOfIncident
                        ? 'border-error-red focus:border-error-red focus:ring-error-red/20'
                        : 'border-border-light focus:border-primary-teal focus:ring-primary-teal/20'
                    )}
                  />
                  {errors.dateOfIncident && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error-red">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.dateOfIncident}</span>
                    </p>
                  )}
                </div>

                {/* Optional Evidence Upload */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-deep-navy">
                    {isBn
                      ? 'প্রমাণ সংযুক্ত করুন (ঐচ্ছিক)'
                      : 'Optional Evidence Upload'}
                  </label>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                    }}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    className={cn(
                      'cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-colors',
                      isDragging
                        ? 'border-primary-teal bg-soft-mint/70'
                        : 'border-border-light bg-neutral-bg hover:border-primary-teal/60 hover:bg-soft-mint/30'
                    )}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      accept="image/*,.pdf,.doc,.docx"
                      onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                    />
                    {evidenceFile ? (
                      <div className="flex flex-col items-center justify-center gap-2 sm:flex-row">
                        <div className="flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-sm font-medium text-deep-navy shadow-xs">
                          <FileText className="h-4 w-4 text-primary-teal" />
                          <span className="max-w-[240px] truncate">{evidenceFile.name}</span>
                          <span className="text-xs text-secondary-text">
                            ({(evidenceFile.size / 1024).toFixed(1)} KB)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEvidenceFile(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-error-red hover:bg-red-50"
                        >
                          <X className="h-3.5 w-3.5" />
                          <span>{isBn ? 'সরান' : 'Remove'}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary-teal shadow-xs">
                          <Upload className="h-5 w-5" />
                        </div>
                        <p className="text-sm font-medium text-deep-navy">
                          {isBn
                            ? 'ফাইল টেনে এনে ছাড়ুন অথবা বেছে নিতে ক্লিক করুন'
                            : 'Drag and drop a file here, or click to select'}
                        </p>
                        <p className="text-xs text-secondary-text">
                          {isBn
                            ? 'পে স্লিপের ছবি, বার্তার স্ক্রিনশট বা নথি (শুধুমাত্র UI ডেমো)'
                            : 'Pay slip photo, message screenshot, or document (UI demo only)'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Reporting Preference */}
                <div>
                  <span className="mb-2 block text-sm font-medium text-deep-navy">
                    {isBn ? 'প্রতিবেদনের পছন্দ' : 'Reporting Preference'}
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <label
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all',
                        reportingPreference === 'anonymous'
                          ? 'border-primary-teal bg-soft-mint/60 ring-2 ring-primary-teal/15'
                          : 'border-border-light bg-white hover:border-primary-teal/40'
                      )}
                    >
                      <input
                        type="radio"
                        name="reportingPreference"
                        value="anonymous"
                        checked={reportingPreference === 'anonymous'}
                        onChange={() => setReportingPreference('anonymous')}
                        className="mt-1 h-4 w-4 accent-primary-teal"
                      />
                      <div>
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-deep-navy">
                          <EyeOff className="h-4 w-4 text-primary-teal" />
                          <span>{isBn ? 'বেনামী (Anonymous)' : 'Anonymous'}</span>
                        </div>
                        <p className="mt-1 text-xs text-secondary-text">
                          {isBn
                            ? 'আপনার নাম বা কর্মী আইডি সংযুক্ত করা হবে না।'
                            : 'Your name and worker ID are omitted from this record.'}
                        </p>
                      </div>
                    </label>

                    <label
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-all',
                        reportingPreference === 'confidential'
                          ? 'border-primary-teal bg-soft-mint/60 ring-2 ring-primary-teal/15'
                          : 'border-border-light bg-white hover:border-primary-teal/40'
                      )}
                    >
                      <input
                        type="radio"
                        name="reportingPreference"
                        value="confidential"
                        checked={reportingPreference === 'confidential'}
                        onChange={() => setReportingPreference('confidential')}
                        className="mt-1 h-4 w-4 accent-primary-teal"
                      />
                      <div>
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-deep-navy">
                          <UserCheck className="h-4 w-4 text-primary-teal" />
                          <span>
                            {isBn
                              ? 'গোপনীয় (আমার পরিচয়সহ)'
                              : 'Confidential (with my identity)'}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-secondary-text">
                          {isBn
                            ? 'আপনার পরিচয় গোপন রেখে শুধুমাত্র অনুমোদিত ফলো-আপের জন্য সংরক্ষিত থাকবে।'
                            : 'Your identity stays confidential and protected for follow-up support only.'}
                        </p>
                      </div>
                    </label>
                  </div>

                  {/* Privacy explanation text */}
                  <div className="mt-3 flex items-start gap-2.5 rounded-xl bg-neutral-bg px-4 py-3 text-xs leading-relaxed text-secondary-text">
                    <Shield className="mt-0.5 h-4 w-4 shrink-0 text-primary-teal" />
                    <p>
                      {reportingPreference === 'anonymous'
                        ? isBn
                          ? 'বেনামী মোড নির্বাচিত: আপনি নিজের পরিচয়ের কোনো তথ্য ছাড়াই ঘটনাটি নথিভুক্ত করছেন। এই রেকর্ড কখনোই আপনার আর্থিক পাসপোর্ট বা নিয়োগকর্তার ড্যাশবোর্ডে যুক্ত হবে না।'
                          : 'Anonymous mode selected: No personal identity is attached to this entry. Complaint records remain isolated from your Financial Passport and are never visible to employers or financial partners.'
                        : isBn
                          ? 'গোপনীয় মোড নির্বাচিত: আপনার পরিচয় অনুমোদিত শ্রমিক-সহায়তা দলের জন্য এনক্রিপ্টেড ও সীমাবদ্ধ থাকবে এবং কখনোই নিয়োগকর্তা বা আর্থিক অংশীদারদের সাথে শেয়ার করা হবে না।'
                          : 'Confidential mode selected: In a production deployment, your identity would only be accessible to authorized worker-support caseworkers with your explicit consent — never to employers or financial institutions.'}
                    </p>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-border-light pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-secondary-text">
                    {isBn
                      ? 'জমা দেওয়ার পর একটি অনন্য কেস রেফারেন্স নম্বর তৈরি হবে।'
                      : 'A unique case reference number will be generated upon submission.'}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-teal px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-deep-navy"
                  >
                    <Shield className="h-4 w-4" />
                    <span>{isBn ? 'অভিযোগ জমা দিন' : 'Submit Complaint'}</span>
                  </button>
                </div>
              </section>
            ) : (
              <div className="rounded-2xl border border-dashed border-border-light bg-white/70 p-8 text-center">
                <p className="text-sm font-medium text-secondary-text">
                  {isBn
                    ? 'অভিযোগের ফর্ম খুলতে অনুগ্রহ করে উপরে একটি অভিযোগের ধরন নির্বাচন করুন।'
                    : 'Select a complaint category above to open the confidential documentation form.'}
                </p>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
