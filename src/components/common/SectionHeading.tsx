import type { ElementType } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlightedText?: string;
  description?: string;
  align?: "left" | "center";
  headingAs?: ElementType;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlightedText,
  description,
  align = "left",
  headingAs: Heading = "h2",
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCentered && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </p>
      ) : null}

      <Heading
        className={cn(
          "text-balance text-3xl font-bold leading-tight text-primary-deep",
          "sm:text-4xl lg:text-5xl",
          titleClassName,
        )}
      >
        {title}

        {highlightedText ? (
          <>
            {" "}
            <span className="text-accent">{highlightedText}</span>
          </>
        ) : null}
      </Heading>

      <div
        aria-hidden="true"
        className={cn(
          "mt-5 h-1 w-16 rounded-full bg-accent",
          isCentered && "mx-auto",
        )}
      />

      {description ? (
        <p
          className={cn(
            "text-pretty mt-6 text-base leading-7 text-muted",
            "sm:text-lg sm:leading-8",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}