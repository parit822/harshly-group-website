import type { Business } from "@/types/business";

export const BUSINESSES: Business[] = [
   {
    id: 1,
    slug: "structure-engineering-retrofitting",
    name: "Harshly Structural Engineering & Retrofitting",
    shortName: "Structural Engineering",
    category: "Engineering",

    shortDescription:
      "Structural assessment, strengthening, rehabilitation, and retrofitting solutions for existing and new structures.",

    fullDescription:
      "Harshly Structural Engineering & Retrofitting provides engineering-led solutions for structural assessment, rehabilitation, strengthening, repair, and performance improvement across buildings and infrastructure.",

    cardImage:
      "/images/businesses/business-structure-engineering.webp",

    heroImage:
      "/images/businesses/business-structure-engineering.webp",

    imageAlt:
      "Professional structural engineering and building retrofitting work",

    images: {
      hero: "/images/businesses/structural/hero.webp",
      about: "/images/businesses/structural/about.webp",
      background: "/images/businesses/structural/background.webp",
      team: "/images/businesses/structural/team.webp",
      cta: "/images/businesses/structural/cta.webp",

      // IMPORTANT:
      // These three belong inside BusinessImages
      services: [
        "/images/businesses/structural/inspection.webp",
        "/images/businesses/structural/seismic-retrofitting.webp",
        "/images/businesses/structural/foundation-repair.webp",
        "/images/businesses/structural/bridge-rehabilitation.webp",
        "/images/businesses/structural/heritage-restoration.webp",
        "/images/businesses/structural/industrial-retrofitting.webp",
        "/images/businesses/structural/residential-retrofitting.webp",
        "/images/businesses/structural/column-repair.webp",
        "/images/businesses/structural/waterproofing.webp",
        "/images/businesses/structural/quality-inspection.webp",
      ],

      projects: [
        "/images/businesses/structural/industrial-retrofitting.webp",
        "/images/businesses/structural/heritage-restoration.webp",
        "/images/businesses/structural/residential-retrofitting.webp",
      ],

      gallery: [],
    },

    icon: "Building2",

    services: [
      {
        id: 1,
        title: "Structural Assessment",
        description:
          "Detailed evaluation of existing structural conditions, safety, and performance requirements.",
        image:
          "/images/businesses/structural/inspection.webp",
      },
      {
        id: 2,
        title: "Retrofitting Solutions",
        description:
          "Planning and execution support for strengthening and rehabilitation requirements.",
        image:
          "/images/businesses/structural/seismic-retrofitting.webp",
      },
      {
        id: 3,
        title: "Structural Rehabilitation",
        description:
          "Engineering support for restoring and improving structural performance.",
        image:
          "/images/businesses/structural/foundation-repair.webp",
      },
    ],

    capabilities: [
      { id: 1, title: "Structural Assessment & Analysis" },
      { id: 2, title: "Seismic Retrofitting" },
      { id: 3, title: "Foundation Strengthening" },
      { id: 4, title: "Bridge Rehabilitation" },
      { id: 5, title: "Industrial Structure Retrofitting" },
      { id: 6, title: "Heritage Building Restoration" },
      { id: 7, title: "Concrete Repair & Rehabilitation" },
      { id: 8, title: "Condition Monitoring & Inspection" },
    ],

    industriesServed: [
      "Infrastructure",
      "Industrial Facilities",
      "Commercial Buildings",
      "Residential Towers",
      "Healthcare Facilities",
      "Educational Institutions",
      "Hospitality Projects",
      "Public Structures",
    ],

    servicesTitle:
      "Engineering Solutions Built for Performance",

    servicesDescription:
      "Comprehensive structural engineering services designed for safety, durability and long-term infrastructure performance.",

    highlights: [
      {
        id: 1,
        title: "Engineering-Led Approach",
        description:
          "Every solution is developed using detailed structural analysis and engineering best practices.",
      },
      {
        id: 2,
        title: "500+ Successful Projects",
        description:
          "Extensive experience across commercial, industrial, infrastructure and public projects.",
      },
      {
        id: 3,
        title: "Advanced Inspection Technology",
        description:
          "Modern structural assessment tools ensure accurate diagnostics and planning.",
      },
      {
        id: 4,
        title: "Industry Standard Compliance",
        description:
          "All projects follow IS codes, safety standards and engineering regulations.",
      },
      {
        id: 5,
        title: "Experienced Engineering Team",
        description:
          "Dedicated structural experts delivering practical and innovative engineering solutions.",
      },
      {
        id: 6,
        title: "Long-Term Structural Performance",
        description:
          "Focused on durability, lifecycle improvement and sustainable rehabilitation.",
      },
    ],

    whyChoose: [
      {
        id: 1,
        title: "Experienced Engineering Team",
        description:
          "Highly qualified structural engineers with expertise across complex rehabilitation projects.",
        image:
          "/images/businesses/structural/team.webp",
      },
      {
        id: 2,
        title: "Advanced Inspection Methods",
        description:
          "Modern structural assessment techniques for accurate diagnostics and planning.",
        image:
          "/images/businesses/structural/quality-inspection.webp",
      },
      {
        id: 3,
        title: "Customized Engineering Solutions",
        description:
          "Every rehabilitation strategy is tailored to the structure's condition and operational requirements.",
        image:
          "/images/businesses/structural/inspection.webp",
      },
      {
        id: 4,
        title: "Quality & Safety Compliance",
        description:
          "Strict adherence to engineering standards and construction safety practices.",
        image:
          "/images/businesses/structural/foundation-repair.webp",
      },
      {
        id: 5,
        title: "On-Time Project Delivery",
        description:
          "Efficient planning and execution ensure projects stay on schedule.",
        image:
          "/images/businesses/structural/bridge-rehabilitation.webp",
      },
      {
        id: 6,
        title: "Long-Term Structural Performance",
        description:
          "Solutions focused on durability, reliability, and lifecycle improvement.",
        image:
          "/images/businesses/structural/industrial-retrofitting.webp",
      },
    ],

    process: [
      {
        id: 1,
        title: "Site Inspection",
        description:
          "Comprehensive on-site structural inspection and condition assessment.",
      },
      {
        id: 2,
        title: "Engineering Analysis",
        description:
          "Detailed structural calculations, modelling and performance evaluation.",
      },
      {
        id: 3,
        title: "Solution Design",
        description:
          "Preparation of customized strengthening and rehabilitation strategies.",
      },
      {
        id: 4,
        title: "Execution Support",
        description:
          "Technical supervision during implementation and construction.",
      },
      {
        id: 5,
        title: "Final Quality Review",
        description:
          "Inspection, validation and long-term performance recommendations.",
      },
    ],

    projects: [
      {
        id: 1,
        title: "Industrial Plant Retrofitting",
        category: "Industrial",
        image:
          "/images/businesses/structural/industrial-retrofitting.webp",
        description:
          "Comprehensive strengthening and rehabilitation of an industrial production facility.",
      },
      {
        id: 2,
        title: "Heritage Building Restoration",
        category: "Conservation",
        image:
          "/images/businesses/structural/heritage-restoration.webp",
        description:
          "Structural restoration preserving architectural heritage while improving safety.",
      },
      {
        id: 3,
        title: "Residential Tower Strengthening",
        category: "Residential",
        image:
          "/images/businesses/structural/residential-retrofitting.webp",
        description:
          "Modern retrofitting solutions to improve durability and seismic performance.",
      },
    ],

    heroFeatures: [
      "Structural Assessment",
      "Seismic Strengthening",
      "Foundation Repair",
      "Structural Rehabilitation",
    ],

    aboutTitle:
      "Structural Engineering with Lasting Reliability",

    aboutPoints: [
      "Structural Assessment",
      "Seismic Retrofitting",
      "Foundation Strengthening",
      "Rehabilitation & Restoration",
    ],

    capabilitiesTitle:
      "Engineering Expertise Across Critical Structural Domains",

    capabilitiesDescription:
      "Our multidisciplinary engineering team delivers technically advanced structural solutions for complex infrastructure rehabilitation and strengthening projects.",

    whyChooseTitle:
      "Why Industry Leaders Trust Our Engineering Expertise",

    whyChooseDescription:
      "Delivering engineering excellence through innovation, quality, safety and long-term structural performance.",

    highlightsTitle:
      "Engineering Excellence That Sets Us Apart",

    highlightsDescription:
      "Reliable structural engineering solutions backed by innovation, technical expertise and quality execution.",

    processTitle:
      "How We Deliver Every Engineering Project",

    processDescription:
      "Every project follows a structured engineering workflow ensuring quality, safety and long-term structural reliability.",

    industriesTitle:
      "Engineering Solutions Across Multiple Sectors",

    industriesDescription:
      "Our structural engineering expertise supports a wide range of industries with safe, durable and high-performance solutions.",

    faqTitle:
      "Everything you need to know.",

    faqDescription:
      "Find answers to the most common questions about our structural engineering, rehabilitation and consulting services.",

    faqs: [
      {
        question: "Which industries do you serve?",
        answer:
          "We provide structural engineering services for industrial facilities, commercial buildings, infrastructure, healthcare and residential projects.",
      },
      {
        question: "Do you provide structural assessment?",
        answer:
          "Yes. We perform detailed structural inspections, condition assessments and engineering analysis.",
      },
      {
        question: "Do you provide retrofitting solutions?",
        answer:
          "Yes. We design and supervise structural strengthening and rehabilitation projects.",
      },
      {
        question: "Do you follow Indian engineering standards?",
        answer:
          "Yes. Our designs comply with IS codes and applicable engineering standards.",
      },
      {
        question: "How can I request a consultation?",
        answer:
          "Contact our engineering team and we'll schedule a detailed technical consultation.",
      },
    ],

    seoTitle:
      "Harshly Structural Engineering & Retrofitting | Harshly Group",

    seoDescription:
      "Professional structural engineering, retrofitting, rehabilitation, structural assessment, seismic strengthening and industrial engineering services by Harshly Group.",

    seoKeywords: [
      "Structural Engineering",
      "Retrofitting",
      "Structural Assessment",
      "Building Rehabilitation",
      "Industrial Engineering",
      "Seismic Strengthening",
      "Harshly Group",
    ],

    ctaTitle:
      "Ready to strengthen your next structure?",

    ctaDescription:
      "Partner with Harshly Structural Engineering & Retrofitting for innovative engineering, reliable rehabilitation and long-term structural performance.",

    ctaPrimaryButton:
      "Contact Experts",

    ctaSecondaryButton:
      "View Projects",

    relatedTitle:
      "Related Businesses",

    relatedDescription:
      "Discover more engineering and infrastructure services offered by Harshly Group.",

      relatedBusinesses: [],
    featured: true,
    order: 1,
    verified: false,
  },
  {
  id: 2,
  slug: "pipeline-fire-safety",
  name: "Harshly Pipeline & Fire Safety Equipments",
  shortName: "Pipeline & Fire Safety",
  category: "Safety Engineering",

  shortDescription:
    "Pipeline engineering and integrated fire-safety systems for industrial and infrastructure environments.",

  fullDescription:
    "Harshly Pipeline & Fire Safety Equipments focuses on pipeline systems, utility networks, fire-protection planning, and safety-engineering support for industrial and infrastructure requirements.",

  cardImage: "/images/businesses/pipeline-fire-safety.webp",

  heroImage: "/images/businesses/pipeline-fire-safety.webp",

  imageAlt:
    "Industrial pipeline network and professional fire safety engineering",

  icon: "Flame",

  images: {
  hero: "/images/businesses/pipeline/hero.webp",

  about:
    "/images/businesses/pipeline/industrial-pipeline.webp",

  background:
    "/images/businesses/pipeline/background.webp",

  team:
    "/images/businesses/pipeline/team.webp",

  cta:
    "/images/businesses/pipeline/cta.webp",

  services: [
    "/images/businesses/pipeline/pipeline-design.webp",
    "/images/businesses/pipeline/fire-sprinkler.webp",
    "/images/businesses/pipeline/fire-hydrant.webp",
    "/images/businesses/pipeline/fire-alarm.webp",
    "/images/businesses/pipeline/fire-extinguisher.webp",
    "/images/businesses/pipeline/fire-pump-room.webp",
    "/images/businesses/pipeline/gas-pipeline.webp",
    "/images/businesses/pipeline/risk-assessment.webp",
    "/images/businesses/pipeline/control-room.webp",
    "/images/businesses/pipeline/pipeline-testing.webp",
  ],

  projects: [
    "/images/businesses/pipeline/industrial-project.webp",
    "/images/businesses/pipeline/commercial-project.webp",
    "/images/businesses/pipeline/infrastructure-project.webp",
  ],

  gallery: [],
},

  services: [
    {
      id: 1,
      title: "Pipeline Design & Engineering",
      description:
        "Complete pipeline system planning, hydraulic calculations and engineering design.",
      image:
        "/images/businesses/pipeline/pipeline-installation.webp",
    },
    {
      id: 2,
      title: "Fire Protection Systems",
      description:
        "Design and installation planning for fire sprinkler, hydrant and suppression systems.",
      image:
        "/images/businesses/pipeline/sprinkler-system.webp",
    },
    {
      id: 3,
      title: "Fire Safety Engineering",
      description:
        "Integrated fire safety solutions for industrial, commercial and infrastructure projects.",
      image:
        "/images/businesses/pipeline/fire-hydrant.webp",
    },
  ],

  capabilities: [
    {
      id: 1,
      title: "Pipeline Design & Engineering",
    },
    {
      id: 2,
      title: "Fire Protection Systems",
    },
    {
      id: 3,
      title: "Hydrant Network Design",
    },
    {
      id: 4,
      title: "Fire Sprinkler Systems",
    },
    {
      id: 5,
      title: "Fire Alarm Systems",
    },
    {
      id: 6,
      title: "Risk Assessment & Safety Audit",
    },
    {
      id: 7,
      title: "Industrial Pipeline Networks",
    },
    {
      id: 8,
      title: "Operation & Maintenance Support",
    },
  ],

  industriesServed: [
    "Industrial Facilities",
    "Infrastructure",
    "Energy",
    "Commercial Facilities",
  ],

  servicesTitle:
    "Comprehensive Pipeline & Fire Protection Solutions",

  servicesDescription:
    "Delivering end-to-end pipeline engineering, fire protection systems, installation, inspection, testing and maintenance services for industrial, commercial and infrastructure projects.",

  highlights: [
    {
      id: 1,
      title: "End-to-End Fire Protection",
      description:
        "Complete fire protection engineering from design to commissioning.",
    },
    {
      id: 2,
      title: "500+ Successful Installations",
      description:
        "Trusted pipeline and fire safety solutions across industries.",
    },
    {
      id: 3,
      title: "International Safety Standards",
      description:
        "Solutions developed following NFPA, NBC and industrial safety guidelines.",
    },
    {
      id: 4,
      title: "Experienced Engineering Team",
      description:
        "Dedicated fire safety and pipeline specialists with practical expertise.",
    },
    {
      id: 5,
      title: "Modern Design Technology",
      description:
        "Advanced engineering software and hydraulic calculations for every project.",
    },
    {
      id: 6,
      title: "Reliable Long-Term Performance",
      description:
        "Designed for operational safety, durability and easy maintenance.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Certified Engineering Team",
      description:
        "Experienced engineers specialized in pipeline and fire protection systems.",
      image:
        "/images/businesses/pipeline/team.webp",
    },
    {
      id: 2,
      title: "Comprehensive Risk Assessment",
      description:
        "Every project begins with detailed hazard identification and safety evaluation.",
      image:
        "/images/businesses/pipeline/inspection.webp",
    },
    {
      id: 3,
      title: "Customized Fire Protection",
      description:
        "Tailor-made systems based on client requirements and industry standards.",
      image:
        "/images/businesses/pipeline/fire-hydrant.webp",
    },
    {
      id: 4,
      title: "Quality Installation Support",
      description:
        "Technical guidance throughout installation and commissioning.",
      image:
        "/images/businesses/pipeline/fire-pump.webp",
    },
    {
      id: 5,
      title: "Preventive Maintenance",
      description:
        "Routine inspections and maintenance improve long-term system reliability.",
      image:
        "/images/businesses/pipeline/maintenance.webp",
    },
    {
      id: 6,
      title: "Compliance with Safety Standards",
      description:
        "Solutions aligned with national and international fire safety regulations.",
      image:
        "/images/businesses/pipeline/safety-audit.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Site Survey",
      description:
        "Detailed inspection and data collection of the project site.",
    },
    {
      id: 2,
      title: "Engineering Design",
      description:
        "Preparation of pipeline layouts and fire protection designs.",
    },
    {
      id: 3,
      title: "System Installation",
      description:
        "Execution support and installation of safety systems.",
    },
    {
      id: 4,
      title: "Testing & Commissioning",
      description:
        "Hydraulic testing, performance validation and commissioning.",
    },
    {
      id: 5,
      title: "Maintenance Support",
      description:
        "Periodic inspection and preventive maintenance services.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Industrial Pipeline & Fire Protection Project",
      category: "Industrial",
      image:
        "/images/businesses/pipeline/industrial-project.webp",
      description:
        "Integrated pipeline and fire protection infrastructure for an industrial facility.",
    },
    {
      id: 2,
      title: "Commercial Fire Safety Project",
      category: "Commercial",
      image:
        "/images/businesses/pipeline/commercial-project.webp",
      description:
        "Comprehensive fire protection and safety systems for a commercial facility.",
    },
    {
      id: 3,
      title: "Infrastructure Pipeline Safety Project",
      category: "Infrastructure",
      image:
        "/images/businesses/pipeline/infrastructure-project.webp",
      description:
        "Pipeline engineering and fire safety infrastructure for critical facilities.",
    },
  ],

  heroFeatures: [
    "Pipeline Engineering",
    "Fire Protection Systems",
    "Safety Compliance",
    "24×7 Maintenance",
  ],

  aboutTitle:
    "Pipeline Engineering with Reliable Fire Protection",

  aboutPoints: [
    "Pipeline Design & Engineering",
    "Fire Protection Systems",
    "Hydrant Network Design",
    "Preventive Maintenance",
  ],

  capabilitiesTitle:
    "Engineering Expertise Across Pipeline & Fire Safety Solutions",

  capabilitiesDescription:
    "Our engineering team delivers advanced pipeline systems, fire protection solutions and industrial safety infrastructure for diverse sectors.",

  whyChooseTitle:
    "Why Industries Trust Our Pipeline & Fire Safety Expertise",

  whyChooseDescription:
    "Delivering reliable pipeline engineering and fire protection solutions with certified expertise, safety compliance and long-term operational performance.",

  highlightsTitle:
    "Fire Protection Excellence That Sets Us Apart",

  highlightsDescription:
    "Reliable pipeline engineering and fire protection solutions designed for safety, compliance and long-term operational performance.",

  processTitle:
    "How We Deliver Every Pipeline & Fire Safety Project",

  processDescription:
    "Our engineering process ensures safe design, installation, testing and long-term maintenance of pipeline and fire protection systems.",

  industriesTitle:
    "Pipeline & Fire Safety Solutions Across Industries",

  industriesDescription:
    "We provide pipeline engineering and fire protection solutions for industrial, infrastructure, commercial and energy sectors.",

  faqTitle:
    "Frequently Asked Questions",

  faqDescription:
    "Find answers to common questions about our pipeline engineering, fire protection systems and project execution.",

  faqs: [
    {
      question: "Do you design fire sprinkler systems?",
      answer:
        "Yes. We design sprinkler, hydrant and fire protection systems.",
    },
    {
      question: "Do you provide installation support?",
      answer:
        "Yes. We support projects from engineering design to commissioning.",
    },
    {
      question: "Which industries do you serve?",
      answer:
        "Industrial plants, commercial buildings, infrastructure and energy sectors.",
    },
    {
      question: "Do you comply with NFPA standards?",
      answer:
        "Yes. Our solutions follow NFPA, NBC and relevant fire safety standards.",
    },
    {
      question: "Do you provide maintenance services?",
      answer:
        "Yes. We provide preventive maintenance, inspection and testing services.",
    },
  ],

  seoTitle:
    "Harshly Pipeline & Fire Safety Equipments | Harshly Group",

  seoDescription:
    "Pipeline engineering, fire protection systems, firefighting equipment, hydrant networks, sprinkler systems and industrial fire safety solutions.",

  seoKeywords: [
    "Pipeline Engineering",
    "Fire Protection",
    "Fire Fighting System",
    "Hydrant System",
    "Sprinkler System",
    "Industrial Pipeline",
    "Harshly Group",
  ],

  ctaTitle:
    "Ready to build a safer fire protection system?",

  ctaDescription:
    "Partner with Harshly Pipeline & Fire Safety Equipments for reliable pipeline engineering, fire protection systems and long-term operational safety.",

  ctaPrimaryButton:
    "Contact Experts",

  ctaSecondaryButton:
    "Explore Projects",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore additional engineering and safety solutions offered across Harshly Group.",

  relatedBusinesses: [],

  featured: true,

  order: 2,

  verified: false,
},
  
  {
  id: 3,

  slug: "consultant-structure-engineering",

  name: "Harshly Consultant & Structural Engineering",

  shortName: "Engineering Consultancy",

  category: "Consulting",

  shortDescription:
    "Premium engineering consultancy, structural planning, technical due diligence and multidisciplinary engineering solutions for industrial, commercial and infrastructure projects.",

  fullDescription:
    "Harshly Consultant & Structure Engineering delivers end-to-end engineering consultancy, structural planning, technical due diligence, feasibility studies, engineering audits, project management support and multidisciplinary engineering solutions for industrial, commercial and infrastructure developments.",

  cardImage:
    "/images/businesses/consultant-engineering.webp",

  heroImage:
    "/images/businesses/consultant-engineering.webp",

  imageAlt:
    "Engineering consultants reviewing structural drawings and project plans",

  icon: "DraftingCompass",

  images: {
    hero:
      "/images/businesses/consultant/hero.webp",

    about:
      "/images/businesses/consultant/bim-modeling.webp",

    background:
      "/images/businesses/consultant/background.webp",

    team:
      "/images/businesses/consultant/team.webp",

    cta:
      "/images/businesses/consultant/cta.webp",

    services: [
      "/images/businesses/consultant/architectural-design.webp",
      "/images/businesses/consultant/planning.webp",
      "/images/businesses/consultant/structural-analysis.webp",
      "/images/businesses/consultant/bim-modeling.webp",
      "/images/businesses/consultant/property-valuation.webp",
      "/images/businesses/consultant/mechanical-engineering.webp",
    ],

    projects: [
      "/images/businesses/consultant/commercial-project.webp",
      "/images/businesses/consultant/township.webp",
      "/images/businesses/consultant/green-building.webp",
    ],

    gallery: [],
  },

  services: [
    {
      id: 1,
      title: "Engineering Consultancy",
      description:
        "Professional engineering advisory services for industrial, infrastructure and commercial developments.",
      image:
        "/images/businesses/consultant/architectural-design.webp",
    },

    {
      id: 2,
      title: "Structural Planning",
      description:
        "Comprehensive structural planning, concept development and engineering coordination.",
      image:
        "/images/businesses/consultant/planning.webp",
    },

    {
      id: 3,
      title: "Technical Due Diligence",
      description:
        "Independent engineering assessments, design reviews and technical evaluation services.",
      image:
        "/images/businesses/consultant/structural-analysis.webp",
    },
  ],

  capabilities: [
    {
      id: 1,
      title: "Engineering Consultancy",
    },
    {
      id: 2,
      title: "Structural Planning",
    },
    {
      id: 3,
      title: "Technical Due Diligence",
    },
    {
      id: 4,
      title: "Feasibility Studies",
    },
    {
      id: 5,
      title: "Engineering Audits",
    },
    {
      id: 6,
      title: "Project Management Support",
    },
    {
      id: 7,
      title: "Design Review",
    },
    {
      id: 8,
      title: "Value Engineering",
    },
  ],

  servicesTitle:
    "Professional Engineering Consultancy Services",

  servicesDescription:
    "Delivering engineering consultancy, structural planning, technical due diligence, feasibility studies and multidisciplinary advisory services for industrial, commercial and infrastructure projects.",

  industriesServed: [
    "Industrial Projects",
    "Infrastructure",
    "Commercial Buildings",
    "Institutional Facilities",
  ],

  highlights: [
    {
      id: 1,
      title: "Experienced Engineering Consultants",
      description:
        "A multidisciplinary team providing strategic engineering guidance for complex projects.",
    },

    {
      id: 2,
      title: "Project Feasibility Expertise",
      description:
        "Comprehensive technical studies supporting informed investment and engineering decisions.",
    },

    {
      id: 3,
      title: "Independent Technical Reviews",
      description:
        "Objective engineering evaluations to improve project quality and reduce technical risks.",
    },

    {
      id: 4,
      title: "Integrated Project Coordination",
      description:
        "Seamless collaboration between engineering disciplines for efficient project delivery.",
    },

    {
      id: 5,
      title: "Modern Engineering Practices",
      description:
        "Utilizing advanced engineering methodologies and digital planning tools.",
    },

    {
      id: 6,
      title: "Client-Centric Solutions",
      description:
        "Customized consultancy services aligned with project objectives and business goals.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Highly Experienced Consultants",
      description:
        "Engineering professionals with extensive multidisciplinary project experience.",
      image:
        "/images/businesses/consultant/team.webp",
    },

    {
      id: 2,
      title: "Comprehensive Technical Analysis",
      description:
        "Detailed engineering assessments before every recommendation.",
      image:
        "/images/businesses/consultant/structural-analysis.webp",
    },

    {
      id: 3,
      title: "Strategic Project Planning",
      description:
        "Structured engineering planning that minimizes project risks.",
      image:
        "/images/businesses/consultant/planning.webp",
    },

    {
      id: 4,
      title: "Independent Engineering Advice",
      description:
        "Objective consultancy focused on long-term project success.",
      image:
        "/images/businesses/consultant/architectural-design.webp",
    },

    {
      id: 5,
      title: "Modern Engineering Tools",
      description:
        "Digital engineering workflows for accurate planning and documentation.",
      image:
        "/images/businesses/consultant/mechanical-engineering.webp",
    },

    {
      id: 6,
      title: "Reliable Project Support",
      description:
        "Continuous engineering support throughout every project phase.",
      image:
        "/images/businesses/consultant/bim-modeling.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Requirement Analysis",
      description:
        "Understanding project objectives, constraints and technical requirements.",
    },

    {
      id: 2,
      title: "Site & Technical Assessment",
      description:
        "Detailed engineering evaluation and project feasibility analysis.",
    },

    {
      id: 3,
      title: "Engineering Planning",
      description:
        "Preparation of technical recommendations and engineering solutions.",
    },

    {
      id: 4,
      title: "Consultation & Review",
      description:
        "Collaborative review with stakeholders before implementation.",
    },

    {
      id: 5,
      title: "Project Support",
      description:
        "Ongoing engineering assistance during execution and project completion.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Industrial Plant Consultancy",
      category: "Industrial",
      image:
        "/images/businesses/consultant/project-1.webp",
      description:
        "Engineering advisory services for a large-scale industrial expansion.",
    },

    {
      id: 2,
      title: "Commercial Building Planning",
      category: "Commercial",
      image:
        "/images/businesses/consultant/project-2.webp",
      description:
        "Structural planning and technical consultancy for commercial development.",
    },

    {
      id: 3,
      title: "Infrastructure Engineering Review",
      category: "Infrastructure",
      image:
        "/images/businesses/consultant/project-3.webp",
      description:
        "Independent engineering review and project feasibility assessment.",
    },
  ],

  heroFeatures: [
    "Engineering Consultancy",
    "Structural Planning",
    "Technical Due Diligence",
    "Project Advisory",
  ],

  aboutTitle:
    "Engineering Consultancy with Technical Excellence",

  aboutPoints: [
    "Engineering Consultancy",
    "Structural Planning",
    "Technical Due Diligence",
    "Project Feasibility Studies",
  ],

  capabilitiesTitle:
    "Engineering Consultancy Across Multiple Disciplines",

  capabilitiesDescription:
    "Providing integrated engineering consultancy, structural planning and multidisciplinary project support across industrial, commercial and infrastructure sectors.",

  whyChooseTitle:
    "Why Clients Choose Our Engineering Consultancy",

  whyChooseDescription:
    "Delivering practical engineering expertise, technical excellence and reliable consultancy support throughout every project lifecycle.",

  highlightsTitle:
    "Engineering Consultancy That Adds Value",

  highlightsDescription:
    "Helping clients make technically sound decisions through strategic engineering consultation and planning.",

  processTitle:
    "Our Engineering Consultancy Process",

  processDescription:
    "Our structured consultancy process ensures technical clarity, engineering excellence and successful project execution.",

  industriesTitle:
    "Engineering Consultancy Across Industries",

  industriesDescription:
    "Providing engineering consultancy services for industrial, infrastructure, commercial and institutional developments.",

  faqTitle:
    "Engineering Consultancy FAQs",

  faqDescription:
    "Find answers to common questions about our consultancy, structural planning and engineering advisory services.",

  faqs: [
    {
      question:
        "What engineering consultancy services do you provide?",
      answer:
        "We provide engineering consultancy, structural planning, technical due diligence, feasibility studies and project advisory services.",
    },

    {
      question:
        "Do you support industrial projects?",
      answer:
        "Yes. We support industrial, infrastructure, commercial and institutional developments.",
    },

    {
      question:
        "Can you review existing engineering designs?",
      answer:
        "Yes. We perform independent technical reviews and engineering evaluations.",
    },

    {
      question:
        "Do you provide project planning support?",
      answer:
        "Yes. We assist with planning, coordination and engineering decision-making.",
    },

    {
      question:
        "How can we start a consultation?",
      answer:
        "Simply contact our engineering team and we'll schedule an initial technical consultation.",
    },
  ],

  seoTitle:
    "Harshly Consultant & Structural Engineering | Harshly Group",

  seoDescription:
    "Engineering consultancy, structural planning, technical due diligence, project feasibility studies and multidisciplinary engineering services.",

  seoKeywords: [
    "Engineering Consultancy",
    "Structural Planning",
    "Technical Due Diligence",
    "Project Consultancy",
    "Engineering Services",
    "Project Feasibility",
    "Harshly Group",
  ],

  ctaTitle:
    "Need Professional Engineering Consultation?",

  ctaDescription:
    "Partner with Harshly Consultant & Structure Engineering for expert engineering consultancy, structural planning and project advisory services.",

  ctaPrimaryButton:
    "Contact Experts",

  ctaSecondaryButton:
    "Explore Projects",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore additional engineering and infrastructure services offered across Harshly Group.",

  relatedBusinesses: [
    "structural-engineering-retrofitting",
    "infrastructure",
    "automation-switchgears",
  ],

  featured: true,

  order: 3,

  verified: true,
},

 {
  id: 4,

  slug: "infrastructure",

  name: "Harshly Infrastructure",

  shortName: "Infrastructure",

  category: "EPC & Infrastructure",

  shortDescription:
    "Comprehensive infrastructure engineering, EPC execution, industrial construction and project management solutions for large-scale public and private developments.",

  fullDescription:
    "Harshly Infrastructure delivers end-to-end EPC services, infrastructure engineering, industrial construction, transportation projects, utility infrastructure, project management and engineering solutions for sustainable and future-ready developments.",

  aboutTitle:
    "Building Tomorrow's Infrastructure Today",

  aboutPoints: [
    "Infrastructure Engineering",
    "EPC Project Execution",
    "Transportation Infrastructure",
    "Industrial Construction",
  ],

  servicesTitle:
    "Comprehensive Infrastructure Engineering Services",

  servicesDescription:
    "Delivering integrated EPC, infrastructure engineering, industrial construction, project management and sustainable development solutions for public and private sector projects.",

  capabilitiesTitle:
    "Integrated Infrastructure Engineering Capabilities",

  capabilitiesDescription:
    "Providing complete engineering, construction and infrastructure development services from planning to successful project delivery.",

  whyChooseTitle:
    "Why Clients Trust Our Infrastructure Expertise",

  whyChooseDescription:
    "Combining engineering excellence, project management expertise and innovative construction practices to deliver reliable infrastructure solutions.",

  highlightsTitle:
    "Infrastructure Solutions That Build the Future",

  highlightsDescription:
    "Delivering high-quality engineering and construction solutions for transportation, utilities and industrial infrastructure.",

  processTitle:
    "Our Infrastructure Delivery Process",

  processDescription:
    "A structured EPC workflow ensuring engineering excellence, efficient execution and successful project completion.",

  industriesTitle:
    "Infrastructure Solutions Across Industries",

  industriesDescription:
    "Supporting transportation, energy, industrial, commercial and public infrastructure projects with integrated engineering expertise.",

  faqTitle:
    "Infrastructure Engineering FAQs",

  faqDescription:
    "Frequently asked questions about our EPC, engineering and infrastructure development services.",

  ctaTitle:
    "Ready To Build Future Infrastructure?",

  ctaDescription:
    "Partner with Harshly Infrastructure for engineering excellence, EPC execution and sustainable infrastructure development.",

  ctaPrimaryButton:
    "Start Your Project",

  ctaSecondaryButton:
    "Contact Experts",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore additional engineering, construction and industrial solutions across Harshly Group.",

  heroFeatures: [
    "Infrastructure Engineering",
    "EPC Solutions",
    "Quality Inspection",
    "Industrial Construction",
  ],

  cardImage:
    "/images/businesses/infrastructure.webp",

  heroImage:
    "/images/businesses/infrastructure.webp",

  imageAlt:
    "Modern highway, bridges and industrial infrastructure development project",

  icon: "Landmark",

  images: {
    hero:
      "/images/businesses/infrastructure/hero.webp",

    about:
      "/images/businesses/infrastructure/project-management.webp",

    background:
      "/images/businesses/infrastructure/background.webp",

    team:
      "/images/businesses/infrastructure/heavy-machinery.webp",

    cta:
      "/images/businesses/infrastructure/cta.webp",

    services: [
      "/images/businesses/infrastructure/highway.webp",
      "/images/businesses/infrastructure/project-management.webp",
      "/images/businesses/infrastructure/inspection.webp",
      "/images/businesses/infrastructure/bridge.webp",
      "/images/businesses/infrastructure/flyover.webp",
      "/images/businesses/infrastructure/steel-fabrication.webp",
    ],

    projects: [
      "/images/businesses/infrastructure/metro.webp",
      "/images/businesses/infrastructure/highway.webp",
      "/images/businesses/infrastructure/hydro-power.webp",
    ],

    // Required by BusinessImages type
    gallery: [],
  },

  services: [
    {
      id: 1,
      title: "Infrastructure Engineering",
      description:
        "Complete engineering solutions for highways, bridges, industrial infrastructure and urban development projects.",
      image:
        "/images/businesses/infrastructure/highway.webp",
    },
    {
      id: 2,
      title: "Project Management",
      description:
        "Professional EPC planning, multidisciplinary coordination and project execution management.",
      image:
        "/images/businesses/infrastructure/project-management.webp",
    },
    {
      id: 3,
      title: "Inspection & Technical Support",
      description:
        "Comprehensive engineering inspections, quality assurance and technical advisory throughout the project lifecycle.",
      image:
        "/images/businesses/infrastructure/inspection.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "Infrastructure Engineering" },
    { id: 2, title: "EPC Project Management" },
    { id: 3, title: "Bridge Construction" },
    { id: 4, title: "Highway Development" },
    { id: 5, title: "Industrial Infrastructure" },
    { id: 6, title: "Steel Fabrication" },
    { id: 7, title: "Utility Infrastructure" },
    { id: 8, title: "Quality Inspection" },
  ],

  industriesServed: [
    "Transportation",
    "Industrial Infrastructure",
    "Energy & Utilities",
    "Urban Development",
  ],

  highlights: [
    {
      id: 1,
      title: "Large Scale EPC Projects",
      description:
        "Successfully supporting complex infrastructure engineering and construction projects.",
    },
    {
      id: 2,
      title: "Integrated Engineering",
      description:
        "Combining planning, engineering and execution under one coordinated workflow.",
    },
    {
      id: 3,
      title: "Sustainable Development",
      description:
        "Infrastructure solutions designed for long-term environmental and operational sustainability.",
    },
    {
      id: 4,
      title: "Modern Construction Practices",
      description:
        "Utilizing advanced engineering technologies and project management methodologies.",
    },
    {
      id: 5,
      title: "Quality & Safety",
      description:
        "Maintaining high engineering standards through every stage of project execution.",
    },
    {
      id: 6,
      title: "Reliable Project Delivery",
      description:
        "Delivering infrastructure projects on time while maintaining engineering excellence.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Experienced EPC Team",
      description:
        "Highly qualified engineering and construction professionals.",
      image:
        "/images/businesses/infrastructure/project-management.webp",
    },
    {
      id: 2,
      title: "Infrastructure Expertise",
      description:
        "Extensive experience across transportation and industrial infrastructure.",
      image:
        "/images/businesses/infrastructure/bridge.webp",
    },
    {
      id: 3,
      title: "Engineering Excellence",
      description:
        "Delivering technically sound and sustainable engineering solutions.",
      image:
        "/images/businesses/infrastructure/highway.webp",
    },
    {
      id: 4,
      title: "Quality Assurance",
      description:
        "Strict inspection and quality management throughout every project.",
      image:
        "/images/businesses/infrastructure/inspection.webp",
    },
    {
      id: 5,
      title: "Advanced Construction",
      description:
        "Modern equipment and engineering practices for efficient execution.",
      image:
        "/images/businesses/infrastructure/heavy-machinery.webp",
    },
    {
      id: 6,
      title: "Complete Project Support",
      description:
        "End-to-end infrastructure engineering and EPC project assistance.",
      image:
        "/images/businesses/infrastructure/steel-fabrication.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Project Planning",
      description:
        "Requirement analysis and engineering planning.",
    },
    {
      id: 2,
      title: "Engineering Design",
      description:
        "Technical design and multidisciplinary coordination.",
    },
    {
      id: 3,
      title: "Execution",
      description:
        "Construction and EPC project implementation.",
    },
    {
      id: 4,
      title: "Inspection",
      description:
        "Quality assurance and engineering inspection.",
    },
    {
      id: 5,
      title: "Project Handover",
      description:
        "Successful delivery with complete technical documentation.",
    },
  ],

  faqs: [
    {
      question: "What infrastructure services do you provide?",
      answer:
        "We provide EPC services, infrastructure engineering, industrial construction, project management and technical support.",
    },
    {
      question: "Do you execute highway and bridge projects?",
      answer:
        "Yes, we support transportation infrastructure including highways, bridges and urban development projects.",
    },
    {
      question: "Do you provide EPC project management?",
      answer:
        "Yes, we offer end-to-end engineering, procurement and construction management services.",
    },
    {
      question: "Which industries do you serve?",
      answer:
        "We work across transportation, industrial infrastructure, utilities, commercial and public sector projects.",
    },
    {
      question: "How can we start a project?",
      answer:
        "Contact our infrastructure engineering team to discuss your project requirements and execution strategy.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Metro Infrastructure",
      category: "Transportation",
      image:
        "/images/businesses/infrastructure/metro.webp",
      description:
        "Urban metro infrastructure engineering project.",
    },
    {
      id: 2,
      title: "National Highway",
      category: "Transportation",
      image:
        "/images/businesses/infrastructure/highway.webp",
      description:
        "Highway engineering and transportation development.",
    },
    {
      id: 3,
      title: "Hydro Power Plant",
      category: "Energy",
      image:
        "/images/businesses/infrastructure/hydro-power.webp",
      description:
        "Infrastructure support for hydro power development.",
    },
  ],

  relatedBusinesses: [
    "structural-engineering-retrofitting",
    "pipeline-fire-safety",
    "consultant-structure-engineering",
  ],

  seoTitle:
    "Harshly Infrastructure | EPC & Infrastructure Solutions",

  seoDescription:
    "Infrastructure engineering, EPC projects, transportation infrastructure, industrial construction and project management services.",

  seoKeywords: [
    "Infrastructure",
    "EPC Contractor",
    "Bridge Construction",
    "Highway Engineering",
    "Industrial Construction",
    "Project Management",
    "Harshly Group",
  ],

  featured: true,

  order: 4,

  verified: true,
},
  {
  id: 5,

  slug: "ev",

  name: "Harshly EV",

  shortName: "Electric Mobility",

  category: "Electric Mobility",

  shortDescription:
    "End-to-end electric mobility solutions, EV charging infrastructure, fleet electrification and smart transportation systems for a sustainable future.",

  fullDescription:
    "Harshly EV delivers comprehensive electric mobility solutions including EV charging infrastructure, fleet electrification, battery technologies, smart energy integration and sustainable transportation systems for commercial, industrial and public sector projects.",

  aboutTitle:
    "Driving The Future Of Electric Mobility",

  aboutPoints: [
    "EV Charging Infrastructure",
    "Fleet Electrification",
    "Battery Technologies",
    "Smart Mobility Solutions",
  ],

  servicesTitle:
    "Complete Electric Mobility Solutions",

  servicesDescription:
    "Providing integrated EV charging infrastructure, fleet electrification, battery systems and smart mobility solutions for businesses, industries and smart cities.",

  capabilitiesTitle:
    "Advanced Electric Mobility Capabilities",

  capabilitiesDescription:
    "Delivering future-ready electric mobility infrastructure through innovative engineering, intelligent energy systems and sustainable transportation technologies.",

  whyChooseTitle:
    "Why Choose Harshly EV",

  whyChooseDescription:
    "Combining advanced engineering, innovative EV technologies and sustainable energy solutions to accelerate the future of mobility.",

  highlightsTitle:
    "Powering Sustainable Transportation",

  highlightsDescription:
    "Building reliable electric mobility infrastructure for cleaner, smarter and more efficient transportation.",

  processTitle:
    "Our Electric Mobility Process",

  processDescription:
    "A structured engineering process ensuring successful planning, deployment and maintenance of electric mobility infrastructure.",

  industriesTitle:
    "Electric Mobility Across Industries",

  industriesDescription:
    "Supporting commercial, industrial, logistics, government and smart city projects with advanced EV infrastructure.",

  faqTitle:
    "Electric Mobility FAQs",

  faqDescription:
    "Frequently asked questions about EV charging, fleet electrification and sustainable transportation solutions.",

  ctaTitle:
    "Ready To Electrify Your Business?",

  ctaDescription:
    "Partner with Harshly EV to build reliable, scalable and future-ready electric mobility infrastructure.",

  ctaPrimaryButton:
    "Start EV Project",

  ctaSecondaryButton:
    "Talk To Experts",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore more engineering and sustainable technology solutions from Harshly Group.",

  heroFeatures: [
    "EV Charging",
    "Fleet Solutions",
    "Battery Technology",
    "Smart Mobility",
  ],

  cardImage:
    "/images/businesses/ev.webp",

  heroImage:
    "/images/businesses/ev.webp",

  imageAlt:
    "Electric vehicle charging infrastructure and smart mobility solutions",

  icon: "CarFront",

    images: {
    hero:
      "/images/businesses/ev/hero.webp",

    about:
      "/images/businesses/ev/research.webp",

    background:
      "/images/businesses/ev/background.webp",

    team:
      "/images/businesses/ev/team.webp",

    cta:
      "/images/businesses/ev/cta.webp",

    services: [
      "/images/businesses/ev/charging-station.webp",
      "/images/businesses/ev/fleet-charging.webp",
      "/images/businesses/ev/battery-lab.webp",
      "/images/businesses/ev/manufacturing.webp",
      "/images/businesses/ev/smart-city.webp",
      "/images/businesses/ev/dashboard.webp",
    ],

    projects: [
      "/images/businesses/ev/electric-bike.webp",
      "/images/businesses/ev/electric-scooter.webp",
      "/images/businesses/ev/cargo-ev.webp",
    ],

    gallery: [],
  },

  services: [
    {
      id: 1,
      title: "EV Charging Infrastructure",
      description:
        "Design, engineering and deployment of intelligent EV charging stations for commercial, industrial and public infrastructure.",
      image:
        "/images/businesses/ev/charging-station.webp",
    },
    {
      id: 2,
      title: "Fleet Electrification",
      description:
        "Comprehensive EV fleet planning, charging ecosystem design and smart fleet energy management.",
      image:
        "/images/businesses/ev/fleet-charging.webp",
    },
    {
      id: 3,
      title: "Battery Research & Testing",
      description:
        "Advanced battery technology research, performance evaluation and quality testing for reliable EV systems.",
      image:
        "/images/businesses/ev/battery-lab.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "EV Charging Infrastructure" },
    { id: 2, title: "Fleet Electrification" },
    { id: 3, title: "Battery Technology" },
    { id: 4, title: "Charging Network Design" },
    { id: 5, title: "Smart Mobility" },
    { id: 6, title: "Energy Management" },
    { id: 7, title: "Quality Testing" },
    { id: 8, title: "Research & Innovation" },
  ],

  industriesServed: [
    "Electric Mobility",
    "Commercial Facilities",
    "Smart Cities",
    "Logistics & Transportation",
  ],

  highlights: [
    {
      id: 1,
      title: "Future Ready EV Solutions",
      description:
        "Delivering advanced electric mobility solutions designed for tomorrow's transportation needs.",
    },
    {
      id: 2,
      title: "Smart Charging Networks",
      description:
        "Building intelligent charging ecosystems with reliable infrastructure and energy optimization.",
    },
    {
      id: 3,
      title: "Battery Innovation",
      description:
        "Supporting advanced battery technologies through research and quality validation.",
    },
    {
      id: 4,
      title: "Sustainable Energy",
      description:
        "Promoting clean transportation through environmentally responsible engineering.",
    },
    {
      id: 5,
      title: "Industry Expertise",
      description:
        "Engineering solutions backed by innovation, technology and sustainable mobility practices.",
    },
    {
      id: 6,
      title: "Reliable Project Delivery",
      description:
        "Delivering scalable EV infrastructure projects with engineering precision.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Advanced EV Engineering",
      description:
        "Engineering expertise focused on next-generation electric mobility.",
      image:
        "/images/businesses/ev/team.webp",
    },
    {
      id: 2,
      title: "Charging Infrastructure",
      description:
        "Complete charging ecosystem planning and deployment.",
      image:
        "/images/businesses/ev/charging-station.webp",
    },
    {
      id: 3,
      title: "Research & Innovation",
      description:
        "Continuous innovation through engineering research and product development.",
      image:
        "/images/businesses/ev/research.webp",
    },
    {
      id: 4,
      title: "Battery Excellence",
      description:
        "High-quality battery testing and technology validation.",
      image:
        "/images/businesses/ev/battery-lab.webp",
    },
    {
      id: 5,
      title: "Smart Manufacturing",
      description:
        "Efficient manufacturing practices supporting modern EV solutions.",
      image:
        "/images/businesses/ev/manufacturing.webp",
    },
    {
      id: 6,
      title: "Smart City Integration",
      description:
        "Developing EV infrastructure aligned with future smart city ecosystems.",
      image:
        "/images/businesses/ev/smart-city.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Requirement Analysis",
      description:
        "Understanding mobility and charging infrastructure requirements.",
    },
    {
      id: 2,
      title: "Engineering Design",
      description:
        "Planning EV charging and electrical infrastructure.",
    },
    {
      id: 3,
      title: "Implementation",
      description:
        "Installation and deployment of EV systems.",
    },
    {
      id: 4,
      title: "Testing & Validation",
      description:
        "Performance testing and quality verification.",
    },
    {
      id: 5,
      title: "Support & Maintenance",
      description:
        "Continuous monitoring and lifecycle support.",
    },
  ],

  faqs: [
    {
      question: "What EV solutions do you provide?",
      answer:
        "We provide EV charging infrastructure, fleet electrification, battery technologies and smart mobility solutions.",
    },
    {
      question: "Do you install EV charging stations?",
      answer:
        "Yes, we design and deploy AC/DC charging infrastructure for commercial and industrial projects.",
    },
    {
      question: "Do you support EV fleets?",
      answer:
        "Yes, we provide fleet electrification planning and charging ecosystem development.",
    },
    {
      question: "Do you provide battery testing services?",
      answer:
        "Yes, we support battery technology research, testing and quality validation.",
    },
    {
      question: "How can we start an EV project?",
      answer:
        "Contact our EV engineering team to discuss your electric mobility requirements.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Electric Bike Platform",
      category: "Mobility",
      image:
        "/images/businesses/ev/electric-bike.webp",
      description:
        "Advanced electric bike mobility solution.",
    },
    {
      id: 2,
      title: "Electric Scooter Network",
      category: "Urban Mobility",
      image:
        "/images/businesses/ev/electric-scooter.webp",
      description:
        "Smart electric scooter infrastructure project.",
    },
    {
      id: 3,
      title: "Cargo EV Fleet",
      category: "Logistics",
      image:
        "/images/businesses/ev/cargo-ev.webp",
      description:
        "Commercial electric cargo vehicle deployment.",
    },
  ],

  relatedBusinesses: [
  "automation-switchgears",
  "infrastructure",
  "education",
],

seoTitle:
  "Harshly EV | Electric Mobility Solutions",

seoDescription:
  "Electric mobility solutions, EV charging infrastructure, battery technology, fleet electrification and sustainable transportation services.",

seoKeywords: [
  "Electric Vehicle",
  "EV Charging",
  "Battery Technology",
  "Electric Mobility",
  "Fleet Electrification",
  "Smart Mobility",
  "Harshly Group",
],

  featured: true,

  order: 5,

  verified: true,
},
  {
  id: 6,

  slug: "automation-switchgears",

  name: "Harshly Automations & Switchgears",

  shortName: "Automation & Switchgears",

  category: "Industrial Automation",

  shortDescription:
    "Industrial automation, PLC systems, electrical switchgears, HT/LT panels, power distribution and smart control solutions for modern industries.",

  fullDescription:
    "Harshly Automations & Switchgears delivers end-to-end industrial automation, PLC & SCADA integration, HT/LT panels, switchgear systems, building management systems, power distribution, relay testing and electrical engineering solutions for industrial, commercial and infrastructure projects.",

  aboutTitle:
    "Smart Industrial Automation & Electrical Solutions",

  aboutPoints: [
    "Industrial Automation",
    "PLC & SCADA Systems",
    "HT/LT Panels",
    "Power Distribution",
  ],

  servicesTitle:
    "Complete Industrial Automation Solutions",

  servicesDescription:
    "Providing intelligent automation, electrical control systems, switchgears, smart panels and industrial power management solutions for reliable operations.",

  capabilitiesTitle:
    "Advanced Automation & Electrical Capabilities",

  capabilitiesDescription:
    "Delivering integrated automation engineering, industrial electrical systems and intelligent process control technologies.",

  whyChooseTitle:
    "Why Industries Choose Harshly Automation",

  whyChooseDescription:
    "Engineering reliable automation systems with intelligent controls, electrical safety and high operational efficiency.",

  highlightsTitle:
    "Automation Solutions That Improve Productivity",

  highlightsDescription:
    "Helping industries achieve higher efficiency, better control and dependable electrical performance through advanced automation.",

  processTitle:
    "Our Automation Engineering Process",

  processDescription:
    "A structured engineering workflow covering design, automation, testing, commissioning and long-term support.",

  industriesTitle:
    "Automation Solutions Across Industries",

  industriesDescription:
    "Supporting manufacturing, industrial facilities, commercial buildings, utilities and infrastructure with smart automation.",

  faqTitle:
    "Automation & Switchgear FAQs",

  faqDescription:
    "Frequently asked questions about PLC systems, electrical panels, automation and industrial control solutions.",

  ctaTitle:
    "Ready To Automate Your Industry?",

  ctaDescription:
    "Partner with Harshly Automations & Switchgears for intelligent automation, electrical engineering and industrial control solutions.",

  ctaPrimaryButton:
    "Start Automation Project",

  ctaSecondaryButton:
    "Talk To Experts",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore more industrial engineering and technology solutions from Harshly Group.",

  heroFeatures: [
    "PLC & SCADA",
    "HT/LT Panels",
    "Industrial Automation",
    "Power Distribution",
  ],

  cardImage:
    "/images/businesses/automation-switchgears.webp",

  heroImage:
    "/images/businesses/automation-switchgears.webp",

  imageAlt:
    "Industrial automation, PLC systems and electrical switchgear solutions",

  icon: "CircuitBoard",

    images: {
    hero:
      "/images/businesses/automation/hero.webp",

    about:
      "/images/businesses/automation/plc.webp",

    background:
      "/images/businesses/automation/background.webp",

    team:
      "/images/businesses/automation/team.webp",

    cta:
      "/images/businesses/automation/cta.webp",

    services: [
      "/images/businesses/automation/plc.webp",
      "/images/businesses/automation/switchgear.webp",
      "/images/businesses/automation/power-distribution.webp",
      "/images/businesses/automation/ht-lt-panel.webp",
      "/images/businesses/automation/fire-pump-panel.webp",
      "/images/businesses/automation/bms.webp",
    ],

    projects: [
      "/images/businesses/automation/robotics.webp",
      "/images/businesses/automation/factory-automation.webp",
      "/images/businesses/automation/quality-inspection.webp",
    ],

    gallery: [],
  },

  services: [
    {
      id: 1,
      title: "Industrial Automation",
      description:
        "PLC, SCADA and intelligent automation solutions for manufacturing and industrial process optimization.",
      image:
        "/images/businesses/automation/plc.webp",
    },
    {
      id: 2,
      title: "Electrical Panels & Switchgears",
      description:
        "Engineering and integration of HT/LT panels, switchgear systems and power distribution solutions.",
      image:
        "/images/businesses/automation/switchgear.webp",
    },
    {
      id: 3,
      title: "Power Distribution & Control",
      description:
        "Reliable electrical distribution, monitoring and intelligent control systems for industrial facilities.",
      image:
        "/images/businesses/automation/power-distribution.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "PLC Programming" },
    { id: 2, title: "SCADA Integration" },
    { id: 3, title: "HT/LT Panels" },
    { id: 4, title: "Switchgear Systems" },
    { id: 5, title: "Power Distribution" },
    { id: 6, title: "Building Management System" },
    { id: 7, title: "Relay Testing" },
    { id: 8, title: "Industrial Robotics" },
  ],

  industriesServed: [
    "Manufacturing",
    "Industrial Plants",
    "Commercial Buildings",
    "Energy & Utilities",
  ],

  highlights: [
    {
      id: 1,
      title: "Smart Industrial Automation",
      description:
        "Improving operational efficiency through intelligent automation and process control.",
    },
    {
      id: 2,
      title: "Reliable Electrical Systems",
      description:
        "Designing dependable electrical infrastructure with high safety standards.",
    },
    {
      id: 3,
      title: "Advanced Process Control",
      description:
        "PLC and SCADA solutions delivering accurate monitoring and automation.",
    },
    {
      id: 4,
      title: "Energy Efficient Solutions",
      description:
        "Optimizing industrial energy consumption through intelligent electrical engineering.",
    },
    {
      id: 5,
      title: "Quality & Safety",
      description:
        "Comprehensive testing and quality assurance for reliable system performance.",
    },
    {
      id: 6,
      title: "End-to-End Engineering",
      description:
        "Complete automation lifecycle support from design to commissioning.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Automation Experts",
      description:
        "Experienced engineers delivering industrial automation excellence.",
      image:
        "/images/businesses/automation/team.webp",
    },
    {
      id: 2,
      title: "Advanced PLC Systems",
      description:
        "Reliable PLC programming and intelligent control integration.",
      image:
        "/images/businesses/automation/plc.webp",
    },
    {
      id: 3,
      title: "Modern Switchgear Solutions",
      description:
        "High-performance switchgear systems ensuring operational safety.",
      image:
        "/images/businesses/automation/switchgear.webp",
    },
    {
      id: 4,
      title: "Power Distribution",
      description:
        "Efficient electrical distribution systems for industrial facilities.",
      image:
        "/images/businesses/automation/power-distribution.webp",
    },
    {
      id: 5,
      title: "Building Management Systems",
      description:
        "Smart BMS integration for intelligent building operations.",
      image:
        "/images/businesses/automation/bms.webp",
    },
    {
      id: 6,
      title: "Industrial Robotics",
      description:
        "Automation technologies supporting smart manufacturing.",
      image:
        "/images/businesses/automation/robotics.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Requirement Analysis",
      description:
        "Understanding industrial automation and electrical requirements.",
    },
    {
      id: 2,
      title: "System Design",
      description:
        "Designing automation architecture and electrical systems.",
    },
    {
      id: 3,
      title: "Installation",
      description:
        "Deployment of automation equipment and electrical infrastructure.",
    },
    {
      id: 4,
      title: "Testing & Commissioning",
      description:
        "System validation, relay testing and operational commissioning.",
    },
    {
      id: 5,
      title: "Support & Maintenance",
      description:
        "Continuous monitoring, maintenance and technical support.",
    },
  ],

  faqs: [
    {
      question: "What automation solutions do you provide?",
      answer:
        "We provide PLC systems, SCADA integration, switchgears, HT/LT panels, BMS and industrial automation solutions.",
    },
    {
      question: "Do you design electrical panels?",
      answer:
        "Yes. We engineer HT/LT panels, MCC panels, control panels and customized switchgear systems.",
    },
    {
      question: "Do you provide PLC programming?",
      answer:
        "Yes. We develop and integrate PLC-based automation systems for industrial applications.",
    },
    {
      question: "Do you provide commissioning services?",
      answer:
        "Yes. We perform installation, testing, commissioning and long-term technical support.",
    },
    {
      question: "Which industries do you support?",
      answer:
        "We serve manufacturing, energy, commercial, industrial and infrastructure sectors.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Industrial Robotics Integration",
      category: "Manufacturing",
      image:
        "/images/businesses/automation/robotics.webp",
      description:
        "Automation and robotics implementation for manufacturing industries.",
    },
    {
      id: 2,
      title: "Factory Automation System",
      category: "Industrial",
      image:
        "/images/businesses/automation/factory-automation.webp",
      description:
        "Complete factory automation and intelligent production systems.",
    },
    {
      id: 3,
      title: "Quality Inspection System",
      category: "Automation",
      image:
        "/images/businesses/automation/quality-inspection.webp",
      description:
        "Automated inspection and quality control solutions for industrial production.",
    },
  ],

  relatedBusinesses: [
  "ev",
  "chemicals",
  "pipeline-fire-safety",
],

seoTitle:
  "Harshly Automations & Switchgears | Industrial Automation",

seoDescription:
  "Industrial automation, PLC, SCADA, switchgear panels, electrical control systems and smart factory automation solutions.",

seoKeywords: [
  "Industrial Automation",
  "PLC",
  "SCADA",
  "Switchgear",
  "Electrical Panels",
  "Control Systems",
  "Harshly Group",
],

  featured: true,

  order: 6,

  verified: true,
},
  {
  id: 7,

  slug: "defence-precision-technologies",

  name: "Harshly Defence & Precision Technologies",

  shortName: "Defence & Precision Technologies",

  category: "Defence, Aerospace & Advanced Manufacturing",

  shortDescription:
    "Advanced defence engineering, aerospace technologies, precision manufacturing, AI-driven production and high-performance engineering solutions.",

  fullDescription:
    "Harshly Defence & Precision Technologies delivers advanced engineering solutions for defence, aerospace, precision manufacturing, UAV systems, robotics, composite materials, AI-enabled manufacturing and mission-critical industrial applications with a strong focus on innovation, quality and reliability.",

  aboutTitle:
    "Engineering The Future Of Defence & Aerospace",

  aboutPoints: [
    "Precision Engineering",
    "Aerospace Technologies",
    "Advanced Manufacturing",
    "Mission-Critical Systems",
  ],

  servicesTitle:
    "Advanced Defence Engineering Solutions",

  servicesDescription:
    "Delivering precision engineering, aerospace technologies, UAV development, AI-powered manufacturing and advanced industrial solutions for defence and high-technology industries.",

  capabilitiesTitle:
    "Advanced Defence Technology Capabilities",

  capabilitiesDescription:
    "Providing precision manufacturing, robotics, aerospace engineering, metrology, composite materials and intelligent industrial technologies.",

  whyChooseTitle:
    "Why Industries Trust Harshly Defence",

  whyChooseDescription:
    "Delivering precision engineering, innovation and advanced manufacturing technologies for mission-critical applications.",

  highlightsTitle:
    "Engineering Innovation For Mission Critical Systems",

  highlightsDescription:
    "Combining advanced engineering, intelligent manufacturing and precision technologies to support next-generation defence and aerospace industries.",

  processTitle:
    "Our Defence Engineering Process",

  processDescription:
    "A structured engineering workflow from concept development to precision manufacturing, testing and deployment.",

  industriesTitle:
    "Defence Technologies Across Industries",

  industriesDescription:
    "Supporting defence, aerospace, advanced manufacturing, research organizations and high-technology industries.",

  faqTitle:
    "Defence Engineering FAQs",

  faqDescription:
    "Frequently asked questions about defence engineering, aerospace technologies and precision manufacturing.",

  ctaTitle:
    "Ready To Build Mission Critical Solutions?",

  ctaDescription:
    "Partner with Harshly Defence & Precision Technologies for advanced engineering, aerospace innovation and precision manufacturing excellence.",

  ctaPrimaryButton:
    "Start Defence Project",

  ctaSecondaryButton:
    "Talk To Experts",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore additional advanced engineering and industrial technology solutions from Harshly Group.",

  heroFeatures: [
    "Precision Engineering",
    "Aerospace",
    "Advanced Manufacturing",
    "UAV Systems",
  ],

  cardImage:
    "/images/businesses/defence.webp",

  heroImage:
    "/images/businesses/defence.webp",

  imageAlt:
    "Advanced aerospace, robotics and precision engineering solutions",

  icon: "ShieldCheck",

  images: {
    hero:
      "/images/businesses/defence/hero.webp",

    about:
      "/images/businesses/defence/engineering.webp",

    background:
      "/images/businesses/defence/background.webp",

    team:
      "/images/businesses/defence/team.webp",

    cta:
      "/images/businesses/defence/cta.webp",

    services: [
      "/images/businesses/defence/precision-machining.webp",
      "/images/businesses/defence/uav.webp",
      "/images/businesses/defence/aerospace.webp",
      "/images/businesses/defence/robotics.webp",
      "/images/businesses/defence/ai-manufacturing.webp",
      "/images/businesses/defence/carbon-fiber.webp",
    ],

    projects: [
      "/images/businesses/defence/materials-lab.webp",
      "/images/businesses/defence/metrology.webp",
      "/images/businesses/defence/innovation.webp",
    ],

    gallery: [],
  },

  services: [
    {
      id: 1,
      title: "Precision Engineering",
      description:
        "High-precision machining, manufacturing and engineering solutions for defence and aerospace applications.",
      image:
        "/images/businesses/defence/precision-machining.webp",
    },
    {
      id: 2,
      title: "Aerospace & UAV Systems",
      description:
        "Engineering solutions for aerospace platforms, UAV technologies and advanced aviation applications.",
      image:
        "/images/businesses/defence/uav.webp",
    },
    {
      id: 3,
      title: "Advanced Manufacturing",
      description:
        "AI-enabled manufacturing, robotics integration and intelligent production systems for mission-critical industries.",
      image:
        "/images/businesses/defence/ai-manufacturing.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "Precision Machining" },
    { id: 2, title: "Aerospace Engineering" },
    { id: 3, title: "UAV Technologies" },
    { id: 4, title: "Industrial Robotics" },
    { id: 5, title: "Composite Materials" },
    { id: 6, title: "Metrology & Inspection" },
    { id: 7, title: "AI Manufacturing" },
    { id: 8, title: "Research & Innovation" },
  ],

  industriesServed: [
    "Defence",
    "Aerospace",
    "Advanced Manufacturing",
    "Research & Innovation",
  ],

  highlights: [
    {
      id: 1,
      title: "Mission Critical Engineering",
      description:
        "Delivering precision-engineered solutions for highly demanding applications.",
    },
    {
      id: 2,
      title: "Advanced Aerospace Technologies",
      description:
        "Supporting aerospace innovation with reliable engineering expertise.",
    },
    {
      id: 3,
      title: "Precision Manufacturing",
      description:
        "High-quality manufacturing supported by intelligent production technologies.",
    },
    {
      id: 4,
      title: "AI Driven Engineering",
      description:
        "Leveraging artificial intelligence to improve manufacturing efficiency and quality.",
    },
    {
      id: 5,
      title: "Innovation & Research",
      description:
        "Continuous investment in advanced engineering research and product development.",
    },
    {
      id: 6,
      title: "Quality & Reliability",
      description:
        "Strict engineering standards ensuring consistent performance and reliability.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Precision Engineering Experts",
      description:
        "Highly experienced engineering professionals delivering mission-critical solutions.",
      image:
        "/images/businesses/defence/team.webp",
    },
    {
      id: 2,
      title: "Advanced Aerospace Solutions",
      description:
        "Engineering innovation for aerospace and aviation technologies.",
      image:
        "/images/businesses/defence/aerospace.webp",
    },
    {
      id: 3,
      title: "Industrial Robotics",
      description:
        "Smart robotic automation for advanced manufacturing.",
      image:
        "/images/businesses/defence/robotics.webp",
    },
    {
      id: 4,
      title: "Composite Materials",
      description:
        "Lightweight, high-strength composite engineering solutions.",
      image:
        "/images/businesses/defence/carbon-fiber.webp",
    },
    {
      id: 5,
      title: "Advanced Metrology",
      description:
        "Precision inspection and dimensional measurement technologies.",
      image:
        "/images/businesses/defence/metrology.webp",
    },
    {
      id: 6,
      title: "Innovation Driven Engineering",
      description:
        "Developing next-generation technologies through research and innovation.",
      image:
        "/images/businesses/defence/innovation.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Requirement Analysis",
      description:
        "Understanding mission requirements and engineering objectives.",
    },
    {
      id: 2,
      title: "Engineering Design",
      description:
        "Developing precision designs using advanced engineering tools.",
    },
    {
      id: 3,
      title: "Prototype & Manufacturing",
      description:
        "Precision manufacturing using advanced production technologies.",
    },
    {
      id: 4,
      title: "Testing & Validation",
      description:
        "Comprehensive inspection, metrology and performance validation.",
    },
    {
      id: 5,
      title: "Deployment & Support",
      description:
        "Project delivery with continuous engineering support.",
    },
  ],

  faqs: [
    {
      question: "What defence engineering services do you provide?",
      answer:
        "We provide precision engineering, aerospace technologies, advanced manufacturing, robotics and engineering research solutions.",
    },
    {
      question: "Do you support aerospace projects?",
      answer:
        "Yes. We support aerospace engineering, UAV technologies and precision manufacturing applications.",
    },
    {
      question: "Do you provide precision manufacturing?",
      answer:
        "Yes. We specialize in precision machining, metrology and advanced manufacturing technologies.",
    },
    {
      question: "Do you work with research organizations?",
      answer:
        "Yes. We support research institutions, defence organizations and advanced technology industries.",
    },
    {
      question: "How can we start a project?",
      answer:
        "Contact our engineering team to discuss your advanced technology and precision engineering requirements.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Advanced Materials Laboratory",
      category: "Research",
      image:
        "/images/businesses/defence/materials-lab.webp",
      description:
        "Advanced composite material testing and engineering research.",
    },
    {
      id: 2,
      title: "Precision Metrology System",
      category: "Quality",
      image:
        "/images/businesses/defence/metrology.webp",
      description:
        "High-precision inspection and measurement systems.",
    },
    {
      id: 3,
      title: "Technology Innovation Center",
      category: "Innovation",
      image:
        "/images/businesses/defence/innovation.webp",
      description:
        "Research and innovation for next-generation engineering technologies.",
    },
  ],

  relatedBusinesses: [
    "automation-switchgears",
    "ev",
    "infrastructure",
  ],

  seoTitle:
    "Harshly Defence & Precision Technologies",

  seoDescription:
    "Advanced defence engineering, aerospace technologies, precision manufacturing, AI engineering and mission-critical industrial solutions.",

  seoKeywords: [
    "Defence Engineering",
    "Precision Engineering",
    "Aerospace",
    "AI Manufacturing",
    "Advanced Technology",
    "Mission Critical Systems",
    "Harshly Group",
  ],

  featured: true,

  order: 7,

  verified: true,
},
  {
  id: 8,

  slug: "finance",

  name: "Harshly Finance",

  shortName: "Finance & FinTech",

  category: "Financial Services & FinTech",

  shortDescription:
    "Digital banking, AI-powered FinTech, wealth management, business financing and smart financial solutions for individuals and enterprises.",

  fullDescription:
    "Harshly Finance delivers modern financial solutions including digital banking, AI-driven FinTech platforms, wealth management, business financing, insurance advisory, investment planning and financial analytics for businesses, institutions and individuals.",

  aboutTitle:
    "Transforming Finance Through Innovation",

  aboutPoints: [
    "Digital Banking",
    "AI Powered FinTech",
    "Wealth Management",
    "Business Financing",
  ],

  servicesTitle:
    "Complete Financial & FinTech Solutions",

  servicesDescription:
    "Delivering intelligent financial services including digital banking, investments, lending, insurance and AI-driven financial technologies.",

  capabilitiesTitle:
    "Advanced Financial Capabilities",

  capabilitiesDescription:
    "Providing innovative financial technology, digital platforms and intelligent financial services that enable secure and efficient business growth.",

  whyChooseTitle:
    "Why Choose Harshly Finance",

  whyChooseDescription:
    "Combining financial expertise, advanced technology and customer-focused solutions to simplify modern finance.",

  highlightsTitle:
    "Financial Solutions That Drive Growth",

  highlightsDescription:
    "Helping businesses and individuals achieve financial success through intelligent banking, lending and investment solutions.",

  processTitle:
    "Our Financial Advisory Process",

  processDescription:
    "A structured approach covering financial analysis, strategy, implementation and continuous financial growth.",

  industriesTitle:
    "Financial Solutions Across Industries",

  industriesDescription:
    "Supporting businesses, startups, enterprises, educational institutions and individuals with modern financial solutions.",

  faqTitle:
    "Finance & FinTech FAQs",

  faqDescription:
    "Frequently asked questions about digital banking, investments, loans and financial technology services.",

  ctaTitle:
    "Ready To Grow Your Financial Future?",

  ctaDescription:
    "Partner with Harshly Finance for intelligent financial solutions, digital banking and long-term business growth.",

  ctaPrimaryButton:
    "Get Financial Advice",

  ctaSecondaryButton:
    "Talk To Experts",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore more business, technology and innovation solutions from Harshly Group.",

  heroFeatures: [
    "Digital Banking",
    "AI FinTech",
    "Wealth Management",
    "Smart Investments",
  ],

  cardImage:
    "/images/businesses/finance.webp",

  heroImage:
    "/images/businesses/finance.webp",

  imageAlt:
    "Modern digital banking, investment and financial technology solutions",

  icon: "WalletCards",

  images: {
    hero:
      "/images/businesses/finance/hero.webp",

    about:
      "/images/businesses/finance/digital-banking.webp",

    background:
      "/images/businesses/finance/background.webp",

    team:
      "/images/businesses/finance/team.webp",

    cta:
      "/images/businesses/finance/cta.webp",

    services: [
      "/images/businesses/finance/digital-banking.webp",
      "/images/businesses/finance/wealth-management.webp",
      "/images/businesses/finance/ai-fintech.webp",
      "/images/businesses/finance/investment.webp",
      "/images/businesses/finance/business-loan.webp",
      "/images/businesses/finance/mobile-fintech.webp",
    ],

    projects: [
      "/images/businesses/finance/analytics.webp",
      "/images/businesses/finance/customer-success.webp",
      "/images/businesses/finance/insurance.webp",
    ],

    gallery: [],
  },

  services: [
    {
      id: 1,
      title: "Digital Banking Solutions",
      description:
        "Modern digital banking platforms designed for secure, seamless and customer-centric financial experiences.",
      image:
        "/images/businesses/finance/digital-banking.webp",
    },
    {
      id: 2,
      title: "Wealth & Investment Management",
      description:
        "Strategic wealth management, investment planning and portfolio advisory for sustainable financial growth.",
      image:
        "/images/businesses/finance/wealth-management.webp",
    },
    {
      id: 3,
      title: "AI Powered FinTech",
      description:
        "Artificial intelligence driven financial platforms, analytics and smart decision-making solutions.",
      image:
        "/images/businesses/finance/ai-fintech.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "Digital Banking" },
    { id: 2, title: "AI Financial Analytics" },
    { id: 3, title: "Wealth Management" },
    { id: 4, title: "Investment Advisory" },
    { id: 5, title: "Business Financing" },
    { id: 6, title: "Insurance Solutions" },
    { id: 7, title: "Mobile FinTech" },
    { id: 8, title: "Customer Financial Success" },
  ],

  industriesServed: [
    "Financial Services",
    "Enterprise Businesses",
    "Startups",
    "Digital Platforms",
  ],

  highlights: [
    {
      id: 1,
      title: "Digital Financial Innovation",
      description:
        "Helping businesses embrace modern financial technologies with confidence.",
    },
    {
      id: 2,
      title: "AI Driven Insights",
      description:
        "Using intelligent analytics to improve financial decision-making and operational efficiency.",
    },
    {
      id: 3,
      title: "Secure Financial Platforms",
      description:
        "Reliable digital solutions built with security, compliance and scalability in mind.",
    },
    {
      id: 4,
      title: "Investment Excellence",
      description:
        "Strategic investment planning designed to maximize long-term value.",
    },
    {
      id: 5,
      title: "Customer Centric Services",
      description:
        "Delivering personalized financial experiences with measurable business impact.",
    },
    {
      id: 6,
      title: "Sustainable Business Growth",
      description:
        "Supporting organizations with financial strategies that drive long-term success.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Digital Banking Experts",
      description:
        "Delivering secure and innovative digital banking experiences.",
      image:
        "/images/businesses/finance/team.webp",
    },
    {
      id: 2,
      title: "AI Financial Intelligence",
      description:
        "Smart analytics and AI-powered financial insights.",
      image:
        "/images/businesses/finance/ai-fintech.webp",
    },
    {
      id: 3,
      title: "Investment Expertise",
      description:
        "Professional investment and wealth planning solutions.",
      image:
        "/images/businesses/finance/investment.webp",
    },
    {
      id: 4,
      title: "Business Financing",
      description:
        "Flexible financing strategies for business expansion and innovation.",
      image:
        "/images/businesses/finance/business-loan.webp",
    },
    {
      id: 5,
      title: "Insurance Advisory",
      description:
        "Risk management and insurance solutions tailored to business needs.",
      image:
        "/images/businesses/finance/insurance.webp",
    },
    {
      id: 6,
      title: "Customer Success",
      description:
        "Long-term financial partnerships focused on sustainable growth.",
      image:
        "/images/businesses/finance/customer-success.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Financial Assessment",
      description:
        "Understanding business goals and financial requirements.",
    },
    {
      id: 2,
      title: "Strategic Planning",
      description:
        "Preparing customized financial and investment strategies.",
    },
    {
      id: 3,
      title: "Implementation",
      description:
        "Deploying digital financial solutions and advisory services.",
    },
    {
      id: 4,
      title: "Performance Analysis",
      description:
        "Monitoring financial performance through intelligent analytics.",
    },
    {
      id: 5,
      title: "Growth Support",
      description:
        "Continuous advisory for sustainable financial success.",
    },
  ],

  faqs: [
    {
      question: "What financial services do you provide?",
      answer:
        "We provide digital banking, wealth management, business financing, investment advisory and AI-powered financial solutions.",
    },
    {
      question: "Do you support business loans?",
      answer:
        "Yes. We provide business financing guidance and customized lending solutions.",
    },
    {
      question: "Do you offer investment advisory?",
      answer:
        "Yes. Our financial experts provide investment planning and portfolio management services.",
    },
    {
      question: "Can you help with digital financial transformation?",
      answer:
        "Yes. We support businesses in implementing modern FinTech and digital banking solutions.",
    },
    {
      question: "How can we start?",
      answer:
        "Contact our finance team to discuss your financial goals and business requirements.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Financial Analytics Platform",
      category: "Analytics",
      image:
        "/images/businesses/finance/analytics.webp",
      description:
        "AI-driven analytics platform for intelligent financial decision-making.",
    },
    {
      id: 2,
      title: "Customer Success Platform",
      category: "CRM",
      image:
        "/images/businesses/finance/customer-success.webp",
      description:
        "Digital customer engagement and financial relationship management.",
    },
    {
      id: 3,
      title: "Insurance Advisory System",
      category: "Insurance",
      image:
        "/images/businesses/finance/insurance.webp",
      description:
        "Integrated insurance advisory and policy management solution.",
    },
  ],

  relatedBusinesses: [
    "automation-switchgears",
    "ev",
    "education",
  ],

  seoTitle:
    "Harshly Finance | Financial & FinTech Solutions",

  seoDescription:
    "Digital banking, wealth management, AI powered fintech, investment advisory and innovative financial technology solutions.",

  seoKeywords: [
    "FinTech",
    "Digital Banking",
    "Investment",
    "Financial Services",
    "Wealth Management",
    "Business Finance",
    "Harshly Group",
  ],

  featured: true,

  order: 8,

  verified: true,
},
  {
  id: 9,

  slug: "girijex-pharmaceuticals",

  name: "Girijex Pharmaceuticals",

  shortName: "Pharmaceuticals",

  category: "Healthcare & Life Sciences",

  shortDescription:
    "Pharmaceutical manufacturing, medical research, healthcare solutions, hospital partnerships and wellness products for a healthier future.",

  fullDescription:
    "Girijex Pharmaceuticals delivers pharmaceutical manufacturing, healthcare solutions, medical research, hospital partnerships, quality assurance, medicine distribution and wellness products with a commitment to innovation, safety and quality.",

  aboutTitle:
    "Advancing Healthcare Through Innovation",

  aboutPoints: [
    "Pharmaceutical Manufacturing",
    "Medical Research",
    "Quality Assurance",
    "Hospital Partnerships",
  ],

  servicesTitle:
    "Complete Pharmaceutical Solutions",

  servicesDescription:
    "Providing pharmaceutical manufacturing, healthcare products, medical research, quality control and medicine distribution with global quality standards.",

  capabilitiesTitle:
    "Advanced Pharmaceutical Capabilities",

  capabilitiesDescription:
    "Delivering integrated pharmaceutical manufacturing, research, quality assurance and healthcare innovation.",

  whyChooseTitle:
    "Why Healthcare Partners Choose Girijex",

  whyChooseDescription:
    "Combining scientific research, pharmaceutical expertise and modern manufacturing technologies to improve healthcare outcomes.",

  highlightsTitle:
    "Healthcare Solutions That Improve Lives",

  highlightsDescription:
    "Developing innovative medicines, wellness products and healthcare technologies with uncompromising quality.",

  processTitle:
    "Our Pharmaceutical Development Process",

  processDescription:
    "A structured workflow from research and formulation to manufacturing, quality testing and distribution.",

  industriesTitle:
    "Healthcare Solutions Across Industries",

  industriesDescription:
    "Supporting hospitals, pharmaceutical companies, healthcare providers, wellness organizations and medical research institutions.",

  faqTitle:
    "Pharmaceutical FAQs",

  faqDescription:
    "Frequently asked questions about pharmaceutical manufacturing, healthcare solutions and research services.",

  ctaTitle:
    "Ready To Build Better Healthcare?",

  ctaDescription:
    "Partner with Girijex Pharmaceuticals for innovative medicines, healthcare solutions and pharmaceutical excellence.",

  ctaPrimaryButton:
    "Contact Our Experts",

  ctaSecondaryButton:
    "Explore Solutions",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore additional healthcare, engineering and technology solutions from Harshly Group.",

  heroFeatures: [
    "Pharmaceutical Manufacturing",
    "Medical Research",
    "Quality Assurance",
    "Healthcare Innovation",
  ],

  cardImage:
    "/images/businesses/pharmaceuticals.webp",

  heroImage:
    "/images/businesses/pharmaceuticals.webp",

  imageAlt:
    "Modern pharmaceutical manufacturing and healthcare research facility",

  icon: "FlaskConical",

  images: {
    hero:
      "/images/businesses/pharmaceuticals/hero.webp",

    about:
      "/images/businesses/pharmaceuticals/medical-research.webp",

    background:
      "/images/businesses/pharmaceuticals/background.webp",

    team:
      "/images/businesses/pharmaceuticals/team.webp",

    cta:
      "/images/businesses/pharmaceuticals/cta.webp",

    services: [
      "/images/businesses/pharmaceuticals/manufacturing.webp",
      "/images/businesses/pharmaceuticals/medical-research.webp",
      "/images/businesses/pharmaceuticals/quality-control.webp",
      "/images/businesses/pharmaceuticals/distribution.webp",
      "/images/businesses/pharmaceuticals/hospital-equipment.webp",
      "/images/businesses/pharmaceuticals/generic-medicine.webp",
    ],

    projects: [
      "/images/businesses/pharmaceuticals/innovation.webp",
      "/images/businesses/pharmaceuticals/hospital-partnership.webp",
      "/images/businesses/pharmaceuticals/wellness.webp",
    ],

    gallery: [
      "/images/businesses/pharmaceuticals/manufacturing.webp",
      "/images/businesses/pharmaceuticals/medical-research.webp",
      "/images/businesses/pharmaceuticals/quality-control.webp",
      "/images/businesses/pharmaceuticals/distribution.webp",
      "/images/businesses/pharmaceuticals/hospital-equipment.webp",
      "/images/businesses/pharmaceuticals/generic-medicine.webp",
      "/images/businesses/pharmaceuticals/innovation.webp",
      "/images/businesses/pharmaceuticals/hospital-partnership.webp",
      "/images/businesses/pharmaceuticals/wellness.webp",
    ],
  },

  services: [
    {
      id: 1,
      title: "Pharmaceutical Manufacturing",
      description:
        "Modern pharmaceutical manufacturing with advanced production processes and strict quality standards.",
      image:
        "/images/businesses/pharmaceuticals/manufacturing.webp",
    },
    {
      id: 2,
      title: "Medical Research & Development",
      description:
        "Research-driven pharmaceutical innovation focused on developing safe and effective healthcare solutions.",
      image:
        "/images/businesses/pharmaceuticals/medical-research.webp",
    },
    {
      id: 3,
      title: "Quality Control & Assurance",
      description:
        "Comprehensive laboratory testing and quality assurance ensuring consistent pharmaceutical excellence.",
      image:
        "/images/businesses/pharmaceuticals/quality-control.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "Pharmaceutical Manufacturing" },
    { id: 2, title: "Medical Research" },
    { id: 3, title: "Quality Control" },
    { id: 4, title: "Medicine Distribution" },
    { id: 5, title: "Hospital Equipment" },
    { id: 6, title: "Hospital Partnerships" },
    { id: 7, title: "Healthcare Innovation" },
    { id: 8, title: "Wellness Products" },
  ],

  industriesServed: [
    "Hospitals",
    "Pharmaceutical Industry",
    "Healthcare",
    "Medical Research",
  ],

  highlights: [
    {
      id: 1,
      title: "Research Driven Innovation",
      description:
        "Developing innovative pharmaceutical solutions through advanced scientific research.",
    },
    {
      id: 2,
      title: "Modern Manufacturing",
      description:
        "Advanced pharmaceutical production systems ensuring safety and consistency.",
    },
    {
      id: 3,
      title: "Strict Quality Standards",
      description:
        "Quality assurance procedures aligned with international manufacturing practices.",
    },
    {
      id: 4,
      title: "Healthcare Excellence",
      description:
        "Delivering reliable pharmaceutical products that support better patient outcomes.",
    },
    {
      id: 5,
      title: "Hospital Partnerships",
      description:
        "Collaborating with healthcare providers to strengthen medical services.",
    },
    {
      id: 6,
      title: "Wellness & Preventive Care",
      description:
        "Supporting healthier communities through wellness-focused healthcare products.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Experienced Healthcare Team",
      description:
        "Dedicated professionals committed to pharmaceutical excellence.",
      image:
        "/images/businesses/pharmaceuticals/team.webp",
    },
    {
      id: 2,
      title: "Medical Research Expertise",
      description:
        "Continuous research supporting innovative pharmaceutical development.",
      image:
        "/images/businesses/pharmaceuticals/medical-research.webp",
    },
    {
      id: 3,
      title: "Modern Manufacturing Facilities",
      description:
        "Advanced pharmaceutical manufacturing with strict process controls.",
      image:
        "/images/businesses/pharmaceuticals/manufacturing.webp",
    },
    {
      id: 4,
      title: "Quality Assurance",
      description:
        "Comprehensive quality testing ensuring product safety and consistency.",
      image:
        "/images/businesses/pharmaceuticals/quality-control.webp",
    },
    {
      id: 5,
      title: "Hospital Collaboration",
      description:
        "Strong partnerships with healthcare institutions and providers.",
      image:
        "/images/businesses/pharmaceuticals/hospital-partnership.webp",
    },
    {
      id: 6,
      title: "Healthcare Innovation",
      description:
        "Developing innovative healthcare products for modern medical needs.",
      image:
        "/images/businesses/pharmaceuticals/innovation.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Research",
      description:
        "Scientific research and pharmaceutical formulation.",
    },
    {
      id: 2,
      title: "Development",
      description:
        "Product development and laboratory validation.",
    },
    {
      id: 3,
      title: "Manufacturing",
      description:
        "Controlled pharmaceutical production using advanced technologies.",
    },
    {
      id: 4,
      title: "Quality Testing",
      description:
        "Comprehensive laboratory testing and quality assurance.",
    },
    {
      id: 5,
      title: "Distribution",
      description:
        "Efficient distribution to healthcare providers and partners.",
    },
  ],

  faqs: [
    {
      question: "What pharmaceutical solutions do you provide?",
      answer:
        "We provide pharmaceutical manufacturing, medical research, quality assurance, medicine distribution and healthcare solutions.",
    },
    {
      question: "Do you manufacture pharmaceutical products?",
      answer:
        "Yes. We support pharmaceutical manufacturing with modern production processes and strict quality standards.",
    },
    {
      question: "Do you provide research services?",
      answer:
        "Yes. Our team supports pharmaceutical research, innovation and product development.",
    },
    {
      question: "Do you work with hospitals?",
      answer:
        "Yes. We collaborate with hospitals and healthcare organizations through partnerships and healthcare solutions.",
    },
    {
      question: "How can we start working together?",
      answer:
        "Contact our healthcare experts to discuss your pharmaceutical and medical requirements.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Healthcare Innovation Program",
      category: "Innovation",
      image:
        "/images/businesses/pharmaceuticals/innovation.webp",
      description:
        "Advanced pharmaceutical innovation and healthcare research initiative.",
    },
    {
      id: 2,
      title: "Hospital Partnership Network",
      category: "Healthcare",
      image:
        "/images/businesses/pharmaceuticals/hospital-partnership.webp",
      description:
        "Collaborative healthcare solutions supporting hospitals and medical institutions.",
    },
    {
      id: 3,
      title: "Wellness Product Development",
      category: "Wellness",
      image:
        "/images/businesses/pharmaceuticals/wellness.webp",
      description:
        "Development of wellness-focused healthcare products for preventive care.",
    },
  ],

  relatedBusinesses: [
    "chemicals",
    "education",
    "finance",
  ],

  seoTitle:
    "Girijex Pharmaceuticals | Healthcare Innovation",

  seoDescription:
    "Pharmaceutical manufacturing, medical research, healthcare innovation, quality assurance and wellness solutions.",

  seoKeywords: [
    "Pharmaceutical",
    "Healthcare",
    "Medicine",
    "Medical Research",
    "Quality Control",
    "Wellness",
    "Girijex Pharmaceuticals",
  ],

  featured: true,

  order: 9,

  verified: true,
},
 {
  id: 10,

  slug: "girijex-food-ingredients",

  name: "Girijex Food & Ingredients",

  shortName: "Food & Ingredients",

  category: "Food Processing & FMCG",

  shortDescription:
    "Premium food processing, grains, spices, edible oils, dry fruits, packaging and quality food solutions for retail and industrial markets.",

  fullDescription:
    "Girijex Food & Ingredients delivers high-quality food processing, grains, spices, pulses, edible oils, dry fruits, packaging, warehousing and supply chain solutions with a commitment to food safety, quality and customer satisfaction.",

  aboutTitle:
    "Delivering Quality Food For Every Generation",

  aboutPoints: [
    "Food Processing",
    "Premium Ingredients",
    "Quality Assurance",
    "Modern Packaging",
  ],

  servicesTitle:
    "Complete Food Processing Solutions",

  servicesDescription:
    "Providing premium food processing, grains, spices, edible oils, packaging and supply chain solutions for retail, wholesale and industrial customers.",

  capabilitiesTitle:
    "Advanced Food Processing Capabilities",

  capabilitiesDescription:
    "Delivering safe, hygienic and high-quality food products supported by modern processing technologies and quality management.",

  whyChooseTitle:
    "Why Customers Choose Girijex Food",

  whyChooseDescription:
    "Combining premium ingredients, advanced food processing and strict quality standards to deliver trusted food products.",

  highlightsTitle:
    "Food Solutions That Nourish Communities",

  highlightsDescription:
    "Supplying safe, nutritious and premium food products through efficient processing, packaging and distribution.",

  processTitle:
    "Our Food Processing Workflow",

  processDescription:
    "A systematic process covering sourcing, processing, quality testing, packaging and nationwide distribution.",

  industriesTitle:
    "Food Solutions Across Industries",

  industriesDescription:
    "Serving retail chains, wholesalers, distributors, food manufacturers, hospitality businesses and consumers.",

  faqTitle:
    "Food & Ingredients FAQs",

  faqDescription:
    "Frequently asked questions about food processing, ingredients, packaging and quality standards.",

  ctaTitle:
    "Looking For Premium Food Products?",

  ctaDescription:
    "Partner with Girijex Food & Ingredients for high-quality food products, reliable supply and trusted food processing solutions.",

  ctaPrimaryButton:
    "Contact Sales",

  ctaSecondaryButton:
    "Explore Products",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore more consumer products, healthcare and industrial businesses from Harshly Group.",

  heroFeatures: [
    "Food Processing",
    "Premium Ingredients",
    "Quality Assurance",
    "Modern Packaging",
  ],

  cardImage:
    "/images/businesses/food.webp",

  heroImage:
    "/images/businesses/food.webp",

  imageAlt:
    "Modern food processing facility with premium food products",

  icon: "Wheat",

  images: {
    hero:
      "/images/businesses/food/hero.webp",

    about:
      "/images/businesses/food/quality-lab.webp",

    background:
      "/images/businesses/food/background.webp",

    team:
      "/images/businesses/food/team.webp",

    cta:
      "/images/businesses/food/cta.webp",

    services: [
      "/images/businesses/food/rice.webp",
      "/images/businesses/food/spices.webp",
      "/images/businesses/food/packaging.webp",
      "/images/businesses/food/pulses.webp",
      "/images/businesses/food/oil.webp",
      "/images/businesses/food/dry-fruits.webp",
    ],

    projects: [
      "/images/businesses/food/warehouse.webp",
      "/images/businesses/food/retail.webp",
      "/images/businesses/food/flour.webp",
    ],

    gallery: [
      "/images/businesses/food/rice.webp",
      "/images/businesses/food/spices.webp",
      "/images/businesses/food/packaging.webp",
      "/images/businesses/food/pulses.webp",
      "/images/businesses/food/oil.webp",
      "/images/businesses/food/dry-fruits.webp",
      "/images/businesses/food/quality-lab.webp",
      "/images/businesses/food/warehouse.webp",
      "/images/businesses/food/retail.webp",
      "/images/businesses/food/flour.webp",
    ],
  },

  services: [
    {
      id: 1,
      title: "Food Processing",
      description:
        "Modern food processing ensuring hygiene, nutrition and consistent product quality.",
      image:
        "/images/businesses/food/rice.webp",
    },
    {
      id: 2,
      title: "Premium Ingredients",
      description:
        "High-quality grains, spices, pulses and food ingredients sourced with strict quality standards.",
      image:
        "/images/businesses/food/spices.webp",
    },
    {
      id: 3,
      title: "Packaging & Distribution",
      description:
        "Safe packaging and efficient distribution ensuring freshness and product integrity.",
      image:
        "/images/businesses/food/packaging.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "Food Processing" },
    { id: 2, title: "Rice & Grains" },
    { id: 3, title: "Premium Spices" },
    { id: 4, title: "Edible Oils" },
    { id: 5, title: "Dry Fruits" },
    { id: 6, title: "Quality Laboratory" },
    { id: 7, title: "Food Packaging" },
    { id: 8, title: "Warehousing & Logistics" },
  ],

  industriesServed: [
    "Food Processing",
    "Retail",
    "Hospitality",
    "FMCG",
  ],

  highlights: [
    {
      id: 1,
      title: "Premium Food Quality",
      description:
        "Delivering food products that meet strict hygiene and quality standards.",
    },
    {
      id: 2,
      title: "Reliable Supply Chain",
      description:
        "Efficient sourcing, warehousing and nationwide product distribution.",
    },
    {
      id: 3,
      title: "Advanced Packaging",
      description:
        "Modern packaging technologies preserving freshness and food safety.",
    },
    {
      id: 4,
      title: "Food Safety Standards",
      description:
        "Quality assurance processes ensuring safe and nutritious food products.",
    },
    {
      id: 5,
      title: "Customer Satisfaction",
      description:
        "Building long-term relationships through trusted products and dependable service.",
    },
    {
      id: 6,
      title: "Healthy Living",
      description:
        "Supporting healthier lifestyles with nutritious food and quality ingredients.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Experienced Food Experts",
      description:
        "Dedicated professionals ensuring quality from sourcing to delivery.",
      image:
        "/images/businesses/food/team.webp",
    },
    {
      id: 2,
      title: "Quality Assurance",
      description:
        "Advanced laboratory testing for consistent product quality.",
      image:
        "/images/businesses/food/quality-lab.webp",
    },
    {
      id: 3,
      title: "Premium Packaging",
      description:
        "Food-safe packaging preserving freshness and product quality.",
      image:
        "/images/businesses/food/packaging.webp",
    },
    {
      id: 4,
      title: "Efficient Warehousing",
      description:
        "Modern warehouse facilities supporting reliable inventory management.",
      image:
        "/images/businesses/food/warehouse.webp",
    },
    {
      id: 5,
      title: "Strong Retail Network",
      description:
        "Supplying premium food products through trusted retail channels.",
      image:
        "/images/businesses/food/retail.webp",
    },
    {
      id: 6,
      title: "Healthy Food Products",
      description:
        "Providing nutritious and carefully selected food ingredients.",
      image:
        "/images/businesses/food/dry-fruits.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Raw Material Sourcing",
      description:
        "Selecting premium quality ingredients from trusted suppliers.",
    },
    {
      id: 2,
      title: "Food Processing",
      description:
        "Modern processing ensuring hygiene and nutritional value.",
    },
    {
      id: 3,
      title: "Quality Testing",
      description:
        "Laboratory testing and quality assurance before packaging.",
    },
    {
      id: 4,
      title: "Packaging",
      description:
        "Safe packaging preserving freshness and shelf life.",
    },
    {
      id: 5,
      title: "Distribution",
      description:
        "Reliable logistics delivering products to customers nationwide.",
    },
  ],

  faqs: [
    {
      question: "What food products do you offer?",
      answer:
        "We offer grains, spices, pulses, edible oils, dry fruits and premium food ingredients.",
    },
    {
      question: "Do you follow food safety standards?",
      answer:
        "Yes. Our products undergo strict quality control and food safety procedures.",
    },
    {
      question: "Do you provide bulk supply?",
      answer:
        "Yes. We supply retail, wholesale and industrial customers.",
    },
    {
      question: "Do you provide custom packaging?",
      answer:
        "Yes. We offer modern packaging solutions based on customer requirements.",
    },
    {
      question: "How can we place an order?",
      answer:
        "Contact our sales team to discuss your product requirements and distribution needs.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Central Food Warehouse",
      category: "Logistics",
      image:
        "/images/businesses/food/warehouse.webp",
      description:
        "Efficient warehousing and inventory management facility.",
    },
    {
      id: 2,
      title: "Retail Distribution Network",
      category: "Retail",
      image:
        "/images/businesses/food/retail.webp",
      description:
        "Reliable food distribution supporting retail partners.",
    },
    {
      id: 3,
      title: "Premium Flour Processing",
      category: "Manufacturing",
      image:
        "/images/businesses/food/flour.webp",
      description:
        "Modern flour processing ensuring superior product quality.",
    },
  ],

  relatedBusinesses: [
    "girijex-pharmaceuticals",
    "finance",
    "chemicals",
  ],

  seoTitle:
    "Girijex Food & Ingredients | Food Processing",

  seoDescription:
    "Premium food processing, food ingredients, packaging, quality assurance and modern food manufacturing solutions.",

  seoKeywords: [
    "Food Processing",
    "Food Ingredients",
    "Packaging",
    "Food Manufacturing",
    "Quality Food",
    "Food Industry",
    "Girijex Food",
  ],

  featured: true,

  order: 10,

  verified: true,
},
  {
  id: 11,

  slug: "chemicals-india",

  name: "Harshly Chemicals India",

  shortName: "Chemicals India",

  category: "Industrial Chemicals & Specialty Materials",

  shortDescription:
    "Advanced industrial chemicals, construction materials, waterproofing systems, protective coatings and specialty chemical solutions for infrastructure and industrial applications.",

  fullDescription:
    "Harshly Chemicals India provides advanced industrial and construction chemical solutions including waterproofing systems, protective coatings, specialty materials, chemical manufacturing, quality assurance and sustainable chemical technologies for construction, infrastructure, manufacturing and industrial sectors.",

  aboutTitle:
    "Engineering Better Chemical Solutions For Industry",

  aboutPoints: [
    "Construction Chemicals",
    "Specialty Materials",
    "Quality Assurance",
    "Sustainable Manufacturing",
  ],

  servicesTitle:
    "Complete Industrial Chemical Solutions",

  servicesDescription:
    "Delivering high-performance construction chemicals, waterproofing systems, protective coatings, specialty materials and industrial chemical solutions for demanding applications.",

  capabilitiesTitle:
    "Advanced Chemical Engineering Capabilities",

  capabilitiesDescription:
    "Combining chemical engineering, modern manufacturing, quality control and research capabilities to develop reliable and high-performance industrial solutions.",

  whyChooseTitle:
    "Why Industries Choose Harshly Chemicals",

  whyChooseDescription:
    "Combining technical expertise, modern manufacturing capabilities and rigorous quality practices to deliver dependable chemical solutions for industrial applications.",

  highlightsTitle:
    "Chemical Solutions Built For Industrial Performance",

  highlightsDescription:
    "Supporting construction, infrastructure and industrial development through reliable chemical technologies, advanced materials and sustainable manufacturing practices.",

  processTitle:
    "Our Chemical Development & Manufacturing Process",

  processDescription:
    "A structured process covering research, formulation, manufacturing, testing, quality assurance, packaging and reliable product delivery.",

  industriesTitle:
    "Chemical Solutions Across Industries",

  industriesDescription:
    "Providing chemical products and technical solutions for construction, infrastructure, manufacturing, industrial facilities and commercial developments.",

  faqTitle:
    "Industrial Chemicals FAQs",

  faqDescription:
    "Frequently asked questions about construction chemicals, waterproofing, specialty materials, industrial coatings and chemical manufacturing.",

  ctaTitle:
    "Looking For Reliable Chemical Solutions?",

  ctaDescription:
    "Partner with Harshly Chemicals India for high-performance chemical products, technical expertise and reliable industrial solutions.",

  ctaPrimaryButton:
    "Contact Our Experts",

  ctaSecondaryButton:
    "Explore Solutions",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore additional industrial, engineering, healthcare and technology solutions from Harshly Group.",

  heroFeatures: [
    "Construction Chemicals",
    "Specialty Materials",
    "Quality Assurance",
    "Sustainable Solutions",
  ],

  cardImage:
    "/images/businesses/chemicals.webp",

  heroImage:
    "/images/businesses/chemicals.webp",

  imageAlt:
    "Modern industrial chemical manufacturing facility with advanced production and quality control systems",

  icon: "Beaker",

  images: {
  hero:
    "/images/businesses/chemicals/hero.webp",

  about:
    "/images/businesses/chemicals/chemical-plant.webp",

  background:
    "/images/businesses/chemicals/background.webp",

  team:
    "/images/businesses/chemicals/team.webp",

  cta:
    "/images/businesses/chemicals/cta.webp",

  services: [
    "/images/businesses/chemicals/manufacturing.webp",
    "/images/businesses/chemicals/green-plant.webp",
    "/images/businesses/chemicals/quality-control.webp",
    "/images/businesses/chemicals/automation.webp",
    "/images/businesses/chemicals/packaging.webp",
    "/images/businesses/chemicals/storage.webp",
  ],

  projects: [
    "/images/businesses/chemicals/research.webp",
    "/images/businesses/chemicals/logistics.webp",
    "/images/businesses/chemicals/innovation.webp",
  ],

  gallery: [
    "/images/businesses/chemicals/manufacturing.webp",
    "/images/businesses/chemicals/chemical-plant.webp",
    "/images/businesses/chemicals/quality-control.webp",
    "/images/businesses/chemicals/automation.webp",
    "/images/businesses/chemicals/packaging.webp",
    "/images/businesses/chemicals/storage.webp",
  ],
},

  services: [
    {
      id: 1,
      title: "Construction Chemicals",
      description:
        "High-performance chemical solutions designed to improve durability, protection, waterproofing and long-term structural performance.",
      image:
        "/images/businesses/chemicals/manufacturing.webp",
    },
    {
      id: 2,
      title: "Specialty Chemical Solutions",
      description:
        "Specialty materials and chemical formulations supporting industrial manufacturing, waterproofing and protective applications.",
      image:
        "/images/businesses/chemicals/green-plant.webp",
    },
    {
      id: 3,
      title: "Quality Control & Testing",
      description:
        "Comprehensive laboratory testing and quality assurance processes ensuring consistent product performance and reliability.",
      image:
        "/images/businesses/chemicals/quality-control.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "Construction Chemicals" },
    { id: 2, title: "Waterproofing Systems" },
    { id: 3, title: "Industrial Coatings" },
    { id: 4, title: "Chemical Manufacturing" },
    { id: 5, title: "Quality Control & Testing" },
    { id: 6, title: "Chemical Process Automation" },
    { id: 7, title: "Storage & Logistics" },
    { id: 8, title: "Research & Innovation" },
  ],

  industriesServed: [
    "Construction",
    "Infrastructure",
    "Manufacturing",
    "Industrial Plants",
  ],

  highlights: [
    {
      id: 1,
      title: "Advanced Chemical Engineering",
      description:
        "Developing high-performance chemical formulations for demanding construction and industrial applications.",
    },
    {
      id: 2,
      title: "Sustainable Manufacturing",
      description:
        "Promoting responsible production practices and sustainable approaches across chemical manufacturing operations.",
    },
    {
      id: 3,
      title: "Strict Quality Standards",
      description:
        "Applying structured quality control and testing procedures to maintain product consistency and reliability.",
    },
    {
      id: 4,
      title: "High Industrial Performance",
      description:
        "Engineering chemical solutions designed to improve durability, protection and operational performance.",
    },
    {
      id: 5,
      title: "Reliable Supply Chain",
      description:
        "Efficient packaging, storage and logistics processes supporting dependable product availability.",
    },
    {
      id: 6,
      title: "Continuous Innovation",
      description:
        "Research-driven development focused on advanced materials and next-generation chemical technologies.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Experienced Chemical Experts",
      description:
        "Skilled professionals combining chemical engineering knowledge with practical industrial expertise.",
      image:
        "/images/businesses/chemicals/team.webp",
    },
    {
      id: 2,
      title: "Modern Manufacturing",
      description:
        "Advanced production capabilities designed to deliver consistent and reliable chemical products.",
      image:
        "/images/businesses/chemicals/manufacturing.webp",
    },
    {
      id: 3,
      title: "Research & Innovation",
      description:
        "Continuous product development and research supporting advanced industrial chemical applications.",
      image:
        "/images/businesses/chemicals/research.webp",
    },
    {
      id: 4,
      title: "Automation Driven Production",
      description:
        "Modern process automation technologies supporting efficient and controlled manufacturing operations.",
      image:
        "/images/businesses/chemicals/automation.webp",
    },
    {
      id: 5,
      title: "Quality & Safety",
      description:
        "Structured testing and quality assurance processes supporting safe and dependable product performance.",
      image:
        "/images/businesses/chemicals/quality-control.webp",
    },
    {
      id: 6,
      title: "Reliable Distribution",
      description:
        "Efficient storage and logistics capabilities supporting timely delivery across industrial markets.",
      image:
        "/images/businesses/chemicals/logistics.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Research & Formulation",
      description:
        "Understanding application requirements and developing suitable chemical formulations.",
    },
    {
      id: 2,
      title: "Manufacturing",
      description:
        "Producing chemical solutions through controlled and efficient manufacturing processes.",
    },
    {
      id: 3,
      title: "Quality Testing",
      description:
        "Conducting laboratory testing and performance validation to maintain product quality.",
    },
    {
      id: 4,
      title: "Packaging",
      description:
        "Using appropriate packaging systems to preserve product quality, safety and integrity.",
    },
    {
      id: 5,
      title: "Distribution",
      description:
        "Managing storage and logistics for reliable delivery to customers and industrial partners.",
    },
  ],

  faqs: [
    {
      question: "What chemical solutions do you provide?",
      answer:
        "We provide construction chemicals, waterproofing systems, specialty materials, industrial coatings and other industrial chemical solutions.",
    },
    {
      question: "Do you manufacture industrial chemicals?",
      answer:
        "Yes. We provide industrial and specialty chemical manufacturing solutions supported by modern production and quality control processes.",
    },
    {
      question: "Do you provide waterproofing solutions?",
      answer:
        "Yes. We provide waterproofing and protective chemical solutions for construction and infrastructure applications.",
    },
    {
      question: "How do you ensure product quality?",
      answer:
        "Products are supported by structured quality control, laboratory testing and performance validation procedures.",
    },
    {
      question: "Which industries do you serve?",
      answer:
        "We support construction, infrastructure, manufacturing, industrial plants and related commercial applications.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Chemical Research Center",
      category: "Research",
      image:
        "/images/businesses/chemicals/research.webp",
      description:
        "Advanced research and development environment focused on next-generation chemical products and materials.",
    },
    {
      id: 2,
      title: "Industrial Logistics Network",
      category: "Supply Chain",
      image:
        "/images/businesses/chemicals/logistics.webp",
      description:
        "Integrated storage and logistics infrastructure supporting reliable industrial product distribution.",
    },
    {
      id: 3,
      title: "Chemical Innovation Laboratory",
      category: "Innovation",
      image:
        "/images/businesses/chemicals/innovation.webp",
      description:
        "Research and innovation initiatives focused on sustainable and high-performance chemical technologies.",
    },
  ],

  relatedBusinesses: [
    "girijex-pharmaceuticals",
    "girijex-food-ingredients",
    "automation-switchgears",
  ],

  seoTitle:
    "Harshly Chemicals India | Industrial Chemical Solutions",

  seoDescription:
    "Industrial chemicals, construction chemicals, waterproofing systems, specialty materials, protective coatings and chemical manufacturing solutions.",

  seoKeywords: [
    "Industrial Chemicals",
    "Construction Chemicals",
    "Waterproofing",
    "Specialty Chemicals",
    "Industrial Coatings",
    "Chemical Manufacturing",
    "Chemical Engineering",
    "Harshly Group",
  ],

  featured: true,

  order: 11,

  verified: true,
},
  {
  id: 12,

  slug: "education-edtech",

  name: "Harshly Education & EdTech",

  shortName: "Education & EdTech",

  category: "Education, Training & Digital Learning",

  shortDescription:
    "Digital education, skill development, professional training, innovation labs and technology-enabled learning solutions for future-ready professionals.",

  fullDescription:
    "Harshly Education & EdTech delivers modern education solutions including digital learning, smart classrooms, engineering workshops, innovation labs, career development, professional training and industry-focused skill development programs for students, professionals and organizations.",

  aboutTitle:
    "Empowering Future Through Education",

  aboutPoints: [
    "Digital Learning",
    "Skill Development",
    "Innovation Labs",
    "Career Development",
  ],

  servicesTitle:
    "Complete Education & Learning Solutions",

  servicesDescription:
    "Providing digital education, smart classrooms, technical training, engineering workshops and career development programs that prepare learners for the future.",

  capabilitiesTitle:
    "Advanced Education Capabilities",

  capabilitiesDescription:
    "Combining modern technology, practical learning and industry-focused education to create future-ready professionals.",

  whyChooseTitle:
    "Why Students & Institutions Choose Harshly",

  whyChooseDescription:
    "Delivering practical education, digital learning technologies and innovation-driven training programs for lifelong success.",

  highlightsTitle:
    "Education That Creates Future Leaders",

  highlightsDescription:
    "Building knowledge, innovation and professional skills through advanced education and digital transformation.",

  processTitle:
    "Our Learning Process",

  processDescription:
    "A structured education journey from learning and practical training to innovation, career guidance and continuous growth.",

  industriesTitle:
    "Education Solutions Across Industries",

  industriesDescription:
    "Supporting schools, colleges, universities, corporate organizations and training institutes with modern education technologies.",

  faqTitle:
    "Education & EdTech FAQs",

  faqDescription:
    "Frequently asked questions about digital education, training programs and skill development services.",

  ctaTitle:
    "Ready To Shape Your Future?",

  ctaDescription:
    "Partner with Harshly Education & EdTech for digital learning, career development and future-ready education.",

  ctaPrimaryButton:
    "Start Learning",

  ctaSecondaryButton:
    "Talk To Experts",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore more innovation, technology and professional development solutions from Harshly Group.",

  heroFeatures: [
    "Digital Learning",
    "Smart Classrooms",
    "Innovation Labs",
    "Career Development",
  ],

  cardImage:
    "/images/businesses/education.webp",

  heroImage:
    "/images/businesses/education.webp",

  imageAlt:
    "Modern smart classroom with digital learning technologies",

  icon: "GraduationCap",

  images: {
  hero:
    "/images/businesses/education/hero.webp",

  about:
    "/images/businesses/education/smart-classroom.webp",

  background:
    "/images/businesses/education/background.webp",

  team:
    "/images/businesses/education/team.webp",

  cta:
    "/images/businesses/education/cta.webp",

  gallery: [
    "/images/businesses/education/digital-learning.webp",
    "/images/businesses/education/computer-lab.webp",
    "/images/businesses/education/engineering-workshop.webp",
    "/images/businesses/education/innovation-lab.webp",
    "/images/businesses/education/online-learning.webp",
    "/images/businesses/education/career-guidance.webp",
  ],

  services: [
    "/images/businesses/education/digital-learning.webp",
    "/images/businesses/education/computer-lab.webp",
    "/images/businesses/education/engineering-workshop.webp",
    "/images/businesses/education/innovation-lab.webp",
    "/images/businesses/education/online-learning.webp",
    "/images/businesses/education/career-guidance.webp",
  ],

  projects: [
    "/images/businesses/education/startup-hub.webp",
    "/images/businesses/education/library.webp",
    "/images/businesses/education/graduation.webp",
  ],
},

  services: [
    {
      id: 1,
      title: "Digital Learning Solutions",
      description:
        "Modern online and technology-enabled education designed for flexible and engaging learning experiences.",
      image:
        "/images/businesses/education/digital-learning.webp",
    },
    {
      id: 2,
      title: "Technical Skill Development",
      description:
        "Hands-on technical education through computer labs, engineering workshops and practical training.",
      image:
        "/images/businesses/education/computer-lab.webp",
    },
    {
      id: 3,
      title: "Innovation & Career Development",
      description:
        "Supporting innovation, entrepreneurship and career readiness through industry-focused education.",
      image:
        "/images/businesses/education/innovation-lab.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "Digital Learning" },
    { id: 2, title: "Smart Classrooms" },
    { id: 3, title: "Engineering Workshops" },
    { id: 4, title: "Computer Labs" },
    { id: 5, title: "Innovation Labs" },
    { id: 6, title: "Career Guidance" },
    { id: 7, title: "Startup Incubation" },
    { id: 8, title: "Professional Training" },
  ],

  industriesServed: [
    "Schools",
    "Universities",
    "Corporate Learning",
    "Professional Training",
  ],

  highlights: [
    {
      id: 1,
      title: "Future Ready Learning",
      description:
        "Preparing students and professionals with modern digital education technologies.",
    },
    {
      id: 2,
      title: "Practical Skill Development",
      description:
        "Hands-on learning through technical workshops and real-world training.",
    },
    {
      id: 3,
      title: "Innovation Driven Education",
      description:
        "Encouraging creativity, research and entrepreneurial thinking.",
    },
    {
      id: 4,
      title: "Technology Integration",
      description:
        "Leveraging advanced digital platforms to enhance learning experiences.",
    },
    {
      id: 5,
      title: "Career Success",
      description:
        "Helping learners build successful careers through professional guidance.",
    },
    {
      id: 6,
      title: "Lifelong Learning",
      description:
        "Supporting continuous learning and professional development throughout every career stage.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Experienced Educators",
      description:
        "Dedicated mentors committed to academic and professional excellence.",
      image:
        "/images/businesses/education/team.webp",
    },
    {
      id: 2,
      title: "Smart Learning Environment",
      description:
        "Technology-enabled classrooms delivering engaging educational experiences.",
      image:
        "/images/businesses/education/smart-classroom.webp",
    },
    {
      id: 3,
      title: "Innovation Labs",
      description:
        "Hands-on innovation and experimentation supporting creative learning.",
      image:
        "/images/businesses/education/innovation-lab.webp",
    },
    {
      id: 4,
      title: "Engineering Workshops",
      description:
        "Practical technical education with industry-focused engineering programs.",
      image:
        "/images/businesses/education/engineering-workshop.webp",
    },
    {
      id: 5,
      title: "Career Guidance",
      description:
        "Professional mentoring helping students achieve career success.",
      image:
        "/images/businesses/education/career-guidance.webp",
    },
    {
      id: 6,
      title: "Digital Education",
      description:
        "Flexible online learning platforms supporting modern education.",
      image:
        "/images/businesses/education/online-learning.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Enrollment",
      description:
        "Understanding learner goals and educational requirements.",
    },
    {
      id: 2,
      title: "Learning",
      description:
        "Interactive classroom and digital learning experiences.",
    },
    {
      id: 3,
      title: "Practical Training",
      description:
        "Hands-on projects, workshops and laboratory sessions.",
    },
    {
      id: 4,
      title: "Assessment",
      description:
        "Continuous evaluation and performance improvement.",
    },
    {
      id: 5,
      title: "Career Support",
      description:
        "Career guidance, placement assistance and lifelong learning support.",
    },
  ],

  faqs: [
    {
      question: "What education services do you provide?",
      answer:
        "We provide digital learning, technical education, professional training, innovation labs and career development programs.",
    },
    {
      question: "Do you offer online learning?",
      answer:
        "Yes. We provide flexible online and digital learning solutions.",
    },
    {
      question: "Do you provide practical training?",
      answer:
        "Yes. We offer engineering workshops, computer labs and hands-on learning programs.",
    },
    {
      question: "Do you provide career guidance?",
      answer:
        "Yes. Our experts provide career counseling and professional development support.",
    },
    {
      question: "How can I enroll?",
      answer:
        "Contact our education team to discuss programs, admissions and training opportunities.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Startup Innovation Hub",
      category: "Innovation",
      image:
        "/images/businesses/education/startup-hub.webp",
      description:
        "Innovation and entrepreneurship ecosystem supporting future founders.",
    },
    {
      id: 2,
      title: "Digital Knowledge Center",
      category: "Learning",
      image:
        "/images/businesses/education/library.webp",
      description:
        "Modern learning resources supporting continuous education.",
    },
    {
      id: 3,
      title: "Graduation Excellence Program",
      category: "Education",
      image:
        "/images/businesses/education/graduation.webp",
      description:
        "Preparing students for successful careers through industry-oriented education.",
    },
  ],

  relatedBusinesses: [
    "finance",
    "ev",
    "automation-switchgears",
  ],
  seoTitle:
  "Harshly Education & EdTech | Digital Learning",

seoDescription:
  "Digital education, EdTech solutions, professional training, innovation labs, smart classrooms and career development programs.",

seoKeywords: [
  "EdTech",
  "Digital Learning",
  "Education",
  "Smart Classroom",
  "Skill Development",
  "Professional Training",
  "Harshly Education",
],

  featured: true,

  order: 12,

  verified: true,
},
  {
  id: 13,

  slug: "lifts-construction-equipment",

  name: "Harshly Lifts & Construction Equipment",

  shortName: "Lifts & Equipment",

  category: "Vertical Transportation & Construction Equipment",

  shortDescription:
    "Passenger lifts, freight elevators, escalators, hospital lifts, installation, maintenance and complete vertical transportation solutions.",

  fullDescription:
    "Harshly Lifts & Construction Equipment provides modern passenger elevators, freight lifts, hospital lifts, glass elevators, escalators, construction lifting equipment, installation, modernization, testing and annual maintenance services for residential, commercial and industrial projects.",

  aboutTitle:
    "Moving People & Industries Safely",

  aboutPoints: [
    "Passenger Elevators",
    "Freight Lift Systems",
    "Installation & AMC",
    "Safety & Testing",
  ],

  servicesTitle:
    "Complete Lift & Vertical Transportation Solutions",

  servicesDescription:
    "Delivering passenger lifts, freight elevators, hospital lifts, escalators, installation, modernization and maintenance solutions for every industry.",

  capabilitiesTitle:
    "Advanced Vertical Transportation Capabilities",

  capabilitiesDescription:
    "Providing safe, reliable and energy-efficient lift systems engineered for residential, commercial and industrial applications.",

  whyChooseTitle:
    "Why Choose Harshly Lifts",

  whyChooseDescription:
    "Delivering reliable lift engineering, certified installation, preventive maintenance and modern safety technologies for every project.",

  highlightsTitle:
    "Reliable Lift Solutions For Every Building",

  highlightsDescription:
    "Supporting vertical mobility with innovative lift technologies, dependable maintenance and industry-leading safety standards.",

  processTitle:
    "Our Lift Installation Process",

  processDescription:
    "A complete workflow from consultation and manufacturing to installation, testing and long-term maintenance.",

  industriesTitle:
    "Lift Solutions Across Industries",

  industriesDescription:
    "Serving residential buildings, commercial complexes, hospitals, industries and infrastructure projects with reliable lift solutions.",

  faqTitle:
    "Lift & Elevator FAQs",

  faqDescription:
    "Frequently asked questions about lift installation, modernization, maintenance and safety standards.",

  ctaTitle:
    "Need Reliable Lift Solutions?",

  ctaDescription:
    "Partner with Harshly Lifts & Construction Equipment for safe, efficient and modern vertical transportation systems.",

  ctaPrimaryButton:
    "Request A Quote",

  ctaSecondaryButton:
    "Talk To Experts",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore more infrastructure, construction and engineering solutions from Harshly Group.",

  heroFeatures: [
    "Passenger Lifts",
    "Freight Elevators",
    "Escalators",
    "Annual Maintenance",
  ],

  cardImage:
    "/images/businesses/lifts.webp",

  heroImage:
    "/images/businesses/lifts.webp",

  imageAlt:
    "Modern elevator manufacturing and installation solutions",

  icon: "Construction",

  images: {
  hero:
    "/images/businesses/lifts/hero.webp",

  about:
    "/images/businesses/lifts/passenger-lift.webp",

  background:
    "/images/businesses/lifts/background.webp",

  team:
    "/images/businesses/lifts/team.webp",

  cta:
    "/images/businesses/lifts/cta.webp",

  gallery: [
    "/images/businesses/lifts/passenger-lift.webp",
    "/images/businesses/lifts/freight-lift.webp",
    "/images/businesses/lifts/hospital-lift.webp",
    "/images/businesses/lifts/escalator.webp",
    "/images/businesses/lifts/glass-lift.webp",
    "/images/businesses/lifts/maintenance.webp",
  ],

  services: [
    "/images/businesses/lifts/passenger-lift.webp",
    "/images/businesses/lifts/freight-lift.webp",
    "/images/businesses/lifts/hospital-lift.webp",
    "/images/businesses/lifts/escalator.webp",
    "/images/businesses/lifts/glass-lift.webp",
    "/images/businesses/lifts/maintenance.webp",
  ],

  projects: [
    "/images/businesses/lifts/installation.webp",
    "/images/businesses/lifts/testing.webp",
    "/images/businesses/lifts/manufacturing.webp",
  ],
},

  services: [
    {
      id: 1,
      title: "Passenger Lift Solutions",
      description:
        "Modern passenger elevators designed for residential, commercial and high-rise buildings.",
      image:
        "/images/businesses/lifts/passenger-lift.webp",
    },
    {
      id: 2,
      title: "Freight & Hospital Lifts",
      description:
        "Heavy-duty freight lifts and specialized hospital elevators engineered for reliability and safety.",
      image:
        "/images/businesses/lifts/freight-lift.webp",
    },
    {
      id: 3,
      title: "Installation & Maintenance",
      description:
        "Professional installation, safety inspections and annual maintenance services for uninterrupted performance.",
      image:
        "/images/businesses/lifts/maintenance.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "Passenger Elevators" },
    { id: 2, title: "Freight Lifts" },
    { id: 3, title: "Hospital Elevators" },
    { id: 4, title: "Glass Lifts" },
    { id: 5, title: "Escalators" },
    { id: 6, title: "Installation Services" },
    { id: 7, title: "Annual Maintenance" },
    { id: 8, title: "Safety Testing" },
  ],

  industriesServed: [
    "Residential",
    "Commercial Buildings",
    "Hospitals",
    "Industrial Facilities",
  ],

  highlights: [
    {
      id: 1,
      title: "Safe Vertical Transportation",
      description:
        "Reliable lift systems engineered for maximum passenger safety and operational efficiency.",
    },
    {
      id: 2,
      title: "Modern Engineering",
      description:
        "Advanced elevator technologies delivering smooth, energy-efficient performance.",
    },
    {
      id: 3,
      title: "Certified Installation",
      description:
        "Professional installation following industry standards and safety regulations.",
    },
    {
      id: 4,
      title: "Preventive Maintenance",
      description:
        "Scheduled maintenance programs minimizing downtime and extending equipment life.",
    },
    {
      id: 5,
      title: "Quality Assurance",
      description:
        "Comprehensive inspection and testing before every project handover.",
    },
    {
      id: 6,
      title: "Customer Satisfaction",
      description:
        "Responsive service and technical support ensuring long-term customer confidence.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Experienced Engineering Team",
      description:
        "Certified lift engineers delivering safe and reliable elevator solutions.",
      image:
        "/images/businesses/lifts/team.webp",
    },
    {
      id: 2,
      title: "Modern Lift Technology",
      description:
        "Energy-efficient elevator systems designed with advanced engineering.",
      image:
        "/images/businesses/lifts/passenger-lift.webp",
    },
    {
      id: 3,
      title: "Professional Installation",
      description:
        "Expert installation ensuring reliable performance from day one.",
      image:
        "/images/businesses/lifts/installation.webp",
    },
    {
      id: 4,
      title: "Comprehensive Testing",
      description:
        "Rigorous testing and inspection ensuring complete operational safety.",
      image:
        "/images/businesses/lifts/testing.webp",
    },
    {
      id: 5,
      title: "Reliable Maintenance",
      description:
        "Preventive maintenance services maximizing equipment uptime.",
      image:
        "/images/businesses/lifts/maintenance.webp",
    },
    {
      id: 6,
      title: "Modern Manufacturing",
      description:
        "Precision manufacturing delivering durable and dependable lift systems.",
      image:
        "/images/businesses/lifts/manufacturing.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Consultation",
      description:
        "Understanding project requirements and building specifications.",
    },
    {
      id: 2,
      title: "Design & Manufacturing",
      description:
        "Engineering customized lift solutions using modern manufacturing technologies.",
    },
    {
      id: 3,
      title: "Installation",
      description:
        "Professional installation by experienced technical engineers.",
    },
    {
      id: 4,
      title: "Testing & Certification",
      description:
        "Complete safety inspection and operational performance testing.",
    },
    {
      id: 5,
      title: "Maintenance",
      description:
        "Long-term maintenance, upgrades and technical support.",
    },
  ],

  faqs: [
    {
      question: "What types of lifts do you provide?",
      answer:
        "We provide passenger lifts, freight elevators, hospital lifts, glass lifts and escalators.",
    },
    {
      question: "Do you provide lift installation services?",
      answer:
        "Yes. We offer complete installation, commissioning and modernization services.",
    },
    {
      question: "Do you offer Annual Maintenance Contracts (AMC)?",
      answer:
        "Yes. We provide preventive maintenance, repairs and long-term AMC support.",
    },
    {
      question: "Do you provide safety inspections?",
      answer:
        "Yes. Every lift undergoes comprehensive testing and safety inspection before handover.",
    },
    {
      question: "How can we request a quotation?",
      answer:
        "Contact our lift engineering team to discuss your project requirements and receive a customized proposal.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Commercial Lift Installation",
      category: "Commercial",
      image:
        "/images/businesses/lifts/installation.webp",
      description:
        "Complete elevator installation for commercial high-rise developments.",
    },
    {
      id: 2,
      title: "Lift Testing & Certification",
      category: "Safety",
      image:
        "/images/businesses/lifts/testing.webp",
      description:
        "Comprehensive lift safety inspection and certification program.",
    },
    {
      id: 3,
      title: "Modern Lift Manufacturing",
      category: "Manufacturing",
      image:
        "/images/businesses/lifts/manufacturing.webp",
      description:
        "Precision manufacturing of modern passenger and freight lift systems.",
    },
  ],

  relatedBusinesses: [
    "infrastructure",
    "structural-engineering-retrofitting",
    "automation-switchgears",
  ],

  seoTitle:
  "Harshly Lifts & Construction Equipment",

seoDescription:
  "Passenger lifts, freight elevators, escalators, hospital lifts, installation, maintenance and vertical transportation solutions.",

seoKeywords: [
  "Passenger Lift",
  "Freight Lift",
  "Elevator",
  "Escalator",
  "Lift Installation",
  "Vertical Transportation",
  "Harshly Group",
],

  featured: true,

  order: 13,

  verified: true,
},
  {
  id: 14,

  slug: "novus-spouts",

  name: "Novus Spouts",

  shortName: "Software & AI",

  category: "Software Development & Artificial Intelligence",

  shortDescription:
    "Enterprise software development, AI solutions, cloud engineering, cybersecurity and digital transformation services for modern businesses.",

  fullDescription:
    "Novus Spouts delivers enterprise software development, AI-powered solutions, cloud computing, DevOps, cybersecurity, mobile applications, UI/UX design, analytics and digital transformation services that help organizations innovate and scale efficiently.",

  aboutTitle:
    "Building Intelligent Digital Solutions",

  aboutPoints: [
    "Enterprise Software",
    "Artificial Intelligence",
    "Cloud & DevOps",
    "Digital Innovation",
  ],

  servicesTitle:
    "Complete Software & AI Solutions",

  servicesDescription:
    "Delivering scalable software engineering, artificial intelligence, cloud infrastructure, mobile applications and digital transformation services.",

  capabilitiesTitle:
    "Advanced Technology Capabilities",

  capabilitiesDescription:
    "Combining modern software engineering, AI, cloud technologies and cybersecurity to build reliable digital products.",

  whyChooseTitle:
    "Why Businesses Choose Novus Spouts",

  whyChooseDescription:
    "Helping organizations accelerate innovation through enterprise software, AI, cloud infrastructure and secure digital platforms.",

  highlightsTitle:
    "Technology That Powers Innovation",

  highlightsDescription:
    "Delivering intelligent software solutions that improve efficiency, automation and business growth.",

  processTitle:
    "Our Software Development Process",

  processDescription:
    "A structured software engineering lifecycle ensuring quality, security, scalability and continuous innovation.",

  industriesTitle:
    "Technology Solutions Across Industries",

  industriesDescription:
    "Serving enterprises, startups, healthcare, finance, education and manufacturing with modern software solutions.",

  faqTitle:
    "Software & AI FAQs",

  faqDescription:
    "Frequently asked questions about software development, AI, cloud solutions and digital transformation services.",

  ctaTitle:
    "Ready To Transform Your Business?",

  ctaDescription:
    "Partner with Novus Spouts to build secure, scalable and intelligent software solutions for the future.",

  ctaPrimaryButton:
    "Start Your Project",

  ctaSecondaryButton:
    "Talk To Experts",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore more technology, automation and digital innovation businesses from Harshly Group.",

  heroFeatures: [
    "Enterprise Software",
    "Artificial Intelligence",
    "Cloud Computing",
    "Cyber Security",
  ],

  cardImage:
    "/images/businesses/novus-spouts.webp",

  heroImage:
    "/images/businesses/novus-spouts.webp",

  imageAlt:
    "Modern software engineers building AI-powered enterprise applications",

  icon: "BrainCircuit",

  images: {
  hero:
    "/images/businesses/novus/hero.webp",

  about:
    "/images/businesses/novus/software-development.webp",

  background:
    "/images/businesses/novus/background.webp",

  team:
    "/images/businesses/novus/team.webp",

  cta:
    "/images/businesses/novus/cta.webp",

  services: [
    "/images/businesses/novus/software-development.webp",
    "/images/businesses/novus/ai.webp",
    "/images/businesses/novus/mobile-development.webp",
    "/images/businesses/novus/cloud.webp",
    "/images/businesses/novus/cyber-security.webp",
    "/images/businesses/novus/devops.webp",
  ],

  projects: [
    "/images/businesses/novus/analytics.webp",
    "/images/businesses/novus/kubernetes.webp",
    "/images/businesses/novus/innovation.webp",
  ],

  gallery: [
    "/images/businesses/novus/software-development.webp",
    "/images/businesses/novus/ai.webp",
    "/images/businesses/novus/cloud.webp",
    "/images/businesses/novus/cyber-security.webp",
    "/images/businesses/novus/team.webp",
    "/images/businesses/novus/innovation.webp",
  ],
},

  services: [
    {
      id: 1,
      title: "Enterprise Software Development",
      description:
        "Custom web applications, enterprise platforms and scalable business software built with modern technologies.",
      image:
        "/images/businesses/novus/software-development.webp",
    },
    {
      id: 2,
      title: "Artificial Intelligence Solutions",
      description:
        "AI, machine learning and intelligent automation solutions that improve productivity and business decision-making.",
      image:
        "/images/businesses/novus/ai.webp",
    },
    {
      id: 3,
      title: "Cloud & Mobile Development",
      description:
        "Cloud-native infrastructure, DevOps and cross-platform mobile applications for digital businesses.",
      image:
        "/images/businesses/novus/mobile-development.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "Enterprise Software" },
    { id: 2, title: "Artificial Intelligence" },
    { id: 3, title: "Cloud Computing" },
    { id: 4, title: "Cyber Security" },
    { id: 5, title: "DevOps" },
    { id: 6, title: "UI / UX Design" },
    { id: 7, title: "Business Analytics" },
    { id: 8, title: "Mobile Applications" },
  ],

  industriesServed: [
    "Enterprise IT",
    "Healthcare",
    "Finance",
    "Education",
  ],

  highlights: [
    {
      id: 1,
      title: "Enterprise Digital Transformation",
      description:
        "Helping businesses modernize through intelligent software platforms.",
    },
    {
      id: 2,
      title: "AI Powered Innovation",
      description:
        "Machine learning and automation solutions improving operational efficiency.",
    },
    {
      id: 3,
      title: "Cloud Native Applications",
      description:
        "Scalable cloud infrastructure supporting modern digital businesses.",
    },
    {
      id: 4,
      title: "Secure Software Engineering",
      description:
        "Cybersecurity-first development practices protecting enterprise systems.",
    },
    {
      id: 5,
      title: "Modern UI/UX",
      description:
        "User-centric digital experiences built for engagement and productivity.",
    },
    {
      id: 6,
      title: "Continuous Innovation",
      description:
        "Agile development processes delivering faster and better software solutions.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Experienced Software Engineers",
      description:
        "Skilled developers delivering enterprise-grade software solutions.",
      image:
        "/images/businesses/novus/team.webp",
    },
    {
      id: 2,
      title: "Artificial Intelligence Expertise",
      description:
        "Advanced AI technologies powering smarter digital products.",
      image:
        "/images/businesses/novus/ai.webp",
    },
    {
      id: 3,
      title: "Cloud & DevOps",
      description:
        "Reliable cloud infrastructure and automated deployment pipelines.",
      image:
        "/images/businesses/novus/cloud.webp",
    },
    {
      id: 4,
      title: "Cyber Security",
      description:
        "Secure architecture protecting applications and enterprise data.",
      image:
        "/images/businesses/novus/cyber-security.webp",
    },
    {
      id: 5,
      title: "Modern UI / UX",
      description:
        "Beautiful user experiences focused on usability and accessibility.",
      image:
        "/images/businesses/novus/ui-ux.webp",
    },
    {
      id: 6,
      title: "Business Consulting",
      description:
        "Technology consulting helping organizations achieve digital transformation.",
      image:
        "/images/businesses/novus/consulting.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Discovery",
      description:
        "Understanding business goals and project requirements.",
    },
    {
      id: 2,
      title: "Design",
      description:
        "UI/UX planning and solution architecture.",
    },
    {
      id: 3,
      title: "Development",
      description:
        "Agile software engineering with continuous collaboration.",
    },
    {
      id: 4,
      title: "Testing",
      description:
        "Quality assurance, security testing and performance optimization.",
    },
    {
      id: 5,
      title: "Deployment & Support",
      description:
        "Cloud deployment, monitoring and continuous improvements.",
    },
  ],

  faqs: [
    {
      question: "What software services do you provide?",
      answer:
        "We provide enterprise software development, AI solutions, cloud engineering, mobile applications and cybersecurity services.",
    },
    {
      question: "Do you develop AI applications?",
      answer:
        "Yes. We build AI-powered automation, machine learning and intelligent business solutions.",
    },
    {
      question: "Do you provide cloud migration?",
      answer:
        "Yes. We help businesses migrate applications and infrastructure to secure cloud platforms.",
    },
    {
      question: "Do you develop mobile applications?",
      answer:
        "Yes. We develop Android, iOS and cross-platform mobile applications.",
    },
    {
      question: "How can we start a software project?",
      answer:
        "Contact our technology consultants to discuss your business goals and software requirements.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Business Intelligence Platform",
      category: "Analytics",
      image:
        "/images/businesses/novus/analytics.webp",
      description:
        "Enterprise analytics dashboard supporting data-driven decisions.",
    },
    {
      id: 2,
      title: "Cloud Native Infrastructure",
      category: "Cloud",
      image:
        "/images/businesses/novus/kubernetes.webp",
      description:
        "Scalable Kubernetes infrastructure for enterprise applications.",
    },
    {
      id: 3,
      title: "Innovation Lab",
      category: "Research",
      image:
        "/images/businesses/novus/innovation.webp",
      description:
        "Research and innovation center for AI and next-generation technologies.",
    },
  ],

  relatedBusinesses: [
    "automation-switchgears",
    "education-edtech",
    "finance",
  ],

  seoTitle:
  "Novus Spouts | Software Development & Artificial Intelligence",

seoDescription:
  "Enterprise software development, AI solutions, cloud computing, cybersecurity, mobile apps and digital transformation services.",

seoKeywords: [
  "Software Development",
  "Artificial Intelligence",
  "Cloud Computing",
  "Cyber Security",
  "Mobile App Development",
  "Digital Transformation",
  "Novus Spouts",
],
  featured: true,

  order: 14,

  verified: true,
},
 {
  id: 15,

  slug: "water-enviro-solutions",

  name: "Harshly Water & Enviro Solutions",

  shortName: "Water & Environment",

  category: "Water Treatment & Environmental Engineering",

  shortDescription:
    "Water treatment plants, wastewater recycling, RO systems, STP, environmental engineering and sustainable water infrastructure solutions.",

  fullDescription:
    "Harshly Water & Enviro Solutions delivers complete water treatment, wastewater recycling, sewage treatment plants (STP), RO systems, membrane filtration, desalination, rainwater harvesting and environmental engineering services for industrial, commercial and municipal projects.",

  aboutTitle:
    "Engineering Sustainable Water Solutions",

  aboutPoints: [
    "Water Treatment Plants",
    "Wastewater Recycling",
    "Environmental Engineering",
    "Sustainable Infrastructure",
  ],

  servicesTitle:
    "Complete Water Treatment & Environmental Solutions",

  servicesDescription:
    "Providing water purification, wastewater treatment, desalination, RO plants and sustainable environmental engineering solutions for industries and communities.",

  capabilitiesTitle:
    "Advanced Water Engineering Capabilities",

  capabilitiesDescription:
    "Delivering innovative technologies that improve water quality, optimize resource utilization and support sustainable environmental development.",

  whyChooseTitle:
    "Why Industries Trust Harshly Water",

  whyChooseDescription:
    "Combining engineering expertise, advanced treatment technologies and environmental responsibility to deliver reliable water infrastructure.",

  highlightsTitle:
    "Water Solutions That Protect The Future",

  highlightsDescription:
    "Helping industries and communities achieve sustainable water management through innovative engineering solutions.",

  processTitle:
    "Our Water Engineering Process",

  processDescription:
    "A complete engineering workflow from water analysis and plant design to installation, commissioning and long-term operation.",

  industriesTitle:
    "Water Solutions Across Industries",

  industriesDescription:
    "Supporting manufacturing, infrastructure, municipalities, commercial facilities and environmental projects with complete water engineering services.",

  faqTitle:
    "Water Engineering FAQs",

  faqDescription:
    "Frequently asked questions about water treatment, wastewater recycling and environmental engineering services.",

  ctaTitle:
    "Ready To Build Sustainable Water Solutions?",

  ctaDescription:
    "Partner with Harshly Water & Enviro Solutions for innovative water treatment and environmental engineering projects.",

  ctaPrimaryButton:
    "Start Your Project",

  ctaSecondaryButton:
    "Talk To Experts",

  relatedTitle:
    "Related Businesses",

  relatedDescription:
    "Explore more engineering, infrastructure and environmental solutions from Harshly Group.",

  heroFeatures: [
    "Water Treatment",
    "Wastewater Recycling",
    "RO & STP Plants",
    "Environmental Engineering",
  ],

  cardImage:
    "/images/businesses/water-enviro.webp",

  heroImage:
    "/images/businesses/water-enviro.webp",

  imageAlt:
    "Modern water treatment plant and environmental engineering facility",

  icon: "Waves",

  images: {
  hero:
    "/images/businesses/water/hero.webp",

  about:
    "/images/businesses/water/stp.webp",

  background:
    "/images/businesses/water/background.webp",

  team:
    "/images/businesses/water/team.webp",

  cta:
    "/images/businesses/water/cta.webp",

  services: [
    "/images/businesses/water/stp.webp",
    "/images/businesses/water/wastewater-treatment.webp",
    "/images/businesses/water/ro-plant.webp",
    "/images/businesses/water/desalination.webp",
    "/images/businesses/water/membrane-filtration.webp",
    "/images/businesses/water/smart-water.webp",
  ],

  projects: [
    "/images/businesses/water/rainwater-harvesting.webp",
    "/images/businesses/water/pipeline.webp",
    "/images/businesses/water/reservoir-inspection.webp",
  ],

  gallery: [
    "/images/businesses/water/stp.webp",
    "/images/businesses/water/wastewater-treatment.webp",
    "/images/businesses/water/ro-plant.webp",
    "/images/businesses/water/desalination.webp",
    "/images/businesses/water/smart-water.webp",
    "/images/businesses/water/pipeline.webp",
    "/images/businesses/water/rainwater-harvesting.webp",
  ],
},

  services: [
    {
      id: 1,
      title: "Water Treatment Plants",
      description:
        "Advanced purification systems delivering safe and reliable water for industrial and commercial applications.",
      image:
        "/images/businesses/water/stp.webp",
    },
    {
      id: 2,
      title: "Wastewater Recycling",
      description:
        "Modern wastewater treatment and recycling solutions supporting sustainable water management.",
      image:
        "/images/businesses/water/wastewater-treatment.webp",
    },
    {
      id: 3,
      title: "RO & Environmental Solutions",
      description:
        "RO plants, desalination systems and environmental engineering designed for efficient resource utilization.",
      image:
        "/images/businesses/water/ro-plant.webp",
    },
  ],

  capabilities: [
    { id: 1, title: "Water Treatment Plants" },
    { id: 2, title: "Wastewater Recycling" },
    { id: 3, title: "RO Plants" },
    { id: 4, title: "Desalination Systems" },
    { id: 5, title: "Membrane Filtration" },
    { id: 6, title: "Rainwater Harvesting" },
    { id: 7, title: "Pipeline Engineering" },
    { id: 8, title: "Water Quality Monitoring" },
  ],

  industriesServed: [
    "Industrial Manufacturing",
    "Municipal Water",
    "Commercial Buildings",
    "Environmental Infrastructure",
  ],

  highlights: [
    {
      id: 1,
      title: "Sustainable Water Management",
      description:
        "Helping industries optimize water usage through efficient treatment and recycling technologies.",
    },
    {
      id: 2,
      title: "Advanced Treatment Technology",
      description:
        "Utilizing modern filtration, RO and desalination systems for superior water quality.",
    },
    {
      id: 3,
      title: "Environmental Responsibility",
      description:
        "Engineering environmentally sustainable solutions that minimize ecological impact.",
    },
    {
      id: 4,
      title: "Reliable Plant Performance",
      description:
        "Designing dependable water infrastructure for continuous operational efficiency.",
    },
    {
      id: 5,
      title: "Quality Assurance",
      description:
        "Strict quality control and water testing ensuring regulatory compliance.",
    },
    {
      id: 6,
      title: "End-To-End Engineering",
      description:
        "Complete project lifecycle support from design through commissioning and maintenance.",
    },
  ],

  whyChoose: [
    {
      id: 1,
      title: "Experienced Water Engineers",
      description:
        "Dedicated experts delivering reliable water treatment infrastructure.",
      image:
        "/images/businesses/water/team.webp",
    },
    {
      id: 2,
      title: "Modern Treatment Technologies",
      description:
        "Advanced engineering solutions for water purification and recycling.",
      image:
        "/images/businesses/water/stp.webp",
    },
    {
      id: 3,
      title: "Environmental Sustainability",
      description:
        "Solutions focused on responsible water management and environmental protection.",
      image:
        "/images/businesses/water/green-campus.webp",
    },
    {
      id: 4,
      title: "Smart Water Systems",
      description:
        "Digital monitoring and automation improving operational efficiency.",
      image:
        "/images/businesses/water/smart-water.webp",
    },
    {
      id: 5,
      title: "Laboratory Testing",
      description:
        "Comprehensive water quality analysis ensuring safe and compliant operations.",
      image:
        "/images/businesses/water/water-lab.webp",
    },
    {
      id: 6,
      title: "Reliable Project Delivery",
      description:
        "Complete engineering support from planning through long-term maintenance.",
      image:
        "/images/businesses/water/pipeline.webp",
    },
  ],

  process: [
    {
      id: 1,
      title: "Water Analysis",
      description:
        "Evaluating source water and project requirements.",
    },
    {
      id: 2,
      title: "Plant Design",
      description:
        "Engineering customized treatment and recycling systems.",
    },
    {
      id: 3,
      title: "Installation",
      description:
        "Professional installation and commissioning of water infrastructure.",
    },
    {
      id: 4,
      title: "Performance Testing",
      description:
        "Quality validation and operational optimization.",
    },
    {
      id: 5,
      title: "Operation & Support",
      description:
        "Long-term maintenance and technical assistance.",
    },
  ],

  faqs: [
    {
      question: "What water treatment services do you provide?",
      answer:
        "We provide water treatment plants, RO systems, STP, wastewater recycling, desalination and environmental engineering services.",
    },
    {
      question: "Do you design industrial water treatment plants?",
      answer:
        "Yes. We engineer customized water treatment solutions for industrial, commercial and municipal applications.",
    },
    {
      question: "Do you provide wastewater recycling solutions?",
      answer:
        "Yes. We design and implement wastewater treatment and recycling systems for sustainable operations.",
    },
    {
      question: "Do you offer plant maintenance?",
      answer:
        "Yes. We provide operation support, preventive maintenance and technical assistance.",
    },
    {
      question: "How can we start a project?",
      answer:
        "Contact our water engineering team to discuss your project requirements and receive a customized solution.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Rainwater Harvesting System",
      category: "Sustainability",
      image:
        "/images/businesses/water/rainwater-harvesting.webp",
      description:
        "Integrated rainwater harvesting solution for sustainable water conservation.",
    },
    {
      id: 2,
      title: "Industrial Water Pipeline",
      category: "Infrastructure",
      image:
        "/images/businesses/water/pipeline.webp",
      description:
        "Engineered pipeline infrastructure supporting reliable water distribution.",
    },
    {
      id: 3,
      title: "Reservoir Inspection Program",
      category: "Water Infrastructure",
      image:
        "/images/businesses/water/reservoir-inspection.webp",
      description:
        "Inspection and monitoring solutions ensuring safe reservoir operations.",
    },
  ],

  relatedBusinesses: [
    "infrastructure",
    "pipeline-fire-safety",
    "chemicals-india",
  ],
  seoTitle:
  "Harshly Water & Enviro Solutions",

seoDescription:
  "Water treatment plants, wastewater recycling, RO plants, environmental engineering and sustainable water management solutions.",

seoKeywords: [
  "Water Treatment",
  "Wastewater Treatment",
  "RO Plant",
  "Environmental Engineering",
  "Water Management",
  "STP",
  "Harshly Group",
],

  featured: true,

  order: 15,

  verified: true,
},
];

export const FEATURED_BUSINESSES = BUSINESSES.filter(
  (business) => business.featured,
).sort((firstBusiness, secondBusiness) => {
  return firstBusiness.order - secondBusiness.order;
});

export const getBusinessBySlug = (slug: string): Business | undefined => {
  return BUSINESSES.find((business) => business.slug === slug);
};

export const getRelatedBusinesses = (
  currentSlug: string,
  limit = 3,
): Business[] => {
  return BUSINESSES.filter((business) => business.slug !== currentSlug)
    .sort((firstBusiness, secondBusiness) => {
      return firstBusiness.order - secondBusiness.order;
    })
    .slice(0, limit);
};