import { homeData } from "../data/home";
import Button from "../components/Button/Button";
import heroImage from "../assets/images/hero-developer.png";

const Home = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#030014]"
    >
      {/* Background Glow */}
      <div className="absolute left-0 top-1/4 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-6 pt-24 pb-12 lg:grid-cols-2">

        {/* Left Content */}
        <div className="z-10">

          <p className="text-2xl font-medium text-purple-400">
            {homeData.greeting}
          </p>

          <h1 className="mt-3 text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {homeData.name}
            </span>
          </h1>

          <h2 className="mt-4 text-4xl font-bold text-white">
            {homeData.role}
          </h2>

          {/* Technologies */}
          <div className="mt-8 flex flex-wrap items-center gap-4 text-xl">
            {homeData.technologies.map((technology, index) => (
              <div key={technology} className="flex items-center gap-4">

                <span
                  className={
                    index === 0
                      ? "text-cyan-400"
                      : index === 1
                      ? "text-purple-400"
                      : "text-blue-400"
                  }
                >
                  {technology}
                </span>

                {index < homeData.technologies.length - 1 && (
                  <span className="text-gray-400">•</span>
                )}

              </div>
            ))}
          </div>

          {/* Description */}
          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-300">
            {homeData.description}
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            {homeData.buttons.map((button) => (
              <Button
                key={button.label}
                label={button.label}
                href={button.href}
                variant={button.variant}
              />
            ))}
          </div>

        </div>

        {/* Right Image */}
        <div className="relative flex justify-center lg:justify-end">

          <div className="absolute h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />

          <img
            src={heroImage}
            alt="Developer working on a laptop"
            className="relative z-10 w-full max-w-xl object-contain"
          />

        </div>

      </div>
    </section>
  );
};

export default Home;