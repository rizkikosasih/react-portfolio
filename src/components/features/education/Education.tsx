import { motion, type Variants } from 'framer-motion'
import { SectionHeader } from '@/components/layout'
import { educationData } from '@/data'
import EducationCard from './EducationCard'

const Education = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  }

  const itemVariants: Variants = {
    hidden: { y: 16, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.25, ease: 'easeOut' },
    },
  }

  return (
    <>
      <SectionHeader
        title="Riwayat Pendidikan"
        subtitle="Kualifikasi akademik formal dan latar belakang keilmuan informatika."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {educationData.map((edu, index) => (
          <EducationCard
            key={edu._id ?? index}
            edu={edu}
            variants={itemVariants}
          />
        ))}
      </motion.div>
    </>
  )
}

export default Education
