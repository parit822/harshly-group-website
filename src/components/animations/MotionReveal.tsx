"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import {
  fadeInVariants,
  fadeUpVariants,
  scaleInVariants,
  slideFromLeftVariants,
  slideFromRightVariants,
} from "@/components/animations/variants";
import { cn } from "@/lib/utils";

type RevealVariant =
  | "fade-up"
  | "fade-in"
  | "slide-left"
  | "slide-right"
  | "scale-in";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  once?: boolean;
  amount?: number;
}

const revealVariants = {
  "fade-up": fadeUpVariants,
  "fade-in": fadeInVariants,
  "slide-left": slideFromLeftVariants,
  "slide-right": slideFromRightVariants,
  "scale-in": scaleInVariants,
};

export function MotionReveal({
  children,
  className,
  variant = "fade-up",
  delay = 0,
  once = true,
  amount = 0.2,
}: MotionRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      variants={revealVariants[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once,
        amount,
      }}
      transition={{
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}