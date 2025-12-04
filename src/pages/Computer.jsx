import React from "react";
import AboutDepartment from "./AboutDepartment";
import VisionMission from "./VisionMission";
import Laboratories from "./Laboratories";
import Staff from "./Staff";

const Computer = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 hidden md:block sticky top-0 h-screen border-r">
        <h2 className="text-xl font-bold text-sky-900 mb-6">Quick Links</h2>

        <ul className="space-y-4 text-sky-800 font-medium">
          <li>
            <a href="#about" className="hover:text-sky-600 block">
              About Department
            </a>
          </li>
          <li>
            <a href="#vision" className="hover:text-sky-600 block">
              Vision & Mission
            </a>
          </li>
          <li>
            <a href="#labs" className="hover:text-sky-600 block">
              Laboratories
            </a>
          </li>
          <li>
            <a href="#staff" className="hover:text-sky-600 block">
              Staff
            </a>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 container mx-auto py-6 px-4 md:px-8">

        {/* Page Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-sky-900 mb-10">
          Computer Engineering Department
        </h1>

        {/* About Section */}
        <section id="about" className="scroll-mt-24 mb-10">
          <AboutDepartment />
        </section>

        {/* Vision & Mission */}
        <section id="vision" className="scroll-mt-24 mb-10">
          <VisionMission />
        </section>

        {/* Laboratories */}
        <section id="labs" className="scroll-mt-24 mb-10">
          <Laboratories />
        </section>

        {/* Staff Section */}
        <section id="staff" className="scroll-mt-24">
          <Staff />
        </section>

      </main>
    </div>
  );
};

export default Computer;
