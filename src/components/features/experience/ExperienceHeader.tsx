import type { ExperienceHeaderProps } from './experience.types'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/utils'
import { getExperienceSummary } from './experience.helpers'

export const ExperienceHeader = ({
  data,
  isActive,
  onToggle,
}: ExperienceHeaderProps) => {
  return (
    <button
      onClick={onToggle}
      className={cn(
        'flex w-full cursor-pointer items-start justify-between p-5 text-left transition-colors duration-150',
        isActive
          ? 'text-foreground'
          : 'text-foreground/90 hover:text-foreground',
      )}
      aria-expanded={isActive}
    >
      <div className="w-full space-y-1 pr-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-foreground text-base font-bold tracking-tight sm:text-lg">
            {data.role}
          </h3>
          <span className="border-border bg-muted/80 text-muted-foreground w-fit rounded-full border px-2.5 py-0.5 text-xs font-semibold">
            {data.date}
          </span>
        </div>

        <p className="text-muted-foreground text-sm font-semibold">
          {data.company}
        </p>

        {!isActive && (
          <p className="text-muted-foreground mt-2 line-clamp-2 text-xs leading-relaxed font-normal">
            {getExperienceSummary(data.description ?? '')}
          </p>
        )}
      </div>

      <div
        className={cn(
          'border-border bg-muted/60 text-muted-foreground mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200',
          isActive && 'bg-accent text-foreground rotate-180',
        )}
      >
        <ChevronDown className="h-4 w-4" />
      </div>
    </button>
  )
}
