import React, { useState } from "react";
import {
  Search,
  LogOut,
  Users,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 ">
      <div className="flex items-center justify-between px-4 md:px-6 py-3 gap-4">

        
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <div className="relative w-full border border-gray-300 rounded-lg flex items-center">
            <Search className="absolute left-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-12 py-2 rounded-lg outline-none"
            />
            <button className="absolute right-2 p-2 hover:bg-gray-100 rounded-lg">
              <LogOut className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        
        <div className="hidden lg:flex items-center gap-8 flex-1 justify-center">
          {["Dashboard", "Features", "About", "Pricing", "Help", "Contact"].map(
            (item) => (
              <Link
                key={item}
                to="#"
                className="text-gray-700 hover:text-pink-500 font-medium transition-colors"
              >
                {item}
              </Link>
            )
          )}
        </div>

        
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-3 px-3 py-2 bg-[#F5518D] rounded-lg hover:shadow-lg transition-all">
            <div className="relative">
              <div className="w-8 h-8 bg-pink-200 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-pink-600" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-white font-semibold text-sm">John Doe</p>
              <p className="text-pink-100 text-xs">User</p>
            </div>
            <ChevronDown className="w-4 h-4 text-white hidden sm:block" />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden border-t border-gray-200 bg-white px-6 py-4 space-y-4">
          {["Dashboard", "Features", "About", "Pricing", "Help", "Contact"].map(
            (item) => (
              <Link
                key={item}
                to="#"
                className="block text-gray-700 hover:text-pink-500 font-medium"
              >
                {item}
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
