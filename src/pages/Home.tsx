import { useRef } from "react";
import HeroParallaxBackground from "../components/hero/HeroParallaxBackground";
import HeroIntro from "../components/hero/HeroIntro";
import MainContent from "../components/MainContent";
import NavBar from "../components/NavBar";

const Home = () => {
  // The hero is fixed (so the content slides over it), which means its scroll
  // progress has to be measured against a normal-flow sibling instead.
  const spacerRef = useRef<HTMLDivElement | null>(null);

  return (
    <div className="page" id="top">
      <NavBar />

      <div className="hero">
        <HeroParallaxBackground target={spacerRef}>
          <HeroIntro />
        </HeroParallaxBackground>

        <div className="hero__cue" aria-hidden="true">
          <span>Scroll</span>
          <span>↓</span>
        </div>
      </div>

      <div className="hero-spacer" ref={spacerRef} aria-hidden="true" />

      <main className="page__main">
        <MainContent />
      </main>
    </div>
  );
};

export default Home;

