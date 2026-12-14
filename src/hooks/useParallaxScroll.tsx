import type { RefObject } from "react";
import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

/**
 * Scroll-linked parallax for the hero.
 *
 * The hero is fixed, so progress is measured against the normal-flow spacer
 * that reserves its space (and not against the fixed element, which never
 * moves). That keeps the effect tied to one viewport of scrolling on every
 * screen size. A spring sits between the scroll position and the layers so
 * Lenis' stepping does not show up as micro-jitter.
 */
export const useParallaxScroll = (target: RefObject<HTMLElement | null>) => {
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end start"],
  });

  const smoothed = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.35,
    restDelta: 0.001,
  });

  // One derived value, so "prefers-reduced-motion" freezes the whole scene.
  const progress = useTransform(smoothed, (value) =>
    prefersReducedMotion ? 0 : value,
  );

  // Distances are in viewport units, so the composition scales with the screen.
  const skyY = useTransform(progress, [0, 1], ["0vh", "-3vh"]);
  const starsY = useTransform(progress, [0, 1], ["0vh", "-5vh"]);
  const moonY = useTransform(progress, [0, 1], ["0vh", "-7vh"]);
  const contentY = useTransform(progress, [0, 1], ["0vh", "-16vh"]);

  const city1Y = useTransform(progress, [0, 1], ["0vh", "-34vh"]);
  const city2Y = useTransform(progress, [0, 1], ["0vh", "-44vh"]);
  const city3Y = useTransform(progress, [0, 1], ["0vh", "-54vh"]);
  const city4Y = useTransform(progress, [0, 1], ["0vh", "-66vh"]);
  const city5Y = useTransform(progress, [0, 1], ["0vh", "-78vh"]);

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
    city5Y,
    introOpacity,
    introVisibility,
  };
};
