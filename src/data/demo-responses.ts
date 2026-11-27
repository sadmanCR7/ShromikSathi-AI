import { ChatMessage, SuggestedQuestion } from '@/types';

// Demo chat responses for the Rights Assistant
export const demoSuggestedQuestions: SuggestedQuestion[] = [
  { text: 'What should I do if my salary is delayed?', textBn: 'আমার বেতন দেরিতে হলে আমার কী করা উচিত?', category: 'salary' },
  { text: 'How is overtime payment calculated?', textBn: 'ওভারটাইম পেমেন্ট কীভাবে গণনা করা হয়?', category: 'overtime' },
  { text: 'Can my employer deduct from my salary without notice?', textBn: 'আমার নিয়োগকর্তা কি নোটিশ ছাড়া আমার বেতন থেকে কর্তন করতে পারেন?', category: 'deductions' },
  { text: 'Am I entitled to an appointment letter?', textBn: 'আমি কি নিয়োগপত্র পাওয়ার অধিকারী?', category: 'documents' },
  { text: 'What are my rights if I am terminated?', textBn: 'চাকরিচ্যুত হলে আমার অধিকার কী?', category: 'termination' },
  { text: 'Where can I report a workplace concern?', textBn: 'কর্মক্ষেত্রে উদ্বেগ কোথায় রিপোর্ট করতে পারি?', category: 'complaints' },
];

// Pre-defined demo conversation
export const demoConversation: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'assistant',
    text: 'Welcome to the ShromikSathi Rights Assistant! I\'m here to help you understand your workplace rights. How can I help you today?\n\nPlease note: This is a prototype preview. Live AI and verified legal knowledge integration is planned for the official build phase.',
    textBn: 'শ্রমিকসাথী অধিকার সহায়কে স্বাগতম! আমি আপনার কর্মক্ষেত্রের অধিকার বুঝতে সাহায্য করতে এখানে আছি। আজ আমি কীভাবে সাহায্য করতে পারি?\n\nদ্রষ্টব্য: এটি একটি প্রোটোটাইপ প্রিভিউ। লাইভ AI এবং যাচাইকৃত আইনি জ্ঞান ইন্টিগ্রেশন অফিসিয়াল বিল্ড ফেজে পরিকল্পিত।',
    timestamp: new Date().toISOString(),
  },
];

