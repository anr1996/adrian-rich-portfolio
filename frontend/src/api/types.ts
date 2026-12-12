export interface Profile {
  fullName: string
  headline: string
  bio: string
  location: string | null
}

export interface Link {
  label: string
  url: string
}

export interface Project {
  slug: string
  title: string
  summary: string
  description: string | null
  repoUrl: string | null
  demoUrl: string | null
  featured: boolean
  tags: string[]
}

export interface Education {
  institution: string
  credential: string
  status: string
  startDate: string
  endDate: string | null
  description: string | null
}

export interface Certification {
  title: string
  organization: string
  location: string | null
  startDate: string
  endDate: string | null
  bullets: string[]
}

export interface Skill {
  name: string
  category: string
}
