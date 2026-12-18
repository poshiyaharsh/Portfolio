import type { INQUIRY_TYPES } from '@/lib/contact';

export type InquiryCategory = (typeof INQUIRY_TYPES)[number];

export interface CategoryEmailConfig {
  category: InquiryCategory;
  accentColor: string;
  ownerHeading: string;
  ownerSubtitle: string;
  visitorSubjectPrefix: string;
  visitorHeading: string;
  visitorAcknowledgment: string;
  visitorNextStep: string;
}

export const CATEGORY_EMAIL_CONFIG: Record<InquiryCategory, CategoryEmailConfig> = {
  'Job Opportunity': {
    category: 'Job Opportunity',
    accentColor: '#244C9B',
    ownerHeading: 'New Career & Role Inquiry',
    ownerSubtitle: 'A prospective employer or recruiter reached out regarding a full-time role.',
    visitorSubjectPrefix: 'Regarding your career inquiry',
    visitorHeading: 'Thank you for reaching out regarding a role',
    visitorAcknowledgment:
      'I appreciate you considering me for an engineering opportunity with your team. Your note has been received and logged for review.',
    visitorNextStep:
      'I will review the role details you shared and follow up directly with my availability and relevant project context.',
  },
  Internship: {
    category: 'Internship',
    accentColor: '#244C9B',
    ownerHeading: 'New Internship Opportunity',
    ownerSubtitle: 'An organization or team contacted you regarding an internship position.',
    visitorSubjectPrefix: 'Regarding your internship inquiry',
    visitorHeading: 'Thank you for your internship inquiry',
    visitorAcknowledgment:
      'Thank you for getting in touch about an internship opportunity. Your message has been received.',
    visitorNextStep:
      'I will review the details you provided and respond directly regarding next steps and my academic schedule.',
  },
  'Freelance Project': {
    category: 'Freelance Project',
    accentColor: '#14243B',
    ownerHeading: 'New Freelance Project Brief',
    ownerSubtitle: 'A prospective client submitted details for a custom software or AI build.',
    visitorSubjectPrefix: 'Regarding your project inquiry',
    visitorHeading: 'Thank you for sharing your project brief',
    visitorAcknowledgment:
      'Thank you for considering me to build your project. Your scope and requirements have been received.',
    visitorNextStep:
      'I will review your project goals and technical scope, then follow up directly to discuss feasibility and potential next steps.',
  },
  Collaboration: {
    category: 'Collaboration',
    accentColor: '#244C9B',
    ownerHeading: 'New Collaboration Proposal',
    ownerSubtitle: 'A builder, researcher, or creator proposed a technical collaboration.',
    visitorSubjectPrefix: 'Regarding your collaboration note',
    visitorHeading: 'Thank you for proposing a collaboration',
    visitorAcknowledgment:
      'I appreciate you reaching out with a collaboration idea. Your message has been received.',
    visitorNextStep:
      'I will review your proposal and follow up directly if our timelines and technical focus align.',
  },
  'Open Source': {
    category: 'Open Source',
    accentColor: '#14243B',
    ownerHeading: 'New Open-Source Inquiry',
    ownerSubtitle: 'A developer reached out regarding your open-source repositories or tooling.',
    visitorSubjectPrefix: 'Regarding your open-source message',
    visitorHeading: 'Thank you for your open-source note',
    visitorAcknowledgment:
      'Thank you for connecting regarding my open-source projects and developer tooling. Your message has been received.',
    visitorNextStep:
      'I will review your note and follow up directly—for repository-specific issues or pull requests, you are also welcome to open a thread on GitHub.',
  },
  'General Inquiry': {
    category: 'General Inquiry',
    accentColor: '#64748B',
    ownerHeading: 'New Portfolio Message',
    ownerSubtitle: 'A visitor sent a general inquiry through your portfolio.',
    visitorSubjectPrefix: 'Thank you for your message',
    visitorHeading: 'Thank you for getting in touch',
    visitorAcknowledgment:
      'Thank you for reaching out through my portfolio. Your message has been received.',
    visitorNextStep:
      'I will review your note and follow up directly if a response is needed.',
  },
};
