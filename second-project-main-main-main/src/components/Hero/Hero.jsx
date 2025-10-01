import React, { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import element from "@/assets/element.png";
import heroImg1 from "@/assets/hero-img1.webp";
import { motion } from "framer-motion";

const Hero = () => {
  const { isDark } = useTheme();
  const [animationStarted, setAnimationStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationStarted(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);
// النصوص أسرع
const letterVariant = {
  hidden: { opacity: 0, y: 15, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

// حركة الحروف أسرع ومتناغمة
const containerVariant = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,  // كان كبير خففناه
      delayChildren: 0.1,     // كان 0.3 أو أكتر
    },
  },
};


  const AnimatedText = ({ text, className }) => (
    <motion.div
      className={className}
      variants={containerVariant}
      initial="hidden"
      animate={animationStarted ? "visible" : "hidden"}
    >
      {text.split("").map((letter, index) => (
        <motion.span key={index} variants={letterVariant}>
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.div>
  );

  return (
    <>
      <style jsx>{`
        .hero-blur {
          filter: blur(60px); /* ✅ أخف للموبايل */
        }
        @media (min-width: 768px) {
          .hero-blur {
            filter: blur(150px); /* للتابلت والكمبيوتر */
          }
        }
        .rotating-element {
          will-change: transform; /* ✅ GPU optimization */
          animation: rotate 8s linear infinite;
        }
        @keyframes rotate {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .play-pulse {
          animation: playPulse 2s ease-in-out infinite;
          will-change: transform;
        }
        @keyframes playPulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.08);
          }
        }
        .video-overlay {
          background: linear-gradient(
            45deg,
            rgba(0, 0, 0, 0.4),
            rgba(0, 0, 0, 0.2)
          );
        }
        .dark .video-overlay {
          background: linear-gradient(
            45deg,
            rgba(0, 0, 0, 0.6),
            rgba(0, 0, 0, 0.4)
          );
        }
      `}</style>

      <section
        className={`relative pt-46 overflow-hidden transition-colors duration-300 ${
          isDark ? "bg-black" : "bg-white"
        }`}
      >
        {/* Background Blur Shapes */}
        <div className="absolute -top-1/5 -left-1/4 z-0">
          <span
            className={`block w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] lg:w-[760px] lg:h-[760px] rounded-full hero-blur transition-colors duration-300 ${
              isDark ? "bg-[#b5fc7e79]" : "bg-[#5da526bd]"
            }`}
          ></span>
        </div>
        <div className="absolute -top-1/5 -right-1/5 z-0">
          <span className="block w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] lg:w-[660px] lg:h-[660px] rounded-full bg-[#8778F533] dark:bg-[#8778F599] hero-blur transition-colors duration-300"></span>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* CREATIVE Title */}
            <div className="mb-4">
              <AnimatedText
                text="CREATIVE"
                className={`text-4xl sm:text-6xl lg:text-[120px] xl:text-[160px] leading-none font-bold  ${
                  isDark ? "text-white" : "text-gray-900"
                } transition-colors duration-300`}
              />
            </div>

            {/* AGENCY Title */}
            <div className="relative mb-8 lg:mb-12">
              <div className="flex justify-center md:justify-end items-center mb-6 lg:mb-8 ">
                <AnimatedText
                  text="AGENCY"
                  className={`text-4xl sm:text-6xl lg:text-[120px] xl:text-[160px] leading-none font-bold ${
                    isDark ? "text-white" : "text-gray-900"
                  } transition-colors duration-300`}
                />

                {/* Rotating Element */}
                <div className="absolute right-62 -top-8 sm:-top-12 lg:-top-20 transform -translate-y-1/2 hidden sm:block">
                  <div
                    className={`rotating-element transition-all duration-1000 ${
                      animationStarted
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-50"
                    }`}
                    style={{ transitionDelay: "0.2s" }}
                  >
                    <img
                      src={element}
                      alt=""
                      style={{ filter: isDark ? "invert(0)" : "invert(1)" }}
                    />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="lg:absolute lg:left-0 lg:bottom-0 w-[99%] md:w-[30%]  mx-auto text-center md:text-left ">
                <p
                  className={`text-sm sm:text-base lg:text-lg leading-relaxed text-gray-600 dark:text-[#9E9FA0] transition-all duration-700 ${
                    animationStarted
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: "0.2s" }}
                >
                  We are a{" "}
                  <span
                    className={
                      isDark
                        ? "text-white font-semibold"
                        : "text-gray-900 font-semibold"
                    }
                  >
                    Creative Agency
                  </span>{" "}
                  with over 25 years of experience, specializing in delivering
                  cutting-edge digital solutions, including web design.
                </p>
              </div>
            </div>

            {/* Button */}
            <div className="mt-8 lg:mt-12">
              <div className="text-center lg:text-left">
                <button className="theme-btn">
                  <span className="text-flip">
                    <span className="text">View All</span>
                    <span className="text">View All</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Hero Image */}
            <section className="my-16 lg:my-28">
              <div className="container mx-auto px-4 lg:max-w-7xl">
                <div className="w-full">
                  <div
                    className={`relative rounded-xl lg:rounded-2xl overflow-hidden transition-all duration-700 ${
                      animationStarted
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95"
                    }`}
                    style={{ transitionDelay: "0.2s", willChange: "transform" }}
                  >
                    <img
                      src={heroImg1}
                      alt="Creative Team Working"
                      className="w-full h-48 sm:h-64 md:h-80 lg:h-96 object-cover"
                    />

                    {/* Video Overlay */}
                    <div className="video-overlay absolute inset-0 flex items-center justify-center">
                      <div
                        className={`play-pulse w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full border border-white/20 ${
                          isDark ? "border-white/30" : "border-white/30"
                        } bg-white/10 ${
                          isDark ? "bg-white/20" : "bg-white/20"
                        } backdrop-blur-sm flex items-center justify-center text-white hover:scale-110 transition-all duration-300 cursor-pointer`}
                      >
                        <Play
                          className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 ml-1"
                          fill="currentColor"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
