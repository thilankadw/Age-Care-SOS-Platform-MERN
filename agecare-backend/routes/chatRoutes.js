const express = require('express');
const { AddChat , GetChats} = require('../controllers/chatController');
const {verifyToken} = require('../utils/token')

const router = express.Router();

router.post('/add-chat', verifyToken, AddChat);
router.get('/get-chats/:senderId/:receiverId', verifyToken, GetChats);

module.exports = router;
