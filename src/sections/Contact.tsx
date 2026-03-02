import { ScrollReveal } from '@/components/ScrollReveal';
import { Mail, MapPin, ExternalLink, Github, Linkedin, Phone } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const contactInfo = [
  {
    icon: Mail,
    labelKey: 'contact.labels.email',
    value: 'vitormonteiro909@gmail.com',
    href: 'mailto:vitormonteiro909@gmail.com',
  },
  {
    icon: Phone,
    labelKey: 'contact.labels.phone',
    value: '+55 47 9 9620-5058',
    href: 'tel:+55479996205058',
  },
  {
    icon: MapPin,
    labelKey: 'contact.labels.location',
    value: 'Joinville, Santa Catarina, Brazil',
    href: null,
  },
  {
    icon: ExternalLink,
    labelKey: 'contact.labels.linkedin',
    value: 'linkedin.com/in/vita0sm',
    href: 'https://linkedin.com/in/vita0sm',
  },
];

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/Blackklegend',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/vita0sm',
  },
];

export function Contact() {
  const { t } = useI18n();

  return (
    <section id="contact" className="section-light py-24 md:py-32 lg:py-40">
      <div className="max-w-[1728px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <ScrollReveal>
          <h2 className="text-[8vw] md:text-[5vw] lg:text-[4vw] leading-[1.1] text-portfolio-black mb-6 whitespace-pre-line">
            {t('contact.title')}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-lg md:text-xl text-portfolio-muted max-w-2xl mb-16">
            {t('contact.subtitle')}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Contact Info */}
          <div>
            <ScrollReveal delay={0.2}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-portfolio-muted mb-6">
                {t('contact.contactInfo')}
              </h3>
              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div
                    key={item.labelKey}
                    className="flex items-center gap-4 p-4 bg-portfolio-black/5 rounded-xl hover:bg-portfolio-black/10 transition-colors"
                  >
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-portfolio-black rounded-lg">
                      <item.icon className="w-5 h-5 text-portfolio-white" />
                    </div>
                    <div>
                      <p className="text-sm text-portfolio-muted mb-1">{t(item.labelKey)}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="text-portfolio-black font-medium hover:opacity-70 transition-opacity"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-portfolio-black font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Social Links */}
            <ScrollReveal delay={0.3}>
              <div className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-portfolio-muted mb-4">
                  {t('contact.connect')}
                </p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-12 h-12 bg-portfolio-black rounded-lg hover:bg-portfolio-black/80 transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5 text-portfolio-white" />
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column - Quick Actions */}
          <div>
            <ScrollReveal delay={0.3}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-portfolio-muted mb-6">
                {t('contact.quickActions')}
              </h3>
              <div className="space-y-4">
                <a
                  href="mailto:vitormonteiro909@gmail.com"
                  className="flex items-center gap-4 p-6 bg-portfolio-black rounded-xl hover:bg-portfolio-black/90 transition-colors group"
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors">
                    <Mail className="w-5 h-5 text-portfolio-white" />
                  </div>
                  <div>
                    <p className="text-portfolio-white font-semibold mb-1">{t('contact.sendEmail')}</p>
                    <p className="text-portfolio-text text-sm">vitormonteiro909@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://linkedin.com/in/vita0sm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-6 bg-[#0077B5] rounded-xl hover:bg-[#006396] transition-colors group"
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-white/20 rounded-lg">
                    <Linkedin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1">{t('contact.connectLinkedIn')}</p>
                    <p className="text-white/80 text-sm">linkedin.com/in/vita0sm</p>
                  </div>
                </a>

                <a
                  href="https://github.com/Blackklegend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-6 bg-portfolio-black rounded-xl hover:bg-portfolio-black/90 transition-colors group"
                >
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-white/10 rounded-lg group-hover:bg-white/20 transition-colors">
                    <Github className="w-5 h-5 text-portfolio-white" />
                  </div>
                  <div>
                    <p className="text-portfolio-white font-semibold mb-1">{t('contact.viewGitHub')}</p>
                    <p className="text-portfolio-text text-sm">github.com/Blackklegend</p>
                  </div>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
