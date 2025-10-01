import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTheme } from "../hooks/useTheme";

import servicehero from "@/assets/service-1.webp";
import blogservisceone from "@/assets/blog2 (1).webp";
import blogserviscetwo from "@/assets/blog1 (1).webp";
import serviceonee from "@/assets/card-img1.webp";
import ingeserviceetwoo from "@/assets/card-img2.webp";
import imgeservicethree from "@/assets/card-img3.webp";
import servicefour from "@/assets/card-img4.webp";
import circle from "@/assets/circle-shape1.png";
import star from "@/assets/star1.png";

export default function FullSection() {
  const { isDark } = useTheme();
  const [progress, setProgress] = useState({ dev: 0, design: 0, marketing: 0 });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out",
    });

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progressPercent = currentStep / steps;

      setProgress({
        dev: Math.min(Math.floor(77 * progressPercent), 77),
        design: Math.min(Math.floor(87 * progressPercent), 87),
        marketing: Math.min(Math.floor(81 * progressPercent), 81),
      });

      if (currentStep >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const servicesProgress = [
    { title: "Development Solution", percent: progress.dev },
    { title: "Design Solution", percent: progress.design },
    { title: "Marketing Solution", percent: progress.marketing },
  ];

  const services = [
    {
      id: 1,
      title: "Development",
      subtitle: "Web Development",
      description:
        "We innovative development solutions, combining technology and creativity to build efficient and scalable, and user-friendly digital platforms.",
      image: serviceonee,
    },
    {
      id: 2,
      title: "UI/UX Design",
      subtitle: "Mobile Apps Design",
      description:
        "We innovative development solutions, combining technology and creativity to build efficient and scalable, and user-friendly digital platforms.",
      image: ingeserviceetwoo,
    },
    {
      id: 3,
      title: "Graphics",
      subtitle: "Branding Design",
      description:
        "We innovative development solutions, combining technology and creativity to build efficient and scalable, and user-friendly digital platforms.",
      image: imgeservicethree,
    },
    {
      id: 4,
      title: "Marketing",
      subtitle: "SEO Marketing",
      description:
        "We innovative development solutions, combining technology and creativity to build efficient and scalable, and user-friendly digital platforms.",
      image: servicefour,
    },
  ];

  const blogs = [
    {
      id: 1,
      category: "Web Design",
      date: "02 Oct, 2025",
      title:
        "Creative Javanese a Lead Designer & Mobile UI/UX Core Checklist",
      image: blogservisceone,

    },
    {
      id: 2,
      category: "Web Design",
      date: "02 Oct, 2025",
      title:
        "Defensive Guide to Make a Daily More Creative Website Productive  ",
      image: blogserviscetwo,

    },
  ];

  return (
 <div>
   <section
        className={`${
          isDark ? "bg-[#18191b]" : "bg-white"
        } pt-[150px] py-12 md:py-42 `}
      >
        <div className="relative z-[100] top-0 md:-top-[30rem]">
          <div
            style={{
              position: "absolute",
              pointerEvents: "none",
              top: "-20rem",
              left: "-50rem",
              zIndex: 500,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "1500px",
                height: "1500px",
                borderRadius: "50%",
                border: `1px solid ${
                  isDark
                    ? "rgb(185 174 174 / 16%)"
                    : "rgba(185, 174, 174, 0.50)"
                }`,
              }}
            ></span>
          </div>
          <div
            style={{
              position: "absolute",
              pointerEvents: "none",
              top: "-20rem",
              right: "2rem",
              zIndex: "500",
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: "880px",
                height: "810px",
                borderRadius: "50%",
                border: `1px solid ${
                  isDark
                    ? "rgba(185, 174, 174, 0.16)"
                    : "rgba(185, 174, 174, 0.50)"
                }`,
              }}
            ></span>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-center items-center gap-12">
            <div
              className="w-full md:w-1/2 space-y-6 text-center md:text-left"
              data-aos="fade-right"
            >
              <h1
                className={`text-4xl md:text-6xl lg:text-[85px] ${
                  isDark ? "text-white" : "text-black"
                } font-bold leading-tight`}
              >
                Services
              </h1>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
                <img
                  className="animate-[spin_10s_linear_infinite_reverse]"
                  src={star}
                  alt="Star Shape"
                  style={{ filter: isDark ? "invert(0)" : "invert(1)" }}
                />
                <p
                  className={`text-sm md:text-base lg:text-lg ${
                    isDark ? "text-[#9E9FA0]" : "text-black"
                  } max-w-md leading-relaxed`}
                >
                  Agenko empowers businesses with innovative strategies &
                  creative agency solutions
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
                  className={`${
                    isDark ? "text-[#9CFE4F]" : "text-[#93ec4c]"
                  }`}
                >
                  Services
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

        <div
      className={
        isDark
          ? "bg-[#0f0f0f] text-gray-100 py-10 md:py-20 px-6 space-y-32"
          : "bg-gray-50 text-gray-900  py-10 md:py-20 px-6 space-y-32"
      }
    >
 


      {/* Why Choose Us */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-end  my-10 md:my-20 text-center md:text-left">
        <div data-aos="fade-right" className="space-y-8">
          <div className="inline-block">
     <span className= {isDark?"inline-block px-4 py-1 text-[16px] border border-[#93e850] rounded-full text-white mb-4":"inline-block px-4 py-1 text-[16px] border border-[#93e850] rounded-full text-black mb-4"}>
                          Why Choose Us

          </span>
          </div>
          <h1 className="text-2xl md:text-5xl font-bold leading-tight">
            Your Trusted Partner for Success & Innovation
          </h1>
          <p
            className={
              isDark
                ? "text-gray-400 text-[16px] leading-relaxed  " 
                : "text-gray-600 text-[16px] leading-relaxed  "
            }
          >
            At Agenko Agency, we specialize in delivering strategic growth
            solutions tailored to elevate your business to new heights. By
            combining innovative strategies, data-driven insights, and creative
            design.
          </p>
          <div className="space-y-6 pt-4">
            {servicesProgress.map((service, idx) => (
              <div key={idx} data-aos="fade-up" data-aos-delay={idx * 200}>
                <div className="flex justify-between mb-3 ">
                  <span className="font-semibold text-lg">{service.title}</span>
                  <span className="font-bold text-xl">{service.percent}%</span>
                </div>
                <div
                  className={`h-1.5 ${
                    isDark ? "bg-gray-700" : "bg-gray-300"
                  } overflow-hidden`}
                >
                  <div
                    className="h-full bg-lime-400 transition-all duration-500 ease-out"
                    style={{ width: `${service.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div data-aos="fade-left" className="relative">
          <div className="relative group">
            <img
              src={servicehero}
              alt="Team collaboration"
              className="w-full h-auto transform group-hover:scale-105 transition duration-700 rounded-2xl"
            />
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="max-w-7xl mx-auto  my-10 md:my-20 ">
        <div data-aos="fade-up" className="text-center mb:8   md:mb-16 space-y-2   md:space-y-4">
          <div className="inline-block">
        <span className= {isDark?"inline-block px-4 py-1 text-[16px] border border-[#93e850] rounded-full text-white mb-4":"inline-block px-4 py-1 text-[16px] border border-[#93e850] rounded-full text-black mb-4"}>
              Our Service
          </span>
          </div>
          <h1 className="text-2xl md:text-5xl font-bold mb-">
            Top Services We Offer
          </h1>
        </div>
        <div className="space-y-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              className={`group relative rounded-3xl overflow-hidden transition-all duration-700 ${
                isDark
                  ? "bg-zinc-800/70 "
                  : "bg-white shadow "
              }`}
            >
              <div className="grid md:grid-cols-12 gap-6 p-6 md:p-8 items-center text-center md:text-left">
                <div className="md:col-span-3">
                  <div
                    className={`relative overflow-hidden rounded-4xl  md:rounded-full aspect-[2/1] ${
                      isDark ? "bg-zinc-700" : "bg-gray-200"
                    }`}
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    />
                  </div>
                </div>
                <div className="md:col-span-4 space-y-2">
                  <h2 className="text-2xl md:text-4xl font-bold text-center transition-colors duration-300">
                    {service.title}
                  </h2>
                  <p
                    className={`text-lg text-center ${
                      isDark ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    {service.subtitle}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <p
                    className={`leading-relaxed ${
                      isDark ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

   

      {/* Blog Section */}
      <div className="max-w-7xl mx-auto ">
        <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center md:mb-16 text-center md:text-left">
          <div data-aos="fade-right">
      <span className= {isDark?"inline-block px-4 py-1 text-[16px] border border-[#93e850] rounded-full text-white mb-4":"inline-block px-4 py-1 text-[16px] border border-[#93e850] rounded-full text-black mb-4"}>
              Latest Blogs
          </span>
            <h2 className="text-2xl md:text-5xl font-bold mt-4">
              Expert Insights and News <br /> Stay Ahead with Us
            </h2>
          </div>
          <div data-aos="fade-left">
            <p className={isDark ? "text-gray-300 text-lg" : "text-gray-700 text-lg"}>
              Explore expert insights, industry trends, and the latest digital
              news to keep your business informed and ahead of the competition.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8  my-10 md:my-20">
          {blogs.map((blog, idx) => (
            <div
              key={blog.id}
              data-aos="fade-up"
              data-aos-delay={idx * 200}
              className={`overflow-hidden group transition-all duration-500 ${
                isDark
                  ? "bg-zinc-800 "
                  : "bg-white "
              }`}
            >
              <div className="overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-700 "
                />
              </div>
              <div className="p-6 space-y-4 ">
                <div
                  className={`flex gap-6 text-sm  justify-center md:justify-start text-2xl font-bold leading-snug" ${
                    isDark ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  <span>{blog.category}</span>
                  <span>{blog.date}</span>
                </div>
                <h4 className="text-2xl font-bold leading-snug">
                  <a
                    href={blog.link}
                    className="hover:text-lime-400 transition-colors"
                  >
                    {blog.title}
                  </a>
                </h4>
           
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  
 </div>
  );
}
