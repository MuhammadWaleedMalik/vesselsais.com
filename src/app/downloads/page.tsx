"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { 
  FaSearch, FaDownload, FaStar, FaShip, FaAnchor, FaVideo, 
  FaCamera, FaUtensils, FaComments, FaUsers, FaChartLine,
  FaFacebook, FaTwitter, FaLinkedin, FaReddit, 
  FaPinterest, FaEnvelope, FaLink, FaChevronLeft, 
  FaFolderOpen, FaFilePdf, FaFileAlt, FaCalendarAlt, FaUser
} from "react-icons/fa";

// ============================================================================
// COLOR CONSTANT
// ============================================================================
const PRIMARY_COLOR = "purple";
const SECONDARY_COLOR = "#0d3b4f";
const ACCENT_COLOR = "green";

// ============================================================================
// SIDEBAR DATA
// ============================================================================

// Categories
const categoriesData = [
  { name: "General Cruising", count: 4 },
  { name: "Cruise Lines", count: 76 },
  { name: "Cruise Ports", count: 4 },
];

// Latest Downloads
const latestDownloadsData = [
  {
    id: 1,
    title: "Norwegian - The Raw Bar Menu",
    subtitle: "Norwegian Cruise Line's Fresh Seafood Haven",
    author: "Cruising Earth",
    date: "Sep 30, 2025",
  },
  {
    id: 2,
    title: "Norwegian - Teppanyaki Menu",
    subtitle: "Norwegian Cruise Line's Dynamic Japanese Grill",
    author: "Cruising Earth",
    date: "Sep 30, 2025",
  },
  {
    id: 3,
    title: "Norwegian - The Haven Restaurant Menu",
    subtitle: "Norwegian Cruise Line's Exclusive Culinary Retreat",
    author: "Cruising Earth",
    date: "Sep 30, 2025",
  },
  {
    id: 4,
    title: "Norwegian - O'Sheehan's Neighborhood Bar & Grill Menu",
    subtitle: "Norwegian Cruise Line's Casual Comfort Hub",
    author: "Cruising Earth",
    date: "Sep 30, 2025",
  },
  {
    id: 5,
    title: "Norwegian - Le Bistro Menu",
    subtitle: "Norwegian Cruise Line's Elegant French Escape",
    author: "Cruising Earth",
    date: "Sep 30, 2025",
  },
];

// Trending Resources
const trendingResourcesData = [
  { title: "Norwegian - La Cucina Menu", author: "Cruising Earth", date: "Sep 30, 2025", rating: "0.00" },
  { title: "Norwegian - Le Bistro Menu", author: "Cruising Earth", date: "Sep 30, 2025", rating: "0.00" },
  { title: "Norwegian - The Raw Bar Menu", author: "Cruising Earth", date: "Sep 30, 2025", rating: "0.00" },
  { title: "Norwegian - The Haven Restaurant Menu", author: "Cruising Earth", date: "Sep 30, 2025", rating: "0.00" },
  { title: "Norwegian - Teppanyaki Menu", author: "Cruising Earth", date: "Sep 30, 2025", rating: "0.00" },
];

// Most Downloads
const mostDownloadsData = [
  { title: "Cruising Earth", count: 84 },
  { title: "Cruising Earth", count: 84 },
];

// Forum Statistics
const forumStatsData = {
  threads: "2,215",
  messages: "4,314",
  members: "368,067",
  latestMember: "BertilN",
  mostVisitors: "7089",
  mostVisitorsDate: "Mar 15, 2026",
};

// Site Statistics
const siteStatsData = [
  { label: "Ship Trackers", value: "1939", icon: FaShip },
  { label: "Port Trackers", value: "636", icon: FaAnchor },
  { label: "Ship Webcams", value: "174", icon: FaVideo },
  { label: "Port Webcams", value: "809", icon: FaCamera },
  { label: "Cruise Line Recipes", value: "121", icon: FaUtensils },
  { label: "Downloads", value: "70", icon: FaDownload },
];

