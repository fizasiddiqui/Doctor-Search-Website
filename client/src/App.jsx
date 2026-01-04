import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Doctors from './components/Doctors';
import SpecialtiesPage from './components/SpecialtiesPage';
import Contact from './components/Contact';
import BookAppointment from './components/BookAppointment';
import './App.css';

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/specialties" element={<SpecialtiesPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/book/:id" element={<BookAppointment />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
