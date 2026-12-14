import type { RefObject } from "react";
import city5v2 from "../../images/hero/city5-2.png";

interface HeroForegroundProps {
  /** Also the scroll target for the backdrop parallax. */
  target: RefObject<HTMLDivElement | null>;
}

/**
 * The near skyline lives in the normal document flow, directly above the body.
 * Both scroll at page speed, so the content starts at the city's ground line
 * (which is the same #010127 as the page) and can never cut through it — no
 * opacity fade required.
 */
const HeroForeground = ({ target }: HeroForegroundProps) => {
  return (
    <div className="hero-foreground" ref={target} aria-hidden="true">
      <div
        className="hero-foreground__skyline"
        style={{ backgroundImage: `url(${city5v2})` }}
      />

      <div className="hero__cue">
        <span>Scroll</span>
        <span>↓</span>
      </div>
    </div>
  );
};

export default HeroForeground;
