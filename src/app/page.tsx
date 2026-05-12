"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { 
  FaFacebook, FaTwitter,  FaLinkedin, FaReddit, 
  FaPinterest, FaEnvelope, FaLink, FaDownload, FaShip, 
  FaAnchor, FaVideo, FaCamera, FaUtensils, FaComments, 
  FaUsers, FaUserPlus, FaChartLine, FaNewspaper, FaStar,
  FaChevronRight, FaUserCircle
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "#1a5f7a";
const SECONDARY_COLOR = "#0d3b4f";
const ACCENT_COLOR = "#e8a735";
const BG_LIGHT = "#f8f9fa";
const TEXT_DARK = "#2c3e50";

// ============================================================================
// SINGLE IMAGE ARRAY - All images come from this one array
// ============================================================================
const imagesArray = {
  // Banner images
  banner2: "/2.png",
  banner3: "/3.png",
  banner4: "/4.png",
  banner5: "/6.png",
  banner6: "/6.png",
  banner7: "/1.png",
  
  // Sidebar images
  sidebarAd: "/a.png",
  blogAvatar1: "/1.png",
  blogAvatar2: "/2.png",
  blogAvatar3: "/3.png",
  blogAvatar4: "/4.png",
  blogAvatar5: "/5.png",
};

// ============================================================================
// SIDEBAR DATA
// ============================================================================

// Sidebar Div 1: What's New Navigation
const whatsNewData = {
  heading: "What's new",
  links: [
    { name: "What's new", link: "/whats-new" },
    { name: "Featured content", link: "/featured" },
    { name: "New posts", link: "/new-posts" },
    { name: "New downloads", link: "/downloads" },
    { name: "Latest activity", link: "/latest-activity" },
  ],
};

// Sidebar Div 3: Site Statistics
const siteStatsData = {
  heading: "Site statistics",
  stats: [
    { label: "Ship Trackers", value: "1939", icon: FaShip },
    { label: "Port Trackers", value: "636", icon: FaAnchor },
    { label: "Ship Webcams", value: "174", icon: FaVideo },
    { label: "Port Webcams", value: "809", icon: FaCamera },
    { label: "Cruise Line Recipes", value: "121", icon: FaUtensils },
    { label: "Downloads", value: "70", icon: FaDownload },
  ],
};

// Sidebar Div 4: Forum Statistics
const forumStatsData = {
  heading: "Forum statistics",
  threads: "2,215",
  messages: "4,314",
  members: "368,066",
  latestMember: "alhooper76",
  mostVisitors: "7089",
  mostVisitorsDate: "Mar 15, 2026",
};

// Sidebar Div 5: Popular Downloads (Blogs)
const popularDownloadsData = [
  {
    id: 1,
    title: "Norwegian - The Raw Bar Menu",
    subtitle: "Norwegian Cruise Line's Fresh Seafood Haven",
    author: "Cruising Earth",
    date: "Sep 30, 2025",
    avatarKey: "blogAvatar1",
  },
  {
    id: 2,
    title: "Norwegian - Teppanyaki Menu",
    subtitle: "Norwegian Cruise Line's Dynamic Japanese Grill",
    author: "Cruising Earth",
    date: "Sep 30, 2025",
    avatarKey: "blogAvatar2",
  },
  {
    id: 3,
    title: "Norwegian - The Haven Restaurant Menu",
    subtitle: "Norwegian Cruise Line's Exclusive Culinary Retreat",
    author: "Cruising Earth",
    date: "Sep 30, 2025",
    avatarKey: "blogAvatar3",
  },
  {
    id: 4,
    title: "Norwegian - O'Sheehan's Neighborhood Bar & Grill Menu",
    subtitle: "Norwegian Cruise Line's Casual Comfort Hub",
    author: "Cruising Earth",
    date: "Sep 30, 2025",
    avatarKey: "blogAvatar4",
  },
  {
    id: 5,
    title: "Norwegian - Le Bistro Menu",
    subtitle: "Norwegian Cruise Line's Elegant French Escape",
    author: "Cruising Earth",
    date: "Sep 30, 2025",
    avatarKey: "blogAvatar5",
  },
];

