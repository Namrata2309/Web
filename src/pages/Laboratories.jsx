const Laboratories = () => {
  const labs = [
    {
      name: "Programming Lab",
      description: "Modern programming environment for hands-on coding practice",
      equipment: "30 computers with latest development tools"
    },
    {
      name: "Database Lab",
      description: "Dedicated lab for database management and design",
      equipment: "Database servers and workstations"
    },
    {
      name: "Networking Lab",
      description: "Advanced networking and communication setup",
      equipment: "Routers, switches, and networking tools"
    },
    {
      name: "AI & ML Lab",
      description: "Specialized lab for artificial intelligence and machine learning",
      equipment: "High-performance computing systems"
    },
    {
      name: "Software Engineering Lab",
      description: "Project development and software design workspace",
      equipment: "Development workstations and collaboration tools"
    },
    {
      name: "Project & Research Lab",
      description: "Dedicated space for final year projects and research",
      equipment: "Specialized hardware and software resources"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Laboratory Facilities</h1>
        <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        <p className="text-gray-600 mt-4">State-of-the-art computing labs for hands-on learning and research</p>
      </div>

      {/* Labs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {labs.map((lab, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <svg className="w-6 h-6 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-800">{lab.name}</h3>
              </div>
              <p className="text-gray-600 mb-3">{lab.description}</p>
              <div className="text-sm text-gray-500">
                <span className="font-medium">Equipment:</span> {lab.equipment}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-12 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Laboratory Infrastructure</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">6</div>
            <div className="text-gray-600">Labs</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">180</div>
            <div className="text-gray-600">Computers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">450</div>
            <div className="text-gray-600">Sq. Meters</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">100%</div>
            <div className="text-gray-600">Internet Coverage</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Laboratories;