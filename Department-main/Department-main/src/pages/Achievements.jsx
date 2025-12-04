const Achievements = () => (
  <div className="max-w-6xl mx-auto px-4 py-8">
    {/* Page Header */}
    <div className="text-center mb-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Department Achievements</h1>
      <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
      <p className="text-gray-600 mt-4">Celebrating excellence and success in academics, placements, and beyond</p>
    </div>

    {/* Placement Achievements */}
    <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-blue-500">
      <div className="flex items-center mb-4">
        <svg className="w-8 h-8 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <h2 className="text-xl font-bold text-gray-800">Placement Achievements</h2>
      </div>
      <p className="text-gray-700 mb-4">
        Students from first two batches of department are placed in reputed companies like:
      </p>
      <div className="flex flex-wrap gap-3 mb-4">
        {['Infosys', 'Cognizant', 'IBM', 'TCS', 'Accenture', 'Tech Mahindra', 'Amdocs', 'BMC software'].map((company) => (
          <span key={company} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            {company}
          </span>
        ))}
      </div>
      <p className="text-gray-700 italic">Through off-campus recruitment drives</p>
    </div>

    {/* Industry Visits */}
    <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-green-500">
      <div className="flex items-center mb-4">
        <svg className="w-8 h-8 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        <h2 className="text-xl font-bold text-gray-800">Industry Visits</h2>
      </div>
      <p className="text-gray-700 mb-4">
        Industry visits to various industries and R&D sections are organized at:
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        {['C-DAC', 'DRDO', 'Bhaba Atomic Research Centre', 'Persistent Systems', 'BMC Software', 'Reliance'].map((org) => (
          <div key={org} className="flex items-center">
            <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-700">{org}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Social Service */}
    <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-purple-500">
      <div className="flex items-center mb-4">
        <svg className="w-8 h-8 text-purple-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <h2 className="text-xl font-bold text-gray-800">Social Service Activities</h2>
      </div>
      <p className="text-gray-700 mb-4">
        Apart from academic activity, students from our department perform social service activities:
      </p>
      <ul className="list-disc pl-6 space-y-2 text-gray-700">
        <li>Every year on Republic Day and Independence Day we visit schools and organizations for orphan and intellectually disabled children</li>
        <li>We donate useful and necessary things for their development</li>
      </ul>
    </div>

    {/* Awards and Championships */}
    <div className="bg-white rounded-lg shadow-md p-6 mb-8 border-l-4 border-yellow-500">
      <div className="flex items-center mb-4">
        <svg className="w-8 h-8 text-yellow-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h2 className="text-xl font-bold text-gray-800">Awards and Championships</h2>
      </div>
      
      <div className="space-y-6">
        <div>
          <h3 className="font-semibold text-gray-800 mb-2">General Championship Winners</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {['2009-10', '2010-11', '2014-15'].map((year) => (
              <span key={year} className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                {year}
              </span>
            ))}
          </div>
          <p className="text-gray-700">For best performance in annual cultural and sports events</p>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800 mb-2">General Secretary Posts</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student Name</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {[
                  {year: '2009-10', name: 'Vikram Bansode'},
                  {year: '2010-11', name: 'Vikram Bansode'},
                  {year: '2011-12', name: 'Vishal Jadhav'},
                  {year: '2014-15', name: 'Sanjay Shetty'}
                ].map((item, index) => (
                  <tr key={index}>
                    <td className="px-4 py-2 whitespace-nowrap text-gray-700">{item.year}</td>
                    <td className="px-4 py-2 whitespace-nowrap text-gray-700">{item.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-gray-800 mb-2">Other Honors</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Winner of Fair Play Award in year 2013-14</li>
            <li>All students from 2012-13, 2013-14 and 2014-15 batch have published and presented papers in National and International conferences</li>
          </ul>
        </div>
      </div>
    </div>

    {/* Academic Initiatives */}
    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-500">
      <div className="flex items-center mb-4">
        <svg className="w-8 h-8 text-indigo-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        <h2 className="text-xl font-bold text-gray-800">Academic Initiatives</h2>
      </div>
      <ul className="list-disc pl-6 space-y-2 text-gray-700">
        <li>Department encourages use of Open Source Software</li>
        <li>To improve learning experience, department has set up Moodle - Open Source Learning Management System</li>
        <li>Moodle is extensively used by teachers and students for sharing course material</li>
      </ul>
    </div>
  </div>
);

export default Achievements;