import { Metadata } from "next";
import { BASE_URL, OG_IMAGE, PUBLIC_TITLE } from "@/lib/constants";

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  keywords?: string[];
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
}

export function generateMetadata({
  title,
  description,
  image = OG_IMAGE,
  url,
  keywords = [],
  type = "website",
  publishedTime,
  modifiedTime,
  author = "Saikiran Nannapaneni",
}: SEOProps): Metadata {
  const normalizedPath = url ? (url.startsWith("/") ? url : `/${url}`) : "";
  const fullUrl = `${BASE_URL}${normalizedPath}`;
  const fullImage = image.startsWith("http")
    ? image
    : `${BASE_URL}${image.startsWith("/") ? image : `/${image}`}`;

  return {
    title,
    description,
    keywords,
    authors: [{ name: author, url: BASE_URL }],
    creator: author,
    publisher: author,
    openGraph: {
      type,
      locale: "en_US",
      url: fullUrl,
      title,
      description,
      siteName: "Saikiran Nannapaneni",
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@Saikiran8844",
      images: [fullImage],
    },
    alternates: {
      canonical: fullUrl,
    },
  };
}

export function generateArticleMetadata(props: SEOProps): Metadata {
  return generateMetadata({ ...props, type: "article" });
}

export const commonKeywords = [
  "Saikiran Nannapaneni",
  PUBLIC_TITLE,
  "Java",
  "Spring Boot",
  "Microservices",
  "Shopify",
  "AI tooling",
  "Model Context Protocol",
  "Next.js",
  "React",
  "TypeScript",
];

export function mergeKeywords(pageKeywords: string[]): string[] {
  return [...new Set([...commonKeywords, ...pageKeywords])];
}
