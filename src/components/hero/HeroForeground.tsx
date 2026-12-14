import { motion } from "motion/react";
import type { HeroParallax } from "../../hooks/useParallaxScroll";
import city5v2 from "../../images/hero/city5-2.png";

interface HeroForegroundProps {
  parallax: HeroParallax;
}

/**
 * The street-level layer lives above the page content, so Projects rises
 * behind the near skyline instead of slicing through it. It dissolves as the
 * content takes over.
 */
const HeroForeground = ({ parallax }: HeroForegroundProps) => {
  return (
    <div className="hero-foreground" aria-hidden="true">
      <motion.div
        style={{
          position: "absolute",
          bottom: "-95vh",
          left: 0,
          right: 0,
          height: "120vh",
          backgroundImage: `url(${city5v2})`,
          backgroundSize: "auto 145%",
          backgroundPosition: "center 80%",
          backgroundRepeat: "no-repeat",
          imageRendering: "pixelated",
          willChange: "transform, opacity",
          pointerEvents: "none",
          y: parallax.city5Y,
          opacity: parallax.city5Opacity,
        }}
      />

      <motion.div
        className="hero__cue"
        style={{ opacity: parallax.cueOpacity }}
      >
        <span>Scroll</span>
        <span>↓</span>
      </motion.div>
    </div>
  );
};

export default HeroForeground;
