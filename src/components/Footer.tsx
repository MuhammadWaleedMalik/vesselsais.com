import React from 'react';
import Link from 'next/link';
import { Globe, Rss } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#124b7a] w-full text-white pt-6 pb-8 border-t-4 border-blue-900 mt-auto">
      <div className="container mx-auto px-4 flex flex-col items-center">
        
        {/* Top Footer Links */}
        <div className="flex flex-wrap justify-end gap-6 text-sm mb-12 text-blue-100/90 font-medium w-full max-w-8xl border-b border-blue-800/50 pb-6">
          <Link href="/contact" className="hover:text-white hover:underline transition-all">Contact us</Link>
          <Link href="/terms" className="hover:text-white hover:underline transition-all">Terms and rules</Link>
          <Link href="/privacy" className="hover:text-white hover:underline transition-all">Privacy policy</Link>
          <Link href="/help" className="hover:text-white hover:underline transition-all">Help</Link>
          <Link href="/" className="hover:text-white hover:underline transition-all">Home</Link>
          <Link href="#" className="hover:text-white transition-all">
            <Rss size={18} className="text-orange-400 hover:text-orange-300" />
          </Link>
        </div>

        {/* Footer Logo */}
        <Link href="/" className="flex items-center gap-2 mb-6 group transition-transform hover:scale-105 duration-300">
          <Globe className="text-emerald-500 w-12 h-12" strokeWidth={1.5} />
          <div className="flex text-4xl font-extrabold tracking-tight drop-shadow-sm">
            <span className="text-white">vessels</span>
            <span className="text-emerald-500">ais</span>
          </div>
        </Link>

        {/* Social Icons */}
        <div className="flex items-center gap-6 mb-8 text-white/90">
          <a href="#" className="hover:text-blue-400 transition-colors transform hover:scale-110 duration-200">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            <span className="sr-only">Facebook</span>
          </a>
          <a href="#" className="hover:text-blue-400 transition-colors transform hover:scale-110 duration-200">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>
            <span className="sr-only">X (Twitter)</span>
          </a>
          {/* Using text for Amazon icon */}
          <a href="#" className="hover:text-blue-400 transition-colors transform hover:scale-110 duration-200 font-bold text-xl flex items-center justify-center">
            <span className="w-[26px] h-[26px] leading-[26px] text-center border border-current rounded-full pb-0.5">a</span>
            <span className="sr-only">Amazon</span>
          </a>
          <a href="#" className="hover:text-blue-400 transition-colors transform hover:scale-110 duration-200">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            <span className="sr-only">Instagram</span>
          </a>
          {/* Pinterest "P" equivalent */}
          <a href="#" className="hover:text-blue-400 transition-colors transform hover:scale-110 duration-200 font-bold text-xl flex items-center justify-center">
            <span className="w-[26px] h-[26px] leading-[26px] text-center border border-current rounded-full pb-0.5">p</span>
            <span className="sr-only">Pinterest</span>
          </a>
        </div>

        {/* Copyright */}
        <div className="text-xs text-blue-100 text-center">
          Copyright &copy; 2010-{currentYear} Vesselsais. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
