const VisionMission = () => (
  <div className="max-w-6xl mx-auto px-4 py-8">
    {/* Page Header */}
    <div className="text-center mb-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Vision, Mission and Program Educational Objectives</h1>
      <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
    </div>

    {/* Institute Vision & Mission */}
    <div className="grid md:grid-cols-2 gap-8 mb-12">
      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <svg className="w-6 h-6 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Vision
        </h2>
        <p className="text-gray-700 pl-8">
          To be a centre of excellence in computer engineering education and research, 
          producing globally competent engineers with innovation, leadership, and ethical values.
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <svg className="w-6 h-6 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Mission
        </h2>
        <ul className="list-disc pl-8 space-y-2 text-gray-700">
          <li>Provide strong fundamentals and technical skills in computer engineering.</li>
          <li>Foster innovation, research, and entrepreneurship among students.</li>
          <li>Inculcate ethical values, teamwork, and lifelong learning abilities.</li>
          <li>Collaborate with industry for skill development and employability.</li>
        </ul>
      </div>
    </div>

    {/* Program Educational Objectives */}
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">Program Educational Objectives (PEOs)</h2>
      <div className="space-y-4">
        <div className="flex items-start">
          <div className="bg-blue-100 rounded-full p-2 mr-4 mt-1">
            <span className="text-blue-600 font-semibold">1</span>
          </div>
          <p className="text-gray-700">Graduates will excel in professional career and/or higher education by acquiring knowledge of mathematics, science and computer engineering.</p>
        </div>
        <div className="flex items-start">
          <div className="bg-blue-100 rounded-full p-2 mr-4 mt-1">
            <span className="text-blue-600 font-semibold">2</span>
          </div>
          <p className="text-gray-700">Graduates will analyze real life problems and design optimal solutions using computational techniques.</p>
        </div>
        <div className="flex items-start">
          <div className="bg-blue-100 rounded-full p-2 mr-4 mt-1">
            <span className="text-blue-600 font-semibold">3</span>
          </div>
          <p className="text-gray-700">Graduates will demonstrate professional skills and ethical values through lifelong learning.</p>
        </div>
      </div>
    </div>
  </div>
);

export default VisionMission;