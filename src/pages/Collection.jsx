import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

export default function Collection(){
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get((import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '/products')
      .then(res => {
        const data = res.data;
        if (Array.isArray(data)) setProducts(data);
        else if (Array.isArray(data.products)) setProducts(data.products);
        else setProducts([]);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container container-max mx-auto px-6 py-12">
      <h1 className="text-3xl font-serifEleg text-rupajaMaroon mb-6">Collection</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map(p => <ProductCard key={p._id || p.id} product={p} />)}
      </div>
    </div>
  );
}
