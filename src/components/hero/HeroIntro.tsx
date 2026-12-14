import { profile, hasEmail } from "../../data/profile";

/**
 * The hero copy. It lives inside the parallax sandwich (between the far and
 * near cities) so the skyline reveals it on the way in and covers it on the
 * way out.
 */
const HeroIntro = () => {
  return (
    <>
      <h1 className="hero__name">{profile.name}</h1>
      <p className="hero__tagline">{profile.tagline}</p>

      <div className="hero__cta">
        <a className="pixel-btn pixel-btn--primary" href="#work">
          View my work
        </a>
        {hasEmail ? (
          <a className="pixel-btn" href={`mailto:${profile.email}`}>
            Email me
          </a>
        ) : (
          <a
            className="pixel-btn"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get in touch
          </a>
        )}
        <a
          className="pixel-btn"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </>
  );
};

export default HeroIntro;
