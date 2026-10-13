import { motion } from 'framer-motion'
import SkillCard from './SkillCard'
import type { SkillGridProps, SkillData } from './skill.types'
import { getIconComponent } from '@/utils'
import { SKILL_CLUSTERS, getSkillsByType } from './skill.helpers'

interface SkillClusterItemProps {
  skill: SkillData
  index: number
}

const SkillClusterItem = ({ skill, index }: SkillClusterItemProps) => {
  const Icon = getIconComponent(skill.icon ?? '')

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.2, delay: index * 0.02, ease: 'easeOut' }}
    >
      <SkillCard title={skill.title} type={skill.type} Icon={Icon} />
    </motion.div>
  )
}

const SkillGrid = ({ skills }: SkillGridProps) => {
  return (
    <div className="space-y-8">
      {SKILL_CLUSTERS.map((cluster) => {
        const clusterSkills = getSkillsByType(skills, cluster.type)
        if (clusterSkills.length === 0) return null

        return (
          <div key={cluster.id} className="space-y-3.5">
            <div className="flex items-center gap-2.5">
              <h3 className="text-foreground text-sm font-bold tracking-tight">
                {cluster.title}
              </h3>
              <span className="border-border bg-muted/80 text-muted-foreground rounded-full border px-2 py-0.5 text-[11px] font-semibold">
                {clusterSkills.length}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {clusterSkills.map((skill, index) => (
                <SkillClusterItem
                  key={skill.title}
                  skill={skill}
                  index={index}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default SkillGrid
