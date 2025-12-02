import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const ContactUsPage = () => {
  return (
    <div className="max-w-3xl mx-auto my-10 bg-white p-6 rounded-lg shadow-lg space-y-8">
      <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>
      <p className="text-center text-gray-600 mb-8">
        For any inquiries or emergencies, please reach out to the system owners through the following methods:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex items-center space-x-4">
          <FaPhoneAlt className="text-blue-500 text-3xl" />
          <div>
            <h3 className="font-semibold text-lg">Phone</h3>
            <p className="text-gray-700">+1 234 567 890</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <FaEnvelope className="text-blue-500 text-3xl" />
          <div>
            <h3 className="font-semibold text-lg">Email</h3>
            <p className="text-gray-700">support@agecare.com</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <FaMapMarkerAlt className="text-blue-500 text-3xl" />
          <div>
            <h3 className="font-semibold text-lg">Office Address</h3>
            <p className="text-gray-700">123 AgeCare St, Suite 45, City, Country</p>
          </div>
        </div>


      </div>

      <div className="text-center">
        <h3 className="font-semibold text-lg mb-2">Follow Us</h3>
        <div className="flex justify-center space-x-6">
          <a href="https://facebook.com/agecare" className="text-blue-600 text-2xl hover:text-blue-800">
            <FaFacebook />
          </a>
          <a href="https://twitter.com/agecare" className="text-blue-400 text-2xl hover:text-blue-600">
            <FaTwitter />
          </a>
          <a href="https://instagram.com/agecare" className="text-pink-500 text-2xl hover:text-pink-700">
            <FaInstagram />
          </a>
        </div>
      </div>


    </div>
  );
};

export default ContactUsPage;
