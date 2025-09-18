import React from 'react';
import PageTemplate from '../components/PageTemplate';

const Gallery: React.FC = () => {
  return (
    <PageTemplate 
      title="Photo Gallery"
      subtitle="Moments captured from campus life and events"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="bg-gray-200 aspect-square rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Photo {item}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <p className="text-gray-600">Photo gallery content will be added here.</p>
      </div>
    </PageTemplate>
  );
};

export default Gallery;