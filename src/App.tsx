import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Footer } from './components/Footer';
import { LanguageProvider } from './i18n';

export default function App() {
  return (
    <LanguageProvider>
      <div className="site-shell">
        <Header />
        <Hero />
        <ProjectsSection />
        <ExperienceTimeline />
        <SkillsSection />
        <Footer />
      </div>
    </LanguageProvider>
  );
}
