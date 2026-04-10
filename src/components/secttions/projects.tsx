import { Project } from "@/types/projects";
import { Container } from "../editorial/Container";
import { projects } from "@/lib/projects";

type Props = {
  project: Project;
  large?: boolean;
};

function ProjectItem({ project, large = false }: Props) {
  console.log(project, "<=");
  return (
    <div className="group cursor-pointer">
      <div className="overflow-hidden">
        <img
          src={project.image}
          className={`
            w-full object-cover transition duration-500 group-hover:scale-105
            ${large ? "h-[500px]" : "h-[280px]"}
          `}
        />
      </div>

      <h3 className={`mt-4 font-serif ${large ? "text-3xl" : "text-xl"}`}>
        {project.title}
      </h3>

      <p className="text-sm text-gray-500 mt-1">{project.description}</p>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-32">
      <Container>
        <h2 className="text-4xl font-serif mb-16">Selected Work</h2>

        <div className="grid grid-cols-12 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`
      col-span-12
      ${index === 0 ? "md:col-span-8" : "md:col-span-4"}
    `}
            >
              <ProjectItem project={project} large={index === 0} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
