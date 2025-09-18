import React from 'react';
import PageTemplate from '../../components/PageTemplate';

const MPEd: React.FC = () => {
  return (
    <PageTemplate
      title="M.P.Ed – Master of Physical Education"
      subtitle="Advanced postgraduate program in physical education and sports science"
      breadcrumb={['Home', 'Courses', 'M.P.Ed']}
    >
      <div className="space-y-12">
        {/* Program Highlights */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-8 border border-green-200">
          <div className="flex items-center mb-6">
            <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center mr-4">
              <span className="text-white font-bold text-lg">M.P.Ed</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-green-900">Advanced Program</h2>
              <p className="text-green-700">Research-Oriented • 2 Years Duration • Sports Science Focus</p>
            </div>
          </div>
        </div>

        {/* Program Overview */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-gray-900">Program Overview</h3>
          <p className="text-gray-600 mb-6 leading-relaxed text-lg">
            The Master of Physical Education (M.P.Ed) is a 2-year postgraduate program designed for advanced
            training in physical education, sports science, and research methodologies.
          </p>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h4 className="font-semibold text-gray-900 mb-4">Key Features:</h4>
            <ul className="space-y-3">
              {['Duration: 2 Years', 'Research-Oriented Curriculum', 'Advanced Sports Science'].map((item, i) => (
                <li className="flex items-start" key={i}>
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  </div>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Career Opportunities */}
        <div>
          <h3 className="text-2xl font-bold mb-6 text-gray-900">Career Opportunities</h3>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <ul className="space-y-4">
              {[
                { title: 'College Professor', desc: 'Teach at university and college level' },
                { title: 'Sports Researcher', desc: 'Conduct research in sports science' },
                { title: 'High-Performance Coach', desc: 'Train elite athletes and teams' },
                { title: 'Sports Consultant', desc: 'Provide expert advice to sports organizations' },
              ].map((job, i) => (
                <li className="flex items-start" key={i}>
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-4 mt-1">
                    <span className="text-green-600 font-semibold text-sm">{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{job.title}</h4>
                    <p className="text-gray-600 text-sm">{job.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Specializations */}
        <div className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-8 text-gray-900 text-center">Specialization Areas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '🏃',
                color: 'blue',
                title: 'Exercise Physiology',
                desc: "Study of body's response to physical activity",
              },
              {
                icon: '🧠',
                color: 'green',
                title: 'Sports Psychology',
                desc: 'Mental aspects of athletic performance',
              },
              {
                icon: '⚕️',
                color: 'purple',
                title: 'Sports Medicine',
                desc: 'Prevention and treatment of sports injuries',
              },
            ].map((spec, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm text-center">
                <div
                  className={`w-12 h-12 bg-${spec.color}-100 rounded-xl flex items-center justify-center mx-auto mb-4`}
                >
                  <span className={`text-${spec.color}-600 text-2xl`}>{spec.icon}</span>
                </div>
                <h4 className="text-lg font-semibold mb-2 text-gray-900">{spec.title}</h4>
                <p className="text-gray-600 text-sm">{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Research Component */}
        <div className="bg-green-50 rounded-2xl p-8 border border-green-200">
          <h3 className="text-2xl font-bold mb-6 text-gray-900">Research Component</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4 text-green-800">Research Areas</h4>
              <ul className="space-y-3">
                {['Biomechanics and Motor Learning', 'Sports Nutrition and Performance', 'Exercise and Health Promotion'].map(
                  (area, i) => (
                    <li className="flex items-start" key={i}>
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      </div>
                      <span className="text-gray-700">{area}</span>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4 text-green-800">Dissertation Requirements</h4>
              <div className="space-y-3">
                {[
                  'Research proposal development',
                  'Literature review and methodology',
                  'Data collection and analysis',
                  'Thesis defense and publication',
                ].map((req, i) => (
                  <div className="flex items-center" key={i}>
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mr-3 text-sm font-semibold">
                      {i + 1}
                    </div>
                    <span className="text-gray-700">{req}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTemplate>
  );
};

export default MPEd;
