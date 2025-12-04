const AboutDepartment = () => (
  <div className="max-w-6xl mx-auto px-4 py-8">
    

    {/* Main Heading */}
    <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-blue-500 pb-2">About Department</h1>

    {/* HOD Information */}
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Information About Head Of the Department</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <span className="font-semibold text-gray-700">Name of Faculty:</span>
            <p className="text-gray-600">Dr. V. S. Inamdar</p>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Designation:</span>
            <p className="text-gray-600">Associate Professor, Head of Department</p>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <span className="font-semibold text-gray-700">E-mail ID:</span>
            <p className="text-gray-600">vsinamdar.comp@gcoeara.ac.in</p>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Contact No.:</span>
            <p className="text-gray-600">02133-230414</p>
          </div>
        </div>
      </div>
    </div>

    {/* Department Description */}
    <div className="bg-white rounded-lg shadow-md p-6">
      <p className="text-gray-700 mb-4">
        The Computer Engineering department was established in year 2009 with the aim of providing quality education and excelling in all the endeavours it undertook.
      </p>
      
      <p className="text-gray-700 mb-4">
        The Department has state-of-the-art infrastructure and computing equipment supported by high speed internet connection. Student organizations (COMPSA and Gati-Tech) are dynamic and organize a number of academic well as extracurricular activities.
      </p>
      
      <p className="text-gray-700 mb-4">
        The Department has a pool of experienced, dedicated and committed faculty members who aim at delivering top class education to students. Highly skilled technical laboratory assistant help us to keep all laboratories updated with latest software.
      </p>
      
      <p className="text-gray-700">
        Department organizes industry visits and expert session on latest technologies to expose the students to the rapid change in computer engineering domain. Student of our department have won prizes in various national and international level paper presentation and project exhibition.
      </p>
    </div>

    {/* Achievements Section */}
    <div className="mt-8 bg-blue-50 rounded-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Key Highlights</h2>
      <ul className="list-disc pl-5 space-y-2 text-gray-700">
        <li>Established in 2009 with focus on quality education</li>
        <li>State-of-the-art infrastructure and computing facilities</li>
        <li>Active student organizations: COMPSA and Gati-Tech</li>
        <li>Experienced and dedicated faculty members</li>
        <li>Regular industry visits and expert sessions</li>
        <li>National and international level achievements by students</li>
      </ul>
    </div>
  </div>
);

export default AboutDepartment;