import { useState, useContext } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeContext } from "../context/ThemeContext";

const links = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Projects",
    path: "/projects",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { theme, toggleTheme } = useContext(ThemeContext);

  const dark = theme === "dark";

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md border-b transition-all duration-300
        ${
          dark
            ? "bg-black/70 border-white/10 text-white"
            : "bg-white/80 border-black/10 text-black"
        }`}
      >
        <div className="max-w-7xl mx-auto h-20 px-6 lg:px-10 flex items-center justify-between">

          {/* Logo */}
          <NavLink
            to="/"
            className="text-2xl font-bold tracking-wider"
          >
            STUDIO
            <span className={dark ? "text-gray-400" : "text-gray-500"}>
              X
            </span>
          </NavLink>


          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-10">

            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `relative text-sm uppercase tracking-widest 
                  after:absolute after:left-0 after:-bottom-2 
                  after:h-[1px] after:transition-all
                  ${
                    dark
                      ? "after:bg-white"
                      : "after:bg-black"
                  }
                  ${
                    isActive
                      ? "after:w-full"
                      : "after:w-0 hover:after:w-full"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

          </nav>


          {/* Right Side */}
          <div className="flex items-center gap-4">

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className={`p-3 rounded-full transition
              ${
                dark
                  ? "bg-white/10 hover:bg-white/20"
                  : "bg-black/10 hover:bg-black/20"
              }`}
            >
              {dark ? <FaSun /> : <FaMoon />}
            </button>


            {/* Contact Button */}
            <button
              className={`hidden md:block px-6 py-3 text-xs tracking-widest uppercase transition
              ${
                dark
                  ? "bg-white text-black hover:bg-gray-200"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              Get In Touch
            </button>


            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen(true)}
              className="md:hidden text-xl"
            >
              <FaBars />
            </button>

          </div>
        </div>
      </header>


      {/* Mobile Menu */}
      <AnimatePresence>

        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4 }}
            className={`fixed top-0 right-0 w-full h-screen z-[60]
            ${
              dark
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >

            {/* Top */}
            <div className="flex justify-between items-center h-20 px-6 border-b border-gray-500/20">

              <h1 className="font-bold text-2xl">
                STUDIOX
              </h1>


              <button
                onClick={() => setOpen(false)}
                className="text-2xl"
              >
                <FaTimes />
              </button>

            </div>


            {/* Links */}
            <nav className="flex flex-col mt-10">

              {links.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={`text-3xl px-6 py-5 border-b transition
                  ${
                    dark
                      ? "border-white/10 hover:bg-white/10"
                      : "border-black/10 hover:bg-gray-100"
                  }`}
                >
                  {link.name}
                </NavLink>
              ))}

            </nav>

          </motion.div>
        )}

      </AnimatePresence>
    </>
  );
}