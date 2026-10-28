import {
  Atom,
  Box,
  Code2,
  Component,
  Database,
  FileCode,
  FileJson,
  GitBranch,
  FolderGit2,
  Layout,
  Palette,
  Server,
  Terminal,
  Webhook,
  Zap,
  Code,
  type LucideIcon,
} from 'lucide-react'
import type { SkillType } from './skill.types'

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

export const skillIconMap: Record<string, LucideIcon> = {
  atom: Atom,
  box: Box,
  'code-2': Code2,
  component: Component,
  database: Database,
  elephant: Server,
  'file-code': FileCode,
  'file-json': FileJson,
  'git-branch': GitBranch,
  github: FolderGit2,
  layout: Layout,
  palette: Palette,
  server: Server,
  terminal: Terminal,
  webhook: Webhook,
  zap: Zap,
}

export const getSkillIcon = (iconName: string): LucideIcon => {
  return skillIconMap[iconName] || Code
}