// Resource Statistics
const resourceStatsData = {
  categories: "25",
  downloads: "84",
  downloaded: "880,518",
  diskUsage: "746.5 MB",
};

// Social Shares
const socialShares = [
  { name: "Facebook", icon: FaFacebook, color: "#1877f2" },
  { name: "X", icon: FaTwitter, color: "#1da1f2" },
  { name: "LinkedIn", icon: FaLinkedin, color: "#0a66c2" },
  { name: "Reddit", icon: FaReddit, color: "#ff4500" },
  { name: "Pinterest", icon: FaPinterest, color: "#e60023" },
  { name: "Email", icon: FaEnvelope, color: "#ea4335" },
  { name: "Link", icon: FaLink, color: "#666" },
];

// Main Downloads Data
const mainDownloadsData = [
  {
    id: 1,
    title: "Cruising Earth - Pre-Cruise Checklist",
    version: "2.1",
    category: "General Cruising",
    description: "Organize all your pre-cruise planning, packing and more. We won't let you forget a thing!",
    rating: "0.00",
    downloads: "113,330",
    updated: "Dec 9, 2024",
    featured: true,
  },
  {
    id: 2,
    title: "Carnival - Bar Drink Menu (Outdoor)",
    version: "Fall 2018",
    category: "Carnival Cruise Line",
    description: "Carnival Cruise Line Drink Menu Found At Outdoor Bars While Onboard",
    rating: "0.00",
    downloads: "90,780",
    updated: "Apr 24, 2019",
    featured: false,
  },
  {
    id: 3,
    title: "Carnival - Bar Drink Menu (Indoor)",
    version: "Fall 2018",
    category: "Carnival Cruise Line",
    description: "Carnival Cruise Line Drink Menu Found At Indoor Bars While Onboard",
    rating: "0.00",
    downloads: "81,598",
    updated: "Apr 24, 2019",
    featured: false,
  },
  {
    id: 4,
    title: "Carnival - Room Service Menus",
    version: "Fall 2022",
    category: "Carnival Cruise Line",
    description: "Carnival Cruise Line Room Service Menus For Breakfast & Daytime / Late Night Dining",
    rating: "0.00",
    downloads: "46,330",
    updated: "Sep 15, 2022",
    featured: false,
  },
  {
    id: 5,
    title: "Carnival - American Table Dining Room Menus",
    version: "Spring 2024",
    category: "Carnival Cruise Line",
    description: "The new main dining room experience throughout Carnival's Fleet.",
    rating: "0.00",
    downloads: "38,156",
    updated: "Dec 11, 2024",
    featured: false,
  },
  {
    id: 6,
    title: "Norwegian - Ship Deck Plans",
    version: "Summer 2019",
    category: "Norwegian Cruise Line",
    description: "Deck plans for all of Norwegian Cruise Line's fleet.",
    rating: "0.00",
    downloads: "35,699",
    updated: "Jul 5, 2019",
    featured: false,
  },
  {
    id: 7,
    title: "Carnival - American Feast Dining Room Menus",
    version: "Spring 2019",
    category: "Carnival Cruise Line",
    description: "Carnival's American Feast concept has now been implemented throughout the entire Carnival Fleet.",
    rating: "0.00",
    downloads: "35,665",
    updated: "Jul 2, 2019",
    featured: false,
  },
  {
    id: 8,
    title: "CroisiEurope - Ship Deck Plans and Fact Sheets",
    version: "February 2020",
    category: "CroisiEurope",
    description: "Deck plans and fact sheets for all of CroisiEurope's fleet.",
    rating: "0.00",
    downloads: "33,478",
    updated: "Feb 9, 2020",
    featured: false,
  },
  {
    id: 9,
    title: "Carnival - Cheers! Beverage Program",
    version: "Winter 2024",
    category: "Carnival Cruise Line",
    description: "All-inclusive beverage program that allows adult guests to pay a flat daily rate.",
    rating: "0.00",
    downloads: "27,324",
    updated: "Dec 9, 2024",
    featured: false,
  },
  {
    id: 10,
    title: "Carnival - Ship Deck Plans",
    version: "Fall 2022",
    category: "Carnival Cruise Line",
    description: "Standard and accessible deck plans for Carnival Cruise Lines' entire fleet.",
    rating: "0.00",
    downloads: "22,400",
    updated: "Sep 15, 2022",
    featured: false,
  },
  {
    id: 11,
    title: "Carnival - BlueIguana Cantina Menus",
    version: "Summer 2019",
    category: "Carnival Cruise Line",
    description: "Carnival's poolside Mexican cuisine venue.",
    rating: "0.00",
    downloads: "19,713",
    updated: "Jul 3, 2019",
    featured: false,
  },
  {
    id: 12,
    title: "Carnival - RedFrog Pub Menu & RedFrog Brewery Menu",
    version: "Winter 2024",
    category: "Carnival Cruise Line",
    description: "Enjoy a pint served with Caribbean atmosphere at RedFrog Pubs across the Carnival fleet.",
    rating: "0.00",
    downloads: "18,465",
    updated: "Dec 11, 2024",
    featured: false,
  },
  {
    id: 13,
    title: "Carnival - Steakhouse Menu",
    version: "Fall 2024",
    category: "Carnival Cruise Line",
    description: "Modeled after New York steakhouses serving the finest aged beef, cut, weighed and charbroiled.",
    rating: "0.00",
    downloads: "17,678",
    updated: "Dec 10, 2024",
    featured: false,
  },
  {
    id: 14,
    title: "Carnival - BlueIguana Tequila Bar Menu",
    version: "Summer 2019",
    category: "Carnival Cruise Line",
    description: "Mexican-themed bar offering mixed drinks and beer.",
    rating: "0.00",
    downloads: "14,949",
    updated: "Jul 4, 2019",
    featured: false,
  },
  {
    id: 15,
    title: "Minor Travel Consent Forms",
    version: "2.0",
    category: "General Cruising",
    description: "Parental consent forms for minors travelling without both birth parents.",
    rating: "0.00",
    downloads: "14,561",
    updated: "Feb 13, 2025",
    featured: true,
  },
  {
    id: 16,
    title: "Carnival - Kid's Menu",
    version: "Spring 2019",
    category: "Carnival Cruise Line",
    description: "The Kid's Menu is available at most onboard dining venues.",
    rating: "0.00",
    downloads: "12,022",
    updated: "Jul 2, 2019",
    featured: false,
  },
  {
    id: 17,
    title: "Cunard - Food & Beverage Menus",
    version: "Spring 2024",
    category: "Cunard Cruise Line",
    description: "Onboard food and beverage menus found across the Cunard Cruise Line Fleet.",
    rating: "0.00",
    downloads: "11,803",
    updated: "Apr 30, 2024",
    featured: false,
  },
  {
    id: 18,
    title: "Carnival - RedFrog Rum Bar Menu",
    version: "Summer 2019",
    category: "Carnival Cruise Line",
    description: "Carnival's poolside venue based on a Caribbean theme with rum-based concoctions.",
    rating: "0.00",
    downloads: "10,449",
    updated: "Jul 4, 2019",
    featured: false,
  },
  {
    id: 19,
    title: "Carnival - JiJi Asian Kitchen Menu",
    version: "Spring 2019",
    category: "Carnival Cruise Line",
    description: "A culinary experience with menu items coming from all over Asia.",
    rating: "0.00",
    downloads: "10,393",
    updated: "Jul 2, 2019",
    featured: false,
  },
  {
    id: 20,
    title: "Carnival - Alchemy Bar Menu",
    version: "Spring 2020",
    category: "Carnival Cruise Line",
    description: "A cocktail bar with a pharmacy theme serving up mixed drinks with creative names and ingredients.",
    rating: "0.00",
    downloads: "9,641",
    updated: "Sep 15, 2022",
    featured: false,
  },
];

