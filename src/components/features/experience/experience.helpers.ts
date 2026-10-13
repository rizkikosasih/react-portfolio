import { Code, Database, Server, FileText, Globe } from 'lucide-react'
import type { TechMeta } from './experience.types'

export const getTechMeta = (tech: string): TechMeta => {
  const key = tech.toLowerCase().replace(/\s/g, '')

  switch (key) {
    case 'php':
    case 'nodejs(expressjs)':
    case 'yii2':
    case 'nestjs':
    case 'laravel':
      return {
        icon: Server,
        color: 'text-foreground',
      }

    case 'postgresql':
    case 'mysql':
    case 'oracledb':
      return {
        icon: Database,
        color: 'text-foreground',
      }

    case 'jquery':
    case 'bootstrap':
    case 'tailwind':
    case 'tailwindcss':
    case 'react':
    case 'typescript':
      return {
        icon: Globe,
        color: 'text-foreground',
      }

    case 'jsreport':
      return {
        icon: FileText,
        color: 'text-foreground',
      }

    default:
      return {
        icon: Code,
        color: 'text-foreground',
      }
  }
}

export const getExperienceSummary = (text: string) => {
  const index = text.indexOf('.')

  if (index === -1) return text

  return text.slice(0, index + 1)
}
