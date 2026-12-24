import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { portfolioData } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PublishedApps } from './components/PublishedApps';
import { ExperienceProjects } from './components/ExperienceProjects';
import { DeepDive } from './components/DeepDive';
import { Skills } from './components/Skills';
import { ContactFooter } from './components/ContactFooter';
import { ScrollProgress } from './components/motion/ScrollProgress';
import { CursorFollower } from './components/motion/CursorFollower';

export function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-theme');
    if (saved === 'dark') {
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem('portfolio-theme', 'light');
    }
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100"
      >
        <ScrollProgress />
        <CursorFollower />

        <Navbar
          name={portfolioData.profile.name}
          isDark={isDark}
          onToggleDark={() => setIsDark((prev) => !prev)}
        />

        <main>
          <Hero
            profile={portfolioData.profile}
            metrics={portfolioData.metrics}
            approaches={portfolioData.approaches}
          />
          <PublishedApps apps={portfolioData.publishedApps} />
          <ExperienceProjects
            careers={portfolioData.careers}
            projects={portfolioData.projects}
          />
          <DeepDive items={portfolioData.deepDives} />
          <Skills skills={portfolioData.skills} />
        </main>

        <ContactFooter profile={portfolioData.profile} />
      </div>
    </MotionConfig>
  );
}

export default App;
