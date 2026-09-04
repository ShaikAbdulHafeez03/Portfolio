import { profile } from "@/lib/profile"

export type Build = {
  name: string
  /** Short category line, e.g. "Full Stack (SaaS)" or "Speech / AI". */
  type: string
  /** Primary link: the live build wherever there is one. */
  link?: string
  /** The strophic.in catalogue page, for builds that ship as products. */
  productPage?: string
  status?: string
  tagline?: string
  bullets: string[]
  tech: string[]
}

/**
 * One list of everything built, assembled from the two records that describe
 * it: the Strophic product catalogue and the project write-ups.
 *
 * Most of the projects *are* Strophic products, so rendering both lists showed
 * four builds twice. Merging by name keeps each build to a single card that
 * carries the product's status and tagline alongside the project's technical
 * detail — and keeps both source lists intact as the records they are.
 */
function buildList(): Build[] {
  const projectsByName = new Map(profile.projects.map((p) => [p.name, p]))
  const used = new Set<string>()

  // Products first: they are the strongest work and the catalogue is ordered.
  const fromProducts: Build[] = profile.strophic.products.map((product) => {
    const project = projectsByName.get(product.name)
    if (project) used.add(product.name)

    return {
      name: product.name,
      type: project?.type ?? product.category,
      // Prefer the live build; fall back to the catalogue page.
      link: project?.link ?? product.link,
      productPage: project ? product.link : undefined,
      status: product.status,
      tagline: product.tagline,
      // A product with no write-up still deserves a description.
      bullets: project?.bullets ?? [product.description],
      tech: project?.tech ?? [],
    }
  })

  const fromProjects: Build[] = profile.projects
    .filter((project) => !used.has(project.name))
    .map((project) => ({
      name: project.name,
      type: project.type,
      link: project.link,
      bullets: project.bullets,
      tech: project.tech,
    }))

  return [...fromProducts, ...fromProjects]
}

export const builds = buildList()
