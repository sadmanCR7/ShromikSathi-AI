// ShromikSathi AI - Type Definitions

export interface WorkerProfile {
  id: string;
  name: string;
  nameBn: string;
  employeeId: string;
  factory: string;
  factoryBn: string;
  designation: string;
  designationBn: string;
  joiningDate: string;
  section: string;
  sectionBn: string;
  avatar?: string;
  phone: string;
  mfsProvider: string;
  mfsAccount: string;
}

export interface SalaryRecord {
  id: string;
  month: string;
  year: number;
  basicSalary: number;
  houseRent: number;
  medical: number;
  transport: number;
  overtimePayment: number;
  bonus: number;
  otherDeductions: number;
  netSalary: number;
  amountReceived: number;
  status: 'verified' | 'discrepancy' | 'pending';
  payDate: string;
}

export interface OvertimeRecord {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  breakMinutes: number;
  regularHours: number;
  overtimeHours: number;
  overtimeAmountReceived: number;
  status: 'matched' | 'discrepancy' | 'pending';
}

export interface WageAnalysisResult {
  basicSalary: number;
  houseRent: number;
  medical: number;
  transport: number;
  overtimePayment: number;
  bonus: number;
  otherDeductions: number;
  expectedNetSalary: number;
  actualAmountReceived: number;
  difference: number;
  status: 'match' | 'discrepancy';
  discrepancyItems: DiscrepancyItem[];
}

export interface DiscrepancyItem {
  field: string;
  fieldBn: string;
  expected: number;
  actual: number;
  difference: number;
  note: string;
  noteBn: string;
}

export interface FinancialPassport {
  workerId: string;
  completionPercentage: number;
  sections: PassportSection[];
  incomeHistory: MonthlyIncome[];
  readinessScore: 'low' | 'medium' | 'high';
}

export interface PassportSection {
  id: string;
  name: string;
  nameBn: string;
  status: 'complete' | 'partial' | 'missing';
  details: string;
  detailsBn: string;
}

export interface MonthlyIncome {
  month: string;
  year: number;
  amount: number;
  overtime: number;
  total: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  textBn?: string;
  timestamp: string;
  sources?: string[];
}

export interface SuggestedQuestion {
  text: string;
  textBn: string;
  category: string;
}

export interface ComplaintRecord {
  id: string;
  caseRef: string;
  category: string;
  categoryBn: string;
  description: string;
  dateOfIncident: string;
  submittedAt: string;
  isAnonymous: boolean;
  status: 'submitted' | 'under-review' | 'resolved';
  hasEvidence: boolean;
}

export interface ComplaintCategory {
  id: string;
  name: string;
  nameBn: string;
  icon: string;
}

export interface PartnerStats {
  totalWorkers: number;
  activeProfiles: number;
  consentedShares: number;
  verifiedIncomes: number;
  avgMonthlyIncome: number;
  completionRate: number;
}

export interface ConsentedProfile {
  workerId: string;
  name: string;
  employmentMonths: number;
  avgMonthlyIncome: number;
  incomeConsistency: 'stable' | 'variable' | 'irregular';
  documentCompleteness: number;
  consentDate: string;
  status: 'active' | 'expired' | 'revoked';
}

export type Language = 'en' | 'bn';

export interface NavItem {
  href: string;
  label: string;
  labelBn: string;
  icon: string;
  description?: string;
  descriptionBn?: string;
}
