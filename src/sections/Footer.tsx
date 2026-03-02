import { Heart, Github, Linkedin, Mail } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export function Footer() {
  const { t } = useI18n();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-dark py-12 border-t border-white/10">
      <div className="max-w-[1728px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Title */}
          <div className="flex flex-col items-center md:items-start">
            <div className="font-heading font-bold text-xl tracking-tight text-portfolio-white mb-1">
              VITOR MONTEIRO
            </div>
            <div className="text-sm text-portfolio-text">
              {t('footer.title')}
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Blackklegend"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-portfolio-text hover:text-portfolio-white" />
            </a>
            <a
              href="https://linkedin.com/in/vita0sm"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-portfolio-text hover:text-portfolio-white" />
            </a>
            <a
              href="mailto:vitormonteiro909@gmail.com"
              className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-portfolio-text hover:text-portfolio-white" />
            </a>
          </div>

          {/* Copyright */}
          <div className="flex flex-col items-center md:items-end">
            <div className="flex items-center gap-2 text-portfolio-text text-sm mb-1">
              <span>{t('footer.builtWith')}</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>{t('footer.and')} Node.js</span>
            </div>
            <div className="text-portfolio-muted text-sm">
              &copy; {currentYear} Vitor Monteiro. {t('footer.copyright')}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