// Demo responses mapped to categories
export const demoResponses: Record<string, { en: string; bn: string }> = {
  salary: {
    en: `**Regarding Delayed Salary Payments:**

Workers generally have the right to receive their wages in a timely manner. Here are some general steps you may consider:

1. **Document the delay** — Keep records of when your salary was due and when (or if) it was received.
2. **Speak with your supervisor** — Sometimes delays may be due to administrative issues.
3. **Contact your factory's HR department** — Request a written explanation for the delay.
4. **Reach out to worker-support organizations** — They may be able to provide guidance specific to your situation.

*Note: Specific legal timeframes and remedies may vary. This information is for general awareness only and does not constitute legal advice. Consult verified legal resources or a qualified professional for guidance specific to your situation.*

**Sources:** General workplace rights awareness materials. Verified legal references will be integrated in the build phase.`,
    bn: `**বেতন বিলম্ব সম্পর্কে:**

শ্রমিকদের সাধারণত সময়মতো তাদের মজুরি পাওয়ার অধিকার রয়েছে। আপনি নিম্নলিখিত কিছু সাধারণ পদক্ষেপ বিবেচনা করতে পারেন:

১. **বিলম্ব নথিভুক্ত করুন** — আপনার বেতন কখন দেওয়ার কথা ছিল এবং কখন (বা যদি) পেয়েছেন তার রেকর্ড রাখুন।
২. **আপনার সুপারভাইজারের সাথে কথা বলুন** — কখনও কখনও বিলম্ব প্রশাসনিক সমস্যার কারণে হতে পারে।
৩. **আপনার কারখানার HR বিভাগের সাথে যোগাযোগ করুন** — বিলম্বের জন্য একটি লিখিত ব্যাখ্যা অনুরোধ করুন।
৪. **শ্রমিক-সহায়তা সংস্থার সাথে যোগাযোগ করুন** — তারা আপনার পরিস্থিতির জন্য নির্দিষ্ট নির্দেশনা দিতে সক্ষম হতে পারেন।

*দ্রষ্টব্য: নির্দিষ্ট আইনি সময়সীমা এবং প্রতিকার ভিন্ন হতে পারে। এই তথ্য শুধুমাত্র সাধারণ সচেতনতার জন্য এবং আইনি পরামর্শ নয়। আপনার পরিস্থিতির জন্য নির্দিষ্ট নির্দেশনার জন্য যাচাইকৃত আইনি সংস্থান বা একজন যোগ্য পেশাদারের সাথে পরামর্শ করুন।*

**সূত্র:** সাধারণ কর্মক্ষেত্রের অধিকার সচেতনতা সামগ্রী। যাচাইকৃত আইনি রেফারেন্স বিল্ড ফেজে সংযুক্ত করা হবে।`,
  },
  overtime: {
    en: `**Regarding Overtime Payment:**

Overtime compensation is an important part of your earnings. Here is some general information:

1. **Regular working hours** — Standard working hours are typically defined by applicable labour regulations.
2. **Overtime rate** — Overtime is generally expected to be compensated at a rate higher than the regular hourly rate. The exact rate may depend on current regulations.
3. **Record keeping** — It is advisable to keep your own records of hours worked, including start times, end times, and breaks.
4. **Compare with your pay slip** — Check that the overtime hours and amount on your salary slip match your personal records.

*Note: Specific overtime rates and rules are defined by applicable labour regulations and may change. This information is illustrative only. The ShromikSathi AI platform plans to integrate verified, up-to-date regulatory information in the build phase.*

**Sources:** General labour rights awareness materials. Verified regulatory references coming in the build phase.`,
    bn: `**ওভারটাইম পেমেন্ট সম্পর্কে:**

ওভারটাইম ক্ষতিপূরণ আপনার আয়ের একটি গুরুত্বপূর্ণ অংশ। এখানে কিছু সাধারণ তথ্য:

১. **নিয়মিত কর্মঘণ্টা** — প্রযোজ্য শ্রম বিধি দ্বারা সাধারণত মানক কর্মঘণ্টা নির্ধারণ করা হয়।
২. **ওভারটাইম রেট** — সাধারণত ওভারটাইম নিয়মিত ঘণ্টার হারের চেয়ে বেশি হারে ক্ষতিপূরণ দেওয়ার কথা। সঠিক হার বর্তমান বিধির উপর নির্ভর করতে পারে।
৩. **রেকর্ড রাখা** — শুরুর সময়, শেষের সময়, এবং বিরতি সহ কাজের ঘণ্টার নিজস্ব রেকর্ড রাখা উচিত।
৪. **আপনার পে স্লিপের সাথে তুলনা করুন** — আপনার বেতন স্লিপে ওভারটাইম ঘণ্টা এবং পরিমাণ আপনার ব্যক্তিগত রেকর্ডের সাথে মেলে কিনা পরীক্ষা করুন।

*দ্রষ্টব্য: নির্দিষ্ট ওভারটাইম রেট এবং নিয়ম প্রযোজ্য শ্রম বিধি দ্বারা নির্ধারিত এবং পরিবর্তন হতে পারে। এই তথ্য শুধুমাত্র উদাহরণমূলক। শ্রমিকসাথী AI প্ল্যাটফর্ম বিল্ড ফেজে যাচাইকৃত, আপ-টু-ডেট নিয়ন্ত্রক তথ্য সংযুক্ত করার পরিকল্পনা করছে।*

**সূত্র:** সাধারণ শ্রম অধিকার সচেতনতা সামগ্রী। যাচাইকৃত নিয়ন্ত্রক রেফারেন্স বিল্ড ফেজে আসছে।`,
  },
  deductions: {
    en: `**Regarding Salary Deductions:**

Understanding your salary deductions is important. Here is some general guidance:

1. **Authorized deductions** — Employers may make certain deductions as permitted by applicable regulations (e.g., government contributions, authorized loan repayments).
2. **Notice requirement** — Workers should generally be informed about any deductions from their salary.
3. **Review your pay slip** — Check each deduction line item and ask for clarification about any entry you do not understand.
4. **Keep records** — Maintain copies of your salary slips and any notices regarding deductions.

*Note: Rules regarding salary deductions may vary by specific regulations and circumstances. This is general awareness information only. Consult appropriate resources for advice specific to your situation.*

**Sources:** General workplace rights awareness materials.`,
    bn: `**বেতন কর্তন সম্পর্কে:**

আপনার বেতন কর্তন বোঝা গুরুত্বপূর্ণ। এখানে কিছু সাধারণ নির্দেশনা:

১. **অনুমোদিত কর্তন** — নিয়োগকর্তারা প্রযোজ্য বিধি অনুসারে নির্দিষ্ট কিছু কর্তন করতে পারেন (যেমন, সরকারি অবদান, অনুমোদিত ঋণ পরিশোধ)।
২. **নোটিশের প্রয়োজনীয়তা** — শ্রমিকদের সাধারণত তাদের বেতন থেকে যেকোনো কর্তন সম্পর্কে অবহিত করা উচিত।
৩. **আপনার পে স্লিপ পর্যালোচনা করুন** — প্রতিটি কর্তনের লাইন আইটেম পরীক্ষা করুন এবং যেকোনো এন্ট্রি যা আপনি বুঝতে পারছেন না তার সম্পর্কে স্পষ্টীকরণ চান।
৪. **রেকর্ড রাখুন** — আপনার বেতন স্লিপ এবং কর্তন সংক্রান্ত যেকোনো নোটিশের কপি সংরক্ষণ করুন।

*দ্রষ্টব্য: বেতন কর্তন সংক্রান্ত নিয়ম নির্দিষ্ট বিধি এবং পরিস্থিতি অনুসারে ভিন্ন হতে পারে। এটি শুধুমাত্র সাধারণ সচেতনতামূলক তথ্য। আপনার পরিস্থিতির জন্য নির্দিষ্ট পরামর্শের জন্য উপযুক্ত সংস্থানের সাথে পরামর্শ করুন।*

**সূত্র:** সাধারণ কর্মক্ষেত্রের অধিকার সচেতনতা সামগ্রী।`,
  },
  documents: {
    en: `**Regarding Employment Documents:**

Having proper employment documentation is important for your rights and financial record-keeping:

1. **Appointment letter** — Workers are generally expected to receive a written appointment letter documenting the terms of employment.
2. **Identity card** — Employers typically issue employee ID cards.
3. **Salary slips** — You should receive regular salary slips showing your earnings and deductions.
4. **Keep copies** — Always keep copies of your employment documents in a safe place.

*Note: Specific documentation requirements may vary. This is general awareness information only.*

**Sources:** General employment practices guidance.`,
    bn: `**কর্মসংস্থান নথি সম্পর্কে:**

আপনার অধিকার এবং আর্থিক রেকর্ড রাখার জন্য সঠিক কর্মসংস্থান নথি থাকা গুরুত্বপূর্ণ:

১. **নিয়োগপত্র** — শ্রমিকদের সাধারণত কর্মসংস্থানের শর্তাবলী নথিভুক্ত করে একটি লিখিত নিয়োগপত্র পাওয়ার কথা।
২. **পরিচয়পত্র** — নিয়োগকর্তারা সাধারণত কর্মচারী আইডি কার্ড প্রদান করেন।
৩. **বেতন স্লিপ** — আপনার আয় এবং কর্তন দেখানো নিয়মিত বেতন স্লিপ পাওয়া উচিত।
৪. **কপি রাখুন** — সবসময় আপনার কর্মসংস্থান নথির কপি নিরাপদ স্থানে রাখুন।

*দ্রষ্টব্য: নির্দিষ্ট নথি প্রয়োজনীয়তা ভিন্ন হতে পারে। এটি শুধুমাত্র সাধারণ সচেতনতামূলক তথ্য।*

**সূত্র:** সাধারণ কর্মসংস্থান অনুশীলন নির্দেশিকা।`,
  },
  termination: {
    en: `**Regarding Termination Rights:**

If you face termination, here are some general points to be aware of:

1. **Notice period** — Termination may require a notice period, the length of which can depend on regulations and your employment terms.
2. **Written notice** — You should generally receive written notice of termination.
3. **Outstanding payments** — Any outstanding salary, overtime, or benefits should generally be settled.
4. **Documentation** — Request written documentation of the reason for termination and any settlement terms.
5. **Seek guidance** — Contact worker-support organizations for advice specific to your situation.

*Note: Termination rights depend on the specific circumstances and applicable regulations. This is general awareness information only and does not constitute legal advice.*

**Sources:** General labour rights awareness materials.`,
    bn: `**চাকরিচ্যুতির অধিকার সম্পর্কে:**

যদি আপনি চাকরিচ্যুতির সম্মুখীন হন, এখানে কিছু সাধারণ বিষয় সম্পর্কে সচেতন থাকতে হবে:

১. **নোটিশ সময়** — চাকরিচ্যুতির জন্য একটি নোটিশ সময়ের প্রয়োজন হতে পারে, যার দৈর্ঘ্য বিধি এবং আপনার কর্মসংস্থানের শর্তাবলীর উপর নির্ভর করতে পারে।
২. **লিখিত নোটিশ** — আপনার সাধারণত চাকরিচ্যুতির লিখিত নোটিশ পাওয়া উচিত।
৩. **বকেয়া পেমেন্ট** — যেকোনো বকেয়া বেতন, ওভারটাইম, বা সুবিধা সাধারণত নিষ্পত্তি করা উচিত।
৪. **নথিপত্র** — চাকরিচ্যুতির কারণ এবং যেকোনো নিষ্পত্তির শর্তের লিখিত নথি অনুরোধ করুন।
৫. **নির্দেশনা চান** — আপনার পরিস্থিতির জন্য নির্দিষ্ট পরামর্শের জন্য শ্রমিক-সহায়তা সংস্থার সাথে যোগাযোগ করুন।

*দ্রষ্টব্য: চাকরিচ্যুতির অধিকার নির্দিষ্ট পরিস্থিতি এবং প্রযোজ্য বিধির উপর নির্ভর করে। এটি শুধুমাত্র সাধারণ সচেতনতামূলক তথ্য এবং আইনি পরামর্শ নয়।*

**সূত্র:** সাধারণ শ্রম অধিকার সচেতনতা সামগ্রী।`,
  },
  complaints: {
    en: `**Regarding Reporting Workplace Concerns:**

There are several channels through which workplace concerns can be reported:

1. **Internal grievance mechanisms** — Many factories have internal complaint or grievance procedures.
2. **Worker-support organizations** — Various organizations can provide guidance and support.
3. **Helpline services** — Some helpline services may be available for worker complaints.
4. **Trade unions** — If applicable, your trade union representative may be able to assist.
5. **Document everything** — Keep records of incidents, including dates, witnesses, and any evidence.

The ShromikSathi complaint documentation feature can help you organize and record your concerns confidentially.

*Note: This is general awareness information. Specific channels and their effectiveness may vary. The ShromikSathi platform plans to integrate verified referral information in the build phase.*

**Sources:** General worker rights guidance materials.`,
    bn: `**কর্মক্ষেত্রে উদ্বেগ রিপোর্ট করা সম্পর্কে:**

কর্মক্ষেত্রের উদ্বেগ রিপোর্ট করার জন্য বিভিন্ন চ্যানেল আছে:

১. **অভ্যন্তরীণ অভিযোগ ব্যবস্থা** — অনেক কারখানায় অভ্যন্তরীণ অভিযোগ পদ্ধতি আছে।
২. **শ্রমিক-সহায়তা সংস্থা** — বিভিন্ন সংস্থা নির্দেশনা এবং সহায়তা প্রদান করতে পারে।
৩. **হেল্পলাইন সেবা** — শ্রমিকদের অভিযোগের জন্য কিছু হেল্পলাইন সেবা পাওয়া যেতে পারে।
৪. **ট্রেড ইউনিয়ন** — প্রযোজ্য হলে, আপনার ট্রেড ইউনিয়ন প্রতিনিধি সাহায্য করতে পারেন।
৫. **সবকিছু নথিভুক্ত করুন** — তারিখ, সাক্ষী এবং যেকোনো প্রমাণসহ ঘটনার রেকর্ড রাখুন।

শ্রমিকসাথী অভিযোগ নথিভুক্তকরণ বৈশিষ্ট্য আপনাকে আপনার উদ্বেগগুলি গোপনীয়ভাবে সংগঠিত এবং রেকর্ড করতে সাহায্য করতে পারে।

*দ্রষ্টব্য: এটি সাধারণ সচেতনতামূলক তথ্য। নির্দিষ্ট চ্যানেল এবং তাদের কার্যকারিতা ভিন্ন হতে পারে। শ্রমিকসাথী প্ল্যাটফর্ম বিল্ড ফেজে যাচাইকৃত রেফারেল তথ্য সংযুক্ত করার পরিকল্পনা করছে।*

**সূত্র:** সাধারণ শ্রমিক অধিকার নির্দেশিকা সামগ্রী।`,
  },
  default: {
    en: `Thank you for your question. I want to make sure I provide you with accurate information.

This is a prototype preview of the ShromikSathi Rights Assistant. In the official build phase, I will be powered by AI with verified legal knowledge to give you detailed, source-referenced answers.

For now, you can explore the suggested questions above, or use the ShromikSathi complaint documentation feature to record any workplace concerns.

*If you need immediate assistance, please contact a local worker-support organization.*`,
    bn: `আপনার প্রশ্নের জন্য ধন্যবাদ। আমি নিশ্চিত করতে চাই যে আমি আপনাকে সঠিক তথ্য প্রদান করছি।

এটি শ্রমিকসাথী অধিকার সহায়কের একটি প্রোটোটাইপ প্রিভিউ। অফিসিয়াল বিল্ড ফেজে, আমি যাচাইকৃত আইনি জ্ঞান সহ AI দ্বারা চালিত হব যাতে আপনাকে বিস্তারিত, সূত্র-রেফারেন্সযুক্ত উত্তর দিতে পারি।

এখনকার জন্য, আপনি উপরের প্রস্তাবিত প্রশ্নগুলি অন্বেষণ করতে পারেন, অথবা যেকোনো কর্মক্ষেত্রের উদ্বেগ রেকর্ড করতে শ্রমিকসাথী অভিযোগ নথিভুক্তকরণ বৈশিষ্ট্য ব্যবহার করতে পারেন।

*আপনার যদি তাৎক্ষণিক সহায়তার প্রয়োজন হয়, অনুগ্রহ করে একটি স্থানীয় শ্রমিক-সহায়তা সংস্থার সাথে যোগাযোগ করুন।*`,
  },
};
