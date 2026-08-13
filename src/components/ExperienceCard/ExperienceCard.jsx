const ExperienceCard = ({
  company,
  role,
  duration,
  project,
  technologies,
  responsibilities,
  position,
}) => {
  return (
    <div
      className={`relative ${
        position === "left"
          ? "lg:pr-16"
          : "lg:pl-16"
      }`}
    >
      {/* Timeline Dot */}
      <div className="absolute left-0 top-8 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[#030014] bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.8)] lg:block" />

      {/* Card */}
      <div className="rounded-2xl border border-purple-500/20 bg-black/20 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/40 hover:bg-white/[0.03] sm:p-7">

        {/* Company + Duration */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-2xl font-bold text-white">
            {company}
          </h3>

          <span className="w-fit rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
            {duration}
          </span>
        </div>

        {/* Role */}
        <p className="mt-2 text-base font-medium text-purple-400">
          {role}
        </p>

        {/* Project */}
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
            Project
          </p>

          <h4 className="mt-2 text-lg font-semibold text-white">
            {project}
          </h4>
        </div>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-blue-400/20 bg-blue-500/5 px-3 py-1 text-xs text-blue-300"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Responsibilities */}
        <ul className="mt-6 space-y-3">
          {responsibilities.map((responsibility) => (
            <li
              key={responsibility}
              className="flex gap-3 text-sm leading-6 text-gray-400"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />

              <span>{responsibility}</span>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default ExperienceCard;