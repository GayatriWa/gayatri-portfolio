import { NavLink } from "react-router-dom";
import { navigationItems } from "../../data/navigation";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#030014]/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold tracking-[0.4em] text-white"
        >
          GAYATRI
        </NavLink>

        {/* Navigation */}
        <div className="flex items-center gap-8">
          {navigationItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-purple-400"
                    : "text-gray-300 hover:text-purple-300"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;