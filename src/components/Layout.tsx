import React from 'react';
import Header from './Header';
import Navigation from './Navigation';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation />
      <main className="flex-1">
        {children}
      </main>
      <footer className="bg-blue-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Alva's Education Foundation</h3>
              <p className="text-blue-100">
                Committed to excellence in physical education and sports development.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-blue-100">
                <li><a href="/courses/bped" className="hover:text-white transition-colors">B.P.Ed Program</a></li>
                <li><a href="/courses/mped" className="hover:text-white transition-colors">M.P.Ed Program</a></li>
                <li><a href="/mandatory-disclosure" className="hover:text-white transition-colors">Mandatory Disclosure</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
              <div className="text-blue-100 space-y-2">
                <p>Email: info@alvas.edu</p>
                <p>Phone: +91 123 456 7890</p>
                <p>Address: Educational Campus, India</p>
              </div>
            </div>
          </div>
          <div className="border-t border-blue-800 mt-8 pt-8 text-center text-blue-100">
            <p>&copy; 2024 Alva's Education Foundation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;