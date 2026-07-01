import { BenefitItem, WorkflowStep, Testimonial } from './types';

export const BENEFITS_DATA: BenefitItem[] = [
  {
    id: 'declutter',
    title: 'Frictionless Intake UX',
    description: 'Simplify patient enrollment and reduce drop-off rates during initial medical intake. Free your team from repetitive paper checks and elevate the virtual care experience.',
    badge: 'Operational Efficiency',
    icon: 'Columns4',
    comparisonBefore: 'High drop-out rates during multi-step manual onboarding. Long delays and complex forms cause patients to abandon the signup funnel entirely.',
    comparisonAfter: 'Streamlined multi-step digital intake. Beautiful interactive guides reduce friction and capture patients immediately to maximize conversion rates.',
    mockScreen: 'declutter'
  },
  {
    id: 'accessibility',
    title: 'Discreet Telemedicine Portals',
    description: 'Empower patients with secure, private telemedicine portals for on-demand refills and automatic clinician prescription tracking, fitting around their lives instead of restricted store hours.',
    badge: 'Seamless Convenience',
    icon: 'Clock',
    comparisonBefore: 'Inconvenient pharmacy counter interactions and public phone calls. Disorganized tracking leaves patients unsure about their active prescription status.',
    comparisonAfter: 'Discreet and secure digital dashboard. Patients track active protocols and manage automated refills privately at any time with total security.',
    mockScreen: 'portal'
  },
  {
    id: 'adherence',
    title: 'Protocol Lifecycle Retention',
    description: 'Maximize patient lifetime value and secure treatment longevity. Programmatic alerts and automated check-ins keep patients engaged, driving consistent recurring revenue for long-term health protocols.',
    badge: 'Clinical Success',
    icon: 'BellRing',
    comparisonBefore: 'Disjointed follow-ups lead to treatment abandonment. Patients lose track of their wellness cycles, and subscriber drop-offs erode long-term customer value.',
    comparisonAfter: 'Predictive retention system automatically coordinates refills and schedules recurring protocols, boosting patient compliance and extending lifetime value.',
    mockScreen: 'adherence'
  }
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 1,
    phase: 'Step 01: Intake',
    title: 'Digital Medical Intake & Consultation',
    description: 'Our simplified medical history and symptom questionnaire upload takes under a minute. Direct intake pipelines remove administrative friction to expedite clinical review.',
    impactNote: 'Designed with ultra-minimal interfaces. Tested to show 94% patient success rates across elderly demographics.',
    actionDetails: [
      { label: 'Time to Submit', value: '18 Seconds' },
      { label: 'Patient Effort', value: 'Extremely Low' },
      { label: 'Rx Validation', value: 'Auto-align Guides' }
    ],
    mockUp: {
      status: 'Active Intake Scan',
      stepTitle: 'Prescription Camera',
      bodyText: 'Complete our simplified history questionnaire and symptom checklist to initiate your secure clinical consultation.',
      graphicType: 'rx-upload'
    }
  },
  {
    id: 2,
    phase: 'Step 02: Verification',
    title: 'Physician Portal Sign-off',
    description: 'A licensed clinician reviews the patient intake history and provides secure dispensing authorization. Instant digital signatures and electronic validation route the approved protocol automatically.',
    impactNote: 'Replaces messy phone verifications. Fully integrates with default PMS architectures.',
    actionDetails: [
      { label: 'Review Time', value: '<45 Seconds' },
      { label: 'System Check', value: 'Drug Conflict Warning' },
      { label: 'Fulfillment Cue', value: 'Instant Label Print' }
    ],
    mockUp: {
      status: 'Awaiting Sign-off',
      stepTitle: 'Clinical Validation',
      bodyText: 'Intake Approved: Semaglutide Protocol (0.5mg/week). Authorized by clinical partner network. Ready for nationwide delivery.',
      graphicType: 'verification-screen'
    }
  },
  {
    id: 3,
    phase: 'Step 03: Dispatch',
    title: 'Discreet Nationwide Shipping',
    description: 'Orders are shipped discreetly to the patient\'s door with live cold-chain transit tracking. Temperature-monitored packaging ensures clinical protocol stability from our pharmacy directly to their home.',
    impactNote: 'Ensures completely transparent logistics. Fosters continuous reassurance for chronic medication buyers.',
    actionDetails: [
      { label: 'Transit Method', value: 'Courier / Express' },
      { label: 'Patient Updates', value: 'SMS + Map Track' },
      { label: 'Counter Wait Time', value: '0 Minutes Saved' }
    ],
    mockUp: {
      status: 'Out for Delivery',
      stepTitle: 'Safe Passage Map',
      bodyText: 'Cold-chain shipment in transit. Real-time temperature checked (38°F). Discreet packaging arriving tomorrow.',
      graphicType: 'delivery-route'
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "By migrating our chronic refilling accounts to our digital app, we solved counter overload entirely. Our local delivery volume exploded by 34%, and patients are happier than ever.",
    author: "Dr. Sarah Henderson, PharmD",
    role: "Chief Pharmacist & Co-Founder",
    pharmacy: "Oakwood Medical & Compounding"
  },
  {
    quote: "The revenue engine was our primary validation. Getting a 20% lift in chronic medication adherence meant over $11,000 in additional recurring monthly revenue that we previously lost to simple patient forgetfulness.",
    author: "Preston Miller",
    role: "Director of Retail Operations",
    pharmacy: "Cascade Health Networks"
  }
];

// Financial impact defaults
export const REVENUE_DEFAULTS = {
  minPatients: 500,
  maxPatients: 50000,
  defaultPatients: 5000,
  minValue: 50,
  maxValue: 500,
  defaultValue: 150,
  adherenceLift: 0.20, // 20%
  acquisitionLift: 0.15, // 15%
  otcLift: 0.12, // 12% attachment rate
  otcAverageValue: 18 // $18 average cart upsell
};
