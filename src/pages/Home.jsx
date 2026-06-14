import { motion } from "framer-motion";
import FeaturedProjects from "../components/FeaturedProjects";



export default function Home() {
  return (
    <section className="min-h-screen bg-white text-black overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-40 pb-20">

        {/* Top Label */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="uppercase tracking-[8px] text-sm text-gray-500 mb-8"
        >
          Architecture & Interior Studio
        </motion.p>


        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.2,
          }}
          className="
            text-6xl
            md:text-8xl
            lg:text-[110px]
            font-bold
            leading-none
            tracking-tight
          "
        >
          Crafting <br />
          Timeless <br />
          Spaces
        </motion.h1>


        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.4,
          }}
          className="
            mt-10
            max-w-2xl
            text-lg
            text-gray-600
            leading-relaxed
          "
        >
          We create modern architecture, premium interiors,
          and extraordinary living experiences that combine
          innovation, elegance, and timeless design.
        </motion.p>


        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.6,
          }}
          className="mt-10 flex flex-wrap gap-4"
        >

          <button className="
            bg-black
            text-white
            px-8
            py-4
            uppercase
            text-sm
            tracking-widest
            hover:bg-gray-800
            transition
          ">
            Explore Projects
          </button>


          <button className="
            border
            border-black
            px-8
            py-4
            uppercase
            text-sm
            tracking-widest
            hover:bg-black
            hover:text-white
            transition
          ">
            Our Studio
          </button>

        </motion.div>


        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.8,
          }}
          className="
            grid
            grid-cols-2
            md:grid-cols-4
            gap-6
            mt-20
          "
        >

          <Stat number="120+" title="Projects Completed" />
          <Stat number="15+" title="Years Experience" />
          <Stat number="30+" title="Awards Received" />
          <Stat number="50+" title="Expert Designers" />

        </motion.div>

      </div>
      <FeaturedProjects />
    </section>
  );
}


/* Small Reusable Card */
function Stat({ number, title }) {
  return (
    <div className="
      border
      border-gray-200
      p-6
      hover:bg-black
      hover:text-white
      transition
      duration-500
    ">
      <h2 className="text-4xl font-bold">
        {number}
      </h2>

      <p className="mt-3 text-sm uppercase tracking-wider">
        {title}
      </p>
    </div>
  );
}