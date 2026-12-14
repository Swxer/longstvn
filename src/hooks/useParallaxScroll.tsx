import type { RefObject } from "react";
import { useScroll, useSpring, useTransform } from "motion/react";

/**
 * Scroll-linked parallax for the fixed backdrop.
 *
 * The near skyline is part of the page flow, so it doubles as the scroll
 * target: progress runs from when it fills the viewport to when it has
 * scrolled away. A spring sits between the scroll position and the layers so
 * Lenis' stepping does not show up as micro-jitter.
 */
export const useParallaxScroll = (target: RefObject<HTMLElement | null>) => {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end start"],
  });

  // The motion is the point of this hero, so it runs regardless of OS
  // animation settings.
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.35,
    restDelta: 0.001,
  });

  // Distances are in viewport units, so the composition scales with the screen.
  // The nearer backdrop layers track close to page speed so the in-flow
  // skyline/body group does not feel like it is rushing past the scene.
  const skyY = useTransform(progress, [0, 1], ["0vh", "-6vh"]);
  const starsY = useTransform(progress, [0, 1], ["0vh", "-9vh"]);
  const moonY = useTransform(progress, [0, 1], ["0vh", "-2vh"]);
  const contentY = useTransform(progress, [0, 1], ["0vh", "-16vh"]);

  const city1Y = useTransform(progress, [0, 1], ["0vh", "-46vh"]);
  const city2Y = useTransform(progress, [0, 1], ["0vh", "-60vh"]);
  const city3Y = useTransform(progress, [0, 1], ["0vh", "-74vh"]);
  const city4Y = useTransform(progress, [0, 1], ["0vh", "-88vh"]);

  const introOpacity = useTransform(progress, [0, 0.5, 0.72], [1, 1, 0]);
  // Also remove the hero copy from the tab order once it has faded out.
  const introVisibility = useTransform(progress, (value) =>
    value > 0.7 ? "hidden" : "visible",
  );

  return {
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
  };
};

export type HeroParallax = ReturnType<typeof useParallaxScroll>;
