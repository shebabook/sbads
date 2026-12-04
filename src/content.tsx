import {
  Search,
  BarChart3,
  Share2,
  PenTool,
  Mail,
  Layout,
} from "lucide-react";
import { AgencyContent, Language } from "./types";

export const ENGLISH_CONTENT: AgencyContent = {
  brand: {
    name: "SBAds Solutions Agency",
    shortName: "SBAds",
    tagline: "We Build Brands That Dominate Digitally",
    logoText: "S",
  },
  nav: {
    links: [
      { name: "Services", href: "#services" },
      { name: "Case Studies", href: "#case-studies" },
      { name: "Process", href: "#process" },
      { name: "Contact", href: "#contact" },
    ],
    cta: "Get a Free Call",
  },
  hero: {
    headline: "We Make Your Brand",
    headlineAccent: "Impossible",
    headlineSuffix: "to Ignore.",
    subheadline:
      "Performance-driven digital marketing strategies that grow traffic, leads, and revenue for ambitious brands.",
    ctaPrimary: "Get a Free Strategy Call",
    ctaSecondary: "See Our Work",
  },
  ticker: [
    "SEO",
    "PPC Ads",
    "Social Media",
    "Content",
    "Email Marketing",
    "Web Design",
    "Analytics",
  ],
  socialProof: {
    label: "Trusted by growth-focused brands worldwide",
    brands: ["Brand A", "Brand B", "Brand C", "Brand D", "Brand E", "Brand F"],
  },
  services: {
    label: "Our Expertise",
    heading: "What We Do Best",
    description:
      "We combine data-driven precision with high-impact creative execution.",
    learnMoreText: "Learn More",
    items: [
      {
        icon: <Search />,
        title: "SEO & Organic Growth",
        description:
          "Dominate search results and earn long-term traffic that converts into loyal customers.",
      },
      {
        icon: <BarChart3 />,
        title: "Paid Ads (Google/Meta)",
        description:
          "Hyper-targeted campaigns designed to maximize ROI and scale your revenue predictably.",
      },
      {
        icon: <Share2 />,
        title: "Social Media Management",
        description:
          "Build a community around your brand with strategic content and consistent engagement.",
      },
      {
        icon: <PenTool />,
        title: "Content Marketing",
        description:
          "Compelling storytelling that positions you as the authority and drives organic action.",
      },
      {
        icon: <Mail />,
        title: "Email Automation",
        description:
          "Nurture leads and increase lifetime value with personalized, high-performance flows.",
      },
      {
        icon: <Layout />,
        title: "Web Design & CRO",
        description:
          "Beautiful, fast-loading websites optimized for the only metric that matters: conversions.",
      },
    ],
  },
  whyChooseUs: {
    heading: "Results-First. Strategy-Led. Always Transparent.",
    bullets: [
      "Data-driven campaigns",
      "Dedicated account manager",
      "Real-time reporting dashboard",
      "ROI-focused approach",
    ],
    stats: [
      { value: "200+", label: "Brands Grown" },
      { value: "3.8x", label: "Average ROAS" },
      { value: "98%", label: "Client Retention" },
    ],
  },
  process: {
    label: "Our Blueprint",
    heading: "How We Work",
    steps: [
      {
        number: "01",
        title: "Discovery & Audit",
        description: "We dive deep into your data to find hidden opportunities.",
      },
      {
        number: "02",
        title: "Strategy Blueprint",
        description:
          "A custom roadmap built for aggressive and sustainable growth.",
      },
      {
        number: "03",
        title: "Launch & Execute",
        description:
          "Our specialists deploy high-impact assets and campaigns.",
      },
      {
        number: "04",
        title: "Optimize & Scale",
        description:
          "Continuous iteration to wring every drop of value from your budget.",
      },
    ],
  },
  caseStudies: {
    heading: "Proof Is in the Numbers",
    subheadline: "Real results for real ambitious brands.",
    readMoreText: "Read Case Study",
    items: [
      {
        tag: "E-Commerce",
        type: "Paid Search & Social",
        result: "+482% Revenue growth in 6 months",
        description:
          "How we scaled a lifestyle brand from five figures to seven.",
      },
      {
        tag: "SaaS",
        type: "SEO & Content",
        result: "2,500+ Demo Requests generated",
        description:
          "Dominating the competitive B2B landscape with organic authority.",
      },
      {
        tag: "Luxury Fashion",
        type: "Full Funnel Strategy",
        result: "12.4x ROAS on Black Friday",
        description:
          "A masterclass in high-ticket conversion and brand storytelling.",
      },
    ],
  },
  testimonials: {
    heading: "What Our Clients Say",
    items: [
      {
        name: "Sarah Jenkins",
        role: "CEO at Radiant Glow",
        text: "SBAds didn't just run ads; they understood our soul map. Our revenue didn't just grow; it dominated.",
        rating: 5,
      },
      {
        name: "Michael Chen",
        role: "Marketing Director at FlowSaaS",
        text: "Finally an agency that speaks ROAS fluently. Every dollar we spent was tracked, measured, and multiplied.",
        rating: 5,
      },
      {
        name: "David Miller",
        role: "Founder of Peak Gear",
        text: "From zero to page one in a market I thought was impossible. Their SEO strategy is essentially a superpower.",
        rating: 5,
      },
    ],
  },
  ctaBanner: {
    heading: "Ready to 10x Your Digital Presence?",
    subheadline:
      "Let's build a strategy tailored to your goals — no fluff, just results.",
    ctaText: "Book Your Free Call",
  },
  contact: {
    heading: "Let's Talk Growth",
    description:
      "Ready to start your project? Fill out the form below or reach out directly.",
    address: "Gulshan 2, Dhaka, Bangladesh",
    email: "growth@sbadssolutions.com",
    phone: "+880 1234 567 890",
    pills: ["Reply in 24hrs", "Free Strategy Session", "No Commitment"],
    officeLabel: "Office",
    emailLabel: "Email",
    phoneLabel: "Phone",
    form: {
      nameLabel: "Your Name (Optional)",
      namePlaceholder: "John Doe",
      emailLabel: "Email (Optional)",
      emailPlaceholder: "john@example.com",
      interestLabel: "Interest (Optional)",
      interestOptions: [
        "SEO & Organic Growth",
        "Paid Ads",
        "Social Media",
        "Web Design",
      ],
      messageLabel: "Message (Optional)",
      messagePlaceholder: "Tell us about your goals...",
      submitText: "Send My Message",
      successMessage:
        "Thank you! We received your message and will get back to you within 24 hours.",
    },
  },
  footer: {
    description:
      "We Build Brands That Dominate Digitally. Performance-driven marketing for high-growth companies.",
    socials: ["LinkedIn", "Instagram", "Twitter"],
    servicesHeading: "Services",
    serviceLinks: [
      "SEO & Growth",
      "Paid Ads",
      "Social Media",
      "Content",
      "Email",
    ],
    companyHeading: "Company",
    companyLinks: ["About Us", "Case Studies", "Contact Us", "Careers"],
    contactHeading: "Contact Info",
    copyright: "© 2024 SBAds Solutions Agency. All Rights Reserved.",
  },
};

