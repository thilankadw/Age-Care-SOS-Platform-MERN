const express = require('express')
const { Register, Login, RefreshAcessToken } = require('../controllers/authController')

const router = express.Router() 

router.post('/login', Login)
router.post('/register', Register)
router.post('/refresh-access-token', RefreshAcessToken)

module.exports = router