import html5 from "../assets/icons/html5.svg";
import css3 from "../assets/icons/css3.svg";
import javascript from "../assets/icons/javascript.svg";
import typescript from "../assets/icons/typescript.svg";
import nodejs from "../assets/icons/nodejs.svg";
import react from "../assets/icons/react.svg";
import bootstrap from "../assets/icons/bootstrap.svg";
import materialui from "../assets/icons/materialui.svg";
import tailwindcss from "../assets/icons/tailwindcss.svg";
import python from "../assets/icons/python.svg";
import java from "../assets/icons/java.svg";
import csharp from "../assets/icons/csharp.svg";
import git from "../assets/icons/git.svg";
import docker from "../assets/icons/docker.svg";
import terraform from "../assets/icons/terraform.svg";

export type TechCategory = "Frontend" | "Backend" | "Tools & Infra";

export interface TechSkill {
  name: string;
  icon: string;
  category: TechCategory;
  /** Highlighted as something I reach for first. */
  core?: boolean;
}

export const techCategories: TechCategory[] = [
  "Frontend",
  "Backend",
  "Tools & Infra",
];

export const techSkills: TechSkill[] = [
  { name: "React", icon: react, category: "Frontend", core: true },
  { name: "TypeScript", icon: typescript, category: "Frontend", core: true },
  { name: "JavaScript", icon: javascript, category: "Frontend" },
  { name: "HTML", icon: html5, category: "Frontend" },
  { name: "CSS", icon: css3, category: "Frontend" },
  { name: "Material UI", icon: materialui, category: "Frontend" },
  { name: "Tailwind CSS", icon: tailwindcss, category: "Frontend" },
  { name: "Bootstrap", icon: bootstrap, category: "Frontend" },
  { name: "Node.js", icon: nodejs, category: "Backend", core: true },
  { name: "C#", icon: csharp, category: "Backend", core: true },
  { name: "Python", icon: python, category: "Backend" },
  { name: "Java", icon: java, category: "Backend" },
  { name: "Git", icon: git, category: "Tools & Infra" },
  { name: "Docker", icon: docker, category: "Tools & Infra" },
  { name: "Terraform", icon: terraform, category: "Tools & Infra" },
];
