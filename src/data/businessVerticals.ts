export interface BusinessVertical {
  id: number;
  number: string;
  title: string;
  image: string;
  href: string;
  shortDescription: string;
}

export const BUSINESS_VERTICALS: BusinessVertical[] = [
  {
    id: 1,
    number: "01",
    title: "Structure Engineering",
    image: "/images/businesses/business-structure-engineering.webp",
    href: "/businesses/structure-engineering-retrofitting",
    shortDescription:
      "Advanced structural engineering, strengthening, and retrofitting solutions.",
  },
  {
    id: 2,
    number: "02",
    title: "Pipeline and Fire Safety",
    image: "/images/businesses/business-pipeline-fire-safety.webp",
    href: "/businesses/pipeline-fire-safety",
    shortDescription:
      "Integrated pipeline engineering and fire-safety solutions.",
  },
  {
    id: 3,
    number: "03",
    title: "Structural Consulting",
    image: "/images/businesses/business-structural-consulting.webp",
    href: "/businesses/consulting-structural-engineering",
    shortDescription:
      "Professional consulting support for complex structural projects.",
  },
  {
    id: 4,
    number: "04",
    title: "Infrastructure",
    image: "/images/businesses/business-infrastructure.webp",
    href: "/businesses/infrastructure",
    shortDescription:
      "Infrastructure planning, engineering support, and sustainable development.",
  },
  {
    id: 5,
    number: "05",
    title: "Electric Mobility",
    image: "/images/businesses/business-electric-mobility.webp",
    href: "/businesses/ev",
    shortDescription:
      "Future-ready electric mobility and EV ecosystem solutions.",
  },
];
