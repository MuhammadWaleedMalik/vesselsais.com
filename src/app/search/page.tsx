"use client";

import React, { useState } from 'react';
import { FaSearch, FaFilter, FaFileAlt, FaShip, FaCommentAlt } from 'react-icons/fa';
import Link from 'next/link';

const PRIMARY_COLOR = "#1a5f7a";
const SECONDARY_COLOR = "#0d3b4f";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setIsSearching(true);
    setHasSearched(true);
    
    // Simulate API search
    setTimeout(() => {
      setIsSearching(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] py-8 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Search Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FaSearch style={{ color: PRIMARY_COLOR }} /> Search Vesselsais
          </h1>
          
          <form onSubmit={handleSearch}>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <FaSearch className="text-gray-400" />
                </div>
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search forums, articles, ships..." 
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 outline-none text-lg"
                  autoFocus
                />
              </div>
              <button 
                type="submit" 
                className="text-white font-bold py-3 px-8 rounded-lg transition-colors whitespace-nowrap"
                style={{ backgroundColor: PRIMARY_COLOR }}
                disabled={isSearching}
              >
                {isSearching ? 'Searching...' : 'Search'}
              </button>
            </div>
            
            {/* Simple Filters */}
            <div className="flex flex-wrap gap-4 mt-4 text-sm">
              <span className="font-semibold text-gray-700 flex items-center gap-1"><FaFilter className="text-gray-400"/> Filter by:</span>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="type" defaultChecked className="text-[#1a5f7a]" /> All Results
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="type" className="text-[#1a5f7a]" /> Forums
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="type" className="text-[#1a5f7a]" /> Articles
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name="type" className="text-[#1a5f7a]" /> Ships
              </label>
            </div>
          </form>
        </div>

        {/* Search Results Area */}
        {hasSearched && !isSearching && (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
              <h2 className="font-semibold text-gray-800">Search Results for "{query}"</h2>
              <span className="text-sm text-gray-500">About 24 results</span>
            </div>
            
            <div className="divide-y divide-gray-100 p-2">
              {/* Fake Result 1 */}
              <div className="p-4 hover:bg-gray-50 transition rounded">
                <div className="flex gap-3">
                  <div className="mt-1"><FaCommentAlt className="text-blue-500" /></div>
                  <div>
                    <a href="/forums" className="text-lg font-semibold text-[#1a5f7a] hover:underline">What's the best time to book a cruise to {query || 'the Caribbean'}?</a>
                    <div className="text-sm text-green-700 mb-1">Forum &gt; General Cruising Discussion</div>
                    <p className="text-sm text-gray-600">I'm looking to book a cruise for next year and wondering when the best time to book is to get the best deals on {query || 'Caribbean'} sailings...</p>
                    <div className="text-xs text-gray-400 mt-2">Posted by CruiseLover99 • 3 days ago • 14 replies</div>
                  </div>
                </div>
              </div>

              {/* Fake Result 2 */}
              <div className="p-4 hover:bg-gray-50 transition rounded">
                <div className="flex gap-3">
                  <div className="mt-1"><FaFileAlt className="text-yellow-600" /></div>
                  <div>
                    <a href="/guides" className="text-lg font-semibold text-[#1a5f7a] hover:underline">Ultimate Packing List for {query || 'Your Next Vacation'}</a>
                    <div className="text-sm text-green-700 mb-1">Guide &gt; Packing Guides</div>
                    <p className="text-sm text-gray-600">Everything you need to know about packing for {query || 'your cruise'}, including formal night attire and port excursion gear...</p>
                    <div className="text-xs text-gray-400 mt-2">By TravelPro • 2 weeks ago</div>
                  </div>
                </div>
              </div>

              {/* Fake Result 3 */}
              <div className="p-4 hover:bg-gray-50 transition rounded">
                <div className="flex gap-3">
                  <div className="mt-1"><FaShip className="text-gray-600" /></div>
                  <div>
                    <a href="/ship-tracking" className="text-lg font-semibold text-[#1a5f7a] hover:underline">Track {query || 'Symphony of the Seas'}</a>
                    <div className="text-sm text-green-700 mb-1">Ship Tracking Database</div>
                    <p className="text-sm text-gray-600">View live AIS location, current speed, course, and upcoming port calls for {query || 'Symphony of the Seas'}...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Empty state before search */}
        {!hasSearched && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <FaSearch className="text-6xl text-gray-200 mx-auto mb-4" />
            <h2 className="text-xl font-medium text-gray-600 mb-2">Ready to search</h2>
            <p className="text-gray-400">Enter a query above to search across the entire community.</p>
          </div>
        )}

      </div>
    </div>
  );
}
