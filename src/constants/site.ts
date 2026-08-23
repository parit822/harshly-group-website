export const SITE_CONFIG = {
  name: "Harshly Group",
  shortName: "Harshly Group",

  description:
    "Harshly Group is a multidisciplinary organization focused on innovative engineering, strategic growth, skill development, and sustainable operations.",

  url: "",

  logo: {
    src: "/images/logo/harshly-group-logo.webp",
    alt: "Harshly Group",
    width: 1400,
    height: 202,
  },

  contact: {
    email: "",
    phone: "",
    address: "",
    workingHours: "",
    careersEmail: "",
    mapUrl: "",
  },

  socialLinks: {
    linkedin: "",
    instagram: "",
    youtube: "",
    facebook: "",
    x: "",
  },

  routes: {
    home: "/",
    about: "/about",
    missionVisionValues: "/mission-vision-values",
    businesses: "/businesses",
    groupCompanies: "/group-companies",
    projects: "/projects",
    sustainability: "/sustainability",
    gallery: "/gallery",
    careers: "/careers",
    contact: "/contact",
    downloads: "/downloads",
    privacyPolicy: "/privacy-policy",
    terms: "/terms",
  },

  copyright: {
    year: new Date().getFullYear(),
    companyName: "Harshly Group",
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
