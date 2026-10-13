import type { ComponentType } from 'react'
import type { SkillData, SkillType } from '@/data'

export type { SkillData, SkillType }

export interface SkillGridProps {
  skills: SkillData[]
}

export interface SkillCardProps {
  title: string
  type: SkillType
  Icon: ComponentType<{ className?: string }>
  colorClass: string
  isPriority?: boolean
}
