import { HiMenu } from "react-icons/hi";

const Navbar = ({ toggleSidebar }) => {
  return (
    <div className="h-14 bg-white shadow flex items-center px-4 md:px-6">
      
      <button
        className="md:hidden mr-4"
        onClick={toggleSidebar}
      >
        <HiMenu size={24} />
      </button>

      <h1 className="text-lg font-semibold">React Dashboard</h1>
    </div>
  );
};

export default Navbar;
