import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BUSINESSES, getBusinessBySlug } from "@/data/businesses";

import BusinessFaqSection from "@/components/business/common/BusinessFaqSection";
import BusinessCtaSection from "@/components/business/common/BusinessCtaSection";
import RelatedBusinessesSection from "@/components/business/RelatedBusinessesSection";

import BusinessHeroSection from "@/components/business/common/BusinessHeroSection";
import BusinessAboutSection from "@/components/business/common/BusinessAboutSection";
import BusinessServicesSection from "@/components/business/common/BusinessServicesSection";
import BusinessCapabilitiesSection from "@/components/business/common/BusinessCapabilitiesSection";
import BusinessWhyChooseSection from "@/components/business/common/BusinessWhyChooseSection";
import BusinessProcessSection from "@/components/business/common/BusinessProcessSection";
import BusinessIndustriesSection from "@/components/business/common/BusinessIndustriesSection";
import BusinessHighlightsSection from "@/components/business/common/BusinessHighlightsSection";
import ServiceSchema from "@/components/seo/ServiceSchema";

interface BusinessDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = true;

export const generateStaticParams = () => {
  return BUSINESSES.map((business) => ({
    slug: business.slug,
  }));
};

export const generateMetadata = async ({
  params,
}: BusinessDetailPageProps): Promise<Metadata> => {
  const { slug } = await params;

  const business = getBusinessBySlug(slug);

  if (!business) {
    return {
      title: "Business Not Found | Harshly Group",
    };
  }

  const url = `https://harshlygroup.com/businesses/${business.slug}`;

  return {
    title: business.seoTitle,
    description: business.seoDescription,

    keywords: business.seoKeywords,

    alternates: {
      canonical: url,
    },

    openGraph: {
      title: business.seoTitle,
      description: business.seoDescription,
      url,
      siteName: "Harshly Group",
      locale: "en_US",
      type: "website",

      images: [
        {
          url: business.heroImage,
          width: 1200,
          height: 630,
          alt: business.imageAlt,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: business.seoTitle,
      description: business.seoDescription,

      images: [business.heroImage],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
};

const BusinessDetailPage = async ({
  params,
}: BusinessDetailPageProps) => {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);

  if (!business) {
    notFound();
  }

  return (
    <main>
      <ServiceSchema business={business} />
      <BusinessHeroSection business={business} />
      <BusinessAboutSection business={business} />
      <BusinessServicesSection business={business} />
      <BusinessCapabilitiesSection business={business} />
      <BusinessWhyChooseSection business={business} />
      <BusinessHighlightsSection
        business={business}
      />
      <BusinessProcessSection business={business} />
      <BusinessIndustriesSection business={business} />
      
      
      
      <BusinessFaqSection business={business} />
      <BusinessCtaSection business={business} />

      <RelatedBusinessesSection business={business} />
    </main>
  );
};

export default BusinessDetailPage;  