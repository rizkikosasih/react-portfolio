import type { ProjectIndicatorProps } from './project.types'

const ProjectIndicators = ({ total, activeIndex }: ProjectIndicatorProps) => {
  const scale = total > 0 ? (activeIndex + 1) / total : 0

  return (
    <div className="mt-8 flex flex-col items-center gap-2.5">
      <div className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
        {String(activeIndex + 1).padStart(2, '0')}
        <span className="mx-2 opacity-30">/</span>
        {String(total).padStart(2, '0')}
      </div>

      <div className="border-border/60 bg-muted relative h-1 w-44 overflow-hidden rounded-full border">
        <div
          className="bg-primary h-full w-full transition-transform duration-200 ease-out will-change-transform"
          style={{
            transform: `scaleX(${scale})`,
            transformOrigin: 'left',
          }}
        />
      </div>
    </div>
  )
}

export default ProjectIndicators
