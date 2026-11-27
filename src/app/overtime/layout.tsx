import React from 'react';
import type { Metadata } from 'next';
import DashboardLayout from '@/components/layout/DashboardLayout';

export const metadata: Metadata = {
  title: 'Fair Overtime Tracker | ShromikSathi AI',
  description: 'Log and track daily working hours, calculate fair overtime pay, and reconcile with pay slips.',
};

export default function OvertimeLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
