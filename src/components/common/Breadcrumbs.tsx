import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  variant?: "light" | "dark";
}

export function Breadcrumbs({
  items,
  className,
  variant = "light",
}: BreadcrumbsProps) {
  const textClasses =
    variant === "light"
      ? "text-white/80"
      : "text-muted";

  const activeTextClasses =
    variant === "light"
      ? "text-white"
      : "text-primary-deep";

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("w-full", className)}
    >
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => {
          const isLastItem = index === items.length - 1;

          return (
            <li
              key={`${item.label}-${index}`}
              className="flex items-center gap-2"
            >
              {item.href && !isLastItem ? (
                <Link
                  href={item.href}
                  className={cn(
                    "font-medium transition-colors duration-200",
                    "hover:text-accent",
                    textClasses,
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLastItem ? "page" : undefined}
                  className={cn(
                    "font-semibold",
                    isLastItem ? activeTextClasses : textClasses,
                  )}
                >
                  {item.label}
                </span>
              )}

              {!isLastItem ? (
                <ChevronRight
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 shrink-0",
                    textClasses,
                  )}
                  strokeWidth={1.8}
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}