import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

export default function AcceptedEmergency({ emergencies, title }) {
  const { userDetails } = useAuth();
  const acceptedEmergencies = emergencies.filter(emergency => emergency.status === 'accepted');
  return (
    <div className="min-h-100 bg-white p-10">
      <h1 className="text-3xl font-semibold text-center text-gray-700 mb-6">
        {title}
      </h1>
      {acceptedEmergencies.length === 0 ? (
        <p className="text-center text-gray-600">No accepted emergencies at the moment.</p>
      ) : (
        <div className="grid grid-cols-1">
          {acceptedEmergencies.map((emergency, index) => (
            <div key={index} className="bg-white shadow-lg rounded-lg p-4 hover:shadow-xl transition">
              {
                emergency.message
                  ? <h2 className="text-xl font-medium text-gray-800 mb-2">{emergency.message}</h2>
                  : <h2 className="text-xl font-medium text-gray-800 mb-4">I need help.</h2>
              }
              <h3 className="text-x3 font-medium text-gray-800 mb-4">Status: {emergency.status}</h3>

              <div className="flex flex-col gap-4">
                <Link
                  to={`/emergency/${emergency._id}`}
                  state={emergency}
                  className="cursor-pointer bg-secondary px-4 py-2 rounded-md text-white text-sm"
                >
                  {emergency.userId !== userDetails._id ? 'View Request' : null}
                </Link>
                {emergency.userId !== userDetails._id && (
                  <Link
                    to={`/profile/helperProfile/${emergency.userId}?emergencyId=${emergency._id}`}
                    className="cursor-pointer bg-secondary px-4 py-2 rounded-md text-white text-sm"
                  >
                    View User Profile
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
