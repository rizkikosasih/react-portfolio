import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { Button } from '@/components/ui'
import type { HeroContentProps } from './hero.types'
import { HeroMetrics } from './HeroMetrics'

const HeroContent = ({ name, bio, resumeUrl }: HeroContentProps) => {
  return (
    <div className="flex-1 text-center lg:text-left">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <div className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 lg:justify-start">
          <span className="border-border bg-muted/80 text-foreground rounded-full border px-3 py-1 text-xs font-semibold">
            Backend & Full-Stack Engineer
          </span>
          <span className="border-border/80 bg-accent text-foreground rounded-full border px-3 py-1 text-xs font-semibold">
            4+ Tahun Pengalaman Enterprise
          </span>
        </div>

        <h1 className="text-foreground mb-6 text-4xl font-extrabold tracking-tighter sm:text-6xl lg:text-7xl">
          {name}
        </h1>

        <p className="text-muted-foreground mx-auto max-w-xl text-sm leading-relaxed font-normal sm:text-base lg:mx-0">
          {bio}
        </p>

        <div className="relative z-20 mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
          <Button
            asChild
            size="lg"
            className="group rounded-full px-8 shadow-sm transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
          >
            <a href="#projects" className="inline-flex items-center">
              Lihat Proyek
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </a>
          </Button>

          {resumeUrl && (
            <Button
              asChild
              variant="outline"
              size="lg"
              className="group border-border bg-card text-foreground hover:bg-muted/70 rounded-full border px-8 shadow-xs transition-all duration-150 hover:-translate-y-0.5 active:scale-95"
            >
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center"
              >
                <Download className="mr-2 h-4 w-4" />
                Unduh CV
              </a>
            </Button>
          )}
        </div>

        <HeroMetrics />
      </motion.div>
    </div>
  )
}

export default HeroContent
