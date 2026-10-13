import { heroData } from '@/data'
import HeroContent from './HeroContent'
import HeroImage from './HeroImage'

const Hero = () => {
  return (
    <div className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden px-4 sm:px-8">
      <div className="bg-primary/10 absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full blur-[100px]" />
      <div className="absolute right-1/4 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="container mx-auto">
        <div className="flex flex-col-reverse items-center justify-between gap-12 lg:flex-row lg:items-center">
          <div className="w-full lg:w-1/2">
            <HeroContent
              name={heroData.name}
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
