# ShromikSathi AI

> **"Know Your Wages. Verify Your Work. Secure Your Financial Future."**

**ShromikSathi AI** is a worker-first financial identity, wage transparency, and financial inclusion platform designed for Bangladesh's Ready-Made Garment (RMG) workers. The prototype is live at : https://shromiksathi-ai.vercel.app

Developed for **Aethermind 2026 — National Innovation Challenge**, organized by BRAC University Computer Club (BUCC).

---

## 1. Overview & Problem Statement

Bangladesh's garment sector employs over 4 million workers, predominantly women, generating the majority of the nation's export earnings. However, RMG workers face significant systemic challenges in the formal financial ecosystem:

- **Fragmented Income Records**: Salary slips are often physical, easily damaged, or not systematically archived, leaving workers without portable proof of steady earnings.
- **Wage & Overtime Calculation Confusion**: Complex allowances, deduction rules, and overtime hour tracking lead to discrepancies that workers cannot easily verify independently.
- **Financial Exclusion**: Regulated financial institutions (banks, MFIs, NBFCs) require formal income documentation to extend low-interest credit, micro-insurance, and savings products. Without documented proof, workers remain trapped in predatory informal lending cycles.
- **Workplace Concerns**: Workers lack safe, confidential channels to document grievances without fear of employer retaliation.

### The Solution: Worker Financial Passport

ShromikSathi AI bridges this gap through an innovative **Worker Financial Passport**:
- Digitally organizes verified pay slips, shift records, and overtime tracking into a standardized, portable income profile.
- Empowers workers to share their verified income records with regulated financial institutions via explicit, granular consent.
- Provides accessible, bilingual (English & Bangla) wage verification tools and workplace rights guidance.

---

## 2. Competition Context & Phase 1 Constraints

- **Competition**: Aethermind 2026 National Innovation Challenge
- **Category**: **Fintech / Microfinance and Financial Inclusion**
- **Primary Target Audience**: RMG workers in Bangladesh, low-income earners, and unbanked/underbanked wage laborers.
- **Secondary Stakeholders**: Regulated commercial banks, MFIs, MFS operators (bKash, Nagad), and worker-support organizations.

### Phase 1 Rulebook Compliance

In strict compliance with the **Round 1 Preliminary Submission** guidelines:
- **Frontend-Only Prototype**: All application actions, wage extractions, and overtime entries operate strictly using client-side React state and local mock datasets.
- **No Backend / External APIs**: No server databases, backend services, or live API keys are connected.
- **Simulated AI Processing**: The wage analysis document scanner, workplace rights assistant, and overtime reconciliation engines are clearly labeled as interactive prototypes demonstrating planned workflows.
- **No Real PII Transmission**: Consent sharing and complaint submissions display explicit confirmation notices confirming no actual personal data is transmitted.

---

## 3. Sustainable Development Goals (SDG) Alignment

### Primary SDG Target
- **SDG 8: Decent Work and Economic Growth**
  - **Target 8.8**: *Protect labour rights and promote safe and secure working environments for all workers, including migrant workers, in particular women migrants, and those in precarious employment.*
  - **Key Focus**: Independent wage verification, transparent overtime reconciliation, and safe confidential grievance documentation to safeguard garment workers against wage fraud and exploitative deductions.

### Supporting Targets
- **Target 8.10**: *Strengthen the capacity of domestic financial institutions to encourage and expand access to banking, insurance, and financial services for all.*
  - **Indicator 8.10.2**: Proportion of adults (15 years and older) with an account at a bank or other financial institution or with a mobile-money-service provider.
- **Target 8.5**: Full and productive employment and decent work for all women and men, including equal pay for work of equal value.

---

## 4. Key Application Modules

