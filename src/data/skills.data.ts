export type SkillType = 'Frontend' | 'Backend' | 'Database' | 'Other'

export interface SkillData {
  title: string
  type: SkillType
  icon: string
  order?: {
    desktop?: number
    mobile?: number
  }
}

export const skillsData: SkillData[] = [
  {
    title: 'Laravel',
    type: 'Backend',
    icon: 'box',
    order: { desktop: 1, mobile: 1 },
  },
  {
    title: 'NestJS',
    type: 'Backend',
    icon: 'server',
    order: { desktop: 2, mobile: 2 },
  },
  {
    title: 'PHP',
    type: 'Backend',
    icon: 'elephant',
    order: { desktop: 3, mobile: 3 },
  },
  {
    title: 'Node JS',
    type: 'Backend',
    icon: 'server',
    order: { desktop: 4, mobile: 4 },
  },
  {
    title: 'React JS',
    type: 'Frontend',
    icon: 'atom',
    order: { desktop: 5, mobile: 5 },
  },
  {
    title: 'TypeScript',
    type: 'Frontend',
    icon: 'file-code',
    order: { desktop: 6, mobile: 6 },
  },
  {
    title: 'Tailwind CSS',
    type: 'Frontend',
    icon: 'palette',
    order: { desktop: 7, mobile: 7 },
  },
  {
    title: 'PostgreSQL',
    type: 'Database',
    icon: 'database',
    order: { desktop: 8, mobile: 8 },
  },
  {
    title: 'MySQL',
    type: 'Database',
    icon: 'database',
    order: { desktop: 9, mobile: 9 },
  },
  {
    title: 'Oracle DB',
    type: 'Database',
    icon: 'database',
    order: { desktop: 10, mobile: 10 },
  },
  {
    title: 'Restful API',
    type: 'Backend',
    icon: 'webhook',
    order: { desktop: 11, mobile: 11 },
  },
  {
    title: 'Express JS',
    type: 'Backend',
    icon: 'terminal',
    order: { desktop: 12, mobile: 12 },
  },
  {
    title: 'Yii',
    type: 'Backend',
    icon: 'component',
    order: { desktop: 13, mobile: 13 },
  },
  {
    title: 'Livewire',
    type: 'Frontend',
    icon: 'zap',
    order: { desktop: 14, mobile: 14 },
  },
  {
    title: 'JavaScript',
    type: 'Frontend',
    icon: 'file-json',
    order: { desktop: 15, mobile: 15 },
  },
  {
    title: 'Vite',
    type: 'Frontend',
    icon: 'zap',
    order: { desktop: 16, mobile: 16 },
  },
  {
    title: 'Bootstrap',
    type: 'Frontend',
    icon: 'layout',
    order: { desktop: 17, mobile: 17 },
  },
  {
    title: 'Git',
    type: 'Other',
    icon: 'git-branch',
    order: { desktop: 18, mobile: 18 },
  },
  {
    title: 'GitHub',
    type: 'Other',
    icon: 'github',
    order: { desktop: 19, mobile: 19 },
  },
  {
    title: 'HTML',
    type: 'Frontend',
    icon: 'file-code',
    order: { desktop: 20, mobile: 20 },
  },
  {
    title: 'CSS',
    type: 'Frontend',
    icon: 'code-2',
    order: { desktop: 21, mobile: 21 },
  },
  {
    title: 'Redis',
    type: 'Database',
    icon: 'database',
    order: { desktop: 22, mobile: 22 },
  },
]
