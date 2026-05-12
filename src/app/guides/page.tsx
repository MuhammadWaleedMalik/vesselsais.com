"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaBookOpen, FaInfoCircle, FaMap, FaShip, FaUtensils, FaWallet, FaLifeRing, FaCalendarAlt } from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const SECONDARY_COLOR = "#0d3b4f";
const ACCENT_COLOR = "#e8a735";

// ============================================================================
// SINGLE IMAGE ARRAY - All 8 images come from this one array
// ============================================================================
const guideImages = [
  {
    id: 1,
    imageUrl: "/21.png",
    alt: "Cruise Ship Guide",
  },
  {
    id: 2,
    imageUrl: "/22.png",
    alt: "Packing Tips for Cruises",
  },
  {
    id: 3,
    imageUrl: "/23.png",
    alt: "Port Destination Guide",
  },
  {
    id: 4,
    imageUrl: "/24.png",
    alt: "Onboard Activities Guide",
  }
];

// Guide Categories Data
const guideCategories = [
  { title: "First Time Cruisers", desc: "Everything you need to know before your first voyage.", icon: FaInfoCircle },
  { title: "Packing Guides", desc: "What to bring and what to leave behind.", icon: FaBookOpen },
  { title: "Port Overviews", desc: "Detailed maps and info on popular destinations.", icon: FaMap },
  { title: "Ship Guides", desc: "Compare ships, decks, and amenities.", icon: FaShip },
  { title: "Dining Guides", desc: "Restaurants, menus, and specialty dining.", icon: FaUtensils },
  { title: "Budget Tips", desc: "Save money on your next cruise.", icon: FaWallet },
  { title: "Safety Info", desc: "Emergency procedures and health tips.", icon: FaLifeRing },
  { title: "Seasonal Cruising", desc: "Best times to cruise by destination.", icon: FaCalendarAlt },
];

// Latest Articles Data
const latestArticles = [
  {
    id: 1,
    title: "10 Tips for Saving Money on Your Next Cruise",
    author: "CruiseExpert",
    date: "2 days ago",
    description: "Discover the best insider secrets for booking excursions, specialty dining, and onboard activities without breaking the bank...",
  },
  {
    id: 2,
    title: "The Ultimate Packing List for 7-Day Caribbean Cruise",
    author: "TravelPro",
    date: "5 days ago",
    description: "From formal night attire to seasickness remedies, here's everything you need to pack for a week-long tropical getaway...",
  },
  {
    id: 3,
    title: "Best Time to Cruise Alaska: Month-by-Month Guide",
    author: "AlaskaCruiser",
    date: "1 week ago",
    description: "Learn when to spot whales, see glaciers calving, and enjoy the midnight sun on your Alaskan adventure...",
  },
  {
    id: 4,
    title: "Navigating Cruise Ship Buffets: Tips from the Pros",
    author: "FoodieCruiser",
    date: "1 week ago",
    description: "Avoid crowds, find the best stations, and make the most of your unlimited dining experience...",
  },
];

export default function GuidesPage() {
  const router = useRouter();

  const handleImageClick = () => {
    router.push("/register");
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      
      {/* Hero Section */}
      <div className="w-full" style={{ backgroundColor: SECONDARY_COLOR }}>
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white text-center">
            Guides & Information
          </h1>
          <p className="text-gray-300 text-center mt-2 text-sm">
            Expert advice, tips, and resources for your perfect cruise vacation
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* 8 Clickable Images (like ship tracking page) */}
        {guideImages.map((image) => (
          <div 
            key={image.id} 
            className="mb-8 cursor-pointer"
            onClick={handleImageClick}
          >
            <Image
              src={image.imageUrl}
              alt={image.alt}
              width={1920}
              height={500}
              className="w-full h-auto object-cover"
            />
          </div>
        ))}

        {/* Guide Categories Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 pb-2 border-b" style={{ color: PRIMARY_COLOR, borderColor: PRIMARY_COLOR }}>
            Browse by Category
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {guideCategories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer border-t-4"
                  style={{ borderTopColor: ACCENT_COLOR }}
                >
                  <div className="text-3xl mb-4" style={{ color: PRIMARY_COLOR }}>
                    <Icon />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{cat.title}</h3>
                  <p className="text-sm text-gray-600">{cat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Latest Articles Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-bold mb-6" style={{ color: PRIMARY_COLOR }}>
            Latest Articles
          </h2>
          <div className="space-y-6">
            {latestArticles.map((article) => (
              <div key={article.id} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                <a href="#" className="text-lg font-semibold hover:underline" style={{ color: PRIMARY_COLOR }}>
                  {article.title}
                </a>
                <p className="text-sm text-gray-500 mt-1">
                  By {article.author} • {article.date}
                </p>
                <p className="text-gray-700 mt-2">
                  {article.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="text-center mt-12 p-8 rounded" style={{ backgroundColor: SECONDARY_COLOR }}>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Want More Cruise Tips & Guides?
          </h2>
          <p className="text-gray-300 mb-6">
            Sign up for free to access exclusive guides, printable checklists, and insider tips
          </p>
          <a
            href="/register"
            className="inline-block px-8 py-3 rounded font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: PRIMARY_COLOR }}
          >
            Sign Up for Free →
          </a>
        </div>

      </div>
    </div>
  );
}