import type { SkillData, SkillType } from './skill.types'

export interface SkillClusterConfig {
  id: string
  title: string
  type: SkillType
}

export const SKILL_CLUSTERS: SkillClusterConfig[] = [
  { id: 'backend', title: 'Backend & Arsitektur Sistem', type: 'Backend' },
  { id: 'frontend', title: 'Frontend & Antarmuka', type: 'Frontend' },
  { id: 'database', title: 'Basis Data & Infrastruktur', type: 'Database' },
  { id: 'tools', title: 'Alat Bantu Rekayasa', type: 'Other' },
]

export const getSkillsByType = (
  skills: SkillData[],
  type: SkillType,
): SkillData[] => {
  return skills.filter((skill) => skill.type === type)
}
