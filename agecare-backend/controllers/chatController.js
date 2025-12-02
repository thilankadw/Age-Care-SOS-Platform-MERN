const Chat = require('../models/chat');
const User = require('../models/user');

exports.AddChat = async (req, res) => {
    try {
        const { sender, receiver, message } = req.body;

        if (!sender || !receiver || !message) {
            return res.status(400).json({ message: 'Sender, receiver, and message are required.' });
        }

        const senderUser = await User.findById(sender);
        const receiverUser = await User.findById(receiver);

        if (!senderUser || !receiverUser) {
            return res.status(404).json({ message: 'Sender or receiver not found.' });
        }

        const newChat = new Chat({
            sender,
            receiver,
            message,
        });

        await newChat.save();

        res.status(201).json({
            message: 'Message sent successfully!',
            chat: newChat,
        });
    } catch (error) {
        console.error('Error adding chat message:', error);
        res.status(500).json({ message: 'Error sending message' });
    }
};

exports.GetChats = async (req, res) => {
    try {
        const { senderId, receiverId } = req.params;

        if (!senderId || !receiverId) {
            return res.status(400).json({ message: 'Sender ID and receiver ID are required.' });
        }

        const chats = await Chat.find({
            $or: [
                { sender: senderId, receiver: receiverId },
                { sender: receiverId, receiver: senderId }
            ]
        })
            .sort({ createdAt: 1 })
            .populate('sender', 'userName')
            .populate('receiver', 'userName');

        return res.status(200).json({
            message: 'Chat messages retrieved successfully.',
            chats,
        });
    } catch (error) {
        console.error('Error fetching chat messages:', error);
        return res.status(500).json({ message: 'Internal server error.' });
    }
};
