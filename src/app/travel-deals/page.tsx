import React from 'react';
import { FaTag, FaCalendarAlt } from 'react-icons/fa';

export default function TravelDealsPage() {
  const deals = [
    { dest: "7-Day Caribbean Getaway", line: "Carnival Cruise Line", price: "$499", oldPrice: "$899", date: "Multiple Dates 2026" },
    { dest: "10-Day Mediterranean Explorer", line: "MSC Cruises", price: "$899", oldPrice: "$1299", date: "May - Aug 2026" },
    { dest: "5-Day Bahamas Escape", line: "Royal Caribbean", price: "$299", oldPrice: "$450", date: "Sep 2026" },
  ];

  return (
    <div className="min-h-screen bg-[#f0f2f5] py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-[#1a5f7a] mb-6 flex items-center gap-3"><FaTag /> Exclusive Travel Deals</h1>
        <p className="text-gray-600 mb-8 text-lg">Discover the best cruise discounts and special offers curated by our community.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {deals.map((deal, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-100 relative group cursor-pointer hover:shadow-lg transition">
              <div className="absolute top-0 right-0 bg-red-500 text-white font-bold px-3 py-1 rounded-bl-lg z-10">
                SALE
              </div>
              <div className="h-40 bg-gray-200 w-full relative">
                 {/* Placeholder for deal image */}
                 <div className="absolute inset-0 flex items-center justify-center text-gray-400">Image Area</div>
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-[#e8a735] uppercase mb-1">{deal.line}</p>
                <h3 className="font-bold text-gray-800 text-xl mb-2 leading-tight">{deal.dest}</h3>
                <p className="text-sm text-gray-500 flex items-center gap-2 mb-4"><FaCalendarAlt /> {deal.date}</p>
                
                <div className="flex items-end justify-between border-t pt-4">
                  <div>
                    <p className="text-xs text-gray-400 line-through">{deal.oldPrice}</p>
                    <p className="text-2xl font-black text-[#1a5f7a]">{deal.price}<span className="text-sm font-normal text-gray-500">/pp</span></p>
                  </div>
                  <button className="bg-[#1a5f7a] text-white px-4 py-2 rounded text-sm font-bold group-hover:bg-[#e8a735] transition">View Deal</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
