import { Link, useLocation } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { BsBoxSeam } from "react-icons/bs";

const Sidebar = ({ isOpen, closeSidebar }) => {
  const location = useLocation();

  const linkClass = (path) =>
    `flex items-center gap-3 px-3 py-2 rounded-md transition
     ${
       location.pathname === path
         ? "bg-gray-700 text-white"
         : "text-gray-300 hover:bg-gray-700 hover:text-white"
     }`;

  return (
    <>
      
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
        />
      )}

      <div
        className={`fixed md:static z-40 min-h-screen w-64 bg-gray-800 p-5 transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >
        <h2 className="text-xl font-bold text-white mb-8">
          Admin Panel
        </h2>

        <nav className="flex flex-col space-y-2">
          <Link to="/" className={linkClass("/")} onClick={closeSidebar}>
            <MdDashboard size={20} />
            <span>Dashboard</span>
          </Link>

          <Link to="/users" className={linkClass("/users")} onClick={closeSidebar}>
            <FaUsers size={20} />
            <span>Users</span>
          </Link>

          <Link to="/orders" className={linkClass("/orders")} onClick={closeSidebar}>
            <BsBoxSeam size={20} />
            <span>Orders</span>
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
