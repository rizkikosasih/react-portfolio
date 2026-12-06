import { heroData } from '@/data'
import HeroContent from './HeroContent'
import HeroImage from './HeroImage'

const Hero = () => {
  return (
    <div className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden px-4 sm:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,oklch(0.88_0_0/0.35)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.88_0_0/0.35)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_60%,transparent_100%)] bg-[size:3.5rem_3.5rem] dark:bg-[linear-gradient(to_right,oklch(1_0_0/0.05)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/0.05)_1px,transparent_1px)]" />

      <div className="container mx-auto">
        <div className="flex flex-col-reverse items-center justify-between gap-12 lg:flex-row lg:items-center">
          <div className="w-full lg:w-1/2">
            <HeroContent
              name={heroData.name}
              role={heroData.role}
              bio={heroData.bio}
              resumeUrl={heroData.resumeUrl}
            />
          </div>

          <div className="flex w-full justify-center lg:w-1/2 lg:justify-center">
            {heroData.image && (
              <HeroImage src={heroData.image} alt={heroData.name} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
