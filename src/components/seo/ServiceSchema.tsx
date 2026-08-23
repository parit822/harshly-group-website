interface ServiceSchemaProps {
  business: {
    name: string;
    seoDescription: string;
    slug: string;
    category: string;
  };
}

export default function ServiceSchema({
  business,
}: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",

    name: business.name,
    description: business.seoDescription,

    serviceType: business.category,

    provider: {
      "@type": "Organization",
      name: "Harshly Group",
      url: "https://harshlygroup.com",
    },

    areaServed: {
      "@type": "Country",
      name: "India",
    },

    url: `https://harshlygroup.com/businesses/${business.slug}`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}