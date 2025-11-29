import React from 'react';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-soft-lg overflow-hidden transform hover:-translate-y-1 transition">
      <div className="relative">
        <img
          src={product.images?.[0] || 'https://res.cloudinary.com/demo/image/upload/sample.jpg'}
          alt={product.name}
          className="w-full h-56 object-cover product-image"
        />
        <div className="absolute top-3 left-3 bg-white/90 text-sm px-3 py-1 rounded-full border text-[#6E1B1B] shadow">
          {product.category || 'Jewellery'}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[#4b2f2f]">{product.name}</h3>
        <p className="text-sm text-gray-500 mt-1">{product.material || '-'}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-lg font-semibold text-rupajaMaroon">₹{product.price}</div>
          <button className="px-3 py-1 bg-rupajaGold text-[#6E1B1B] rounded-full text-sm font-medium">Add</button>
        </div>
      </div>
    </div>
  );
}
