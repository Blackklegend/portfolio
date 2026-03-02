import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, FileText } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useI18n } from '@/lib/i18n';
import { easings } from '@/lib/animations';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isScrolled } = useScrollPosition();
  const { t } = useI18n();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.experience'), href: '#experience' },
    { name: t('nav.skills'), href: '#skills' },
    { name: t('nav.projects'), href: '#projects' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: easings.outExpo }}
      >
        <div
          className={`transition-all duration-400 ${
            isScrolled
              ? 'bg-portfolio-black/90 backdrop-blur-lg border-b border-white/10'
              : 'bg-transparent'
          }`}
        >
          <div className="max-w-[1728px] mx-auto px-6 md:px-12 lg:px-20">
            <nav className="flex items-center justify-between h-20">
              {/* Logo */}
              <a
                href="#"
                className="font-heading font-bold text-xl tracking-tight text-portfolio-white hover:opacity-80 transition-opacity"
              >
                VITOR
              </a>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="link-underline text-sm font-medium text-portfolio-text hover:text-portfolio-white transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              {/* Desktop CTA */}
              <div className="hidden md:flex items-center gap-4">
                <LanguageSwitcher />
                <a
                  href="https://github.com/Blackklegend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-portfolio-text hover:text-portfolio-white transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href="/resume/Vitor_Monteiro_Resume.pdf" 
                  download
                  className="flex items-center gap-2 text-portfolio-text hover:text-portfolio-white transition-colors"
                  title={t('nav.downloadResume')}
                >
                  <FileText className="w-5 h-5" />
                </a>
                <a href="#contact" className="btn-primary text-xs py-3 px-6">
                  {t('nav.letsTalk')}
                </a>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                className="md:hidden p-2 text-portfolio-white"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </nav>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={toggleMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Menu Panel */}
            <motion.div
              className="absolute right-0 top-0 h-full w-[280px] bg-portfolio-black border-l border-white/10"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: easings.outExpo }}
            >
              <div className="flex flex-col pt-24 px-6">
                {/* Language Switcher Mobile */}
                <div className="mb-6 pb-6 border-b border-white/10">
                  <LanguageSwitcher />
                </div>

                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={toggleMenu}
                    className="py-4 text-2xl font-heading font-bold text-portfolio-white border-b border-white/10"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05, ease: easings.outExpo }}
                  >
                    {link.name}
                  </motion.a>
                ))}
                <motion.a
                  href="https://github.com/Blackklegend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 py-4 text-lg text-portfolio-text border-b border-white/10"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, ease: easings.outExpo }}
                >
                  <Github className="w-5 h-5" />
                  GitHub
                </motion.a>
                <motion.a
                  href="/resume/Vitor_Monteiro_Resume.pdf"
                  download
                  className="flex items-center gap-3 py-4 text-lg text-portfolio-text"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35, ease: easings.outExpo }}
                >
                  <FileText className="w-5 h-5" />
                  {t('nav.downloadResume')}
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
