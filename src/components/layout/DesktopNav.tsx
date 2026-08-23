import Link from "next/link";
import { ChevronDown } from "lucide-react";

import { MAIN_NAVIGATION } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function DesktopNav() {
  return (
    <nav
      aria-label="Primary navigation"
      className="hidden h-full min-w-0 items-center xl:flex"
    >
      <ul className="flex h-full items-center gap-0.5">
        {MAIN_NAVIGATION.map((item) => {
          const hasChildren = Boolean(item.children?.length);

          if (!hasChildren && item.href) {
            return (
              <li key={item.label} className="h-full shrink-0">
                <Link
                  href={item.href}
                  className={cn(
                    "relative flex h-full min-h-11 items-center whitespace-nowrap px-2.5",
                    "text-[13px] font-semibold text-primary-deep",
                    "transition-colors duration-200 hover:text-accent",
                    "after:absolute after:inset-x-2.5 after:bottom-0",
                    "after:h-0.5 after:origin-left after:scale-x-0",
                    "after:bg-accent after:transition-transform",
                    "after:duration-300 hover:after:scale-x-100",
                    "2xl:px-3 2xl:text-sm",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          }

          return (
            <li
              key={item.label}
              className="group relative flex h-full shrink-0 items-center"
            >
              <Link
                href={item.href ?? "#"}
                aria-haspopup="true"
                className={cn(
                  "relative flex h-full min-h-11 items-center gap-1 whitespace-nowrap px-2.5",
                  "text-[13px] font-semibold text-primary-deep",
                  "transition-colors duration-200 hover:text-accent",
                  "focus-visible:text-accent",
                  "after:absolute after:inset-x-2.5 after:bottom-0",
                  "after:h-0.5 after:origin-left after:scale-x-0",
                  "after:bg-accent after:transition-transform",
                  "after:duration-300 group-hover:after:scale-x-100",
                  "group-focus-within:after:scale-x-100",
                  "2xl:px-3 2xl:text-sm",
                )}
              >
                <span>{item.label}</span>

                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    "group-hover:rotate-180",
                    "group-focus-within:rotate-180",
                  )}
                  strokeWidth={2}
                />
              </Link>

              <div
                className={cn(
                  "invisible absolute left-0 top-full z-50",
                  "w-[330px] translate-y-2 opacity-0",
                  "max-h-[calc(100vh-110px)] overflow-y-auto",
                  "border-t-2 border-accent bg-white",
                  "p-2 shadow-[0_20px_50px_rgba(2,27,42,0.18)]",
                  "transition-all duration-200",
                  "group-hover:visible group-hover:translate-y-0",
                  "group-hover:opacity-100",
                  "group-focus-within:visible",
                  "group-focus-within:translate-y-0",
                  "group-focus-within:opacity-100",
                )}
              >
                <ul className="space-y-0.5">
                  {item.children?.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className={cn(
                          "group/link block rounded-md px-3 py-2",
                          "transition-colors duration-200",
                          "hover:bg-background focus-visible:bg-background",
                        )}
                      >
                        <span
                          className={cn(
                            "block text-[13px] font-semibold leading-5 text-primary-deep",
                            "transition-colors duration-200",
                            "group-hover/link:text-accent",
                          )}
                        >
                          {child.label}
                        </span>

                        {child.description ? (
                          <span className="mt-0.5 block text-[11px] leading-4 text-muted">
                            {child.description}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}