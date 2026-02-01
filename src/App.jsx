import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import OnboardingPage from './pages/OnboardingPage'; 
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import PediatricianPage from './pages/PediatricianPage';
import DoctorDetailsPage from './pages/DoctorDetailsPage'; 
import BookAppointmentPage from './pages/BookAppointmentPage'; 
import BookingDetailsPage from './pages/BookingDetailsPage'; 
import ParentProfilePage from './pages/ParentProfilePage'; 
import AdminDashboard from './pages/AdminDashboard';
import './App.css'

function App() {
  
  return (
    <Router>
<Routes> <Route path="/" element={ <OnboardingPage/>} /> 
  <Route path="/signup" element={<SignupPage />} /> 
  <Route path="/login" element={<LoginPage />} /> 
  <Route path="/pediatrician" element={<PediatricianPage />} /> 
    <Route path="/doctor-details" element={<DoctorDetailsPage />} /> 
    <Route path="/book-appointment" element={<BookAppointmentPage />} /> 
    <Route path="/booking-details" element={<BookingDetailsPage />} /> 
    <Route path="/parent-profile" element={<ParentProfilePage />} /> 
    <Route path="/admin-dashboard" element={<AdminDashboard />} />
</Routes>
    </Router>
      
  )
}

export default App
