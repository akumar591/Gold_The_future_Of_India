import React, { useState } from "react";

const Help = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How can I apply for sports trials?",
      answer:
        "Go to the Opportunities page, filter by sport and location, and click Apply Now. If not logged in, you will be redirected to the Login/Register page.",
    },
    {
      question: "Do I need to pay to participate?",
      answer:
        "Some trials are free and others may have a registration fee depending on the organizer. Fee details are shown on each trial card.",
    },
    {
      question: "Can I upload my performance video for evaluation?",
      answer:
        "Yes! Go to the Video Upload section in your athlete dashboard and submit your skill video for remote assessment by verified coaches.",
    },
    {
      question: "Can I apply for multiple trials?",
      answer:
        "Yes, athletes are allowed to apply for multiple trials depending on criteria and eligibility.",
    },
    {
      question: "How do I contact support?",
      answer:
        "You can contact us through the Help Center page, via email support@goldindia.com, or call +91 98765 43210.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-20">

      {/* HEADER BANNER */}
      <div className="h-64 bg-[url('https://images.pexels.com/photos/8436971/pexels-photo-8436971.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center relative flex items-center justify-center">
        <div className="absolute inset-0 bg-black/70"></div>

        <h1 className="relative text-4xl font-extrabold text-white text-center px-4 tracking-wide">
          Help Center & Support
        </h1>
      </div>

      {/* SEARCH BAR */}
      <div className="max-w-4xl mx-auto mt-10 px-6">
        <input
          type="text"
          placeholder="Search for help topics..."
          className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:border-yellow-500"
        />
      </div>

      {/* FAQ SECTION */}
      <div className="max-w-4xl mx-auto mt-10 px-6">
        <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden transition"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left px-6 py-4 font-semibold text-gray-800 flex justify-between items-center"
              >
                {faq.question}
                <span className="text-xl">{openIndex === index ? "−" : "+"}</span>
              </button>

              {openIndex === index && (
                <p className="px-6 pb-4 text-gray-600 text-sm">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CONTACT BOX */}
      <div className="max-w-4xl mx-auto mt-12 px-6">
        <div className="bg-white shadow-xl rounded-xl p-8 text-center border-l-4 border-yellow-400">
          <h3 className="text-2xl font-bold">Still need help?</h3>
          <p className="text-gray-600 mt-2">
            Our support team is here 24/7. Contact us anytime.
          </p>

          <div className="mt-4 space-y-1">
            <p className="font-semibold">📞 +91 98765 43210</p>
            <p className="font-semibold">📧 support@goldindia.com</p>
          </div>

          <button className="mt-6 bg-yellow-400 text-black px-8 py-3 rounded-lg font-bold hover:bg-yellow-300 transition">
            Create Support Ticket
          </button>
        </div>
      </div>
    </div>
  );
};

export default Help;
