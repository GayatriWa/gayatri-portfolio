import { footerData } from "../../data/footer";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#030014] px-6 py-12">

      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          {/* Brand */}
          <div className="text-center md:text-left">

            <h2 className="text-2xl font-bold tracking-[0.3em] text-white">
              {footerData.name}
            </h2>

            <p className="mt-2 text-sm text-purple-400">
              {footerData.role}
            </p>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
              {footerData.description}
            </p>

          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3">

            {/* Resume */}
            <a
              href={footerData.resume.href}
              className="rounded-full bg-gradient-to-r from-purple-500 to-blue-500 px-5 py-2.5 text-sm font-medium text-white transition hover:scale-105"
            >
              {footerData.resume.label}
            </a>

            {/* Social Links */}
            {footerData.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-gray-300 transition hover:border-purple-400/40 hover:bg-purple-500/10 hover:text-white"
              >
                {social.name}
              </a>
            ))}

          </div>

        </div>

        {/* Divider */}
        <div className="my-8 h-px bg-white/10" />

        {/* Copyright */}
        <div className="text-center">

          <p className="text-xs text-gray-500 sm:text-sm">
            © {new Date().getFullYear()} {footerData.copyright}.
            All rights reserved.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;