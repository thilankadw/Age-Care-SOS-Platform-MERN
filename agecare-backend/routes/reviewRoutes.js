// routes/reviewRoutes.js
const express = require('express');
const { AddReview ,GetReviews} = require('../controllers/reviewController');
const {verifyToken} = require('../utils/token')

const router = express.Router();

router.post('/add-review', verifyToken, AddReview);
router.get('/get-reviews/:id', verifyToken, GetReviews);

module.exports = router;
