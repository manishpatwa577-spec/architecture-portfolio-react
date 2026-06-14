import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="
        fixed 
        inset-0 
        z-[999]
        bg-black 
        flex 
        items-center 
        justify-center
      "
      initial={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: 0.8,
      }}
    >

      <motion.h1
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
        className="
          text-white
          text-6xl
          md:text-8xl
          font-bold
          tracking-widest
        "
      >
        StudioX
      </motion.h1>

    </motion.div>
  );
}
