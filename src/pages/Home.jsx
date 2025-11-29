import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import HeroCarousel from '../components/HeroCarousel';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_ROOT = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    let mounted = true;
    axios.get(`${API_ROOT}/products`)
      .then(res => {
        const d = res.data;
        if (!mounted) return;
        if (Array.isArray(d)) setProducts(d);
        else if (Array.isArray(d?.products)) setProducts(d.products);
        else setProducts([]);
      })
      .catch(err => {
        console.error('Products fetch failed', err);
        toast.error('Could not load products (check backend).');
        setProducts([]);
      })
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  // contact form handler
  async function handleContactSubmit(e) {
    e.preventDefault();
    const fd = new FormData(e.target);
    const body = Object.fromEntries(fd.entries());
    try {
      const res = await fetch(`${API_ROOT}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        toast.success('Message sent — we will contact you soon!');
        e.target.reset();
      } else {
        const json = await res.json().catch(()=>({}));
        toast.error(json.message || 'Failed to send message');
      }
    } catch (err) {
      console.error(err);
      toast.error('Network error sending message');
    }
  }

  return (
    <div>
      {/* Hero carousel */}
      <section className="mt-6">
        <HeroCarousel />
      </section>

      {/* Featured collections */}
      <section className="container container-max mx-auto px-6 py-12">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-2xl font-semibold text-rupajaMaroon mb-6"
        >
          Featured Collections
        </motion.h2>

        {loading ? (
          <div className="text-gray-500">Loading products…</div>
        ) : products.length === 0 ? (
          <div className="text-gray-500">No products available.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map(p => <ProductCard key={p._id || p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* Contact section */}
      <section id="contact" className="bg-white py-12 mt-12">
        <div className="container container-max mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="text-2xl font-serifEleg text-rupajaMaroon"
            >
              Contact Us
            </motion.h3>

            <p className="mt-3 text-gray-600">
              Questions, custom orders, or appointment requests — we’d love to hear from you.
            </p>

            <div className="mt-6 text-sm text-gray-700">
              <p>Phone: <a href="tel:+91-XXXXXXXXXX" className="text-rupajaMaroon">+91 XXXXXXXXXX</a></p>
              <p className="mt-2">Email: <a href="mailto:ruchita@rupaja.com" className="text-rupajaMaroon">ruchita@rupaja.com</a></p>
              <p className="mt-2">Visit: Jewellery by Rupaja, Navi Mumbai</p>
            </div>
          </div>

          <div>
            <form onSubmit={handleContactSubmit} className="space-y-3 bg-[#fffaf8] p-6 rounded-lg shadow">
              <input name="name" required placeholder="Your name" className="w-full p-3 border rounded" />
              <input name="email" type="email" required placeholder="Your email" className="w-full p-3 border rounded" />
              <input name="phone" placeholder="Phone (optional)" className="w-full p-3 border rounded" />
              <textarea name="message" rows="5" placeholder="How can we help?" required className="w-full p-3 border rounded" />
              <div className="flex items-center justify-between">
                <button type="submit" className="px-5 py-2 bg-rupajaMaroon text-white rounded hover:opacity-95 transition">Send Message</button>
                <div className="text-sm text-gray-500">We reply within 24–48 hours</div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* small footer */}
      <footer className="py-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Rupaja Jewellery by Ruchita — handcrafted with love.
      </footer>
    </div>
  );
}
