'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/components/LanguageContext';
import ProjectCard from '@/components/ProjectCard';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

export function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      <motion.h2 variants={itemVariants} className="text-2xl font-bold mb-12 flex items-center gap-4">
        {t.projects_title} <span className="text-foreground/30 font-mono text-sm font-normal">(Live Demos)</span>
      </motion.h2>
      
      <motion.p variants={itemVariants} className="text-foreground/60 max-w-2xl mb-12">
        {t.projects_subtitle}
      </motion.p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {t.projects.map((project, idx) => (
          <ProjectCard key={idx} project={project} index={idx} />
        ))}
      </div>
    </motion.div>
  );
}
