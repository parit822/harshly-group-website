"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";

import { MAIN_NAVIGATION } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({
  isOpen,
  onClose,
}: MobileMenuProps) {
  const pathname = usePathname();

  const [openAccordion, setOpenAccordion] = useState<string | null>(
    null,
  );

  // Menu open hone par page ka background scroll band karega.
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Escape key press karne par menu close hoga.
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEscapeKey);
    }

    return () => {
      window.removeEventListener("keydown", handleEscapeKey);
    };
  }, [isOpen, onClose]);

  // Route change hone par menu close karna.
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  const handleAccordion = (label: string) => {
    setOpenAccordion((currentLabel) =>
      currentLabel === label ? null : label,
    );
  };

  const handleLinkClick = () => {
    setOpenAccordion(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          {/* Dark overlay */}
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 cursor-default bg-black/60 xl:hidden"
          />

          {/* Mobile drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "tween",
              duration: 0.3,
              ease: "easeInOut",
            }}
            aria-label="Mobile navigation"
            className="fixed right-0 top-0 z-[60] flex h-dvh w-full max-w-[360px] flex-col bg-white shadow-2xl xl:hidden"
          >
            {/* Drawer header */}
            <div className="flex min-h-[76px] items-center justify-between border-b border-border px-5">
              <p className="text-lg font-bold text-primary-deep">
                Menu
              </p>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-5 py-3">
              <ul className="space-y-1">
                {MAIN_NAVIGATION.map((item) => {
                  const hasChildren =
                    item.children && item.children.length > 0;

                  const isAccordionOpen =
                    openAccordion === item.label;

                  const itemHref = item.href ?? "#";

                  const isActive =
                    item.href !== undefined &&
                    (pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href)));

                  return (
                    <li
                      key={item.label}
                      className="border-b border-border/70"
                    >
                      {hasChildren ? (
                        <>
                          <div className="flex items-center">
                            <Link
                                href={itemHref}
                                onClick={handleLinkClick}
                                className={cn(
                                  "flex min-h-14 flex-1 items-center py-3 pr-3 text-[15px] font-semibold transition-colors",
                                  isActive
                                    ? "text-accent"
                                    : "text-primary-deep hover:text-accent",
                                )}
                              >
                              {item.label}
                            </Link>

                            <button
                              type="button"
                              onClick={() =>
                                handleAccordion(item.label)
                              }
                              aria-label={`Toggle ${item.label} submenu`}
                              aria-expanded={isAccordionOpen}
                              className="flex h-11 w-11 items-center justify-center rounded-md text-primary transition-colors hover:bg-primary/5 hover:text-accent"
                            >
                              <ChevronDown
                                className={cn(
                                  "h-5 w-5 transition-transform duration-300",
                                  isAccordionOpen &&
                                    "rotate-180",
                                )}
                                aria-hidden="true"
                              />
                            </button>
                          </div>

                          <AnimatePresence initial={false}>
                            {isAccordionOpen ? (
                              <motion.ul
                                initial={{
                                  height: 0,
                                  opacity: 0,
                                }}
                                animate={{
                                  height: "auto",
                                  opacity: 1,
                                }}
                                exit={{
                                  height: 0,
                                  opacity: 0,
                                }}
                                transition={{
                                  duration: 0.25,
                                  ease: "easeInOut",
                                }}
                                className="overflow-hidden"
                              >
                                <div className="mb-3 space-y-1 rounded-lg bg-surface p-2">
                                  {item.children?.map(
                                    (child) => {
                                      const isChildActive =
                                        pathname === child.href;

                                      return (
                                        <li key={child.label}>
                                          <Link
                                            href={child.href}
                                            onClick={
                                              handleLinkClick
                                            }
                                            className={cn(
                                              "block rounded-md px-4 py-3 text-sm font-medium leading-5 transition-colors",
                                              isChildActive
                                                ? "bg-white text-accent shadow-sm"
                                                : "text-muted hover:bg-white hover:text-primary-deep",
                                            )}
                                          >
                                            {child.label}
                                          </Link>
                                        </li>
                                      );
                                    },
                                  )}
                                </div>
                              </motion.ul>
                            ) : null}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={itemHref}
                          onClick={handleLinkClick}
                          className={cn(
                            "flex min-h-14 items-center py-3 text-[15px] font-semibold transition-colors",
                            isActive
                              ? "text-accent"
                              : "text-primary-deep hover:text-accent",
                          )}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Drawer bottom button */}
            <div className="border-t border-border p-5">
              <Link
                href="/contact"
                onClick={handleLinkClick}
                className="flex min-h-12 w-full items-center justify-center rounded-md bg-accent px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary"
              >
                Contact Harshly Group
              </Link>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}