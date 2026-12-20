import Script from "next/script";

/**
 * Privacy-friendly analytics loader (opt-in via env vars).
 *
 * Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN (e.g. "yourdomain.com") to enable Plausible.
 * Alternatively, install `@vercel/analytics` and render `<Analytics />` from
 * `@vercel/analytics/next` once deployed on Vercel.
 *
 * TODO: [ANALYTICS] Choose Vercel Analytics or Plausible and set the env var.
 */
export default function Analytics() {
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  if (!plausibleDomain) {
    return null;
  }

  return (
    <Script
      defer
      data-domain={plausibleDomain}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  );
}
