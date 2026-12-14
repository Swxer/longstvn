import { profile } from "../../data/profile";

/**
 * The hero copy. It lives inside the parallax sandwich (between the far and
 * near cities) so the skyline reveals it on the way in and covers it on the
 * way out.
 */
const HeroIntro = () => <h1 className="hero__name">{profile.name}</h1>;

export default HeroIntro;
