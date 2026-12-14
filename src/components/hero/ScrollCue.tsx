import { useEffect, useState } from "react";

/**
 * Fixed hint over the hero. Rendered independently of the hero art so it
 * paints with the page, and removed as soon as the visitor scrolls.
 */
const ScrollCue = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY < 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`scroll-cue${visible ? "" : " is-hidden"}`}
      aria-hidden="true"
    >
      <span>Scroll</span>
      <span className="scroll-cue__arrow">↓</span>
    </div>
  );
};

export default ScrollCue;
