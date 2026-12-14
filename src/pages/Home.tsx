import { useRef } from "react";
import HeroParallaxBackground from "../components/hero/HeroParallaxBackground";
import HeroForeground from "../components/hero/HeroForeground";
import HeroIntro from "../components/hero/HeroIntro";
import ScrollCue from "../components/hero/ScrollCue";
import MainContent from "../components/MainContent";
import NavBar from "../components/NavBar";
import { useParallaxScroll } from "../hooks/useParallaxScroll";

const Home = () => {
  // The near skyline is in the page flow and doubles as the parallax target:
  // progress runs for exactly one viewport of scrolling.
  const foregroundRef = useRef<HTMLDivElement | null>(null);
  const parallax = useParallaxScroll(foregroundRef);

  return (
    <div className="page" id="top">
      <NavBar />
      <ScrollCue />

      <div className="hero">
        <HeroParallaxBackground parallax={parallax}>
          <HeroIntro />
        </HeroParallaxBackground>
      </div>

      <HeroForeground target={foregroundRef} />

      <main className="page__main">
        <MainContent />
      </main>
    </div>
  );
};

export default Home;
