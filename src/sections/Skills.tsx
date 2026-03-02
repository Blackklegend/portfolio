import { ScrollReveal } from '@/components/ScrollReveal';
import { staggerContainer, staggerItem } from '@/lib/animations';
import { motion } from 'framer-motion';
import {
  Code2,
  Server,
  Database,
  Cloud,
  Settings,
  Layers,
  Users,
  GitBranch,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const skillCategories = [
  {
    icon: Code2,
    key: 'backend',
    skills: ['Node.js', 'TypeScript', 'JavaScript', 'Java', 'PHP', 'Python'],
  },
  {
    icon: Server,
    key: 'apis',
    skills: ['RESTful APIs', 'GraphQL', 'Microservices', 'System Design', 'BFF Pattern'],
  },
  {
    icon: Database,
    key: 'databases',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite'],
  },
  {
    icon: Cloud,
    key: 'cloud',
    skills: ['AWS (EC2, S3, VPC, Lambda)', 'GCP', 'Docker', 'Nginx', 'Linux'],
  },
  {
    icon: Settings,
    key: 'devops',
    skills: ['CI/CD (GitHub Actions)', 'Git', 'Kafka', 'Heroku', 'GitHub'],
  },
  {
    icon: Layers,
    key: 'frontend',
    skills: ['React', 'Angular', 'AngularJS', 'HTML5', 'CSS3', 'TypeScript'],
  },
  {
    icon: Users,
    key: 'leadership',
    skills: ['Team Leadership', 'Code Review', 'Technical Mentoring', 'Agile/Scrum', 'Technical Decisions'],
  },
  {
    icon: GitBranch,
    key: 'performance',
    skills: ['Performance Optimization', 'Clean Code', 'Unit Testing', 'Legacy System Evolution', 'RPA'],
  },
];

export function Skills() {
  const { t } = useI18n();

  return (
    <section id="skills" className="section-light py-24 md:py-32 lg:py-40">
      <div className="max-w-[1728px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <ScrollReveal>
          <h2 className="text-[8vw] md:text-[5vw] lg:text-[4vw] leading-[1.1] text-portfolio-black mb-4">
            {t('skills.title')}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg md:text-xl text-portfolio-muted max-w-3xl mb-16">
            {t('skills.subtitle')}
          </p>
        </ScrollReveal>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.key}
              variants={staggerItem}
              className="group p-6 bg-portfolio-black/5 rounded-xl border border-portfolio-black/10 hover:border-portfolio-black/30 hover:bg-portfolio-black/10 transition-all duration-500"
            >
              {/* Icon & Highlight */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 flex items-center justify-center bg-portfolio-black rounded-lg">
                  <category.icon className="w-5 h-5 text-portfolio-white" />
                </div>
                <span className="text-xs font-medium text-portfolio-black/60 bg-portfolio-black/10 px-2 py-1 rounded">
                  {t(`skills.categories.${category.key}.highlight`)}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-heading font-bold text-portfolio-black mb-4">
                {t(`skills.categories.${category.key}.title`)}
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 text-sm text-portfolio-muted bg-white rounded border border-portfolio-black/10 hover:border-portfolio-black/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Stats */}
        <ScrollReveal delay={0.3}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-portfolio-black rounded-xl">
              <div className="text-3xl font-heading font-bold text-portfolio-white mb-1">10+</div>
              <div className="text-sm text-portfolio-text">{t('skills.stats.microservices')}</div>
            </div>
            <div className="text-center p-6 bg-portfolio-black rounded-xl">
              <div className="text-3xl font-heading font-bold text-portfolio-white mb-1">99%</div>
              <div className="text-sm text-portfolio-text">{t('skills.stats.sla')}</div>
            </div>
            <div className="text-center p-6 bg-portfolio-black rounded-xl">
              <div className="text-3xl font-heading font-bold text-portfolio-white mb-1">40%</div>
              <div className="text-sm text-portfolio-text">{t('skills.stats.performance')}</div>
            </div>
            <div className="text-center p-6 bg-portfolio-black rounded-xl">
              <div className="text-3xl font-heading font-bold text-portfolio-white mb-1">60%</div>
              <div className="text-sm text-portfolio-text">{t('skills.stats.cost')}</div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
