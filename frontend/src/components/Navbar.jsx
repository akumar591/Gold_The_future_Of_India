import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white/10 backdrop-blur-lg shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* LOGO */}
        <h1 className="text-2xl font-extrabold text-yellow-400 tracking-wide cursor-pointer">
          GOLD
        </h1>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-8 list-none items-center">
          <Link to='/' className="text-[17px] text-gray-500 cursor-pointer hover:text-yellow-400 transition duration-300 hover:underline underline-offset-8">
            Explore
          </Link>
          <Link to='/about' className="text-[17px] text-gray-500 cursor-pointer hover:text-yellow-400 transition duration-300 hover:underline underline-offset-8">
            Our Mission
          </Link>
          <Link to='/opportunities' className="text-[17px] text-gray-500 cursor-pointer hover:text-yellow-400 transition duration-300 hover:underline underline-offset-8">
            Opportunities
          </Link>
          <Link to='/helpCenter' className="text-[17px] text-gray-500 cursor-pointer hover:text-yellow-400 transition duration-300 hover:underline underline-offset-8">
            Help Center
          </Link>
          <Link to='/startJourney' className="bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold cursor-pointer hover:bg-yellow-300 transition">
            Start Journey
          </Link>
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-6 py-6 px-6 bg-black/85 text-white text-center">
          <li className="cursor-pointer hover:text-yellow-400 transition">Explore</li>
          <li className="cursor-pointer hover:text-yellow-400 transition">Our Mission</li>
          <li className="cursor-pointer hover:text-yellow-400 transition">Opportunities</li>
          <li className="cursor-pointer hover:text-yellow-400 transition">Help Center</li>
          <li className="bg-yellow-400 text-black py-2 px-4 rounded-lg font-semibold mt-2 cursor-pointer hover:bg-yellow-300 transition">
            Start Journey
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
