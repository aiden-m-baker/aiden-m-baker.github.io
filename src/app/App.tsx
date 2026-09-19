import Navbar from "./elements/Navbar.tsx";
import Footer from "./elements/Footer.tsx";
import AboutSection from "./sections/AboutSection.tsx";
import ProjectsSection from "./sections/ProjectsSection.tsx";
import ContactSection from "./sections/ContactSection.tsx";

function App() {
  return (
    <div>
      <Navbar/>
      <div id="main-content">
        <AboutSection/>
        <ProjectsSection/>
        <ContactSection/>
      </div>
      <Footer/>
    </div>
  );
}

export default App;