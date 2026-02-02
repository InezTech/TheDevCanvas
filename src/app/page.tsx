'use client';

import { motion } from 'framer-motion';
import { Cloud, ExternalLink, ArrowRight, Linkedin, Mail, GraduationCap, Building2, Globe } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import { useLanguage } from '@/components/LanguageContext';
import { ProjectsSection } from '@/components/ProjectsSection';

const projects = [
  {
    name: "Modular Realty (Housale)",
    description: "Experience the future of property browsing with a sleek, modern real estate platform designed for seamless discovery. Housale redefines the search for luxury living, offering an intuitive interface that connects discerning buyers with high-end modular and contemporary homes.",
    link: "https://modular-realty.netlify.app",
    tags: ["Frontend Engineering", "UI/UX", "Netlify"]
  },
  {
    name: "Blühende Domizile (Immobilien AI)",
    description: "Where luxury living meets nature’s tranquility. Blühende Domizile specializes in premium garden real estate in Bonn, providing an AI-enhanced boutique experience for clients seeking exclusive sanctuaries where 'gardens become dreams.'",
    link: "https://immobilienai.netlify.app",
    tags: ["AI Integration", "Boutique Experience", "Bonn"]
  },
  {
    name: "ZM-EATS",
    description: "Elevate your palate with a premier fine-dining experience in the heart of Bonn. ZM-EATS blends culinary artistry with local elegance, offering a sophisticated atmosphere and a menu crafted for those who demand excellence in every bite.",
    link: "https://zm-eats.netlify.app",
    tags: ["Hospitality", "Design Excellence", "Bonn"]
  },
  {
    name: "Elite Sicherheitsschulung",
    description: "The gold standard in professional safety training. Boasting a 98% pass rate and VdS-certified excellence, Elite Sicherheit provides industry-leading fire safety and security certifications trusted by Fortune 500 giants like Daimler and BMW.",
    link: "https://elite-firetrainingsim.netlify.app",
    tags: ["Safety Training", "VdS-Certified", "Enterprise"]
  },
  {
    name: "Mercedes-Benz Restaurant",
    description: "Engineering culinary excellence where automotive precision meets gastronomic artistry. Located in the heart of Berlin, this flagship dining destination offers a Michelin-caliber journey that lives by the brand's iconic promise: 'The Best or Nothing.'",
    link: "https://transcendent-crostata-50df8b.netlify.app",
    tags: ["Michelin-Caliber", "Automotive Luxury", "Berlin"]
  }
];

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

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen selection:bg-accent selection:text-white px-6 md:px-12 lg:px-24 py-12 max-w-7xl mx-auto">
      <ThemeToggle />
      
      {/* Hero Section */}
      <section className="mt-24 mb-32">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-3xl"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-2 mb-6">
            <span className="h-px w-8 bg-accent" />
            <span className="text-accent font-mono text-sm tracking-widest uppercase">{t.status}</span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]"
          >
            {t.hero_title.split('engineered').map((part: string, i: number, arr: string[]) => (
              <span key={i}>
                {part}
                {i < arr.length - 1 && <span className="text-accent">engineered</span>}
              </span>
            ))}
          </motion.h1>
          
          <motion.div variants={itemVariants} className="space-y-6 text-lg text-foreground/70 leading-relaxed">
            <p>{t.hero_p1}</p>
            <p>{t.hero_p2}</p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-6 mt-10">
            <a href="mailto:info@ineztech.eu" className="group flex items-center gap-2 text-foreground hover:text-accent transition-colors">
              <Mail size={18} />
              <span className="font-medium">{t.get_in_touch}</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="https://www.linkedin.com/in/om-rawte-73225033a/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
              <Linkedin size={20} />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Agency Focus Section */}
      <section className="mb-32">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 md:p-12 rounded-3xl border border-foreground/5 bg-foreground/[0.01] backdrop-blur-sm"
        >
          <motion.div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="flex-shrink-0 p-4 rounded-2xl bg-accent/5 text-accent">
              <Building2 size={40} />
            </div>
            <div className="max-w-2xl">
              <motion.h2 className="text-2xl font-bold mb-4">
                {t.agency_title}
              </motion.h2>
              <motion.p className="text-foreground/70 leading-relaxed mb-6">
                {t.agency_desc}
              </motion.p>
              <motion.a 
                href="https://www.ineztech.eu" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-accent font-medium hover:underline underline-offset-4"
              >
                Visit Inez Tech <ExternalLink size={16} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section className="mb-32">
        <ProjectsSection />
      </section>

      {/* Professional Signal */}
      <section className="mb-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-12 rounded-3xl border border-accent/20 bg-accent/[0.02] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 text-accent/10 pointer-events-none">
            <Cloud size={200} strokeWidth={0.5} />
          </div>
          
          <div className="relative z-10 max-w-2xl">
            <motion.h3 className="text-2xl font-bold mb-6">
              {t.recruiter_title}
            </motion.h3>
            
            <motion.div className="space-y-4 text-foreground/70">
              <p>{t.recruiter_p1}</p>
              <p>{t.recruiter_p2}</p>
            </motion.div>

            <motion.div className="mt-10 flex flex-wrap gap-8 items-center text-sm font-mono opacity-50">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>{t.aws_status}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={14} />
                <span>{t.location}</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <footer className="pt-12 border-t border-foreground/5">
      </footer>
    </main>
  );
}
