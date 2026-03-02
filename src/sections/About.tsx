import { ScrollReveal } from '@/components/ScrollReveal';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { MapPin, Globe, Award, TrendingUp } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const stats = [
  { value: 5, suffix: '+', labelKey: 'about.yearsExperience', icon: Award },
  { value: 4, suffix: '', labelKey: 'about.companies', icon: TrendingUp },
  { value: 3, suffix: '', labelKey: 'about.languagesLabel', icon: Globe },
];

const achievements = [
  { metric: '40%', descriptionKey: 'about.achievements.performance' },
  { metric: '99%', descriptionKey: 'about.achievements.sla' },
  { metric: '60%', descriptionKey: 'about.achievements.cost' },
];

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="section-light py-24 md:py-32 lg:py-40">
      <div className="max-w-[1728px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left Column - Text Content */}
          <div>
            <ScrollReveal direction="left">
              <h2 className="text-[8vw] md:text-[5vw] lg:text-[4vw] leading-[1.1] text-portfolio-black mb-8">
                {t('about.title')}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="text-lg md:text-xl text-portfolio-muted leading-relaxed mb-6">
                {t('about.description1')}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-lg md:text-xl text-portfolio-muted leading-relaxed mb-6">
                {t('about.description2')}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.25}>
              <p className="text-lg md:text-xl text-portfolio-muted leading-relaxed mb-8">
                {t('about.description3')}
              </p>
            </ScrollReveal>

            {/* Personal Info */}
            <ScrollReveal delay={0.3}>
              <div className="flex flex-wrap gap-6 mt-8">
                <div className="flex items-center gap-2 text-portfolio-muted">
                  <MapPin className="w-5 h-5" />
                  <span>{t('about.location')}</span>
                </div>
                <div className="flex items-center gap-2 text-portfolio-muted">
                  <Globe className="w-5 h-5" />
                  <span>{t('about.languages')}</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column - Stats & Achievements */}
          <div className="lg:pt-8">
            {/* Key Achievements */}
            <ScrollReveal delay={0.2}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-portfolio-muted mb-6">
                {t('about.keyAchievements')}
              </h3>
              <div className="space-y-4 mb-10">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.descriptionKey}
                    className="flex items-center gap-4 p-4 bg-portfolio-black rounded-xl"
                  >
                    <div className="text-3xl md:text-4xl font-heading font-bold text-portfolio-white">
                      {achievement.metric}
                    </div>
                    <div className="text-sm text-portfolio-text">
                      {t(achievement.descriptionKey)}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal delay={0.3}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-portfolio-muted mb-6">
                {t('about.atAGlance')}
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={stat.labelKey}
                    className="text-center p-4 bg-portfolio-black/5 rounded-xl"
                  >
                    <stat.icon className="w-6 h-6 text-portfolio-black mx-auto mb-2" />
                    <div className="text-2xl md:text-3xl font-heading font-bold text-portfolio-black mb-1">
                      <AnimatedCounter
                        end={stat.value}
                        suffix={stat.suffix}
                        duration={2000 + index * 200}
                      />
                    </div>
                    <div className="text-xs text-portfolio-muted">
                      {t(stat.labelKey)}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
