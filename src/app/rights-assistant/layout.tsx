import React from 'react';
import type { Metadata } from 'next';
import DashboardLayout from '@/components/layout/DashboardLayout';

export const metadata: Metadata = {
  title: 'AI Workplace Rights Assistant | ShromikSathi AI',
  description: 'Bilingual legal and workplace rights guidance grounded in Bangladesh labour standards.',
};

export default function RightsAssistantLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
