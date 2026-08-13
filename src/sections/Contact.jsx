import { contactData } from "../data/contact";
import ContactForm from "../components/ContactForm/ContactForm";

const Contact = () => {
  return (
    <section
      id="contact"
      className="portfolio-background relative overflow-hidden px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="mb-12 text-center sm:mb-16">

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-purple-400 sm:text-sm">
            Contact
          </p>

          <div className="mx-auto mb-5 h-[2px] w-10 bg-purple-400" />

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Let's{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Connect
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base sm:leading-8">
            {contactData.subtitle}
          </p>

        </div>

        {/* Contact Content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Content */}
          <div>

            <p className="text-sm font-medium uppercase tracking-[0.2em] text-purple-400">
              Get in touch
            </p>

            <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              {contactData.title}
            </h3>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-400">
              Whether you have a project in mind, a job opportunity, or just
              want to connect, feel free to reach out.
            </p>

            {/* Email */}
            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                Email
              </p>

              <a
                href={`mailto:${contactData.email}`}
                className="mt-2 inline-block text-base text-purple-300 transition hover:text-purple-200"
              >
                {contactData.email}
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap gap-3">
              {contactData.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-purple-400/20 bg-purple-500/5 px-5 py-2.5 text-sm font-medium text-gray-300 transition hover:border-purple-400/50 hover:bg-purple-500/10 hover:text-white"
                >
                  {social.name}
                </a>
              ))}
            </div>

          </div>

          {/* Right Form */}
          <ContactForm formData={contactData.form} />

        </div>

      </div>
    </section>
  );
};

export default Contact;