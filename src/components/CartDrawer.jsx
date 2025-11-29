import React, { useState } from 'react';
import { useCart, useCartDispatch } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';

export default function CartDrawer(){
  const cart = useCart();
  const dispatch = useCartDispatch();
  const [open, setOpen] = useState(false);

  function checkout(){
    // call backend create-checkout-session
    fetch((import.meta.env.VITE_API_URL||'http://localhost:5000/api') + '/create-checkout-session', {
      method: 'POST',
      headers:{ 'Content-Type':'application/json'},
      body: JSON.stringify({ items: cart.items })
    }).then(r=>r.json()).then(data=>{
      if(data.url) window.location = data.url; // redirect to stripe checkout
      else toast.error('Checkout failed');
    }).catch(e => toast.error('Checkout failed'));
  }

  return (
    <>
      <button onClick={()=>setOpen(true)} className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-rupajaMaroon text-white shadow-lg">Cart ({cart.items.length})</button>
      <AnimatePresence>
        {open && (
          <motion.aside initial={{ x: 300 }} animate={{ x: 0 }} exit={{ x: 300 }} className="fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 p-6">
            <h3 className="text-xl font-semibold mb-4">Your cart</h3>
            <div className="space-y-3 overflow-y-auto max-h-[60vh]">
              {cart.items.length === 0 && <div className="text-sm text-gray-500">No items</div>}
              {cart.items.map(it => (
                <div key={it._id} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{it.name}</div>
                    <div className="text-sm text-gray-500">Qty: {it.qty}</div>
                  </div>
                  <div className="text-sm font-semibold">₹{it.price * it.qty}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="text-lg font-semibold">
                Total: ₹{cart.items.reduce((s,i)=>s + i.price*i.qty,0)}
              </div>
              <div>
                <button onClick={()=>dispatch({type:'CLEAR'})} className="mr-2 px-4 py-2 border rounded">Clear</button>
                <button onClick={checkout} className="bg-rupajaMaroon text-white px-4 py-2 rounded">Checkout</button>
              </div>
            </div>

            <button onClick={()=>setOpen(false)} className="absolute top-3 right-3 text-gray-500">Close</button>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
