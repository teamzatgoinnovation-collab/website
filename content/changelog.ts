export type ChangelogMeta = {
  id: string;
  date: string;
  version: string;
  tags: string[];
  /** Product slugs this entry relates to (empty = platform-wide). */
  products?: string[];
};

export const changelog: ChangelogMeta[] = [
  { id: "2026-11-editions", date: "2026-11-25", version: "0.3.0", tags: ["Platform", "Licensing"] },
  { id: "2026-11-print", date: "2026-11-16", version: "0.2.2", tags: ["Accounting", "Mobile"] },
  { id: "2026-11-pos", date: "2026-11-14", version: "0.2.1", tags: ["POS"] },
  { id: "2026-11-subscription", date: "2026-11-07", version: "0.2.0", tags: ["Platform", "Subscription"] },
  {
    id: "2026-07-foundation",
    date: "2026-07-15",
    version: "0.1.0",
    tags: ["Platform", "Marketing"],
    products: ["tracker", "vansale", "delivery", "admin-console"],
  },
  {
    id: "2026-06-stack",
    date: "2026-06-01",
    version: "0.0.2",
    tags: ["Web", "Desktop"],
    products: ["tracker", "accounting", "fleet", "admin-console", "report-studio"],
  },
  {
    id: "2026-05-roadmap",
    date: "2026-05-12",
    version: "0.0.1",
    tags: ["Roadmap"],
    products: ["tracker", "vansale", "delivery", "warehouse", "crm"],
  },
];

export function getChangelogEntriesForProduct(slug: string, limit = 3) {
  const matched = changelog.filter((entry) => !entry.products || entry.products.includes(slug));
  return matched.slice(0, limit);
}
