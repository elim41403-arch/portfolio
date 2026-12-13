import type { Project } from "../types";
import flashCardApp from "../../public/flashcard_project_screenshot.png"
import meshAI from "../../public/mesh-ai_project_screenshot.png";
import workSpaceHub from "../../public/workspacehub_project_screenshot.png";


export const projects: Project[] = [
    {
        id: "p1",
        name: "Flash Card App",
        description: ["A flash card organizer that accepts JSON to make decks of cards. It includes a carousel mode that allows user to study cards one by one."],
        image: `${flashCardApp}`,
        githubUrl: "https://github.com/elim41403-arch/ai-se_project_flashcards",
        liveUrl: "",
    },
    {
        id: "p2",
        name: "Mesh AI",
        description: ["An AI-powered app that allows users to diposit PDF's into a database and open chatrooms to query information according to the documents that were stored."],
        image: `${meshAI}`,
        githubUrl: "https://github.com/elim41403-arch/ai-se_project_mesh-ai",
        liveUrl: "https://elapp.csproject.org/"
    },
    {
        id: "p3",
        name: "Workspace Hub",
        description: ["Workspace Hub is an interface that organizations can utilize to manage tasks and projects for their company. There are role-based permissions that can be given to members with higher authority."],
        image: `${workSpaceHub}`,
        githubUrl: "https://github.com/elim41403-arch/ai-se_project_workspacehub",
        liveUrl: ""
    }
]