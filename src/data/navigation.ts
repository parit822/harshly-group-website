import { SITE_CONFIG } from "@/constants/site";
import type {
  FooterLinkGroup,
  NavigationItem,
} from "@/types/navigation";

export const MAIN_NAVIGATION: NavigationItem[] = [
  {
    label: "Home",
    href: SITE_CONFIG.routes.home,
  },
  {
    label: "About Us",
    href: SITE_CONFIG.routes.about,
    children: [
      {
        label: "About Harshly Group",
        href: SITE_CONFIG.routes.about,
        description:
          "Learn about Harshly Group, its multidisciplinary approach and long-term vision.",
      },
      {
        label: "Mission, Vision and Values",
        href: SITE_CONFIG.routes.missionVisionValues,
        description:
          "Explore the mission, vision and values that guide the organization.",
      },
    ],
  },
  {
    label: "Businesses",
    href: SITE_CONFIG.routes.businesses,
    children: [
      {
        label: "All Businesses",
        href: "/businesses",
      },
      {
        label: "Structural Engineering & Retrofitting",
        href: "/businesses/structure-engineering-retrofitting",
      },
      {
        label: "Pipeline & Fire Safety",
        href: "/businesses/pipeline-fire-safety",
      },
      {
        label: "Consulting & Structure Engineering",
        href: "/businesses/consultant-structure-engineering",
      },
      {
        label: "Infrastructure",
        href: "/businesses/infrastructure",
      },
      {
        label: "Electric Mobility",
        href: "/businesses/ev",
      },
      {
        label: "Automations & Switchgears",
        href: "/businesses/automation-switchgears",
      },
      {
        label: "Defence & Precision Technologies",
        href: "/businesses/defence-precision-technologies",
      },
      {
        label: "Finance & FinTech",
        href: "/businesses/finance",
      },
      {
        label: "Girijex Pharmaceuticals",
        href: "/businesses/girijex-pharmaceuticals",
      },
      {
        label: "Girijex Food & Ingredients",
        href: "/businesses/girijex-food-ingredients",
      },
      {
        label: "Chemicals India",
        href: "/businesses/chemicals-india",
      },
      {
        label: "Education & EdTech",
        href: "/businesses/education-edtech",
      },
      {
        label: "Lifts & Construction Equipment",
        href: "/businesses/lifts-construction-equipment",
      },
      {
        label: "Novus Spouts — Software & AI",
        href: "/businesses/novus-spouts",
      },
      {
        label: "Water & Enviro Solutions",
        href: "/businesses/water-enviro-solutions",
      },
    ],
  },
  {
    label: "Group Companies",
    href: SITE_CONFIG.routes.groupCompanies,
  },
  {
    label: "Projects",
    href: SITE_CONFIG.routes.projects,
  },
  {
    label: "Sustainability",
    href: SITE_CONFIG.routes.sustainability,
  },
  {
    label: "Gallery",
    href: SITE_CONFIG.routes.gallery,
  },
  {
    label: "Careers",
    href: SITE_CONFIG.routes.careers,
  },
  {
    label: "Contact Us",
    href: SITE_CONFIG.routes.contact,
  },
];

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    title: "Company",
    links: [
      {
        label: "About Us",
        href: SITE_CONFIG.routes.about,
      },
      {
        label: "Mission, Vision and Values",
        href: SITE_CONFIG.routes.missionVisionValues,
      },
      {
        label: "Group Companies",
        href: SITE_CONFIG.routes.groupCompanies,
      },
      {
        label: "Careers",
        href: SITE_CONFIG.routes.careers,
      },
    ],
  },
  {
    title: "Explore",
    links: [
      {
        label: "Our Businesses",
        href: SITE_CONFIG.routes.businesses,
      },
      {
        label: "Projects",
        href: SITE_CONFIG.routes.projects,
      },
      {
        label: "Sustainability",
        href: SITE_CONFIG.routes.sustainability,
      },
      {
        label: "Gallery",
        href: SITE_CONFIG.routes.gallery,
      },
    ],
  },
  {
    title: "Support",
    links: [
      {
        label: "Contact Us",
        href: SITE_CONFIG.routes.contact,
      },
      {
        label: "Downloads",
        href: SITE_CONFIG.routes.downloads,
      },
      {
        label: "Privacy Policy",
        href: SITE_CONFIG.routes.privacyPolicy,
      },
      {
        label: "Terms and Conditions",
        href: SITE_CONFIG.routes.terms,
      },
    ],
  },
];