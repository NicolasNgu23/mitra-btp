import ProjectRow from "@/components/ProjectRow";
import type { Project } from "@/data/projects";

export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-12 md:gap-8">
      {projects.map((project) => (
        <ProjectRow key={project.title} project={project} />
      ))}
    </ul>
  );
}
