import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTheme } from "../hooks/useTheme";
import circle from "@/assets/circle-shape1.png";
import star from "@/assets/star1.png";

// Import your project images
import project1 from "@/assets/blog1 (1).webp";
import project2 from "@/assets/blog1 (1).webp";
import project3 from "@/assets/blog1 (1).webp";
import project4 from "@/assets/blog1 (1).webp";
import project5 from "@/assets/blog1 (1).webp";
import project6 from "@/assets/blog1 (1).webp";
import project7 from "@/assets/blog1 (1).webp";
import project8 from "@/assets/blog1 (1).webp";

export default function ProjectsGallery() {
  const { isDark } = useTheme();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      easing: "ease-out",
    });
  }, []);

  const leftProjects = [
    {
      id: 1,
      image: project1,
      category: "Web Design",
      title: "Creative Javanese a Lead Designer & Mobile",
      size: "full",
    },
    {
      id: 2,
      image: project2,
      category: "Web Design",
      title: "Creative Javanese a Lead Designer & Mobile",
      size: "half",
    },
    {
      id: 3,
      image: project3,
      category: "Web Design",
      title: "Creative Javanese a Lead Designer & Mobile",
      size: "half",
    },
    {
      id: 4,
      image: project4,
      category: "Web Design",
      title: "Creative Javanese a Lead Designer & Mobile",
      size: "full",
    },
  ];

  const rightProjects = [
    {
      id: 5,
      image: project5,
      category: "Web Design",
      title: "Creative Javanese a Lead Designer & Mobile",
      size: "half",
    },
    {
      id: 6,
      image: project6,
      category: "Web Design",
      title: "Creative Javanese a Lead Designer & Mobile",
      size: "half",
    },
    {
      id: 7,
      image: project7,
      category: "Web Design",
      title: "Creative Javanese a Lead Designer & Mobile",
      size: "full",
    },
    {
      id: 8,
      image: project8,
      category: "Web Design",
      title: "Creative Javanese a Lead Designer & Mobile",
      size: "full",
    },
  ];

  const ProjectItem = ({ project, index }) => (
    <div
      className={`${
        project.size === "full" ? "col-span-12" : "col-span-12 md:col-span-6"
      } mb-6`}
      data-aos="fade-up"
      data-aos-delay={index * 100}
    >
      <div className="relative group overflow-hidden rounded-2xl cursor-pointer aspect-[4/3]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 "
        />
        
        {/* Overlay */}
        <div
          className={`absolute inset-0 ${
            isDark
              ? "bg-gradient-to-t from-black/90 via-black/50 to-transparent"
              : "bg-gradient-to-t from-black/80 via-black/40 to-transparent"
          } opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8`}
        >
          <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
            <a
              href="#"
              className="inline-block px-4 py-2 bg-[#96e343] text-black text-sm font-semibold rounded-full mb-3 hover:bg-[#85c83d] transition-colors"
            >
              {project.category}
            </a>
            <h4 className="text-white text-xl md:text-2xl font-bold leading-tight">
              <a href="#" className="hover:text-[#96e343] transition-colors">
                {project.title}
              </a>
            </h4>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Hero Section */}
      <section
        className={`${
          isDark ? "bg-[#18191b]" : "bg-white"
        } relative pt-24 pb-12 md:pt-32 md:pb-32 overflow-hidden`}
      >
{/* Background Circles */}
<div className="absolute inset-0 pointer-events-none overflow-hidden">
  <div className="hidden md:absolute md:-top-80 md:-left-[30rem] z-0">
    <span
      className="block w-[500px] h-[500px] md:w-[800px] md:h-[800px] rounded-full"
      style={{
        border: `1px solid ${
          isDark
            ? "rgb(185 174 174 / 16%)"
            : "rgba(185, 174, 174, 0.50)"
        }`,
      }}
    ></span>
  </div>
  <div className="hidden md:absolute md:top-20 md:-right-60 z-0">
    <span
      className="block w-[400px] h-[400px] md:w-[500px] md:h-[500px] rounded-full"
      style={{
        border: `1px solid ${
          isDark
            ? "rgba(185, 174, 174, 0.16)"
            : "rgba(185, 174, 174, 0.50)"
        }`,
      }}
    ></span>
  </div>
</div>


        <div className="container mx-auto px-6 relative z-10 pt-10">
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
            <div
              className="w-full md:w-1/2 space-y-6 text-center md:text-left"
              data-aos="fade-right"
            >
              <h1
                className={`text-4xl md:text-5xl lg:text-7xl ${
                  isDark ? "text-white" : "text-black"
                } font-bold leading-tight`}
              >
                Projects
              </h1>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6">
                <img
                  className="w-10 h-10 md:w-14 md:h-14 animate-[spin_10s_linear_infinite_reverse]"
                  src={star}
                  alt="Star Shape"
                  style={{ filter: isDark ? "invert(0)" : "invert(1)" }}
                />
                <p
                  className={`text-sm md:text-base ${
                    isDark ? "text-[#9E9FA0]" : "text-gray-600"
                  } max-w-md leading-relaxed`}
                >
                  Agenko empowers businesses with innovative strategies & creative agency solutions
                </p>
              </div>
            </div>

            <div
              className="w-full md:w-1/2 flex flex-col md:flex-row gap-6 items-center justify-center md:justify-end"
              data-aos="fade-left"
            >
              <div
                className={`rounded-3xl border ${
                  isDark
                    ? "border-[#ffffff26] bg-[#ffffff0a] text-white"
                    : "border-[#93ec4c] bg-[#93ec4c0a] text-black"
                } px-[30px] py-[10px] text-sm md:text-base`}
              >
                Home /{" "}
                <span
                  className={`${isDark ? "text-[#9CFE4F]" : "text-[#93ec4c]"}`}
                >
                  Projects
                </span>
              </div>
              <img
                className="animate-[spin_10s_linear_infinite_reverse]"
                src={circle}
                style={{ filter: isDark ? "invert(0)" : "invert(1)" }}
                alt="Circle Shape"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Gallery Section */}
      <section
        className={`${
          isDark ? "bg-[#0f0f0f]" : "bg-gray-50"
        } py-12 md:py-20`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
            {/* Left Column */}
            <div className="grid grid-cols-12 gap-4 md:gap-6">
              {leftProjects.map((project, index) => (
                <ProjectItem key={project.id} project={project} index={index} />
              ))}
            </div>

            {/* Right Column */}
            <div className="grid grid-cols-12 gap-4 md:gap-6">
              {rightProjects.map((project, index) => (
                <ProjectItem key={project.id} project={project} index={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}