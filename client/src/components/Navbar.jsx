import React from "react";
import { Link } from "react-router-dom";
import { FaUserTie } from "react-icons/fa";

const Navbar =() => {
  return (
    <>
      <div className="bg-white border-b border-gray-200 flex justify-between items-center px-8 py-4 shadow-sm">
        {/* Logo Section */}
        <h1 className="text-2xl flex items-center gap-2 font-bold text-blue-600">
          <FaUserTie />
          JobFinder
        </h1>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/home"
            className="text-gray-700 hover:text-blue-600 transition duration-200"
          >
            Home
          </Link>
          <Link
            to="/findJob"
            className="text-gray-700 hover:text-blue-600 transition duration-200"
          >
            Find a Job
          </Link>
          <Link
            to="/about"
            className="text-gray-700 hover:text-blue-600 transition duration-200"
          >
            About
          </Link>
          <Link
            to="/page"
            className="text-gray-700 hover:text-blue-600 transition duration-200"
          >
            Page
          </Link>
          <Link
            to="/contact"
            className="text-gray-700 hover:text-blue-600 transition duration-200"
          >
            Contact
          </Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          
          <Link to="/login" className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition duration-200" >Login</Link>
          <button className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition duration-200">
            SIGN UP
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