// Social Share Links
const socialShares = [
  { name: "Facebook", icon: FaFacebook, color: "#1877f2", link: "https://facebook.com" },
  { name: "X", icon: FaTwitter, color: "#1da1f2", link: "https://twitter.com" },
  { name: "LinkedIn", icon: FaLinkedin, color: "#0a66c2", link: "https://linkedin.com" },
  { name: "Reddit", icon: FaReddit, color: "#ff4500", link: "https://reddit.com" },
  { name: "Pinterest", icon: FaPinterest, color: "#e60023", link: "https://pinterest.com" },
  { name: "Email", icon: FaEnvelope, color: "#ea4335", link: "mailto:" },
  { name: "Link", icon: FaLink, color: "#666", link: "#" },
];

// ============================================================================
// RIGHT SIDE CONTENT DATA
// ============================================================================

// Page 2: Popular / Trending Content
const popularContentData = {
  heading: "Popular / Trending Content",
  columns: [
    {
      title: "Top 10 Ship Line Tracking",
      links: [
        "Carnival Cruise Line",
        "Royal Caribbean International",
        "United States Navy",
        "Royal Navy",
        "Norwegian Cruise Line",
        "Princess Cruises",
        "Disney Cruise Line",
        "United States Coast Guard",
        "MSC Cruises",
        "Cunard Cruise Line",
      ],
    },
    {
      title: "Top 10 General Guides & Info",
      links: [
        "Active Military Ship Deployments",
        "Cruise Line Dry Dock Schedules",
        "Cruise Planning Guide",
        "Cruise Packing Guide",
        "Largest Cruise Ships",
        "Newest Cruise Ships",
        "Upcoming Cruise Ships",
        "Notable & Historic Ships",
        "Oldest Active Cruise Ships",
        "Largest Military Ships",
      ],
    },
    {
      title: "Top 10 Cruise Line Guides & Info",
      links: [
        "Carnival - Alcohol Prices & Selections",
        "Carnival - Cheers! Beverage Program",
        "Carnival - Dry Dock Schedule 2026-2027",
        "Carnival - Cruising Guide & Tips",
        "Royal Caribbean - Dry Dock Schedule 2026-2027",
        "Carnival - Secret Decks",
        "Royal Caribbean - Cruising Guide & Tips",
        "Carnival - Food Recipes",
        "Carnival - Beverage Recipes",
        "Norwegian - Cruising Guide & Tips",
      ],
    },
  ],
};

