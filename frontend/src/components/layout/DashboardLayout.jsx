import { useState } from "react";
import Sidebar from "../sidebar/Sidebar";

const DashboardLayout = ({ children, title }) => {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex bg-gray-800 min-h-screen text-white pt-20">

      <Sidebar open={open} />

      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">{title}</h1>

          <button
            onClick={() => setOpen(!open)}
            className="bg-yellow-400 text-black px-4 py-2 rounded-lg"
          >
            Toggle
          </button>
        </div>

        {children}
      </div>

    </div>
  );
};

export default DashboardLayout;
