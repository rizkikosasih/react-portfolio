import { ImageOff } from 'lucide-react'
import type { ProjectImageProps } from './project.types'

const ProjectImage = ({ image, title }: ProjectImageProps) => {
  if (!image) {
    return (
      <div className="bg-secondary/40 border-border/80 flex aspect-[16/10] w-full items-center justify-center border-b">
        <ImageOff className="text-muted-foreground/30 h-8 w-8" />
      </div>
    )
  }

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
