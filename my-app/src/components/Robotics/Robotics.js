import React from 'react';

const Robotics = () => {
  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16">
        <div className="page-header page-header-aligned">
          <h1 className="page-title">Robotics & Automation</h1>
          <p className="page-description">
            Developing automated solutions to democratize medical technology and improve healthcare accessibility in resource-limited settings.
          </p>
        </div>
        
        {/* DaiDipper Project */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">DaiDipper</h2>
              <h3 className="text-xl text-blue-600 mb-4">Automated Immunostaining Machine</h3>
              
              <p className="text-gray-700 mb-6">
                In collaboration with Africa Cancer Action Trust, I developed DaiDipper - an affordable, 
                open-source automated immunostaining machine designed to make advanced cancer 
                diagnostics accessible in resource-limited laboratories worldwide.
              </p>

              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">Key Features:</h4>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-center">
                    <span className="text-green-600 mr-2">💰</span>
                    Target cost under £100
                  </li>
                  <li className="flex items-center">
                    <span className="text-blue-600 mr-2">🔓</span>
                    Open-source design
                  </li>
                  <li className="flex items-center">
                    <span className="text-purple-600 mr-2">⚙️</span>
                    Precise timing and reagent control
                  </li>
                  <li className="flex items-center">
                    <span className="text-orange-600 mr-2">🎯</span>
                    Consistent, reliable results
                  </li>
                  <li className="flex items-center">
                    <span className="text-red-600 mr-2">🔧</span>
                    No specialized expertise required
                  </li>
                </ul>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold mb-3">Technical Impact:</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-50 p-3 rounded">
                    <div className="font-semibold">Reduces Variability</div>
                    <div className="text-gray-600">Eliminates human error in staining protocols</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <div className="font-semibold">Saves Resources</div>
                    <div className="text-gray-600">Optimizes reagent usage and time</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <div className="font-semibold">Improves Access</div>
                    <div className="text-gray-600">Makes diagnostics available globally</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded">
                    <div className="font-semibold">Enhances Quality</div>
                    <div className="text-gray-600">Supports accurate tumor classification</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg">
                <h4 className="text-lg font-semibold mb-4">Project Status</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                    <span>Prototype developed</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                    <span>Open-source code available</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                    <span>Ongoing validation testing</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <a 
                  href="/blog/daidipper" 
                  className="block w-full text-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
                >
                  Read Full Project Details
                </a>
                <a 
                  href="https://africacanceraction.org/projects.html#daidipper" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block w-full text-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-300"
                >
                  View on Africa Cancer Action Trust
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Future Projects Placeholder */}
        <div className="bg-gray-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Future Projects</h3>
          <p className="text-gray-600">
            Currently exploring new opportunities in laboratory automation, biomedical device development, 
            and accessible healthcare technology solutions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Robotics;