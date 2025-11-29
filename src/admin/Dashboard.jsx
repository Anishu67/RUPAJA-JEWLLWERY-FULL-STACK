import React, { useEffect, useState } from 'react';
import axios from 'axios';
export default function AdminDashboard(){
  const [products, setProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  useEffect(()=>{ axios.get(import.meta.env.VITE_API_URL + '/products').then(r=>setProducts(r.data)); axios.get(import.meta.env.VITE_API_URL + '/reviews').then(r=>setReviews(r.data)) },[]);
  return (<div className="container mx-auto py-8">
    <h1 className="text-2xl font-semibold text-[#6E1B1B]">Admin Dashboard</h1>
    <div className="mt-6 grid md:grid-cols-2 gap-6">
      <div>
        <h2 className="font-semibold">Products</h2>
        <ul className="mt-3 space-y-2">{products.map(p=> <li key={p._id} className="p-2 border rounded">{p.name} — ₹{p.price}</li>)}</ul>
      </div>
      <div>
        <h2 className="font-semibold">Recent Reviews</h2>
        <ul className="mt-3 space-y-2">{reviews.map(r=> <li key={r._id} className="p-2 border rounded">{r.name} on {r.product?.name}: {r.comment}</li>)}</ul>
      </div>
    </div>
  </div>);
}
