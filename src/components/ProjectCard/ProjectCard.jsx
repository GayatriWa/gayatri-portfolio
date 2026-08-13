const ProjectCard = ({
  title,
  category,
  image,
  description,
  technologies,
  liveUrl,
  githubUrl,
}) => {
  return (
    <article className="group overflow-hidden rounded-2xl border border-purple-500/20 bg-black/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-400/40">

      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-[#08051a] sm:h-56">
        <img
          src={image}
          alt={`${title} project preview`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent opacity-70" />

        {/* Category */}
        <span className="absolute left-4 top-4 rounded-full border border-purple-400/30 bg-[#030014]/80 px-3 py-1 text-xs font-medium text-purple-300 backdrop-blur-md">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">

        <h3 className="text-xl font-semibold text-white sm:text-2xl">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-gray-400 sm:mt-4 sm:leading-7">
          {description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-gray-300"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">

          {liveUrl && liveUrl !== "#" && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-5 py-2.5 text-sm font-medium text-white transition hover:scale-105"
            >
              Live Demo
            </a>
          )}

          {githubUrl && githubUrl !== "#" && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-purple-400/30 px-5 py-2.5 text-sm font-medium text-purple-300 transition hover:bg-purple-500/10"
            >
              GitHub
            </a>
          )}

        </div>

      </div>
    </article>
  );
};

export default ProjectCard;