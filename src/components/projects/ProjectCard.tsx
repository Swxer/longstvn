import { Card, CardActions, CardContent, Button, Typography, Box } from "@mui/material";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  githubUrl: string;
  demoUrl?: string;
  tags: string[];
  featured?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  githubUrl,
  demoUrl,
  tags,
  featured = false,
}) => {
  const primaryUrl = demoUrl ?? githubUrl;

  return (
    <Card
      elevation={0}
      className={`project-card${featured ? " is-featured" : ""}`}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        bgcolor: featured
          ? "rgba(255,105,180,.05)"
          : "rgba(255,255,255,.04)",
        border: `1px solid ${
          featured ? "rgba(255,105,180,.35)" : "rgba(193,255,228,.14)"
        }`,
        borderRadius: "2px",
        color: "white",
        overflow: "hidden",
        transition: "border-color .2s ease, box-shadow .2s ease",
        "&:hover": {
          borderColor: "rgba(255,105,180,.6)",
          boxShadow:
            "0 0 0 1px rgba(255,105,180,.18), 0 16px 36px rgba(0,0,0,.35)",
        },
      }}
    >
      <Box className="project-card__body">
        <div className="project-card__media">
          <img
            className="project-card__img"
            src={image}
            alt={`${title} screenshot`}
            loading="lazy"
            decoding="async"
            width={1280}
            height={720}
          />
        </div>

        <CardContent className="project-card__content">
          {featured && (
            <span className="project-card__badge">Featured</span>
          )}

          <Typography
            variant="h5"
            component="h3"
            className="project-card__title"
          >
            {title}
          </Typography>

          <Typography
            variant="body2"
            component="p"
            className="project-card__description"
          >
            {description}
          </Typography>

          <ul className="project-card__tags" aria-label="Technologies used">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </CardContent>
      </Box>

      <CardActions className="project-card__actions">
        {demoUrl && (
          <Button
            size="small"
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-btn project-btn--demo"
          >
            Live demo <span aria-hidden="true">↗</span>
          </Button>
        )}
        <Button
          size="small"
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project-btn"
        >
          Source <span aria-hidden="true">↗</span>
        </Button>
      </CardActions>

      {/* Stretched link: the whole card opens the primary destination, while
          the buttons above stay independently clickable. */}
      <a
        className="project-card__overlay"
        href={primaryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title}`}
      />
    </Card>
  );
};

export default ProjectCard;
