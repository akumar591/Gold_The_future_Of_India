import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Opportunities = () => {
  const [selectedSport, setSelectedSport] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedTrial, setSelectedTrial] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  const navigate = useNavigate();

  const sportsTabs = ["All", "Athletics", "Cricket", "Boxing", "Football"];

  // TRIAL DATA
  const trials = [
    {
      id: 1,
      sport: "Athletics",
      city: "Delhi",
      venue: "Jawaharlal Nehru Stadium",
      date: "2026-01-24T09:00:00",
      age: "14 - 21",
      fee: "Free",
      organizer: "Delhi Athletics Federation",
      contact: "+91 9087654321",
      image:
        "https://images.pexels.com/photos/40751/running-runner-long-distance-fitness-40751.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
    {
      id: 2,
      sport: "Cricket",
      city: "Mumbai",
      venue: "Wankhede Stadium",
      date: "2026-02-10T09:00:00",
      age: "16 - 23",
      fee: "₹299",
      organizer: "Mumbai Cricket Board",
      contact: "+91 9876543210",
      image:
        "https://images.pexels.com/photos/269948/pexels-photo-269948.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
    {
      id: 3,
      sport: "Boxing",
      city: "Hyderabad",
      venue: "Gachibowli Stadium",
      date: "2026-03-05T09:00:00",
      age: "15 - 22",
      fee: "Free",
      organizer: "Telangana Boxing Association",
      contact: "+91 9090909090",
      image:
        "https://images.pexels.com/photos/4761790/pexels-photo-4761790.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
  ];

  // COUNTDOWN SYSTEM
  const calculateTimeLeft = (date) => {
    const difference = +new Date(date) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = null;
    }
    return timeLeft;
  };

  const filteredTrials = trials.filter(
    (t) =>
      (selectedSport === "All" || t.sport === selectedSport) &&
      (search === "" ||
        t.city.toLowerCase().includes(search.toLowerCase()) ||
        t.sport.toLowerCase().includes(search.toLowerCase()))
  );

  const openDetails = (trial) => {
    setSelectedTrial(trial);
    setOpenModal(true);
  };

  const closeDetails = () => {
    setOpenModal(false);
    setSelectedTrial(null);
  };

  const handleApply = () => {
    navigate("/auth"); // redirect to login/register page
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* HEADER */}
      <div className="h-64 bg-[url('https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center relative flex items-center justify-center">
        <div className="absolute inset-0 bg-black/80"></div> {/* Darker overlay */}
        <h1 className="relative text-4xl font-extrabold text-white text-center px-4">
          Find Your Next Opportunity
        </h1>
      </div>

      {/* SEARCH + CATEGORY TABS */}
      <div className="max-w-6xl mx-auto mt-10 px-6">
        <input
          type="text"
          placeholder="Search by sport or city..."
          className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:border-yellow-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="mt-6 flex items-center gap-3 overflow-x-auto scrollbar-hide">
          {sportsTabs.map((sport) => (
            <button
              key={sport}
              onClick={() => setSelectedSport(sport)}
              className={`px-4 py-2 rounded-full text-sm md:text-base border transition whitespace-nowrap ${
                selectedSport === sport
                  ? "bg-yellow-400 text-black border-yellow-400 font-semibold"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-yellow-100"
              }`}
            >
              {sport}
            </button>
          ))}
        </div>
      </div>

      {/* TRIAL CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-10 px-6 pb-20">
        {filteredTrials.length === 0 ? (
          <p className="text-center text-gray-600 col-span-full">
            No trials found for selected filters.
          </p>
        ) : (
          filteredTrials.map((trial) => {
            const [timeLeft, setTimeLeft] = useState(
              calculateTimeLeft(trial.date)
            );

            useEffect(() => {
              const timer = setInterval(() => {
                setTimeLeft(calculateTimeLeft(trial.date));
              }, 1000);
              return () => clearInterval(timer);
            }, []);

            return (
              <div
                key={trial.id}
                className="bg-white rounded-xl shadow-xl overflow-hidden hover:shadow-2xl transition"
              >
                <img src={trial.image} alt="" className="h-48 w-full object-cover" />
                <div className="p-6">
                  <h2 className="text-xl font-bold">{trial.sport}</h2>
                  <p className="text-gray-600">{trial.city}</p>
                  <p className="text-gray-500 mt-1">Venue: {trial.venue}</p>

                  <p className="mt-2 font-semibold">
                    Date: {new Date(trial.date).toDateString()}
                  </p>
                  <p className="text-sm text-gray-600">Age Limit: {trial.age}</p>

                  {timeLeft ? (
                    <p className="text-sm font-semibold text-red-600 mt-2">
                      Starts in: {timeLeft.days}d {timeLeft.hours}h{" "}
                      {timeLeft.minutes}m {timeLeft.seconds}s
                    </p>
                  ) : (
                    <p className="text-sm font-bold text-green-600 mt-2">
                      Trial Ongoing
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-yellow-600 font-bold">{trial.fee}</span>
                    <button
                      onClick={() => openDetails(trial)}
                      className="text-blue-600 underline font-semibold"
                    >
                      View Details
                    </button>
                  </div>

                  <button
                    onClick={handleApply}
                    className="mt-4 w-full bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* MODAL */}
      {openModal && selectedTrial && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-[90%] md:w-[500px] shadow-2xl relative">
            <button
              onClick={() => setOpenModal(false)}
              className="absolute top-3 right-3 text-xl font-bold text-gray-700"
            >
              ✖
            </button>

            <img
              src={selectedTrial.image}
              alt=""
              className="h-40 w-full object-cover rounded-lg"
            />

            <h2 className="text-2xl font-extrabold mt-4">{selectedTrial.sport}</h2>
            <p className="text-gray-600">{selectedTrial.city}</p>
            <p className="mt-2">📍 Venue: {selectedTrial.venue}</p>
            <p className="mt-1">📅 Date: {selectedTrial.date}</p>
            <p className="mt-1">🎯 Age Limit: {selectedTrial.age}</p>
            <p className="mt-1 font-semibold">Fee: {selectedTrial.fee}</p>
            <p className="mt-2">🏆 Organizer: {selectedTrial.organizer}</p>
            <p className="mt-1">☎ Contact: {selectedTrial.contact}</p>

            <button
              onClick={handleApply}
              className="mt-5 w-full bg-yellow-400 py-3 rounded-lg font-bold hover:bg-yellow-300"
            >
              Apply Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Opportunities;
