import React from "react";
import petIconImage from "../assets/agecare.svg";

const PetIcon = () => {
  return (
    <a href="/">
      <div className="flex items-center p-4">
        <img
          src={petIconImage}
          alt="Pet Icon"
          className="w-12 h-12 mr-4"
        />
        <p className="text-gray-700 font-semibold text-lg">
          <b>
            <span className="text-blue-600">We</span>{" "}
            <span className="text-green-600">Care</span>
          </b>
        </p>
      </div>
    </a>
  );
};

export default PetIcon;
