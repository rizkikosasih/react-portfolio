import {
  Code,
  Database,
  Server,
  FileText,
  Globe,
  type LucideIcon,
} from 'lucide-react'
import type { TechMeta } from './experience.types'

const techIconMap: Record<string, LucideIcon> = {
  php: Server,
  'nodejs(expressjs)': Server,
  yii2: Server,
  nestjs: Server,
  laravel: Server,
  postgresql: Database,
  mysql: Database,
  oracledb: Database,
  jquery: Globe,
  bootstrap: Globe,
  tailwind: Globe,
  tailwindcss: Globe,
  react: Globe,
  typescript: Globe,
  jsreport: FileText,
}

export const getTechMeta = (tech: string): TechMeta => {
  const key = tech.toLowerCase().replace(/\s/g, '')
  return {
    icon: techIconMap[key] || Code,
    color: 'text-foreground',
  }
}

export const getExperienceSummary = (text: string): string => {
  const index = text.indexOf('.')
  return index === -1 ? text : text.slice(0, index + 1)
}
