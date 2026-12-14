import { motion } from "motion/react";
import type { MotionStyle } from "motion/react";
import type { ReactNode } from "react";
import { StarCanvas } from "./StarCanvas";
import type { HeroParallax } from "../../hooks/useParallaxScroll";
import sky from "../../images/hero/sky.png";
import city1 from "../../images/hero/city1.png";
import city2 from "../../images/hero/city2.png";
import city3 from "../../images/hero/city3.png";
import city4 from "../../images/hero/city4.png";
import moon from "../../images/hero/moon.png";

interface HeroParallaxBackgroundProps {
  parallax: HeroParallax;
  /** Name and CTAs, painted behind the furthest skyline. */
  children?: ReactNode;
}

const CITY_SCALE = 0.7;

/**
 * The city art is low resolution by design, so layers are drawn large and
 * scaled down. Keeping the scale constant (instead of animating it) plus
 * promoting each layer lets the compositor move them without re-rasterising
 * the art on every scroll frame.
 */
const layerStyle: MotionStyle = {
  position: "absolute",
  bottom: 0,
  left: "50%",
  x: "-50%",
  height: "100%",
  width: "auto",
  imageRendering: "pixelated",
  willChange: "transform",
  backfaceVisibility: "hidden",
  pointerEvents: "none",
  userSelect: "none",
};

const backCities = [
  { src: city1, key: "city1", zIndex: 1 },
  { src: city2, key: "city2", zIndex: 2 },
  { src: city3, key: "city3", zIndex: 3 },
];

const HeroParallaxBackground = ({
  parallax,
  children,
}: HeroParallaxBackgroundProps) => {
  const {
    skyY,
    starsY,
    moonY,
    contentY,
    city1Y,
    city2Y,
    city3Y,
    city4Y,
    introOpacity,
    introVisibility,
  } = parallax;

  const cityY = [city1Y, city2Y, city3Y];

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: "#010127",
        isolation: "isolate",
        contain: "paint",
      }}
    >
      <motion.img
        src={sky}
        alt=""
        draggable={false}
        decoding="async"
        fetchPriority="high"
        style={{
          ...layerStyle,
          bottom: "auto",
          top: 0,
          height: "100%",
          width: "auto",
          y: skyY,
        }}
      />

      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          y: starsY,
          willChange: "transform",
        }}
      >
        <StarCanvas />
      </motion.div>

      <motion.img
        src={moon}
        alt=""
        draggable={false}
        decoding="async"
        style={{
          position: "absolute",
          right: "10%",
          top: "5%",
          width: "120px",
          height: "auto",
          imageRendering: "pixelated",
          willChange: "transform",
          pointerEvents: "none",
          y: moonY,
        }}
      />

      {backCities.map(({ src, key, zIndex }, index) => (
        <motion.img
          key={key}
          src={src}
          alt=""
          draggable={false}
          decoding="async"
          style={{
            ...layerStyle,
            y: cityY[index],
            zIndex,
            scale: CITY_SCALE,
            transformOrigin: "bottom",
          }}
        />
      ))}

      {/* Name + intro, behind every skyline so the cities bury them. */}
      <motion.div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 5vw 30vh",
          textAlign: "center",
          opacity: introOpacity,
          visibility: introVisibility,
          willChange: "transform, opacity",
          y: contentY,
        }}
      >
        {children}
      </motion.div>

      <motion.img
        src={city4}
        alt=""
        draggable={false}
        decoding="async"
        style={{
          ...layerStyle,
          y: city4Y,
          zIndex: 5,
          scale: CITY_SCALE,
          transformOrigin: "bottom",
        }}
      />
    </div>
  );
};

export default HeroParallaxBackground;
