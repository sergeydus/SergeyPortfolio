export interface Profile {
  name: string
  title: string
  focus: string
  location: string
  summary: string
  email: string
  githubUrl: string
}

export interface ProofPoint {
  id: string
  label: string
  detail: string
  href: string
}

export interface ExperienceProject {
  id: string
  name: string
  role: string
  description: string
  achievements: readonly string[]
  image?: ProjectImage
  publicUrl?: string
}

export interface ExperienceItem {
  id: string
  title: string
  company: string
  period: string
  description: string
  achievements?: readonly string[]
  projects?: readonly ExperienceProject[]
}

export interface SkillGroup {
  id: string
  category: string
  items: readonly string[]
}

export interface ProjectImage {
  src: string
  alt: string
  position?: string
  fit?: 'cover' | 'contain'
}

interface ProjectBase {
  id: string
  title: string
  description: string
  technologies: readonly string[]
  image?: ProjectImage
}

/**
 * A mobile case study featured at the top of Selected work.
 * `draft` shows it as "Featured mobile work"; `ready` (requires `verified`)
 * promotes it to "Mobile case study" and makes it the hero's primary action.
 */
export interface CaseStudy {
  status: 'draft' | 'ready'
  /** Id of the ExperienceProject this study expands, so Experience links here instead of repeating it. */
  experienceProjectId: string
  title: string
  context: string
  meta: string
  owned: readonly string[]
  changed: readonly string[]
  verified: readonly string[]
  image: ProjectImage & { caption: string }
  publicUrl?: string
}

export interface DemoProject extends ProjectBase {
  kind: 'demo'
  liveUrl: string
  repositoryUrl: string
}

export interface PackageLink {
  id: string
  name: string
  url: string
  description: string
}

export interface PackageProject extends ProjectBase {
  kind: 'packages'
  repositoryUrl: string
  packages: readonly PackageLink[]
}

export interface RepositoryProject extends ProjectBase {
  kind: 'repository'
  repositoryUrl: string
}

export type PortfolioProject = DemoProject | PackageProject | RepositoryProject
