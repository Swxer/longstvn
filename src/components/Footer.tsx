import { Box, Typography } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import oiia from "../images/hero/oiia.gif";
import { profile } from "../data/profile";

const Footer = () => {
  return (
    <Box component="footer" className="footer">
      <div className="footer__socials">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GitHubIcon sx={{ fontSize: 28 }} />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedInIcon sx={{ fontSize: 28 }} />
        </a>
      </div>

      <img
        className="footer__cat"
        src={oiia}
        alt=""
        aria-hidden="true"
        width={88}
        height={88}
        loading="lazy"
        decoding="async"
      />

      <Typography className="footer__note">
        Designed and built by {profile.name} · {new Date().getFullYear()}
      </Typography>
    </Box>
  );
};

export default Footer;
