import { Container, Typography, Grid } from "@mui/material";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";

const ProjectSection = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography
        variant="h3"
        component="h2"
        align="center"
        sx={{
          color: "white",
          mb: 6,
          fontFamily: '"Jersey 15", sans-serif',
          textShadow:
            "0 0 5px #25abcccc, 0 0 12px #22b1c480, 0 0 20px #3205fc66",
        }}
      >
        Projects
      </Typography>

      <Grid container spacing={4}>
        {projects.map((project) => (
          <Grid
            key={project.title}
            size={{
              xs: 12,
              sm: 6,
              md: 6,
            }}
          >
            <ProjectCard
              title={project.title}
              description={project.description}
              image={project.image}
              githubUrl={project.githubUrl}
              demoUrl={project.demoUrl}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default ProjectSection;