| Route | Module | Purpose |
| :--- | :--- | :--- |
| `/` | **Landing Page** | High-impact overview of problem, solution, primary SDG 8.8 & supporting SDG 8.10/8.5 alignment, business model, and bilingual toggle. |
| `/dashboard` | **Worker Dashboard** | Executive summary featuring monthly earnings chart, overtime totals, discrepancy alerts, and quick actions. |
| `/wage-check` | **AI Wage Analyzer** | Interactive salary slip generator & upload zone (PDF, PNG, JPG), component breakdown, and discrepancy detection. |
| `/overtime` | **Fair Overtime Tracker** | Shift logger with automated break/overtime calculations, weekly trend charts, and one-click salary slip reconciliation engine. |
| `/financial-passport` | **Worker Financial Passport** | Central product differentiator: 6-month earnings history, readiness score, and consent-based sharing modal. |
| `/rights-assistant` | **Rights Assistant** | Conversational legal guidance grounded in Bangladesh labour standards with suggested question chips. |
| `/complaints` | **Confidential Complaints** | Secure grievance logging interface with anonymous mode selection and unique case reference generation. |
| `/partner-dashboard` | **Partner Dashboard** | Institutional interface for banks/MFIs displaying aggregated metrics and consented profile inspection. |

---

## 5. Technology Stack

- **Framework**: Next.js (App Router, React, TypeScript)
- **Styling**: Tailwind CSS with custom fintech color palette
- **Iconography**: Lucide React
- **Data Visualizations**: Recharts (Responsive Area, Bar, and Line charts)
- **Form Management & Validation**: React Hook Form, Zod
- **Utilities**: clsx, tailwind-merge
- **Deployment Platform**: Vercel

### Color Palette
- **Deep Navy**: `#142B3B` (Primary structural surfaces)
- **Primary Teal**: `#0F766E` (Action items, verified badges)
- **Soft Mint**: `#E8F5F1` (Accents, background highlights)
- **Neutral Background**: `#F7F9FA` (Page canvas)
- **Warning Amber**: `#D97706` (Discrepancy alerts)
- **Error Red**: `#DC2626` (Deductions, missing records)
- **Success Green**: `#059669` (Verified statuses)

---

## 6. Sustainable Business Model (B2B2C)

To ensure long-term viability and social impact:

1. **Institutional SaaS Subscriptions**: Participating banks, microfinance institutions, and digital lenders pay a platform fee to access standardized, consented income verification streams.
2. **Factory Payroll Reconciliation & Compliance**: Garment factories subscribe to automated payroll discrepancy auditing tools to satisfy buyer compliance and ESG certification mandates.
3. **Consented API Integration Fees**: Regulated financial institutions pay per-verification inquiry fees upon worker consent.
4. **Subsidized / Sponsored Programs**: Development organizations and NGOs fund digital financial literacy modules.
5. **Worker Principle**: Core tools—wage analysis, overtime logging, rights assistance, and grievance documentation—remain **100% free for workers**.

---

## 7. Future AI Architecture (Planned Phase 2)

```
[ Worker Uploads Slip / Logs Hours ]
                │
                ▼
  [ Google Gemini Document AI Engine ]
  (OCR, LayoutLM, Multimodal Extraction)
                │
                ├─────────────────────────────────────────┐
                ▼                                         ▼
   [ Structured Wage Schema (Zod) ]         [ Deterministic Rules Engine ]
   - Basic, House Rent, Medical             - Statutory Overtime Multiplier
   - Gross, Net, Deductions                 - Bangladesh Labour Law Validations
                │                                         │
                └───────────────────┬─────────────────────┘
                                    ▼
                      [ Reconciliation Engine ]
                      (Discrepancy Alert & Report)
                                    │
                                    ▼
                    [ Worker Financial Passport ]
                    (Consent-Gated Institutional API)
```

- **Document Understanding**: Multimodal Gemini API server-side execution extracting complex Bengali/English payroll slips.
- **RAG Rights Engine**: Retrieval-Augmented Generation referencing verified Bangladesh labour laws and official gazettes.
- **Security Guarantee**: `GEMINI_API_KEY` stored exclusively in server-side environment variables; never exposed to client-side code.

---

## 8. Local Setup & Development

```bash
# Clone the repository
git clone https://github.com/your-username/shromiksathi-ai.git
cd shromiksathi-ai

# Install dependencies
npm install

# Run the development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser to explore the platform.
otherwise visit live at : https://shromiksathi-ai.vercel.app
---

## 9. License & Attribution

- **Team**: 200 OK
- **Team Member**: Sadman Sakib(Team leader), Md Shahriar Nasim Shawon
- **Competition**: BRAC University Computer Club (BUCC) — Aethermind 2026

