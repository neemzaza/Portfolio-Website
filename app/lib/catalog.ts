import type { IProject } from "../types/portfolio";

export const CATALOG_ORDER = [
  "Mobile App Project",
  "Game Project",
  "Front End Project",
] as const;

export interface ProjectCatalogGroup {
  catalog: string;
  slug: string;
  projects: IProject[];
}

/**
 * Converts a project catalog name into a URL-safe anchor slug.
 */
export function toCatalogSlug(catalog: string): string {
  return catalog
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Groups projects by catalog in the primary display order, appending any extra catalogs afterward.
 */
export function groupProjectsByCatalog(
  projects: IProject[],
): ProjectCatalogGroup[] {
  const buckets = new Map<string, IProject[]>();

  for (const project of projects) {
    const existing = buckets.get(project.catalog);
    if (existing) {
      existing.push(project);
    } else {
      buckets.set(project.catalog, [project]);
    }
  }

  const ordered: ProjectCatalogGroup[] = [];

  for (const catalog of CATALOG_ORDER) {
    const matched = buckets.get(catalog);
    if (matched && matched.length > 0) {
      ordered.push({
        catalog,
        slug: toCatalogSlug(catalog),
        projects: matched,
      });
      buckets.delete(catalog);
    }
  }

  for (const [catalog, remaining] of buckets) {
    ordered.push({
      catalog,
      slug: toCatalogSlug(catalog),
      projects: remaining,
    });
  }

  return ordered;
}
