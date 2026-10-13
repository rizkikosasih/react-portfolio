import type { ExperienceItemProps } from './experience.types'
import { ExperienceHeader } from './ExperienceHeader'
import { ExperienceBody } from './ExperienceBody'
import { cn } from '@/utils'

export const ExperienceItem = ({
  data,
  isActive,
  onToggle,
}: ExperienceItemProps) => {
  return (
    <div
      className={cn(
        'relative rounded-2xl border transition-all duration-200',
        isActive
          ? 'border-primary/50 bg-muted/40 shadow-xs'
          : 'border-border bg-card hover:border-border/80 hover:bg-muted/20',
      )}
    >
      <ExperienceHeader data={data} isActive={isActive} onToggle={onToggle} />

      <ExperienceBody data={data} isActive={isActive} />
    </div>
  )
}
