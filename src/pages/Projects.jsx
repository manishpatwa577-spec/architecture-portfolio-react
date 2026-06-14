import { useState } from "react";

import projectsData from "../data/projects";

import FilterTabs from "../components/FilterTabs";
import ProjectCard from "../components/ProjectCard";


export default function Projects() {

  const [selected, setSelected] = useState("All");
  const [search, setSearch] = useState("");


  const filteredProjects = projectsData.filter((project) => {

    const matchCategory =
      selected === "All" ||
      project.category === selected;


    const matchSearch =
      project.title
        .toLowerCase()
        .includes(search.toLowerCase());


    return matchCategory && matchSearch;

  });


  return (

    <section className="min-h-screen px-6 lg:px-10 py-32">


      <div className="max-w-7xl mx-auto">


        {/* Heading */}
        <p className="
          uppercase
          tracking-[6px]
          text-gray-500
          mb-4
        ">
          Portfolio
        </p>


        <h1 className="
          text-5xl
          md:text-7xl
          font-bold
          mb-12
        ">
          Our Projects
        </h1>


        {/* Search Bar */}
        <div className="mb-8">

          <input
            type="text"
            placeholder="Search your dream project..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              w-full
              p-5
              rounded-2xl
              border
              outline-none
              text-lg
              focus:ring-2
              focus:ring-black
            "
          />

        </div>


        {/* Categories */}
        <FilterTabs
          selected={selected}
          setSelected={setSelected}
        />


        {/* Projects */}
        <div className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
        ">

          {

            filteredProjects.length > 0 ?

            filteredProjects.map((project) => (

              <ProjectCard
                key={project.id}
                project={project}
              />

            ))

            :

            <div className="
              col-span-full
              text-center
              py-20
            ">

              <h2 className="
                text-4xl
                font-bold
                mb-4
              ">
                No Project Found
              </h2>


              <p className="text-gray-500">
                Try searching with another keyword.
              </p>

            </div>

          }

        </div>


      </div>


    </section>

  );
}
