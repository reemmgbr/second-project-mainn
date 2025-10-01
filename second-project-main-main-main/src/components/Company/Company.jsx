import React, { useEffect } from "react";
import Button from "../Button/Button";
import { useTheme } from "../../hooks/useTheme";
import AOS from "aos";
import "aos/dist/aos.css";
import client6 from "@/assets/client6.png";
import client5 from "@/assets/client5.png";
import client4 from "@/assets/client4.png";
import client3 from "@/assets/client3.png";
import client2 from "@/assets/client2.png";
import client1 from "@/assets/client1.png";


export default function Company() {
  const { isDark } = useTheme();

  // ✅ تهيئة مكتبة AOS للأنيميشن
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      offset: 100,
    });
  }, []);

  // ✅ بيانات العملاء
  const clients = [
    { id: 1, src:client6, alt: "Client 6" },
    { id: 2, src: client5, alt: "Client 5" },
    { id: 3, src: client4, alt: "Client 4" },
    { id: 4, src: client3, alt: "Client 3" },
    { id: 5, src: client2, alt: "Client 2" },
    { id: 6, src:client1, alt: "Client 1" },
  ];

  return (
    <section
      className={`relative py-32 transition-colors duration-300 ${
        isDark ? "bg-[#18191B]" : "bg-[#cfcaca9c]"
      }`}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-wrap items-center -mx-4">
          {/* ✅ النص */}
          <div
            className="w-full lg:w-5/12 px-4 mb-12 lg:mb-0"
            data-aos="fade-right"
          >
            <div className="text-center lg:text-left gap-5 flex flex-col items-center md:items-start">
 <span className= {isDark?"inline-block px-4 py-1 text-[16px] border border-[#93e850] rounded-full text-white mb-4":"inline-block px-4 py-1 text-[16px] border border-[#93e850] rounded-full text-black mb-4"}>
Company          </span>              <h2
                className={`text-4xl lg:text-5xl font-bold leading-tight transition-colors duration-300 ${
                  isDark ? "text-white" : "text-gray-900"
                }`}
              >
                Trusted Our Company
              </h2>
              <p
                className={`text-lg transition-colors duration-300 ${
                  isDark ? "text-[#9E9FA0]" : "text-gray-600"
                }`}
              >
                We are a{" "}
                <span
                  className={`font-semibold ${
                    isDark ? "text-white" : "text-gray-900"
                  }`}
                >
                  Digital Creative agency
                </span>{" "}
                with 25 years of experience, specializing in delivering
                cutting-edge
              </p>
            </div>
          </div>

          {/* ✅ شبكة العملاء */}
          <div className="w-full lg:w-7/12 px-4" data-aos="fade-left">
            <div className="grid grid-cols-3">


              {clients.map((client, index) => (
                <div
                  key={client.id}
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                  className={`client-item border py-[58px] px-[20px] text-center transition-all duration-300 
                    ${
                      isDark
                        ? "border-[#313131] "
                        : "border-gray-200 "
                    }`}
                >
                  <img
                  style={{
filter: isDark ? 'invert(0)' : 'invert(1)', 


                  }}
                    src={client.src}
                    alt={client.alt}
                    loading="lazy"
                    className="mx-auto opacity-70 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
