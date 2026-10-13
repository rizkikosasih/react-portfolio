import type { ProjectImageProps } from './project.types'
import ProjectImagePlaceholder from './ProjectImagePlaceholder'

const ProjectImage = ({ image, title }: ProjectImageProps) => {
  if (!image) return <ProjectImagePlaceholder />

  return (
    <div className="border-border/80 bg-muted/40 relative aspect-[16/10] w-full overflow-hidden border-b">
      <img
        src={image}
        alt={title || 'Thumbnail Proyek'}
        className="h-full w-full object-cover object-top transition-transform duration-200 ease-out will-change-transform group-hover:scale-103"
      />
    </div>
  )
}

export default ProjectImage
