import { experienceData } from "../data/experience";
import ExperienceCard from "../components/ExperienceCard/ExperienceCard";

const Experience = () => {
  return (
    <section
      id="experience"
      className="portfolio-background relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Section Header */}
        <div className="mb-14 text-center sm:mb-16">

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 sm:text-sm">
            Experience
          </p>

          <div className="mx-auto mb-5 h-0.5 w-10 bg-purple-400" />

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            My Professional{" "}
            <span className="bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">
            My experience building modern frontend applications and
            solving real-world business problems.
          </p>

        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute left-0 top-0 hidden h-full w-px bg-linear-to-b from-purple-500 via-blue-500 to-transparent lg:left-1/2 lg:block" />

          <div className="space-y-8 lg:space-y-12">

            {experienceData.map((experience, index) => (
              <div
                key={`${experience.company}-${experience.duration}`}
                className="lg:grid lg:grid-cols-2"
              >
                <div
                  className={
                    index % 2 === 0
                      ? "lg:col-start-1"
                      : "lg:col-start-2"
                  }
                >
                  <ExperienceCard
                    {...experience}
                    position={index % 2 === 0 ? "left" : "right"}
                  />
                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;