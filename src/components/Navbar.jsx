import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = ({ token, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo or Brand */}
        <div>
          <Link to="/" className="text-white font-bold text-lg">
            MyApp
          </Link>
        </div>

        {/* Hamburger Button (Mobile) */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {/* Hamburger Icon */}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Menu Links */}
        <div className="hidden md:flex space-x-4">
          <Link to="/" className="text-white hover:text-gray-300">
            Home
          </Link>
          {!token && (
            <>
              <Link to="/login" className="text-white hover:text-gray-300">
                Login
              </Link>
              <Link to="/register" className="text-white hover:text-gray-300">
                Register
              </Link>
            </>
          )}
          {token && (
            <Link to="/favorites" className="text-white hover:text-gray-300">
              Favorites
            </Link>
          )}
        </div>

        {/* Logout Button (Desktop) */}
        {token && (
          <div className="hidden md:block">
            <button
              onClick={onLogout}
              className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-2 space-y-2">
          <Link to="/" className="block text-white hover:text-gray-300">
            Home
          </Link>
          {!token && (
            <>
              <Link to="/login" className="block text-white hover:text-gray-300">
                Login
              </Link>
              <Link to="/register" className="block text-white hover:text-gray-300">
                Register
              </Link>
            </>
          )}
          {token && (
            <>
              <Link to="/favorites" className="block text-white hover:text-gray-300">
                Favorites
              </Link>
              <button
                onClick={onLogout}
                className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
