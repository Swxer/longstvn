import { Box, Typography } from "@mui/material";
import { hasEmail, profile } from "../data/profile";
import { sectionLedeSx, sectionTitleSx } from "../styles/sections";

const Contact = () => {
  return (
    <section id="contact" className="section section--contact">
      <Box className="section__inner">
        <Typography variant="h2" component="h2" sx={sectionTitleSx}>
          Let&apos;s build something
        </Typography>
        <Typography variant="body1" component="p" sx={sectionLedeSx}>
          Have a project in mind, or just want to say hi? My inbox is always
          open.
        </Typography>

        <div className="contact__actions">
          {hasEmail && (
            <a
              className="pixel-btn pixel-btn--primary"
              href={`mailto:${profile.email}`}
            >
              Email me
            </a>
          )}
          <a
            className="pixel-btn"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>
          <a
            className="pixel-btn"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </Box>
    </section>
  );
};

export default Contact;
