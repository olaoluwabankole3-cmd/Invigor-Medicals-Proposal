export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  icon: string;
  comparisonBefore: string;
  comparisonAfter: string;
  mockScreen: 'home' | 'declutter' | 'portal' | 'adherence';
}

export interface WorkflowStep {
  id: number;
  phase: string;
  title: string;
  description: string;
  impactNote: string;
  actionDetails: {
    label: string;
    value: string;
  }[];
  mockUp: {
    status: string;
    stepTitle: string;
    bodyText: string;
    graphicType: 'rx-upload' | 'verification-screen' | 'delivery-route';
  };
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  pharmacy: string;
}
