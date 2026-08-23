import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SecondaryButtonProps {
  children: ReactNode;
  href?: string;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  variant?: "light" | "dark";
}

export function SecondaryButton({
  children,
  href,
  className,
  ariaLabel,
  type = "button",
  disabled = false,
  onClick,
  variant = "light",
}: SecondaryButtonProps) {
  const variantClasses =
    variant === "light"
      ? [
          "border-white/80 text-white",
          "hover:border-white hover:bg-white hover:text-primary-deep",
          "focus-visible:ring-white",
        ]
      : [
          "border-primary text-primary",
          "hover:bg-primary hover:text-white",
          "focus-visible:ring-primary",
        ];

  const commonClasses = cn(
    "group inline-flex min-h-11 items-center justify-center gap-2 rounded-md",
    "border-2 bg-transparent px-5 py-3 text-sm font-bold",
    "transition-all duration-300 ease-out",
    "hover:-translate-y-0.5 hover:shadow-lg",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    "disabled:pointer-events-none disabled:cursor-not-allowed",
    "disabled:opacity-50",
    variantClasses,
    className,
  );

  const content = (
    <>
      <span>{children}</span>

      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        strokeWidth={2}
      />
    </>
  );

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={commonClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      className={commonClasses}
      disabled={disabled}
      onClick={onClick}
    >
      {content}
    </button>
  );
}