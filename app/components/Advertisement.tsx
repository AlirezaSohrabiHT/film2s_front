'use client';

import { useState, useEffect } from 'react';

interface AdvertisementProps {
  position: 'top-banner' | 'bottom-banner' | 'in-content' | 'sidebar';
  size: string;
}

export default function Advertisement({ position, size }: AdvertisementProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Simulate ad loading delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const adClasses = {
    'top-banner': 'bg-yellow-100 border-2 border-dashed border-yellow-400 py-4 my-4',
    'bottom-banner': 'bg-yellow-100 border-2 border-dashed border-yellow-400 py-4 my-4',
    'in-content': 'bg-green-100 border-2 border-dashed border-green-400 rounded-lg py-6 my-8',
    'sidebar': 'bg-orange-100 border-2 border-dashed border-orange-400 rounded-lg p-4 w-48'
  };

  if (!isVisible) {
    return (
      <div className={`${adClasses[position]} text-center`}>
        <div className="animate-pulse">در حال بارگذاری تبلیغات...</div>
      </div>
    );
  }

  return (
    <div className={`${adClasses[position]} text-center`}>
      <div className="inline-block bg-red-500 text-white px-3 py-1 text-sm rounded mb-2">
        تبلیغات
      </div>
      <div className="text-gray-600">
        فضای تبلیغاتی {size}
      </div>
    </div>
  );
}