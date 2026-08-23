export interface BusinessService {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface BusinessCapability {
  id: number;
  title: string;
}

export interface BusinessHighlight {
  id: number;
  title: string;
  description: string;
}

export interface BusinessProject {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface BusinessFaq {
  question: string;
  answer: string;
}

export interface BusinessWhyChoose {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface BusinessProcess {
  id: number;
  title: string;
  description: string;
}

export interface BusinessImages {
  // Main business images
  hero: string;
  about: string;
  background: string;
  team: string;
  cta: string;

  // Service section images
  services: string[];

  // Project section images
  // Can contain 15 or more images
  projects: string[];

  // Additional images
  gallery: string[];
}

export interface Business {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  category: string;

  // Descriptions
  shortDescription: string;
  fullDescription: string;

  // About
  aboutTitle: string;
  aboutPoints: string[];

  // Capabilities
  capabilitiesTitle: string;
  capabilitiesDescription: string;

  // Why Choose
  whyChooseTitle: string;
  whyChooseDescription: string;

  // Highlights
  highlightsTitle: string;
  highlightsDescription: string;

  // Process
  processTitle: string;
  processDescription: string;

  // Industries
  industriesTitle: string;
  industriesDescription: string;

  // FAQ
  faqTitle: string;
  faqDescription: string;

  // CTA
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimaryButton: string;
  ctaSecondaryButton: string;

  // Related Businesses
  relatedTitle: string;
  relatedDescription: string;

  // Services
  servicesTitle: string;
  servicesDescription: string;

  // SEO
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];

  // Hero
  heroFeatures: string[];

  // Homepage business card image
  cardImage: string;

  // Kept for old/temporary compatibility
  heroImage: string;

  // Accessibility
  imageAlt: string;

  // All business images
  images: BusinessImages;

  // Business icon
  icon: string;

  // Business content
  services: BusinessService[];
  capabilities: BusinessCapability[];
  industriesServed: string[];
  highlights: BusinessHighlight[];
  process: BusinessProcess[];
  whyChoose: BusinessWhyChoose[];

  // Projects
  // Supports 15 projects/images or more
  projects: BusinessProject[];

  // FAQ
  faqs: BusinessFaq[];

  // Related business slugs
  relatedBusinesses: string[];

  // Status
  featured: boolean;
  order: number;
  verified: boolean;
}