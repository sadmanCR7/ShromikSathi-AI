import React from 'react';
import type { Metadata } from 'next';
import DashboardLayout from '@/components/layout/DashboardLayout';

export const metadata: Metadata = {
  title: 'Worker Financial Passport | ShromikSathi AI',
  description: 'Verified income identity and portable financial profile for low-income garment workers.',
};

export default function FinancialPassportLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
