import { motion } from 'framer-motion'
import type { ProjectCardProps } from './project.types'
import ProjectImage from './ProjectImage'
import ProjectTags from './ProjectTags'
import ProjectActions from './ProjectActions'

const ProjectCard = ({ project, variants }: ProjectCardProps) => {
  const { title, description, image, tags, github, demo, primaryStack } =
    project

  return (
    <motion.article
      variants={variants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group bg-card border-border hover:border-foreground/30 flex h-full min-h-[30rem] flex-col overflow-hidden rounded-2xl border shadow-xs transition-all duration-200 hover:shadow-md"
    >
      <ProjectImage image={image} title={title} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="border-border bg-muted/80 text-foreground rounded-full border px-2.5 py-0.5 text-xs font-semibold">
            {primaryStack ?? ''}
          </span>
        </div>

        <h3 className="text-foreground mt-3 text-lg font-bold tracking-tight">
          {title}
        </h3>

        <p className="text-muted-foreground mt-2 text-sm leading-relaxed font-normal">
          {description}
        </p>

        <div className="mt-4">
          <ProjectTags tags={tags} />
        </div>

        <div className="border-border/60 mt-auto border-t pt-5">
          <ProjectActions github={github} demo={demo} />
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
