import {
  WorkerProfile,
  SalaryRecord,
  OvertimeRecord,
  WageAnalysisResult,
  FinancialPassport,
  PartnerStats,
  ConsentedProfile,
  MonthlyIncome,
} from '@/types';

// Demo Worker Profile
export const demoWorker: WorkerProfile = {
  id: 'W-2024-0847',
  name: 'Fatema Akter',
  nameBn: 'ফাতেমা আক্তার',
  employeeId: 'EMP-GF-2847',
  factory: 'Green Fashion Ltd.',
  factoryBn: 'গ্রীন ফ্যাশন লিমিটেড',
  designation: 'Senior Sewing Operator',
  designationBn: 'সিনিয়র সেলাই অপারেটর',
  joiningDate: '2021-03-15',
  section: 'Sewing — Line 7',
  sectionBn: 'সেলাই — লাইন ৭',
  phone: '01XXXXXXXXX',
  mfsProvider: 'bKash',
  mfsAccount: '01XXXXXXXXX',
};

// Demo Salary Records (last 6 months)
export const demoSalaryRecords: SalaryRecord[] = [
  {
    id: 'SAL-001',
    month: 'October',
    year: 2026,
    basicSalary: 12500,
    houseRent: 6250,
    medical: 1250,
    transport: 800,
    overtimePayment: 3200,
    bonus: 0,
    otherDeductions: 500,
    netSalary: 23500,
    amountReceived: 23500,
    status: 'verified',
    payDate: '2026-11-05',
  },
  {
    id: 'SAL-002',
    month: 'September',
    year: 2026,
    basicSalary: 12500,
    houseRent: 6250,
    medical: 1250,
    transport: 800,
    overtimePayment: 2800,
    bonus: 0,
    otherDeductions: 500,
    netSalary: 23100,
    amountReceived: 22600,
    status: 'discrepancy',
    payDate: '2026-10-05',
  },
  {
    id: 'SAL-003',
    month: 'August',
    year: 2026,
    basicSalary: 12500,
    houseRent: 6250,
    medical: 1250,
    transport: 800,
    overtimePayment: 3600,
    bonus: 0,
    otherDeductions: 500,
    netSalary: 23900,
    amountReceived: 23900,
    status: 'verified',
    payDate: '2026-09-05',
  },
  {
    id: 'SAL-004',
    month: 'July',
    year: 2026,
    basicSalary: 12500,
    houseRent: 6250,
    medical: 1250,
    transport: 800,
    overtimePayment: 2400,
    bonus: 12500,
    otherDeductions: 500,
    netSalary: 35200,
    amountReceived: 35200,
    status: 'verified',
    payDate: '2026-08-05',
  },
  {
    id: 'SAL-005',
    month: 'June',
    year: 2026,
    basicSalary: 12500,
    houseRent: 6250,
    medical: 1250,
    transport: 800,
    overtimePayment: 3000,
    bonus: 0,
    otherDeductions: 500,
    netSalary: 23300,
    amountReceived: 23300,
    status: 'verified',
    payDate: '2026-07-05',
  },
  {
    id: 'SAL-006',
    month: 'May',
    year: 2026,
    basicSalary: 12500,
    houseRent: 6250,
    medical: 1250,
    transport: 800,
    overtimePayment: 0,
    bonus: 0,
    otherDeductions: 500,
    netSalary: 20300,
    amountReceived: 20300,
    status: 'pending',
    payDate: '2026-06-05',
  },
];

// Demo Overtime Records
export const demoOvertimeRecords: OvertimeRecord[] = [
  { id: 'OT-001', date: '2026-11-01', startTime: '08:00', endTime: '20:00', breakMinutes: 60, regularHours: 8, overtimeHours: 3, overtimeAmountReceived: 450, status: 'matched' },
  { id: 'OT-002', date: '2026-11-02', startTime: '08:00', endTime: '19:00', breakMinutes: 60, regularHours: 8, overtimeHours: 2, overtimeAmountReceived: 300, status: 'matched' },
  { id: 'OT-003', date: '2026-11-03', startTime: '08:00', endTime: '21:00', breakMinutes: 60, regularHours: 8, overtimeHours: 4, overtimeAmountReceived: 480, status: 'discrepancy' },
  { id: 'OT-004', date: '2026-11-04', startTime: '08:00', endTime: '18:00', breakMinutes: 60, regularHours: 8, overtimeHours: 1, overtimeAmountReceived: 150, status: 'matched' },
  { id: 'OT-005', date: '2026-11-05', startTime: '08:00', endTime: '20:00', breakMinutes: 60, regularHours: 8, overtimeHours: 3, overtimeAmountReceived: 450, status: 'matched' },
  { id: 'OT-006', date: '2026-11-06', startTime: '08:00', endTime: '17:00', breakMinutes: 60, regularHours: 8, overtimeHours: 0, overtimeAmountReceived: 0, status: 'matched' },
  { id: 'OT-007', date: '2026-11-07', startTime: '08:00', endTime: '21:00', breakMinutes: 60, regularHours: 8, overtimeHours: 4, overtimeAmountReceived: 500, status: 'discrepancy' },
  { id: 'OT-008', date: '2026-11-08', startTime: '08:00', endTime: '19:30', breakMinutes: 60, regularHours: 8, overtimeHours: 2.5, overtimeAmountReceived: 375, status: 'pending' },
];

