import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from "../context/AuthContext";
import api from '../api'
import { useNavigate } from 'react-router-dom';

const Review = () => {
  const { id } = useParams(); 
  const { userDetails } = useAuth(); 
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const userId = userDetails._id;

  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    if (!rating || rating < 1 || rating > 5) {
      setError('Rating must be between 1 and 5');
      return;
    }

    if (!userId) {
      setError('User not authenticated');
      return;
    }

    console.log("Submitting review with data:", {
        rating,
        comment,
        reviewBy: userId, 
        emergencyId: id,
      });
    try {
      const response = await api.post('/review/add-review', {
        rating,
        comment,
        emergencyId: id,
      });

      console.log(response.data)

      setSuccess(response.data.message);
      setReviews([...reviews, response.data.review]); 
      setRating(0);
      setComment('');
      setError('');
    } catch (error) {
      console.error('Error adding review:', error);
      setError('Error adding review');
    }

    navigate("/");
  };

  const renderStars = (numStars) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          onClick={() => setRating(i)}
          style={{
            cursor: 'pointer',
            color: i <= numStars ? '#FFD700' : '#ccc',
            fontSize: '1.5rem',
          }}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-lg mx-auto my-10">
      <h3 className="text-2xl font-semibold text-gray-800 mb-4">Submit Your Review</h3>
        
      {success && <div className="bg-green-100 text-green-800 p-4 rounded-md mb-4">{success}</div>}
      {error && <div className="bg-red-100 text-red-800 p-4 rounded-md mb-4">{error}</div>}

      <form onSubmit={handleReviewSubmit} className="space-y-4">
        <div>
          <label htmlFor="rating" className="block text-gray-700">Rating</label>
          <div className="flex space-x-1 mt-2">{renderStars(rating)}</div>
        </div>

        <div>
          <label htmlFor="comment" className="block text-gray-700">Comment</label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
            rows={7}
            className="mt-2 p-2 w-full border border-gray-300 rounded-md shadow-sm resize-none"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
};

export default Review;
