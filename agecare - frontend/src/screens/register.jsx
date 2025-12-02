import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
    dob: "",
    mobile: "",
    gender: "",
    address: "",
    nic: "",
  });
  const { login } = useAuth(); 
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
  
    if (name === "mobile") {
      if (/^[0-9]*$/.test(value) && value.length <= 10) {
        setFormData({ ...formData, [name]: value });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `https://agecare-backend.vercel.app/auth/register`,
        formData
      );

      const { accessToken, user } = response.data;

      if (accessToken) {
        login({ accessToken, ...user });
        console.log('User details:', user);
        console.log('Access Token:', accessToken);
        localStorage.setItem('acessToken', accessToken)

        navigate("/");
      }

      setMessage("Registration successful!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "An error occurred. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-4 px-4 sm:px-6 lg:px-8">
      <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-lg">
        <h1 className="text-2xl font-semibold text-center text-gray-700 mb-6">
          Create an Account
        </h1>

        {message && (
          <p className={`text-center ${message.includes("successful") ? "text-green-500" : "text-red-500"} mb-4`}>
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex space-x-4 mb-4">
            <div className="flex flex-col w-1/2">
              <label htmlFor="firstName" className="block text-gray-600 font-medium mb-2">
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="flex flex-col w-1/2">
              <label htmlFor="lastName" className="block text-gray-600 font-medium mb-2">
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          {[
            { label: "Username", name: "userName", type: "text" },
            { label: "Email", name: "email", type: "email" },
            { label: "Password", name: "password", type: "password" },
            { label: "Date of Birth", name: "dob", type: "date" },
          ].map(({ label, name, type }) => (
            <div key={name} className="flex flex-col mb-4">
              <label htmlFor={name} className="block text-gray-600 font-medium mb-2">
                {label}
              </label>
              <input
                type={type}
                id={name}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          ))}

          <div className="flex flex-col mb-4">
            <label htmlFor="mobile" className="block text-gray-600 font-medium mb-2">
              Mobile Number
            </label>
            <input
              type="text"
              id="mobile"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter mobile number"
              required
            />
          </div>

          <div className="flex flex-col mb-4">
            <label htmlFor="gender" className="block text-gray-600 font-medium mb-2">
              Gender
            </label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {[
            { label: "Address", name: "address", type: "text" },
            { label: "NIC", name: "nic", type: "text" },
          ].map(({ label, name, type }) => (
            <div key={name} className="flex flex-col mb-4">
              <label htmlFor={name} className="block text-gray-600 font-medium mb-2">
                {label}
              </label>
              <input
                type={type}
                id={name}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          ))}

          <div className="flex justify-center">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none"
            >
              Sign Up
            </button>
          </div>

          <div className="flex justify-center mt-4 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <a href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                Login
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
