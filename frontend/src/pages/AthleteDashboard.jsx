import { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";

const AthleteDashboard = () => {

  // Athlete Profile State
  const [profile, setProfile] = useState({
    name: "",
    age: "",
    address: "",
    state: "",
    city: "",
    sport: "",
    experienceYears: "",
    achievements: ""
  });

  // Application Status
  const [applicationStatus, setApplicationStatus] = useState("Pending"); 
  // Pending | Under Review | Selected | Rejected

  return (
    <DashboardLayout title="Athlete Dashboard">

      {/* PERSONAL INFORMATION */}
      <div className="bg-gray-900 p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-bold mb-4 text-yellow-400">Personal Information</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input 
            type="text" 
            placeholder="Full Name"
            className="bg-gray-800 p-2 rounded-lg"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          />

          <input 
            type="number" 
            placeholder="Age"
            className="bg-gray-800 p-2 rounded-lg"
            value={profile.age}
            onChange={(e) => setProfile({ ...profile, age: e.target.value })}
          />

          <input 
            type="text" 
            placeholder="Address"
            className="bg-gray-800 p-2 rounded-lg"
            value={profile.address}
            onChange={(e) => setProfile({ ...profile, address: e.target.value })}
          />

          <input 
            type="text" 
            placeholder="State"
            className="bg-gray-800 p-2 rounded-lg"
            value={profile.state}
            onChange={(e) => setProfile({ ...profile, state: e.target.value })}
          />

          <input 
            type="text" 
            placeholder="City"
            className="bg-gray-800 p-2 rounded-lg"
            value={profile.city}
            onChange={(e) => setProfile({ ...profile, city: e.target.value })}
          />

        </div>
      </div>

      {/* SPORTS INFORMATION */}
      <div className="bg-gray-900 p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-bold mb-4 text-yellow-400">Sports Information</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <select
            className="bg-gray-800 p-2 rounded-lg"
            value={profile.sport}
            onChange={(e) => setProfile({ ...profile, sport: e.target.value })}
          >
            <option value="">Select Your Sport</option>
            <option value="Cricket">Cricket</option>
            <option value="Football">Football</option>
            <option value="Badminton">Badminton</option>
            <option value="Gym">Gym Training</option>
            <option value="Weight Training">Weight Training</option>
            <option value="Athletics">Athletics</option>
          </select>

          <input 
            type="number" 
            placeholder="Years of Experience"
            className="bg-gray-800 p-2 rounded-lg"
            value={profile.experienceYears}
            onChange={(e) => setProfile({ ...profile, experienceYears: e.target.value })}
          />

        </div>

        <textarea
          placeholder="Achievements (Tournaments, Medals, Certifications)"
          className="w-full mt-4 bg-gray-800 p-3 rounded-lg h-24"
          value={profile.achievements}
          onChange={(e) => setProfile({ ...profile, achievements: e.target.value })}
        ></textarea>
      </div>

      {/* APPLICATION STATUS */}
      <div className="bg-gray-900 p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-bold mb-4 text-yellow-400">Application Status</h2>

        <div className="text-2xl font-bold">
          {applicationStatus === "Pending" && <span className="text-yellow-400">Pending Review</span>}
          {applicationStatus === "Under Review" && <span className="text-blue-400">Under Review</span>}
          {applicationStatus === "Selected" && <span className="text-green-400">Selected ✔</span>}
          {applicationStatus === "Rejected" && <span className="text-red-400">Rejected ✘</span>}
        </div>

        <p className="text-gray-400 mt-2">Coach/Admin will update your status soon.</p>
      </div>

      {/* UPLOAD SECTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

        {/* Upload Videos */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-bold mb-4">Upload Training Videos</h2>
          <input type="file" accept="video/*" className="w-full bg-gray-800 rounded-lg p-3" />
          <button className="mt-4 bg-yellow-400 text-black px-4 py-2 rounded-lg">
            Upload Video
          </button>
        </div>

        {/* Game Experience */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-bold mb-4">Add Game Experience</h2>
          <textarea
            placeholder="Describe your match experience..."
            className="w-full h-28 bg-gray-800 rounded-lg p-3 resize-none"
          ></textarea>
          <button className="mt-4 bg-yellow-400 text-black px-4 py-2 rounded-lg">
            Save Experience
          </button>
        </div>

      </div>

      {/* Upload Certificates */}
      <div className="bg-gray-900 p-6 rounded-xl shadow-lg mb-8">
        <h2 className="text-xl font-bold mb-4">Upload Certificates / Achievements</h2>
        <input type="file" accept="image/*,pdf/*" className="w-full bg-gray-800 rounded-lg p-3" />
        <button className="mt-4 bg-yellow-400 text-black px-4 py-2 rounded-lg">
          Upload Certificate
        </button>
      </div>

      {/* Notes */}
      <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
        <h2 className="text-xl font-bold mb-4">Training Notes</h2>
        <textarea
          placeholder="Write your training notes..."
          className="w-full h-32 bg-gray-800 rounded-lg p-3 resize-none"
        ></textarea>
        <button className="mt-4 bg-yellow-400 text-black px-4 py-2 rounded-lg">
          Save Notes
        </button>
      </div>

    </DashboardLayout>
  );
};

export default AthleteDashboard;
