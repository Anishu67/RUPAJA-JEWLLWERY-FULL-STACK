import React from 'react';
import axios from 'axios';
export default function Checkout(){
  const items = JSON.parse(localStorage.getItem('checkout_items')||'[]');
  const proceed = async () => {
    const line = items.map(i=>({ _id:i._id, name:i.name, price:i.price, quantity:i.quantity }));
    const res = await axios.post(import.meta.env.VITE_API_URL + '/checkout', { items: line });
    if(res.data?.url) window.location.href = res.data.url;
  };
  return (
    <div className="container mx-auto py-12">
      <h1 className="text-2xl font-semibold text-[#6E1B1B]">Checkout</h1>
      <div className="mt-6">
        <div className="mb-4">Items: {items.length}</div>
        <button onClick={proceed} className="px-4 py-2 rounded bg-rupajaGold text-[#6E1B1B]">Pay Securely</button>
      </div>
    </div>
  );
}
