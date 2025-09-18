import React from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      {/* Top Header Bar */}
      <div className="bg-blue-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm">
            <div className="flex flex-wrap items-center space-x-6 mb-2 sm:mb-0">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                <span>info@alvas.edu</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <span>+91 123 456 7890</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>Mon-Fri: 9AM-5PM</span>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-xs">Follow us:</span>
              <div className="flex space-x-2">
                <Facebook className="h-4 w-4 hover:text-blue-300 cursor-pointer transition-colors" />
                <Twitter className="h-4 w-4 hover:text-blue-300 cursor-pointer transition-colors" />
                <Instagram className="h-4 w-4 hover:text-blue-300 cursor-pointer transition-colors" />
                <Linkedin className="h-4 w-4 hover:text-blue-300 cursor-pointer transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Logo */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">AEF</span>
                </div>
              </div>
              
              {/* Institution Info */}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Alva's Education Foundation</h1>
                <p className="text-sm text-gray-600">Excellence in Physical Education & Sports</p>
                <div className="flex items-center mt-1">
                  <MapPin className="h-3 w-3 text-gray-500 mr-1" />
                  <span className="text-xs text-gray-500">NCTE Approved | Affiliated Institution</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              <div className="text-center">
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  Admissions Open
                </div>
                <p className="text-xs text-gray-500 mt-1">2024-25</p>
              </div>
              <div className="border-l border-gray-300 pl-4">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;