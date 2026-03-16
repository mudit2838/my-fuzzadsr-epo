import { MetadataRoute } from "next";

const BASE_URL = "https://fuzzads.com";

function url(
  path: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"],
  lastModified?: Date
): MetadataRoute.Sitemap[0] {
  return {
    url: `${BASE_URL}${path}`,
    lastModified: lastModified ?? new Date(),
    changeFrequency,
    priority,
  };
}

// ─── DATE REGISTRY ──────────────────────────────────────────────────────────
// Update a page's date here ONLY when its content actually changes.
// Format: new Date("YYYY-MM-DD")

const DATES = {
  // Dynamic pages — always fresh
  home:      new Date(),               // changes daily (hero, offers, etc.)
  blog:      new Date(),               // new posts added regularly
  portfolio: new Date(),               // new work added regularly

  // Core pages — update when you redesign or rewrite content
  services:           new Date("2025-03-01"),
  contact:            new Date("2025-03-02"),
  about:              new Date("2025-03-03"),
  pricing:            new Date("2025-03-09"),
  industries:         new Date("2025-03-10"),

  // Service sub-pages — update when service offering changes
  webDevelopment:     new Date("2025-03-04"),
  appDevelopment:     new Date("2025-03-05"),
  digitalMarketing:   new Date("2025-03-06"),
  graphicBranding:    new Date("2025-03-07"),

  // Supporting pages
  faqs:               new Date("2025-03-08"),

  // Legal — rarely changes, update only when policies are revised
  legal:              new Date("2025-01-011"),
  privacyPolicy:      new Date("2025-01-12"),
  refundPolicy:       new Date("2025-01-13"),
  termsConditions:    new Date("2025-01-14"),
};

// ────────────────────────────────────────────────────────────────────────────

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    // ─── TIER 1: Highest Priority ────────────────────────────────────────
    url("/",         1.0,  "daily",   DATES.home),
    url("/services", 0.95, "weekly",  DATES.services),
    url("/contact",  0.9,  "monthly", DATES.contact),

    // ─── TIER 2: Core Pages ──────────────────────────────────────────────
    url("/about",      0.85, "monthly", DATES.about),
    url("/portfolio",  0.85, "weekly",  DATES.portfolio),
    url("/pricing",    0.85, "monthly", DATES.pricing),
    url("/industries", 0.8,  "monthly", DATES.industries),
    url("/blog",       0.8,  "daily",   DATES.blog),

    // ─── TIER 3: Service Sub-Pages ───────────────────────────────────────
    url("/services/web-development",   0.8, "monthly", DATES.webDevelopment),
    url("/services/app-development",   0.8, "monthly", DATES.appDevelopment),
    url("/services/digital-marketing", 0.8, "monthly", DATES.digitalMarketing),
    url("/services/graphic-branding",  0.8, "monthly", DATES.graphicBranding),

    // ─── TIER 4: Supporting Pages ─────────────────────────────────────
    url("/faqs", 0.6, "monthly", DATES.faqs),

    // ─── TIER 5: Legal ───────────────────────────────────────────────────
    url("/legal",                  0.3, "yearly", DATES.legal),
    url("/legal/privacy-policy",   0.3, "yearly", DATES.privacyPolicy),
    url("/legal/refund-policy",    0.3, "yearly", DATES.refundPolicy),
    url("/legal/terms-conditions", 0.3, "yearly", DATES.termsConditions),
  ];
}