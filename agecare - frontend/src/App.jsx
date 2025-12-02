import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './index.css';
import Home from './screens/home';
import Register from './screens/register';
import Login from './screens/login';
import Profile from './screens/profile';
import Navbar from './components/navbar';
import  SendEmergency  from './screens/sendEmergency';
import Footer from './components/footer'
import EmergencyDetail from './screens/emergencyDetails';
import AboutUs from './screens/aboutUs';
import Help from './screens/help';
import ContactUs from './screens/contactUs';
import Review from './screens/review';
import HelperProfile from './screens/helperProfile';
import Chat from './screens/chatSections';

function App() {
  return (
    
    <Router>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/sendEmergency" element={<SendEmergency />} />
        <Route path="/emergency/:id" element={<EmergencyDetail />} />
        <Route path='/about' element={<AboutUs/>}/>
        <Route path='/help' element={<Help/>}/>
        <Route path='/contact' element={<ContactUs/>}/>
        <Route path='/emergency/review/:id' element={<Review/>}/>
        <Route path='/profile/helperProfile/:id' element={<HelperProfile/>}/>
        <Route path='/chat-helper/:id' element={<Chat/>}/>
      </Routes>
      <Footer/>
    </Router>
    
  );
}

export default App;
