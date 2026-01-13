import { Home, User } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center"
    >
      <div className="text-2xl font-bold tracking-tight text-gray-900">
        ROOM<span className="text-gray-500">Z</span>
      </div>

      <div className="flex items-center gap-6 text-sm font-medium">
        <Link to="/home" className="flex items-center gap-1 hover:text-black transition">
          <Home size={18}/> Find Rooms
        </Link>

        

        <Link to="/owner/dashboard" className="flex items-center gap-1 hover:text-black transition">
          <User size={18}/> Add Rooms
        </Link>
      </div>
    </motion.nav>
  );
}
