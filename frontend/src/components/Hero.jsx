import React from "react";
import { ReactTyped } from "react-typed";
import { useNavigate } from "react-router-dom";

const Hero = () => {
     const navigate = useNavigate();
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section
        className="h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-center relative"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/4761790/pexels-photo-4761790.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative text-center max-w-4xl px-6">
          <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight">
            Empowering <span className="text-yellow-400">Athletes</span> to
            <br />
            <ReactTyped
              strings={[
                "Reach The Global Stage",
                "Unlock Their True Potential",
                "Achieve Their Dreams",
                "Become Champions",
              ]}
              typeSpeed={60}
              backSpeed={40}
              loop
              className="text-yellow-400"
            />
          </h1>

          <p className="text-gray-200 mt-4 text-lg md:text-xl">
            GOLD is India’s talent discovery platform connecting athletes with
            coaches, sports academies, and real opportunities.
          </p>

          <div className="mt-6 flex justify-center flex-wrap gap-4">
            <button    onClick={() => navigate("/startJourney")} className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-bold hover:bg-yellow-300 transition">
              Start Journey
            </button>
            <button  onClick={() => navigate("/opportunities")} className="border-2 border-yellow-400 text-yellow-400 px-8 py-3 rounded-lg font-bold hover:bg-yellow-400 hover:text-black transition">
              Explore Trials
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
