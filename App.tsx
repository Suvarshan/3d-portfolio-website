import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';

/**
 * App — top-level page assembly.
 *
 * Section order (fixed, matches the reference template):
 *   1. HeroSection      — full-viewport intro, name + portrait
 *   2. MarqueeSection    — scroll-driven tech-stack marquee
 *   3. AboutSection      — bio + decorative corner icons
 *   4. ServicesSection   — light-mode numbered service list
 *   5. ProjectsSection   — dark sticky-stacking project cards
 */
function App() {
  return (
    <div className="main-wrapper bg-transparent font-kanit text-[#111827]">
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
    </div>
  );
}

export default App;
