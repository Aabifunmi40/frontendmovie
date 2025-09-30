import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ token, onLogout }) => {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="space-x-4">
          <Link to="/" className="text-white hover:text-gray-300">Home</Link>
          <Link to="/login" className="text-white hover:text-gray-300">Login</Link>
          <Link to="/register" className="text-white hover:text-gray-300">Register</Link>
          {token && <Link to="/favorites" className="text-white hover:text-gray-300">Favorites</Link>}
        </div>
        {token && (
          <button onClick={onLogout} className="bg-red-500 text-white p-2 rounded hover:bg-red-600">
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;