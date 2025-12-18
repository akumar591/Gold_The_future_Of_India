import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-gray-300 pt-14 pb-6 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-extrabold text-yellow-400 tracking-wide">
            GOLD
          </h2>
          <p className="mt-3 text-sm">
            India’s first digital talent discovery platform to build the next generation of champions.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-bold mb-3 text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
            <li><Link to="/opportunities" className="hover:text-yellow-400">Opportunities</Link></li>
            <li><Link to="/help" className="hover:text-yellow-400">Help Center</Link></li>
            <li><Link to="/start" className="hover:text-yellow-400">Start Journey</Link></li>
          </ul>
        </div>

        {/* RESOURCES */}
        <div>
          <h3 className="text-lg font-bold mb-3 text-white">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>Blog</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Support & FAQs</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-bold mb-3 text-white">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>📞 +91 98765 43210</li>
            <li>📧 support@goldindia.com</li>
            <li>📍 New Delhi, India</li>
          </ul>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-4 mt-5 text-xl">
            <a href="#" className="hover:text-yellow-400">🌐</a>
            <a href="#" className="hover:text-yellow-400">📸</a>
            <a href="#" className="hover:text-yellow-400">🐦</a>
            <a href="#" className="hover:text-yellow-400">▶️</a>
          </div>
        </div>
      </div>

      {/* COPYRIGHT BAR */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        © 2026 GOLD Platform. All Rights Reserved. | Made with ❤️ for Indian Sports
      </div>
    </footer>
  );
};

export default Footer;
