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
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4 text-gray-700">
      <p>
        The Computer Engineering department was established in 2009 with the aim of providing 
        quality education and excelling in all the endeavours it undertook.
      </p>
      <p>
        The Department has state-of-the-art infrastructure and computing equipment supported 
        by high-speed internet connection. Student organizations (COMPSA and Gati-Tech) are 
        dynamic and organize a number of academic as well as extracurricular activities.
      </p>
      <p>
        Our faculty members are experienced, dedicated, and committed to delivering top-class 
        education, while highly skilled technical assistants ensure the laboratories remain 
        updated with the latest software and technologies.
      </p>
      <p>
        The Department organizes industry visits and expert sessions on the latest technologies, 
        exposing students to rapid changes in computer engineering. Students have won awards 
        in various national and international paper presentations and project exhibitions.
      </p>
    </div>
  </div>
);

export default AboutDepartment;