import type { EducationData } from '@/data'
import type { Variants } from 'framer-motion'

export type { EducationData }

export interface EducationCardProps {
  edu: EducationData
  variants: Variants
}
