import { SITE_URL } from "@/lib/site";
import { teamMembers } from "@/lib/teamConfig";
import { advisors } from "@/lib/advisorConfig";

const STATIC_PATHS = [
  "/",
  "/our-offering",
  "/about/our-team",
  "/about/our-advisors",
  "/invest",
  "/invest/empanelled-distributors",
  "/invest/payment",
  "/careers",
  "/contact",
  "/grievance",
  "/grievance/complaints-data",
  "/regulatory",
  "/privacy-policy",
  "/terms-of-service",
];

export default function sitemap() {
  const people = [...teamMembers, ...advisors].map((p) => `/about/${p.slug}`);
  return [...STATIC_PATHS, ...people].map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
  }));
}
