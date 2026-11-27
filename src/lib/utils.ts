import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}

export function formatCurrencyCompact(amount: number): string {
  if (amount >= 100000) {
    return `৳${(amount / 100000).toFixed(1)}L`;
  }
  if (amount >= 1000) {
    return `৳${(amount / 1000).toFixed(1)}K`;
  }
  return `৳${amount}`;
}

export function generateCaseRef(): string {
  const prefix = 'SS';
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `${prefix}-${year}-${random}`;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'verified':
    case 'matched':
    case 'complete':
    case 'active':
    case 'resolved':
    case 'match':
      return 'text-emerald-600 bg-emerald-50';
    case 'discrepancy':
    case 'variable':
    case 'expired':
      return 'text-amber-600 bg-amber-50';
    case 'pending':
    case 'partial':
    case 'irregular':
    case 'under-review':
      return 'text-blue-600 bg-blue-50';
    case 'missing':
    case 'revoked':
      return 'text-red-600 bg-red-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
}

export function getStatusLabel(status: string, lang: 'en' | 'bn' = 'en'): string {
  const labels: Record<string, { en: string; bn: string }> = {
    verified: { en: 'Verified', bn: 'যাচাইকৃত' },
    matched: { en: 'Matched', bn: 'মিলেছে' },
    complete: { en: 'Complete', bn: 'সম্পূর্ণ' },
    active: { en: 'Active', bn: 'সক্রিয়' },
    resolved: { en: 'Resolved', bn: 'সমাধান হয়েছে' },
    match: { en: 'Match', bn: 'মিলেছে' },
    discrepancy: { en: 'Discrepancy', bn: 'অমিল' },
    variable: { en: 'Variable', bn: 'পরিবর্তনশীল' },
    expired: { en: 'Expired', bn: 'মেয়াদোত্তীর্ণ' },
    pending: { en: 'Pending', bn: 'মুলতুবি' },
    partial: { en: 'Partial', bn: 'আংশিক' },
    irregular: { en: 'Irregular', bn: 'অনিয়মিত' },
    'under-review': { en: 'Under Review', bn: 'পর্যালোচনাধীন' },
    missing: { en: 'Missing', bn: 'অনুপস্থিত' },
    revoked: { en: 'Revoked', bn: 'প্রত্যাহার' },
    submitted: { en: 'Submitted', bn: 'জমা দেওয়া হয়েছে' },
  };
  return labels[status]?.[lang] || status;
}
