// src/features/skills/utils/skillsData.ts
import { SkillCategory } from "../types";

export function skillsData(): SkillCategory[] {
  return [
    {
      id: "cloud-devops",
      title: "Cloud & DevOps",
      skills: [
        "Google Cloud (Associate Cloud Engineer)",
        "Terraform",
        "Ansible",
        "Docker",
        "Docker Compose",
        "GitHub Actions (CI/CD)",
        "Cloudflare",
        "Git",
      ],
    },
    {
      id: "ai-engineering",
      title: "AI-assisted Engineering",
      skills: [
        "Claude Code",
        "OpenCode",
        "Agent harness",
        "Custom agent skills",
        "Shared agent instructions (AGENTS.md)",
      ],
    },
    {
      id: "languages",
      title: "Languages & Databases",
      skills: [
        "Python",
        "TypeScript",
        "JavaScript",
        "SQL (Postgres, SQLite)",
        "Java",
        "Rust (learning)",
        "HTML5 / CSS3",
      ],
    },
    {
      id: "frameworks",
      title: "Frameworks & Libraries",
      skills: [
        "FastAPI",
        "React",
        "Vue 3",
        "Node.js",
        "Spring Boot",
        "asyncio",
        "SQLAlchemy",
        "Qt (PySide6)",
        "QML",
        "Zustand",
        "Pinia",
      ],
    },
    {
      id: "operations",
      title: "Operations",
      skills: ["GNU/Linux", "Bash Scripting", "IBM AIX", "Incident management"],
    },
    {
      id: "tools",
      title: "Dev Tools",
      skills: ["Neovim", "VS Code", "Vim", "PyCharm", "Eclipse"],
    },
  ];
}
