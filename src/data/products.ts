export interface LoanProduct {
  slug: string;
  name: string;
  shortName: string;
  shortDescription: string;
  heroQuery: string;
  heroImage: string;
  icon: string;
  intro: string[];
  features: string[];
  benefits: string[];
  whoCanApply: string[];
  eligibility: string[];
  documents: string[];
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export const loanProducts: LoanProduct[] = [
  {
    slug: 'home-loan',
    name: 'Home Loan',
    shortName: 'Home Loan',
    icon: 'Home',
    heroQuery: 'modern house exterior',
    heroImage:
      'https://images.pexels.com/photos/7031581/pexels-photo-7031581.jpeg?auto=compress&cs=tinysrgb&w=1600',
    shortDescription:
      'Explore financing solutions for purchasing, constructing or renovating your dream home.',
    intro: [
      'A home loan is one of the most significant financial commitments a family makes. Whether you are buying your first home, constructing a house, or renovating your existing one, the right financing structure can make the journey far smoother.',
      'Vidhata Finance helps you understand available home loan options from our lending partners, understand your likely eligibility, and prepare documentation so your application is complete the first time.',
    ],
    features: [
      'Assistance for purchase, construction, extension and renovation',
      'Options from multiple banks and housing finance companies',
      'Guidance on likely eligibility based on your income profile',
      'Support with balance transfer and top-up on existing home loans',
      'Help understanding tax benefits you may discuss with your advisor',
      'Doorstep documentation assistance',
    ],
    benefits: [
      'Turn your homeownership plan into a structured, achievable goal',
      'Compare indicative options across lending partners',
      'Long tenures that can make monthly commitments manageable',
      'Professional support through the entire application journey',
      'Clear communication on documentation and timelines',
    ],
    whoCanApply: [
      'Salaried professionals with a stable income history',
      'Self-employed individuals and business owners with verifiable income',
      'Families planning to purchase or construct a residential property',
      'Existing homeowners planning renovation or extension',
    ],
    eligibility: [
      'Age typically between 21 and 60–65 years at loan maturity (lender-specific)',
      'Stable and verifiable source of income',
      'Satisfactory credit history and repayment record',
      'Property documents that meet the lender’s requirements',
    ],
    documents: [
      'Identity proof (Aadhaar, PAN Card, Passport or Voter ID)',
      'Address proof',
      'Income proof: salary slips and bank statements (salaried)',
      'ITRs and financial statements (self-employed)',
      'Property documents and agreed cost breakdown',
      'Passport-size photographs',
    ],
    process: [
      { title: 'Share Requirements', description: 'Tell us about the property and your financing needs.' },
      { title: 'Discuss Options', description: 'We walk you through indicative options from lending partners.' },
      { title: 'Eligibility & Documents', description: 'We help you understand eligibility and compile documents.' },
      { title: 'Lender Submission', description: 'Your application is submitted to the relevant institution.' },
      { title: 'Application Assistance', description: 'We assist with follow-ups until a decision is communicated.' },
    ],
    faqs: [
      {
        question: 'How much home loan am I likely to be eligible for?',
        answer:
          'Eligibility generally depends on your income, existing obligations, credit score and the lender’s internal policies. We help you understand indicative eligibility before you apply.',
      },
      {
        question: 'Can I apply for a home loan before finalising a property?',
        answer:
          'Many lenders offer pre-approved or in-principle sanction based on your income and repayment capacity, which can help you negotiate confidently. Final terms depend on the property and lender approval.',
      },
      {
        question: 'What costs should I plan for besides the loan?',
        answer:
          'Processing fees, stamp duty, registration and legal or technical valuation charges may apply. These are governed by the respective lender’s current terms and applicable regulations.',
      },
    ],
  },
  {
    slug: 'loan-against-property',
    name: 'Loan Against Property',
    shortName: 'LAP',
    icon: 'Building',
    heroQuery: 'residential property building',
    heroImage:
      'https://images.pexels.com/photos/19516616/pexels-photo-19516616.jpeg?auto=compress&cs=tinysrgb&w=1600',
    shortDescription:
      'Explore financing options by leveraging eligible residential or commercial property.',
    intro: [
      'A Loan Against Property (LAP) lets you unlock the value of a property you already own — residential or commercial — for personal or business needs, while you continue to use the property.',
      'Since the loan is secured against property, lenders may offer higher amounts and longer tenures compared to unsecured loans. Vidhata Finance helps you understand how LAP works, what lenders look for, and how to present a strong application.',
    ],
    features: [
      'Financing against eligible residential or commercial property',
      'Potentially higher loan amounts than unsecured alternatives',
      'Flexible usage of funds for business or personal needs',
      'Options across banks and NBFCs',
      'Assistance with property valuation coordination',
      'Lease rental discounting options for rented properties',
    ],
    benefits: [
      'Unlock your property’s value without selling it',
      'Structured repayment over longer tenures',
      'Use funds for expansion, education, medical or other needs',
      'Professional documentation support end to end',
      'Transparent comparison of lender options',
    ],
    whoCanApply: [
      'Salaried individuals owning residential or commercial property',
      'Self-employed professionals and business owners',
      'Property owners seeking funds for business expansion',
      'Owners of rented property exploring lease rental discounting',
    ],
    eligibility: [
      'Clear and marketable title to the property',
      'Stable income with satisfactory repayment history',
      'Property documents acceptable to the lender',
      'Age and income criteria as per the lender’s current terms',
    ],
    documents: [
      'Identity and address proof',
      'Income proof (salary slips or ITRs and financials)',
      'Property title documents and approved plans',
      'Existing loan statements, if any',
      'Bank statements for the required period',
      'Passport-size photographs',
    ],
    process: [
      { title: 'Share Requirements', description: 'Tell us the funding need and property details.' },
      { title: 'Discuss Options', description: 'We explain indicative LAP options across lenders.' },
      { title: 'Eligibility & Documents', description: 'We guide you on eligibility and property paperwork.' },
      { title: 'Lender Submission', description: 'Your application goes to the chosen institution.' },
      { title: 'Application Assistance', description: 'We support you through valuation and decisioning.' },
    ],
    faqs: [
      {
        question: 'How is the loan amount on a property decided?',
        answer:
          'Lenders typically consider a percentage of the property’s assessed value along with your repayment capacity. The exact percentage is subject to the respective lender’s current terms.',
      },
      {
        question: 'Can I continue living in or using the property?',
        answer:
          'In most cases yes — a Loan Against Property is secured by the property documents, and you generally retain usage of the property. Specific conditions apply per lender.',
      },
      {
        question: 'What if my property has an existing loan?',
        answer:
          'You may still be eligible. The lender will review the outstanding and title status. We help you present the case correctly to lending partners.',
      },
    ],
  },
  {
    slug: 'business-loan',
    name: 'Business Loan',
    shortName: 'Business Loan',
    icon: 'Briefcase',
    heroQuery: 'business owner working shop',
    heroImage:
      'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1600',
    shortDescription:
      'Explore financial solutions for business expansion, working capital and operational needs.',
    intro: [
      'Every growing business needs timely capital — for expansion, inventory, equipment, working capital or day-to-day operations. Choosing the right financing structure matters as much as getting approved.',
      'Vidhata Finance works with business owners and self-employed professionals to understand their funding needs and connect them with suitable lending institutions offering business loan options.',
    ],
    features: [
      'Secured and unsecured business loan options',
      'Working capital and term loan structures',
      'Options for MSMEs, traders, manufacturers and service businesses',
      'Guidance on lender-specific eligibility norms',
      'Assistance with financial documentation and projections',
      'Coordination with multiple banks and NBFCs',
    ],
    benefits: [
      'Capital for growth without diluting ownership',
      'Structured repayments aligned to your cash flow discussion',
      'Faster access to funds where eligibility permits',
      'Professional presentation of your business case',
      'Guidance across multiple lending partners',
    ],
    whoCanApply: [
      'Self-employed individuals and proprietors',
      'Partnership firms and private limited companies',
      'Manufacturers, traders, wholesalers and service providers',
      'Professionals such as doctors and consultants running a practice',
    ],
    eligibility: [
      'Minimum business vintage as required by lenders (typically 2–3 years)',
      'Verifiable business income and banking track record',
      'Satisfactory credit history of the business and promoters',
      'Other criteria as per the respective lender’s current terms',
    ],
    documents: [
      'KYC documents of promoters and business',
      'Business registration or licence copies',
      'Last 12 months’ bank statements',
      'ITRs and financial statements for required years',
      'GST returns where applicable',
      'Details of existing loans, if any',
    ],
    process: [
      { title: 'Share Requirements', description: 'Discuss your funding need and business profile.' },
      { title: 'Discuss Options', description: 'We explore suitable loan structures with you.' },
      { title: 'Eligibility & Documents', description: 'We help compile financials and KYC documents.' },
      { title: 'Lender Submission', description: 'Applications are submitted to relevant institutions.' },
      { title: 'Application Assistance', description: 'We assist with queries until a decision is made.' },
    ],
    faqs: [
      {
        question: 'Are business loans available without collateral?',
        answer:
          'Many lenders offer unsecured business loans based on business vintage, banking and credit history. Secured options may offer larger amounts. Availability depends on lender policies.',
      },
      {
        question: 'How is the interest rate decided?',
        answer:
          'Rates depend on the lender, your credit profile, business financials and whether the loan is secured. We do not publish rates — final rates are always subject to the respective lender’s current terms.',
      },
      {
        question: 'Can a new business apply?',
        answer:
          'Most lenders require a minimum vintage. Some government-linked schemes may support newer enterprises. We can guide you on what may suit your situation.',
      },
    ],
  },
  {
    slug: 'mortgage-loan',
    name: 'Mortgage Loan',
    shortName: 'Mortgage',
    icon: 'Landmark',
    heroQuery: 'city residential buildings',
    heroImage:
      'https://images.pexels.com/photos/358636/pexels-photo-358636.jpeg?auto=compress&cs=tinysrgb&w=1600',
    shortDescription:
      'Explore property-backed financing options for eligible borrowers.',
    intro: [
      'A mortgage loan is secured by immovable property and can serve a variety of purposes — from funding large expenses to consolidating existing obligations. Because the property acts as security, lenders may extend favourable tenures and amounts.',
      'Vidhata Finance helps eligible borrowers understand mortgage financing options across our lending partners and supports the documentation and coordination process from start to finish.',
    ],
    features: [
      'Property-backed financing for eligible borrowers',
      'Suitable for large-value funding requirements',
      'Options across banks and housing finance companies',
      'Assistance with title and valuation documentation',
      'Guidance on structured repayment tenures',
      'End-to-end application support',
    ],
    benefits: [
      'Access larger loan amounts through secured financing',
      'Potentially lower interest burden versus unsecured loans',
      'Longer tenures for comfortable repayment',
      'Continued ownership and use of the property, subject to lender terms',
      'Professional handling of technical and legal coordination',
    ],
    whoCanApply: [
      'Salaried individuals with eligible property',
      'Self-employed individuals and business owners',
      'Property owners with clear title documents',
      'Borrowers seeking large-ticket funding with property security',
    ],
    eligibility: [
      'Clear title to a mortgageable property',
      'Demonstrable repayment capacity',
      'Satisfactory credit history',
      'Lender-specific age, income and property criteria',
    ],
    documents: [
      'Identity and address proof',
      'Income documents (salary slips / ITRs / financials)',
      'Property title deed and chain of documents',
      'Approved building plan where applicable',
      'Bank statements for the required period',
      'Existing loan details, if any',
    ],
    process: [
      { title: 'Share Requirements', description: 'Share your funding need and property information.' },
      { title: 'Discuss Options', description: 'We explain indicative mortgage options available.' },
      { title: 'Eligibility & Documents', description: 'We guide you through eligibility and paperwork.' },
      { title: 'Lender Submission', description: 'Your case is submitted to the relevant institution.' },
      { title: 'Application Assistance', description: 'We coordinate valuation and support follow-ups.' },
    ],
    faqs: [
      {
        question: 'What is the difference between a mortgage loan and a home loan?',
        answer:
          'A home loan is specifically for buying or constructing a house, while a mortgage loan (including LAP) is secured against property you already own and can be used for broader purposes. Terms vary by lender.',
      },
      {
        question: 'Which properties can be mortgaged?',
        answer:
          'Typically residential or commercial property with clear, marketable title. Lenders conduct legal and technical verification before sanctioning.',
      },
      {
        question: 'How long does the process take?',
        answer:
          'Timelines vary by lender and property documentation. Complete paperwork at the start significantly speeds up the process — that is where our assistance helps.',
      },
    ],
  },
  {
    slug: 'personal-loan',
    name: 'Personal Loan',
    shortName: 'Personal Loan',
    icon: 'Wallet',
    heroQuery: 'professional working laptop',
    heroImage:
      'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1600',
    shortDescription:
      'Explore personal financing solutions for eligible individual requirements.',
    intro: [
      'A personal loan is an unsecured financing option that can help meet planned or urgent personal expenses — weddings, education, medical needs, travel or home improvement — without pledging collateral.',
      'Because these loans are unsecured, lenders assess income stability and credit history carefully. Vidhata Finance helps you understand where you stand and connects you with suitable lending options.',
    ],
    features: [
      'Unsecured financing — no collateral required',
      'Options from multiple banks and NBFCs',
      'Suitable for weddings, medical, education and other needs',
      'Guidance on likely eligibility before you apply',
      'Documentation assistance for faster processing',
      'Support with balance transfer of existing personal loans',
    ],
    benefits: [
      'Meet important life expenses without disturbing savings',
      'Fixed repayment structure for predictable budgeting',
      'Minimal documentation for eligible applicants',
      'Faster processing where eligibility permits',
      'Transparent guidance without pressure',
    ],
    whoCanApply: [
      'Salaried professionals with a minimum income as per lender norms',
      'Self-employed individuals with stable income',
      'Individuals with a satisfactory credit history',
      'Applicants meeting the lender’s age criteria',
    ],
    eligibility: [
      'Typically aged 21–58 years (lender-specific)',
      'Minimum monthly income as per lender policy',
      'Stable employment or business income',
      'Healthy credit score and repayment record',
    ],
    documents: [
      'Identity and address proof',
      'Salary slips or income proof',
      'Bank statements for the required period',
      'Employment proof or business proof',
      'Passport-size photographs',
    ],
    process: [
      { title: 'Share Requirements', description: 'Tell us the purpose and amount you need.' },
      { title: 'Discuss Options', description: 'We share indicative options that may fit your profile.' },
      { title: 'Eligibility & Documents', description: 'We help you understand eligibility and prepare papers.' },
      { title: 'Lender Submission', description: 'Your application goes to the chosen institution.' },
      { title: 'Application Assistance', description: 'We assist with queries and follow-ups.' },
    ],
    faqs: [
      {
        question: 'Does a personal loan require collateral?',
        answer:
          'No. Personal loans are typically unsecured, based on your income and creditworthiness. Approval and terms are subject to lender policies.',
      },
      {
        question: 'Can I prepay my personal loan?',
        answer:
          'Most lenders permit prepayment after a lock-in period, sometimes with a charge. Prepayment terms are governed by the respective lender’s current policy.',
      },
      {
        question: 'Will checking my eligibility affect my credit score?',
        answer:
          'A soft self-assessment does not affect your score. Formal lender applications involve credit checks which may have a minor, temporary effect. We help you apply prudently.',
      },
    ],
  },
  {
    slug: 'balance-transfer',
    name: 'Balance Transfer',
    shortName: 'Balance Transfer',
    icon: 'ArrowLeftRight',
    heroQuery: 'financial documents calculator',
    heroImage:
      'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=1600',
    shortDescription:
      'Explore transferring an existing loan to another lending institution based on eligibility and potential benefits.',
    intro: [
      'A balance transfer moves your existing loan to a different lending institution, typically to benefit from a lower interest rate, better tenure or improved service — subject to your eligibility and applicable charges.',
      'Vidhata Finance helps you evaluate whether a transfer makes sense for your situation, coordinates documentation, and manages the handover process with the new lender.',
    ],
    features: [
      'Evaluation of potential savings on your existing loan',
      'Transfer options across banks and housing finance companies',
      'Applicable for home loans, LAP, personal and business loans',
      'Top-up funding possibilities along with the transfer',
      'Complete documentation and process coordination',
      'Transparent view of charges versus savings',
    ],
    benefits: [
      'Potentially lower monthly commitment',
      'Opportunity to renegotiate tenure',
      'Better service experience with the new lender',
      'Possible top-up for additional needs',
      'Guided process from evaluation to closure of the old loan',
    ],
    whoCanApply: [
      'Borrowers with a good repayment track record',
      'Home loan and LAP customers paying higher interest rates',
      'Borrowers whose credit profile has improved since the original loan',
      'Customers seeking better terms or top-up funding',
    ],
    eligibility: [
      'Consistent repayment history on the existing loan (typically 12+ months)',
      'Satisfactory credit score',
      'Property and income documents as required by the new lender',
      'Lender-specific criteria and applicable charges',
    ],
    documents: [
      'Identity and address proof',
      'Existing loan statement and repayment track',
      'Income documents as per the new lender’s requirement',
      'Property documents (for secured loans)',
      'Foreclosure or outstanding letter from the current lender',
      'Post-dated cheques or mandate details, if required',
    ],
    process: [
      { title: 'Share Requirements', description: 'Share details of your existing loan.' },
      { title: 'Discuss Options', description: 'We assess potential benefits from a transfer.' },
      { title: 'Eligibility & Documents', description: 'We guide you through the new lender’s requirements.' },
      { title: 'Lender Submission', description: 'Your transfer application is submitted.' },
      { title: 'Application Assistance', description: 'We coordinate closure of the old loan and handover.' },
    ],
    faqs: [
      {
        question: 'When does a balance transfer make sense?',
        answer:
          'When the interest differential is meaningful after accounting for processing charges and remaining tenure. We help you evaluate the net benefit rather than just the headline rate.',
      },
      {
        question: 'Are there charges for balance transfer?',
        answer:
          'Processing fees, legal and technical charges may apply, and the current lender may levy foreclosure charges as per regulations. These are subject to the respective lenders’ current terms.',
      },
      {
        question: 'Can I get a top-up along with a balance transfer?',
        answer:
          'Many lenders offer a top-up on eligible balance transfers. We can help you explore this option with lending partners.',
      },
    ],
  },
  {
    slug: 'top-up-loan',
    name: 'Top-Up Loan',
    shortName: 'Top-Up Loan',
    icon: 'TrendingUp',
    heroQuery: 'house renovation interior',
    heroImage:
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600',
    shortDescription:
      'Explore additional borrowing options against an eligible existing loan.',
    intro: [
      'A top-up loan lets you borrow additional funds over and above your existing loan — usually on a home loan or LAP — based on your repayment track record and the lender’s policies.',
      'It can be a convenient way to fund renovation, education, business needs or other expenses without applying for an entirely new loan. Vidhata Finance helps you check top-up eligibility with your existing or other lending partners.',
    ],
    features: [
      'Additional borrowing over an eligible existing loan',
      'Minimal documentation compared to a fresh loan',
      'Available on eligible home loans and LAP, subject to lender policy',
      'Option to extend tenure where the lender permits',
      'Comparison across your existing and other lenders',
      'End-to-end documentation support',
    ],
    benefits: [
      'Convenient access to additional funds',
      'Leverage your established repayment track record',
      'Consolidated single EMI in many cases',
      'Faster processing on an existing relationship',
      'Flexible use of funds for genuine needs',
    ],
    whoCanApply: [
      'Existing home loan or LAP borrowers with a clean repayment record',
      'Borrowers with appreciating property value and eligibility headroom',
      'Customers needing funds for renovation, education or business',
      'Borrowers meeting the lender’s top-up policy criteria',
    ],
    eligibility: [
      'Satisfactory repayment track on the existing loan',
      'Sufficient income to service the enhanced EMI',
      'Property value headroom as assessed by the lender',
      'Other criteria as per the respective lender’s current terms',
    ],
    documents: [
      'Identity and address proof',
      'Existing loan account statement',
      'Latest income documents',
      'Property documents held with the lender',
      'Purpose declaration or estimate, if requested',
      'Passport-size photographs',
    ],
    process: [
      { title: 'Share Requirements', description: 'Tell us about your existing loan and the funds needed.' },
      { title: 'Discuss Options', description: 'We explore top-up availability across lenders.' },
      { title: 'Eligibility & Documents', description: 'We help you confirm eligibility and prepare papers.' },
      { title: 'Lender Submission', description: 'Your top-up request is submitted.' },
      { title: 'Application Assistance', description: 'We assist through sanction and disbursal steps.' },
    ],
    faqs: [
      {
        question: 'How much top-up can I get on my existing loan?',
        answer:
          'It depends on your repayment record, income and the property value assessed by the lender. Each lender has its own top-up policy; we help you find indicative options.',
      },
      {
        question: 'Can I take a top-up from a different lender than my current one?',
        answer:
          'Yes, top-ups are often available from a new lender, sometimes alongside a balance transfer. Terms are subject to that lender’s policy.',
      },
      {
        question: 'What can a top-up loan be used for?',
        answer:
          'Genuine personal or business needs such as home renovation, education, medical expenses or business working capital, as permitted by the lender.',
      },
    ],
  },
  {
    slug: 'commercial-property-loan',
    name: 'Commercial Property Loan',
    shortName: 'Commercial Loan',
    icon: 'Building2',
    heroQuery: 'commercial building office',
    heroImage:
      'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1600',
    shortDescription:
      'Explore financing options for eligible commercial property purchases.',
    intro: [
      'A commercial property loan helps you purchase offices, retail spaces, warehouses or other commercial real estate — whether for your own business use or as an investment.',
      'These loans involve property evaluation, legal checks and business assessment. Vidhata Finance guides you through lender requirements and coordinates the process with our lending partners.',
    ],
    features: [
      'Financing for offices, retail, warehouses and other commercial spaces',
      'Options for self-use and investment purchases',
      'Assistance with legal and technical documentation',
      'Guidance on lease rental discounting for pre-tenanted properties',
      'Coordination with banks and NBFCs active in commercial lending',
      'Support through valuation and sanction',
    ],
    benefits: [
      'Own the premises your business operates from',
      'Build a long-term commercial asset',
      'Structured repayment over extended tenures where eligible',
      'Potential rental income consideration in eligibility',
      'Professional handling of complex documentation',
    ],
    whoCanApply: [
      'Business owners purchasing premises for their own operations',
      'Investors purchasing eligible commercial property',
      'Self-employed professionals setting up clinics, offices or studios',
      'Companies and firms meeting lender criteria',
    ],
    eligibility: [
      'Business income or rental income sufficient to service the loan',
      'Acceptable credit history of the borrower or entity',
      'Clear title on the commercial property',
      'Lender-specific loan-to-value and income criteria',
    ],
    documents: [
      'Identity and address proof of promoters',
      'Business financials and ITRs',
      'Bank statements for the required period',
      'Property title documents and sale agreement',
      'Details of existing loans, if any',
      'Rental agreements where applicable',
    ],
    process: [
      { title: 'Share Requirements', description: 'Share the property details and funding need.' },
      { title: 'Discuss Options', description: 'We explain indicative options from active lenders.' },
      { title: 'Eligibility & Documents', description: 'We guide you on eligibility and documentation.' },
      { title: 'Lender Submission', description: 'Your application is submitted to the institution.' },
      { title: 'Application Assistance', description: 'We coordinate valuation, legal checks and follow-ups.' },
    ],
    faqs: [
      {
        question: 'Can I buy commercial property with a residential home loan?',
        answer:
          'Generally no — commercial property purchases typically require a commercial property loan or LAP structure. We help you route the application correctly.',
      },
      {
        question: 'Is rental income considered for eligibility?',
        answer:
          'Many lenders consider existing or projected rental income, especially in lease rental discounting structures. Assessment methods vary by lender.',
      },
      {
        question: 'What loan-to-value can I expect?',
        answer:
          'LTV norms for commercial property vary by lender and property type and are subject to the respective lender’s current terms. We do not publish fixed percentages.',
      },
    ],
  },
];

export const getProduct = (slug: string) =>
  loanProducts.find((p) => p.slug === slug);
