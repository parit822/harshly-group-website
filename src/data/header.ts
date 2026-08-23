import { SITE_CONFIG } from "@/constants/site";
import type { HeaderConfig } from "@/types/header";

export const HEADER_CONFIG: HeaderConfig = {
  sticky: true,
  showTopBar: true,
};

export const HEADER_ACTIONS = [
  {
    label: "Careers",
    href: SITE_CONFIG.routes.careers,
  },
  {
    label: "Downloads",
    href: SITE_CONFIG.routes.downloads,
  },
];