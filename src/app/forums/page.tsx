import React from 'react';
import { FaComments, FaShip, FaAnchor, FaUtensils, FaCamera } from 'react-icons/fa';

export default function ForumsPage() {
  const categories = [
    { title: "General Cruising Discussion", icon: <FaComments />, threads: "15.2K", messages: "142K", lastPost: "2 mins ago" },
    { title: "Ship Tracking & Updates", icon: <FaShip />, threads: "8.4K", messages: "56K", lastPost: "12 mins ago" },
    { title: "Port Reviews & Excursions", icon: <FaAnchor />, threads: "12.1K", messages: "89K", lastPost: "1 hour ago" },
    { title: "Cruise Food & Dining", icon: <FaUtensils />, threads: "5.6K", messages: "45K", lastPost: "5 mins ago" },
    { title: "Photo & Video Gallery", icon: <FaCamera />, threads: "3.2K", messages: "22K", lastPost: "3 hours ago" }
  ];

  return (
    <div className="min-h-screen bg-[#f0f2f5] py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
          <div className="bg-[#1a5f7a] p-4 text-white flex justify-between items-center">
            <h1 className="text-2xl font-bold">Vesselsais Community Forums</h1>
            <button className="bg-white text-[#1a5f7a] px-4 py-2 rounded font-bold text-sm hover:bg-gray-100 transition">Create Thread</button>
          </div>
          
          <div className="divide-y divide-gray-200">
            {categories.map((cat, idx) => (
              <div key={idx} className="p-6 flex items-center hover:bg-gray-50 transition cursor-pointer">
                <div className="text-4xl text-[#e8a735] w-16 flex justify-center">{cat.icon}</div>
                <div className="flex-1 px-4">
                  <h2 className="text-xl font-bold text-[#1a5f7a] mb-1">{cat.title}</h2>
                  <p className="text-gray-500 text-sm">Discuss all things related to {cat.title.toLowerCase()}.</p>
                </div>
                <div className="hidden md:flex gap-8 text-center text-sm text-gray-600">
                  <div>
                    <div className="font-bold text-gray-800">{cat.threads}</div>
                    <div>Threads</div>
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">{cat.messages}</div>
                    <div>Messages</div>
                  </div>
                  <div className="text-right min-w-[120px]">
                    <div className="font-bold text-[#1a5f7a]">Last Post</div>
                    <div>{cat.lastPost}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