// Clickable Images Array (Pages 3, 4, 5, 6, 7)
const clickableImages = [
  { id: 2, imageKey: "banner2", alt: "Limited Time Deal", link: "/register" },
  { id: 3, imageKey: "banner3", alt: "Exclusive Cruise Package", link: "/register" },
  { id: 4, imageKey: "banner4", alt: "Early Bird Booking", link: "/register" },
  { id: 5, imageKey: "banner5", alt: "Members Only Offer", link: "/register" },
];

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export default function CruiseHomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleImageClick = (link: string) => {
    window.location.href = link;
  };

  return (
    <div className="min-h-screen bg-[#EBEBEB] text-gray-800 font-sans">
      
      <div className="max-w-7xl mx-auto px-4 py-6">
            {/* PAGE 1: Clickable Banner Image */}
            <div className="mb-6 rounded-lg overflow-hidden shadow-md cursor-pointer hover:opacity-95 transition">
              <Image
                src={imagesArray.banner7}
                alt="Welcome Banner - Click to Sign Up"
                width={1200}
                height={300}
                className="w-full h-auto object-cover"
                onClick={() => handleImageClick("/register")}
              />
            </div>

        <div className="flex flex-col lg:flex-row gap-6">
          

          {/* ===== LEFT SIDEBAR ===== */}
          <aside className="lg:w-80 flex-shrink-0">
            
            {/* Sidebar Div 1: What's New */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4 border-b" style={{ backgroundColor: '#E8F4FC' }}>
                <h3 className="font-bold text-[#0c6082] border-l-4 p-2 text-lg">{whatsNewData.heading}</h3>
              </div>
              <div className="p-2">
                {whatsNewData.links.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.link}
                    className="flex items-center justify-between px-3 py-2 text-blue-400 hover:bg-gray-50 rounded transition"
                  >
                    <span>{link.name}</span>
                    <FaChevronRight className="text-xs text-gray-400" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Sidebar Div 2: Ad Image */}
            <div className="mb-4 rounded-lg overflow-hidden shadow-sm">
              <Image
                src={imagesArray.sidebarAd}
                alt="Advertisement"
                width={320}
                height={250}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Sidebar Div 3: Site Statistics */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4" style={{ backgroundColor: 'white' }}>
                <h3 className="font-bold text-[#47a9cf] border-l-4 p-2 text-lg">{siteStatsData.heading}</h3>
              </div>
              <div className="p-4">
                {siteStatsData.stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                      <div className="flex items-center gap-2">
                        <Icon className="text-gray-500" size={16} />
                        <span className="text-gray-600 text-sm">{stat.label}</span>
                      </div>
                      <span className="font-semibold text-gray-800">{stat.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Sidebar Div 4: Forum Statistics */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4" style={{ backgroundColor: 'white' }}>
                <h3 className="font-bold text-[#47a9cf] border-l-4 p-2 text-lg">Forum statistics</h3>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex justify-between py-1">
                  <span className="text-gray-600">Threads</span>
                  <span className="font-semibold">{forumStatsData.threads}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-600">Messages</span>
                  <span className="font-semibold">{forumStatsData.messages}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-gray-600">Members</span>
                  <span className="font-semibold">{forumStatsData.members}</span>
                </div>
                <div className="flex justify-between py-1 border-t border-gray-100 pt-2">
                  <span className="text-gray-600">Latest member</span>
                  <span className="font-semibold text-[#1a5f7a]">{forumStatsData.latestMember}</span>
                </div>
                <div className="text-sm text-gray-500 pt-2 border-t border-gray-100">
                  <p>Most visitors online at the same time was:</p>
                  <p className="font-semibold text-gray-800">{forumStatsData.mostVisitors}, on {forumStatsData.mostVisitorsDate}</p>
                </div>
              </div>
            </div>

            {/* Sidebar Div 5: Popular Downloads (Blogs) */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4" style={{ backgroundColor: 'white' }}>
                <h3 className="font-bold text-[#47a9cf] border-l-4 p-2 text-lg">Popular Downloads</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {popularDownloadsData.map((item) => (
                  <div key={item.id} className="p-4 hover:bg-gray-50 transition cursor-pointer">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                        <Image
                          src={imagesArray[item.avatarKey as keyof typeof imagesArray]}
                          alt={item.author}
                          width={40}
                          height={40}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm text-gray-800 line-clamp-2">{item.title}</h4>
                        <p className="text-xs text-gray-500 mt-1">{item.subtitle}</p>
                        <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                          <span>{item.author}</span>
                          <span>•</span>
                          <span>Updated: {item.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Share Section */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-4 border-b" style={{ backgroundColor: PRIMARY_COLOR }}>
                <h3 className="font-bold text-white text-lg">Share this page</h3>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-4 gap-3">
                  {socialShares.map((social, idx) => {
                    const Icon = social.icon;
                    return (
                      <Link
                        key={idx}
                        href={social.link}
                        className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-gray-50 transition group"
                      >
                        <Icon size={20} style={{ color: social.color }} />
                        <span className="text-xs text-gray-500">{social.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

          </aside>

          {/* ===== RIGHT SIDE MAIN CONTENT ===== */}
          <main className="flex-1">
            

            {/* PAGE 2: Popular / Trending Content */}
            <div className="bg-white rounded-lg shadow-sm mb-6 overflow-hidden">
              <div className="p-5 border-b" style={{ backgroundColor: PRIMARY_COLOR }}>
                <h2 className="text-xl font-bold text-white">{popularContentData.heading}</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {popularContentData.columns.map((column, colIdx) => (
                    <div key={colIdx}>
                      <h3 className="font-bold text-lg mb-4 pb-2 border-b" style={{ color: PRIMARY_COLOR, borderColor: PRIMARY_COLOR }}>
                        {column.title}
                      </h3>
                      <ul className="space-y-2">
                        {column.links.map((link, linkIdx) => (
                          <li key={linkIdx}>
                            <Link
                              href="/register"
                              className="text-gray-600 hover:text-[#1a5f7a] text-sm flex items-center gap-2 transition"
                            >
                              <FaStar className="text-xs text-[#e8a735]" />
                              {link}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* PAGES 3-7: Clickable Image Banners */}
            {clickableImages.map((image) => (
              <div 
                key={image.id}
                className="mb-6 rounded-lg overflow-hidden shadow-md cursor-pointer hover:opacity-95 transition transform hover:scale-[1.02] duration-300"
              >
                <Image
                  src={imagesArray[image.imageKey as keyof typeof imagesArray]}
                  alt={image.alt}
                  width={1200}
                  height={250}
                  className="w-full h-auto object-cover"
                  onClick={() => handleImageClick(image.link)}
                />
              </div>
            ))}

          </main>
        </div>
      </div>
    </div>
  );
}