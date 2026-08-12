const Button = ({ label, href, variant = "primary" }) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-7 py-3 font-medium transition-all duration-300";

  const variants = {
    primary:
      "bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25",

    secondary:
      "border border-purple-400/50 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400",
  };

  return (
    <a
      href={href}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {label}
    </a>
  );
};

export default Button;