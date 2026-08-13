const colorStyles = {
  purple: {
    border: "border-purple-500/30",
    icon: "text-purple-400",
    title: "text-purple-400",
    bullet: "text-purple-400",
  },

  blue: {
    border: "border-blue-500/30",
    icon: "text-blue-400",
    title: "text-blue-400",
    bullet: "text-blue-400",
  },

  green: {
    border: "border-green-500/30",
    icon: "text-green-400",
    title: "text-green-400",
    bullet: "text-green-400",
  },
};

const SkillCategory = ({ title, icon, color, skills }) => {
  const styles = colorStyles[color] || colorStyles.purple;

  return (
    <div
      className={`group rounded-2xl border ${styles.border} bg-black/20 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/3 sm:p-6 lg:p-7`}
    >
      {/* Header */}
      <div className="flex items-center gap-4 sm:gap-5">

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center text-2xl sm:h-14 sm:w-14 sm:text-3xl ${styles.icon}`}
        >
          {icon}
        </div>

        <div>
          <h3
            className={`text-xl font-semibold sm:text-2xl ${styles.title}`}
          >
            {title}
          </h3>

          <div
            className={`mt-2 h-0.5 w-10 sm:mt-3 sm:w-12 ${
              styles.title.replace("text-", "bg-")
            }`}
          />
        </div>

      </div>

      {/* Skills */}
      <ul className="mt-6 space-y-3 sm:mt-7 sm:space-y-4">
        {skills.map((skill) => (
          <li
            key={skill}
            className="flex items-center gap-3 text-sm text-gray-200 sm:gap-4 sm:text-base"
          >
            <span className={`text-lg ${styles.bullet}`}>
              •
            </span>

            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SkillCategory;