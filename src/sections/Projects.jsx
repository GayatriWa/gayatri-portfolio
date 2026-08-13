import { projectsData } from "../data/projects";
import ProjectCard from "../components/ProjectCard/ProjectCard";

const Projects = () => {
  return (
    <section
      id="projects"
      className="portfolio-background relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-12 text-center sm:mb-16">

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 sm:text-sm">
            Projects
          </p>

          <div className="mx-auto mb-5 h-[2px] w-10 bg-purple-400" />

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Work
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">
            A selection of applications and dashboards I've built using
            modern frontend and full-stack technologies.
          </p>

        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.title}
              {...project}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;