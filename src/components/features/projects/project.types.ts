import type { Variants } from 'framer-motion'
import type { ProjectData } from '@/data'

export type { ProjectData }

export interface ProjectCardProps {
  project: ProjectData
  variants: Variants
}

export interface ProjectImageProps {
  image?: string
  title?: string
  github?: string
  demo?: string
}

export interface ProjectTagProps {
  tags?: string[]
}

export interface ProjectIndicatorProps {
  total: number
  activeIndex: number
}
