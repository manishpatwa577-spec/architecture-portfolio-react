import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import {
  useState,
  useEffect,
  useContext,
} from "react";

import { AnimatePresence } from "framer-motion";

import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";

import PageTransition from "./components/PageTransition";

import { ThemeContext } from "./context/ThemeContext";

export default function App() {

  const [loading, setLoading] = useState(true);

  const { theme } = useContext(ThemeContext);

  const location = useLocation();

  const dark = theme === "dark";


  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);

  }, []);


  return (

    <div
      className={`min-h-screen transition-colors duration-500 ${
        dark
          ? "bg-black text-white"
          : "bg-white text-black"
      }`}
    >

      {/* Loader */}
      {loading && <Loader />}


      {/* Navbar */}
      <Navbar />


      {/* Animated Pages */}
      <main className="pt-24">

        <AnimatePresence mode="wait">

          <Routes
            location={location}
            key={location.pathname}
          >

            <Route
              path="/"
              element={
                <PageTransition>
                  <Home />
                </PageTransition>
              }
            />


            <Route
              path="/projects"
              element={
                <PageTransition>
                  <Projects />
                </PageTransition>
              }
            />


            <Route
              path="/project/:id"
              element={
                <PageTransition>
                  <ProjectDetails />
                </PageTransition>
              }
            />


            <Route
              path="/about"
              element={
                <PageTransition>
                  <About />
                </PageTransition>
              }
            />


            <Route
              path="/contact"
              element={
                <PageTransition>
                  <Contact />
                </PageTransition>
              }
            />

          </Routes>

        </AnimatePresence>

      </main>


      {/* Footer */}
      <Footer />

    </div>

  );
}