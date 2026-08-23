"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";

import { Container, PrimaryButton } from "@/components/common";
import { SITE_CONFIG } from "@/constants/site";

import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openMobileMenu = useCallback(() => {
  setIsMobileMenuOpen(true);
}, []);

const closeMobileMenu = useCallback(() => {
  setIsMobileMenuOpen(false);
}, []);

  return (
    <>
      <header className="sticky top-0 z-40 h-[76px] border-b border-border bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-[0_4px_16px_rgba(2,27,42,0.07)] lg:h-[82px]">
        <Container className="flex h-full items-center justify-between gap-5">
          <Link
            href={SITE_CONFIG.routes.home}
            aria-label="Harshly Group homepage"
            className="flex shrink-0 items-center"
          >
            <Image
              src={SITE_CONFIG.logo.src}
              alt={SITE_CONFIG.logo.alt}
              width={SITE_CONFIG.logo.width}
              height={SITE_CONFIG.logo.height}
              priority
              className="h-[42px] w-auto object-contain sm:h-[48px] lg:h-[54px]"
              sizes="(max-width: 640px) 220px, (max-width: 1024px) 250px, 290px"
            />
          </Link>

          <div className="hidden min-w-0 flex-1 justify-end xl:flex">
            <DesktopNav />
          </div>

          <div className="hidden shrink-0 xl:block">
            <PrimaryButton
              href={SITE_CONFIG.routes.contact}
              ariaLabel="Contact Harshly Group"
              className="min-h-11 whitespace-nowrap px-5 py-2.5"
            >
              Contact Us
            </PrimaryButton>
          </div>

          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 xl:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
      />
    </>
  );
}