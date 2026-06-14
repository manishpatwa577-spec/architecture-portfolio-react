import { useContext } from "react";
import {
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaArrowUp,
} from "react-icons/fa";

import { ThemeContext } from "../context/ThemeContext";

export default function Footer() {
  const { theme } = useContext(ThemeContext);

  const dark = theme === "dark";

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className={`mt-20 border-t transition-all duration-500 ${
        dark
          ? "bg-black border-white/10 text-white"
          : "bg-white border-black/10 text-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold tracking-wider">
              STUDIO
              <span className="text-gray-500">
                X
              </span>
            </h2>

            <p className="mt-4 max-w-sm text-gray-500">
              Creating modern digital experiences,
              beautiful interfaces and premium web products.
            </p>
          </div>


          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4 uppercase">
              Navigation
            </h3>

            <div className="space-y-3 text-gray-500">
              <p>Home</p>
              <p>Projects</p>
              <p>About</p>
              <p>Contact</p>
            </div>
          </div>


          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4 uppercase">
              Connect
            </h3>

            <div className="flex gap-4 text-xl">

              <button className="hover:scale-125 transition">
                <FaGithub />
              </button>

              <button className="hover:scale-125 transition">
                <FaLinkedin />
              </button>

              <button className="hover:scale-125 transition">
                <FaInstagram />
              </button>

            </div>
          </div>

        </div>


        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-500/20 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-gray-500">
            © 2025 StudioX. All Rights Reserved.
          </p>


          {/* Back to Top */}
          <button
            onClick={scrollTop}
            className={`p-3 rounded-full transition hover:scale-110 ${
              dark
                ? "bg-white text-black"
                : "bg-black text-white"
            }`}
          >
            <FaArrowUp />
          </button>

        </div>

      </div>
    </footer>
  );
}