'use client';

import { useState, useEffect } from 'react';

export default function SidebarAd() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed left-4 top-1/2 transform -translate-y-1/2 hidden xl:block">
      <div className="bg-orange-100 border-2 border-dashed border-orange-400 rounded-lg p-4 w-48 text-center">
        <div className="inline-block bg-red-500 text-white px-2 py-1 text-xs rounded mb-2">
          تبلیغات
        </div>
        <div className="text-gray-600 text-xs">
          فضای تبلیغاتی کناری
          <br />
          ۳۰۰ × ۶۰۰
        </div>
      </div>
    </div>
  );
}