import { Terminal } from 'lucide-react'
import { experienceData } from '@/data'

const coreTechs: string[] = [
  'NestJS',
  'Laravel',
  'PostgreSQL',
  'TypeScript',
  'Docker',
]

export const HeroStatusCard = () => {
  const activeExperience =
    experienceData.find((item) => item.order === 1) ?? experienceData[0]

  if (!activeExperience) {
    return null
  }

  return (
    <div className="border-border bg-card/95 mx-auto mt-6 w-full max-w-sm rounded-2xl border p-4 text-left shadow-xs">
      <div className="border-border/70 flex items-center justify-between border-b pb-3">
        <div className="flex items-center gap-2">
          <Terminal className="text-primary h-4 w-4" />
          <span className="text-foreground text-xs font-bold tracking-tight">
            Posisi Aktif
          </span>
        </div>
        <span className="text-muted-foreground text-[11px] font-semibold">
          Produksi
        </span>
      </div>

      <div className="mt-3">
        <div className="text-foreground text-sm font-extrabold tracking-tight">
          {activeExperience.role}
        </div>
        <div className="text-muted-foreground mt-0.5 text-xs font-medium">
          {activeExperience.company}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {coreTechs.map((tech) => (
          <span
            key={tech}
            className="border-border/80 bg-muted/70 text-foreground rounded-md border px-2 py-0.5 text-[11px] font-semibold"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
