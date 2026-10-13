import type { ExperienceBodyProps } from './experience.types'
import { ExperienceTechStack } from './ExperienceTechStack'

export const ExperienceBody = ({ data, isActive }: ExperienceBodyProps) => {
  return (
    <div
      className={`grid transition-[grid-template-rows] duration-200 ease-out ${
        isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      }`}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={`px-5 pb-5 transition-opacity duration-200 ease-out ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-muted-foreground text-sm leading-relaxed font-normal whitespace-pre-line">
            {data.description}
          </p>

          <div className="mt-4">
            <ExperienceTechStack technologies={data.technologies} />
          </div>
        </div>
      </div>
    </div>
  )
}
