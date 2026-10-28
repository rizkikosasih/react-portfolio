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
        href={github}
        target="_blank"
        rel="noreferrer"
        title="Github"
        variant="outline"
        size={isCompact ? 'icon' : 'sm'}
        className={`border-border bg-card text-foreground hover:bg-muted inline-flex items-center rounded-full shadow-xs transition-colors duration-150 ${isCompact ? 'h-8 w-8 justify-center' : 'px-4'}`}
      >
        <GithubIcon className="text-foreground h-4 w-4" />
        {!isCompact && (
          <span className="ml-1.5 text-xs font-semibold">Kode Sumber</span>
        )}
      </Button>
    )}

    {demo && (
      <Button
        href={demo}
        target="_blank"
        rel="noreferrer"
        title="Live Demo"
        size={isCompact ? 'icon' : 'sm'}
        className={`inline-flex items-center rounded-full shadow-xs transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 ${isCompact ? 'h-8 w-8 justify-center' : 'px-5'}`}
      >
        <ExternalLinkIcon className="h-4 w-4" />
        {!isCompact && (
          <span className="ml-1.5 text-xs font-semibold">Demo Langsung</span>
        )}
      </Button>
    )}
  </div>
)

export default ProjectActions
