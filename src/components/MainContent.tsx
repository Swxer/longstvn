import ProjectSection from "./projects/ProjectSection";
import TechStack from "./TechStack";
import Footer from "./Footer";

const MainContent = () => {
  return (
    <div className="content">
      <ProjectSection />
      <TechStack />
      <Footer />
    </div>
  );
};

export default MainContent;
