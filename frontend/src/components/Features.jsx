import React from "react";
import { FaVideo, FaBell, FaUserShield } from "react-icons/fa";

const Features = () => {
  return (
    <section className="bg-gray-100 py-20 px-6 md:px-16">
      <h2
        className="text-3xl md:text-4xl font-bold text-center mb-12"
        data-aos="fade-up"
      >
        What We Offer
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        
        <div
          className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition text-center"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <FaVideo className="text-yellow-500 text-5xl mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-3">Video Assessment</h3>
          <p className="text-gray-600">
            Upload performance videos & receive evaluation from certified coaches.
          </p>
        </div>

        <div
          className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition text-center"
          data-aos="fade-up"
          data-aos-delay="350"
        >
          <FaBell className="text-yellow-500 text-5xl mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-3">Real-time Trial Alerts</h3>
          <p className="text-gray-600">
            Get instant notification for upcoming sports trials & events near you.
          </p>
        </div>

        <div
          className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition text-center"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          <FaUserShield className="text-yellow-500 text-5xl mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-3">Athlete Profile</h3>
          <p className="text-gray-600">
            Showcase achievements, statistics & build your digital sports identity.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
