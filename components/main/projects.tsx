import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="
      flex
      flex-col
      items-center
      justify-center
      py-20
      px-8
      "
    >

      <h1
      className="
      text-[40px]
      font-semibold
      text-transparent
      bg-clip-text
      bg-gradient-to-r
      from-purple-500
      to-cyan-500
      py-10
      "
      >
        🚀 Featured Missions
      </h1>


      <div
      className="
      grid
      md:grid-cols-2
      gap-10
      w-full
      max-w-7xl
      "
      >

      {
        PROJECTS.map((project)=>(
          <ProjectCard

          key={project.title}

          {...project}

          />
        ))
      }

      </div>


    </section>
  );
};
