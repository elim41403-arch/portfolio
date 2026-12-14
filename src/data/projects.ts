import type { Project } from "../types";
import flashCardApp from "../../public/flashcard_project_screenshot.png";
import meshAI from "../../public/mesh-ai_project_screenshot.png";
import workSpaceHub from "../../public/workspacehub_project_screenshot.png";

export const projects: Project[] = [
  {
    id: "p1",
    name: "Flashcard App",
    description: [
      "A flashcard organizer that accepts JSON to create decks of cards. It includes a carousel mode that allows users to study cards one by one.",
    ],
    image: `${flashCardApp}`,
    githubUrl: "https://github.com/elim41403-arch/ai-se_project_flashcards",
    liveUrl: "https://elflashcardapp.netlify.app",
  },
  {
    id: "p2",
    name: "Mesh AI",
    description: [
      "An AI-powered app that allows users to deposit PDFs into a database and open chat rooms to query information based on the stored documents.",
    ],
    image: `${meshAI}`,
    githubUrl: "https://github.com/elim41403-arch/ai-se_project_mesh-ai",
    liveUrl: "https://elapp.csproject.org/",
  },
  {
    id: "p3",
    name: "Workspace Hub",
    description: [
      "Workspace Hub is an interface that organizations can utilize to manage tasks and projects for their company. There are role-based permissions that can be given to members with higher authority.",
    ],
    image: `${workSpaceHub}`,
    githubUrl: "https://github.com/elim41403-arch/ai-se_project_workspacehub",
    liveUrl: "https://ai-se-project-workspacehub-kc7e.vercel.app",
  },
];
