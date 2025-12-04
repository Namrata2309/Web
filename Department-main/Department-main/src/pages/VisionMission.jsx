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
          Institute Vision
        </h2>
        <p className="text-gray-700 italic pl-8">"Educational Institutional for Empowerment through technological excellence towards sustainable development"</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <svg className="w-6 h-6 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Institute Mission
        </h2>
        <ul className="list-disc pl-8 space-y-2 text-gray-700">
          <li>Value based and demand driven education using best practices</li>
          <li>Promotion of research, innovation and entrepreneurship</li>
          <li>Commitment to sustainable solutions in service of Society</li>
          <li>Capability to face local and global challenges</li>
        </ul>
      </div>
    </div>

    {/* Department Vision & Mission */}
    <div className="grid md:grid-cols-2 gap-8 mb-12">
      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <svg className="w-6 h-6 text-purple-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Department Vision
        </h2>
        <p className="text-gray-700 italic pl-8">"To be an ideal educational hub in the field of computer engineering producing proficient professionals inculcating human values for the sustainable development of the mankind"</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <svg className="w-6 h-6 text-yellow-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Department Mission
        </h2>
        <ul className="list-disc pl-8 space-y-2 text-gray-700">
          <li>To educate students to be a software professional through critical thinking and analytical skill development</li>
          <li>To enhance technical knowledge to face global challenges</li>
          <li>To encourage students for higher studies, entrepreneur and professional career</li>
          <li>To nurture ethical, moral values and spirit of social commitment</li>
        </ul>
      </div>
    </div>

    {/* Program Educational Objectives */}
    <div className="bg-white rounded-lg shadow-md p-6 mb-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Program Educational Objectives</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-blue-600 font-bold text-lg mb-2">PEO 1</div>
          <p className="text-gray-700">To provide core theoretical and practical knowledge in the domain of Computer Engineering</p>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-green-600 font-bold text-lg mb-2">PEO 2</div>
          <p className="text-gray-700">To enable graduates to develop software systems by understanding the importance of social, business and environmental needs</p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="text-purple-600 font-bold text-lg mb-2">PEO 3</div>
          <p className="text-gray-700">To foster successful career as a software professional/entrepreneur/researcher in Computer Engineering</p>
        </div>
      </div>
    </div>

    {/* Program Outcomes */}
    <div className="bg-white rounded-lg shadow-md p-6 mb-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Program Outcomes</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {Array.from({length: 12}).map((_, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">PO{i+1}</td>
                <td className="px-6 py-4 text-gray-700">
                  {[
                    "Engineering knowledge Apply the knowledge of mathematics, science, Engineering fundamentals, and an Engineering specialization to the solution of complex Engineering problems.",
                    "Problem analysis Identify, formulate, review research literature and analyze complex Engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences and Engineering sciences.",
                    "Design / Development of Solutions Design solutions for complex Engineering problems and design system components or processes that meet the specified needs with appropriate consideration for the public health and safety, and the cultural, societal, and Environmental considerations.",
                    "Conduct Investigations of Complex Problems Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions",
                    "Modern Tool Usage Create, select, and apply appropriate techniques, resources, and modern Engineering and IT tools including prediction and modeling to complex Engineering activities with an understanding of the limitations.",
                    "The Engineer and Society Apply reasoning informed by the contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to the professional engineering practice",
                    "Environment and Sustainability Understand the impact of the professional Engineering solutions in societal and Environmental contexts, and demonstrate the knowledge of, and need for sustainable development.",
                    "Ethics Apply ethical principles and commit to professional ethics and responsibilities and norms of Engineering practice.",
                    "Individual and Team Work Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.",
                    "Communication Skills Communicate effectively on complex Engineering activities with the Engineering community and with society at large, such as, being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions.",
                    "Project Management and Finance Demonstrate knowledge and understanding of Engineering and management principles and apply these to one's own work, as a member and leader in a team, to manage projects and in multidisciplinary Environments.",
                    "Life-long Learning Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change."
                  ][i]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    {/* Program Specific Outcomes */}
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Program Specific Outcomes (PSO)</h2>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-indigo-50 p-4 rounded-lg">
          <div className="text-indigo-600 font-bold text-lg mb-2">PSO 1</div>
          <p className="text-gray-700">Professional Skills-The ability to understand, analyze and develop computer programs in the areas related to algorithms, system software, multimedia, web design, big data analytics, and networking for efficient design of computer-based systems of varying complexities</p>
        </div>
        <div className="bg-teal-50 p-4 rounded-lg">
          <div className="text-teal-600 font-bold text-lg mb-2">PSO 2</div>
          <p className="text-gray-700">Problem-Solving Skills- The ability to apply standard practices and strategies in software project development using open-ended programming environments to deliver a quality product for business success.</p>
        </div>
        <div className="bg-amber-50 p-4 rounded-lg">
          <div className="text-amber-600 font-bold text-lg mb-2">PSO 3</div>
          <p className="text-gray-700">Successful Career and Entrepreneurship- The ability to employ modern computer languages, environments and platforms in creating innovative career paths to be an entrepreneur and to have a zest for higher studies.</p>
        </div>
      </div>
    </div>
  </div>
);

export default VisionMission;