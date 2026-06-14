import { motion } from "framer-motion";

const stats = [
    {
        number: "120+",
        title: "Projects Completed",
    },
    {
        number: "15+",
        title: "Years Experience",
    },
    {
        number: "40+",
        title: "Expert Designers",
    },
    {
        number: "25",
        title: "Global Awards",
    },
];


const team = [
    {
        name: "James Carter",
        role: "Founder & Architect",
        image:
            "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },

    {
        name: "Sophia Lee",
        role: "Interior Designer",
        image:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    },

    {
        name: "Michael Brown",
        role: "Creative Director",
        image:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    },
];


export default function About() {
    return (
        <div className="bg-white text-black">


            {/* Hero */}
            <section className="min-h-screen flex items-center px-8">

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >

                    <p className="
            uppercase
            tracking-[8px]
            text-gray-500
            mb-5
          ">
                        About StudioX
                    </p>


                    <h1 className="
            text-6xl
            md:text-8xl
            font-bold
            leading-none
          ">
                        Designing spaces that inspire the future.
                    </h1>


                </motion.div>

            </section>


            {/* Story */}
            <section className="max-w-6xl mx-auto px-8 py-20">

                <h2 className="text-5xl font-bold mb-10">
                    Our Story
                </h2>


                <p className="
          text-2xl
          text-gray-600
          leading-relaxed
        ">
                    StudioX is an architecture and interior design studio
                    focused on creating timeless spaces where innovation,
                    luxury, and human experience meet.
                </p>

            </section>


            {/* Statistics */}
            <section className="
        bg-black
        text-white
        py-24
      ">

                <div className="
          max-w-6xl
          mx-auto
          px-8
          grid
          md:grid-cols-4
          gap-10
        ">

                    {stats.map((item, index) => (
                        <motion.div
                            key={index}
                            whileHover={{
                                scale: 1.08
                            }}
                            className="text-center"
                        >

                            <h2 className="
                text-6xl
                font-bold
                mb-3
              ">
                                {item.number}
                            </h2>


                            <p className="text-gray-400">
                                {item.title}
                            </p>


                        </motion.div>
                    ))}

                </div>

            </section>


            {/* Philosophy */}
            <section className="
        max-w-6xl
        mx-auto
        px-8
        py-28
      ">


                <h2 className="
          text-5xl
          font-bold
          mb-10
        ">
                    Our Philosophy
                </h2>


                <p className="
          text-xl
          text-gray-600
          leading-loose
        ">

                    We believe architecture is more than buildings.
                    It is emotion, atmosphere, and the connection
                    between people and spaces.

                </p>


            </section>


            {/* Team */}
            <section className="
        px-8
        pb-32
      ">


                <h2 className="
          text-5xl
          font-bold
          mb-16
          text-center
        ">
                    Meet The Team
                </h2>


                <div className="
          max-w-6xl
          mx-auto
          grid
          md:grid-cols-3
          gap-10
        ">


                    {team.map((member, index) => (

                        <motion.div
                            key={index}
                            whileHover={{
                                y: -10
                            }}
                            className="
                cursor-pointer
              "
                        >


                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-[400px] object-cover rounded-3xl"
                            />


                            <h3 className="
                text-2xl
                font-bold
                mt-5
              ">
                                {member.name}
                            </h3>


                            <p className="text-gray-500">
                                {member.role}
                            </p>


                        </motion.div>

                    ))}


                </div>


            </section>


        </div>
    );
}
