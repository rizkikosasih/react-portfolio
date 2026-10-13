import type { SkillCardProps } from './skill.types'

const SkillCard = ({ title, type, Icon }: SkillCardProps) => {
  return (
    <div className="group bg-card border-border hover:border-foreground/30 flex h-full flex-col items-center justify-center rounded-2xl border p-4 text-center shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm">
      <div className="bg-muted/70 group-hover:bg-accent mb-3 flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-150">
        <Icon className="text-foreground group-hover:text-primary h-6 w-6 transition-colors duration-150" />
      </div>

      <h3 className="text-foreground text-sm font-bold tracking-tight">
        {title}
      </h3>

      <span className="text-muted-foreground mt-1 text-[11px] font-semibold tracking-wider uppercase">
        {type}
      </span>
    </div>
  )
}

export default SkillCard
