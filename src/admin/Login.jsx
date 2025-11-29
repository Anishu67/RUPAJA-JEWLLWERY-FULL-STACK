import React, { useState } from 'react';
import axios from 'axios';
export default function AdminLogin(){ 
  const [user,setUser]=useState(''); const [pass,setPass]=useState('');
  const submit=async()=>{
    const res = await axios.post(import.meta.env.VITE_API_URL + '/admin/auth/login', { username: user, password: pass });
    localStorage.setItem('admin_token', res.data.token);
    window.location.href = '/admin';
  };
  return (<div className="container mx-auto py-12">
    <h1 className="text-2xl font-semibold">Admin Login</h1>
    <input value={user} onChange={e=>setUser(e.target.value)} placeholder="username" className="border p-2 mt-4 w-full"/>
    <input value={pass} onChange={e=>setPass(e.target.value)} placeholder="password" type="password" className="border p-2 mt-4 w-full"/>
    <button onClick={submit} className="mt-4 px-4 py-2 bg-rupajaGold text-[#6E1B1B] rounded">Login</button>
  </div>);
}
