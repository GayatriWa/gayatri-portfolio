const CoreCompetency = ({ title, icon }) => {
  return (
    <div className="flex min-h-30 flex-col items-center justify-center px-3 py-6 text-center sm:min-h-[130px] sm:px-5">

      <div className="mb-4 flex h-10 items-center justify-center text-2xl text-purple-400 sm:mb-5 sm:text-3xl">
        {icon}
      </div>

      <p className="max-w-37.5 text-xs leading-5 text-gray-200 sm:text-sm sm:leading-6">
        {title}
      </p>

    </div>
  );
};

export default CoreCompetency;