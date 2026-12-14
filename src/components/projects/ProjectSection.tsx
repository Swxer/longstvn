import { Container, Typography, Grid } from "@mui/material";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";
import { sectionTitleSx } from "../../styles/sections";

const ProjectSection = () => {
  return (
    <section id="projects" className="section">
      <Container maxWidth="lg">
        <Typography variant="h2" component="h2" sx={sectionTitleSx}>
          Projects
        </Typography>

        <Grid container spacing={4} sx={{ mt: 2.5 }}>
          {projects.map((project) => (
            <Grid key={project.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <ProjectCard
                title={project.title}
                description={project.description}
                image={project.image}
                githubUrl={project.githubUrl}
                demoUrl={project.demoUrl}
                tags={project.tags}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  );
};

export default ProjectSection;
