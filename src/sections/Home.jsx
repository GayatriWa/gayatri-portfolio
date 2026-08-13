import { homeData } from "../data/home";
import Button from "../components/Button/Button";
import heroImage from "../assets/images/hero-developer.png";

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden"
    >
      {/* Background Image */}
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-20">
        <div className="w-full lg:w-[52%]">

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

          <div className="mt-8 flex flex-wrap items-center gap-4 text-xl">
            {homeData.technologies.map((technology, index) => (
              <div
                key={technology}
                className="flex items-center gap-4"
              >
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
                  <span className="text-gray-400">
                    •
                  </span>
                )}
              </div>
            ))}
          </div>

          <p className="mt-7 max-w-xl text-lg leading-8 text-gray-300">
            {homeData.description}
          </p>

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
      </div>
    </section>
  );
};

export default Home;