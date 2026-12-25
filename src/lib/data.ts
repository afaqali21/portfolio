import raw from "../../portfolio-data.json";
import type { Portfolio, ProjectCategory } from "@/types";

/** All site content. Edit portfolio-data.json in the project root, not this file. */
export const data = raw as Portfolio;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const filterTabs: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "app", label: "Web app" },
  { key: "react", label: "React / Next.js" },
  { key: "wp", label: "WordPress" },
  { key: "php", label: "PHP" },
];

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const domainOf = (url: string) => url.replace(/\/$/, "");