export const BENGALI_CONTENT: AgencyContent = {
  brand: {
    name: "এসবিঅ্যাডস সল্যুশনস এজেন্সি",
    shortName: "এসবিঅ্যাডস",
    tagline: "আমরা তৈরি করি ডিজিটাল জগতে নেতৃত্ব দেওয়া ব্র্যান্ড",
    logoText: "S",
  },
  nav: {
    links: [
      { name: "সেবাসমূহ", href: "#services" },
      { name: "কেস স্টাডি", href: "#case-studies" },
      { name: "কাজের প্রক্রিয়া", href: "#process" },
      { name: "যোগাযোগ", href: "#contact" },
    ],
    cta: "ফ্রি কল বুক করুন",
  },
  hero: {
    headline: "আমরা আপনার ব্র্যান্ডকে করি",
    headlineAccent: "অপ্রতিরোধ্য",
    headlineSuffix: "ও অনন্য।",
    subheadline:
      "ডেটা-নির্ভর ও ফলাফলকেন্দ্রিক ডিজিটাল মার্কেটিং কৌশল, যা উচ্চাকাঙ্ক্ষী ব্র্যান্ডের ট্রাফিক, লিড এবং আয় বহুগুণ বাড়িয়ে তোলে।",
    ctaPrimary: "ফ্রি স্ট্র্যাটেজি কল নিন",
    ctaSecondary: "আমাদের কাজ দেখুন",
  },
  ticker: [
    "এসইও (SEO)",
    "পেইড অ্যাডস",
    "সোশ্যাল মিডিয়া",
    "কনটেন্ট মার্কেটিং",
    "ইমেইল মার্কেটিং",
    "ওয়েব ডিজাইন",
    "অ্যানালিটিক্স",
  ],
  socialProof: {
    label: "বিশ্বজুড়ে অগ্রগামী ব্র্যান্ডগুলোর আস্থার প্রতীক",
    brands: [
      "ব্র্যান্ড এ",
      "ব্র্যান্ড বি",
      "ব্র্যান্ড সি",
      "ব্র্যান্ড ডি",
      "ব্র্যান্ড ই",
      "ব্র্যান্ড এফ",
    ],
  },
  services: {
    label: "আমাদের দক্ষতা",
    heading: "আমাদের মূল সেবাসমূহ",
    description:
      "আমরা ডেটা-নির্ভর সূক্ষ্ম বিশ্লেষণ এবং সৃজনশীল বাস্তবায়নের মাধ্যমে সেরা ফলাফল নিশ্চিত করি।",
    learnMoreText: "বিস্তারিত জানুন",
    items: [
      {
        icon: <Search />,
        title: "এসইও ও অর্গানিক গ্রোথ",
        description:
          "সার্চ রেজাল্টে শীর্ষে থাকুন এবং দীর্ঘমেয়াদী ট্রাফিক অর্জন করুন যা স্থায়ী গ্রাহকে রূপান্তরিত হয়।",
      },
      {
        icon: <BarChart3 />,
        title: "পেইড অ্যাডস (গুগল ও মেটা)",
        description:
          "সঠিক লক্ষ্যভিত্তিক ক্যাম্পেইন যা আপনার ROI সর্বোচ্চ করে এবং আয় নিশ্চিতভাবে বৃদ্ধি করে।",
      },
      {
        icon: <Share2 />,
        title: "সোশ্যাল মিডিয়া ম্যানেজমেন্ট",
        description:
          "কৌশলগত কনটেন্ট ও নিয়মিত এনগেজমেন্টের মাধ্যমে আপনার ব্র্যান্ডের চারপাশে শক্তিশালী কমিউনিটি গড়ে তুলুন।",
      },
      {
        icon: <PenTool />,
        title: "কনটেন্ট মার্কেটিং",
        description:
          "আকর্ষণীয় ও তথ্যবহুল স্টোরিটেলিং যা আপনার ব্র্যান্ডকে ইন্ডাস্ট্রির শীর্ষে প্রতিষ্ঠিত করে।",
      },
      {
        icon: <Mail />,
        title: "ইমেইল অটোমেশন",
        description:
          "পার্সোনালাইজড ও হাই-কনভার্টিং অটোমেশন ফ্লো-এর মাধ্যমে লিড নার্সার এবং গ্রাহকের আজীবন মূল্য বাড়ান।",
      },
      {
        icon: <Layout />,
        title: "ওয়েব ডিজাইন ও সিআরও",
        description:
          "আধুনিক, দ্রুতগতির এবং কনভার্শন-অপ্টিমাইজড ওয়েবসাইট যা ভিজিটরকে ক্রেতায় রূপান্তর করে।",
      },
    ],
  },
  whyChooseUs: {
    heading: "ফলাফল প্রথম। কৌশল-নির্ভর। সম্পূর্ণ স্বচ্ছ।",
    bullets: [
      "ডেটা-নির্ভর মার্কেটিং ক্যাম্পেইন",
      "ডেডিকেটেড অ্যাকাউন্ট ম্যানেজার",
      "রিয়েল-টাইম রিপোর্টিং ড্যাশবোর্ড",
      "সম্পূর্ণ ROI-কেন্দ্রিক পরিকল্পনা",
    ],
    stats: [
      { value: "২০০+", label: "সফল ব্র্যান্ড গ্রোথ" },
      { value: "৩.৮x", label: "গড় ROAS" },
      { value: "৯৮%", label: "ক্লায়েন্ট ধরে রাখার হার" },
    ],
  },
  process: {
    label: "আমাদের কর্মপদ্ধতি",
    heading: "আমরা যেভাবে কাজ করি",
    steps: [
      {
        number: "০১",
        title: "অডিট ও বিশ্লেষণ",
        description:
          "আপনার ব্যবসার ডেটা গভীরভাবে বিশ্লেষণ করে লুকানো সম্ভাবনাসমূহ খুঁজে বের করি।",
      },
      {
        number: "০২",
        title: "স্ট্র্যাটেজি ব্লুপ্রিন্ট",
        description:
          "দ্রুত ও টেকসই প্রবৃদ্ধির জন্য তৈরি করা হয় একটি কাস্টম রোডম্যাপ।",
      },
      {
        number: "০৩",
        title: "লঞ্চ ও বাস্তবায়ন",
        description:
          "আমাদের বিশেষজ্ঞ দল উচ্চ-প্রভাবশালী ক্যাম্পেইন ও কনটেন্ট চালু করে।",
      },
      {
        number: "০৪",
        title: "অপ্টিমাইজ ও স্কেল",
        description:
          "নিয়মিত পর্যালোচনা ও উন্নয়নের মাধ্যমে আপনার বাজেটের সর্বোচ্চ রিটার্ন নিশ্চিত করি।",
      },
    ],
  },
  caseStudies: {
    heading: "পরিসংখ্যানেই আমাদের সাফল্যের প্রমাণ",
    subheadline: "উচ্চাকাঙ্ক্ষী ব্র্যান্ডগুলোর জন্য অর্জিত বাস্তব সাফল্য।",
    readMoreText: "কেস স্টাডি পড়ুন",
    items: [
      {
        tag: "ই-কমার্স",
        type: "পেইড সার্চ ও সোশ্যাল",
        result: "৬ মাসে +৪৮২% বিক্রয় বৃদ্ধি",
        description:
          "একটি লাইফস্টাইল ব্র্যান্ডকে পাঁচ অঙ্কের আয় থেকে সাত অঙ্কে উন্নীত করার গল্প।",
      },
      {
        tag: "সাস (SaaS)",
        type: "এসইও ও কনটেন্ট",
        result: "২,৫০০+ ডেমো রিকোয়েস্ট অর্জন",
        description:
          "অর্গানিক অথরিটির মাধ্যমে প্রতিযোগিতামূলক বি-টু-বি মার্কেটে শীর্ষস্থান দখল।",
      },
      {
        tag: "লাক্সারি ফ্যাশন",
        type: "ফুল ফানেল স্ট্র্যাটেজি",
        result: "ব্ল্যাক ফ্রাইডেতে ১২.৪x ROAS",
        description:
          "হাই-টিকেট কনভার্শন এবং ব্র্যান্ড স্টোরিটেলিংয়ের অনন্য উদাহরণ।",
      },
    ],
  },
  testimonials: {
    heading: "আমাদের ক্লায়েন্টদের মতামত",
    items: [
      {
        name: "সারাহ জেনকিন্স",
        role: "সিইও, রেডিয়েন্ট গ্লো",
        text: "এসবিঅ্যাডস শুধু বিজ্ঞাপন চালায়নি; তারা আমাদের ব্র্যান্ডের মূল লক্ষ্য বুঝে কাজ করেছে। আমাদের বিক্রয় অভাবনীয়ভাবে বেড়েছে।",
        rating: 5,
      },
      {
        name: "মাইকেল চেন",
        role: "মার্কেটিং ডিরেক্টর, ফ্লোসাস",
        text: "অবশেষে এমন একটি এজেন্সি পেলাম যারা প্রকৃত ROAS বোঝে। আমাদের প্রতিটি টাকার হিসাব ও রিটার্ন ছিল স্বচ্ছ এবং বহুগুণ।",
        rating: 5,
      },
      {
        name: "ডেভিড মিলার",
        role: "প্রতিষ্ঠাতা, পিক গিয়ার",
        text: "যে মার্কেটে র‍্যাঙ্ক করা অসম্ভব মনে হয়েছিল, সেখানে আমরা প্রথম পাতায় চলে এসেছি। তাদের এসইও কৌশল সত্যিই অসাধারণ।",
        rating: 5,
      },
    ],
  },
  ctaBanner: {
    heading: "আপনার ডিজিটাল উপস্থিতি ১০ গুণ বাড়াতে প্রস্তুত?",
    subheadline:
      "আসুন আপনার লক্ষ্য অনুযায়ী কার্যকরী কৌশল তৈরি করি — কোনো অযথা কথা নয়, শুধু বাস্তব ফলাফল।",
    ctaText: "ফ্রি কল বুক করুন",
  },
  contact: {
    heading: "আসুন আপনার ব্যবসার প্রবৃদ্ধি নিয়ে কথা বলি",
    description:
      "আপনার প্রজেক্ট শুরু করতে প্রস্তুত? নিচের ফর্মটি পূরণ করুন অথবা সরাসরি আমাদের সাথে যোগাযোগ করুন।",
    address: "গুলশান ২, ঢাকা, বাংলাদেশ",
    email: "growth@sbadssolutions.com",
    phone: "+৮৮০ ১২৩৪ ৫৬৭ ৮৯০",
    pills: [
      "২৪ ঘণ্টার মধ্যে উত্তর",
      "ফ্রি স্ট্র্যাটেজি সেশন",
      "কোনো বাধ্যবাধকতা নেই",
    ],
    officeLabel: "অফিস",
    emailLabel: "ইমেইল",
    phoneLabel: "ফোন",
    form: {
      nameLabel: "আপনার নাম (ঐচ্ছিক)",
      namePlaceholder: "আপনার নাম লিখুন",
      emailLabel: "ইমেইল (ঐচ্ছিক)",
      emailPlaceholder: "example@domain.com",
      interestLabel: "আগ্রহের সেবা (ঐচ্ছিক)",
      interestOptions: [
        "এসইও ও অর্গানিক গ্রোথ",
        "পেইড অ্যাডস",
        "সোশ্যাল মিডিয়া",
        "ওয়েব ডিজাইন",
      ],
      messageLabel: "বার্তা (ঐচ্ছিক)",
      messagePlaceholder: "আপনার ব্যবসার লক্ষ্য সম্পর্কে জানান...",
      submitText: "বার্তা পাঠান",
      successMessage:
        "ধন্যবাদ! আপনার বার্তাটি পেয়েছি, আমরা ২৪ ঘণ্টার মধ্যে আপনার সাথে যোগাযোগ করব।",
    },
  },
  footer: {
    description:
      "আমরা তৈরি করি ডিজিটাল জগতে নেতৃত্ব দেওয়া ব্র্যান্ড। দ্রুত বর্ধনশীল কোম্পানির জন্য পারফরম্যান্স-ভিত্তিক ডিজিটাল মার্কেটিং।",
    socials: ["LinkedIn", "Instagram", "Twitter"],
    servicesHeading: "সেবাসমূহ",
    serviceLinks: [
      "এসইও ও গ্রোথ",
      "পেইড অ্যাডস",
      "সোশ্যাল মিডিয়া",
      "কনটেন্ট",
      "ইমেইল",
    ],
    companyHeading: "কোম্পানি",
    companyLinks: ["আমাদের সম্পর্কে", "কেস স্টাডি", "যোগাযোগ", "ক্যারিয়ার"],
    contactHeading: "যোগাযোগের তথ্য",
    copyright: "© ২০২৪ এসবিঅ্যাডস সল্যুশনস এজেন্সি। সর্বস্বত্ব সংরক্ষিত।",
  },
};

export const LOCALIZED_CONTENT: Record<Language, AgencyContent> = {
  en: ENGLISH_CONTENT,
  bn: BENGALI_CONTENT,
};
