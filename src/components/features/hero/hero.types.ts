import type { HeroData } from '@/data'

export interface HeroImageProps {
  src: string
  alt: string
}

export interface HeroContentProps {
  name: string
  bio: string
  resumeUrl?: string | null
}

export type { HeroData }

export interface HeroBlobProps {
  className: string
}
