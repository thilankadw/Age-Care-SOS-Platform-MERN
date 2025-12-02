import React from "react";
import { Link } from "react-router-dom";

export default function PendingEmergency() {
  const emergencies = [
    {
      title: "Need Medicine",
      user: "Jone Da Don",
      Massage: "Urgent need for medicine.",
      Address: "123 Main Street, Springfield",
      Email: "jone.dadon@example.com",
      Mobile: "123-456-7890",
      status: "pending",
    },
    {
      title: "Need Food",
      user: "Jane Doe",
      Massage: "Immediate food assistance required.",
      Address: "456 Elm Street, Springfield",
      Email: "jane.doe@example.com",
      Mobile: "987-654-3210",
      status: "pending",
    },
    {
      title: "Need Shelter",
      user: "John Smith",
      Massage: "Seeking temporary shelter.",
      Address: "789 Oak Avenue, Springfield",
      Email: "john.smith@example.com",
      Mobile: "456-789-0123",
      status: "Accepted",
    },
    {
      title: "Need Water",
      user: "Alice Brown",
      Massage: "Clean water needed for survival.",
      Address: "321 Maple Lane, Springfield",
      Email: "alice.brown@example.com",
      Mobile: "789-012-3456",
      status: "pending",
    },
    {
      title: "Need Medicine",
      user: "Michael Clark",
      Massage: "Prescription medicine needed.",
      Address: "654 Pine Road, Springfield",
      Email: "michael.clark@example.com",
      Mobile: "321-654-9870",
      status: "Accepted",
    },
    {
      title: "Need Transport",
      user: "Sarah Lee",
      Massage: "Transportation to hospital required.",
      Address: "987 Birch Boulevard, Springfield",
      Email: "sarah.lee@example.com",
      Mobile: "654-321-0987",
      status: "pending",
    },
  ];

  // Filter emergencies with status "pending"
  const pendingEmergencies = emergencies.filter(
    (emergency) => emergency.status === "pending"
  );

  return (
    <div className="min-h-100 bg-white p-10">
      <h1 className="text-3xl font-semibold text-center text-gray-700 mb-6">
        Pending Emergency
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {pendingEmergencies.map((emergency, index) => (
          <Link
            key={index}
            to={`/emergency/${index}`}
            state={emergency}
            className="bg-white shadow-lg rounded-lg p-4 cursor-pointer hover:shadow-xl transition"
          >
            <h2 className="text-xl font-medium text-gray-800 mb-2">
              Title: {emergency.title}
            </h2>
            <p className="text-gray-600">User: {emergency.user}</p>
            <p className="text-gray-600">Status: {emergency.status}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
