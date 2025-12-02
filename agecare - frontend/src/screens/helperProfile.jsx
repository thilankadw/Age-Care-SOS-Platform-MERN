import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import api from "../api";
import ProfileImg from "../assets/user-profile.svg";

export default function HelperProfile() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const emergencyId = searchParams.get("emergencyId");
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setrating] = useState(1);

  const fetchUserDetails = async () => {
    try {
      const response = await api.get(`/user/helper-profile/${id}`);
      setUserDetails(response.data.user);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching user details:", error);
      setLoading(false);
    }
  };

  const getReviews = async () => {
    try {
      const response = await api.get(`/review/get-reviews/${id}`);
      const userReviews = response.data.reviews || [];
      setReviews(userReviews);

      if (userReviews.length > 0) {
        const totalRating = userReviews.reduce((sum, review) => sum + review.rating, 0);
        const averageRating = totalRating / userReviews.length;
        setrating(averageRating.toFixed(2));
      } else {
        setrating(0);
      }
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };


  useEffect(() => {
    if (id) {
      fetchUserDetails();
      getReviews();
    }
  }, [id]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!userDetails) {
    return <p>User not found.</p>;
  }

  const navigateToReview = () => {
    navigate(`/emergency/review/${emergencyId}`);
  };

  const navigateToChat = () => {
    navigate(`/chat-helper/${id}`);
  };

  const renderStars = (numStars) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        style={{
          color: index < numStars ? "#FFD700" : "#ccc",
          fontSize: "1.2rem",
          marginRight: "0.2rem",
        }}
      >
        ★
      </span>
    ));
  };

  return (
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
                alt="Default Profile"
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
            <p>
              <strong>Rating: </strong>
              {rating.toFixed(2)}
              {[...Array(Math.floor(rating))].map((_, index) => (
                <span
                  key={index}
                  style={{
                    color: "#FFD700",
                    fontSize: "1.2rem",
                    marginRight: "0.2rem",
                  }}
                >
                  ★
                </span>
              ))}
            </p>

          </div>
          <button
            onClick={navigateToReview}
            className="mt-6 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            Give a Review
          </button>
          <button
            onClick={navigateToChat}
            className="mt-6 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            Chat
          </button>
        </div>
        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Reviews
          </h2>
          {reviews.length > 0 ? (
            reviews.map((review) => (
              <div
                key={review._id}
                className="border-b border-gray-300 pb-4 mb-4"
              >
                <div className="flex items-center">
                  <p className="font-medium text-gray-800">
                    {review.reviewBy.userName}
                  </p>
                  <div className="ml-4">{renderStars(review.rating)}</div>
                </div>
                <p className="text-gray-600 mt-2">{review.comment}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No reviews available.</p>
          )}
        </div>
      </div>
    </div>
  );
}
