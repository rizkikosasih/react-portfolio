import { useSanity } from '@/hooks/useSanity'
import { heroQuery } from '@/lib/sanity'

import type { HeroData } from './hero.types'
import HeroContent from './HeroContent'
import HeroSkeleton from './HeroSkeleton'

const Hero = () => {
  const { data, loading } = useSanity<HeroData>(heroQuery)

  if (loading) return <HeroSkeleton />

  if (!data) return null

  return (
    <div className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden px-4 sm:px-8">
      <div className="bg-primary/10 absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full blur-[100px]" />
      <div className="absolute right-1/4 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="container mx-auto">
        <div className="flex flex-col-reverse items-center justify-between gap-12 lg:flex-row lg:items-center">
          <div className="w-full lg:w-1/2">
            <HeroContent
              name={data.name || 'Developer'}
              bio={
                data.bio ||
                'Membangun sistem web modern dan arsitektur backend skalabel.'
              }
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
