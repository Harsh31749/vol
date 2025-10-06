import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gray-800 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link className="text-white text-2xl font-bold" to="/">Volunteer</Link>
        <div className="flex space-x-4">
          <Link className="text-gray-300 hover:text-white" to="/">Home</Link>
          <Link className="text-gray-300 hover:text-white" to="/events">Events</Link>
          <Link className="text-gray-300 hover:text-white" to="/login">Login</Link>
          <Link className="text-gray-300 hover:text-white" to="/register">Register</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;