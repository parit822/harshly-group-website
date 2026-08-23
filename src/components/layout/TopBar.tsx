import Link from "next/link";
import { BriefcaseBusiness, Download } from "lucide-react";

import { Container } from "@/components/common";
import { SITE_CONFIG } from "@/constants/site";

export function TopBar() {
  return (
    <div className="hidden bg-primary-deep text-white lg:block">
      <Container className="flex min-h-10 items-center justify-between gap-6">
        <p className="text-xs font-semibold tracking-wide text-white/85">
          Building Sustainable Future Together
        </p>

        <div className="flex items-center gap-6">
          <Link
            href={SITE_CONFIG.routes.careers}
            className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-white/85 transition-colors duration-200 hover:text-accent"
          >
            <BriefcaseBusiness
              aria-hidden="true"
              className="h-4 w-4"
              strokeWidth={1.8}
            />
            Careers
          </Link>

          <Link
            href={SITE_CONFIG.routes.downloads}
            className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-white/85 transition-colors duration-200 hover:text-accent"
          >
            <Download
              aria-hidden="true"
              className="h-4 w-4"
              strokeWidth={1.8}
            />
            Downloads
          </Link>
        </div>
      </Container>
    </div>
  );
}