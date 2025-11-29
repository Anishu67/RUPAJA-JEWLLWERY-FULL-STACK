import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function ProductPage(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  useEffect(()=>{ axios.get(import.meta.env.VITE_API_URL + '/products/' + id).then(r=>setProduct(r.data)); axios.get(import.meta.env.VITE_API_URL + '/reviews?product=' + id).then(r=>setReviews(r.data)) },[id]);

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    const found = cart.find(x=>x._id===product._id);
    if(found) found.quantity += 1; else cart.push({...product, quantity:1});
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
  };

  return product ? (
    <div className="container mx-auto py-12">
      <div className="grid md:grid-cols-2 gap-8">
        <img src={product.images?.[0]||'/placeholder.jpg'} className="w-full h-96 object-cover rounded" alt={product.name}/>
        <div>
          <h1 className="text-3xl font-serif text-[#6E1B1B]">{product.name}</h1>
          <p className="mt-4 text-gray-700">{product.description}</p>
          <p className="mt-4 font-semibold text-xl">₹{product.price}</p>
          <div className="mt-6 flex gap-3">
            <button onClick={addToCart} className="px-4 py-2 rounded bg-rupajaGold text-[#6E1B1B]">Add to cart</button>
            <button onClick={()=>{ const w = JSON.parse(localStorage.getItem('wishlist')||'[]'); if(!w.find(x=>x._id===product._id)) w.push(product); localStorage.setItem('wishlist',JSON.stringify(w)); alert('Added to wishlist'); }} className="px-4 py-2 rounded border">Wishlist</button>
          </div>
          <section className="mt-8">
            <h3 className="text-xl font-semibold">Customer Reviews</h3>
            {reviews.map(r=> (
              <div key={r._id} className="mt-3 p-3 border rounded">
                <div className="font-semibold">{r.name} — {r.rating}⭐</div>
                <div className="text-sm text-gray-700">{r.comment}</div>
              </div>
            ))}
            <AddReview productId={product._id} onNew={()=> axios.get(import.meta.env.VITE_API_URL + '/reviews?product=' + id).then(r=>setReviews(r.data)) } />
          </section>
        </div>
      </div>
    </div>
  ) : <div className="container mx-auto p-6">Loading...</div>;
}

function AddReview({productId, onNew}) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const submit = async ()=> {
    await axios.post(import.meta.env.VITE_API_URL + '/reviews', { product: productId, name, rating, comment });
    setName(''); setRating(5); setComment('');
    onNew();
  };
  return (
    <div className="mt-4">
      <h4 className="font-semibold">Write a review</h4>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" className="border p-2 rounded w-full mt-2"/>
      <select value={rating} onChange={e=>setRating(Number(e.target.value))} className="border p-2 rounded w-full mt-2">
        {[5,4,3,2,1].map(n=> <option key={n} value={n}>{n} stars</option>)}
      </select>
      <textarea value={comment} onChange={e=>setComment(e.target.value)} className="border p-2 rounded w-full mt-2" rows="3" placeholder="Your review"></textarea>
      <button onClick={submit} className="mt-2 px-4 py-2 rounded bg-[#C89B3C] text-[#6E1B1B]">Submit</button>
    </div>
  );
}
