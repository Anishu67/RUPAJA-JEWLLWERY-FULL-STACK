import React, { useState } from 'react';
export default function Cart(){
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')||'[]'));
  const update = (i, qty) => { cart[i].quantity = qty; localStorage.setItem('cart', JSON.stringify(cart)); setCart([...cart]); };
  const total = cart.reduce((s,c)=>s + c.price * c.quantity, 0);
  const checkout = () => { localStorage.setItem('checkout_items', JSON.stringify(cart)); window.location.href = '/checkout'; };
  return (
    <div className="container mx-auto py-12">
      <h1 className="text-2xl font-semibold text-[#6E1B1B]">Cart</h1>
      <div className="mt-6 space-y-4">
        {cart.map((c,idx)=>(
          <div key={c._id} className="flex items-center justify-between p-4 border rounded">
            <div>{c.name} x {c.quantity}</div>
            <div>
              <input type="number" value={c.quantity} onChange={e=>update(idx, Number(e.target.value))} className="w-20 p-1 border rounded"/>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-between items-center">
        <div className="font-semibold">Total: ₹{total}</div>
        <button onClick={checkout} className="px-4 py-2 rounded bg-rupajaGold text-[#6E1B1B]">Checkout</button>
      </div>
    </div>
  );
}