export default function DownloadsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(mainDownloadsData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedDownloads = mainDownloadsData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      
      {/* Header Banner */}
      <div className="w-full" style={{ backgroundColor: SECONDARY_COLOR }}>
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-4">
              <span className="text-white font-bold text-xl">Cruising Earth</span>
              <nav className="hidden md:flex gap-4 text-sm">
                <Link href="/" className="text-gray-300 hover:text-white">Home</Link>
                <Link href="/forums" className="text-gray-300 hover:text-white">Forums</Link>
                <Link href="/ship-tracking" className="text-gray-300 hover:text-white">Ship Tracking</Link>
                <Link href="/webcams" className="text-gray-300 hover:text-white">Webcams</Link>
                <Link href="/guides" className="text-gray-300 hover:text-white">Guides & Info</Link>
                <Link href="/downloads" className="text-white">Downloads</Link>
                <Link href="/travel-deals" className="text-gray-300 hover:text-white">Travel Deals</Link>
                <Link href="/weather" className="text-gray-300 hover:text-white">Weather</Link>
              </nav>
            </div>
            <div className="flex gap-3 mt-3 md:mt-0">
              <Link href="/login" className="text-gray-300 hover:text-white text-sm">Log in</Link>
              <Link href="/register" className="text-white px-4 py-1 rounded text-sm" style={{ backgroundColor: PRIMARY_COLOR }}>Register</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Register Banner */}
      <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 max-w-7xl mx-auto mt-4 rounded">
        <div className="flex justify-between items-center flex-wrap gap-4">
          <div>
            <p className="font-bold text-gray-800">Register Now for a Free Account!</p>
            <p className="text-sm text-gray-600">Unlock additional site access with your free account today, takes less than a minute, and guaranteed no spam - ever.</p>
          </div>
          <Link href="/register" className="px-6 py-2 rounded font-semibold text-white" style={{ backgroundColor: PRIMARY_COLOR }}>Register Now!</Link>
        </div>
      </div>

      {/* Main Content - Sidebar + Downloads */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* ===== LEFT SIDEBAR ===== */}
          <aside className="lg:w-80 flex-shrink-0">
            
            {/* View Downloads / Search */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4 border-b" style={{ backgroundColor: PRIMARY_COLOR }}>
                <h3 className="font-bold text-white">View Downloads</h3>
              </div>
              <div className="p-4">
                <Link href="#" className="block py-2 text-gray-700 hover:text-[#1a5f7a]">Latest reviews</Link>
                <div className="relative mt-2">
                  <input type="text" placeholder="Search downloads" className="w-full px-4 py-2 border rounded-lg pr-10" />
                  <FaSearch className="absolute right-3 top-3 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4" style={{ backgroundColor: SECONDARY_COLOR }}>
                <h3 className="font-bold text-white">Categories</h3>
              </div>
              <div className="p-4">
                {categoriesData.map((cat, idx) => (
                  <div key={idx} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                    <Link href="#" className="text-gray-700 hover:text-[#1a5f7a]">{cat.name}</Link>
                    <span className="text-gray-500 text-sm">{cat.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Latest Downloads */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4" style={{ backgroundColor: PRIMARY_COLOR }}>
                <h3 className="font-bold text-white">Latest Downloads</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {latestDownloadsData.map((item) => (
                  <div key={item.id} className="p-4 hover:bg-gray-50 cursor-pointer">
                    <h4 className="font-semibold text-sm text-gray-800">{item.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">{item.subtitle}</p>
                    <div className="text-xs text-gray-400 mt-2">{item.author} Updated: {item.date}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Resources */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4" style={{ backgroundColor: SECONDARY_COLOR }}>
                <h3 className="font-bold text-white">Trending resources</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {trendingResourcesData.map((item, idx) => (
                  <div key={idx} className="p-3 cursor-pointer">
                    <p className="font-medium text-sm text-gray-800">{item.title}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                      <span>{item.author}</span>
                      <span>Updated: {item.date}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs text-gray-500">{item.rating} star(s)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Most Downloads */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4" style={{ backgroundColor: PRIMARY_COLOR }}>
                <h3 className="font-bold text-white">Most downloads</h3>
              </div>
              <div className="p-4">
                {mostDownloadsData.map((item, idx) => (
                  <div key={idx} className="flex justify-between py-2">
                    <span className="text-gray-700">{item.title}</span>
                    <span className="font-semibold">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Forum Statistics */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4" style={{ backgroundColor: SECONDARY_COLOR }}>
                <h3 className="font-bold text-white">Forum statistics</h3>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex justify-between"><span className="text-gray-600">Threads</span><span className="font-semibold">{forumStatsData.threads}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Messages</span><span className="font-semibold">{forumStatsData.messages}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Members</span><span className="font-semibold">{forumStatsData.members}</span></div>
                <div className="flex justify-between pt-2 border-t"><span className="text-gray-600">Latest member</span><span className="font-semibold text-[#1a5f7a]">{forumStatsData.latestMember}</span></div>
                <div className="text-sm text-gray-500 pt-2"><p>Most visitors online at the same time was:</p><p className="font-semibold text-gray-800">{forumStatsData.mostVisitors}, on {forumStatsData.mostVisitorsDate}</p></div>
              </div>
            </div>

            {/* Site Statistics */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4" style={{ backgroundColor: PRIMARY_COLOR }}>
                <h3 className="font-bold text-white">Site statistics</h3>
              </div>
              <div className="p-4">
                {siteStatsData.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                      <div className="flex items-center gap-2"><Icon className="text-gray-500" size={14} /><span className="text-gray-600 text-sm">{stat.label}</span></div>
                      <span className="font-semibold">{stat.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Resource Statistics */}
            <div className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
              <div className="p-4" style={{ backgroundColor: SECONDARY_COLOR }}>
                <h3 className="font-bold text-white">Resource statistics</h3>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex justify-between"><span>Categories</span><span className="font-semibold">{resourceStatsData.categories}</span></div>
                <div className="flex justify-between"><span>Downloads</span><span className="font-semibold">{resourceStatsData.downloads}</span></div>
                <div className="flex justify-between"><span>Downloaded</span><span className="font-semibold">{resourceStatsData.downloaded}</span></div>
                <div className="flex justify-between"><span>Disk usage</span><span className="font-semibold">{resourceStatsData.diskUsage}</span></div>
              </div>
            </div>

            {/* Share this page */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-4" style={{ backgroundColor: PRIMARY_COLOR }}>
                <h3 className="font-bold text-white">Share this page</h3>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-4 gap-3">
                  {socialShares.map((social, idx) => {
                    const Icon = social.icon;
                    return (
                      <button key={idx} className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-gray-50 transition group">
                        <Icon size={18} style={{ color: social.color }} />
                        <span className="text-xs text-gray-500">{social.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

          </aside>

          {/* ===== RIGHT MAIN CONTENT ===== */}
          <main className="flex-1">
            
            {/* Breadcrumb */}
            <div className="text-sm text-gray-500 mb-4">
              <Link href="/" className="hover:text-[#1a5f7a]">Home</Link> &gt; <span className="text-gray-800">Downloads</span>
            </div>

            {/* Pagination Top */}
            <div className="flex justify-between items-center mb-4">
              <div className="text-sm text-gray-500">Page {currentPage} of {totalPages}</div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p-1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1 border rounded disabled:opacity-50"
                >‹ Previous</button>
                {[1,2,3,4,5].map(p => (
                  <button key={p} onClick={() => setCurrentPage(p)} className={`px-3 py-1 border rounded ${currentPage === p ? 'bg-[#1a5f7a] text-white' : ''}`}>{p}</button>
                ))}
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 border rounded disabled:opacity-50"
                >Next ›</button>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-gray-100 p-3 rounded-lg mb-4 flex flex-wrap gap-4 items-center">
              <span className="font-semibold text-sm">Filters:</span>
              <select className="px-3 py-1 border rounded text-sm">
                <option>All Categories</option>
                <option>General Cruising</option>
                <option>Carnival Cruise Line</option>
                <option>Norwegian Cruise Line</option>
              </select>
              <select className="px-3 py-1 border rounded text-sm">
                <option>Sort by: Title</option>
                <option>Sort by: Date</option>
                <option>Sort by: Downloads</option>
              </select>
              <button className="px-4 py-1 rounded text-white text-sm" style={{ backgroundColor: PRIMARY_COLOR }}>Apply</button>
            </div>

            {/* Downloads List */}
            <div className="space-y-4">
              {paginatedDownloads.map((download) => (
                <div key={download.id} className="bg-white rounded-lg shadow-sm p-5 hover:shadow-md transition">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        {download.featured && (
                          <span className="bg-yellow-500 text-white text-xs px-2 py-0.5 rounded">Featured</span>
                        )}
                        <span className="text-xs text-gray-500">{download.category}</span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mt-1">{download.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{download.description}</p>
                      <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-400">
                        <span>Version: {download.version}</span>
                        <span>Downloads: {download.downloads}</span>
                        <span>Updated: {download.updated}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-500">{download.rating} star(s)</span>
                      </div>
                      <button className="mt-3 px-4 py-2 rounded text-white text-sm flex items-center gap-2" style={{ backgroundColor: PRIMARY_COLOR }}>
                        <FaDownload size={12} /> Download
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Bottom */}
            <div className="flex justify-between items-center mt-6 pt-4 border-t">
              <div className="text-sm text-gray-500">Showing {startIndex+1} to {Math.min(startIndex+itemsPerPage, mainDownloadsData.length)} of {mainDownloadsData.length} items</div>
              <div className="flex gap-2">
                <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage === 1} className="px-3 py-1 border rounded disabled:opacity-50">‹ Previous</button>
                {[1,2,3,4,5].map(p => (
                  <button key={p} onClick={() => setCurrentPage(p)} className={`px-3 py-1 border rounded ${currentPage === p ? 'bg-[#1a5f7a] text-white' : ''}`}>{p}</button>
                ))}
                <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage === totalPages} className="px-3 py-1 border rounded disabled:opacity-50">Next ›</button>
              </div>
            </div>

            {/* Discover more section */}
            <div className="mt-8 bg-gray-100 rounded-lg p-4">
              <h3 className="font-bold text-gray-800 mb-3">Discover more</h3>
              <div className="flex gap-3 flex-wrap">
                <Link href="#" className="px-4 py-2 bg-white rounded-full text-sm shadow-sm hover:shadow">Beverage</Link>
                <Link href="#" className="px-4 py-2 bg-white rounded-full text-sm shadow-sm hover:shadow">beverage</Link>
                <Link href="#" className="px-4 py-2 bg-white rounded-full text-sm shadow-sm hover:shadow">Beverages</Link>
              </div>
            </div>

          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-gray-400 py-8 mt-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-between gap-4 text-sm">
            <div className="flex gap-4">
              <Link href="/" className="hover:text-white">Home</Link>
              <Link href="/contact" className="hover:text-white">Contact us</Link>
              <Link href="/terms" className="hover:text-white">Terms and rules</Link>
              <Link href="/privacy" className="hover:text-white">Privacy policy</Link>
              <Link href="/help" className="hover:text-white">Help</Link>
              <Link href="/rss" className="hover:text-white">RSS</Link>
            </div>
            <div className="text-center">
              <span className="text-xl font-bold text-white">Cruising Earth</span>
            </div>
          </div>
          <div className="text-center text-xs mt-6 pt-4 border-t border-gray-700">
            <p>Copyright © 2010-2026 Cruising Earth. All Rights Reserved.</p>
            <button className="mt-2 text-gray-500 hover:text-white">Top ↑</button>
          </div>
        </div>
      </footer>
      
    </div>
  );
}