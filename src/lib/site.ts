/**
 * Site-wide settings. Change contact details here — they're used in the
 * footer, privacy policy, and metadata.
 */
export const site = {
  name: "West PPL",
  tagline: "Good people. Great places. Better stories.",
  description:
    "West PPL is a private, invitation-driven community rooted in Miami — real connections, curated gatherings, and people worth knowing.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  instagram: "https://instagram.com/westppl",
  instagramHandle: "@westppl",
  email: "hello@westavegroup.com",
};

/**
 * Routes that exist in the codebase but are not part of the V1 public site.
 * The proxy redirects them home; the code is kept for a later release.
 */
export const hiddenRoutes = [
  "/dashboard",
  "/members",
  "/marketplace",
  "/experiences",
  "/magazine",
  "/community",
  "/careers",
  "/press",
  "/partnerships",
  "/support",
  "/contact",
  "/admin/members",
];
