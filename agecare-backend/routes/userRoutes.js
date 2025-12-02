const express = require('express');
const {UserProfile, HelperProfile} = require('../controllers/userController')
const {verifyToken} = require('../utils/token');

const router = express.Router() 

router.get('/user-profile', verifyToken, UserProfile)
router.get('/helper-profile/:id', verifyToken, HelperProfile)

module.exports = router