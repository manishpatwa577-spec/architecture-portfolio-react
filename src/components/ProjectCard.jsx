import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <Link to={`/project/${project.id}`}>
      <motion.div
        whileHover={{ y: -10 }}
        className="group cursor-pointer"
      >
        <div className="overflow-hidden rounded-3xl">
          <img
            src={project.image}
            alt={project.title}
            className="
              w-full
              h-[420px]
              object-cover
              transition-all
              duration-700
              group-hover:scale-105
            "
          />
        </div>

        <div className="pt-5 px-1">
  <p
    className="
      uppercase
      tracking-[3px]
      text-xs
      text-gray-400
      font-medium
      mb-2
    "
  >
    {project.category}
  </p>

  <h2
    className="
      text-3xl
      font-bold
      leading-tight
      text-black
    "
  >
    {project.title}
  </h2>
</div>  
      </motion.div>
    </Link>
  );
}