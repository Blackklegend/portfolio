import { Analytics } from '@vercel/analytics/react';
import { I18nProvider } from '@/lib/i18n';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Experience } from '@/sections/Experience';
import { Skills } from '@/sections/Skills';
import { Projects } from '@/sections/Projects';
import { GitHub } from '@/sections/GitHub';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';
import { SpeedInsights } from '@vercel/speed-insights/react';
import './App.css';

function App() {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-portfolio-black">
        <Navigation />
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <GitHub />
          <Contact />
        </main>
        <Footer />
        <Analytics />
      </div>
      <SpeedInsights />
    </I18nProvider>
  );
}

export default App;
