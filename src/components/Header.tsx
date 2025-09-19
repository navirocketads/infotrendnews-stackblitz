import React from 'react';
import { TrendingUp } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  return (
    <header className="bg-white shadow-sm border-b border-purple-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            <TrendingUp className="h-8 w-8 text-blue-600 mr-2" />
            <span className="text-2xl font-bold text-blue-800">InfoTrendNews</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'home' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              TRENDS
            </button>
            <button 
              onClick={() => setCurrentPage('privacy')}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              PRIVACY
            </button>
            <button 
              onClick={() => setCurrentPage('terms')}
              className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors"
            >
              TERMS
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;