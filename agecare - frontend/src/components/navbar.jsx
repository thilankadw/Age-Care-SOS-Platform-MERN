import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ProfileImgForNavbar from '../assets/user-profile-Navbar.svg';
import Logo from './logo'

const Navbar = () => {
  const { isAuthenticated, userDetails } = useAuth();
  const navigate = useNavigate();

  const handleProfileNavigation = () => {
    navigate('/profile'); // Redirect to the profile page
  };

  return (
    <nav className="bg-gray-900 text-white shadow p-4">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-16">
          <div className="flex-1 flex items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex-shrink-0 pt-1.5  font-bold text-lg">
              <Logo/>
            </div>
            <div className="ml-10 pt-7 flex items-baseline space-x-4">
              <a
                href="/"
                className="hover:text-gray-500 px-3 py-2 rounded-md text-sm font-medium"
                style={{ lineHeight: '1.6' }}
              >
                Home
              </a>
              <a
                href="/about"
                className="hover:text-gray-500 px-3 py-2 rounded-md text-sm font-medium"
                style={{ lineHeight: '1.6' }}
              >
                About
              </a>
               <a
                href="/help"
                className="hover:text-gray-500 px-3 py-2 rounded-md text-sm font-medium"
                style={{ lineHeight: '1.6' }}
              >
                Help
              </a>
              <a
                href="/contact"
                className="hover:text-gray-500 px-3 py-2 rounded-md text-sm font-medium"
                style={{ lineHeight: '1.6' }}
              >
                Contact Us
              </a>
            </div>
          </div>
          <div className="flex  items-center">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="" style={{ lineHeight: '1.6' }}>
                  Welcome, {userDetails?.userName}
                </span>
                {/* Profile SVG Image */}
                <button
                  onClick={handleProfileNavigation}
                  className="p-2 rounded-md focus:outline-none hover:bg-gray-100"
                >
                  <img
                    src={ProfileImgForNavbar}
                    alt="Profile"
                    className="h-8 w-8"
                  />
                </button>
              </div>
            ) : (
              <div className="flex space-x-4">
                <a
                  href="/login"
                  className="text-white hover:text-gray-600 px-3 py-2 rounded-md text-sm font-medium"
                  style={{ lineHeight: '1.6' }}
                >
                  Login
                </a>
                <a
                  href="/register"
                  className="text-white hover:text-gray-600 px-3 py-2 rounded-md text-sm font-medium"
                  style={{ lineHeight: '1.6' }}
                >
                  Register
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
