import "./Projects.css";
import type { Project } from "../../types";
import GitHub from "../../assets/GitHub.svg";
import Live from "../../assets/Live.svg";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className="project-card">
      <img
        className="project-card__image"
        src={project.image}
        alt={`Screenshot of ${project.name}`}
      />
      <div>
        <p className="project-card__name">{project.name}</p>
        <p className="project-card__description">{project.description}</p>
        <nav className="project-card__nav">
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            <img
              src={GitHub}
              alt="GitHub Icon"
              className="project-card__link-icon"
            />
            Code
          </a>
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            <img
              src={Live}
              alt="Livelink Icon"
              className="project-card__link-icon"
            />
            Live
          </a>
        </nav>
      </div>
    </li>
  );
}
