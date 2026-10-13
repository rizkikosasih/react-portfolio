import type { LucideIcon } from 'lucide-react'
import type { ExperienceData } from '@/data'

export type { ExperienceData }

export interface ExperienceItemProps {
  data: ExperienceData
  isActive: boolean
  onToggle: () => void
}

export interface ExperienceHeaderProps {
  data: ExperienceData
  isActive: boolean
  onToggle: () => void
}

export interface ExperienceBodyProps {
  data: ExperienceData
  isActive: boolean
}

export interface ExperienceTechStackProps {
  technologies?: string[]
}

export interface TechMeta {
  icon: LucideIcon
  color: string
}
