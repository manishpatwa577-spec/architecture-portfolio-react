import { motion } from "framer-motion";
import { Link } from "react-router-dom";


export default function ProjectCard({ project }) {
  return (
<Link to={`/project/${project.id}`}>

  <motion.div
    whileHover={{ y:-10 }}
    className="group overflow-hidden rounded-3xl cursor-pointer"
  >

    <div className="overflow-hidden">

      <img
        src={project.image}
        alt={project.title}
        className="
          w-full h-[450px]
          object-cover
          group-hover:scale-110
          transition duration-700
        "
      />

    </div>


    <div className="mt-5">

      <p className="uppercase text-sm text-gray-500">
        {project.category}
      </p>


      <h2 className="text-2xl font-semibold mt-2">
        {project.title}
      </h2>

    </div>

  </motion.div>

</Link>
);
}
