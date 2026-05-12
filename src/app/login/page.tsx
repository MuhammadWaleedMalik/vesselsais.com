"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FaUser, FaLock, FaSignInAlt, FaGoogle, FaFacebookF } from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';

const PRIMARY_COLOR = "#1a5f7a";

export default function LoginPage() {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login({ email: formData.email, password: formData.password });
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] py-12 px-4 flex justify-center items-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md overflow-hidden">
        
        {/* Header */}
        <div className="p-6 text-white text-center" style={{ backgroundColor: PRIMARY_COLOR }}>
          <h1 className="text-2xl font-bold mb-1">Welcome Back</h1>
          <p className="text-blue-100 text-sm">Log in to your Vesselsais account</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaUser className="text-gray-400" />
                </div>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 outline-none transition"
                  placeholder="Enter your email" 
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 outline-none transition"
                  placeholder="Enter your password" 
                />
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="mr-2 rounded border-gray-300 text-[#1a5f7a] focus:ring-[#1a5f7a]" 
                />
                <span className="text-gray-600">Stay logged in</span>
              </label>
              <Link href="/help" className="font-medium hover:underline" style={{ color: PRIMARY_COLOR }}>
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full text-white font-bold py-3 px-4 rounded transition-colors duration-300 flex justify-center items-center gap-2"
              style={{ backgroundColor: PRIMARY_COLOR }}
            >
              <FaSignInAlt /> Log in
            </button>
          </form>

          {/* Social Login */}
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button className="w-full inline-flex justify-center items-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
                <FaGoogle className="text-red-500 mr-2 text-lg" />
                Google
              </button>
              <button className="w-full inline-flex justify-center items-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-[#1877f2] hover:bg-gray-50 transition">
                <FaFacebookF className="mr-2 text-lg" />
                Facebook
              </button>
            </div>
          </div>

        </div>
        
        {/* Footer */}
        <div className="bg-gray-50 p-4 border-t text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link href="/register" className="font-bold hover:underline" style={{ color: PRIMARY_COLOR }}>
            Sign up now
          </Link>
        </div>

      </div>
    </div>
  );
}
