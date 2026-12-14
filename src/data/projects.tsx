import AssaultCube from "../images/project/AssaultCubeTrainer.webp";
import LoopMania from "../images/project/loopmania.webp";
import InstaCook from "../images/project/recipe.webp";
import HamsterHealth from "../images/project/hamsterhealth.webp";
import Transcriber from "../images/project/transcriber2.webp";
import SnakeSSH from "../images/project/snake2.webp";
import FactoryReset from "../images/project/FactoryReset.webp";

export interface Project {
  title: string;
  description: string;
  image: string;
  githubUrl: string;
  demoUrl?: string;
  tags: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Multiplayer CLI Snake Game",
    description:
      "Real-time multiplayer Snake game that runs directly in your terminal via SSH. Built with C#, .NET, and SignalR. All deployed on GCP.",
    image: SnakeSSH,
    githubUrl: "https://github.com/Swxer/Multiplayer-CLI-Snake",
    tags: ["C#", ".NET", "SignalR", "GCP"],
    featured: true,
  },
  {
    title: "Instacook",
    description:
      "Full-stack recipe sharing platform allowing users to search, share, and manage recipes, complete with a personalised feed and bookmarking features.",
    image: InstaCook,
    githubUrl: "https://github.com/Swxer/Instacook",
    demoUrl: "https://instacook-app.netlify.app/",
    tags: ["React", "TypeScript", "GraphQL", "Node.js"],
    featured: true,
  },
  {
    title: "Guitar Tab Transcriber",
    description:
      "A full-stack tool that processes an audio file, detects its melody with Spotify's Basic Pitch model, and converts it into readable ASCII guitar tablature.",
    image: Transcriber,
    githubUrl: "https://github.com/Swxer/guitar-tab-transcriber",
    demoUrl: "https://guitar-tab-transcriber.netlify.app/",
    tags: ["Python", "TypeScript", "Basic Pitch"],
  },
  {
    title: "Factory Reset",
    description:
      "2D top-down shooter made with C# and Unity. Features dynamic enemy AI, a variety of weapons, and player upgrades.",
    image: FactoryReset,
    githubUrl: "https://github.com/Brownie-Dog/factory-reset",
    demoUrl: "https://browniedog-corp.itch.io/factory-reset",
    tags: ["C#", "Unity", "ShaderLab"],
  },
  {
    title: "Hamster Health",
    description:
      "Hackathon project (ranked top 16 of 75 teams) focused on organization, habit tracking, and user motivation.",
    image: HamsterHealth,
    githubUrl: "https://github.com/Team-Hamsterdam",
    tags: ["Hackathon", "Team project"],
  },
  {
    title: "Loop Mania",
    description:
      "A 2D strategy game featuring cyclical map traversal, automated character movement, and dynamic battle elements.",
    image: LoopMania,
    githubUrl: "https://github.com/Swxer/Loop-Mania",
    tags: ["Java", "Game dev"],
  },
  {
    title: "AssaultCube Trainer",
    description:
      "Runtime memory modification tool for real-time memory manipulation and advanced in-game functionality.",
    image: AssaultCube,
    githubUrl: "https://github.com/Swxer/AssaultCube-v1.2.0.2-Trainer",
    tags: ["C#", "Memory"],
  },
];
