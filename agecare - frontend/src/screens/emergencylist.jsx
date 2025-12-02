import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

export default function PendingEmergency({ emergencies, title }) {
  const { userDetails } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Transport", "Medical", "Hospital", "Other"];

  const filteredEmergencies = selectedCategory === "All"
    ? emergencies
    : emergencies.filter(emergency => emergency.category === selectedCategory);

  return (
    <div className="min-h-100 bg-white p-4 sm:p-6 lg:p-10">
      <h1 className="text-2xl sm:text-3xl font-semibold text-center text-gray-700 mb-4 sm:mb-6">
        {title}
      </h1>

      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-6 sm:mb-8 px-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${
              selectedCategory === category
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredEmergencies.length === 0 ? (
        <p className="text-center text-gray-600 text-sm sm:text-base px-4">No emergencies available for the selected category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {filteredEmergencies.map((emergency, index) => (
            <div key={index} className="bg-white shadow-lg rounded-lg p-4 sm:p-5 lg:p-6 hover:shadow-xl transition-shadow duration-300 flex flex-col">
              {
                emergency.message
                  ? <h2 className="text-lg sm:text-xl font-medium text-gray-800 mb-3 sm:mb-4 flex-grow">{emergency.message}</h2>
                  : <h2 className="text-lg sm:text-xl font-medium text-gray-800 mb-3 sm:mb-4 flex-grow">I need a help.</h2>
              }
              <Link
                to={`/emergency/${emergency._id}`}
                state={emergency}
                className='cursor-pointer bg-secondary px-4 py-2 sm:py-3 rounded-md text-white text-xs sm:text-sm font-medium hover:bg-opacity-90 transition-all duration-200 text-center mt-auto'
              >
                { emergency.userId !== userDetails._id
                  ? 'Give help' : 'View Request'
                }
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
