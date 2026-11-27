import React from 'react';
import type { Metadata } from 'next';
import DashboardLayout from '@/components/layout/DashboardLayout';

export const metadata: Metadata = {
  title: 'Confidential Complaint Documentation | ShromikSathi AI',
  description: 'Document workplace grievances safely, anonymously, and with worker-first privacy protection.',
};

export default function ComplaintsLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
