import { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";

const CoachDashboard = () => {
  const [athletes, setAthletes] = useState([
    { 
      id: 1, 
      name: "Rohit Kumar", 
      age: 21, 
      performance: 88, 
      status: "Active",
      applicationStatus: "Pending",
      meeting: { date: "", time: "", message: "" }
    },
    { 
      id: 2, 
      name: "Aman Singh", 
      age: 19, 
      performance: 76, 
      status: "Training",
      applicationStatus: "Under Review",
      meeting: { date: "", time: "", message: "" }
    },
    { 
      id: 3, 
      name: "Neeraj Verma", 
      age: 23, 
      performance: 91, 
      status: "Active",
      applicationStatus: "Selected",
      meeting: { date: "2025-02-12", time: "10:30", message: "Come for final round trial!" }
    }
  ]);

  const [selectedAthlete, setSelectedAthlete] = useState(null);

  // Update Application Status
  const updateStatus = (id, newStatus) => {
    setAthletes(
      athletes.map(a =>
        a.id === id ? { ...a, applicationStatus: newStatus } : a
      )
    );
  };

  // Schedule Meeting
  const scheduleMeeting = () => {
    if (!selectedAthlete) return;

    setAthletes(
      athletes.map(a =>
        a.id === selectedAthlete.id
          ? { ...a, meeting: selectedAthlete.meeting }
          : a
      )
    );

    setSelectedAthlete(null); 
  };

  // Delete Athlete
  const deleteAthlete = (id) => {
    setAthletes(athletes.filter(a => a.id !== id));
  };

  return (
    <DashboardLayout title="Coach Dashboard">

      {/* ANALYTICS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">

        {/* Total */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-400 text-sm">Total Applicants</h3>
          <p className="text-blue-400 text-3xl font-bold mt-2">{athletes.length}</p>
        </div>

        {/* Active */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-400 text-sm">Active Athletes</h3>
          <p className="text-green-400 text-3xl font-bold mt-2">
            {athletes.filter(a => a.status === "Active").length}
          </p>
        </div>

        {/* In Training */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-400 text-sm">In Training</h3>
          <p className="text-yellow-400 text-3xl font-bold mt-2">
            {athletes.filter(a => a.status === "Training").length}
          </p>
        </div>

        {/* Pending */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-400 text-sm">Pending Applicants</h3>
          <p className="text-yellow-300 text-3xl font-bold mt-2">
            {athletes.filter(a => a.applicationStatus === "Pending").length}
          </p>
        </div>

        {/* Selected */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-400 text-sm">Selected Athletes</h3>
          <p className="text-green-300 text-3xl font-bold mt-2">
            {athletes.filter(a => a.applicationStatus === "Selected").length}
          </p>
        </div>

        {/* Rejected */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-400 text-sm">Rejected Athletes</h3>
          <p className="text-red-400 text-3xl font-bold mt-2">
            {athletes.filter(a => a.applicationStatus === "Rejected").length}
          </p>
        </div>

        {/* Top Performers */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
          <h3 className="text-gray-400 text-sm">Top Applicants (85%+)</h3>
          <p className="text-purple-400 text-3xl font-bold mt-2">
            {athletes.filter(a => a.performance >= 85).length}
          </p>
        </div>

      </div>

      {/* ATHLETE TABLE */}
      <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold mb-4 text-yellow-400">Athlete List</h3>

        <table className="w-full text-left text-gray-300">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-2">Name</th>
              <th>Performance</th>
              <th>Status</th>
              <th>Application Status</th>
              <th>Meeting</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {athletes.map((athlete) => (
              <tr key={athlete.id} className="border-b border-gray-700">
                
                <td className="py-3">{athlete.name}</td>
                <td>{athlete.performance}%</td>

                <td className={athlete.status === "Active" ? "text-green-400" : "text-yellow-400"}>
                  {athlete.status}
                </td>

                {/* Application Status Dropdown */}
                <td>
                  <select
                    className="bg-gray-800 p-2 rounded-lg"
                    value={athlete.applicationStatus}
                    onChange={(e) => updateStatus(athlete.id, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Selected">Selected</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>

                {/* Meeting Info */}
                <td>
                  {athlete.meeting.date ? (
                    <div>
                      <p className="text-blue-400">{athlete.meeting.date}</p>
                      <p>{athlete.meeting.time}</p>
                      <p className="text-gray-400 text-sm">{athlete.meeting.message}</p>
                    </div>
                  ) : (
                    <button
                      className="text-yellow-400 underline"
                      onClick={() => setSelectedAthlete(athlete)}
                    >
                      Schedule
                    </button>
                  )}
                </td>

                {/* Delete Button */}
                <td>
                  <button
                    onClick={() => deleteAthlete(athlete.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    Remove
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MEETING SCHEDULER MODAL */}
      {selectedAthlete && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center">

          <div className="bg-gray-900 p-6 rounded-xl w-96 shadow-xl border border-gray-700">

            <h3 className="text-xl font-bold mb-4 text-yellow-400">
              Schedule Meeting for {selectedAthlete.name}
            </h3>

            <input
              type="date"
              className="w-full bg-gray-800 p-2 rounded-lg mb-3"
              onChange={(e) =>
                setSelectedAthlete({
                  ...selectedAthlete,
                  meeting: { ...selectedAthlete.meeting, date: e.target.value }
                })
              }
            />

            <input
              type="time"
              className="w-full bg-gray-800 p-2 rounded-lg mb-3"
              onChange={(e) =>
                setSelectedAthlete({
                  ...selectedAthlete,
                  meeting: { ...selectedAthlete.meeting, time: e.target.value }
                })
              }
            />

            <textarea
              placeholder="Meeting Message"
              className="w-full bg-gray-800 p-2 rounded-lg h-20 mb-3"
              onChange={(e) =>
                setSelectedAthlete({
                  ...selectedAthlete,
                  meeting: { ...selectedAthlete.meeting, message: e.target.value }
                })
              }
            ></textarea>

            <button
              onClick={scheduleMeeting}
              className="bg-yellow-400 text-black px-4 py-2 rounded-lg w-full"
            >
              Save Meeting
            </button>

            <button
              className="mt-2 w-full text-gray-400 hover:text-white"
              onClick={() => setSelectedAthlete(null)}
            >
              Cancel
            </button>

          </div>

        </div>
      )}

    </DashboardLayout>
  );
};

export default CoachDashboard;
