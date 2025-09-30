import React, { useState } from "react";
import { FaBookOpen, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center space-x-2 text-2xl font-bold text-blue-800"
        >
          <FaBookOpen />
          <span>IELTS Prep Academy</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-gray-600 hover:text-blue-800">
            Home
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-800">
            Courses
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-800">
            About
          </a>
          <a href="#" className="text-gray-600 hover:text-blue-800">
            Contact
          </a>
          <a className="bg-blue-800 text-white px-4 py-2 rounded-full hover:bg-blue-900 transition duration-300">
            Register
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-16 left-0 w-full bg-white shadow-md transition-all duration-300 ${
          isOpen ? "max-h-60" : "max-h-0 overflow-hidden"
        }`}
      >
        <a href="#" className="block py-2 px-6 text-gray-600 hover:bg-gray-100">
          Home
        </a>
        <a href="#" className="block py-2 px-6 text-gray-600 hover:bg-gray-100">
          Courses
        </a>
        <a href="#" className="block py-2 px-6 text-gray-600 hover:bg-gray-100">
          About
        </a>
        <a href="#" className="block py-2 px-6 text-gray-600 hover:bg-gray-100">
          Contact
        </a>
        <div className="px-6 py-4">
          <a className="block text-center bg-blue-800 text-white px-4 py-2 rounded-full hover:bg-blue-900 transition duration-300">
            Register
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
