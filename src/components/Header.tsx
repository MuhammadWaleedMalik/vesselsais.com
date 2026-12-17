'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Globe, 
  Home, 
  MessageCircle, 
  Ship, 
  Video, 
  Info, 
  Download, 
  Tag, 
  Search, 
  ChevronRight,
  LogOut,
  User as UserIcon,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const NavItemWithDropdown = ({ icon: Icon, label, href }: { icon: React.ElementType; label: string; href: string }) => {
  return (
    <div className="relative group">
      <Link 
        href={href} 
        className="flex items-center gap-2 px-4 py-3 text-white/90 hover:bg-blue-800 hover:text-white transition-colors"
      >
        <Icon size={18} />
        {label}
        <span className="text-xs opacity-50 ml-1">▼</span>
      </Link>

      {/* Dropdown */}
      <div className="absolute left-0 top-full opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200 translate-y-2 group-hover:translate-y-0 bg-white text-black shadow-lg min-w-[220px] z-50 rounded-md overflow-hidden">
        
        {/* Heading */}
        <div className="px-4 py-2 font-bold border-b bg-gray-50">
          {label}
        </div>

        {/* Items (same route as requested) */}
        <Link href={href} className="block px-4 py-2 hover:bg-gray-100">
          {label} Overview
        </Link>
        <Link href={href} className="block px-4 py-2 hover:bg-gray-100">
          Explore {label}
        </Link>
        <Link href={href} className="block px-4 py-2 hover:bg-gray-100">
          Latest {label}
        </Link>

      </div>
    </div>
  );
};

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="flex flex-col w-full shadow-md z-50 relative">

      {/* ===== TOP HEADER WITH IMAGE BG ===== */}
      <div 
        className="w-full h-28 flex items-center px-6 relative overflow-hidden bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://www.cruisingearth.com/assets/images/cruising-earth/cruising-earth-header-background.png')" 
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Logo */}
        <Link 
          href="/" 
          className="relative flex items-center gap-2 group z-10 transition-transform hover:scale-105 duration-300"
        >
          <Globe className="text-emerald-400 w-16 h-16 drop-shadow" strokeWidth={1.5} />
          <div className="flex text-5xl font-extrabold tracking-tight drop-shadow-lg">
            <span className="text-white">vessels</span>
            <span className="text-emerald-300">ais</span>
          </div>
        </Link>
      </div>

      {/* ===== NAVBAR ===== */}
      <nav className="bg-[#124b7a] w-full border-t border-blue-900 border-b shadow-inner">
        <div className="flex flex-col md:flex-row items-center justify-between px-2 w-full">

          {/* LEFT SIDE */}
          <div className="flex flex-wrap items-center text-sm font-semibold">

            {/* Home */}
            <Link 
              href="/" 
              className="flex items-center gap-2 px-5 py-3 bg-white text-blue-700 hover:bg-gray-50 transition-colors"
            >
              <Home size={18} />
              Home
            </Link>

            {/* Dropdown Items */}
            <NavItemWithDropdown icon={MessageCircle} label="Forums" href="/forums" />
            <NavItemWithDropdown icon={Ship} label="Ship Tracking" href="/ship-tracking" />
            <NavItemWithDropdown icon={Video} label="Webcams" href="/webcams" />
            <NavItemWithDropdown icon={Info} label="Guides & Info" href="/guides" />
            <NavItemWithDropdown icon={Download} label="Downloads" href="/downloads" />
            <NavItemWithDropdown icon={Tag} label="Travel Deals" href="/travel-deals" />

          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center text-sm font-semibold divide-x divide-blue-800/50">
            
            <div className="flex px-4 py-3 gap-4 text-white/90">
              <ChevronRight size={18} className="opacity-50" />
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <UserIcon size={16} className="text-emerald-400" />
                    <span>Hi, {user.name}</span>
                  </div>
                  {user.role === 'admin' && (
                    <Link href="/admin" className="flex items-center gap-1 hover:text-emerald-400 transition-colors">
                      <LayoutDashboard size={16} />
                      Admin
                    </Link>
                  )}
                  <button 
                    onClick={logout}
                    className="flex items-center gap-1 hover:text-red-400 transition-colors cursor-pointer"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              ) : (
                <>
                  <Link href="/login" className="hover:text-white transition-colors">
                    Log in
                  </Link>
                  <Link href="/register" className="hover:text-white transition-colors">
                    Register
                  </Link>
                </>
              )}
            </div>

            <Link 
              href="/search" 
              className="flex items-center gap-2 px-6 py-3 text-white/90 hover:bg-blue-800 hover:text-white transition-colors"
            >
              <Search size={18} />
              Search
            </Link>

          </div>
        </div>
      </nav>
    </header>
  );
}