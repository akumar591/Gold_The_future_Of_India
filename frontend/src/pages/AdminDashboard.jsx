import { useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";

const AdminDashboard = () => {

  // Dummy Users (Later backend se aayenge)
  const [users, setUsers] = useState([
    { id: 1, name: "Rohit Kumar", role: "athlete" },
    { id: 2, name: "Aman Singh", role: "athlete" },
    { id: 3, name: "Neeraj Verma", role: "coach" },
    { id: 4, name: "Priya Sharma", role: "coach" },
    { id: 5, name: "Admin User", role: "admin" },
  ]);

  // Add New User Form State
  const [newUser, setNewUser] = useState({
    name: "",
    role: "athlete",
  });

  // Add User Function
  const addUser = () => {
    if (!newUser.name) {
      alert("Name is required");
      return;
    }

    const newEntry = {
      id: Date.now(),
      name: newUser.name,
      role: newUser.role,
    };

    setUsers([...users, newEntry]);

    // Clear inputs
    setNewUser({ name: "", role: "athlete" });
  };

  // Delete User
  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <DashboardLayout title="Admin Panel">

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">

        <div className="bg-gray-900 p-6 rounded-xl">
          <h3 className="text-gray-400 text-sm">Total Users</h3>
          <p className="text-blue-400 text-3xl font-bold mt-2">{users.length}</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl">
          <h3 className="text-gray-400 text-sm">Athletes</h3>
          <p className="text-yellow-400 text-3xl font-bold mt-2">
            {users.filter(u => u.role === "athlete").length}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl">
          <h3 className="text-gray-400 text-sm">Coaches</h3>
          <p className="text-green-400 text-3xl font-bold mt-2">
            {users.filter(u => u.role === "coach").length}
          </p>
        </div>

        <div className="bg-gray-900 p-6 rounded-xl">
          <h3 className="text-gray-400 text-sm">Admins</h3>
          <p className="text-red-400 text-3xl font-bold mt-2">
            {users.filter(u => u.role === "admin").length}
          </p>
        </div>

      </div>

      {/* Add User Section */}
      <div className="bg-gray-900 p-6 rounded-xl shadow-lg mb-6">
        <h3 className="text-xl font-bold mb-4">Add New User</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Name"
            className="bg-gray-800 p-2 rounded-lg"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
          />

          <select
            className="bg-gray-800 p-2 rounded-lg"
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
          >
            <option value="athlete">Athlete</option>
            <option value="coach">Coach</option>
            <option value="admin">Admin</option>
          </select>

          <button
            onClick={addUser}
            className="bg-yellow-400 text-black px-4 py-2 rounded-lg"
          >
            Add User
          </button>

        </div>
      </div>

      {/* User Table */}
      <div className="bg-gray-900 p-6 rounded-xl shadow-lg">
        <h3 className="text-xl font-bold mb-4">Manage Users</h3>

        <table className="w-full text-left text-gray-300">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-2">Name</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-gray-700">
                <td className="py-3">{user.name}</td>
                <td className="capitalize">
                  {user.role === "athlete" && <span className="text-yellow-400">Athlete</span>}
                  {user.role === "coach" && <span className="text-green-400">Coach</span>}
                  {user.role === "admin" && <span className="text-red-400">Admin</span>}
                </td>
                <td>
                  <button
                    onClick={() => deleteUser(user.id)}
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

    </DashboardLayout>
  );
};

export default AdminDashboard;
