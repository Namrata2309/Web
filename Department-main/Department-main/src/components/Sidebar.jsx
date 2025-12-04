import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const links = [
  { name: 'About Department', path: '/department/computer/about' },
  { name: 'Vision, Mission, and PEOs', path: '/department/computer/vision' },
  { name: 'Achievements', path: '/department/computer/achievements' },
  { name: 'Events', path: '/department/computer/events' },
  { name: 'Laboratories', path: '/department/computer/labs' },
  { name: 'Staff', path: '/department/computer/staff' },
  { name: "Student's Organization", path: '/department/computer/student-org' },
  { name: 'Gallery', path: '/department/computer/gallery' },
  { name: "Topper's List", path: '/department/computer/toppers' },
  { name: 'Learning Material', path: '/department/computer/learning' },
  { name: 'TIMETABLE', path: '/department/computer/timetable' },
  { name: 'SYLLABUS', path: '/department/computer/syllabus' },
  { name: 'RESULT ANALYSIS', path: '/department/computer/result' },
];

const Sidebar = () => {
  const location = useLocation();

  // Error boundary for the component
  try {
    return (
      <div className="w-72 bg-gradient-to-b from-blue-50 to-white border-r border-gray-200 min-h-screen shadow-lg relative">
        {/* Department Header */}
        <div className="p-6 border-b border-gray-200 bg-white">
          <h2 className="text-2xl font-bold text-center text-blue-800">
            <span className="block text-sm font-normal text-gray-500 mb-1">Department of</span>
            COMPUTER ENGINEERING
          </h2>
          <div className="mt-2 h-1 w-20 bg-blue-600 mx-auto rounded-full"></div>
        </div>
        
        {/* Navigation Links */}
        <nav aria-label="Main navigation">
          <ul className="space-y-1 p-4">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <li key={link.name}>
                  <NavLink
                    to={link.path}
                    className={`flex items-center px-4 py-3 rounded-lg transition-all duration-200 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-700 hover:bg-blue-100 hover:text-blue-700'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className="flex-1 font-medium">{link.name}</span>
                    <svg 
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isActive ? 'text-white' : 'text-blue-400'
                      }`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>
        
        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-center text-xs text-gray-500 border-t border-gray-200">
          Computer Engineering Department
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error in Sidebar component:', error);
    return (
      <div className="w-72 bg-white border-r border-gray-200 min-h-screen p-4">
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Navigation Error</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>Unable to load navigation menu. Please try refreshing the page.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default Sidebar;