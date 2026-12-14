import ProjectSection from "./projects/ProjectSection";
import TechStack from "./TechStack";
import Contact from "./Contact";
import Footer from "./Footer";

const MainContent = () => {
  return (
    <div className="content">
      <ProjectSection />
      <TechStack />
      <Contact />
      <Footer />
    </div>
  );
};

export default MainContent;
