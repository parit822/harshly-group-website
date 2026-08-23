import {
  SearchCheck,
  ClipboardCheck,
  PencilRuler,
  PackageCheck,
  HardHat,
  ShieldCheck,
  Truck,
  Headphones,
} from "lucide-react";

export interface ProjectProcessItem {
  id: number;
  title: string;
  description: string;
  icon: any;
}

export const PROJECT_PROCESS: ProjectProcessItem[] = [
  {
    id: 1,
    title: "Requirement Analysis",
    icon: SearchCheck,
    description:
      "Understanding client objectives, project scope and technical requirements before execution.",
  },
  {
    id: 2,
    title: "Planning",
    icon: ClipboardCheck,
    description:
      "Preparing project schedules, resources, budgets and execution strategy for successful delivery.",
  },
  {
    id: 3,
    title: "Design & Engineering",
    icon: PencilRuler,
    description:
      "Creating detailed engineering designs, technical drawings and validating project specifications.",
  },
  {
    id: 4,
    title: "Procurement",
    icon: PackageCheck,
    description:
      "Sourcing quality materials, equipment and certified vendors to maintain project standards.",
  },
  {
    id: 5,
    title: "Execution",
    icon: HardHat,
    description:
      "Executing projects efficiently while following engineering best practices and safety standards.",
  },
  {
    id: 6,
    title: "Quality & Safety",
    icon: ShieldCheck,
    description:
      "Performing continuous inspections, QA/QC verification and HSE compliance throughout execution.",
  },
  {
    id: 7,
    title: "Commissioning & Delivery",
    icon: Truck,
    description:
      "Testing, commissioning and delivering completed projects with full documentation and approval.",
  },
  {
    id: 8,
    title: "Maintenance & Support",
    icon: Headphones,
    description:
      "Providing long-term maintenance, technical assistance and after-sales support for clients.",
  },
];