export interface Business {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  heroImage: string;
  backgroundImage: string;
  teamImage: string;
  ctaImage: string;
}

export const businesses: Business[] = [
  {
    id: 1,
    slug: "structural-engineering",
    title: "Structural Engineering",
    shortTitle: "Structural",
    category: "Engineering",
    description:
      "Advanced structural engineering, retrofitting, inspection and rehabilitation services.",
    heroImage: "/images/businesses/structural-engineering/hero.webp",
    backgroundImage:
      "/images/businesses/structural-engineering/background.webp",
    teamImage: "/images/businesses/structural-engineering/team.webp",
    ctaImage: "/images/businesses/structural-engineering/cta.webp",
  },

  {
    id: 2,
    slug: "pipeline-fire-safety",
    title: "Pipeline & Fire Safety",
    shortTitle: "Fire Safety",
    category: "Industrial",
    description:
      "Medical gas pipeline systems, fire protection and industrial pipeline solutions.",
    heroImage: "/images/businesses/pipeline-fire-safety/hero.webp",
    backgroundImage:
      "/images/businesses/pipeline-fire-safety/background.webp",
    teamImage: "/images/businesses/pipeline-fire-safety/team.webp",
    ctaImage: "/images/businesses/pipeline-fire-safety/cta.webp",
  },

  {
    id: 3,
    slug: "consultant-structure-engineering",
    title: "Consultant & Structure Engineering",
    shortTitle: "Consultancy",
    category: "Engineering",
    description:
      "Architectural planning, structural analysis, BIM and engineering consultancy.",
    heroImage:
      "/images/businesses/consultant-structure-engineering/hero.webp",
    backgroundImage:
      "/images/businesses/consultant-structure-engineering/background.webp",
    teamImage:
      "/images/businesses/consultant-structure-engineering/team.webp",
    ctaImage:
      "/images/businesses/consultant-structure-engineering/cta.webp",
  },

  // Continue remaining businesses...
];
