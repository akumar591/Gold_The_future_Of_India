import React from "react";
import { useNavigate } from "react-router-dom";

const StartJourney = () => {
  const navigate = useNavigate();

  const roles = [
    {
      title: "Athlete",
      desc: "Build your profile, upload videos, apply for trials, and grow your sports career.",
      icon: "🏅",
    },
    {
      title: "Coach",
      desc: "Discover new talent, evaluate skill videos, and schedule trials.",
      icon: "🎯",
    },
    {
      title: "Academy / Organization",
      desc: "Host trials, manage athlete applications, and find rising stars.",
      icon: "🏟",
    },
    {
      title: "Admin",
      desc: "Manage system operations and maintain application quality.",
      icon: "⚙️",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[url('https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center relative">
      <div className="absolute inset-0 bg-black/70"></div>

      {/* MAIN CONTENT */}
      <div className="relative max-w-5xl mx-auto pt-28 pb-16 px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-wide">
          Start Your GOLD Journey Today
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mt-4">
          Select your role and begin your sports growth journey with India’s most
          powerful digital sports platform.
        </p>

        {/* ROLE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {roles.map((role, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-8 hover:bg-yellow-400 hover:text-black transition cursor-pointer"
              onClick={() => navigate("/athleteDashboard")}
            >
              <div className="text-4xl mb-3">{role.icon}</div>
              <h2 className="text-2xl font-bold mb-2">{role.title}</h2>
              <p className="text-sm">{role.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA BUTTON */}
        <button
          onClick={() => navigate("/auth")}
          className="mt-10 bg-yellow-400 text-black px-10 py-4 rounded-lg text-lg font-bold hover:bg-yellow-300 transition"
        >
          Continue → Login / Register
        </button>
      </div>
    </div>
  );
};

export default StartJourney;
