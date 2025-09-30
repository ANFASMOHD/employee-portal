import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const links = !token
    ? [
        { name: "Register", path: "/register" },
        { name: "Login", path: "/login" },
      ]
    : [
        { name: "Departments", path: "/departments" },
        { name: "Add Dept", path: "/add-department" },
      ];

  return (
    <nav className="bg-gray-900 text-gray-100 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <h1 className="font-bold text-2xl text-gray-100 tracking-wide">
            Employee Portal
          </h1>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-4">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-amber-500 text-white"
                      : "hover:bg-amber-500 hover:text-gray-900"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            {token && (
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Logout
              </button>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="focus:outline-none text-amber-500 font-bold text-2xl"
            >
              {menuOpen ? "✖" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-gray-900 mt-2 rounded-lg shadow-lg">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-amber-500 text-white"
                      : "hover:bg-amber-500 hover:text-gray-900"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            {token && (
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="block w-full text-left bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-sm font-medium rounded-b-md transition-colors duration-200"
              >
                Logout
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
