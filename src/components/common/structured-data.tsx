import { BASE_URL, OG_IMAGE, PUBLIC_TITLE } from "@/lib/constants";
import { PERSONAL_DATA } from "@/data/resume-data";

export default function StructuredData() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL_DATA.name,
    jobTitle: PUBLIC_TITLE,
    url: BASE_URL,
    image: OG_IMAGE,
    sameAs: [PERSONAL_DATA.socials.github, PERSONAL_DATA.socials.linkedin],
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Shopify",
      "Liquid",
      "Next.js",
      "React",
      "TypeScript",
      "Model Context Protocol (MCP)",
      "AI Tooling",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${PERSONAL_DATA.name} — Portfolio`,
    url: BASE_URL,
    description: `${PERSONAL_DATA.name} — ${PUBLIC_TITLE}`,
    author: {
      "@type": "Person",
      name: PERSONAL_DATA.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
    </>
  );
}
