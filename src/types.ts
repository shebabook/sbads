import { ReactNode } from "react";

export interface NavLink {
  name?: string;
  href?: string;
}

export interface ServiceItem {
  icon?: ReactNode;
  title?: string;
  description?: string;
  href?: string;
}

export interface StatItem {
  value?: string;
  label?: string;
}

export interface ProcessStep {
  number?: string;
  title?: string;
  description?: string;
}

export interface CaseStudy {
  tag?: string;
  type?: string;
  result?: string;
  description?: string;
  href?: string;
}

export interface Testimonial {
  name?: string;
  role?: string;
  text?: string;
  rating?: number;
}

export type Language = "en" | "bn";

export interface AgencyContent {
  brand?: {
    name?: string;
    shortName?: string;
    tagline?: string;
    logoText?: string;
  };
  nav?: {
    links?: NavLink[];
    cta?: string;
  };
  hero?: {
    headline?: string;
    headlineAccent?: string;
    headlineSuffix?: string;
    subheadline?: string;
    ctaPrimary?: string;
    ctaSecondary?: string;
  };
  ticker?: string[];
  socialProof?: {
    label?: string;
    brands?: string[];
  };
  services?: {
    label?: string;
    heading?: string;
    description?: string;
    learnMoreText?: string;
    items?: ServiceItem[];
  };
  whyChooseUs?: {
    heading?: string;
    bullets?: string[];
    stats?: StatItem[];
  };
  process?: {
    label?: string;
    heading?: string;
    steps?: ProcessStep[];
  };
  caseStudies?: {
    heading?: string;
    subheadline?: string;
    readMoreText?: string;
    items?: CaseStudy[];
  };
  testimonials?: {
    heading?: string;
    items?: Testimonial[];
  };
  ctaBanner?: {
    heading?: string;
    subheadline?: string;
    ctaText?: string;
  };
  contact?: {
    heading?: string;
    description?: string;
    address?: string;
    email?: string;
    phone?: string;
    pills?: string[];
    officeLabel?: string;
    emailLabel?: string;
    phoneLabel?: string;
    form?: {
      nameLabel?: string;
      namePlaceholder?: string;
      emailLabel?: string;
      emailPlaceholder?: string;
      interestLabel?: string;
      interestOptions?: string[];
      messageLabel?: string;
      messagePlaceholder?: string;
      submitText?: string;
      successMessage?: string;
    };
  };
  footer?: {
    description?: string;
    socials?: string[];
    servicesHeading?: string;
    serviceLinks?: string[];
    companyHeading?: string;
    companyLinks?: string[];
    contactHeading?: string;
    copyright?: string;
  };
}
