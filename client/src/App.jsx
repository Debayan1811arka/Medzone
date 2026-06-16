import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import DoctorList from './components/DoctorList';
import MedicineStock from './components/MedicineStock';
import Contact from './components/Contact';
import Buying from './components/Buying';
import Booking from './components/Booking';
import Bill from './components/Bill';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-200">

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctors" element={<DoctorList />} />
        <Route path="/medicines" element={<MedicineStock />} />
        <Route path="/contact" element={<Contact />} />

        {/* New Routes */}
        <Route path="/buying" element={<Buying />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/bill" element={<Bill />} />
      </Routes>

    </div>
  );
};

export default App;