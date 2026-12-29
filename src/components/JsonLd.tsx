import React from "react";
import { SITE_CONFIG } from "@/config/site";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phonePrimary,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.phonePrimary,
        contactType: "admissions",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.phoneWhatsApp,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "C-185, Avantika, Rohini Sector-1",
      addressLocality: "Delhi",
      addressRegion: "DL",
      postalCode: "110085",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Place", name: "Avantika, Rohini Sector-1, Delhi" },
      { "@type": "Place", name: "Rohini, Delhi" },
    ],
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.contactPerson,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
