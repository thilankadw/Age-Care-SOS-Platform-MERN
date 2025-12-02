import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-screen-xl mx-auto px-6">
        {/* Footer Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company Information */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">We Care</h3>
            <p className="text-gray-400">
              Providing exceptional care for people with love, compassion, and commitment.
            </p>
            <div className="flex space-x-6">
              <a href="https://facebook.com" className="hover:text-gray-400">
                <FaFacebook size={24} />
              </a>
              <a href="https://twitter.com" className="hover:text-gray-400">
                <FaTwitter size={24} />
              </a>
              <a href="https://instagram.com" className="hover:text-gray-400">
                <FaInstagram size={24} />
              </a>
              <a href="https://linkedin.com" className="hover:text-gray-400">
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="hover:text-gray-400">About Us</a>
              </li>
              <li>
                <a href="/services" className="hover:text-gray-400">Our Services</a>
              </li>
              <li>
                <a href="/contact" className="hover:text-gray-400">Contact</a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-gray-400">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* New Text Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Get in Touch</h3>
            <p className="text-gray-400">
              If you have any questions or need further information, feel free to reach out to us. We're here to help you!
            </p>
            <p className="text-white font-semibold hover:text-gray-400">
              <a href="mailto:agecare@gmail.com">wecare@gmail.com</a>
            </p>
          </div>
        </div>

        {/* Footer Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-center">
          <p className="text-sm text-gray-400">&copy; 2024 Age Care. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
