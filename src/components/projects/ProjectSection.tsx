import { Container, Typography, Grid } from "@mui/material";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";
import { sectionLedeSx, sectionTitleSx } from "../../styles/sections";

const ProjectSection = () => {
  return (
    <section id="work" className="section">
      <Container maxWidth="lg">
        <Typography variant="h2" component="h2" sx={sectionTitleSx}>
          Projects
        </Typography>
        <Typography variant="body1" component="p" sx={sectionLedeSx}>
          A few things I&apos;ve built - shipped apps, hackathon experiments,
          and games.
        </Typography>

        <Grid container spacing={3}>
          {projects.map((project) => (
            <Grid key={project.title} size={{ xs: 12, sm: 6 }}>
              <ProjectCard
                title={project.title}
                description={project.description}
                image={project.image}
                githubUrl={project.githubUrl}
                demoUrl={project.demoUrl}
                tags={project.tags}
                featured={project.featured}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </section>
  );
};

export default ProjectSection;
