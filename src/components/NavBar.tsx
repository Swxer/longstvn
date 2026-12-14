import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { hasResume, profile } from "../data/profile";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

const NavBar = () => {
  const [active, setActive] = useState("");
  const { scrollY } = useScroll();

  // Darken the bar continuously instead of snapping at a threshold.
  const backdropOpacity = useTransform(scrollY, [0, 360], [0, 1]);

  useMotionValueEvent(scrollY, "change", (value) => {
    // Above the first section the observer has nothing to report, so clear
    // the stale highlight instead of leaving the last section active.
    if (value < 200) setActive("");
  });

  useEffect(() => {
    const sections = LINKS.map(({ id }) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav">
      <motion.div
        className="nav__backdrop"
        style={{ opacity: backdropOpacity }}
        aria-hidden="true"
      />

      <a className="nav__brand" href="#top">
        SLN
      </a>

      <nav className="nav__menu" aria-label="Sections">
        <ul className="nav__links">
          {LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                className="nav__link"
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
              >
                {label}
              </a>
            </li>
          ))}
          {hasResume && (
            <li>
              <a
                className="nav__link"
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;
