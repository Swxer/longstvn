import {
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
  Button,
} from "@mui/material";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  githubUrl: string;
  demoUrl?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  githubUrl,
  demoUrl,
}) => {
  const FIXED_IMAGE_HEIGHT = 200;
  return (
    <Card
      sx={{
        mb: 4,
        width: "100%",
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        color: "white",
        textDecoration: "none",
        "&:hover": {
          transform: "scale(1.02)",
          transition: "transform 0.3s ease-in-out",
        },
      }}
    >
      <CardMedia
        component="img"
        height={FIXED_IMAGE_HEIGHT}
        image={image}
        alt={`${title} project image`}
        sx={{ objectFit: "cover" }}
      />

      <CardContent>
        <Typography
          variant="h5"
          component="div"
          sx={{ fontFamily: '"Jersey 15", sans-serif' }}
        >
          {title}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, color: "#c1ffe4" }}>
          {description}
        </Typography>
      </CardContent>

      <CardActions sx={{ justifyContent: "flex-end", gap: 1, px: 2, pb: 2 }}>
        {demoUrl && (
          <Button
            size="small"
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: "#FFFFFF",
              backgroundColor: "#521e96",
              textTransform: "none",
              fontFamily: '"Jersey 15", sans-serif',
              fontSize: "1rem",
              px: 1.5,
              "&:hover": { color: "#FFFFFF", backgroundColor: "#964ef3" },
            }}
          >
            Live Demo
          </Button>
        )}
        <Button
          size="small"
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            color: "#FFFFFF",
            backgroundColor: "#25206b",
            textTransform: "none",
            fontFamily: '"Jersey 15", sans-serif',
            fontSize: "1rem",
            px: 1.5,
            "&:hover": { color: "#FFFFFF", backgroundColor: "#4f45e2" },
          }}
        >
          GitHub
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProjectCard;
