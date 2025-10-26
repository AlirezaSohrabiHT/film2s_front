'use client';

import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-right">
            <h1 className="text-2xl font-bold">سایت فیلم و سریال</h1>
            <p className="text-gray-300 text-sm mt-1">دانلود رایگان با بهترین کیفیت</p>
          </div>
          
          <nav className={`flex flex-col md:flex-row flex-wrap justify-center gap-4 md:gap-6 ${isMenuOpen ? 'flex' : 'hidden md:flex'}`}>
            <a href="/" className="hover:text-blue-300 transition-colors py-2 md:py-0">خانه</a>
            <a href="/movies" className="hover:text-blue-300 transition-colors py-2 md:py-0">فیلم ها</a>
            <a href="/series" className="hover:text-blue-300 transition-colors py-2 md:py-0">سریال ها</a>
            <a href="/about" className="hover:text-blue-300 transition-colors py-2 md:py-0">درباره ما</a>
            <a href="/contact" className="hover:text-blue-300 transition-colors py-2 md:py-0">تماس با ما</a>
          </nav>

          <button 
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}