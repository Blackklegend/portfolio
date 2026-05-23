import { ScrollReveal } from '@/components/ScrollReveal';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { staggerContainer, staggerItem } from '@/lib/animations';

const experiences = [
  {
    id: 1,
    company: 'Mailou',
    location: 'Joinville, SC',
    periodKey: 'experience.positions.mailou.period',
    type: 'Full-time',
    roleKey: 'experience.positions.mailou.role',
    highlightsKey: 'experience.positions.mailou.highlights',
    technologies: ['Node.js', 'TypeScript', 'PostgreSQL', 'MySQL', 'AWS', 'Docker', 'Nginx', 'Puppeteer', 'RPA'],
  },
  {
    id: 2,
    company: 'Findev',
    location: 'Joinville, SC',
    periodKey: 'experience.positions.findev.period',
    type: 'Full-time',
    roleKey: 'experience.positions.findev.role',
    highlightsKey: 'experience.positions.findev.highlights',
    technologies: ['Node.js', 'TypeScript', 'MongoDB', 'GraphQL', 'React', 'Docker'],
  },
  {
    id: 3,
    company: 'Serbet',
    location: 'Joinville, SC',
    periodKey: 'experience.positions.serbet.period',
    type: 'Full-time',
    roleKey: 'experience.positions.serbet.role',
    highlightsKey: 'experience.positions.serbet.highlights',
    technologies: ['Java', 'AngularJS', 'MySQL', 'Spring', 'Docker', 'AWS'],
  },
  {
    id: 4,
    company: 'Ottimizza',
    location: 'Joinville, SC',
    periodKey: 'experience.positions.ottimizza.period',
    type: 'Full-time',
    roleKey: 'experience.positions.ottimizza.role',
    highlightsKey: 'experience.positions.ottimizza.highlights',
    technologies: ['Java Spring', 'Kafka', 'Heroku', 'Microservices', 'PostgreSQL'],
  },
];

export function Experience() {
  const { t, language } = useI18n();

  // Get period display based on language
  const getPeriod = (index: number) => {
    const periods: Record<typeof language, string[]> = {
      en: ['Nov 2024 - April 2026', 'Jan 2022 - Dec 2024', 'Jun 2023 - Nov 2023', 'Feb 2022 - Feb 2023'],
      pt: ['Nov 2024 - Abril 2026', 'Jan 2022 - Dez 2024', 'Jun 2023 - Nov 2023', 'Fev 2022 - Fev 2023'],
      es: ['Nov 2024 - Abril 2026', 'Ene 2022 - Dic 2024', 'Jun 2023 - Nov 2023', 'Feb 2022 - Feb 2023'],
    };
    return periods[language][index];
  };

  return (
    <section id="experience" className="section-dark py-24 md:py-32 lg:py-40">
      <div className="max-w-[1728px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="w-6 h-6 text-portfolio-text" />
            <span className="text-sm font-medium uppercase tracking-wide text-portfolio-text">
              {t('experience.careerPath')}
            </span>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="text-[8vw] md:text-[5vw] lg:text-[4vw] leading-[1.1] text-portfolio-white mb-6">
            {t('experience.title')}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="text-lg md:text-xl text-portfolio-text max-w-3xl mb-16">
            {t('experience.subtitle')}
          </p>
        </ScrollReveal>

        {/* Experience Timeline */}
        <motion.div
          className="space-y-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              variants={staggerItem}
              className="group relative"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-6 md:p-8 bg-white/[0.02] border border-white/10 rounded-xl hover:border-white/30 transition-all duration-500">
                {/* Left - Period & Company */}
                <div className="lg:col-span-3">
                  <div className="flex items-center gap-2 text-portfolio-text mb-2">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{getPeriod(index)}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-heading font-bold text-portfolio-white mb-1">
                    {exp.company}
                  </h3>
                  <div className="flex items-center gap-2 text-portfolio-muted text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Middle - Role & Highlights */}
                <div className="lg:col-span-6">
                  <h4 className="text-lg font-semibold text-portfolio-white mb-4">
                    {t(exp.roleKey)}
                  </h4>
                  <ul className="space-y-2">
                    {(t(exp.highlightsKey) as string[]).map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-portfolio-text text-sm md:text-base">
                        <ChevronRight className="w-4 h-4 text-portfolio-white mt-0.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right - Technologies */}
                <div className="lg:col-span-3">
                  <p className="text-sm text-portfolio-muted mb-3">{t('experience.technologies')}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs text-portfolio-text bg-white/5 rounded border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Timeline connector */}
              {index < experiences.length - 1 && (
                <div className="hidden lg:block absolute left-8 top-full w-px h-8 bg-white/10" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
