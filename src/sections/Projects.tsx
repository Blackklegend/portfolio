import { ScrollReveal } from '@/components/ScrollReveal';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Layers } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { easings } from '@/lib/animations';

const projects = [
  {
    id: 1,
    key: 'recipe',
    tech: ['Kotlin', 'Spring Boot', 'React', 'PostgreSQL'],
    image: '/images/project-recipe.jpg',
  },
  {
    id: 2,
    key: 'booking',
    tech: ['Event Streams', 'Microservices', 'Node.js', 'Kafka'],
    image: '/images/project-booking.jpg',
  },
  {
    id: 3,
    key: 'chat',
    tech: ['Go', 'gRPC', 'WebSockets', 'Streams'],
    image: '/images/project-chat.jpg',
  },
  {
    id: 4,
    key: 'monitor',
    tech: ['Observability', 'Metrics', 'Dashboard', 'Monitoring'],
    image: '/images/project-monitor.jpg',
  },
];

export function Projects() {
  const { t } = useI18n();

  return (
    <section id="projects" className="section-dark py-24 md:py-32 lg:py-40">
      <div className="max-w-[1728px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <Layers className="w-6 h-6 text-portfolio-text" />
            <span className="text-sm font-medium uppercase tracking-wide text-portfolio-text">
              {t('projects.portfolio')}
            </span>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="text-[8vw] md:text-[5vw] lg:text-[4vw] leading-[1.1] text-portfolio-white mb-4">
            {t('projects.title')}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="text-lg md:text-xl text-portfolio-text max-w-3xl mb-16">
            {t('projects.subtitle')}
          </p>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.15}>
              <motion.div
                className="group relative overflow-hidden rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/30 transition-all duration-500"
                whileHover="hover"
                initial="rest"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative aspect-video lg:aspect-auto lg:min-h-[400px] overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={t(`projects.items.${project.key}.name`)}
                      className="w-full h-full object-cover"
                      variants={{
                        rest: { scale: 1 },
                        hover: { scale: 1.05 },
                      }}
                      transition={{ duration: 0.6, ease: easings.outExpo }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-portfolio-black/80 lg:block hidden" />
                    <div className="absolute inset-0 bg-gradient-to-t from-portfolio-black via-transparent to-transparent lg:hidden" />
                  </div>

                  {/* Content */}
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    {/* Status Badge */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-amber-400 bg-amber-400/10 rounded-full border border-amber-400/20">
                        <Clock className="w-3 h-3" />
                        {t('projects.inDevelopment')}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-portfolio-white mb-4 group-hover:text-portfolio-text transition-colors duration-300">
                      {t(`projects.items.${project.key}.name`)}
                    </h3>

                    {/* Description */}
                    <p className="text-portfolio-text text-lg mb-6 leading-relaxed">
                      {t(`projects.items.${project.key}.description`)}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-sm text-portfolio-text bg-white/5 rounded-full border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-portfolio-white group-hover:text-portfolio-text transition-colors duration-300">
                      <span className="text-sm font-semibold uppercase tracking-wide">
                        {t('projects.comingSoon')}
                      </span>
                      <motion.div
                        variants={{
                          rest: { x: 0, opacity: 0.5 },
                          hover: { x: 4, opacity: 1 },
                        }}
                        transition={{ duration: 0.3, ease: easings.outExpo }}
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
