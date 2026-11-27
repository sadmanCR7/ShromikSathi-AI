// ShromikSathi AI - Constants

export const COLORS = {
  deepNavy: '#142B3B',
  primaryTeal: '#0F766E',
  softMint: '#E8F5F1',
  neutralBg: '#F7F9FA',
  white: '#FFFFFF',
  warningAmber: '#D97706',
  errorRed: '#DC2626',
  primaryText: '#172B3A',
  secondaryText: '#64748B',
  successGreen: '#059669',
  lightTeal: '#CCFBF1',
  borderLight: '#E2E8F0',
} as const;

export const APP_NAME = 'ShromikSathi AI';
export const APP_NAME_BN = 'শ্রমিকসাথী AI';
export const TAGLINE = 'Know Your Wages. Verify Your Work. Secure Your Financial Future.';
export const TAGLINE_BN = 'আপনার মজুরি জানুন। আপনার কাজ যাচাই করুন। আপনার আর্থিক ভবিষ্যৎ সুরক্ষিত করুন।';
export const CURRENCY = '৳';
export const CURRENCY_NAME = 'BDT';

export const NAV_ITEMS = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    labelBn: 'ড্যাশবোর্ড',
    icon: 'LayoutDashboard',
  },
  {
    href: '/wage-check',
    label: 'Wage Analyzer',
    labelBn: 'মজুরি বিশ্লেষক',
    icon: 'ScanSearch',
  },
  {
    href: '/overtime',
    label: 'Overtime Tracker',
    labelBn: 'ওভারটাইম ট্র্যাকার',
    icon: 'Clock',
  },
  {
    href: '/financial-passport',
    label: 'Financial Passport',
    labelBn: 'আর্থিক পাসপোর্ট',
    icon: 'CreditCard',
  },
  {
    href: '/rights-assistant',
    label: 'Rights Assistant',
    labelBn: 'অধিকার সহায়ক',
    icon: 'Scale',
  },
  {
    href: '/complaints',
    label: 'Complaints',
    labelBn: 'অভিযোগ',
    icon: 'ShieldAlert',
  },
  {
    href: '/partner-dashboard',
    label: 'Partner Dashboard',
    labelBn: 'পার্টনার ড্যাশবোর্ড',
    icon: 'Building2',
  },
] as const;

export const COMPLAINT_CATEGORIES = [
  { id: 'unpaid-wages', name: 'Unpaid or Delayed Wages', nameBn: 'অপরিশোধিত বা বিলম্বিত মজুরি', icon: 'Banknote' },
  { id: 'overtime-dispute', name: 'Overtime Payment Disputes', nameBn: 'ওভারটাইম পেমেন্ট বিরোধ', icon: 'Clock' },
  { id: 'unfair-deductions', name: 'Unfair Deductions', nameBn: 'অন্যায় কর্তন', icon: 'MinusCircle' },
  { id: 'discrimination', name: 'Workplace Discrimination', nameBn: 'কর্মক্ষেত্রে বৈষম্য', icon: 'Users' },
  { id: 'harassment', name: 'Harassment', nameBn: 'হয়রানি', icon: 'AlertTriangle' },
  { id: 'safety', name: 'Workplace Safety Concerns', nameBn: 'কর্মক্ষেত্রে নিরাপত্তা উদ্বেগ', icon: 'HardHat' },
  { id: 'termination', name: 'Unexplained Termination', nameBn: 'অব্যাখ্যাত চাকরিচ্যুতি', icon: 'UserX' },
  { id: 'other', name: 'Other Employment Concerns', nameBn: 'অন্যান্য কর্মসংস্থান সংক্রান্ত উদ্বেগ', icon: 'MoreHorizontal' },
] as const;

export const SDG_TARGETS = {
  primary: {
    number: '8.8',
    title: 'Labour Rights and Safe Working Environments',
    titleBn: 'শ্রম অধিকার এবং নিরাপদ কর্মপরিবেশ',
    description: 'Protect labour rights and promote safe and secure working environments for all workers, particularly women migrant workers and those in precarious employment.',
    descriptionBn: 'সকল শ্রমিকের শ্রম অধিকার রক্ষা করুন এবং নিরাপদ ও সুরক্ষিত কর্মপরিবেশ প্রচার করুন, বিশেষ করে নারী অভিবাসী ও অনিয়মিত শ্রমিকদের জন্য।',
    indicator: 'SDG 8.8.1 & 8.8.2 — Compliance with labour rights and safe, secure, transparent working conditions for industrial workers.',
    indicatorBn: 'SDG ৮.৮.১ ও ৮.৮.২ — শ্রমিক অধিকার সংরক্ষণ এবং শিল্প শ্রমিকদের জন্য নিরাপদ, সুরক্ষিত ও স্বচ্ছ কর্মপরিবেশের নিয়ম মান্যতা।',
  },
  supporting: [
    {
      number: '8.10',
      title: 'Access to Banking, Insurance and Financial Services',
      titleBn: 'ব্যাংকিং, বীমা এবং আর্থিক সেবায় প্রবেশাধিকার',
      description: 'Strengthen domestic financial institutions to expand access to banking, insurance, and formal financial services for all.',
      descriptionBn: 'সকলের জন্য ব্যাংকিং, বীমা এবং আনুষ্ঠানিক আর্থিক সেবায় প্রবেশাধিকার প্রসারণে আর্থিক প্রতিষ্ঠানের সক্ষমতা জোরদার করুন।',
      indicator: 'SDG 8.10.2 — Adults with an account at a financial institution or mobile-money-service provider.',
    },
    {
      number: '8.5',
      title: 'Decent Work and Equal Pay',
      titleBn: 'শোভন কাজ এবং সমান বেতন',
      description: 'Achieve full and productive employment and decent work for all, including equal pay for work of equal value.',
      descriptionBn: 'সমান মূল্যের কাজের জন্য সমান বেতনসহ সকলের জন্য পূর্ণ ও উৎপাদনশীল কর্মসংস্থান এবং শোভন কাজ অর্জন করুন।',
    },
  ],
} as const;
