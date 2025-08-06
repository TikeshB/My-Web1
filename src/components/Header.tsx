import React from 'react';
import { Search, User } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-black rounded-full"></div>
          </div>
          <span className="text-white font-medium tracking-wider fancy-underline">GLOBE EXPRESS</span>
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-medium fancy-underline">HOME</a>
          <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-medium fancy-underline">HIGHLIGHTS</a>
          <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-medium fancy-underline">DESTINATIONS</a>
          <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-medium fancy-underline">TRIPS</a>
          <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-medium fancy-underline">OFFERS</a>
          <a href="#" className="text-white/90 hover:text-white transition-colors text-sm font-medium fancy-underline">CONTACTS</a>
        </nav>
        
        <div className="flex items-center space-x-4">
          <Search className="w-5 h-5 text-white cursor-pointer hover:text-white/80 transition-colors" />
          <User className="w-5 h-5 text-white cursor-pointer hover:text-white/80 transition-colors" />
        </div>
      </div>
    </header>
  );
};

export default Header;