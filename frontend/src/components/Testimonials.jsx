import React from "react";

const testimonials = [
  {
    name: "Rahul Verma",
    role: "National Athlete",
    review:
      "GOLD helped me get selected into a major athletics academy. The video assessment feature changed my life!",
    img: "https://images.pexels.com/photos/3757377/pexels-photo-3757377.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    name: "Coach Anita Singh",
    role: "Certified Boxing Coach",
    review:
      "I discovered multiple talented boxers from rural areas through online video submissions. Amazing platform!",
    img: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    name: "Arjun Patel",
    role: "U-19 Cricketer",
    review:
      "The trial notifications helped me stay updated and apply at the right time. Highly recommended for all athletes.",
    img: "https://images.pexels.com/photos/3271470/pexels-photo-3271470.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
];

const Testimonials = () => {
  return (
    <section className="w-full bg-gray-100 py-16 px-6 md:px-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center">
        Voices of Success
      </h2>
      <p className="text-center mt-2 text-gray-600">
        Real stories from athletes & coaches whose careers grew with GOLD
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {testimonials.map((person, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition text-center"
          >
            <img
              src={person.img}
              alt=""
              className="w-24 h-24 rounded-full mx-auto object-cover"
            />

            <h3 className="text-xl font-bold mt-4">{person.name}</h3>
            <p className="text-sm text-yellow-600 font-semibold">{person.role}</p>

            <p className="text-gray-600 mt-3 text-sm">{person.review}</p>

            <div className="text-yellow-400 text-lg mt-3">★★★★★</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
