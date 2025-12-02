import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from '../api';

export default function SendEmergency() {
  const [message, setMessage] = useState("I need a help.");
  const [category, setCategory] = useState("");
  const [responseMessage, setResponseMessage] = useState("");
  const [showMessageField, setShowMessageField] = useState(true);
  const { userDetails } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          const payload = {
            userId: userDetails.userId,
            message: message.trim() || null,
            category: category || "Transport",
            location: { latitude, longitude },
          };

          console.log(payload)

          const response = await api.post('/emergency/add-new-emergency', payload);

          if (response.status === 200) {
            setResponseMessage("Emergency Created Successfully, someone will come to help.");
          } else {
            setResponseMessage("Failed to create emergency.");
          }
          setMessage("I need a help.");
          setCategory("Transport");
          setShowMessageField(true);
        },
        (error) => {
          setResponseMessage("Unable to fetch location. Please enable location services.");
        }
      );
    } catch (error) {
      setResponseMessage(error.response?.data?.message || "An error occurred.");
    }
  };

  return (
    <div className="flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8 h-[500px]">
      <div className="bg-white p-8 rounded-lg shadow-lg w-[800px]">
        <h1 className="text-3xl font-semibold text-center text-gray-700 mb-6">
          Create Emergency
        </h1>

        {responseMessage && (
          <p
            className={`text-center mb-4 ${
              responseMessage.includes("Successfully")
                ? "text-green-500"
                : "text-red-500"
            }`}
          >
            {responseMessage}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {showMessageField && (
            <div className="flex flex-col mb-6">
              <label
                htmlFor="message"
                className="block text-gray-600 font-medium mb-2"
              >
                Emergency Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                placeholder="Describe your emergency"
              ></textarea>
            </div>
          )}

          {showMessageField && (
            <div className="flex flex-col mb-6">
              <label
                htmlFor="category"
                className="block text-gray-600 font-medium mb-2"
              >
                Emergency Category
              </label>
              <select
                id="category"
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Transport" selected>Transport</option>
                <option value="Medical">Medical</option>
                <option value="Hospital">Hospital</option>
                <option value="Other">Other</option>
              </select>
            </div>
          )}

          <div className="flex justify-center space-x-4">
            {!showMessageField && (
              <button
                type="button"
                onClick={() => setShowMessageField(true)}
                className="bg-gray-300 text-gray-700 py-2 px-3 rounded-md hover:bg-gray-400 focus:outline-none"
              >
                Add Message
              </button>
            )}
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 px-3 rounded-md hover:bg-blue-700 focus:outline-none"
            >
              Send SOS
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
