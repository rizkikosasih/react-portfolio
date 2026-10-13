import { motion } from 'framer-motion'
import type { HeroImageProps } from './hero.types'
import { HeroStatusCard } from './HeroStatusCard'

const HeroImage = ({ src, alt }: HeroImageProps) => {
  return (
    <div className="relative flex w-full flex-col items-center justify-center p-2 sm:p-4 lg:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex w-full flex-col items-center"
      >
        <div className="relative">
          <div className="border-border bg-card relative h-44 w-44 rounded-full border-2 p-1.5 shadow-md sm:h-52 sm:w-52 md:h-56 md:w-56 lg:h-60 lg:w-60">
            <div className="bg-muted relative h-full w-full overflow-hidden rounded-full">
              {src && (
                <img
                  src={src}
                  alt={alt || 'Profile Image'}
                  className="h-full w-full object-cover transition-transform duration-200 ease-out will-change-transform hover:scale-105"
                />
              )}
            </div>
          </div>

          <div className="border-border bg-background absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border px-3 py-1 whitespace-nowrap shadow-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            <span className="text-foreground text-[11px] font-semibold">
              Tersedia untuk Proyek
            </span>
          </div>
        </div>

        <HeroStatusCard />
      </motion.div>
    </div>
  )
}

export default HeroImage
