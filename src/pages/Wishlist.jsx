import React from 'react';
export default function Wishlist(){
  const items = JSON.parse(localStorage.getItem('wishlist')||'[]');
  return (
    <div className="container mx-auto py-12">
      <h1 className="text-2xl font-semibold text-[#6E1B1B]">Wishlist</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map(i=>(
          <div key={i._id} className="border rounded p-4">
            <img src={i.images?.[0]||'/placeholder.jpg'} className="w-full h-48 object-cover rounded"/>
            <h3 className="mt-2 font-semibold">{i.name}</h3>
            <div className="mt-2 font-semibold">₹{i.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
