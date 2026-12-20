// Production site URL — set SITE_URL (or NEXT_PUBLIC_SITE_URL) in Vercel env
// vars to override once [CUSTOM_DOMAIN] is connected. Never fall back to
// VERCEL_URL so preview deployments do not leak into canonical/OG metadata.
const RAW_SITE_URL =
  process.env.SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://nannapaneni-saikiran.vercel.app";

export const BASE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const OG_IMAGE = `${BASE_URL}/opengraph-image`;

// Single consistent public title used across hero, metadata, OG image, and JSON-LD.
export const PUBLIC_TITLE =
  "Software Engineer: Java/Spring Boot, Shopify & AI tooling";

// TODO: Replace with your real booking link (e.g. Cal.com / Calendly URL).
export const CALENDAR_LINK =
  process.env.NEXT_PUBLIC_CALENDAR_URL || ""; // TODO: [CALENDAR_LINK]

// TODO: Replace with your real resume URL (or host under /public).
export const RESUME_URL =
  "https://storage.googleapis.com/portfolio-public-files/Saikiran_Nannapaneni_Resume.pdf";
