import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";

import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { SITE_CONFIG } from "@/constants/site";
import { Footer } from "@/components/layout/Footer";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://harshlygroup.com"),

  title: {
    default: SITE_CONFIG.name,
    template: `%s | ${SITE_CONFIG.name}`,
  },

  description: SITE_CONFIG.description,

  applicationName: SITE_CONFIG.name,

  keywords: [
    "Harshly Group",
    "engineering",
    "infrastructure",
    "technology",
    "electric mobility",
    "automation",
    "education",
    "sustainability",
  ],

  authors: [
    {
      name: SITE_CONFIG.name,
    },
  ],

  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
  },

  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
  },

  robots: {
    index: true,
    follow: true,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Harshly Group",
  url: "https://harshlygroup.com",
  logo: "https://harshlygroup.com/images/logo.webp",
  description:
    "Harshly Group is a diversified organization providing engineering, infrastructure, automation, EV, defence, education, pharmaceutical, food, water and technology solutions.",
  sameAs: [
    "https://www.linkedin.com/company/harshly-group",
    "https://www.facebook.com/harshlygroup",
    "https://x.com/harshlygroup"
  ]
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({
  children,
}: Readonly<RootLayoutProps>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >

        <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(organizationSchema),
  }}
/>

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <TopBar />
        <Header />

        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
