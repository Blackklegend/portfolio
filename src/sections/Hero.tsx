import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { easings } from '@/lib/animations';

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-portfolio-black/50 via-transparent to-portfolio-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1728px] mx-auto px-6 md:px-12 lg:px-20 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Pre-title */}
          <motion.p
            className="text-xs md:text-sm font-body font-medium uppercase tracking-wide-subtitle text-portfolio-text mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: easings.outExpo }}
          >
            {t('hero.title')}
          </motion.p>

          {/* Main Title */}
          <div className="overflow-hidden mb-4">
            <motion.h1
              className="font-heading font-bold text-[15vw] md:text-[12vw] lg:text-[10vw] leading-[0.9] tracking-tight-heading text-portfolio-white uppercase"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: easings.outExpo }}
            >
              VITOR
            </motion.h1>
          </div>

          {/* Subtitle */}
          <motion.p
            className="text-lg md:text-xl lg:text-2xl font-body text-portfolio-text max-w-3xl mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: easings.outExpo }}
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* Key Metrics */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: easings.outExpo }}
          >
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-heading font-bold text-portfolio-white">5+</div>
              <div className="text-xs text-portfolio-text uppercase tracking-wide">{t('hero.yearsExp')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-heading font-bold text-portfolio-white">99%</div>
              <div className="text-xs text-portfolio-text uppercase tracking-wide">{t('hero.sla')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-heading font-bold text-portfolio-white">40%</div>
              <div className="text-xs text-portfolio-text uppercase tracking-wide">{t('hero.performance')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-heading font-bold text-portfolio-white">60%</div>
              <div className="text-xs text-portfolio-text uppercase tracking-wide">{t('hero.costReduction')}</div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: easings.outExpo }}
          >
            <a href="#experience" className="btn-primary">
              {t('hero.viewExperience')}
            </a>
            <a href="#contact" className="btn-secondary border-white/20 text-portfolio-white bg-transparent hover:bg-portfolio-white hover:text-portfolio-black">
              {t('hero.getInTouch')}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2, ease: easings.outExpo }}
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-portfolio-text hover:text-portfolio-white transition-colors"
        >
          <span className="text-xs uppercase tracking-wide">{t('hero.scroll')}</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
