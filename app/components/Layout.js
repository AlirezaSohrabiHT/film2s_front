import { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import Advertisement from './Advertisement';

export default function Layout({ children }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="loading">
        <div className="spinner">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="layout">
      <Header />
      
      {/* Top Banner Ad */}
      <Advertisement 
        position="top-banner"
        size="728x90"
      />
      
      <main className="main-content">
        {children}
      </main>
      
      {/* Bottom Banner Ad */}
      <Advertisement 
        position="bottom-banner"
        size="728x90"
      />
      
      <Footer />
    </div>
  );
}