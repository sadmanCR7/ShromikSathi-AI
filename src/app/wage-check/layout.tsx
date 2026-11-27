import React from 'react';
import type { Metadata } from 'next';
import DashboardLayout from '@/components/layout/DashboardLayout';

export const metadata: Metadata = {
  title: 'AI Wage Analyzer | ShromikSathi AI',
  description: 'Upload salary slips, inspect extracted components, and detect wage payment discrepancies.',
};

export default function WageCheckLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
