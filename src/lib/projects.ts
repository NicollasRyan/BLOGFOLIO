import { Project } from "@/types/projects";

export const projects: Project[] = [
  {
    title: "Analytics Dashboard",
    description: "Interface focada em performance e visualização de dados.",
    image: "/images/project1.jpg",
    stack: ["Next.js", "TypeScript"],
    impact: "+40% performance",
  },
  {
    title: "E-commerce Platform",
    description: "Experiência otimizada para conversão.",
    image: "/images/project2.jpg",
    stack: ["React", "Tailwind"],
    impact: "+25% conversion",
  },
  {
    title: "Finance App",
    description: "Controle financeiro com UX simplificada.",
    image: "/images/project3.jpg",
    stack: ["Next.js", "Zustand"],
    impact: "-30% load time",
  }
]