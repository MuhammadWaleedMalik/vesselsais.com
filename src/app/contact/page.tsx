import React from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f0f2f5] py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="bg-[#1a5f7a] p-6 text-white text-center">
          <h1 className="text-3xl font-bold mb-2">Contact Us</h1>
          <p className="text-blue-100">We'd love to hear from you. Send us a message below.</p>
        </div>
        
        <div className="p-8 flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3 space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 border-b pb-2">Get in Touch</h3>
            
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-[#1a5f7a] mt-1 text-xl" />
              <div>
                <h4 className="font-medium text-gray-800">Address</h4>
                <p className="text-sm text-gray-600">123 Cruise Way<br/>Nautical City, NC 12345<br/>United States</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <FaEnvelope className="text-[#1a5f7a] mt-1 text-xl" />
              <div>
                <h4 className="font-medium text-gray-800">Email</h4>
                <p className="text-sm text-gray-600">support@vesselsais.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <FaPhone className="text-[#1a5f7a] mt-1 text-xl" />
              <div>
                <h4 className="font-medium text-gray-800">Phone</h4>
                <p className="text-sm text-gray-600">+1 (555) 123-4567</p>
              </div>
            </div>
          </div>
          
          <div className="md:w-2/3">
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#1a5f7a] focus:border-[#1a5f7a] outline-none" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#1a5f7a] focus:border-[#1a5f7a] outline-none" placeholder="john@example.com" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#1a5f7a] focus:border-[#1a5f7a] outline-none" placeholder="How can we help?" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-[#1a5f7a] focus:border-[#1a5f7a] outline-none" placeholder="Your message here..."></textarea>
              </div>
              
              <button type="button" className="w-full bg-[#1a5f7a] hover:bg-[#0d3b4f] text-white font-bold py-3 px-4 rounded transition-colors duration-300">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
