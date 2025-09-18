import React from 'react';
import { Home, ChevronRight } from 'lucide-react';

interface PageTemplateProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string[];
  children: React.ReactNode;
}

const PageTemplate: React.FC<PageTemplateProps> = ({ title, subtitle, breadcrumb = [], children }) => {
  return (
    <div className="px-4 md:px-12 py-8 bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-600 mb-6">
        <Home size={16} className="mr-1 text-green-600" />
        {breadcrumb.map((item, idx) => (
          <div key={idx} className="flex items-center">
            <span className={idx === breadcrumb.length - 1 ? 'text-green-800 font-medium' : ''}>
              {item}
            </span>
            {idx < breadcrumb.length - 1 && (
              <ChevronRight size={14} className="mx-2 text-gray-400" />
            )}
          </div>
        ))}
      </div>

      {/* Title + Subtitle */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="text-lg text-gray-600 mt-2">{subtitle}</p>}
      </div>

      {/* Page Content */}
      <div className="space-y-12">{children}</div>
    </div>
  );
};

export default PageTemplate;
