import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import type { EducationCardProps } from './education.types'

const EducationCard = ({ edu, variants }: EducationCardProps) => {
  return (
    <motion.article
      variants={variants}
      className="group bg-card border-border hover:border-foreground/30 flex flex-col justify-between rounded-2xl border p-6 shadow-xs transition-all duration-200 hover:shadow-sm"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="border-border bg-muted/70 flex h-10 w-10 items-center justify-center rounded-xl border">
            <GraduationCap className="text-foreground h-5 w-5" />
          </div>

          <span className="border-border bg-muted/80 text-muted-foreground rounded-full border px-2.5 py-0.5 text-xs font-semibold">
            {edu?.period ?? 'Berjalan'}
          </span>
        </div>

        <div>
          <h3 className="text-foreground text-lg font-bold tracking-tight">
            {edu?.school ?? 'Institusi'}
          </h3>
          {edu?.major && (
            <p className="text-muted-foreground mt-0.5 text-sm font-semibold">
              {edu.major}
            </p>
          )}
        </div>

        {edu?.description && (
          <p className="text-muted-foreground text-sm leading-relaxed font-normal whitespace-pre-line">
            {edu.description}
          </p>
        )}
      </div>
    </motion.article>
  )
}

export default EducationCard
