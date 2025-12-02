import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";
import api from "../api";

export default function EmergencyDetail() {
  const { id } = useParams();
  const [emergencydata, setemergencydata] = useState(null);
  const { userDetails } = useAuth();
  const [loading, setLoading] = useState(true);
  const [userLocation, setUserLocation] = useState(null);
  const navigate = useNavigate();

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyAU8v7o8ishhN-uL06_4kjGn9znIU8NLQw",
  });

  const getEmergencyData = async () => {
    try {
      const response = await api.get(`/emergency/emergency-data/${id}`);
      if (response.status === 200) {
        setemergencydata(response.data.emergencydata);
        console.log(response.data.emergencydata);
        setLoading(false);
      }
    } catch (error) {
      console.error("Error fetching data.", error);
    }
  };

  const handleAccept = async () => {
    try {
      const response = await api.post(`/emergency/accept-emergency-request/${id}`);
      if (response.status === 200) {
        alert(response.data.message);
      }
      
    } catch (error) {
      console.error("Error accepting request.", error);
    }
  };

  const handleComplete = async () => {
    try {
      const response = await api.post(`/emergency/complete-emergency-request/${id}`);
      if (response.status === 200) {
        alert("Request completed");
      }
    } catch (error) {
      console.error("Error completing request.", error);
    }
  };

  const navigateToReview = () => {
    navigate(`/emergency/review/${emergencydata.id}`);
  };

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        console.error("Error getting user location:", error);
        setUserLocation({ lat: 7.4818, lng: 80.3609 });
      }
    );
  }, []);

  useEffect(() => {
    if (!userDetails || !emergencydata) {
      setLoading(true);
      getEmergencyData();
    }
    console.log(userDetails)
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  const emergencyCoordinates = emergencydata?.location?.coordinates || [7.4818, 80.3609];
  const emergencyLat = emergencyCoordinates[1];
  const emergencyLng = emergencyCoordinates[0];

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col justify-center items-center">
      <h1 className="text-3xl font-semibold text-center text-gray-700 mb-6">
        Emergency Details
      </h1>
      <div className="bg-white shadow-lg rounded-lg p-6 min-w-[700px] mx-auto">
        {emergencydata?.message ? (
          <h2 className="text-xl font-medium text-gray-800 mb-4">{emergencydata.message}</h2>
        ) : (
          <h2 className="text-xl font-medium text-gray-800 mb-4">No message.</h2>
        )}
        <p className="text-gray-600 mb-2">
          <strong>User: </strong>
          {emergencydata?.helper === userDetails._id || emergencydata?.user === userDetails._id
            ? emergencydata?.firstname
            : emergencydata?.firstname?.substring(0, 3) + '...'}
        </p>

        <p className="text-gray-600 mb-2">
          <strong>Address: </strong>
          {emergencydata?.helper === userDetails._id || emergencydata?.user === userDetails._id
            ? emergencydata?.address
            : emergencydata?.address?.substring(0, 3) + '...'}
        </p>

        <p className="text-gray-600 mb-4">
          <strong>Mobile: </strong>
          {emergencydata?.helper === userDetails._id || emergencydata?.user === userDetails._id
            ? emergencydata?.mobile
            : emergencydata?.mobile?.substring(0, 3) + '...'}
        </p>

        {emergencydata?.status === "pending" && emergencydata.user != userDetails._id ? (
          <button
            onClick={handleAccept}
            className="w-full bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-900 transition duration-200"
          >
            Accept Request
          </button>
        ) : emergencydata?.status === "accepted" && emergencydata.user == userDetails._id ? (
          <button
            onClick={handleComplete}
            className="w-full bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-900 transition duration-200"
          >
            Complete Help
          </button>
        ) : emergencydata?.status === "completed" && emergencydata.user == userDetails._id ? (
          <button
            onClick={navigateToReview}
            className="w-full bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-900 transition duration-200"
          >
            Give a Review
          </button>
        ) : null}
      </div>

      <div className="w-[700px] flex justify-center mt-10 bg-white p-4 rounded-xl">
        {userLocation && isLoaded ? (
          <GoogleMap
            mapContainerStyle={{ width: "100%", height: "400px" }}
            center={{
              lat: emergencyLat || userLocation.lat,
              lng: emergencyLng || userLocation.lng,
            }}
            zoom={10}
          >
            {emergencydata?.location && (
              <Marker
                position={{
                  lat: emergencyLat,
                  lng: emergencyLng,
                }}
                label="Emergency Location"
              />
            )}
            <Marker
              position={userLocation}
              label="Your Location"
              icon={{
                url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png",
              }}
            />
          </GoogleMap>
        ) : (
          <div>Loading Map or Location...</div>
        )}
      </div>
    </div>
  );
}
