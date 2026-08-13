import { aboutData } from "../data/about";
import Button from "../components/Button/Button";
import aboutImage from "../assets/images/about.png";


const About = () => {
  return (
    <section
      id="about"
      className="portfolio-background relative overflow-hidden px-6 py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            About
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            {aboutData.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400">
            {aboutData.subtitle}
          </p>
        </div>

        {/* Content */}
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* About Image */}
          <div className="flex justify-center">
            <img
              src={aboutImage}
              alt="Developer workspace"
              className="w-full max-w-xl object-contain"
            />
          </div>

          {/* About Content */}
          <div>

            <p className="text-sm font-medium uppercase tracking-[0.2em] text-purple-400">
              Who I am
            </p>

            <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              A little about me
            </h3>

            <div className="mt-6 space-y-5">
              {aboutData.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-8 text-gray-300"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Skills */}
            <div className="mt-8">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-300">
                What I work with
              </h4>

              <div className="flex flex-wrap gap-3">
                {aboutData.strengths.map((strength) => (
                  <span
                    key={strength}
                    className="rounded-full border border-purple-400/20 bg-purple-500/5 px-4 py-2 text-sm text-gray-300 transition hover:border-purple-400/50 hover:bg-purple-500/10"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            </div>

            {/* Resume */}
            <div className="mt-9">
              <Button
                label={aboutData.resumeButton.label}
                href={aboutData.resumeButton.href}
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;