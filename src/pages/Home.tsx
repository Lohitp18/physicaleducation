import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Trophy, Users, BookOpen } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-24 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent to-blue-900"></div>
          <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full opacity-5"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-white rounded-full opacity-5"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="mb-6">
            <span className="bg-blue-600 text-blue-100 px-4 py-2 rounded-full text-sm font-medium">
              NCTE Approved Institution
            </span>
          </div>
          <h1 className="text-6xl font-bold mb-6 leading-tight">
            Welcome to Alva's Education Foundation
          </h1>
          <p className="text-2xl mb-12 text-blue-100 max-w-4xl mx-auto leading-relaxed">
            Leading institution in physical education, dedicated to shaping future sports professionals 
            and physical education teachers with excellence and innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/courses/bped"
              className="bg-white text-blue-900 px-10 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Explore B.P.Ed Program
            </Link>
            <Link
              to="/courses/mped"
              className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold hover:bg-white hover:text-blue-900 transition-all duration-300 transform hover:scale-105"
            >
              Explore M.P.Ed Program
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="mb-4">
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                Why Choose Us
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Excellence in Physical Education</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide comprehensive education in physical education with modern facilities and expert faculty.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-blue-50 to-white border border-blue-100">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <GraduationCap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Quality Education</h3>
              <p className="text-gray-600 leading-relaxed">
                NCTE approved programs with modern curriculum and teaching methodologies.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-green-50 to-white border border-green-100">
              <div className="bg-gradient-to-br from-green-500 to-green-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Trophy className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Sports Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                State-of-the-art sports facilities and training programs for athletic development.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-orange-50 to-white border border-orange-100">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Users className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Expert Faculty</h3>
              <p className="text-gray-600 leading-relaxed">
                Experienced educators and sports professionals dedicated to student success.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-gradient-to-br from-purple-50 to-white border border-purple-100">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <BookOpen className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">Modern Infrastructure</h3>
              <p className="text-gray-600 leading-relaxed">
                Complete campus facilities including hostels, library, laboratories, and sports grounds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="mb-4">
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                Academic Programs
              </span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Programs</h2>
            <p className="text-xl text-gray-600">
              Comprehensive physical education programs designed for different career paths.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-xl p-10 border border-blue-100 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                  <GraduationCap className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-blue-800">B.P.Ed - Bachelor of Physical Education</h3>
              </div>
              <p className="text-gray-600 mb-8 leading-relaxed">
                A comprehensive undergraduate program designed to prepare students for careers in physical education, 
                sports coaching, and fitness training.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  </div>
                  <span className="text-gray-700 font-medium">Duration: 2 Years</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  </div>
                  <span className="text-gray-700 font-medium">NCTE Approved Curriculum</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  </div>
                  <span className="text-gray-700 font-medium">Practical and Theoretical Training</span>
                </li>
              </ul>
              <Link
                to="/courses/bped"
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Learn More
              </Link>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-10 border border-green-100 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4">
                  <Trophy className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-green-800">M.P.Ed - Master of Physical Education</h3>
              </div>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Advanced postgraduate program for specialized training in physical education, sports science, 
                and research methodologies.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  </div>
                  <span className="text-gray-700 font-medium">Duration: 2 Years</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  </div>
                  <span className="text-gray-700 font-medium">Research-Oriented Curriculum</span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  </div>
                  <span className="text-gray-700 font-medium">Advanced Sports Science</span>
                </li>
              </ul>
              <Link
                to="/courses/mped"
                className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white rounded-full"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-2xl text-blue-100 mb-10 max-w-3xl mx-auto">
            Join us in shaping the future of physical education and sports.
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-800 px-12 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-xl text-lg"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;