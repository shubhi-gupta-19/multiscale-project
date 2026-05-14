import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-[#134e4a] shadow-md z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-8 py-3">
        {/* Logo / Title */}
        <div className="text-white text-lg font-semibold tracking-wide">
          Energy Stress Analyzer
        </div>

        {/* Links */}
        <div className="flex flex-1 justify-evenly text-white font-medium">
          <Link
            to="/"
            className="hover:text-[#2dd4bf] transition-colors duration-200"
          >
            Home
          </Link>

          <Link
            to="/dataset"
            className="hover:text-[#2dd4bf] transition-colors duration-200"
          >
            Dataset
          </Link>

          <Link
            to="/Impact"
            className="hover:text-[#2dd4bf] transition-colors duration-200"
          >
            Impact
          </Link>

          <Link
            to="/insight"
            className="hover:text-[#2dd4bf] transition-colors duration-200"
          >
            Insights
          </Link>

          <Link
            to="/alert"
            className="hover:text-[#2dd4bf] transition-colors duration-200"
          >
            Predict
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
