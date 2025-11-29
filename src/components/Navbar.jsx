import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  return (
    <header className="w-full bg-transparent py-4">
      <div className="container container-max mx-auto flex items-center justify-between px-6">
        <Link to="/" className="text-lg md:text-xl font-serifEleg font-bold text-rupajaMaroon">Rupaja Jewellery by Ruchita</Link>
        <nav className="space-x-6 text-sm font-medium text-[#4b2f2f]">
          <Link to="/collection" className="hover:text-rupajaMaroon transition">Collections</Link>
          <Link to="/wishlist" className="hover:text-rupajaMaroon transition">Wishlist</Link>
          <Link to="/cart" className="hover:text-rupajaMaroon transition">Cart</Link>
        </nav>
      </div>
    </header>
  );
}
