import AboutSection from "../components/organisms/AboutSection";
import ContactSection from "../components/organisms/ContactSection";
import ExperienceSection from "../components/organisms/ExperienceSection";
import HeroSection from "../components/organisms/HeroSection";
import Navbar from "../components/organisms/Navbar";
import ProjectShelves from "../components/organisms/ProjectShelves";

export default function HomePage() {
  return (
    <div id="top" className="overflow-x-clip">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectShelves />
        <ExperienceSection />
        <AboutSection />
      </main>
      <ContactSection />
    </div>
  );
}
