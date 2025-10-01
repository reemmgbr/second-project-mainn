import React from "react";

export default function Notfound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-center">
      {/* رسمة 404 بشكل بالونات */}
      <div className="flex space-x-4 mb-8 animate-fadeIn">
        <span className="w-20 h-20 rounded-full bg-[#9cfe4f] flex items-center justify-center text-4xl font-bold text-black shadow-lg animate-float">4</span>
        <span className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-4xl font-bold text-black shadow-lg animate-bounceSlow">0</span>
        <span className="w-20 h-20 rounded-full bg-[#9cfe4f] flex items-center justify-center text-4xl font-bold text-black shadow-lg animate-float">4</span>
      </div>

      {/* العنوان */}
      <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold text-white mt-6 animate-fadeIn">
        Looks Like You're Lost!
      </h1>

      {/* الوصف */}
      <p className="text-base sm:text-lg md:text-xl text-gray-300 mt-4 animate-fadeInSlow">
        We can't seem to find the page you're looking for.
      </p>

      {/* زر العودة */}
      <a
        href="/"
        className="mt-8 inline-block bg-[#9cfe4f] text-black px-8 py-3 rounded-full text-lg font-semibold shadow-lg transform transition hover:scale-110 hover:bg-[#85d93b] animate-bounceSlow"
      >
        Return Home
      </a>

      {/* Keyframes */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0); }
        }
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-in-out;
        }
        .animate-fadeInSlow {
          animation: fadeIn 2s ease-in-out;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-bounceSlow {
          animation: bounceSlow 2.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
