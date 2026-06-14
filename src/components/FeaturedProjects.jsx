import { motion } from "framer-motion";

const projects = [
  {
    title: "The Onyx Residence",
    category: "Interior Design • 2024",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },

  {
    title: "Modern Glass Villa",
    category: "Luxury Architecture • 2023",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },

  {
    title: "Urban Workspace",
    category: "Commercial Design • 2024",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
  },
];


export default function FeaturedProjects() {
  return (
    <section className="py-24 px-6 lg:px-10 bg-white">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity:0, y:50 }}
          whileInView={{ opacity:1, y:0 }}
          transition={{ duration:0.8 }}
          viewport={{ once:true }}
          className="mb-16"
        >
          <p className="uppercase tracking-[6px] text-gray-500 mb-4">
            Selected Works
          </p>

          <h2 className="text-5xl md:text-7xl font-bold">
            Featured
            <br />
            Projects
          </h2>
        </motion.div>


        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-6">

          {projects.map((project,index)=>(
            
            <motion.div
              key={index}
              initial={{opacity:0, y:80}}
              whileInView={{opacity:1,y:0}}
              transition={{
                duration:0.7,
                delay:index*0.2
              }}
              viewport={{once:true}}
              className={`
                group
                relative
                overflow-hidden
                rounded-3xl
                cursor-pointer
                ${
                  index === 0
                  ? "md:row-span-2 h-[700px]"
                  : "h-[340px]"
                }
              `}
            >

              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="
                  w-full
                  h-full
                  object-cover
                  group-hover:scale-110
                  transition
                  duration-700
                "
              />


              {/* Overlay */}
              <div className="
                absolute
                inset-0
                bg-gradient-to-t
                from-black/80
                to-transparent
              ">


                <div className="
                  absolute
                  bottom-8
                  left-8
                  text-white
                ">

                  <p className="uppercase text-sm tracking-widest">
                    {project.category}
                  </p>

                  <h3 className="
                    text-3xl
                    font-bold
                    mt-3
                  ">
                    {project.title}
                  </h3>


                  <button className="
                    mt-5
                    border
                    px-5
                    py-2
                    uppercase
                    text-xs
                    tracking-widest
                    hover:bg-white
                    hover:text-black
                    transition
                  ">
                    View Project →
                  </button>


                </div>


              </div>

            </motion.div>

          ))}

        </div>


      </div>

    </section>
  );
}