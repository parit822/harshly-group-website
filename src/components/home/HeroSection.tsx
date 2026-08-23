"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import {
  Container,
  PrimaryButton,
  SecondaryButton,
} from "@/components/common";

interface HeroSlide {
  id: number;
  image: string;
  imageAlt: string;
  eyebrow: string;
  title: string;
  highlightedText: string;
  description: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: "/images/home/hero-bridge-engineering.webp",
    imageAlt:
      "Large bridge and infrastructure project under construction at sunset",
    eyebrow: "Engineering Excellence",
    title: "Engineering Solutions. Elevating",
    highlightedText: "Tomorrow.",
    description:
      "Harshly Group is a multidisciplinary organization delivering innovative engineering, sustainable infrastructure, and future-ready solutions that create long-term value for businesses and communities.",
  },
  {
    id: 2,
    image: "/images/home/hero-smart-infrastructure.webp",
    imageAlt:
      "Modern smart infrastructure representing future-ready development",
    eyebrow: "Future-Ready Development",
    title: "Building Progress Through",
    highlightedText: "Innovation.",
    description:
      "We bring together engineering knowledge, technology, collaboration, and responsible thinking to support complex projects and long-term development.",
  },
  {
    id: 3,
    image: "/images/home/hero-industrial-development.webp",
    imageAlt:
      "Modern industrial development and advanced engineering facility",
    eyebrow: "Sustainable Operations",
    title: "Creating Sustainable Value For",
    highlightedText: "Generations.",
    description:
      "Our multidisciplinary approach focuses on dependable solutions, operational efficiency, skill development, and responsible growth across diverse sectors.",
  },
];

const AUTO_SLIDE_INTERVAL = 5000;

export function HeroSection() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const goToNextSlide = useCallback(() => {
    setActiveSlideIndex((currentIndex) => {
      return (currentIndex + 1) % HERO_SLIDES.length;
    });
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(
      goToNextSlide,
      AUTO_SLIDE_INTERVAL,
    );

    return () => {
      window.clearInterval(intervalId);
    };
  }, [goToNextSlide]);

  const activeSlide = HERO_SLIDES[activeSlideIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Harshly Group highlights"
      className="relative isolate overflow-hidden bg-primary-deep"
    >
      <div className="absolute inset-0">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={activeSlide.id}
            className="absolute inset-0"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 1.03 }
            }
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              opacity: {
                duration: shouldReduceMotion ? 0 : 0.8,
                ease: "easeInOut",
              },
              scale: {
                duration: shouldReduceMotion ? 0 : 5,
                ease: "linear",
              },
            }}
          >
            <Image
              src={activeSlide.image}
              alt={activeSlide.imageAlt}
              fill
              priority={activeSlideIndex === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,27,42,0.92)_0%,rgba(2,27,42,0.75)_45%,rgba(2,27,42,0.35)_100%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(0deg,rgba(2,27,42,0.55)_0%,transparent_52%)]"
      />

      <Container className="relative z-10 flex min-h-[540px] items-center py-14 sm:min-h-[620px] sm:py-16 md:min-h-[680px] lg:min-h-[720px] xl:min-h-[760px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`content-${activeSlide.id}`}
            className="max-w-3xl text-white"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 24 }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -16,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent sm:mb-4 sm:text-sm">
              {activeSlide.eyebrow}
            </p>

            <div
              aria-hidden="true"
              className="mb-7 h-1 w-20 rounded-full bg-accent"
            />

            <h1 className="text-balance text-[34px] font-bold leading-[1.08] sm:text-5xl lg:text-6xl xl:text-[68px]">
              {activeSlide.title}{" "}
              <span className="text-accent">
                {activeSlide.highlightedText}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[15px] leading-7 text-white/90 sm:mt-7 sm:max-w-2xl sm:text-lg sm:leading-8">
              {activeSlide.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
              <PrimaryButton
                href="/about"
                className="w-full sm:w-auto"
              >
                About Harshly Group
              </PrimaryButton>

              <SecondaryButton
                href="/businesses"
                variant="light"
                className="w-full sm:w-auto"
              >
                Our Businesses
              </SecondaryButton>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
