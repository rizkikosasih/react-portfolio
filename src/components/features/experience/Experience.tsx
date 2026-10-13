import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { experienceData } from '@/data'
import { SectionHeader } from '@/components/layout'

import { ExperienceItem } from './ExperienceItem'

const Experience = () => {
  const data = experienceData

  const [activeId, setActiveId] = useState<string | null>(null)
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({})

  const hasInitialized = useRef(false)

  useEffect(() => {
    if (!data?.length) return
    if (hasInitialized.current) return

    setActiveId(data[0]._id)
    hasInitialized.current = true
  }, [data])

  const handleToggle = (id: string) => {
    setActiveId((prev) => {
      const next = prev === id ? null : id

      if (next && itemRefs.current[next]) {
        itemRefs.current[next]?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }

      return next
    })
  }

  return (
    <>
      <SectionHeader
        title="Pengalaman Kerja"
        subtitle="Rekam jejak karier profesional, tanggung jawab teknis, dan kontribusi arsitektur sistem."
      />
      <div className="relative space-y-4">
        <div className="bg-border/40 absolute top-0 left-6 hidden h-full w-px md:block" />

        {data.map((exp, index) => (
          <motion.div
            key={exp._id}
            ref={(el) => {
              itemRefs.current[exp._id] = el
            }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05, ease: 'easeOut' }}
          >
            <ExperienceItem
              data={exp}
              isActive={activeId === exp._id}
              onToggle={() => handleToggle(exp._id)}
            />
          </motion.div>
        ))}
      </div>
    </>
  )
}

export default Experience
