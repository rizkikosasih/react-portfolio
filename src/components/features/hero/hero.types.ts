import type { HeroData } from '@/data'

export interface HeroImageProps {
  src: string
  alt: string
}

export interface HeroContentProps {
  name: string
  role: string
  bio: string
  resumeUrl?: string | null
}

export type { HeroData }
