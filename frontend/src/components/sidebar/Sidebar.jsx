import { Home, User, Users, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = ({ open }) => {
  return (
    <div className={`${open ? "w-64" : "w-16"} bg-gray-900 h-screen p-5 transition-all`}>
      <nav className="flex flex-col gap-6 text-white">

        <Link to="/" className="flex items-center gap-3 hover:text-yellow-400">
          <Home size={20} />
          {open && <span>Home</span>}
        </Link>

        <Link to="/athleteDashboard" className="flex items-center gap-3 hover:text-yellow-400">
          <User size={20} />
          {open && <span>Athlete</span>}
        </Link>

        <Link to="/coachDashboard" className="flex items-center gap-3 hover:text-yellow-400">
          <Users size={20} />
          {open && <span>Coach</span>}
        </Link>

        <Link to="/adminDashboard" className="flex items-center gap-3 hover:text-yellow-400">
          <Shield size={20} />
          {open && <span>Admin</span>}
        </Link>

      </nav>
    </div>
  );
};

export default Sidebar;
