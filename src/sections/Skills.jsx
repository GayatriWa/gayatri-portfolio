import {
  skillsData,
  coreCompetencies,
} from "../data/skills";

import SkillCategory from "../components/SkillCategory/SkillCategory";
import CoreCompetency from "../components/CoreCompetency/CoreCompetency";

const Skills = () => {
  return (
    <section
      id="skills"
      className="portfolio-background relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-12 text-center sm:mb-16">

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 sm:text-sm">
            My Skills
          </p>

          <div className="mx-auto mb-5 h-[2px] w-10 bg-purple-400" />

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Skills &{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8 lg:text-lg">
            A comprehensive toolkit of technologies and tools I use to build
            modern, scalable and efficient web applications.
          </p>

        </div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {skillsData.map((category) => (
            <SkillCategory
              key={category.title}
              title={category.title}
              icon={category.icon}
              color={category.color}
              skills={category.skills}
            />
          ))}
        </div>

        {/* Core Competencies */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-purple-500/20 bg-black/20 backdrop-blur-sm">

          {/* Heading */}
          <div className="px-5 pt-6 sm:px-7 sm:pt-7">
            <h3 className="text-lg font-semibold text-purple-400 sm:text-xl">
              Core Competencies
            </h3>

            <div className="mt-3 h-[2px] w-10 bg-purple-400" />
          </div>

          {/* Competencies */}
          <div className="mt-4 grid grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-3 xl:grid-cols-6 xl:divide-y-0">
            {coreCompetencies.map((competency) => (
              <CoreCompetency
                key={competency.title}
                title={competency.title}
                icon={competency.icon}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;