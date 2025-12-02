import React, { useState, useEffect } from "react";
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { useParams } from 'react-router-dom';

const Chat = () => {
  const { userDetails } = useAuth();
  const userId = userDetails._id;
  const { id } = useParams();

  const getChats = async () => {
    try {
      const response = await api.get(`/chat/get-chats/${userId}/${id}`);
      console.log(response.data.chats);
      setMessages(response.data.chats); 
    } catch (error) {
      console.error("Error fetching chats:", error);
    }
  };

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    if (id) {
      getChats();
    }
  }, [id]);

  const handleSend = async () => {
    if (newMessage.trim()) {
      const message = {
        sender: userId,
        receiver: id,
        message: newMessage,
      };

      try {
        await api.post('/chat/add-chat', message);
        setMessages([...messages, { id: Date.now(), text: newMessage, sender: userId }]);
        setNewMessage("");
      } catch (error) {
        console.error("Error sending message:", error);
      }
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="bg-blue-500 text-white text-lg font-semibold py-4 text-center shadow-md">
        Chat Here
      </header>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length > 0 ? (
          messages.map((message) => (
            <div
              key={message._id}  
              className={`flex ${message.sender._id === userId ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs p-3 rounded-lg ${
                  message.sender._id === userId
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-800"
                }`}
              >
                {message.message}
              </div>
            </div>
          ))
        ) : (
          <p>No messages yet.</p>  // Display a fallback if no messages
        )}
      </div>
      <div className="sticky bottom-0 bg-white border-t shadow-md">
        <div className="flex items-center p-4">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button
            onClick={handleSend}
            className="ml-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