// Demo Wage Analysis Result
export const demoWageAnalysis: WageAnalysisResult = {
  basicSalary: 12500,
  houseRent: 6250,
  medical: 1250,
  transport: 800,
  overtimePayment: 2800,
  bonus: 0,
  otherDeductions: 500,
  expectedNetSalary: 23100,
  actualAmountReceived: 22600,
  difference: 500,
  status: 'discrepancy',
  discrepancyItems: [
    {
      field: 'Overtime Payment',
      fieldBn: 'ওভারটাইম পেমেন্ট',
      expected: 2800,
      actual: 2300,
      difference: 500,
      note: 'Overtime payment appears to be ৳500 less than expected based on recorded hours. Review recommended.',
      noteBn: 'রেকর্ডকৃত ঘণ্টার ভিত্তিতে ওভারটাইম পেমেন্ট প্রত্যাশিতের চেয়ে ৳৫০০ কম বলে মনে হচ্ছে। পর্যালোচনা করার পরামর্শ দেওয়া হচ্ছে।',
    },
  ],
};

// Demo Financial Passport
export const demoFinancialPassport: FinancialPassport = {
  workerId: 'W-2024-0847',
  completionPercentage: 72,
  sections: [
    { id: 'employment', name: 'Employment Information', nameBn: 'কর্মসংস্থান তথ্য', status: 'complete', details: 'All employment details documented', detailsBn: 'সকল কর্মসংস্থান বিবরণ নথিভুক্ত' },
    { id: 'salary', name: 'Salary Records', nameBn: 'বেতন রেকর্ড', status: 'partial', details: '5 of 6 months documented', detailsBn: '৬ মাসের মধ্যে ৫ মাস নথিভুক্ত' },
    { id: 'overtime', name: 'Overtime History', nameBn: 'ওভারটাইম ইতিহাস', status: 'complete', details: 'Overtime records available', detailsBn: 'ওভারটাইম রেকর্ড পাওয়া যায়' },
    { id: 'payment', name: 'Payment Records', nameBn: 'পেমেন্ট রেকর্ড', status: 'partial', details: 'Partially documented via MFS records', detailsBn: 'MFS রেকর্ডের মাধ্যমে আংশিকভাবে নথিভুক্ত' },
    { id: 'documents', name: 'Employment Documents', nameBn: 'কর্মসংস্থান নথি', status: 'missing', details: 'Appointment letter not uploaded', detailsBn: 'নিয়োগপত্র আপলোড করা হয়নি' },
    { id: 'identity', name: 'Identity Verification', nameBn: 'পরিচয় যাচাই', status: 'complete', details: 'NID verified', detailsBn: 'NID যাচাই করা হয়েছে' },
  ],
  incomeHistory: [
    { month: 'May', year: 2026, amount: 20300, overtime: 0, total: 20300 },
    { month: 'June', year: 2026, amount: 20300, overtime: 3000, total: 23300 },
    { month: 'July', year: 2026, amount: 20300, overtime: 2400, total: 35200 },
    { month: 'August', year: 2026, amount: 20300, overtime: 3600, total: 23900 },
    { month: 'September', year: 2026, amount: 20300, overtime: 2800, total: 23100 },
    { month: 'October', year: 2026, amount: 20300, overtime: 3200, total: 23500 },
  ],
  readinessScore: 'medium',
};

// Demo monthly earnings chart data
export const demoMonthlyEarnings: MonthlyIncome[] = [
  { month: 'May', year: 2026, amount: 20300, overtime: 0, total: 20300 },
  { month: 'Jun', year: 2026, amount: 20300, overtime: 3000, total: 23300 },
  { month: 'Jul', year: 2026, amount: 32800, overtime: 2400, total: 35200 },
  { month: 'Aug', year: 2026, amount: 20300, overtime: 3600, total: 23900 },
  { month: 'Sep', year: 2026, amount: 20300, overtime: 2800, total: 23100 },
  { month: 'Oct', year: 2026, amount: 20300, overtime: 3200, total: 23500 },
];

// Demo Partner Stats
export const demoPartnerStats: PartnerStats = {
  totalWorkers: 2847,
  activeProfiles: 1923,
  consentedShares: 847,
  verifiedIncomes: 1456,
  avgMonthlyIncome: 22800,
  completionRate: 68,
};

// Demo Consented Profiles for Partner Dashboard
export const demoConsentedProfiles: ConsentedProfile[] = [
  { workerId: 'W-2024-0847', name: 'Fatema A.', employmentMonths: 42, avgMonthlyIncome: 23200, incomeConsistency: 'stable', documentCompleteness: 72, consentDate: '2026-10-15', status: 'active' },
  { workerId: 'W-2024-1203', name: 'Rahim M.', employmentMonths: 36, avgMonthlyIncome: 21500, incomeConsistency: 'stable', documentCompleteness: 85, consentDate: '2026-10-20', status: 'active' },
  { workerId: 'W-2024-0592', name: 'Nasima B.', employmentMonths: 18, avgMonthlyIncome: 19800, incomeConsistency: 'variable', documentCompleteness: 60, consentDate: '2026-09-28', status: 'active' },
  { workerId: 'W-2024-1567', name: 'Kamal H.', employmentMonths: 54, avgMonthlyIncome: 24100, incomeConsistency: 'stable', documentCompleteness: 91, consentDate: '2026-10-10', status: 'active' },
  { workerId: 'W-2024-0934', name: 'Shirin K.', employmentMonths: 24, avgMonthlyIncome: 20200, incomeConsistency: 'irregular', documentCompleteness: 45, consentDate: '2026-08-15', status: 'expired' },
];

// Demo partner monthly income trend
export const demoPartnerIncomeTrend = [
  { month: 'May', avgIncome: 20100, profiles: 780 },
  { month: 'Jun', avgIncome: 21400, profiles: 810 },
  { month: 'Jul', avgIncome: 23800, profiles: 825 },
  { month: 'Aug', avgIncome: 22200, profiles: 830 },
  { month: 'Sep', avgIncome: 22600, profiles: 840 },
  { month: 'Oct', avgIncome: 22800, profiles: 847 },
];
