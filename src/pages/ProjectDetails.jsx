import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import projects from "../data/projects";

export default function ProjectDetails() {
  const { id } = useParams();

  const project = projects.find(
    (item) => item.id === Number(id)
  );

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-5xl font-bold">
          Project Not Found
        </h1>
      </div>
    );
  }

  return (
    <section className="pt-20">

      {/* Hero Image */}
      <motion.div
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{duration:1}}
        className="h-screen overflow-hidden"
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </motion.div>


      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-20">


        <motion.h1
          initial={{y:50, opacity:0}}
          whileInView={{y:0, opacity:1}}
          className="text-6xl font-bold mb-8"
        >
          {project.title}
        </motion.h1>


        {/* Info */}
        <div className="grid md:grid-cols-4 gap-5 mb-16">

          <Info title="Category" value={project.category}/>
          <Info title="Location" value={project.location}/>
          <Info title="Year" value={project.year}/>
          <Info title="Area" value={project.area}/>

        </div>


        {/* Story */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold mb-6">
            Project Story
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            {project.description}
          </p>
        </div>


        {/* Gallery */}
        <div className="grid md:grid-cols-3 gap-6 mt-20">

          {
            project.gallery.map((image,index)=>(

              <motion.img
                key={index}
                whileHover={{scale:1.05}}
                src={image}
                className="rounded-3xl h-80 w-full object-cover"
              />

            ))
          }

        </div>


      </div>

    </section>
  );
}


function Info({title, value}) {
  return (
    <div className="border p-6 rounded-3xl">

      <p className="text-gray-500 mb-2">
        {title}
      </p>

      <h3 className="text-xl font-bold">
        {value}
      </h3>

    </div>
  );
}
