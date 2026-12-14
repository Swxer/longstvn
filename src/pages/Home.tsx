import { useRef } from "react";
import HeroParallaxBackground from "../components/hero/HeroParallaxBackground";
import HeroForeground from "../components/hero/HeroForeground";
import HeroIntro from "../components/hero/HeroIntro";
import MainContent from "../components/MainContent";
import NavBar from "../components/NavBar";
import { useParallaxScroll } from "../hooks/useParallaxScroll";

const Home = () => {
  // The hero is fixed (so the content slides over it), which means its scroll
  // progress has to be measured against a normal-flow sibling instead.
  const spacerRef = useRef<HTMLDivElement | null>(null);
  const parallax = useParallaxScroll(spacerRef);

  return (
    <div className="page" id="top">
      <NavBar />

      <div className="hero">
        <HeroParallaxBackground parallax={parallax}>
          <HeroIntro />
        </HeroParallaxBackground>
      </div>

      <div className="hero-spacer" ref={spacerRef} aria-hidden="true" />

      <HeroForeground parallax={parallax} />

      <main className="page__main">
        <MainContent />
      </main>
    </div>
  );
};

export default Home;
