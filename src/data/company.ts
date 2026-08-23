export interface CompanyPillar {
  id: number;
  title: string;
  description: string;
}

export interface CompanyHighlight {
  id: number;
  label: string;
  value: string;
}

export const COMPANY_DATA = {
  name: "Harshly Group",

  introduction:
    "Harshly Group is a multidisciplinary organization focused on bridging complex challenges with innovative, reliable, and sustainable solutions. The group works across diverse sectors with an emphasis on operational excellence, technology, collaboration, and long-term stakeholder value.",

  shortIntroduction:
    "A multidisciplinary group delivering future-ready solutions across engineering, technology, consulting, education, finance, mobility, infrastructure, and sustainable operations.",

  mission:
    "To deliver innovative, reliable, and high-quality solutions that improve efficiency, strengthen organizational resilience, and support continuous growth.",

  vision:
    "To become a benchmark of excellence by leading industries through progressive technology, collaborative talent, sustainable practices, and a customer-focused approach.",

  multidisciplinaryApproach:
    "Harshly Group combines engineering expertise, strategic thinking, emerging technologies, skill development, and sustainable operations to address complex business and infrastructure challenges.",

  innovationCommitment:
    "The group is committed to adopting practical technology, strengthening capabilities, and developing solutions that support long-term progress across multiple sectors.",

  sustainabilityCommitment:
    "Sustainability is considered an important part of decision-making, with a focus on responsible operations, future-ready solutions, safety, and long-term value creation.",

  pillars: [
    {
      id: 1,
      title: "Innovative Engineering and Technology",
      description:
        "Applying engineering knowledge and practical technology to create reliable and future-ready solutions.",
    },
    {
      id: 2,
      title: "Strategic Consulting and Growth",
      description:
        "Supporting organizations through structured thinking, informed decisions, and long-term growth strategies.",
    },
    {
      id: 3,
      title: "Skill Development and Education",
      description:
        "Strengthening talent, practical learning, and professional capabilities for a changing business environment.",
    },
    {
      id: 4,
      title: "Sustainable Operations",
      description:
        "Promoting responsible practices, operational efficiency, safety, and long-term stakeholder value.",
    },
  ] satisfies CompanyPillar[],

  highlights: [
    {
      id: 1,
      value: "10",
      label: "Business Verticals",
    },
    {
      id: 2,
      value: "Multi-Sector",
      label: "Expertise",
    },
    {
      id: 3,
      value: "Future-Ready",
      label: "Solutions",
    },
    {
      id: 4,
      value: "Sustainable",
      label: "Approach",
    },
  ] satisfies CompanyHighlight[],
} as const;

export type CompanyData = typeof COMPANY_DATA;