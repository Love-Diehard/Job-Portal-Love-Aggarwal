'use client';

import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/login', { email, password });
      alert(res.data.message);
      router.push('/');
    } catch (err: any) {
      const msg = err?.response?.data?.error || 'Login failed. Please try again.';
      alert(msg);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-xl bg-black/70 border border-blue-600">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Welcome Back</h2>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-transparent border border-gray-600 text-white placeholder-gray-400 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-transparent border border-gray-600 text-white placeholder-gray-400 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
          >
            Login
          </button>
          <p className="text-sm text-center text-gray-300 mt-2">
            First time here?{' '}
            <a href="/signUp" className="text-blue-400 hover:underline">
              Sign up for free!
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
