import React from 'react';
import PageTemplate from '../../components/PageTemplate';

const BPEd: React.FC = () => {
  return (
    <PageTemplate 
      title="B.P.Ed – Bachelor Of Physical Education"
      subtitle="Comprehensive undergraduate program in physical education"
      breadcrumb={['Home', 'Courses', 'B.P.Ed']}
    >
      <div className="space-y-12">
        {/* Program Highlights */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mr-4">
              <span className="text-white font-bold text-lg">B.P.Ed</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-900">Program Highlights</h2>
              <p className="text-blue-700">NCTE Approved • 2 Years Duration • Professional Training</p>
            </div>
          </div>
        </div>

        {/* Overview + Careers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Program Overview</h3>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              The Bachelor of Physical Education (B.P.Ed) is a 2-year undergraduate program designed to prepare 
              students for careers in physical education, sports coaching, and fitness training.
            </p>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h4 className="font-semibold text-gray-900 mb-4">Key Features:</h4>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  </div>
                  <span className="text-gray-700">Duration: 2 Years</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  </div>
                  <span className="text-gray-700">NCTE Approved</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  </div>
                  <span className="text-gray-700">Practical and Theoretical Components</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Career Opportunities</h3>
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <span className="text-green-600 font-semibold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Physical Education Teacher</h4>
                    <p className="text-gray-600 text-sm">Teach PE in schools and educational institutions</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <span className="text-green-600 font-semibold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Sports Coach</h4>
                    <p className="text-gray-600 text-sm">Train athletes and sports teams</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <span className="text-green-600 font-semibold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Fitness Trainer</h4>
                    <p className="text-gray-600 text-sm">Work in gyms and fitness centers</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <span className="text-green-600 font-semibold text-sm">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Sports Administrator</h4>
                    <p className="text-gray-600 text-sm">Manage sports organizations and events</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Curriculum */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-8 text-gray-900 text-center">Curriculum Structure</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="text-xl font-semibold mb-4 text-blue-800">Year 1</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Foundations of Physical Education</li>
                <li>• Anatomy and Physiology</li>
                <li>• Sports Psychology</li>
                <li>• Track and Field Events</li>
                <li>• Games and Sports</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h4 className="text-xl font-semibold mb-4 text-blue-800">Year 2</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Exercise Physiology</li>
                <li>• Sports Training Methods</li>
                <li>• Sports Medicine</li>
                <li>• Teaching Methodology</li>
                <li>• Practical Training & Internship</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Eligibility & Application Process */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h4 className="text-lg font-semibold mb-4 text-blue-800">Eligibility Criteria</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                </div>
                <span className="text-gray-700">Bachelor's degree in any discipline</span>
              </li>
              <li className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                </div>
                <span className="text-gray-700">Minimum 50% marks in graduation</span>
              </li>
              <li className="flex items-start">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                </div>
                <span className="text-gray-700">Physical fitness test</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h4 className="text-lg font-semibold mb-4 text-blue-800">Application Process</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3 text-sm font-semibold">1</div>
                <span className="text-gray-700">Submit online application</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3 text-sm font-semibold">2</div>
                <span className="text-gray-700">Entrance examination</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3 text-sm font-semibold">3</div>
                <span className="text-gray-700">Physical fitness test</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-3 text-sm font-semibold">4</div>
                <span className="text-gray-700">Personal interview</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTemplate>
  );
};

export default BPEd;
