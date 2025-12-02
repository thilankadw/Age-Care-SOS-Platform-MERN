import React, { useState, useEffect } from 'react';
import BackgroundImage1 from '../assets/homeImg1.jpg';
import BackgroundImage2 from '../assets/homeImg2.jpg';
import BackgroundImage3 from '../assets/homeImg3.jpg';
import { useNavigate } from 'react-router-dom';
import EmergencyList from '../screens/emergencylist';
import api from '../api';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const images = [BackgroundImage1, BackgroundImage2, BackgroundImage3];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [pendingEmergencyList, setpendingEmergencyList] = useState([]);
  const { isAuthenticated, userDetails } = useAuth();
  const navigate = useNavigate();
  const ageCareText = "Caring for loved ones with compassion, respect, and dignity.";

  const getAllPendngEmergency = async () => {
    try {
      const response = await api.get('/emergency/all-pending-emergency');
      if (response.status === 200) {
        setpendingEmergencyList(response.data.emergencylist);
        setpendingEmergencyList(response.data.emergencylist);
      }
    } catch (error) {
      console.error('Error fetching pending emergencies:', error);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        setFade(true);
      }, 1000);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
    getAllPendngEmergency();
  }, []);

  return (
    <div className="mt-10">
      <div className="mt-10">
        {isAuthenticated && (
          <div className="flex justify-end items-start p-4 sm:p-6">
            <button
              className="bg-red-500 text-white py-2 px-4 sm:py-2 sm:px-6 text-sm sm:text-base rounded-lg shadow-md hover:bg-red-600 transition duration-300"
              onClick={() => navigate('/sendEmergency')}
            >
              Send SOS
            </button>
          </div>
        )}
        <div className="flex flex-col min-h-screen">
          <div className="flex items-center justify-center h-full px-4 sm:px-6 lg:px-8">
            <div className="bg-white px-4 sm:px-8 lg:px-12 py-6 sm:py-8 flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl gap-6 lg:gap-8">
              <div className="w-full lg:w-1/2 text-center lg:text-left order-2 lg:order-1">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 uppercase leading-tight">{ageCareText}</h1>
              </div>
              <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2">
                <img
                  src={images[currentImageIndex]}
                  alt="Welcome"
                  className={`w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:w-[400px] h-48 sm:h-56 md:h-64 lg:h-72 xl:h-[300px] object-cover rounded-lg transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}
                />
              </div>
            </div>
          </div>
          <EmergencyList emergencies={pendingEmergencyList} title="Pending Emergencies" />
        </div>
      </div>
    </div>
  );
}
