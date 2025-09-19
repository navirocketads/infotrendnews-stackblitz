import React from 'react';
import { TrendingUp, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  return (
    <footer className="bg-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <TrendingUp className="h-8 w-8 text-blue-400 mr-2" />
              <span className="text-2xl font-bold">InfoTrendNews</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Stay updated with the latest health and wellness trends at InfoTrendNews. 
              Expert insights, natural solutions, and trending health information for modern lifestyle.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300">contact@infotrendnews.online</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300">1-800-INFOTRENDNEWS</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300">Los Angeles, CA - USA</span>
              </div>
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Information</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setCurrentPage('privacy')}
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => setCurrentPage('terms')}
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Terms of Service
              </button>
              <button 
                onClick={() => setCurrentPage('refund')}
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Refund Policy
              </button>
              <button 
                onClick={() => setCurrentPage('cookies')}
                className="block text-gray-300 hover:text-white transition-colors"
              >
                Cookie Policy
              </button>
            </div>
          </div>
          
          {/* About Us Section */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-white mb-3">About InfoTrendNews</h4>
            <p className="text-gray-300 text-sm max-w-md leading-relaxed">
              InfoTrendNews is your trusted source for the latest health and wellness trends. 
              We provide expert insights, natural solutions, and trending health information to help you 
              make informed decisions about your wellness journey. Stay ahead of the curve with our 
              carefully researched content and product recommendations.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 InfoTrendNews USA. All rights reserved.
            </p>
            <div className="text-gray-400 text-xs mt-4 md:mt-0 max-w-md text-center md:text-right">
              <p className="mb-2">
                <strong>FDA Disclaimer:</strong> These statements have not been evaluated by the Food and Drug Administration. 
                This product is not intended to diagnose, treat, cure or prevent any disease.
              </p>
              <p>
                <strong>Health Notice:</strong> Individual results may vary. Consult your healthcare provider before use, 
                especially if pregnant, nursing, or have medical conditions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;