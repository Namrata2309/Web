const Events = () => {
  const events = [
    { date: "15th – 16th July 2011", program: "Hardware Laboratory", expert: "Shri. Amar More", designation: "Asst. Professor, MIT, Alandi", beneficiaries: 80 },
    { date: "17th – 18th Feb 2012", program: "Microprocessor & Interfacing Techniques", expert: "Shri. Amar More", designation: "Asst. Professor, MIT, Alandi", beneficiaries: 80 },
    { date: "8th Sept 2012", program: "LaTeX", expert: "Dr. Futane N.P., Dr. Kharmale S.B., Smt. Wagh N P., Shri. Pereira D. J.", designation: "Asst. Professor, Government College of Engg & Research, Awasari", beneficiaries: 30 },
    { date: "12th Oct 2012", program: "BE Project Dos and Donts", expert: "Dr. Shirish Sane", designation: "Head of Computer Dept., K.K. Wagh College of Engg, Nashik", beneficiaries: 75 },
    { date: "13th Feb 2013", program: "Self-expression and Leadership", expert: "Shri. U. V. Kokate", designation: "Head of Computer Dept., Govt. Polytechnic, Awasari", beneficiaries: 120 },
    { date: "17th Aug 2013", program: "Group Discussion", expert: "Shri. Bongulwar M.N.", designation: "Associate Prof., Government College of Engg & Research, Awasari", beneficiaries: 75 },
    { date: "12th Oct 2013", program: "BE Project Mathematical Modeling", expert: "Shri. Sunil Dhore", designation: "Head of Computer Dept., AIT, Dighi", beneficiaries: 75 },
    { date: "7th -8th March 2014", program: "Mobile Application Development using Android", expert: "Shri. Sumit Joshi", designation: "CEO, TechStar IT Solutions, Pune", beneficiaries: 75 },
    { date: "14th August 2014", program: "Fingerprint Liveners Analysis", expert: "Dr. S.B. Nikam", designation: "Head of IT Dept. Govt. Polytechnic, Awasari", beneficiaries: 120 },
    { date: "21st August 2014", program: "Free and Open source Software", expert: "Shri. Abhijit A.M.", designation: "Asst. Professor, College of Engineering, Pune", beneficiaries: 120 },
    { date: "15th September 2014", program: "Fuzzy Logic", expert: "Shri. Patki A. B.", designation: "Professor Emeritus, College of Engineering, Pune", beneficiaries: 75 },
    { date: "15th to 17th September 2014", program: "Forensics and Cyber Applications", expert: "Shri. C. D. Kulkarni", designation: "Retired from Central Govt.", beneficiaries: 75 },
    { date: "13th -14th March 2015", program: "Hadoop Programming", expert: "Shri. Manik Henre", designation: "Ph.D. Scholar, S. P. Pune University", beneficiaries: 75 },
    { date: "5th September 2015", program: "SCALA Programming", expert: "Smt. Jyoti More", designation: "Consultant Specialist, HSBC, Pune", beneficiaries: 120 },
    { date: "12th-13th September 2015", program: "Ethical Hacking & Cyber Security", expert: "Shri. Rizwan Shaikh", designation: "Information Security and Cyber Crime Consultant", beneficiaries: 100 },
    { date: "20/02/16", program: "Oracle ERP", expert: "Mr S. K. Sarode", designation: "Project Manager, Cognizant", beneficiaries: 80 },
    { date: "17/3/16", program: "Gearing up for IT Industry Career", expert: "Mr. Kaustubh Bhadbhadee", designation: "Persistent System Ltd.", beneficiaries: 75 },
    { date: "19/3/16", program: "What are employers looking for?", expert: "Mr. Vedprakash Dubey", designation: "Director of Engg, Pune", beneficiaries: 150 },
    { date: "19/3/16", program: "Importance of Final Year Project", expert: "Mr. Arun Kadekodi", designation: "CEO, Soft Corner, Pune", beneficiaries: 150 },
    { date: "19/01/2017", program: "Expert Session on Machine Learning", expert: "Dr. Parag Kulkarni", designation: "Founder, Chif Scientist and CEO of the EKLaT Research iknowlation Research Labs Pvt Ltd", beneficiaries: 100 },
    { date: "22/02/2017", program: "Experprt Session on Ethical Hacking", expert: "Nikhil Shingade", designation: "Developer at Prestine Infosolutions", beneficiaries: 100 },
    { date: "24/03/2017", program: "Expert Session on OpenGL Programming", expert: "Prof. Rajendra Pawar", designation: "Asst. Professor, MIT COE, Kothrud", beneficiaries: 80 },
    { date: "31/08/2017", program: "Agile Project Management", expert: "Mr. Christopher Malekar", designation: "Global IT Application Leader, Honeywell, Banglore", beneficiaries: 120 },
    { date: "04/09/2017", program: "Higher Studies in Foreign Universities", expert: "Ms. Gauri Bosake", designation: "M.S., San Jose State Universitym San Jose, California", beneficiaries: 120 },
    { date: "29/09/2017", program: "Python - The Laguage of Future", expert: "Mr. Rupersh Verma", designation: "Trainer, Monkfox, Bangalore", beneficiaries: 120 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Workshops & Expert Lectures</h1>
        <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        <p className="text-gray-600 mt-4">Knowledge-sharing sessions conducted by industry and academic experts</p>
      </div>

      {/* Events Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Program Details</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expert Faculty</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Designation & Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Beneficiaries</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {events.map((event, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{event.date}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{event.program}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{event.expert}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{event.designation}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      {event.beneficiaries} students
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-50 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">Total Events</h3>
          <p className="text-3xl font-bold text-blue-600">{events.length}</p>
        </div>
        <div className="bg-green-50 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-green-800 mb-2">Total Beneficiaries</h3>
          <p className="text-3xl font-bold text-green-600">
            {events.reduce((sum, event) => sum + event.beneficiaries, 0)}+
          </p>
        </div>
        <div className="bg-purple-50 rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-purple-800 mb-2">Years Covered</h3>
          <p className="text-3xl font-bold text-purple-600">2011 - 2017</p>
        </div>
      </div>

      {/* Featured Experts */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Featured Experts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {events
            .filter((_, index) => index % 5 === 0) // Sample some experts
            .map((event, index) => (
              <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-800">{event.expert.split(',')[0]}</h3>
                <p className="text-sm text-gray-600 mb-2">{event.designation}</p>
                <p className="text-sm text-blue-600">{event.program}</p>
                <p className="text-xs text-gray-500 mt-2">{event.date}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Events;