import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FloatingElements from './components/FloatingElements';

function App() {
  useEffect(() => {
    // Smooth scrolling
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Update title
    document.title = 'Leo9 Studio - Creative Digital Excellence';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="relative">
      <FloatingElements />
      <Navbar />
      <Hero />
      
      {/* Additional sections placeholder */}
      <div className="h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-4xl font-bold mb-4">More Sections Coming Soon</h2>
          <p className="text-gray-400">Scroll up to see the amazing hero section and navigation</p>
        </div>
      </div>
    </div>
  );
}

export default App;