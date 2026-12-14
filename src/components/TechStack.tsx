import { Box, Typography } from "@mui/material";
import {
  techCategories,
  techSkills,
  type TechCategory,
} from "../data/techStacks";
import { sectionLedeSx, sectionTitleSx } from "../styles/sections";

const TechStack = () => {
  return (
    <section id="stack" className="section">
      <Box className="section__inner">
        <Typography variant="h2" component="h2" sx={sectionTitleSx}>
          Technology Stack
        </Typography>
        <Typography variant="body1" component="p" sx={sectionLedeSx}>
          The tools I reach for most, grouped by where they sit in a project.
        </Typography>

        <div className="tech-grid">
          {techCategories.map((category: TechCategory) => (
            <div className="tech-group" key={category}>
              <h3 className="tech-group__label">{category}</h3>

              <ul className="tech-group__items">
                {techSkills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <li
                      className={`tech-tile${skill.core ? " is-core" : ""}`}
                      key={skill.name}
                    >
                      <img
                        className="tech-tile__icon"
                        src={skill.icon}
                        alt=""
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="tech-tile__name">{skill.name}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </Box>
    </section>
  );
};

export default TechStack;
