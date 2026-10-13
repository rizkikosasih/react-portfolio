import { Button } from '@/components/ui'

import ExternalLinkIcon from '@/assets/icons/external-link.svg?react'
import GithubIcon from '@/assets/icons/github.svg?react'

interface ProjectActionsProps {
  github?: string
  demo?: string
  isCompact?: boolean
}

const ProjectActions = ({
  github,
  demo,
  isCompact = false,
}: ProjectActionsProps) => (
  <div className={`flex items-center ${isCompact ? 'gap-1.5' : 'gap-3'}`}>
    {github && (
      <Button
        asChild
        variant="outline"
        size={isCompact ? 'icon' : 'sm'}
        className={`border-border bg-card text-foreground hover:bg-muted rounded-full shadow-xs transition-colors duration-150 ${isCompact ? 'h-8 w-8' : 'px-4'}`}
      >
        <a href={github} target="_blank" rel="noreferrer" title="Github">
          <GithubIcon className="text-foreground h-4 w-4" />
          {!isCompact && (
            <span className="ml-1.5 text-xs font-semibold">Kode Sumber</span>
          )}
        </a>
      </Button>
    )}

    {demo && (
      <Button
        asChild
        size={isCompact ? 'icon' : 'sm'}
        className={`rounded-full shadow-xs transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 ${isCompact ? 'h-8 w-8' : 'px-5'}`}
      >
        <a href={demo} target="_blank" rel="noreferrer" title="Live Demo">
          <ExternalLinkIcon className="h-4 w-4" />
          {!isCompact && (
            <span className="ml-1.5 text-xs font-semibold">Demo Langsung</span>
          )}
        </a>
      </Button>
    )}
  </div>
)

export default ProjectActions
