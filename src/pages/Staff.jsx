import React from "react";

const Staff = () => {
  const teachingStaff = [
    {
      name: "Dr. V. S. Inamdar",
      designation: "Associate Professor, Head of Department",
      qualifications: "Ph.D., M.E.",
    },
    {
      name: "Shri. D. J. Pereira",
      designation: "Assistant Professor",
      qualifications:
        "Ph.D (Computer Engineering) Pursuing, M.Tech (Computer Engg.), B.E (Computer Engg.)",
    },
    {
      name: "Smt. Pallavi V. Rajhans",
      designation: "Assistant Professor",
      qualifications:
        "Ph.D (Computer Engg.) Pursuing, M.E (Computer Sc. & Engg.), B.E (Computer Sc. & Engg.)",
    },
    {
      name: "Dr. Sangita B. Nemade",
      designation: "Assistant Professor",
      qualifications: "Ph.D (Computer Science and Engineering)",
    },
    {
      name: "Shri. Ramdas P. Bagawade",
      designation: "Assistant Professor",
      qualifications:
        "Ph.D (Computer Engineering) Pursuing, M.E (Computer Engineering)",
    },
    {
      name: "Shri. Kishor B. Sadafale",
      designation: "Assistant Professor",
      qualifications:
        "Ph.D (Computer Engineering) Pursuing, M.E (Computer Science and Engineering)",
    },
    {
      name: "Smt. Sneha G. Farkade",
      designation: "Assistant Professor",
      qualifications:
        "M.Tech (Computer Science Engineering), B.E (Computer Science and Engg.)",
    },
    {
      name: "Smt. Sujata S. Supanekar",
      designation: "Assistant Professor",
      qualifications:
        "M.Tech (Computer Science Engineering), B.E (Computer Science and Engg.)",
    },
  ];

  const supportingStaff = [
    {
      name: "Shri. D.M. Chougule",
      designation: "Instructor (T.L.A.)",
      qualifications: "Diploma in Electronics and Telecommunication",
    },
    {
      name: "Shri. P. V. Darandale",
      designation: "Instructor (T.L.A.)",
      qualifications: "B.E (Computer Engg.)",
    },
    {
      name: "Shri. M. K. Kale",
      designation: "Instructor (T.L.A.)",
      qualifications: "B.E (Information Technology)",
    },
    {
      name: "Smt. P.S. Gopane",
      designation: "Instructor (T.L.A.)",
      qualifications: "12th, D.Ed.",
    },
    {
      name: "Smt. N.S. More",
      designation: "Instructor (L.A.)",
      qualifications: "B.A., B.Ed.",
    },
    {
      name: "Shri. G. H. Jadhav",
      designation: "Laboratory Attendant",
      qualifications: "B.A., ITI Machinist",
    },
    {
      name: "Smt. N. B. Ugale",
      designation: "Laboratory Attendant",
      qualifications: "8th",
    },
  ];

  const StaffCard = ({ person }) => (
    <div className="bg-white shadow-md rounded-xl p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100">
      <h3 className="text-xl font-bold text-sky-800">{person.name}</h3>
      <p className="text-sm text-gray-700 font-medium mt-1">
        {person.designation}
      </p>
      <p className="text-sm text-gray-600 mt-3">
        <span className="font-semibold text-gray-700">Qualifications: </span>
        {person.qualifications}
      </p>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="container mx-auto px-4">

        {/* Page Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-sky-900 mb-12">
          Staff – Computer Engineering Department
        </h1>

        {/* Teaching Staff */}
        <section className="mb-14">
          <h2 className="text-2xl font-semibold text-sky-800 mb-6">
            Teaching Staff
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teachingStaff.map((staff, index) => (
              <StaffCard key={index} person={staff} />
            ))}
          </div>
        </section>

        {/* Supporting Staff */}
        <section>
          <h2 className="text-2xl font-semibold text-sky-800 mb-6">
            Supporting Staff
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {supportingStaff.map((staff, index) => (
              <StaffCard key={index} person={staff} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Staff;
