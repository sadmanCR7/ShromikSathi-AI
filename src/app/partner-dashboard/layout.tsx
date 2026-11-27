import React from 'react';
import type { Metadata } from 'next';
import DashboardLayout from '@/components/layout/DashboardLayout';

export const metadata: Metadata = {
  title: 'Partner Dashboard | ShromikSathi AI',
  description: 'Institutional demonstration interface for participating banks, microfinance institutions, and MFS partners.',
};

export default function PartnerDashboardLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
