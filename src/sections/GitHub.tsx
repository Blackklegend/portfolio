import { ScrollReveal } from '@/components/ScrollReveal';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { Github, ExternalLink, FolderOpen, GitCommit, Users, FileText, Download } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const githubStats = [
  { icon: FolderOpen, value: 20, labelKey: 'github.stats.repos' },
  { icon: GitCommit, value: 894, labelKey: 'github.stats.contributions' },
  { icon: Users, value: 17, labelKey: 'github.stats.followers' },
];

export function GitHub() {
  const { t } = useI18n();

  return (
    <section className="section-dark py-24 md:py-32 lg:py-40">
      <div className="max-w-[1728px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column - Content */}
          <div>
            <ScrollReveal direction="left">
              <div className="flex items-center gap-3 mb-6">
                <Github className="w-8 h-8 text-portfolio-white" />
                <span className="text-sm font-medium uppercase tracking-wide text-portfolio-text">
                  {t('github.openSource')}
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="text-[8vw] md:text-[5vw] lg:text-[4vw] leading-[1.1] text-portfolio-white mb-6">
                {t('github.title')}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-lg md:text-xl text-portfolio-text leading-relaxed mb-8">
                {t('github.description')}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://github.com/Blackklegend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 btn-primary"
                >
                  <Github className="w-5 h-5" />
                  {t('github.viewProfile')}
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="/resume/Vitor_Monteiro_Resume.pdf"
                  download
                  className="inline-flex items-center justify-center gap-2 btn-secondary border-white/20 text-portfolio-white bg-transparent hover:bg-portfolio-white hover:text-portfolio-black"
                >
                  <FileText className="w-5 h-5" />
                  {t('github.downloadResume')}
                  <Download className="w-4 h-4" />
                </a>
              </div>
            </ScrollReveal>

            {/* Organization */}
            <ScrollReveal delay={0.4}>
              <div className="mt-12 p-6 bg-white/[0.03] border border-white/10 rounded-xl">
                <p className="text-sm text-portfolio-muted mb-2">{t('github.memberOf')}</p>
                <a
                  href="https://github.com/findevbr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-portfolio-white hover:text-portfolio-text transition-colors"
                >
                  <span className="text-xl font-heading font-bold">@findevbr</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column - Stats */}
          <div>
            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-1 gap-6">
                {githubStats.map((stat, index) => (
                  <div
                    key={stat.labelKey}
                    className="flex items-center gap-6 p-6 bg-white/[0.03] border border-white/10 rounded-xl"
                  >
                    <div className="flex-shrink-0 w-14 h-14 flex items-center justify-center bg-white/5 rounded-lg">
                      <stat.icon className="w-7 h-7 text-portfolio-white" />
                    </div>
                    <div>
                      <div className="text-3xl md:text-4xl font-heading font-bold text-portfolio-white mb-1">
                        <AnimatedCounter
                          end={stat.value}
                          duration={2000 + index * 200}
                        />
                      </div>
                      <div className="text-sm text-portfolio-text">
                        {t(stat.labelKey)}
                      </div>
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
