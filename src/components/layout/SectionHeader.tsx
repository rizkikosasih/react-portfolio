interface SectionHeaderProps {
  title: string
  subtitle: string
  className?: string
}

const SectionHeader = ({ title, subtitle, className }: SectionHeaderProps) => {
  return (
    <div className={`mb-10 flex flex-col gap-2 ${className ?? ''}`}>
      <h2 className="text-foreground text-3xl font-extrabold tracking-tighter sm:text-4xl">
        {title}
      </h2>
      <p className="text-muted-foreground text-sm leading-relaxed font-normal sm:text-base">
        {subtitle}
      </p>
    </div>
  )
}

export default SectionHeader
