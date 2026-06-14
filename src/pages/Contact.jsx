import { motion } from "framer-motion";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaLinkedin,
  FaBehance,
} from "react-icons/fa";


const contactInfo = [
  {
    icon: <FaPhone />,
    title: "Phone",
    value: "+1 (555) 123-4567",
  },

  {
    icon: <FaEnvelope />,
    title: "Email",
    value: "hello@studiox.com",
  },

  {
    icon: <FaMapMarkerAlt />,
    title: "Office",
    value: "New York, USA",
  },
];


const socials = [
  {
    icon: <FaInstagram />,
    name: "Instagram",
  },

  {
    icon: <FaLinkedin />,
    name: "LinkedIn",
  },

  {
    icon: <FaBehance />,
    name: "Behance",
  },
];


export default function Contact() {
  return (
    <div className="bg-white text-black min-h-screen">


      {/* Hero */}
      <section className="
        px-8 
        pt-32 
        pb-16
      ">

        <motion.div
          initial={{
            opacity: 0,
            y: 50
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1
          }}
        >

          <p className="
            uppercase
            tracking-[8px]
            text-gray-500
            mb-5
          ">
            Contact StudioX
          </p>


          <h1 className="
            text-5xl 
            md:text-8xl 
            font-bold
            leading-none
            max-w-5xl
          ">
            Let's create something extraordinary together.
          </h1>


        </motion.div>

      </section>


      {/* Contact Cards */}
      <section className="
        max-w-7xl 
        mx-auto 
        px-8
        grid 
        md:grid-cols-3 
        gap-8 
        mb-24
      ">

        {contactInfo.map((item, index) => (

          <motion.div
            key={index}
            whileHover={{
              y: -10
            }}
            className="
              border
              rounded-3xl
              p-10
              text-center
            "
          >

            <div className="
              text-4xl
              mb-6
            ">
              {item.icon}
            </div>


            <h3 className="
              text-2xl 
              font-bold 
              mb-2
            ">
              {item.title}
            </h3>


            <p className="text-gray-500">
              {item.value}
            </p>

          </motion.div>

        ))}

      </section>


      {/* Contact Form */}
      <section className="
        max-w-5xl 
        mx-auto 
        px-8 
        pb-20
      ">

        <h2 className="
          text-4xl 
          font-bold 
          mb-10
        ">
          Start Your Project
        </h2>


        <form className="
          grid 
          gap-6
        ">

          <input
            type="text"
            placeholder="Your Name"
            className="
              border
              p-5
              rounded-2xl
              outline-none
              focus:ring-2
              focus:ring-black
            "
          />


          <input
            type="email"
            placeholder="Your Email"
            className="
              border
              p-5
              rounded-2xl
              outline-none
              focus:ring-2
              focus:ring-black
            "
          />


          <input
            type="text"
            placeholder="Project Type"
            className="
              border
              p-5
              rounded-2xl
              outline-none
              focus:ring-2
              focus:ring-black
            "
          />


          <textarea
            rows="7"
            placeholder="Tell us about your vision..."
            className="
              border
              p-5
              rounded-2xl
              outline-none
              focus:ring-2
              focus:ring-black
            "
          />


          <button
            className="
              bg-black 
              text-white
              py-5
              rounded-2xl
              text-lg
              hover:opacity-80
              transition
            "
          >
            Send Inquiry
          </button>

        </form>

      </section>


      {/* Social */}
      <section className="
        border-t
        py-16
      ">

        <div className="
          flex 
          justify-center 
          gap-8
          text-3xl
        ">

          {socials.map((social, index) => (

            <button
              key={index}
              className="
                hover:scale-125
                transition
              "
            >
              {social.icon}
            </button>

          ))}

        </div>

      </section>


    </div>
  );
}
