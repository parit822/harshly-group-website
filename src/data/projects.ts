export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  image: string;
  href: string;
  location: string;
  description: string;
  year: string;
  status: "Completed" | "Ongoing" | "Upcoming";
}

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: "Bridge Engineering and Construction",
    category: "Infrastructure",
    image: "/images/projects/project-bridge.webp",
    href: "/projects",
    location: "Mumbai, India",
    description:
      "Construction of a modern bridge with advanced structural engineering and safety standards.",
    year: "2025",
    status: "Completed",
  },
  {
    id: 2,
    title: "Industrial Development Facility",
    category: "Industrial Engineering",
    image: "/images/projects/project-industrial.webp",
    href: "/projects",
    location: "Pune, India",
    description:
      "Development of a world-class industrial facility with modern engineering solutions.",
    year: "2024",
    status: "Ongoing",
  },
  {
    id: 3,
    title: "Integrated Construction Execution",
    category: "Construction",
    image: "/images/projects/project-construction.webp",
    href: "/projects",
    location: "Ahmedabad, India",
    description:
      "Large-scale construction project delivering sustainable infrastructure solutions.",
    year: "2023",
    status: "Completed",
  },
];
