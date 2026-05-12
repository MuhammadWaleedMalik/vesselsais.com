"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { FaUser, FaLock, FaEnvelope, FaUserPlus, FaInfoCircle, FaBriefcase, FaCalendarAlt, FaIdCard } from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';

const PRIMARY_COLOR = "#1a5f7a";

export default function RegisterPage() {
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    description: '',
    experience: '',
    age: '',
    agreeTerms: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (!formData.agreeTerms) {
      alert("You must agree to the Terms and Rules.");
      return;
    }
    
    await signup(formData);
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] py-12 px-4 flex justify-center items-center">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-md overflow-hidden">
        
        {/* Header */}
        <div className="p-6 text-white text-center" style={{ backgroundColor: PRIMARY_COLOR }}>
          <h1 className="text-2xl font-bold mb-1">Create an Account</h1>
          <p className="text-blue-100 text-sm">Join the Vesselsais community today</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaUser className="text-gray-400" />
                </div>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 outline-none transition"
                  placeholder="Username" 
                />
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaIdCard className="text-gray-400" />
                </div>
                <input 
                  type="text" 
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 outline-none transition"
                  placeholder="Full Name" 
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="text-gray-400" />
                </div>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 outline-none transition"
                  placeholder="Email" 
                />
              </div>
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaCalendarAlt className="text-gray-400" />
                </div>
                <input 
                  type="number" 
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 outline-none transition"
                  placeholder="Age" 
                />
              </div>
            </div>

            {/* Password */}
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
                  placeholder="Password" 
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input 
                  type="password" 
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 outline-none transition"
                  placeholder="Confirm Password" 
                />
              </div>
            </div>

            {/* Experience */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaBriefcase className="text-gray-400" />
                </div>
                <input 
                  type="text" 
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 outline-none transition"
                  placeholder="e.g. 5 years in maritime industry" 
                />
              </div>
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description / Bio</label>
              <div className="relative">
                <div className="absolute top-3 left-3 flex items-start pointer-events-none">
                  <FaInfoCircle className="text-gray-400" />
                </div>
                <textarea 
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 outline-none transition"
                  placeholder="Tell us about yourself..." 
                />
              </div>
            </div>

            {/* Agree Terms */}
            <div className="md:col-span-2 flex items-start pt-2">
              <div className="flex items-center h-5">
                <input 
                  id="agreeTerms"
                  name="agreeTerms"
                  type="checkbox" 
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-gray-300 text-[#1a5f7a] focus:ring-[#1a5f7a]" 
                />
              </div>
              <div className="ml-2 text-sm">
                <label htmlFor="agreeTerms" className="text-gray-600">
                  I agree to the <Link href="/terms" className="font-semibold hover:underline" style={{ color: PRIMARY_COLOR }}>Terms and Rules</Link> and <Link href="/privacy" className="font-semibold hover:underline" style={{ color: PRIMARY_COLOR }}>Privacy Policy</Link>.
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2">
              <button 
                type="submit" 
                className="w-full text-white font-bold py-3 px-4 rounded mt-4 transition-colors duration-300 flex justify-center items-center gap-2"
                style={{ backgroundColor: PRIMARY_COLOR }}
              >
                <FaUserPlus /> Sign Up
              </button>
            </div>
          </form>

        </div>
        
        {/* Footer */}
        <div className="bg-gray-50 p-4 border-t text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="font-bold hover:underline" style={{ color: PRIMARY_COLOR }}>
            Log in here
          </Link>
        </div>

      </div>
    </div>
  );
}
