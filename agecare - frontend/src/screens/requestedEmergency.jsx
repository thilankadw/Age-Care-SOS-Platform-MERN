import React from 'react';
import { Link } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

export default function RequestedEmergencies({ emergencies, title }) {
  const { userDetails } = useAuth();

  console.log("Emergencies Data:", emergencies);
  return (
    <div className="min-h-100 bg-white p-10">
      <h1 className="text-3xl font-semibold text-center text-gray-700 mb-6">
        {title || "Requested Emergencies"}
      </h1>
      {emergencies.length === 0 ? (
        <p className="text-center text-gray-600">No emergencies at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {emergencies.map((emergency, index) => (
            <div key={index} className="bg-white shadow-lg rounded-lg p-4 hover:shadow-xl transition">
              {
                emergency.message
                  ? <h2 className="text-xl font-medium text-gray-800 mb-2">{emergency.message}</h2>
                  : <h2 className="text-xl font-medium text-gray-800 mb-4">Emergency Request</h2>
              }
              <h3 className="text-sm font-medium text-gray-600 mb-4">Status: {emergency.status}</h3>
              <div className="flex flex-col gap-4">
                {emergency.status !== 'pending' && (
                  <Link
                    to={`/profile/helperProfile/${emergency.helper}?emergencyId=${emergency._id}`}
                    className="cursor-pointer bg-secondary px-4 py-2 rounded-md text-white text-sm"
                  >
                    View Helper Profile
                  </Link>
                )}
                {emergency.userId === userDetails._id && (
                  <Link
                    to={`/emergency/${emergency._id}`}
                    state={emergency}
                    className="cursor-pointer bg-secondary px-4 py-2 rounded-md text-white text-sm"
                  >
                    View Request
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
