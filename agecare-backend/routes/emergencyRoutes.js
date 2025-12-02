const express = require('express')
const {AddEmergency, AcceptRequest, CompleteRequest, UpdateStatus, AllPendingEmergency, UserRequestedAllEmergency, UserAcceptedAllEmergency, UserCompletedAllEmergency, EmergencyDetails} = require('../controllers/emergencyController')
const {verifyToken} = require('../utils/token')

const router = express.Router()

router.post('/add-new-emergency', verifyToken, AddEmergency)
router.post('/accept-emergency-request/:emergencyId', verifyToken, AcceptRequest)
router.post('/complete-emergency-request/:emergencyId', verifyToken, CompleteRequest)
router.put('/update-emergency-status/:emergencyId', verifyToken, UpdateStatus)
router.get('/all-pending-emergency', verifyToken, AllPendingEmergency)
router.get('/all-user-requested-emergency', verifyToken, UserRequestedAllEmergency)
router.get('/all-user-accepted-emergency', verifyToken, UserAcceptedAllEmergency)
router.get('/all-user-completed-emergency', verifyToken, UserCompletedAllEmergency)
router.get('/emergency-data/:emergencyId', verifyToken, EmergencyDetails)

module.exports = router