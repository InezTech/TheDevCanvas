'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Server, Code, Cloud } from 'lucide-react';

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" }
  }
};

interface ProjectCardProps {
  project: {
    name: string;
    description: string;
    link: string;
    tags: string[];
  };
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      className="group relative h-full"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      {/* Card border with glow */}
      <div className="absolute inset-0 rounded-2xl border border-foreground/5 group-hover:border-accent/30 transition-all duration-300" />
      
      <div className="relative p-8 rounded-2xl bg-foreground/[0.02] group-hover:bg-foreground/[0.04] transition-all duration-300 flex flex-col h-full">
        {/* Icon and Link */}
        <div className="mb-6 flex justify-between items-start">
          <div className="p-3 rounded-xl bg-accent/10 text-accent">
            {index % 3 === 0 ? <Server size={24} /> : index % 3 === 1 ? <Code size={24} /> : <Cloud size={24} />}
          </div>
          <a 
            href={project.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-2 text-foreground/30 hover:text-accent transition-colors"
          >
            <ExternalLink size={20} />
          </a>
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
          {project.name}
        </h3>
        
        {/* Description */}
        <p className="text-foreground/60 text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span 
              key={tag} 
              className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded bg-foreground/5 text-foreground/40 group-hover:bg-accent/10 group-hover:text-accent transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
