import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import ProfileImg from '../assets/user-profile.svg';
import AcceptedList from '../screens/acceptedEmergency';
import RequestedList from '../screens/requestedEmergency';
import api from '../api';
import CompletedEmergency from './completedEmergency';

export default function Profile() {
  const { userDetails, logout } = useAuth();
  const navigate = useNavigate();
  const [acceptedEmergencyList, setAcceptedEmergencyList] = useState([]);
  const [RequestedEmergencyList, setRequestedEmergencyList] = useState([]);
  const [CompletedEmergencyList, setCompletedEmergencyList] = useState([]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getAllAcceptedEmergency = async () => {
    try {
      const response = await api.get('/emergency/all-user-accepted-emergency');
      if (response.status === 200) {
        setAcceptedEmergencyList(response.data.emergencylist);
      }
    } catch (error) {
      console.error('Error fetching accepted emergencies:', error);
    }
  };

  const getAllRequestedEmergency = async () => {
    try {
      const response = await api.get('/emergency/all-user-requested-emergency');
      if (response.status === 200) {
        setRequestedEmergencyList(response.data.emergencylist);
      }
    } catch (error) {
      console.error('Error fetching accepted emergencies:', error);
    }
  };

  const getAllCompletedEmergency = async () => {
    try {
      const response = await api.get('/emergency/all-user-completed-emergency');
      if (response.status === 200) {
        setCompletedEmergencyList(response.data.emergencylist);
        console.log('------Completed Emergency-------')
        console.log(response.data.emergencylist)
        console.log('------Completed Emergency-------')
      }
    } catch (error) {
      console.error('Error fetching accepted emergencies:', error);
    }
  };

  useEffect(() => {
    getAllAcceptedEmergency();
    getAllCompletedEmergency();
    getAllRequestedEmergency();
  }, []);

  return (
    userDetails ? 
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-4 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-lg shadow-lg w-5/6 p-8">
        <h1 className="text-3xl font-semibold text-center text-gray-700 mb-6">
          User Profile
        </h1>
        <div className="flex flex-col items-center space-y-4">
          <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200">
            {userDetails.image ? (
              <img
                src={userDetails.image}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={ProfileImg}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="space-y-4 text-center">
            <p>
              <strong>Name:</strong> {userDetails.firstName} {userDetails.lastName}
            </p>
            <p>
              <strong>Email:</strong> {userDetails.email}
            </p>
            <p>
              <strong>Mobile:</strong> {userDetails.mobile}
            </p>
            <p>
              <strong>Address:</strong> {userDetails.address}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="mt-6 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>

        <div className="flex flex-col items-center justify-center mt-4">
          <div>
            <AcceptedList emergencies={acceptedEmergencyList} title="Accepted Emergencies" />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center mt-4">
          <div>
            <CompletedEmergency emergencies={CompletedEmergencyList} title="Completed Emergencies" />
          </div>
        </div>

        <div className="flex flex-col items-center justify-center mt-4">
          <div>
            <RequestedList emergencies={RequestedEmergencyList} title="Requested Emergencies" />
          </div>
        </div>

      </div>
    </div>
    : <p>Loading...</p>
  );
}