const Laboratories = () => {
  const labs = [
    { name: "Microprocessor Laboratory", cost: 928343, area: 75 },
    { name: "Database Laboratory", cost: 745222, area: 75 },
    { name: "Computer Networks Laboratory", cost: 929861, area: 75 },
    { name: "Graphics & Multimedia Laboratory", cost: 928955, area: 75 },
    { name: "Open Source Softwares Laboratory", cost: 978355, area: 75 },
    { name: "Data Structure Laboratory", cost: 914746, area: 75 },
    { name: "Hardware Laboratory", cost: 101456, area: 75 },
    { name: "Parallel and Distributed Computing Laboratory", cost: 509580, area: 75 }
  ];

  const totalCost = labs.reduce((sum, lab) => sum + lab.cost, 0);
  const totalArea = labs.reduce((sum, lab) => sum + lab.area, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Laboratory Facilities</h1>
        <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        <p className="text-gray-600 mt-4">State-of-the-art computing labs for hands-on learning and research</p>
      </div>

      {/* Labs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {labs.map((lab, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-full ${getLabColor(index)}`}>
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h2 className="ml-3 text-xl font-semibold text-gray-800">{lab.name}</h2>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Equipment Cost:</span>
                  <span className="font-medium">₹{lab.cost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Area:</span>
                  <span className="font-medium">{lab.area} sqm</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-blue-50 rounded-lg p-6 shadow-sm border border-blue-100">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">Total Investment</h3>
          <p className="text-3xl font-bold text-blue-600">₹{totalCost.toLocaleString()}</p>
          <p className="text-sm text-blue-500 mt-2">in laboratory equipment</p>
        </div>
        <div className="bg-green-50 rounded-lg p-6 shadow-sm border border-green-100">
          <h3 className="text-lg font-semibold text-green-800 mb-2">Total Laboratory Space</h3>
          <p className="text-3xl font-bold text-green-600">{totalArea} sqm</p>
          <p className="text-sm text-green-500 mt-2">dedicated to computing labs</p>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Laboratory Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Equipment Cost (₹)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Area (sqm)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {labs.map((lab, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{lab.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">₹{lab.cost.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{lab.area}</td>
                </tr>
              ))}
              <tr className="bg-gray-100 font-semibold">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Total</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">₹{totalCost.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{totalArea}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Additional Info */}
      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Laboratory Features</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Modern computing equipment with latest configurations</li>
          <li>Dedicated spaces for specialized computing domains</li>
          <li>High-speed internet connectivity in all labs</li>
          <li>Regular upgrades to maintain technological relevance</li>
          <li>Open access for research and project work</li>
        </ul>
      </div>
    </div>
  );
};

// Helper function for lab colors
const getLabColor = (index) => {
  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-indigo-500',
    'bg-pink-500',
    'bg-teal-500'
  ];
  return colors[index % colors.length];
};

export default Laboratories;