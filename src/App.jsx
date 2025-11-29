import CartDrawer from './components/CartDrawer';
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Collection from './pages/Collection';

export default function App() {
  return (
    <div>
      <Navbar />

      {/* 🔥 Add Cart Drawer just below Navbar */}
      <CartDrawer />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
        </Routes>
      </main>
    </div>
  );
}
