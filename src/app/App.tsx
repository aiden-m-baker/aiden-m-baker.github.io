import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ProjectsSection from './ProjectsSection';
import ExperienceSection from './ExperienceSection';
import ContactSection from './ContactSection';
import Footer from './Footer';

function App() {
  return (
    <div className="site-container d-flex flex-column min-vh-100">
      {/* Navbar - Fixed Position */}
      <Navbar onThemeToggle={() => {}} />
      
      {/* Main Content Area */}
      <main className="flex-grow-1 position-relative">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      
      {/* Footer - Stuck to Bottom */}
      <Footer />
    </div>
  );
}

export default App;